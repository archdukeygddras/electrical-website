import { readFile, writeFile } from "node:fs/promises";

async function applyHomePage() {
  let html = await readFile(
    "stitch/home-services-grid/screen-local.html",
    "utf8",
  );

  html = html
    .replace(
      '<a class="text-label-sm font-label-sm text-secondary hover:text-secondary transition-colors" href="#">Home</a>',
      '<a class="text-label-sm font-label-sm text-secondary hover:text-secondary transition-colors" href="index.html">Home</a>',
    )
    .replace(
      '<a class="text-label-sm font-label-sm text-on-surface-variant hover:text-secondary transition-colors" href="#">Services</a>',
      '<a class="text-label-sm font-label-sm text-on-surface-variant hover:text-secondary transition-colors" href="#services">Services</a>',
    )
    .replace(
      '<a class="text-label-sm font-label-sm text-on-surface-variant hover:text-secondary transition-colors" href="#">Rentals</a>',
      '<a class="text-label-sm font-label-sm text-on-surface-variant hover:text-secondary transition-colors" href="services.html">Rentals</a>',
    )
    .replace(
      '<a class="text-label-sm font-label-sm text-on-surface-variant hover:text-secondary transition-colors" href="#">Contact</a>',
      '<a class="text-label-sm font-label-sm text-on-surface-variant hover:text-secondary transition-colors" href="contact.html">Contact</a>',
    )
    .replace(/<section class="py-20">/, '<section class="py-20" id="services">')
    .replace(
      /<a class="flex flex-col items-center justify-center text-secondary font-bold scale-90" href="#">/,
      '<a class="flex flex-col items-center justify-center text-secondary font-bold scale-90" href="index.html">',
    )
    .replace(
      /<a class="flex flex-col items-center justify-center text-on-surface-variant hover:bg-surface-container-high transition-all" href="#">\s*<span class="material-symbols-outlined" data-icon="electrical_services">/,
      '<a class="flex flex-col items-center justify-center text-on-surface-variant hover:bg-surface-container-high transition-all" href="menu.html">\n<span class="material-symbols-outlined" data-icon="electrical_services">',
    )
    .replace(
      /<a class="flex flex-col items-center justify-center text-on-surface-variant hover:bg-surface-container-high transition-all" href="#">\s*<span class="material-symbols-outlined" data-icon="lightbulb">/,
      '<a class="flex flex-col items-center justify-center text-on-surface-variant hover:bg-surface-container-high transition-all" href="services.html">\n<span class="material-symbols-outlined" data-icon="lightbulb">',
    )
    .replace(
      /<a class="flex flex-col items-center justify-center text-on-surface-variant hover:bg-surface-container-high transition-all" href="#">\s*<span class="material-symbols-outlined" data-icon="location_on">/,
      '<a class="flex flex-col items-center justify-center text-on-surface-variant hover:bg-surface-container-high transition-all" href="contact.html">\n<span class="material-symbols-outlined" data-icon="location_on">',
    )
    .replace(
      "<h3",
      '<a href="charging-station.html" style="text-decoration: none; color: inherit;"><button style="background: linear-gradient(135deg, #eac24e 0%, #b08c19 100%); color: #243141; font-weight: bold; padding: 8px 16px; border-radius: 8px; border: none; cursor: pointer; margin-bottom: 16px;">⚡ Charging Station</button></a>\n<h3',
    )
    .replace(
      "</body></html>",
      '<script src="assets/js/main.js"></script>\n</body></html>',
    );

  await writeFile("index.html", html);
}

