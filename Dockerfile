FROM node:26.15.0-bookworm-slim AS frontend
RUN apt-get update && apt-get install -y --no-install-recommends ca-certificates && update-ca-certificates && rm -rf /var/lib/apt/lists/*
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci
COPY app ./app
COPY data ./data
COPY lib ./lib
COPY next-env.d.ts next.config.ts tsconfig.json ./
RUN npm run build

FROM python:3.13.18-slim-bookworm AS runtime
RUN apt-get update && apt-get install -y --no-install-recommends ca-certificates && update-ca-certificates && rm -rf /var/lib/apt/lists/*
WORKDIR /app
COPY --from=ghcr.io/astral-sh/uv:0.13.15 /uv /uvx /bin/
COPY api/pyproject.toml api/uv.lock ./api/
RUN cd api && uv sync --frozen --no-dev
COPY api ./api
COPY data ./data
COPY --from=frontend /app/out ./out
ENV PATH="/app/api/.venv/bin:$PATH"
EXPOSE 8000
CMD ["uvicorn", "api.main:app", "--host", "0.0.0.0", "--port", "8000"]
