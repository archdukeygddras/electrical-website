import fs from 'fs';
import path from 'path';

const rentalsDir = path.join(process.cwd(), 'rentals');
const files = fs.readdirSync(rentalsDir).filter(f => f.endsWith('.html'));

files.forEach(file => {
  const fullPath = path.join(rentalsDir, file);
  let content = fs.readFileSync(fullPath, 'utf8');
  let changed = false;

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
          class="flex items-center gap-4 px-4 py-3 rounded-lg text-on-surface-variant hover:bg-surface-variant hover:text-amber-400 transition-colors"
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
          class="flex items-center gap-4 px-4 py-3 rounded-lg bg-amber-400/10 text-amber-400 font-bold transition-colors"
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
    console.log(`Updated rentals/${file}`);
  }
});