async function applyMaterialsPage() {
  let html = await readFile(
    "stitch/materials-services/screen-local.html",
    "utf8",
  );

  html = html
    .replace(
      "<title>Ilerioluwa Electricals | Premium Materials &amp; Services</title>",
      "<title>Ilerioluwa Electricals | Materials & Services</title>",
    )
    .replace(
      '<a class="text-secondary font-label-sm text-label-sm uppercase tracking-wider" href="#">Home</a>',
      '<a class="text-secondary font-label-sm text-label-sm uppercase tracking-wider" href="index.html">Home</a>',
    )
    .replace(
      '<a class="text-on-surface-variant hover:text-secondary transition-colors font-label-sm text-label-sm uppercase tracking-wider" href="#">Services</a>',
      '<a class="text-on-surface-variant hover:text-secondary transition-colors font-label-sm text-label-sm uppercase tracking-wider" href="#services">Services</a>',
    )
    .replace(
      '<a class="text-on-surface-variant hover:text-secondary transition-colors font-label-sm text-label-sm uppercase tracking-wider" href="#">Rentals</a>',
      '<a class="text-on-surface-variant hover:text-secondary transition-colors font-label-sm text-label-sm uppercase tracking-wider" href="services.html">Rentals</a>',
    )
    .replace(
      '<a class="text-on-surface-variant hover:text-secondary transition-colors font-label-sm text-label-sm uppercase tracking-wider" href="#">Contact</a>',
      '<a class="text-on-surface-variant hover:text-secondary transition-colors font-label-sm text-label-sm uppercase tracking-wider" href="contact.html">Contact</a>',
    )
    .replace(
      '<section class="space-y-8">',
      '<section class="space-y-8" id="services">',
    )
    .replace(
      /<a class="flex flex-col items-center justify-center text-secondary font-bold" href="#">/,
      '<a class="flex flex-col items-center justify-center text-secondary font-bold" href="index.html">',
    )
    .replace(
      /<a class="flex flex-col items-center justify-center text-on-surface-variant hover:bg-surface-container-high transition-all" href="#">\s*<span class="material-symbols-outlined" data-icon="electrical_services">/,
      '<a class="flex flex-col items-center justify-center text-on-surface-variant hover:bg-surface-container-high transition-all" href="#services">\n<span class="material-symbols-outlined" data-icon="electrical_services">',
    )
    .replace(
      /<a class="flex flex-col items-center justify-center text-on-surface-variant hover:bg-surface-container-high transition-all" href="#">\s*<span class="material-symbols-outlined" data-icon="lightbulb">/,
      '<a class="flex flex-col items-center justify-center text-on-surface-variant hover:bg-surface-container-high transition-all" href="services.html">\n<span class="material-symbols-outlined" data-icon="lightbulb">',
    )
    .replace(
      /<a class="flex flex-col items-center justify-center text-on-surface-variant hover:bg-surface-container-high transition-all" href="#">\s*<span class="material-symbols-outlined" data-icon="location_on">/,
      '<a class="flex flex-col items-center justify-center text-on-surface-variant hover:bg-surface-container-high transition-all" href="contact.html">\n<span class="material-symbols-outlined" data-icon="location_on">',
    );

  // Materials page is no longer the main index - the home-services-grid is now the main page
  // await writeFile("index.html", html);
}

