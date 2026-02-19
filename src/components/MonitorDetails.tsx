// src/components/MonitorDetails.tsx
"use client";

import { X, Check, Zap, Info, ExternalLink } from 'lucide-react';
import { useEffect } from 'react';
import Image from 'next/image';

export default function MonitorDetails({ monitor, onClose }: { monitor: any; onClose: () => void }) {
  // Bonus: Schließen mit der ESC-Taste
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [onClose]);

  if (!monitor) return null;

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-end bg-black/60 backdrop-blur-sm transition-opacity"
      onClick={onClose} // Klick auf den dunklen Hintergrund schließt das Fenster
    >
      <div 
        className="h-full w-full max-w-xl bg-white dark:bg-zinc-900 shadow-2xl animate-in slide-in-from-right duration-300 overflow-y-auto"
        onClick={(e) => e.stopPropagation()} // Verhindert, dass Klicks INSIDE das Fenster es schließen
      >
        {/* Header */}
        <div className="sticky top-0 bg-white/80 dark:bg-zinc-900/80 backdrop-blur-md p-6 border-b flex justify-between items-center z-10">
          <h4 className="text-2xl font-black">{monitor.brand} Details</h4>
          <button 
            onClick={onClose} 
            className="p-2 hover:bg-slate-100 dark:hover:bg-zinc-800 rounded-full transition-colors"
          >
            <X size={24} />
          </button>
        </div>

        <div className="p-8 space-y-8">
          {/* Produktbild Sektion */}
            <div className="bg-slate-50 dark:bg-zinc-800 rounded-3xl p-10 flex items-center justify-center relative min-h-[300px]">
            {monitor.imageUrl && (
                <Image 
                src={monitor.imageUrl} 
                alt={monitor.name} 
                fill
                className="object-contain p-6 drop-shadow-2xl" 
                priority // Lädt dieses Bild sofort, da es für den Nutzer wichtig ist
                />
            )}
            </div>

          <div>
            <h3 className="text-3xl font-bold mb-2">{monitor.name}</h3>
            <div className="flex gap-2">
              <span className="px-3 py-1 bg-blue-600 text-white text-xs font-bold rounded-full uppercase">
                {monitor.resolution}
              </span>
              <span className="px-3 py-1 bg-slate-100 dark:bg-zinc-800 text-xs font-bold rounded-full">
                {monitor.hz}Hz
              </span>
            </div>
          </div>

          {/* Grid für Specs */}
          <div className="grid grid-cols-2 gap-4">
            {[
              { label: "Panel Typ", value: monitor.panel, icon: <Info size={16}/> },
              { label: "Größe", value: `${monitor.size} Zoll`, icon: <Zap size={16}/> },
              { label: "Preis", value: `${monitor.price}€`, icon: <Check size={16}/> },
            ].map((item, i) => (
              <div key={i} className="p-4 rounded-2xl border border-slate-100 dark:border-zinc-800">
                <div className="flex items-center gap-2 text-slate-400 text-xs font-bold uppercase mb-1">
                  {item.icon} {item.label}
                </div>
                <div className="font-bold text-lg">{item.value}</div>
              </div>
            ))}
          </div>

          {/* Kauf-Button */}
          <a 
            href={monitor.affiliateLink} 
            target="_blank" 
            className="flex items-center justify-center gap-3 w-full bg-blue-600 hover:bg-blue-700 text-white py-5 rounded-2xl font-black text-xl shadow-lg shadow-blue-600/20 transition-all"
          >
            Jetzt Deal prüfen <ExternalLink size={20} />
          </a>
        </div>
      </div>
    </div>
  );
}