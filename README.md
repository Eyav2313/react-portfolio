# react-portfolio

Personal portfolio built with React, Vite, and Tailwind CSS.

## Local setup

1. Install dependencies: `npm install`
2. Copy `.env.example` to `.env`
3. Replace `VITE_GITHUB_TOKEN=GITHUB_TOKEN` with your local GitHub Models token
4. Run the app: `npm run dev`

## Security

Do not commit real tokens. Vite exposes `VITE_*` values to the browser bundle, so use a backend proxy before deploying the AI chat publicly.
