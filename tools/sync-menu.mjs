import fs from 'fs';

const standardNav = `      <nav class="flex-1 py-6 px-4 space-y-2 overflow-y-auto">
        <a
          class="flex items-center gap-4 px-4 py-3 rounded-lg text-on-surface-variant hover:bg-surface-variant hover:text-secondary transition-colors"
          href="index.html"
          onclick="toggleMobileMenu()"
        >
          <span class="material-symbols-outlined" data-icon="home">home</span>
          <span>Home</span>
        </a>
        <a
          class="flex items-center gap-4 px-4 py-3 rounded-lg text-on-surface-variant hover:bg-surface-variant hover:text-secondary transition-colors"
          href="menu.html"
          onclick="toggleMobileMenu()"
        >
          <span
            class="material-symbols-outlined"
            data-icon="inventory_2"
            >inventory_2</span
          >
          <span>Materials</span>
        </a>
        <a
          class="flex items-center gap-4 px-4 py-3 rounded-lg text-on-surface-variant hover:bg-surface-variant hover:text-secondary transition-colors"
          href="equipment-order.html"
          onclick="toggleMobileMenu()"
        >
          <span class="material-symbols-outlined" data-icon="construction"
            >construction</span
          >
          <span>Equipment</span>
        </a>
        <a
          class="flex items-center gap-4 px-4 py-3 rounded-lg text-on-surface-variant hover:bg-surface-variant hover:text-secondary transition-colors"
          href="solar-cctv.html"
          onclick="toggleMobileMenu()"
        >
          <span class="material-symbols-outlined" data-icon="solar_power"
            >solar_power</span
          >
          <span>Solar &amp; CCTV</span>
        </a>
        <a
          class="flex items-center gap-4 px-4 py-3 rounded-lg text-on-surface-variant hover:bg-surface-variant hover:text-secondary transition-colors"
          href="services.html"
          onclick="toggleMobileMenu()"
        >
          <span class="material-symbols-outlined" data-icon="lightbulb"
            >lightbulb</span
          >
          <span>Event Rentals</span>
        </a>
        <a
          class="flex items-center gap-4 px-4 py-3 rounded-lg text-on-surface-variant hover:bg-surface-variant hover:text-secondary transition-colors"
          href="preorder.html"
          onclick="toggleMobileMenu()"
        >
          <span class="material-symbols-outlined" data-icon="devices"
            >devices</span
          >
          <span>Electronics</span>
        </a>
        <a
          class="flex items-center gap-4 px-4 py-3 rounded-lg text-on-surface-variant hover:bg-surface-variant hover:text-secondary transition-colors"
          href="charging-station.html"
          onclick="toggleMobileMenu()"
        >
          <span
            class="material-symbols-outlined"
            data-icon="battery_charging_full"
            >battery_charging_full</span
          >
          <span>Charging Station</span>
        </a>
        <a
          class="flex items-center gap-4 px-4 py-3 rounded-lg text-on-surface-variant hover:bg-surface-variant hover:text-secondary transition-colors"
          href="contact.html"
          onclick="toggleMobileMenu()"
        >
          <span class="material-symbols-outlined" data-icon="location_on"
            >location_on</span
          >
          <span>Contact Us</span>
        </a>
      </nav>`;

const streakNav = `<nav class="ileri-menu-links" aria-label="Site menu">
        <a href="index.html">Home</a>
        <a href="menu.html">Materials</a>
        <a href="equipment-order.html">Equipment</a>
        <a href="solar-cctv.html">Solar &amp; CCTV</a>
        <a href="services.html">Event Rentals</a>
        <a href="preorder.html">Electronics</a>
        <a href="charging-station.html">Charging Station</a>
        <a href="contact.html">Contact Us</a>
        <a href="login.html">Login</a>
        <a href="register.html">Register</a>
      </nav>`;

// Fix register.html
let regHtml = fs.readFileSync('register.html', 'utf8');
regHtml = regHtml.replace(/<nav class="flex-1 py-6 px-4 space-y-2">[\s\S]*?<\/nav>/, standardNav);
fs.writeFileSync('register.html', regHtml, 'utf8');
console.log('Updated register.html');

