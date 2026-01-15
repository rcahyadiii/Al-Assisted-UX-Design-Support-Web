type Props = { onStart: () => void };

export default function Landing({ onStart }: Props) {
  return (
    <section className="container-app py-16">
      <div className="max-w-3xl">
        <h2 className="text-3xl font-semibold">AI-Assisted UX Design Support for Early-Stage Product Ideation</h2>
        <p className="mt-3 text-gray-600">Turn product problems into structured UX insights with AI. Generate personas, journeys, and feature ideas with designer control.</p>
        <div className="mt-6 flex gap-3">
          <button onClick={onStart} className="px-4 py-2 rounded bg-brand text-white hover:bg-brand-dark">Start Designing</button>
          <a href="https://" className="px-4 py-2 rounded border border-gray-300 text-gray-700 hover:bg-gray-100">Learn more</a>
        </div>
      </div>
    </section>
  );
}
