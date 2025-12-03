## Contributing to Biinge

Thank you for your interest in contributing!

### How to Propose Changes

- **Bug reports**: Open a GitHub issue with:
  - What you expected to happen
  - What actually happened
  - Steps to reproduce
- **Feature requests**: Open an issue describing:
  - The problem you’re trying to solve
  - Why it’s useful
  - Any rough ideas for implementation (optional)

For larger changes, please open an issue first so we can discuss the design before you invest significant time.

### Development Setup

- Backend:
  - `cd biinge-backend-main/biinge-backend-main`
  - Copy and fill env: `cp ../backend.env.example .env`
  - Install deps: `yarn`
  - Run migrations: `yarn migrate:dev`
  - Start dev server: `yarn start:dev`

- Transcript service:
  - `cd biinge-transcript-service-main/biinge-transcript-service-main`
  - `cp ../transcript.env.example .env`
  - Create venv, install deps, run `python main.py`

- Frontend:
  - `cd biinge-frontend-main/biinge-frontend-main`
  - `cp ../frontend.env.example .env.local`
  - Install deps: `yarn`
  - Start dev server: `yarn dev`

### Coding Guidelines

- **Backend (NestJS)**:
  - Follow existing module/feature structure (`src/infrastructure/features`, services, repositories).
  - Use DTOs and validation pipes for request payloads.
  - Keep business logic in services, not controllers.
  - Add or update Swagger decorators for new endpoints.

- **Frontend (Next.js)**:
  - Use existing feature structure under `src/features`.
  - Prefer React Query for data fetching and caching.
  - Keep API calls in `src/lib/api` or `src/services/*`.
  - Keep components presentational where possible; push data logic into hooks/services.

- **Transcript service (Python)**:
  - Keep endpoints small and focused.
  - Reuse existing auth pattern via `@require_api_key`.

### Testing & Quality

- Run backend tests before opening a PR:
  - `cd biinge-backend-main/biinge-backend-main`
  - `yarn test`
  - `yarn lint` (if configured)
- For frontend, run:
  - `cd biinge-frontend-main/biinge-frontend-main`
  - `yarn lint`

### Commit & PR Guidelines

- Keep commits focused and reasonably small.
- Write clear PR titles and descriptions:
  - What changed
  - Why it changed
  - How to test it
- Avoid committing secrets, private keys, or `.env` files.

By contributing, you agree that your contributions will be licensed under the MIT License.


