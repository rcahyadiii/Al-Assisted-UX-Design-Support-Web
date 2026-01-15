# AI-Assisted UX Design Support for Early-Stage Product Ideation — Final Report

Student: Muhammad Hanif Pearlyaradja  
Course: Generative AI  
Project Type: Design-Oriented, Individual Final Project

## Executive Summary
This project delivers a tool-like web application that turns product problem statements into structured UX artifacts using AI. The app generates user personas, user journeys, and feature ideas, presented in a clean, modern UI with designer-in-the-loop controls for editing, regenerating, refining, and exporting. The prototype supports real LLM providers (OpenAI or Google Gemini) with a safe mock fallback to keep the UX flow robust.

## Objectives
- Provide a practical, designer-first ideation assistant rather than a research report.  
- Generate structured UX artifacts: Persona, Journey, Feature Ideas.  
- Maintain designer control: edit mode, per-section regenerate, refine via AI, copy/export.  
- Demonstrate prompt engineering and API integration.

## Problem & Core Idea
- Problem: Early-stage product teams struggle to quickly produce structured UX artifacts from broad problem statements.  
- Core Idea: An interactive web tool that accepts a problem statement and produces personas, journeys, and feature ideas using LLMs, with designer-friendly templates and controls.

## System Overview
- Frontend: React + Vite + TypeScript, Tailwind for styling.  
- Backend: Express proxy with provider auto-selection (OpenAI, Gemini, or mock).  
- Prompt Engine: Structured templates guiding LLM outputs to JSON.

Architecture Files
- Frontend proxy config: [vite.config.ts](../vite.config.ts)  
- API client: [src/lib/api.ts](../src/lib/api.ts)  
- Prompt templates: [src/lib/prompts.ts](../src/lib/prompts.ts)  
- Backend server: [server/index.js](../server/index.js)  
- Types: [src/lib/types.ts](../src/lib/types.ts)

## UI/UX Design
- Style: Clean, modern, tool-like interface resembling Notion/Figma/ChatGPT panels.  
- Layout: Card-based sections for Persona, Journey, and Features with clear hierarchy.  
- Controls: Edit mode, Regenerate, Refine with AI, Copy/Export JSON, disclaimer.

Key Components
- Landing: [src/components/Landing.tsx](../src/components/Landing.tsx)  
- Input Panel: [src/components/InputPanel.tsx](../src/components/InputPanel.tsx)  
- Output Panel: [src/components/OutputPanel.tsx](../src/components/OutputPanel.tsx)  
- Persona Card: [src/components/PersonaCard.tsx](../src/components/PersonaCard.tsx)  
- Journey Card: [src/components/JourneyCard.tsx](../src/components/JourneyCard.tsx)  
- Features Card: [src/components/FeatureCard.tsx](../src/components/FeatureCard.tsx)

## Features Delivered
- Persona Generator: name, goals, pain points, behaviors.  
- Journey Generator: step-by-step actions, pain points, opportunities.  
- Feature Ideas: name, description, UX rationale.  
- Designer-in-the-loop: edit fields inline, per-section regenerate, refine via AI, copy/export JSON.

## Prompt Engineering
- Global Instruction: Emphasize UX expert role and JSON-only responses.  
- Templates: Persona, Journey, Feature Ideas, and Refine prompts.

Prompt Files
- See [src/lib/prompts.ts](../src/lib/prompts.ts)

Example Templates
- Persona prompt: JSON keys `name`, `goals[]`, `painPoints[]`, `behaviors[]`.  
- Journey prompt: JSON `steps[]` with `actions`, `painPoints`, `opportunities`.  
- Features prompt: JSON array of `{name, description, rationale}`.

## AI Integration
- Provider Auto-Selection:  
  - OpenAI if `OPENAI_API_KEY` set.  
  - Google Gemini if `GOOGLE_API_KEY` set (normalized to v1beta-supported models).  
  - Otherwise mock mode returns realistic outputs.  
- Graceful Fallback: If provider fails, backend returns mock outputs to preserve UX.

Backend Route
- `/api/generate` actions: `persona`, `journey`, `features`, `all`, `refine-*` implemented in [server/index.js](../server/index.js).

## Sample Outputs
- Persona: “Alex, the Time-Strapped Achiever” with goals, pain points, behaviors aligned to the input problem.  
- Journey: Discover → Onboard → Daily Use → Review with mapped actions, pain points, opportunities.  
- Features: Smart Intake, Focus Blocks, Priority Radar, Weekly Review, Template Library.

## Implementation Highlights
- State & flow: [src/App.tsx](../src/App.tsx) manages inputs, artifacts, loading/errors.  
- Editable outputs: Cards accept `editable` and propagate changes to parent via `setArtifacts`.  
- Export utilities: [src/lib/utils.ts](../src/lib/utils.ts) provides copy/export JSON.

## Limitations
- LLM outputs require designer validation; not a substitute for research.  
- Provider differences: model naming and API versions may vary; app normalizes and falls back.  
- No persistent storage; prototype focuses on UX flow.

## Future Work
- Version history and compare diffs of artifacts.  
- Markdown/PDF export with styled templates and embedded screenshots.  
- Team collaboration and commenting.  
- Onboarding instructions and in-app guidance.

## Responsible AI
- Disclaimer displayed in UI: “AI suggestions are starting points.”  
- Encourages designer editing and regeneration.  
- Avoids making prescriptive claims without validation.

## How to Run
1) Configure provider (OpenAI or Gemini) via `.env`.  
2) Install and start dev:
```bash
cd "/Users/ridwancahyadi/Documents/Gen-AI Final Project"
npm install
npm run dev
```
3) Open the app at http://localhost:5173 (or the printed port).  
4) Backend proxy runs at http://localhost:3001.

## References
- Project code and prompts: see linked files above.  
- OpenAI Node SDK, Google Generative AI SDK.
