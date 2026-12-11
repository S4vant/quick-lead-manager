# app/core/rabbit.py
import aio_pika
import asyncio
import json
from app.core.config import settings
RABBIT_URL = settings.RABBIT_URL
QUEUE_NAME = "leads"

async def get_connection():
    print("Connecting to RabbitMQ")
    return await aio_pika.connect_robust(RABBIT_URL, fail_fast=False)

async def publish_lead(lead_data: dict):
    connection = await get_connection()
    async with connection:
        channel = await connection.channel()
        queue = await channel.declare_queue(QUEUE_NAME, durable=True)
        await channel.default_exchange.publish(
    aio_pika.Message(body=json.dumps(lead_data).encode()),
    routing_key=queue.name
)
