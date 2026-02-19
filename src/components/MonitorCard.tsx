// src/components/MonitorCard.tsx
import { ExternalLink, Monitor as MonitorIcon, Zap } from 'lucide-react';
import Image from 'next/image';

interface MonitorCardProps {
  monitor: any;
  gpuTargetRes: string;
  isPriceTip: boolean;
}

export default function MonitorCard({ monitor, gpuTargetRes, isPriceTip }: MonitorCardProps) {
  // Wir prüfen, ob die Auflösung des Monitors die Zielauflösung der GPU enthält
  const isPerfectMatch = monitor.resolution?.toLowerCase().includes(gpuTargetRes?.toLowerCase());

  return (
    <div className="group relative bg-white dark:bg-zinc-900 rounded-2xl border border-slate-200 dark:border-zinc-800 p-6 flex flex-col transition-all hover:shadow-xl hover:-translate-y-1">
      
      {/* BADGE-SEKTION */}
      <div className="flex justify-between items-start mb-4">
        <div className="flex flex-wrap gap-1.5">
            {isPerfectMatch && (
              <span className="bg-blue-600 text-white text-[10px] font-black px-2 py-0.5 rounded-md w-fit uppercase tracking-tighter">
                Perfektes Match
              </span>
            )}
            {isPriceTip && (
              <span className="bg-emerald-500 text-white text-[10px] font-black px-2 py-0.5 rounded-md w-fit uppercase tracking-tighter animate-pulse">
                Preistipp
              </span>
            )}
            {/* NEU: Hz-Badge für sofortige Sichtbarkeit */}
            <span className="bg-slate-100 dark:bg-zinc-800 text-slate-600 dark:text-zinc-300 text-[10px] font-black px-2 py-0.5 rounded-md w-fit uppercase tracking-tighter flex items-center gap-1">
              <Zap size={10} className="fill-current" /> {monitor.hz}Hz
            </span>
        </div>
        <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{monitor.brand}</span>
      </div>

      {/* PRODUKTBILD */}
        <div className="relative w-full h-40 mb-6 bg-slate-50 dark:bg-zinc-800/50 rounded-xl overflow-hidden border border-slate-100 dark:border-zinc-800">
            {monitor.imageUrl ? (
            <Image 
                src={monitor.imageUrl} 
                alt={monitor.name}
                fill // Füllt den Container aus
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw" // Hilft dem Browser bei der Auswahl der Auflösung
                className="object-contain p-4 group-hover:scale-110 transition-transform duration-500"
            />
            ) : (
            <div className="flex items-center justify-center h-full">
                <MonitorIcon size={48} className="text-slate-200" />
            </div>
            )}
      </div>

      <h3 className="text-lg font-bold mb-4 h-14 line-clamp-2 leading-tight group-hover:text-blue-600 transition-colors">
        {monitor.name}
      </h3>
      
      {/* FOOTER MIT PREIS & DEAL */}
      <div className="mt-auto flex justify-between items-end border-t border-slate-100 dark:border-zinc-800 pt-6">
          <div>
              <p className="text-[10px] text-slate-400 uppercase font-black tracking-widest mb-1">Live Preis-Check</p>
              <p className="text-2xl font-black text-blue-600">{monitor.price}€</p>
          </div>
          <div className="bg-zinc-900 dark:bg-white dark:text-black text-white px-5 py-2.5 rounded-xl font-bold flex items-center gap-2 group-hover:bg-blue-600 group-hover:text-white transition-all shadow-lg shadow-zinc-900/10">
            Deal <ExternalLink size={16} />
          </div>
      </div>
    </div>
  );
}