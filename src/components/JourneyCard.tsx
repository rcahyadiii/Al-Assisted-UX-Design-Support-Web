import { Journey } from '../lib/types';

type Props = {
  journey: Journey;
  editable?: boolean;
  onChange?: (j: Journey) => void;
};

export default function JourneyCard({ journey, editable, onChange }: Props) {
  const updateStep = (idx: number, key: keyof Journey['steps'][number], value: any) => {
    const steps = [...journey.steps];
    steps[idx] = { ...steps[idx], [key]: value };
    onChange?.({ ...journey, steps });
  };

  return (
    <div className="rounded-lg bg-white border p-3 space-y-3">
      {journey.steps.map((s, i) => (
        <div key={i} className="border rounded p-2">
          <div className="flex items-center justify-between">
            <span className="text-xs text-gray-500">Step {i + 1}</span>
          </div>
          <div className="grid grid-cols-1 gap-2 mt-2">
            <div>
              <label className="text-xs text-gray-500">User actions</label>
              {editable ? (
                <input className="w-full border rounded p-2" value={s.actions} onChange={(e) => updateStep(i, 'actions', e.target.value)} />
              ) : (
                <p className="text-sm">{s.actions}</p>
              )}
            </div>
            <div>
              <label className="text-xs text-gray-500">Pain points</label>
              {editable ? (
                <input className="w-full border rounded p-2" value={s.painPoints} onChange={(e) => updateStep(i, 'painPoints', e.target.value)} />
              ) : (
                <p className="text-sm">{s.painPoints}</p>
              )}
            </div>
            <div>
              <label className="text-xs text-gray-500">Opportunities</label>
              {editable ? (
                <input className="w-full border rounded p-2" value={s.opportunities} onChange={(e) => updateStep(i, 'opportunities', e.target.value)} />
              ) : (
                <p className="text-sm">{s.opportunities}</p>
              )}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
