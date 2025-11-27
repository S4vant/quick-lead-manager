# app/core/rabbit.py
import aio_pika
import asyncio
import json
RABBIT_URL = "amqp://username:password@localhost:5672/"
QUEUE_NAME = "leads"

async def get_connection():
    print("Connecting to RabbitMQ at", RABBIT_URL)
    return await aio_pika.connect_robust(RABBIT_URL)

async def publish_lead(lead_data: dict):
    connection = await get_connection()
    async with connection:
        channel = await connection.channel()
        queue = await channel.declare_queue(QUEUE_NAME, durable=True)
        await channel.default_exchange.publish(
    aio_pika.Message(body=json.dumps(lead_data).encode()),
    routing_key=queue.name
)
