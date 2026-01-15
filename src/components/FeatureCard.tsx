import { FeatureIdea } from '../lib/types';

type Props = {
  features: FeatureIdea[];
  editable?: boolean;
  onChange?: (f: FeatureIdea[]) => void;
};

export default function FeatureCard({ features, editable, onChange }: Props) {
  const updateFeature = (idx: number, key: keyof FeatureIdea, value: any) => {
    const next = [...features];
    next[idx] = { ...next[idx], [key]: value };
    onChange?.(next);
  };

  return (
    <div className="rounded-lg bg-white border p-3 space-y-3">
      {features.map((f, i) => (
        <div key={i} className="border rounded p-2">
          <div>
            <label className="text-xs text-gray-500">Feature name</label>
            {editable ? (
              <input className="w-full border rounded p-2" value={f.name} onChange={(e) => updateFeature(i, 'name', e.target.value)} />
            ) : (
              <p className="font-medium">{f.name}</p>
            )}
          </div>
          <div>
            <label className="text-xs text-gray-500">Description</label>
            {editable ? (
              <textarea className="w-full border rounded p-2" value={f.description} onChange={(e) => updateFeature(i, 'description', e.target.value)} />
            ) : (
              <p className="text-sm">{f.description}</p>
            )}
          </div>
          <div>
            <label className="text-xs text-gray-500">UX rationale</label>
            {editable ? (
              <textarea className="w-full border rounded p-2" value={f.rationale} onChange={(e) => updateFeature(i, 'rationale', e.target.value)} />
            ) : (
              <p className="text-sm">{f.rationale}</p>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
