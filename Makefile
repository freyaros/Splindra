up:
docker compose up -d --build

down:
docker compose down -v

logs:
docker compose logs -f

seed:
docker compose exec backend pnpm run seed

test:
docker compose exec backend pnpm test
