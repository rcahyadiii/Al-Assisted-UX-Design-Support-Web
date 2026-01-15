import { useState } from 'react';
import { GeneratedArtifacts, Persona, Journey, FeatureIdea } from '../lib/types';
import PersonaCard from './PersonaCard';
import JourneyCard from './JourneyCard';
import FeatureCard from './FeatureCard';
import { copyJson, downloadJson } from '../lib/utils';

type Props = {
  artifacts: GeneratedArtifacts;
  setArtifacts: (next: GeneratedArtifacts) => void;
  onRegenerate: (section: 'persona' | 'journey' | 'features') => void;
  onRefine: (section: 'persona' | 'journey' | 'features', current: any) => void;
  loading: boolean;
};

export default function OutputPanel({ artifacts, setArtifacts, onRegenerate, onRefine, loading }: Props) {
  const [editMode, setEditMode] = useState(false);

  return (
    <section className="mt-6 grid md:grid-cols-3 gap-4">
      <div className="md:col-span-3 flex items-center justify-between">
        <h3 className="text-lg font-semibold">Generated UX Artifacts</h3>
        <div className="flex gap-2">
          <button className="px-3 py-1 rounded border" onClick={() => setEditMode((v) => !v)}>{editMode ? 'Done Editing' : 'Edit this output'}</button>
          <button className="px-3 py-1 rounded border" onClick={() => copyJson(artifacts)}>Copy All</button>
          <button className="px-3 py-1 rounded border" onClick={() => downloadJson(artifacts, 'ux_artifacts.json')}>Export JSON</button>
        </div>
      </div>

      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h4 className="font-semibold">User Persona</h4>
          <div className="flex gap-2">
            <button className="px-3 py-1 rounded border" disabled={loading} onClick={() => onRegenerate('persona')}>Regenerate</button>
            <button className="px-3 py-1 rounded border" disabled={loading} onClick={() => onRefine('persona', artifacts.persona)}>Refine with AI</button>
          </div>
        </div>
        <PersonaCard
          persona={artifacts.persona as Persona}
          editable={editMode}
          onChange={(p) => setArtifacts({ ...artifacts, persona: p })}
        />
      </div>

      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h4 className="font-semibold">User Journey</h4>
          <div className="flex gap-2">
            <button className="px-3 py-1 rounded border" disabled={loading} onClick={() => onRegenerate('journey')}>Regenerate</button>
            <button className="px-3 py-1 rounded border" disabled={loading} onClick={() => onRefine('journey', artifacts.journey)}>Refine with AI</button>
          </div>
        </div>
        <JourneyCard
          journey={artifacts.journey as Journey}
          editable={editMode}
          onChange={(j) => setArtifacts({ ...artifacts, journey: j })}
        />
      </div>

      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h4 className="font-semibold">Feature Ideas</h4>
          <div className="flex gap-2">
            <button className="px-3 py-1 rounded border" disabled={loading} onClick={() => onRegenerate('features')}>Regenerate</button>
            <button className="px-3 py-1 rounded border" disabled={loading} onClick={() => onRefine('features', artifacts.features)}>Refine with AI</button>
          </div>
        </div>
        <FeatureCard
          features={artifacts.features as FeatureIdea[]}
          editable={editMode}
          onChange={(f) => setArtifacts({ ...artifacts, features: f })}
        />
      </div>
    </section>
  );
}