async function applyContactPage() {
  let html = await readFile("stitch/contact-us/screen-local.html", "utf8");

  html = html
    .replace(
      "<title>Contact &amp; Location | ILERIOLUWA Electricals</title>",
      "<title>Ilerioluwa Electricals | Contact</title>",
    )
    .replace(
      '<form class="grid grid-cols-1 md:grid-cols-2 gap-6">',
      '<form class="mailto-form grid grid-cols-1 md:grid-cols-2 gap-6" data-subject="Ilerioluwa Electricals Contact Inquiry">',
    )
    .replace(
      'placeholder="John Doe" type="text"/>',
      'name="Full Name" placeholder="John Doe" required type="text"/>',
    )
    .replace(
      'placeholder="+234 ..." type="tel"/>',
      'name="Phone Number" placeholder="+234 ..." required type="tel"/>',
    )
    .replace(
      '<option>Electrical Installation Inquiry</option>',
      '<option>Electrical Installation Inquiry</option>\n<option>CCTV Security & Surveillance Installation</option>',
    )
    .replace(
      '<select class="w-full bg-surface-container border border-outline-variant rounded-xl px-4 py-3 text-on-surface focus:border-secondary focus:ring-1 focus:ring-secondary transition-all outline-none appearance-none">',
      '<select class="w-full bg-surface-container border border-outline-variant rounded-xl px-4 py-3 text-on-surface focus:border-secondary focus:ring-1 focus:ring-secondary transition-all outline-none appearance-none" name="Subject">',
    )
    .replace(
      'placeholder="How can we help you?" rows="4"></textarea>',
      'name="Message" placeholder="How can we help you?" required rows="4"></textarea>',
    )
    .replace(
      "</form>",
      '<p class="form-status md:col-span-2 text-body-md font-body-md text-on-surface-variant text-center" aria-live="polite"></p>\n</form>',
    )
    .replace(
      /<a class="flex flex-col items-center justify-center text-on-surface-variant hover:bg-surface-container-high transition-all" href="#">\s*<span class="material-symbols-outlined">home<\/span>/,
      '<a class="flex flex-col items-center justify-center text-on-surface-variant hover:bg-surface-container-high transition-all" href="index.html">\n<span class="material-symbols-outlined">home</span>',
    )
    .replace(
      /<a class="flex flex-col items-center justify-center text-on-surface-variant hover:bg-surface-container-high transition-all" href="#">\s*<span class="material-symbols-outlined">electrical_services<\/span>/,
      '<a class="flex flex-col items-center justify-center text-on-surface-variant hover:bg-surface-container-high transition-all" href="index.html#services">\n<span class="material-symbols-outlined">electrical_services</span>',
    )
    .replace(
      /<a class="flex flex-col items-center justify-center text-on-surface-variant hover:bg-surface-container-high transition-all" href="#">\s*<span class="material-symbols-outlined">lightbulb<\/span>/,
      '<a class="flex flex-col items-center justify-center text-on-surface-variant hover:bg-surface-container-high transition-all" href="services.html">\n<span class="material-symbols-outlined">lightbulb</span>',
    )
    .replace(
      /<a class="flex flex-col items-center justify-center text-secondary font-bold scale-90" href="#">\s*<span class="material-symbols-outlined" style="font-variation-settings: 'FILL' 1;">location_on<\/span>/,
      '<a class="flex flex-col items-center justify-center text-secondary font-bold scale-90" href="contact.html">\n<span class="material-symbols-outlined" style="font-variation-settings: \'FILL\' 1;">location_on</span>',
    )
    .replace(
      "</body></html>",
      '<script src="assets/js/main.js"></script>\n</body></html>',
    );

  await writeFile("contact.html", html);
}

async function applyRentalsPage() {
  let html = await readFile("stitch/event-rentals/screen-local.html", "utf8");

  html = html
    .replace(/<a[^>]*href="#"[^>]*>Home<\/a>/, '<a href="index.html">Home</a>')
    .replace(
      /<a[^>]*href="#"[^>]*>(Services|Equipment|Materials)<\/a>/g,
      '<a href="#services">Services</a>',
    )
    .replace(
      /<a[^>]*href="#"[^>]*>(Rental|Rentals)<\/a>/,
      '<a href="services.html">Rentals</a>',
    )
    .replace(
      /<a[^>]*href="#"[^>]*>Contact<\/a>/,
      '<a href="contact.html">Contact</a>',
    )
    .replace(
      '<option>Wedding</option>',
      '<option>Wedding</option>\n<option>CCTV & Security Surveillance Setup</option>',
    )
    .replace(
      "</body></html>",
      '<script src="assets/js/main.js"></script>\n</body></html>',
    );

  await writeFile("services.html", html);
}

