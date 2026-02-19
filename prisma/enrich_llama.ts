import fs from "fs";
import path from "path";

async function run() {
  const filePath = path.join(process.cwd(), "prisma", "data.json");
  const data = JSON.parse(fs.readFileSync(filePath, "utf-8"));
  const gpus = data.gpus;

  for (let gpu of gpus) {
    if (gpu.analysisText && gpu.analysisText !== "Keine Analyse verfügbar") continue;

    console.log(`\n🔍 Teste GPU: ${gpu.name}`);

    try {
      const response = await fetch("http://localhost:11434/api/generate", {
        method: "POST",
        body: JSON.stringify({
          model: "llama3.1:8b",
          prompt: `Schreibe genau zwei Sätze über die ${gpu.name} (${gpu.vram}GB VRAM).
                   Satz 1: Eine technische Analyse (kurz). 
                   Satz 2: Eine Monitor-Empfehlung (kurz).
                   Niemals mit "Die Grafikkarte" "Die Nvidia RTX.." "Die Radeon..." anfangen.
                   Die Sätze solltens ich auch nie wiederholen.
                   Antworte NUR als JSON mit zwei Feldern.`,
          stream: false,
          format: "json",
          options: { temperature: 0.7, repeat_penalty: 1.1 }
        })
      });

      const result: any = await response.json();
      console.log("🤖 KI-Rohdaten:", result.response); // Hier sehen wir den echten Text!

      const ai = JSON.parse(result.response);
      const values = Object.values(ai); // Wir nehmen einfach alle Werte, egal wie die Keys heißen

      // Wir weisen die ersten beiden gefundenen Texte zu
      gpu.analysisText = values[0] ? String(values[0]) : "Fehler beim Laden";
      gpu.recommendationText = values[1] ? String(values[1]) : "Fehler beim Laden";

      fs.writeFileSync(filePath, JSON.stringify(data, null, 2), "utf-8");
      console.log(`✅ Gespeichert für ${gpu.name}`);

    } catch (err) {
      console.error(`❌ Fehler bei ${gpu.name}:`, err);
    }
  }
}

run();