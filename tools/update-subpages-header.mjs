import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.join(__dirname, '..');

// Update equipment/*.html
const equipmentDir = path.join(rootDir, 'equipment');
const equipmentFiles = fs.readdirSync(equipmentDir).filter(f => f.endsWith('.html'));

equipmentFiles.forEach(file => {
  const filePath = path.join(equipmentDir, file);
  let html = fs.readFileSync(filePath, 'utf8');

  // Replace header with Home + Equipment top nav
  const headerRegex = /<header[\s\S]*?<\/header>/;
  const newEquipmentHeader = `<header
      class="bg-background dark:bg-background border-b border-outline-variant dark:border-outline-variant shadow-sm sticky top-0 z-[60] flex justify-between items-center w-full px-margin-mobile md:px-margin-desktop h-16"
    >
      <div class="flex items-center gap-3">
        <a href="../index.html" class="flex items-center gap-3">
          <span
            class="material-symbols-outlined text-secondary"
            style="font-variation-settings: 'FILL' 1;"
            >bolt</span
          >
          <h1
            class="text-title-md font-title-md font-bold tracking-tight text-secondary dark:text-secondary-fixed-dim"
          >
            ILERIOLUWA
          </h1>
        </a>
      </div>
      <nav class="hidden md:flex items-center gap-8">
        <a class="text-on-surface-variant hover:text-secondary transition-colors" href="../index.html">Home</a>
        <a class="text-secondary font-bold" href="../equipment-order.html">Equipment</a>
      </nav>
      <div class="flex items-center gap-3">
        <button
          class="menu-toggle flex md:hidden items-center justify-center p-2 rounded-lg text-secondary hover:bg-secondary/10 transition-colors cursor-pointer"
          onclick="toggleMobileMenu()"
          aria-label="Open Navigation Menu"
        >
          <span class="material-symbols-outlined text-2xl">menu</span>
        </button>
      </div>
    </header>`;

  html = html.replace(headerRegex, newEquipmentHeader);
  fs.writeFileSync(filePath, html, 'utf8');
  console.log(`Updated equipment: ${file}`);
});

// Update rentals/*.html
const rentalsDir = path.join(rootDir, 'rentals');
const rentalsFiles = fs.readdirSync(rentalsDir).filter(f => f.endsWith('.html'));

rentalsFiles.forEach(file => {
  const filePath = path.join(rentalsDir, file);
  let html = fs.readFileSync(filePath, 'utf8');

  // Replace header with Home + Rentals top nav
  const headerRegex = /<header[\s\S]*?<\/header>/;
  const newRentalsHeader = `<header
      class="bg-background dark:bg-background border-b border-outline-variant dark:border-outline-variant shadow-sm sticky top-0 z-[60] flex justify-between items-center w-full px-margin-mobile md:px-margin-desktop h-16"
    >
      <div class="flex items-center gap-3">
        <a href="../index.html" class="flex items-center gap-3">
          <span
            class="material-symbols-outlined text-secondary"
            style="font-variation-settings: 'FILL' 1;"
            >bolt</span
          >
          <h1
            class="text-title-md font-title-md font-bold tracking-tight text-secondary dark:text-secondary-fixed-dim"
          >
            ILERIOLUWA
          </h1>
        </a>
      </div>
      <nav class="hidden md:flex items-center gap-8">
        <a class="text-on-surface-variant hover:text-secondary transition-colors" href="../index.html">Home</a>
        <a class="text-secondary font-bold" href="../services.html">Rentals</a>
      </nav>
      <div class="flex items-center gap-3">
        <button
          class="menu-toggle flex md:hidden items-center justify-center p-2 rounded-lg text-secondary hover:bg-secondary/10 transition-colors cursor-pointer"
          onclick="toggleMobileMenu()"
          aria-label="Open Navigation Menu"
        >
          <span class="material-symbols-outlined text-2xl">menu</span>
        </button>
      </div>
    </header>`;

  html = html.replace(headerRegex, newRentalsHeader);
  fs.writeFileSync(filePath, html, 'utf8');
  console.log(`Updated rental: ${file}`);
});
