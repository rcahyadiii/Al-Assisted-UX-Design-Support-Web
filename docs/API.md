# API Connection Guide

This app uses an Express server to proxy requests to OpenAI. If no key is present, it returns mock data for a smooth demo.

## Steps

1. Create a `.env` file in the project root (same folder as `package.json`):

```
OPENAI_API_KEY=sk-your-key-here
OPENAI_MODEL=gpt-4o-mini
PORT=3001
```

2. Install and run:

```
npm install
npm run dev
```

- Frontend: http://localhost:5173
- Backend: http://localhost:3001

3. Verify with curl:

```
curl -s -X POST http://localhost:3001/api/generate \
  -H "Content-Type: application/json" \
  -d '{"action":"persona","input":{"problem":"Task planner for busy students"}}' | jq .
```

## Where to look in code

- Frontend calls: [src/lib/api.ts](../src/lib/api.ts)
- Proxy config: [vite.config.ts](../vite.config.ts)
- Server route: [server/index.js](../server/index.js)
- Prompt templates: [src/lib/prompts.ts](../src/lib/prompts.ts)

## Troubleshooting

- Mock mode: Set `OPENAI_API_KEY` in `.env`.
- Proxy errors: Ensure the server is running on port 3001.
- API errors: Check model name and key permissions.
