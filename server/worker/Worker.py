# worker/lead_worker.py
"""
Fully isolatead worker that listens to RabbitMQ queue for new leads and saves them to the database.
"""
import asyncio
import aio_pika
import json
from sqlalchemy.ext.asyncio import AsyncSession, create_async_engine
from sqlalchemy.orm import sessionmaker
from worker_models.lead import Lead
from worker_schemas import LeadCreate
from worker_config import settings  # поправь путь если у тебя иначе

DATABASE_URL = settings.DATABASE_URL
RABBIT_URL = settings.RABBIT_URL
QUEUE_NAME = "leads"

engine = create_async_engine(DATABASE_URL)
print("Database URL:", DATABASE_URL, "RabbitMQ URL:", RABBIT_URL)
async_session = sessionmaker(engine, expire_on_commit=False, class_=AsyncSession)

async def save_lead(data: dict):
    async with async_session() as session:
        lead = Lead(**data)
        session.add(lead)
        try:
            await session.commit()
            await session.refresh(lead)
            print(f"Lead saved: {lead.id}")
        except Exception as e:
            await session.rollback()
            print(f"Failed to save lead: {e}, data: {data}")

async def main():
    connection = await aio_pika.connect_robust(RABBIT_URL)
    async with connection:
        channel = await connection.channel()
        queue = await channel.declare_queue(QUEUE_NAME, durable=True)
        
        async with queue.iterator() as queue_iter:
            async for message in queue_iter:
                async with message.process():  # только после этого RabbitMQ отметит сообщение как обработанное
                    print("Received message:", message.body.decode())
                    try:
                        data = json.loads(message.body.decode())
                    except json.JSONDecodeError as e:
                        print("Failed to decode message:", e)
                        continue  # пропускаем это сообщение
                    await save_lead(data)

if __name__ == "__main__":
    asyncio.run(main())
