import './styles/globals.css';

function IndexPopup() {
  return (
    <main className="w-72 bg-slate-950 p-5 text-white">
      <div className="space-y-2">
        <p className="text-xs font-semibold uppercase tracking-wide text-cyan-300">Aether</p>
        <h1 className="text-lg font-medium">Calm productivity dashboard</h1>
        <p className="text-sm text-white/60">
          Open a new tab to use your focus space, widgets, shortcuts, and settings.
        </p>
      </div>
    </main>
  );
}

export default IndexPopup;
