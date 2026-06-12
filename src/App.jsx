import StringGenerator from './StringGenerator';
import Translator from './Translator';

export default function App() {
  return (
    <div className="min-h-screen bg-slate-900 text-white font-sans selection:bg-indigo-500/30">
      {/* Header Banner */}
      <header className="bg-slate-800 border-b border-slate-700 py-6 text-center shadow-md">
        <h1 className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-emerald-400 tracking-wider uppercase">
          QSkill Internship Dashboard 🚀
        </h1>
        <p className="text-slate-400 text-sm mt-1 font-medium">Slab 1 Complete Functional Workspace</p>
      </header>

      {/* Main Container rendering both complete components */}
      <main className="max-w-6xl mx-auto py-8 px-4 grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
        <div className="bg-slate-800/40 rounded-3xl p-2 border border-slate-700/40 shadow-2xl backdrop-blur-sm">
          <StringGenerator />
        </div>
        <div className="bg-slate-800/40 rounded-3xl p-2 border border-slate-700/40 shadow-2xl backdrop-blur-sm">
          <Translator />
        </div>
      </main>
    </div>
  );
}