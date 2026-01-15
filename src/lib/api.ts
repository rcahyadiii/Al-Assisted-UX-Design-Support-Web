import { GenerateInput, GeneratedArtifacts, Persona, Journey, FeatureIdea } from './types';

async function postJSON(path: string, body: any) {
  const res = await fetch(path, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body)
  });
  if (!res.ok) throw new Error(await res.text());
  return res.json();
}

export async function generateArtifacts(input: GenerateInput): Promise<GeneratedArtifacts> {
  const data = await postJSON('/api/generate', { action: 'all', input });
  return data;
}

export async function regenerateSection({ section, ...rest }: { section: 'persona' | 'journey' | 'features' } & GenerateInput): Promise<Persona | Journey | FeatureIdea[]> {
  const data = await postJSON('/api/generate', { action: section, input: rest });
  return data;
}

export async function refineSection({ section, current, ...rest }: { section: 'persona' | 'journey' | 'features'; current: any } & GenerateInput): Promise<any> {
  const data = await postJSON('/api/generate', { action: `refine-${section}`, current, input: rest });
  return data;
}