async function applyMenuPage() {
  let html = await readFile("stitch/materials-menu/screen-local.html", "utf8");

  // Create a comprehensive menu with all services
  const servicesMenu = `
    <section class="py-20 px-4 md:px-8">
      <h2 class="text-headline-lg font-headline-lg text-on-surface mb-12 text-center">Our Services</h2>
      <div class="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto mb-16">
        <!-- Materials Service -->
        <a href="menu.html" class="card-glass p-8 rounded-2xl text-center hover:border-secondary transition-all border border-outline-variant cursor-pointer">
          <div class="text-4xl mb-4">📦</div>
          <h3 class="text-title-md font-title-md mb-2 text-on-surface">Materials & Supplies</h3>
          <p class="text-body-md font-body-md text-on-surface-variant mb-4">High-quality electrical materials and components</p>
          <button class="text-secondary font-bold text-sm hover:underline">Browse →</button>
        </a>
        <!-- Rentals Service -->
        <a href="services.html" class="card-glass p-8 rounded-2xl text-center hover:border-secondary transition-all border border-outline-variant cursor-pointer">
          <div class="text-4xl mb-4">💡</div>
          <h3 class="text-title-md font-title-md mb-2 text-on-surface">Event Rentals</h3>
          <p class="text-body-md font-body-md text-on-surface-variant mb-4">Professional lighting and event equipment</p>
          <button class="text-secondary font-bold text-sm hover:underline">Browse →</button>
        </a>
        <!-- Charging Station Service -->
        <a href="charging-station.html" class="card-glass p-8 rounded-2xl text-center hover:border-secondary transition-all border border-outline-variant cursor-pointer">
          <div class="text-4xl mb-4">⚡</div>
          <h3 class="text-title-md font-title-md mb-2 text-on-surface">Charging Station</h3>
          <p class="text-body-md font-body-md text-on-surface-variant mb-4">Fast charging for all your devices 24/7</p>
          <button class="text-secondary font-bold text-sm hover:underline">Browse →</button>
        </a>
      </div>

      <!-- Auth Section -->
      <div class="max-w-4xl mx-auto mt-20 border-t border-outline-variant pt-12">
        <h3 class="text-headline-md font-headline-md text-on-surface mb-8 text-center">Member Access</h3>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
          <a href="signup.html" class="gold-gradient p-8 rounded-2xl text-center hover:shadow-lg transition-all">
            <h4 class="text-title-lg font-title-lg text-on-primary mb-2">Sign Up</h4>
            <p class="text-on-primary/80 mb-4">Create your account to get started</p>
            <button class="bg-on-primary text-secondary font-bold px-6 py-2 rounded-lg hover:opacity-90">Create Account</button>
          </a>
          <a href="login.html" class="border-2 border-secondary p-8 rounded-2xl text-center hover:bg-secondary/10 transition-all">
            <h4 class="text-title-lg font-title-lg text-on-surface mb-2">Login</h4>
            <p class="text-on-surface-variant mb-4">Access your existing account</p>
            <button class="border-2 border-secondary text-secondary font-bold px-6 py-2 rounded-lg hover:bg-secondary/10">Sign In</button>
          </a>
        </div>
      </div>
    </section>

    <style>
      .card-glass {
        background: rgba(27, 38, 59, 0.7);
        backdrop-filter: blur(12px);
        border: 1px solid rgba(255, 255, 255, 0.1);
      }
      .gold-gradient {
        background: linear-gradient(135deg, #eac24e 0%, #b08c19 100%);
      }
    </style>
  `;

  // Find the main section and replace it with our services menu
  html = html.replace(
    /<main[^>]*>.*?<\/main>/s,
    `<main class="max-w-[1280px] mx-auto">${servicesMenu}</main>`,
  );

  html = html
    .replace(/<a[^>]*href="#"[^>]*>Home<\/a>/g, '<a href="index.html">Home</a>')
    .replace(
      /<a[^>]*href="#"[^>]*>(Materials|Products|Services)<\/a>/g,
      '<a href="menu.html">Menu</a>',
    )
    .replace(
      /<a[^>]*href="#"[^>]*>(Rental|Rentals)<\/a>/g,
      '<a href="services.html">Rentals</a>',
    )
    .replace(
      /<a[^>]*href="#"[^>]*>Contact<\/a>/g,
      '<a href="contact.html">Contact</a>',
    )
    .replace(
      "</body></html>",
      '<script src="assets/js/main.js"></script>\n</body></html>',
    );

  await writeFile("menu.html", html);
}

