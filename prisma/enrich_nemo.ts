import fs from "fs";
import path from "path";

async function run() {
  const filePath = path.join(process.cwd(), "prisma", "data.json");
  const data = JSON.parse(fs.readFileSync(filePath, "utf-8"));

  const startersAnalysis = ["Technisch", "In Sachen", "Dank", "Besonders", "Architektonisch", "Mit Blick auf", "Die Grafikkarte", "Der Name"]; 
  // Neue Starter für Specs-Fokus
  const startersMonitor = ["Mindestens", "Ein Monitor mit", "Erforderlich sind", "Hinsichtlich der", "Für das Optimum", "Sinnvoll ist", "Idealerweise"];

  for (const gpu of data.gpus) {
    if (gpu.analysisText && gpu.analysisText !== "" && !gpu.analysisText.includes("Keine Analyse")) continue;

    const startA = startersAnalysis[Math.floor(Math.random() * startersAnalysis.length)].replace("Der Name", gpu.name);
    const startM = startersMonitor[Math.floor(Math.random() * startersMonitor.length)];

    console.log(`🤖 [${gpu.name}] -> Specs-Mode aktiv`);

    try {
      const response = await fetch("http://localhost:11434/api/generate", {
        method: "POST",
        body: JSON.stringify({
          model: "mistral-nemo",
          prompt: `Analysiere die ${gpu.name} (Rang #${gpu.rank}, ${gpu.vram}GB VRAM).
          
          AUFGABE:
          - Satz 1: Technische Analyse. BEGINNE zwingend mit: "${startA}".
          - Satz 2: Monitor-Empfehlung für ${gpu.targetRes}. BEGINNE zwingend mit: "${startM}".
          
          STRENGSTE REGELN FÜR SATZ 2:
          - Nenne NIEMALS Marken oder Modellnamen (kein ASUS, Samsung, LG etc.).
          - Nenne NUR technische Kriterien: Auflösung, Bildwiederholrate (Hz) und Panel-Typen (OLED, IPS).
          - Beziehe dich auf die Leistung der Karte (z.B. 144Hz für High-End).
          
          Antworte NUR als JSON: {"analysisText": "...", "recommendationText": "..."}`,
          stream: false,
          format: "json",
          options: { temperature: 0.8 }
        })
      });

      const result: any = await response.json();
      const ai = JSON.parse(result.response);

      gpu.analysisText = ai.analysisText;
      gpu.recommendationText = ai.recommendationText;

      fs.writeFileSync(filePath, JSON.stringify(data, null, 2), "utf-8");
      console.log(`✅ ${gpu.name} gespeichert.`);

    } catch (err) {
      console.error(`❌ Fehler bei ${gpu.name}`);
    }
  }
}

run();