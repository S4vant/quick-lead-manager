from aiokafka import AIOKafkaProducer, AIOKafkaConsumer
from fastapi import FastAPI

producer: AIOKafkaProducer | None = None

async def init_kafka(app: FastAPI):
    global producer
    producer = AIOKafkaProducer(
        bootstrap_servers="kafka:9092",
        value_serializer=lambda v: v.encode("utf-8")
    )
    await producer.start()

async def close_kafka(app: FastAPI):
    global producer
    if producer:
        await producer.stop()
