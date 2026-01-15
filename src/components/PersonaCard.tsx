import { Persona } from '../lib/types';

type Props = {
  persona: Persona;
  editable?: boolean;
  onChange?: (p: Persona) => void;
};

export default function PersonaCard({ persona, editable, onChange }: Props) {
  const update = (key: keyof Persona, value: any) => onChange?.({ ...persona, [key]: value });

  return (
    <div className="rounded-lg bg-white border p-3 space-y-2">
      <div>
        <label className="text-xs text-gray-500">Name</label>
        {editable ? (
          <input className="w-full border rounded p-2" value={persona.name} onChange={(e) => update('name', e.target.value)} />
        ) : (
          <p className="font-medium">{persona.name}</p>
        )}
      </div>
      <div>
        <label className="text-xs text-gray-500">Goals</label>
        {editable ? (
          <textarea className="w-full border rounded p-2" value={persona.goals.join('\n')} onChange={(e) => update('goals', e.target.value.split('\n'))} />
        ) : (
          <ul className="list-disc ml-5 text-sm text-gray-700">{persona.goals.map((g, i) => <li key={i}>{g}</li>)}</ul>
        )}
      </div>
      <div>
        <label className="text-xs text-gray-500">Pain points</label>
        {editable ? (
          <textarea className="w-full border rounded p-2" value={persona.painPoints.join('\n')} onChange={(e) => update('painPoints', e.target.value.split('\n'))} />
        ) : (
          <ul className="list-disc ml-5 text-sm text-gray-700">{persona.painPoints.map((g, i) => <li key={i}>{g}</li>)}</ul>
        )}
      </div>
      <div>
        <label className="text-xs text-gray-500">Behaviors</label>
        {editable ? (
          <textarea className="w-full border rounded p-2" value={persona.behaviors.join('\n')} onChange={(e) => update('behaviors', e.target.value.split('\n'))} />
        ) : (
          <ul className="list-disc ml-5 text-sm text-gray-700">{persona.behaviors.map((g, i) => <li key={i}>{g}</li>)}</ul>
        )}
      </div>
    </div>
  );
}
