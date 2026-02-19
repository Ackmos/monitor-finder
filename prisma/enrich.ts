import axios from 'axios';
import * as fs from 'fs';

const API_KEY = 'b3c7f665c44ac11beeefa02017b15af6b11fc459'; // Hier deinen Key einfügen

async function fetchImage(name: string) {
  try {
    const response = await axios.post('https://google.serper.dev/images', {
      q: `${name} product image amazon`,
      gl: 'de',
      num: 1
    }, {
      headers: { 'X-API-KEY': API_KEY, 'Content-Type': 'application/json' }
    });

    return response.data.images[0]?.imageUrl || null;
  } catch (error) {
    console.error(`Fehler bei ${name}:`, error);
    return null;
  }
}

async function main() {
  const dataPath = './prisma/data.json';
  const data = JSON.parse(fs.readFileSync(dataPath, 'utf-8'));

  console.log("📸 Starte Bildsuche für 50 Monitore...");

  for (let monitor of data.monitors) {
    if (!monitor.imageUrl || monitor.imageUrl === "") {
      const url = await fetchImage(monitor.name);
      if (url) {
        monitor.imageUrl = url;
        console.log(`✅ Bild gefunden für: ${monitor.name}`);
      }
      // 500ms Pause, um die API nicht zu fluten
      await new Promise(r => setTimeout(r, 500));
    }
  }

  fs.writeFileSync(dataPath, JSON.stringify(data, null, 2));
  console.log("✨ Alle Bilder in data.json gespeichert!");
}

main();