async function applySignUpPage() {
  let html = await readFile("stitch/materials-menu/screen-local.html", "utf8");

  const signupForm = `
    <section class="py-20 px-4 md:px-8 max-w-2xl mx-auto">
      <div class="card-glass p-12 rounded-2xl border border-outline-variant">
        <h2 class="text-headline-lg font-headline-lg text-on-surface mb-2 text-center">Create Account</h2>
        <p class="text-center text-on-surface-variant mb-8">Join our community today</p>
        
        <form class="space-y-6">
          <div>
            <label class="block text-label-md font-label-md text-on-surface mb-2">Full Name</label>
            <input type="text" placeholder="John Doe" required class="w-full bg-surface-container border border-outline-variant rounded-xl px-4 py-3 text-on-surface focus:border-secondary focus:ring-1 focus:ring-secondary transition-all outline-none"/>
          </div>
          
          <div>
            <label class="block text-label-md font-label-md text-on-surface mb-2">Email Address</label>
            <input type="email" placeholder="you@example.com" required class="w-full bg-surface-container border border-outline-variant rounded-xl px-4 py-3 text-on-surface focus:border-secondary focus:ring-1 focus:ring-secondary transition-all outline-none"/>
          </div>
          
          <div>
            <label class="block text-label-md font-label-md text-on-surface mb-2">Phone Number</label>
            <input type="tel" placeholder="+234 ..." required class="w-full bg-surface-container border border-outline-variant rounded-xl px-4 py-3 text-on-surface focus:border-secondary focus:ring-1 focus:ring-secondary transition-all outline-none"/>
          </div>
          
          <div>
            <label class="block text-label-md font-label-md text-on-surface mb-2">Password</label>
            <input type="password" placeholder="••••••••" required class="w-full bg-surface-container border border-outline-variant rounded-xl px-4 py-3 text-on-surface focus:border-secondary focus:ring-1 focus:ring-secondary transition-all outline-none"/>
          </div>
          
          <div>
            <label class="block text-label-md font-label-md text-on-surface mb-2">Confirm Password</label>
            <input type="password" placeholder="••••••••" required class="w-full bg-surface-container border border-outline-variant rounded-xl px-4 py-3 text-on-surface focus:border-secondary focus:ring-1 focus:ring-secondary transition-all outline-none"/>
          </div>
          
          <button type="submit" class="w-full gold-gradient text-on-primary font-bold py-3 rounded-xl hover:shadow-lg transition-all">
            Create Account
          </button>
        </form>
        
        <p class="text-center text-on-surface-variant mt-6">
          Already have an account? <a href="login.html" class="text-secondary font-bold hover:underline">Sign In</a>
        </p>
      </div>
    </section>

    <style>
      .card-glass {
        background: rgba(27, 38, 59, 0.7);
        backdrop-filter: blur(12px);
      }
      .gold-gradient {
        background: linear-gradient(135deg, #eac24e 0%, #b08c19 100%);
      }
    </style>
  `;

  html = html.replace(
    /<main[^>]*>.*?<\/main>/s,
    `<main class="max-w-[1280px] mx-auto">${signupForm}</main>`,
  );

  html = html
    .replace(/<a[^>]*href="#"[^>]*>Home<\/a>/g, '<a href="index.html">Home</a>')
    .replace(
      /<title[^>]*>[^<]*<\/title>/,
      "<title>Sign Up - Ilerioluwa Electricals</title>",
    )
    .replace(
      "</body></html>",
      '<script src="assets/js/main.js"></script>\n</body></html>',
    );

  await writeFile("signup.html", html);
}

