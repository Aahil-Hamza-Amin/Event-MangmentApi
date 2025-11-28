

## Run with Docker
1. Create .env (optional) with DB config.
2. Start:
   docker compose up --build

API at: http://localhost:3000
Swagger: http://localhost:3000/api
For Db data => docker exec -it postgres psql -U postgres -d nestjs_db

## Local dev
- Ensure PostgreSQL is reachable.
- Install deps: npm install
- Start dev: npm run start:dev
