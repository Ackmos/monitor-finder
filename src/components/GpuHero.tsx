import { Cpu } from 'lucide-react';

interface GpuHeroProps {
  gpu: any;
  monitorCount: number;
}

export default function GpuHero({ gpu, monitorCount }: GpuHeroProps) {
  // Sicherheitshalber prüfen wir, ob gpu existiert, bevor wir auf Felder zugreifen
  if (!gpu) return null;

  return (
    <header className="relative overflow-hidden bg-white dark:bg-zinc-900 border-b border-slate-200 dark:border-zinc-800 pt-16 pb-20">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-12">
          <div className="flex-1 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 text-sm font-medium border border-blue-100 dark:border-blue-800">
              <Cpu size={16} />
              <span>Hardware Analyse Aktiv</span>
            </div>
            <h1 className="text-5xl md:text-6xl font-black tracking-tight leading-tight">
              Der perfekte Monitor für deine <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-500">
                {gpu.name}
              </span>
            </h1>
            <p className="text-xl text-slate-600 dark:text-zinc-400 max-w-2xl leading-relaxed">
              Deine {gpu.brand} Karte ist optimiert für <strong>{gpu.targetRes}</strong>. 
              Wir haben {monitorCount} passende Displays identifiziert.
            </p>
          </div>
          
          <div className="w-full md:w-80 p-6 bg-slate-900 rounded-3xl text-white shadow-2xl border border-white/10">
            <h3 className="text-xs uppercase tracking-widest text-slate-400 font-bold mb-4">Grafikkarten-Profil</h3>
            <div className="space-y-4">
              <div className="flex justify-between border-b border-white/10 pb-2">
                <span className="text-slate-400 text-sm">Empf. Auflösung</span>
                <span className="font-mono font-bold uppercase">{gpu.targetRes}</span>
              </div>
              <div className="flex justify-between border-b border-white/10 pb-2">
                <span className="text-slate-400 text-sm">Videospeicher</span>
                <span className="font-mono font-bold">{gpu.vram} GB</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400 text-sm">Power Rank</span>
                <span className="text-blue-400 font-bold">#{gpu.rank}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}