import { GenerateInput } from './types';

export const baseSystemPrompt = `You are an experienced UX designer assisting early-stage ideation.
Return JSON only. Do not include markdown or commentary.`;

export function personaPrompt(input: GenerateInput) {
  return `Problem: ${input.problem}\nTarget user: ${input.targetUser || 'n/a'}\nDesign goal: ${input.designGoal || 'n/a'}\n\nGenerate a persona as JSON with keys: name, goals[], painPoints[], behaviors[].`;
}

export function journeyPrompt(input: GenerateInput) {
  return `Problem: ${input.problem}\nTarget user: ${input.targetUser || 'n/a'}\nDesign goal: ${input.designGoal || 'n/a'}\n\nGenerate a journey as JSON with key steps[], where each step has actions, painPoints, opportunities.`;
}

export function featuresPrompt(input: GenerateInput) {
  return `Problem: ${input.problem}\nTarget user: ${input.targetUser || 'n/a'}\nDesign goal: ${input.designGoal || 'n/a'}\n\nGenerate 5 feature ideas as JSON array of objects with keys: name, description, rationale.`;
}

export function refinePrompt(section: 'persona' | 'journey' | 'features', current: any, input: GenerateInput) {
  return `Refine the following ${section} considering the context. Return JSON of the same shape.\nContext: ${JSON.stringify(input)}\nCurrent: ${JSON.stringify(current)}`;
}
