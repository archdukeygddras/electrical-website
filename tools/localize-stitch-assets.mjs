import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const screens = [
  {
    inFile: "stitch/home-services-grid/screen.html",
    outFile: "stitch/home-services-grid/screen-local.html",
    imageDir: "assets/images/stitch-home-services-grid",
    imagePath: "assets/images/stitch-home-services-grid",
  },
  {
    inFile: "stitch/event-rentals/screen.html",
    outFile: "stitch/event-rentals/screen-local.html",
    imageDir: "assets/images/stitch-event-rentals",
    imagePath: "assets/images/stitch-event-rentals",
  },
  {
    inFile: "stitch/materials-menu/screen.html",
    outFile: "stitch/materials-menu/screen-local.html",
    imageDir: "assets/images/stitch-materials-menu",
    imagePath: "assets/images/stitch-materials-menu",
  },
  {
    inFile: "stitch/charging-station/screen.html",
    outFile: "stitch/charging-station/screen-local.html",
    imageDir: "assets/images/stitch-charging-station",
    imagePath: "assets/images/stitch-charging-station",
  },
  {
    inFile: "stitch/materials-services/screen.html",
    outFile: "stitch/materials-services/screen-local.html",
    imageDir: "assets/images/stitch-materials-services",
    imagePath: "assets/images/stitch-materials-services",
  },
  {
    inFile: "stitch/contact-us/screen.html",
    outFile: "stitch/contact-us/screen-local.html",
    imageDir: "assets/images/stitch-contact-us",
    imagePath: "assets/images/stitch-contact-us",
  },
];

async function download(url, filePath) {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Failed to download ${url}: ${response.status}`);
  }
  await writeFile(filePath, Buffer.from(await response.arrayBuffer()));
}

for (const screen of screens) {
  let html = await readFile(screen.inFile, "utf8");
  await mkdir(screen.imageDir, { recursive: true });

  const urls = [
    ...new Set(
      [
        ...html.matchAll(
          /src="(https:\/\/lh3\.googleusercontent\.com\/[^"]+)"/g,
        ),
      ].map((match) => match[1]),
    ),
  ];

  for (const [index, url] of urls.entries()) {
    const fileName = `image-${String(index + 1).padStart(2, "0")}.jpg`;
    const localFile = path.join(screen.imageDir, fileName);
    const localSrc = `${screen.imagePath}/${fileName}`;
    await download(url, localFile);
    html = html.split(url).join(localSrc);
  }

  await writeFile(screen.outFile, html);
  console.log(`Localized ${urls.length} images for ${screen.inFile}`);
}
