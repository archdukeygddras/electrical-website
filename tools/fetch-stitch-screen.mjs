import { mkdir, writeFile } from "node:fs/promises";
import { config } from "dotenv";
import { stitch } from "@google/stitch-sdk";

config();

const projectId = "821313280781856864";
const screens = [
  {
    title: "Home - Services Grid",
    screenId: "76c7a80228694cfdb5c304a92049a9cd",
    outDir: "stitch/home-services-grid",
  },
  {
    title: "Event Rentals: Lights & Costumes",
    screenId: "46e5ce9b52034af4b4ac50030bb2a948",
    outDir: "stitch/event-rentals",
  },
  {
    title: "Materials - With Navigation",
    screenId: "b92c3e1b493c407f859975905d5fd406",
    outDir: "stitch/materials-menu",
  },
  {
    title: "Charging Station - Simple Sets",
    screenId: "64909ce5570c4144bea18aeb53b95097",
    outDir: "stitch/charging-station",
  },
  {
    title: "Materials & Services",
    screenId: "a94932ab91884111943398e8e0e11298",
    outDir: "stitch/materials-services",
  },
  {
    title: "Contact Us",
    screenId: "edbf919d87d14637b3bd48fefe8f228d",
    outDir: "stitch/contact-us",
  },
];

async function download(url, path) {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Download failed for ${path}: ${response.status}`);
  }
  const buffer = Buffer.from(await response.arrayBuffer());
  await writeFile(path, buffer);
}

for (const { title, screenId, outDir } of screens) {
  await mkdir(outDir, { recursive: true });

  const screen = await stitch.project(projectId).getScreen(screenId);
  const htmlUrl = await screen.getHtml();
  const imageUrl = await screen.getImage();

  await writeFile(
    `${outDir}/urls.json`,
    JSON.stringify({ projectId, screenId, title, htmlUrl, imageUrl }, null, 2),
  );
  await download(htmlUrl, `${outDir}/screen.html`);
  await download(imageUrl, `${outDir}/screenshot.png`);

  console.log(`Saved Stitch screen export to ${outDir}`);
}
