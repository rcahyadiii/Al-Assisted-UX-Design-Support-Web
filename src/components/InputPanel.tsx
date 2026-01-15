type Props = {
  problem: string;
  setProblem: (v: string) => void;
  targetUser: string;
  setTargetUser: (v: string) => void;
  designGoal: string;
  setDesignGoal: (v: string) => void;
  onGenerate: () => void;
  loading: boolean;
};

export default function InputPanel({ problem, setProblem, targetUser, setTargetUser, designGoal, setDesignGoal, onGenerate, loading }: Props) {
  return (
    <section className="rounded-lg bg-white border p-4">
      <h3 className="text-lg font-semibold">Input Panel</h3>
      <div className="grid md:grid-cols-2 gap-4 mt-3">
        <div className="md:col-span-2">
          <label className="text-sm text-gray-600">Product / App idea</label>
          <textarea
            value={problem}
            onChange={(e) => setProblem(e.target.value)}
            className="mt-1 w-full rounded border p-2 h-28"
            placeholder="Describe the product problem or idea..."
          />
        </div>
        <div>
          <label className="text-sm text-gray-600">Target user (optional)</label>
          <input
            value={targetUser}
            onChange={(e) => setTargetUser(e.target.value)}
            className="mt-1 w-full rounded border p-2"
            placeholder="e.g., busy college students"
          />
        </div>
        <div>
          <label className="text-sm text-gray-600">Design goal (optional)</label>
          <select
            value={designGoal}
            onChange={(e) => setDesignGoal(e.target.value)}
            className="mt-1 w-full rounded border p-2"
          >
            <option value="">Choose a goal</option>
            <option value="increase-engagement">Increase engagement</option>
            <option value="reduce-friction">Reduce friction</option>
            <option value="improve-onboarding">Improve onboarding</option>
            <option value="boost-conversion">Boost conversion</option>
          </select>
        </div>
      </div>
      <div className="mt-4">
        <button disabled={loading || !problem} onClick={onGenerate} className="px-4 py-2 rounded bg-brand text-white hover:bg-brand-dark disabled:opacity-50">
          {loading ? 'Generating…' : 'Generate UX Artifacts'}
        </button>
      </div>
      <p className="mt-3 text-xs text-gray-500">This AI assists ideation; structured prompt engineering runs behind the scenes.</p>
    </section>
  );
}
