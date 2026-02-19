import React from 'react';
import { prisma } from "@/lib/prisma";
import Link from 'next/link';
import SearchField from '../components/SearchFields';
import { Search, Cpu, Monitor as MonitorIcon, ChevronRight, Zap, Trophy } from 'lucide-react';

export default async function HomePage() {
  // Wir laden alle verfügbaren GPUs für die Schnellauswahl
  const gpus = await prisma.gpu.findMany({
    orderBy: { rank: 'desc' }
  });

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-zinc-950 text-slate-900 dark:text-zinc-50 font-sans">
      
      {/* MEGA HERO SECTION */}
      <section className="relative pt-20 pb-32 overflow-hidden border-b border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-900">
        {/* Subtile Hintergrund-Deko */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full opacity-10 pointer-events-none">
          <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-500 rounded-full blur-[120px]" />
          <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-purple-500 rounded-full blur-[120px]" />
        </div>

        <div className="max-w-6xl mx-auto px-6 relative z-10 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 text-sm font-bold border border-blue-100 dark:border-blue-800 mb-8 animate-fade-in">
            <Zap size={16} />
            <span>AI-Powered Hardware Matching 2026</span>
          </div>
          
          <h1 className="text-6xl md:text-7xl font-black tracking-tighter mb-8 leading-[1.1]">
            Finde den Monitor, der <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-500">
              dein Setup verdient.
            </span>
          </h1>

          <p className="text-xl text-slate-500 dark:text-zinc-400 max-w-2xl mx-auto mb-12 leading-relaxed">
            Wähle deine Hardware aus und unsere Algorithmen berechnen das perfekte Display-Match basierend auf FPS-Benchmarks, VRAM-Auslastung und Panel-Technologie.
          </p>

          {/* QUICK SEARCH AREA */}
            <SearchField items={gpus.map(g => ({ name: g.name, slug: g.slug }))} />
        </div>
      </section>

      {/* GPU SELECTION GRID */}
      <main className="max-w-6xl mx-auto px-6 py-24">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <h2 className="text-3xl font-black mb-2">Beliebte Setups</h2>
            <p className="text-slate-500 dark:text-zinc-400 font-medium">Wähle deine Hardware für eine detaillierte Analyse.</p>
          </div>
          <div className="flex items-center gap-2 text-sm font-bold text-blue-600 dark:text-blue-400">
            Alle Grafikkarten anzeigen <ChevronRight size={16} />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {gpus.map((gpu) => (
            <Link 
              key={gpu.id} 
              href={`/monitor-fuer/${gpu.slug}`}
              className="group relative p-8 bg-white dark:bg-zinc-900 rounded-3xl border border-slate-200 dark:border-zinc-800 hover:border-blue-500 dark:hover:border-blue-500 transition-all duration-300 hover:shadow-2xl hover:-translate-y-1"
            >
              <div className="flex justify-between items-start mb-6">
                <div className="p-3 rounded-2xl bg-slate-100 dark:bg-zinc-800 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                  <Cpu size={24} />
                </div>
                {gpu.rank >= 90 && (
                  <div className="flex items-center gap-1 text-[10px] font-black uppercase tracking-widest text-amber-500 bg-amber-500/10 px-2 py-1 rounded">
                    <Trophy size={10} /> Enthusiast Tier
                  </div>
                )}
              </div>

              <h3 className="text-2xl font-bold mb-1">{gpu.name}</h3>
              <p className="text-slate-500 dark:text-zinc-500 text-sm mb-6 italic">Empfohlen für {gpu.targetRes} Gaming</p>
              
              <div className="flex items-center justify-between mt-auto">
                <div className="flex gap-4">
                  <div className="text-center">
                    <p className="text-[10px] uppercase font-bold text-slate-400">VRAM</p>
                    <p className="font-bold">{gpu.vram}GB</p>
                  </div>
                  <div className="w-px h-8 bg-slate-100 dark:bg-zinc-800"></div>
                  <div className="text-center">
                    <p className="text-[10px] uppercase font-bold text-slate-400">Rank</p>
                    <p className="font-bold text-blue-500">#{gpu.rank}</p>
                  </div>
                </div>
                <div className="w-10 h-10 rounded-full bg-slate-50 dark:bg-zinc-800 flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition-all">
                  <ChevronRight size={20} />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </main>

      {/* FOOTER */}
      <footer className="bg-white dark:bg-zinc-900 border-t border-slate-200 dark:border-zinc-800 py-12">
        <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2 font-black text-xl">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white italic">M</div>
            MonitorFinder<span className="text-blue-600">.ai</span>
          </div>
          <p className="text-slate-400 text-sm italic">
            Präzise Hardware-Empfehlungen basierend auf SQL-Datenbanken & AI.
          </p>
        </div>
      </footer>
    </div>
  );
}