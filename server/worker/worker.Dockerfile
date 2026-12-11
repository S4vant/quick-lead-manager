FROM python:3.12

WORKDIR /app

COPY requirements_for_worker.txt ./requirements_for_worker.txt

RUN pip install --no-cache-dir -r requirements_for_worker.txt

COPY . .

CMD ["python", "/app/Worker.py"]