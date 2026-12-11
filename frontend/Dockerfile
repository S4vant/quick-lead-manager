FROM oven/bun:latest AS build
LABEL authors="Denis Muhametshin"

WORKDIR /app

COPY . .

RUN rm -rf src/app/api

RUN bun install

RUN bun run build

EXPOSE 3000

CMD ["bun", "run", "start"]