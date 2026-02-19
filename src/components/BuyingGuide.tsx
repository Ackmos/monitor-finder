// src/components/BuyingGuide.tsx
import { Target, Lightbulb } from 'lucide-react';

export default function BuyingGuide({ gpu }: { gpu: any }) {
  if (!gpu.analysisText && !gpu.recommendationText) return null;

  return (
    <section className="mt-20 space-y-8">
      <div className="grid md:grid-cols-2 gap-8">
        
        {/* Feld 1: Die Hardware-Analyse */}
        <div className="p-8 bg-white dark:bg-zinc-900 rounded-3xl border border-slate-200 dark:border-zinc-800 shadow-sm">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 bg-blue-100 dark:bg-blue-900/30 text-blue-600 rounded-lg">
              <Target size={24} />
            </div>
            <h2 className="text-2xl font-bold">Hardware-Analyse</h2>
          </div>
          <div className="prose dark:prose-invert text-slate-600 dark:text-zinc-400 leading-relaxed">
            {gpu.analysisText || `Die ${gpu.name} bietet mit ${gpu.vram}GB VRAM eine solide Basis für ${gpu.targetRes}.`}
          </div>
        </div>

        {/* Feld 2: Die Monitor-Empfehlung */}
        <div className="p-8 bg-slate-900 rounded-3xl text-white shadow-xl">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 bg-blue-600 rounded-lg text-white">
              <Lightbulb size={24} />
            </div>
            <h2 className="text-2xl font-bold">Monitor-Empfehlung</h2>
          </div>
          <div className="opacity-90 leading-relaxed">
            {gpu.recommendationText || `Für dieses Setup empfehlen wir ein Display, das die ${gpu.targetRes} Auflösung voll ausnutzt.`}
          </div>
        </div>

      </div>
    </section>
  );
}