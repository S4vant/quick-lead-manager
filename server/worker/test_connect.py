import aio_pika
import asyncio

async def test():
    try:
        conn = await aio_pika.connect_robust("amqp://username:password@localhost:5672/")
        print("Connected!")
        await conn.close()
    except Exception as e:
        print("Error:", e)

asyncio.run(test())