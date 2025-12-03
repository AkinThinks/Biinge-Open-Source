## Biinge

**Biinge** is an open-source platform that helps YouTube creators turn their videos into high-quality newsletters using AI (Google Gemini), with support for style guides, subscriber management, and landing pages.

You can use Biinge **for free**, including in **commercial** products and services. You can self-host it on your own servers, modify it, and reuse individual parts of the codebase in your own apps, as long as you keep the MIT license notice.

### Stack Overview

- **Backend**: NestJS + Prisma + PostgreSQL, Redis, Google Cloud Storage, Gemini (Vertex AI)
- **Frontend**: Next.js 14 + React + Chakra UI + Tailwind CSS
- **Transcript Service**: Python + Flask + `youtube_transcript_api` + YouTube Data API + Reddit (PRAW)

### Apps

- **Backend (`biinge-backend-main/biinge-backend-main`)**  
  Core API: auth, profile/onboarding, style-guide training, newsletter generation & sending, YouTube pub/sub integration, and landing pages.

- **Frontend (`biinge-frontend-main/biinge-frontend-main`)**  
  Creator dashboard and onboarding flow built with Next.js, Chakra UI, React Query, and Redux Toolkit.

- **Transcript Service (`biinge-transcript-service-main/biinge-transcript-service-main`)**  
  Microservice to fetch YouTube transcripts, search videos, and query Reddit, secured by an API key.

---

### License & Usage

Biinge is released under the **MIT License** (see `LICENSE`).

- **You are allowed to**:
  - Use Biinge **for free**, including in **commercial** products or services.
  - **Self-host** it on your own servers, VMs, containers, or private cloud.
  - **Modify** any part of the codebase to fit your needs.
  - **Reuse parts** of the code (individual services, modules, or components) in other projects.
  - **Sell** products or services that include Biinge (SaaS, agency tools, internal platforms, etc.).

- **You must**:
  - Keep the MIT license notice and copyright.
  - Not imply official endorsement by the Biinge authors without permission.

---

### Modular Use: You Don’t Have to Use Everything

Biinge is intentionally modular. You can adopt only the parts you need:

- **1. “Video → Newsletter” engine only**  
  Use just the NestJS backend + transcript service + Gemini prompts to:
  - Feed YouTube video IDs and get back ready-to-send HTML newsletters.
  - Plug the generated HTML into your own email infrastructure (Braze, Customer.io, Mailchimp, etc.).

- **2. Style-guide generation for creators/agencies**  
  Use only the profile + training pipeline to:
  - Ingest a channel’s banner, thumbnail, description, and a curated set of videos.
  - Generate a long-form style guide (tone, mannerisms, audience insights, keywords) you can hand to writers or plug into your own AI stack.

- **3. Transcript & enrichment microservice**  
  Use only the Python transcript service to:
  - Expose `/transcript`, `/transcripts`, and `/search` as a shared microservice for other apps.
  - Power analytics, SEO tooling, clustering, or recommendation engines in completely different systems.

- **4. White-label creator dashboard**  
  Use the Next.js frontend with your own backend:
  - Keep the onboarding flows, forms, and dashboard layout.
  - Re-wire the API client to call your own APIs instead of Biinge’s NestJS backend.

- **5. YouTube Pub/Sub → internal automation**  
  Use YouTube pub/sub + newsletter generation to:
  - Subscribe to channels and listen for new video notifications.
  - Auto-generate newsletter drafts and push them into Slack, Notion, or your CRM instead of directly emailing subscribers.

You are free to extract these components, rename them, and embed them into your own stacks, as long as you keep the MIT license notice somewhere appropriate in your distribution.

---

### Getting Started

#### Prerequisites

- Node.js >= 18
- Yarn or npm
- Python 3.10+
- PostgreSQL
- (Optional) Redis, GCP project for Gemini + GCS

#### 1. Backend

```bash
cd biinge-backend-main/biinge-backend-main
cp ../backend.env.example .env   # fill in the values
yarn
yarn migrate:dev
yarn start:dev
```

The backend will start on `http://localhost:3001` (depending on your `PORT`) and exposes Swagger at `/docs`.

#### 2. Transcript Service

```bash
cd biinge-transcript-service-main/biinge-transcript-service-main
cp ../transcript.env.example .env
python -m venv venv
# Windows:
venv\Scripts\activate
# macOS/Linux:
# source venv/bin/activate
pip install -r requirements.txt
python main.py
```

The service will start on `http://localhost:5000`.

#### 3. Frontend

```bash
cd biinge-frontend-main/biinge-frontend-main
cp ../frontend.env.example .env.local
yarn
yarn dev
```

The app will be available at `http://localhost:3000`.

---

### Environment Variables

Each service has its own example env file:

- Backend: `biinge-backend-main/backend.env.example`
- Frontend: `biinge-frontend-main/frontend.env.example`
- Transcript service: `biinge-transcript-service-main/transcript.env.example`

Copy the relevant file to `.env`/`.env.local` and fill in real values. **Never commit real secrets**.

---

### Contributing

Contributions are welcome!

- Open an issue to discuss significant changes or proposals.
- Run tests and linters before submitting PRs.
- Do not commit any secrets, API keys, or service account files.

See `CONTRIBUTING.md` for more details.

---

### Security

If you discover a security vulnerability, **please do not open a public issue**.  
Instead, follow the process described in `SECURITY.md` so we can address it responsibly.


