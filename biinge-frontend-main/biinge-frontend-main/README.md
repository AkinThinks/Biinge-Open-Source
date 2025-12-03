# Biinge Frontend

Frontend application for Biinge – AI-powered YouTube-to-newsletter platform.

Built with **Next.js 14**, **React**, **Chakra UI**, **Tailwind CSS**, **React Query**, and **Redux Toolkit**.

## Setup

### Prerequisites

- Node.js >= 18
- Yarn or npm
- Backend API running (see `biinge-backend-main`)

### Installation

1. **Install dependencies:**

```bash
yarn
# or
npm install
```

2. **Set up environment variables:**

Copy the example env file and fill in your values:

```bash
cp ../frontend.env.example .env.local
```

Required variables:
- `NEXT_PUBLIC_API_BASE_URL`: Backend API URL (default: `http://localhost:3001`)
- `NEXT_PUBLIC_X_API_KEY`: API key that matches your backend's `API_KEY` (or `X_API_KEY`)

3. **Start development server:**

```bash
yarn dev
# or
npm run dev
```

The app will be available at `http://localhost:3000`.

## Project Structure

- `src/app/`: Next.js App Router pages and layouts
- `src/features/`: Feature modules (auth, home, onboard)
- `src/components/`: Reusable UI components
- `src/lib/api/`: API client configuration
- `src/services/`: Service layer for API calls
- `src/store/`: Redux store and slices
- `src/constants/`: App-wide constants

## Scripts

- `yarn dev`: Start development server
- `yarn build`: Build for production
- `yarn start`: Start production server
- `yarn lint`: Run ESLint

## Tech Stack

- **Next.js 14**: React framework with App Router
- **Chakra UI**: Component library
- **Tailwind CSS**: Utility-first CSS
- **React Query**: Data fetching and caching
- **Redux Toolkit**: State management
- **React Hook Form + Yup**: Form handling and validation

## Deployment

The frontend can be deployed to:
- **Vercel** (recommended for Next.js)
- **Netlify**
- Any Node.js hosting that supports Next.js

Make sure to set the environment variables in your hosting platform.
