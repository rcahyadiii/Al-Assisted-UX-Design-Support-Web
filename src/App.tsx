import { useState } from 'react';
import Landing from './components/Landing';
import InputPanel from './components/InputPanel';
import OutputPanel from './components/OutputPanel';
import { GeneratedArtifacts } from './lib/types';
import { generateArtifacts, regenerateSection, refineSection } from './lib/api';

export default function App() {
  const [route, setRoute] = useState<'landing' | 'tool'>('landing');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [problem, setProblem] = useState('');
  const [targetUser, setTargetUser] = useState('');
  const [designGoal, setDesignGoal] = useState('');
  const [artifacts, setArtifacts] = useState<GeneratedArtifacts | null>(null);

  const onGenerate = async () => {
    setLoading(true);
    setError(null);
    try {
      const result = await generateArtifacts({ problem, targetUser, designGoal });
      setArtifacts(result);
      setRoute('tool');
    } catch (e: any) {
      setError(e?.message || 'Failed to generate.');
    } finally {
      setLoading(false);
    }
  };

  const onRegenerate = async (section: 'persona' | 'journey' | 'features') => {
    if (!artifacts) return;
    setLoading(true);
    setError(null);
    try {
      const updated = await regenerateSection({ section, problem, targetUser, designGoal });
      setArtifacts({ ...artifacts, [section]: updated });
    } catch (e: any) {
      setError(e?.message || 'Failed to regenerate.');
    } finally {
      setLoading(false);
    }
  };

  const onRefine = async (section: 'persona' | 'journey' | 'features', current: any) => {
    if (!artifacts) return;
    setLoading(true);
    setError(null);
    try {
      const refined = await refineSection({ section, current, problem, targetUser, designGoal });
      setArtifacts({ ...artifacts, [section]: refined });
    } catch (e: any) {
      setError(e?.message || 'Failed to refine.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <header className="border-b bg-white">
        <div className="container-app py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 rounded bg-brand" />
            <h1 className="font-semibold">UX Ideation AI</h1>
          </div>
          <nav className="text-sm text-gray-600">
            <button className="hover:text-gray-900" onClick={() => setRoute('landing')}>Home</button>
          </nav>
        </div>
      </header>

      {route === 'landing' && (
        <Landing onStart={() => setRoute('tool')} />
      )}

      {route === 'tool' && (
        <main className="container-app py-6">
          <InputPanel
            problem={problem}
            setProblem={setProblem}
            targetUser={targetUser}
            setTargetUser={setTargetUser}
            designGoal={designGoal}
            setDesignGoal={setDesignGoal}
            onGenerate={onGenerate}
            loading={loading}
          />

          {error && (
            <div className="mt-4 rounded bg-red-50 border border-red-200 p-3 text-red-700 text-sm">{error}</div>
          )}

          {artifacts && (
            <OutputPanel
              artifacts={artifacts}
              setArtifacts={setArtifacts}
              onRegenerate={onRegenerate}
              onRefine={onRefine}
              loading={loading}
            />
          )}

          <p className="text-xs text-gray-500 mt-8">AI suggestions are starting points. Review and edit for your product context.</p>
        </main>
      )}
    </div>
  );
}