async function applyLoginPage() {
  let html = await readFile("stitch/materials-menu/screen-local.html", "utf8");

  const loginForm = `
    <section class="py-20 px-4 md:px-8 max-w-2xl mx-auto">
      <div class="card-glass p-12 rounded-2xl border border-outline-variant">
        <h2 class="text-headline-lg font-headline-lg text-on-surface mb-2 text-center">Welcome Back</h2>
        <p class="text-center text-on-surface-variant mb-8">Sign in to your account</p>
        
        <form class="space-y-6">
          <div>
            <label class="block text-label-md font-label-md text-on-surface mb-2">Email Address</label>
            <input type="email" placeholder="you@example.com" required class="w-full bg-surface-container border border-outline-variant rounded-xl px-4 py-3 text-on-surface focus:border-secondary focus:ring-1 focus:ring-secondary transition-all outline-none"/>
          </div>
          
          <div>
            <label class="block text-label-md font-label-md text-on-surface mb-2">Password</label>
            <input type="password" placeholder="••••••••" required class="w-full bg-surface-container border border-outline-variant rounded-xl px-4 py-3 text-on-surface focus:border-secondary focus:ring-1 focus:ring-secondary transition-all outline-none"/>
          </div>
          
          <div class="flex items-center justify-between">
            <label class="flex items-center gap-2">
              <input type="checkbox" class="w-4 h-4"/>
              <span class="text-label-sm font-label-sm text-on-surface-variant">Remember me</span>
            </label>
            <a href="#" class="text-secondary text-label-sm font-label-sm hover:underline">Forgot password?</a>
          </div>
          
          <button type="submit" class="w-full gold-gradient text-on-primary font-bold py-3 rounded-xl hover:shadow-lg transition-all">
            Sign In
          </button>
        </form>
        
        <p class="text-center text-on-surface-variant mt-6">
          Don't have an account? <a href="signup.html" class="text-secondary font-bold hover:underline">Create one</a>
        </p>
      </div>
    </section>

    <style>
      .card-glass {
        background: rgba(27, 38, 59, 0.7);
        backdrop-filter: blur(12px);
      }
      .gold-gradient {
        background: linear-gradient(135deg, #eac24e 0%, #b08c19 100%);
      }
    </style>
  `;

  html = html.replace(
    /<main[^>]*>.*?<\/main>/s,
    `<main class="max-w-[1280px] mx-auto">${loginForm}</main>`,
  );

  html = html
    .replace(/<a[^>]*href="#"[^>]*>Home<\/a>/g, '<a href="index.html">Home</a>')
    .replace(
      /<title[^>]*>[^<]*<\/title>/,
      "<title>Login - Ilerioluwa Electricals</title>",
    )
    .replace(
      "</body></html>",
      '<script src="assets/js/main.js"></script>\n</body></html>',
    );

  await writeFile("login.html", html);
}

async function applyChargingStationPage() {
  let html = await readFile(
    "stitch/charging-station/screen-local.html",
    "utf8",
  );

  html = html
    .replace(/<a[^>]*href="#"[^>]*>Home<\/a>/g, '<a href="index.html">Home</a>')
    .replace(
      /<a[^>]*href="#"[^>]*>(Materials|Products|Services)<\/a>/g,
      '<a href="menu.html">Menu</a>',
    )
    .replace(
      /<a[^>]*href="#"[^>]*>(Rental|Rentals)<\/a>/g,
      '<a href="services.html">Rentals</a>',
    )
    .replace(
      /<a[^>]*href="#"[^>]*>Contact<\/a>/g,
      '<a href="contact.html">Contact</a>',
    )
    .replace(
      "</body></html>",
      '<script src="assets/js/main.js"></script>\n</body></html>',
    );

  await writeFile("charging-station.html", html);
}

await applyHomePage();
await applyRentalsPage();
await applyMenuPage();
await applyChargingStationPage();
await applyMaterialsPage();
await applyContactPage();
console.log(
  "Applied localized Stitch pages to index.html, services.html, menu.html, charging-station.html, and other pages",
);
