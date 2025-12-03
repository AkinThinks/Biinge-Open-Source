# Biinge Backend

Backend API for Biinge – AI-powered YouTube-to-newsletter platform.

Built with **NestJS**, **Prisma**, **PostgreSQL**, **Redis**, **Google Cloud Storage**, and **Gemini (Vertex AI)**.

## Setup

### Prerequisites

- Node.js >= 18
- Yarn or npm
- PostgreSQL
- (Optional) Redis for caching

### Installation

1. **Install dependencies:**

```bash
yarn
```

2. **Set up environment variables:**

Copy the example env file and fill in your values:

```bash
cp ../backend.env.example .env
```

See `../backend.env.example` for all required variables. Key ones:
- `DATABASE_URL`: PostgreSQL connection string
- `JWT_SECRET` & `JWT_REFRESH_TOKEN_SECRET`: Strong secrets for JWT tokens
- `GCP_PROJECT_ID`, `GCP_SERVICE_ACCOUNT_JSON`: For Gemini AI and Google Cloud Storage
- `TRANSCRIPT_URL`: URL of the transcript service (default: `http://localhost:5000`)
- `REDIS_HOST`, `REDIS_PORT` (or `REDIS_URL`): For caching (optional)

3. **Set up database:**

Using Docker (optional):

```bash
docker compose up -d
```

Run Prisma migrations:

```bash
yarn migrate:dev
```

4. **Start development server:**

```bash
yarn start:dev
```

The API will be available at `http://localhost:3001` (or your configured `PORT`).

### API Documentation

Once running, Swagger documentation is available at `/docs` (or your configured `SWAGGER_ROUTE`).

## Project Structure

- `src/infrastructure/features/`: Feature modules (auth, profile, newsletter, etc.)
- `src/infrastructure/services/`: Core services (Gemini, email, GCS upload, etc.)
- `src/infrastructure/repository/`: Database repositories
- `src/domain/`: Domain interfaces and models
- `prisma/`: Database schema and migrations

## Scripts

- `yarn start:dev`: Start development server with hot reload
- `yarn build`: Build for production
- `yarn test`: Run unit tests
- `yarn test:e2e`: Run end-to-end tests
- `yarn migrate:dev`: Run Prisma migrations in development
- `yarn lint`: Run ESLint

## Additional Notes

- The backend can be deployed to GCP Cloud Run using the provided `Dockerfile`
- All secrets should be provided via environment variables (never commit `.env` files)