// Fix charging-streak.html
let streakHtml = fs.readFileSync('charging-streak.html', 'utf8');
streakHtml = streakHtml.replace(/<nav class="ileri-menu-links"[\s\S]*?<\/nav>/, streakNav);
fs.writeFileSync('charging-streak.html', streakHtml, 'utf8');
console.log('Updated charging-streak.html');

// Fix login.html from register.html base
const regFull = fs.readFileSync('register.html', 'utf8');

const loginMainPart = `        <!-- Section Header -->
        <div class="space-y-2 mb-12">
          <span
            class="text-label-sm font-label-sm uppercase tracking-widest text-secondary"
            >Access Your Account</span
          >
          <h2
            class="text-headline-lg-mobile font-headline-lg-mobile md:text-headline-lg md:font-headline-lg gold-gradient-text"
          >
            Sign In to Your Account
          </h2>
          <p
            class="text-body-md font-body-md text-on-surface-variant max-w-2xl"
          >
            Log in to access your dashboard, orders, and exclusive member
            benefits at Ilerioluwa Electricals.
          </p>
        </div>

        <!-- Login Form Grid -->
        <div class="grid grid-cols-1 lg:grid-cols-3 gap-gutter">
          <!-- Form Column -->
          <div class="lg:col-span-2">
            <div class="glass-card p-8 rounded-xl">
              <form
                id="loginForm"
                class="space-y-6"
                onsubmit="handleLogin(event)"
              >
                <!-- Email Input -->
                <div class="space-y-2">
                  <label
                    for="loginEmail"
                    class="block text-body-md font-body-md text-on-surface"
                  >
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="loginEmail"
                    placeholder="you@example.com"
                    required
                    class="w-full px-4 py-3 rounded-lg bg-surface-container border border-outline-variant text-on-surface placeholder-on-surface-variant focus:outline-none focus:border-secondary focus:ring-1 focus:ring-secondary transition-all"
                  />
                </div>

                <!-- Password Input -->
                <div class="space-y-2">
                  <label
                    for="loginPassword"
                    class="block text-body-md font-body-md text-on-surface"
                  >
                    Password
                  </label>
                  <input
                    type="password"
                    id="loginPassword"
                    placeholder="••••••••"
                    required
                    class="w-full px-4 py-3 rounded-lg bg-surface-container border border-outline-variant text-on-surface placeholder-on-surface-variant focus:outline-none focus:border-secondary focus:ring-1 focus:ring-secondary transition-all"
                  />
                </div>

                <!-- Remember Me & Forgot Password -->
                <div class="flex items-center justify-between">
                  <label class="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      id="rememberMe"
                      class="w-4 h-4 rounded bg-surface-container border border-outline-variant text-secondary focus:ring-secondary cursor-pointer"
                    />
                    <span
                      class="text-body-md font-body-md text-on-surface-variant"
                      >Remember me</span
                    >
                  </label>
                  <a
                    href="#forgot-password"
                    class="text-body-md font-body-md text-secondary hover:text-secondary/80 transition-colors"
                  >
                    Forgot password?
                  </a>
                </div>

                <!-- Sign In Button -->
                <button
                  type="submit"
                  class="w-full gold-gradient text-on-secondary py-3 rounded-lg font-bold text-body-md shadow-lg hover:opacity-90 transition-opacity"
                >
                  Sign In
                </button>

                <!-- Sign Up Link -->
                <p
                  class="text-center text-body-md font-body-md text-on-surface-variant"
                >
                  Don't have an account?
                  <a
                    href="register.html"
                    class="text-secondary hover:text-secondary/80 font-bold transition-colors"
                  >
                    Create one now
                  </a>
                </p>
              </form>
            </div>

            <!-- Demo Credentials -->
            <div
              class="glass-card p-6 rounded-xl mt-gutter border-2 border-secondary/30"
            >
              <div class="flex items-start gap-4">
                <span
                  class="material-symbols-outlined text-secondary text-2xl flex-shrink-0"
                  >info</span
                >
                <div class="space-y-3 flex-grow">
                  <p class="text-title-md font-title-md text-secondary">
                    Demo Credentials
                  </p>
                  <div class="space-y-2">
                    <div class="flex items-center gap-2">
                      <span class="text-on-surface-variant flex-grow"
                        >Email:</span
                      >
                      <code
                        class="bg-surface-container px-3 py-1 rounded text-secondary text-label-sm font-label-sm"
                        >demo@example.com</code
                      >
                    </div>
                    <div class="flex items-center gap-2">
                      <span class="text-on-surface-variant flex-grow"
                        >Password:</span
                      >
                      <code
                        class="bg-surface-container px-3 py-1 rounded text-secondary text-label-sm font-label-sm"
                        >password123</code
                      >
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- Benefits Column -->
          <div class="lg:col-span-1">
            <div class="space-y-gutter">
              <div class="space-y-2 mb-6">
                <h3 class="text-title-md font-title-md text-secondary">
                  Account Benefits
                </h3>
                <p class="text-label-sm font-label-sm text-on-surface-variant">
                  Unlock exclusive features
                </p>
              </div>

              <!-- Benefit Cards -->
              <div
                class="glass-card p-4 rounded-xl hover:translate-y-[-2px] transition-all group"
              >
                <div class="flex gap-3">
                  <span
                    class="material-symbols-outlined text-secondary flex-shrink-0"
                    >shopping_cart</span
                  >
                  <div>
                    <p class="text-label-sm font-label-sm text-secondary">
                      Order Management
                    </p>
                    <p
                      class="text-label-sm font-label-sm text-on-surface-variant mt-1"
                    >
                      Track purchases
                    </p>
                  </div>
                </div>
              </div>

              <div
                class="glass-card p-4 rounded-xl hover:translate-y-[-2px] transition-all group"
              >
                <div class="flex gap-3">
                  <span
                    class="material-symbols-outlined text-secondary flex-shrink-0"
                    >favorite</span
                  >
                  <div>
                    <p class="text-label-sm font-label-sm text-secondary">
                      Wishlist Sync
                    </p>
                    <p
                      class="text-label-sm font-label-sm text-on-surface-variant mt-1"
                    >
                      Save your items
                    </p>
                  </div>
                </div>
              </div>

              <div
                class="glass-card p-4 rounded-xl hover:translate-y-[-2px] transition-all group"
              >
                <div class="flex gap-3">
                  <span
                    class="material-symbols-outlined text-secondary flex-shrink-0"
                    >card_giftcard</span
                  >
                  <div>
                    <p class="text-label-sm font-label-sm text-secondary">
                      Loyalty Points
                    </p>
                    <p
                      class="text-label-sm font-label-sm text-on-surface-variant mt-1"
                    >
                      Earn rewards
                    </p>
                  </div>
                </div>
              </div>

              <div
                class="glass-card p-4 rounded-xl hover:translate-y-[-2px] transition-all group"
              >
                <div class="flex gap-3">
                  <span
                    class="material-symbols-outlined text-secondary flex-shrink-0"
                    >notifications</span
                  >
                  <div>
                    <p class="text-label-sm font-label-sm text-secondary">
                      Custom Updates
                    </p>
                    <p
                      class="text-label-sm font-label-sm text-on-surface-variant mt-1"
                    >
                      Stay informed
                    </p>
                  </div>
                </div>
              </div>

              <div
                class="glass-card p-4 rounded-xl hover:translate-y-[-2px] transition-all group"
              >
                <div class="flex gap-3">
                  <span
                    class="material-symbols-outlined text-secondary flex-shrink-0"
                    >flash_on</span
                  >
                  <div>
                    <p class="text-label-sm font-label-sm text-secondary">
                      Fast Checkout
                    </p>
                    <p
                      class="text-label-sm font-label-sm text-on-surface-variant mt-1"
                    >
                      Quick purchases
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Forgot Password Section -->
        <div
          id="forgot-password"
          class="mt-20 pt-12 border-t border-outline-variant/30"
        >
          <div class="space-y-2 mb-12">
            <span
              class="text-label-sm font-label-sm uppercase tracking-widest text-secondary"
              >Account Recovery</span
            >
            <h2
              class="text-headline-lg-mobile font-headline-lg-mobile md:text-headline-lg md:font-headline-lg gold-gradient-text"
            >
              Reset Your Password
            </h2>
          </div>

          <div class="max-w-2xl">
            <div class="glass-card p-8 rounded-xl">
              <form
                id="resetForm"
                class="space-y-6"
                onsubmit="handlePasswordReset(event)"
              >
                <p class="text-body-md font-body-md text-on-surface-variant">
                  Enter your email address and we'll send you a secure link to
                  reset your password.
                </p>

                <div class="space-y-2">
                  <label
                    for="resetEmail"
                    class="block text-body-md font-body-md text-on-surface"
                  >
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="resetEmail"
                    placeholder="you@example.com"
                    required
                    class="w-full px-4 py-3 rounded-lg bg-surface-container border border-outline-variant text-on-surface placeholder-on-surface-variant focus:outline-none focus:border-secondary focus:ring-1 focus:ring-secondary transition-all"
                  />
                </div>

                <button
                  type="submit"
                  class="w-full gold-gradient text-on-secondary py-3 rounded-lg font-bold text-body-md shadow-lg hover:opacity-90 transition-opacity"
                >
                  Send Reset Link
                </button>

                <p
                  class="text-center text-label-sm font-label-sm text-on-surface-variant"
                >
                  Remember your password?
                  <a
                    href="#"
                    class="text-secondary hover:text-secondary/80 font-bold transition-colors"
                    onclick="
                      document
                        .querySelector('form#loginForm')
                        .scrollIntoView({ behavior: 'smooth' });
                      return false;
                    "
                  >
                    Sign in instead
                  </a>
                </p>
              </form>
            </div>
          </div>
        </div>
      </div>
    </main>

    <!-- Footer -->
    <footer
      class="mt-20 border-t border-outline-variant/30 bg-surface-container-low/50 px-margin-mobile py-8 md:px-margin-desktop"
    >
      <div class="max-w-container-max-width mx-auto">
        <div class="grid grid-cols-1 md:grid-cols-4 gap-gutter">
          <div>
            <div class="flex items-center gap-2 mb-4">
              <span class="material-symbols-outlined text-secondary text-2xl"
                >bolt</span
              >
              <h3 class="text-title-md font-title-md text-secondary">
                ILERIOLUWA
              </h3>
            </div>
            <p class="text-label-sm font-label-sm text-on-surface-variant">
              Premium electrical solutions and services.
            </p>
          </div>
          <div>
            <h4 class="text-label-sm font-label-sm text-secondary mb-3">
              QUICK LINKS
            </h4>
            <nav class="space-y-2">
              <a
                href="index.html"
                class="block text-label-sm font-label-sm text-on-surface-variant hover:text-secondary transition-colors"
                >Home</a
              >
              <a
                href="menu.html"
                class="block text-label-sm font-label-sm text-on-surface-variant hover:text-secondary transition-colors"
                >Products</a
              >
              <a
                href="contact.html"
                class="block text-label-sm font-label-sm text-on-surface-variant hover:text-secondary transition-colors"
                >Contact</a
              >
            </nav>
          </div>
          <div>
            <h4 class="text-label-sm font-label-sm text-secondary mb-3">
              ACCOUNT
            </h4>
            <nav class="space-y-2">
              <a
                href="login.html"
                class="block text-label-sm font-label-sm text-on-surface-variant hover:text-secondary transition-colors"
                >Login</a
              >
              <a
                href="register.html"
                class="block text-label-sm font-label-sm text-on-surface-variant hover:text-secondary transition-colors"
                >Sign Up</a
              >
            </nav>
          </div>
          <div>
            <h4 class="text-label-sm font-label-sm text-secondary mb-3">
              CONNECT
            </h4>
            <div class="flex gap-3">
              <a
                href="#"
                class="w-10 h-10 rounded-full border border-outline-variant flex items-center justify-center text-on-surface-variant hover:border-secondary hover:text-secondary transition-all"
                >f</a
              >
              <a
                href="#"
                class="w-10 h-10 rounded-full border border-outline-variant flex items-center justify-center text-on-surface-variant hover:border-secondary hover:text-secondary transition-all"
                >𝕏</a
              >
              <a
                href="#"
                class="w-10 h-10 rounded-full border border-outline-variant flex items-center justify-center text-on-surface-variant hover:border-secondary hover:text-secondary transition-all"
                >in</a
              >
            </div>
          </div>
        </div>
        <div
          class="mt-8 pt-8 border-t border-outline-variant/30 flex flex-col md:flex-row justify-between items-center gap-4"
        >
          <p class="text-label-sm font-label-sm text-on-surface-variant">
            &copy; 2026 Ilerioluwa Electricals. All rights reserved.
          </p>
          <div class="flex gap-6">
            <a
              href="#"
              class="text-label-sm font-label-sm text-on-surface-variant hover:text-secondary transition-colors"
              >Privacy</a
            >
            <a
              href="#"
              class="text-label-sm font-label-sm text-on-surface-variant hover:text-secondary transition-colors"
              >Terms</a
            >
          </div>
        </div>
      </div>
    </footer>

    <script>
      function toggleMobileMenu() {
        const drawer = document.getElementById("nav-drawer-mobile");
        const overlay = document.getElementById("nav-overlay-mobile");

        if (drawer.style.display === "none") {
          drawer.style.display = "flex";
          overlay.style.display = "block";
          setTimeout(() => {
            drawer.style.transform = "translateX(0)";
          }, 10);
        } else {
          drawer.style.transform = "translateX(-100%)";
          setTimeout(() => {
            drawer.style.display = "none";
            overlay.style.display = "none";
          }, 300);
        }
      }

      function handleLogin(event) {
        event.preventDefault();
        const email = document.getElementById("loginEmail").value;
        const password = document.getElementById("loginPassword").value;
        if (!email || !password) {
          alert("Please enter both email and password.");
          return;
        }

        // Retrieve registered name/phone if exists
        let name = "";
        let phone = "";
        try {
          const registeredUsers = JSON.parse(localStorage.getItem("registeredUsers") || "{}");
          if (registeredUsers[email.toLowerCase()]) {
            name = registeredUsers[email.toLowerCase()].name || "";
            phone = registeredUsers[email.toLowerCase()].phone || "";
          }
        } catch (e) {}

        if (typeof loginUser === "function") {
          loginUser(email, name, phone);
        } else {
          localStorage.setItem("userEmail", email);
          if (name) localStorage.setItem("userName", name);
          if (phone) localStorage.setItem("userPhone", phone);
          localStorage.setItem("lastActivityTime", Date.now().toString());
        }

        alert("Login successful! Welcome back.");
        window.location.href = "index.html";
      }

      function handlePasswordReset(event) {
        event.preventDefault();
        const email = document.getElementById("resetEmail").value;
        console.log("Password reset requested for:", email);
        alert("Password reset link sent to " + email + "! (Demo mode)");
      }
    </script>
    <script src="assets/js/main.js"></script>
  </body>
</html>`;

const regTopIndex = regFull.indexOf('<!-- Section Header -->');
let newLoginHtml = regFull.slice(0, regTopIndex) + loginMainPart;
newLoginHtml = newLoginHtml.replace('<title>Ilerioluwa Electricals | Register</title>', '<title>Ilerioluwa Electricals | Login</title>');
newLoginHtml = newLoginHtml.replace('<a href="register.html" class="text-secondary font-bold font-label-sm text-label-sm">Sign Up</a>', '<a href="login.html" class="text-secondary font-bold font-label-sm text-label-sm">Login</a>');
fs.writeFileSync('login.html', newLoginHtml, 'utf8');
console.log('Updated login.html');