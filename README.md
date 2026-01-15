# AI-Assisted UX Design Support for Early-Stage Product Ideation

A design-oriented web app prototype that turns product problems into structured UX artifacts using AI.

## Tech Stack
- React + Vite + TypeScript
- Tailwind CSS
- Express proxy for OpenAI (mock fallback)

## Setup

1. Install dependencies
```bash
npm install
```

2. Add API key in `.env` (OpenAI or Google Gemini)
```
# OpenAI
OPENAI_API_KEY=sk-...
OPENAI_MODEL=gpt-4o-mini

# OR Google Gemini
GOOGLE_API_KEY=AIza...
GEMINI_MODEL=gemini-1.5-flash
# Use a broadly supported model for v1beta
GEMINI_MODEL=gemini-1.0-pro
```

3. Run both frontend and backend
```bash
npm run dev
```
Then open http://localhost:5173

## Verify backend
Works in mock mode without a key; with a key, returns real AI output.
```
# Persona only
curl -s -X POST http://localhost:3001/api/generate \
	-H "Content-Type: application/json" \
	-d '{"action":"persona","input":{"problem":"Task planner for busy students"}}'

# All artifacts
curl -s -X POST http://localhost:3001/api/generate \
	-H "Content-Type: application/json" \
	-d '{"action":"all","input":{"problem":"Task planner","targetUser":"students","designGoal":"reduce-friction"}}'
```

## Features
- Input Panel: problem statement, target user, design goal
- AI-generated: Persona, Journey, Feature Ideas
- Designer-in-the-loop: Edit mode, Regenerate, Refine with AI
- Copy / Export JSON

## Sample Prompts
See [src/lib/prompts.ts](src/lib/prompts.ts).

## Notes
- Provider auto-select: OpenAI if `OPENAI_API_KEY` is set; else Gemini if `GOOGLE_API_KEY` is set; else mock.
- Without an API key, the server returns realistic mock data.
- This is a conceptual tool for ideation; validate outputs with stakeholders.
# Al-Assisted-UX-Design-Support-Web
