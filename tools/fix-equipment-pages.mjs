import fs from 'fs';
import path from 'path';

const equipmentDir = path.join(process.cwd(), 'equipment');
const files = fs.readdirSync(equipmentDir).filter(f => f.endsWith('.html'));

files.forEach(file => {
  const fullPath = path.join(equipmentDir, file);
  let content = fs.readFileSync(fullPath, 'utf8');
  let changed = false;

  // 1. Ensure opening <main> tag exists before <article class="equipment-detail">
  if (!content.includes('<main') && content.includes('</main>')) {
    content = content.replace(/(\s*)<article class="equipment-detail">/, '$1<main class="container mx-auto px-4 py-8 max-w-4xl">\n$1  <article class="equipment-detail">');
    changed = true;
    console.log(`Added <main> tag in ${file}`);
  }

  // 2. Ensure mobile drawer links inside equipment/*.html are complete and accurate
  if (content.includes('id="nav-drawer-mobile"')) {
    const fullNavBlock = `      <nav class="flex-1 py-6 px-4 space-y-2 overflow-y-auto">
        <a
          class="flex items-center gap-4 px-4 py-3 rounded-lg text-on-surface-variant hover:bg-surface-variant hover:text-amber-400 transition-colors"
          href="../index.html"
          onclick="toggleMobileMenu()"
        >
          <span class="material-symbols-outlined">home</span>
          <span>Home</span>
        </a>
        <a
          class="flex items-center gap-4 px-4 py-3 rounded-lg text-on-surface-variant hover:bg-surface-variant hover:text-amber-400 transition-colors"
          href="../menu.html"
          onclick="toggleMobileMenu()"
        >
          <span class="material-symbols-outlined">inventory_2</span>
          <span>Materials</span>
        </a>
        <a
          class="flex items-center gap-4 px-4 py-3 rounded-lg bg-amber-400/10 text-amber-400 font-bold transition-colors"
          href="../equipment-order.html"
          onclick="toggleMobileMenu()"
        >
          <span class="material-symbols-outlined">construction</span>
          <span>Equipment</span>
        </a>
        <a
          class="flex items-center gap-4 px-4 py-3 rounded-lg text-on-surface-variant hover:bg-surface-variant hover:text-amber-400 transition-colors"
          href="../solar-cctv.html"
          onclick="toggleMobileMenu()"
        >
          <span class="material-symbols-outlined">solar_power</span>
          <span>Solar &amp; CCTV</span>
        </a>
        <a
          class="flex items-center gap-4 px-4 py-3 rounded-lg text-on-surface-variant hover:bg-surface-variant hover:text-amber-400 transition-colors"
          href="../services.html"
          onclick="toggleMobileMenu()"
        >
          <span class="material-symbols-outlined">lightbulb</span>
          <span>Event Rentals</span>
        </a>
        <a
          class="flex items-center gap-4 px-4 py-3 rounded-lg text-on-surface-variant hover:bg-surface-variant hover:text-amber-400 transition-colors"
          href="../preorder.html"
          onclick="toggleMobileMenu()"
        >
          <span class="material-symbols-outlined">devices</span>
          <span>Electronics</span>
        </a>
        <a
          class="flex items-center gap-4 px-4 py-3 rounded-lg text-on-surface-variant hover:bg-surface-variant hover:text-amber-400 transition-colors"
          href="../charging-station.html"
          onclick="toggleMobileMenu()"
        >
          <span class="material-symbols-outlined">battery_charging_full</span>
          <span>Charging Station</span>
        </a>
        <a
          class="flex items-center gap-4 px-4 py-3 rounded-lg text-on-surface-variant hover:bg-surface-variant hover:text-amber-400 transition-colors"
          href="../contact.html"
          onclick="toggleMobileMenu()"
        >
          <span class="material-symbols-outlined">location_on</span>
          <span>Contact Us</span>
        </a>
      </nav>`;

    content = content.replace(/<nav class="flex-1 py-6 px-4 space-y-2">[\s\S]*?<\/nav>/, fullNavBlock);
    changed = true;
  }

  if (changed) {
    fs.writeFileSync(fullPath, content, 'utf8');
  }
});
console.log('Equipment pages updated.');
