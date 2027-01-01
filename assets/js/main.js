// Mobile Menu Management
let lastMenuToggleTimestamp = 0;
const safeRaf = typeof window !== "undefined" && typeof window.requestAnimationFrame === "function"
  ? window.requestAnimationFrame
  : (fn) => setTimeout(fn, 16);

window.toggleMobileMenu = function (forceOpen) {
  const now = Date.now();
  // Prevent duplicate execution from simultaneous inline onclick + event listener (within 150ms)
  if (typeof forceOpen !== "boolean" && now - lastMenuToggleTimestamp < 150) {
    return;
  }
  lastMenuToggleTimestamp = now;

  const drawers = Array.from(
    document.querySelectorAll(
      "#nav-drawer-mobile, #site-menu, .ileri-menu-panel"
    )
  );
  const overlays = Array.from(
    document.querySelectorAll(
      "#nav-overlay-mobile, .ileri-menu-overlay"
    )
  );

  if (!drawers.length) return;

  const primaryDrawer = drawers[0];
  const isCurrentlyOpen =
    document.body.classList.contains("ileri-menu-open") ||
    primaryDrawer.classList.contains("open") ||
    primaryDrawer.dataset.menuOpen === "true" ||
    primaryDrawer.style.display === "flex" ||
    (primaryDrawer.style.display !== "none" && primaryDrawer.style.display !== "");

  const open = typeof forceOpen === "boolean" ? forceOpen : !isCurrentlyOpen;

  document.body.classList.toggle("ileri-menu-open", open);
  document.body.style.overflow = open ? "hidden" : "";

  drawers.forEach((drawer) => {
    drawer.dataset.menuOpen = String(open);
    drawer.setAttribute("aria-hidden", String(!open));
    drawer.classList.toggle("open", open);

    if (open) {
      drawer.style.display = "flex";
      drawer.style.visibility = "visible";
      drawer.style.pointerEvents = "auto";
      safeRaf(() => {
        drawer.style.transform = "translateX(0)";
      });
    } else {
      const isRightPanel =
        drawer.classList.contains("ileri-menu-panel") &&
        !drawer.id.includes("nav-drawer");
      drawer.style.transform = isRightPanel ? "translateX(100%)" : "translateX(-100%)";
      drawer.style.pointerEvents = "none";
      setTimeout(() => {
        if (!document.body.classList.contains("ileri-menu-open")) {
          drawer.style.display = "none";
          drawer.style.visibility = "hidden";
        }
      }, 300);
    }
  });

  overlays.forEach((overlay) => {
    overlay.dataset.menuOpen = String(open);
    overlay.classList.toggle("open", open);

    if (open) {
      overlay.style.display = "block";
      overlay.style.visibility = "visible";
      overlay.style.pointerEvents = "auto";
      safeRaf(() => {
        overlay.style.opacity = "1";
      });
    } else {
      overlay.style.opacity = "0";
      overlay.style.pointerEvents = "none";
      setTimeout(() => {
        if (!document.body.classList.contains("ileri-menu-open")) {
          overlay.style.display = "none";
          overlay.style.visibility = "hidden";
        }
      }, 300);
    }
  });

  document
    .querySelectorAll(
      "button[onclick*='toggleMobileMenu'], button[data-menu-toggle], .menu-toggle"
    )
    .forEach((toggle) => {
      toggle.setAttribute("aria-expanded", String(open));
    });
};

function initMenuHandlers() {
  const toggles = document.querySelectorAll(
    "button[onclick*='toggleMobileMenu'], button[data-menu-toggle], .menu-toggle"
  );
  toggles.forEach((btn) => {
    if (btn.dataset.menuInitialized) return;
    btn.dataset.menuInitialized = "true";
    // Only attach event listener if button doesn't already have inline onclick
    if (!btn.hasAttribute("onclick")) {
      btn.addEventListener("click", (e) => {
        e.preventDefault();
        e.stopPropagation();
        window.toggleMobileMenu();
      });
    }
  });

  const closes = document.querySelectorAll(
    "[data-menu-close], #nav-overlay-mobile, .ileri-menu-overlay, .ileri-menu-close, button[data-icon='close']"
  );
  closes.forEach((btn) => {
    if (btn.dataset.closeInitialized) return;
    btn.dataset.closeInitialized = "true";
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      window.toggleMobileMenu(false);
    });
  });

  const drawerLinks = document.querySelectorAll(
    "#nav-drawer-mobile a, #site-menu a, .ileri-menu-panel a"
  );
  drawerLinks.forEach((link) => {
    if (link.dataset.navLinkInitialized) return;
    link.dataset.navLinkInitialized = "true";
    link.addEventListener("click", () => {
      window.toggleMobileMenu(false);
    });
  });
}

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    window.toggleMobileMenu(false);
  }
});

// Global Event Delegation for Theme & Menu Toggles
document.addEventListener("click", (event) => {
  // Theme Toggle Button clicked without inline onclick
  const themeBtn = event.target.closest(
    ".theme-toggle, [data-theme-toggle], #theme-toggle, button[data-icon='dark_mode'], button[data-icon='light_mode']"
  );
  if (themeBtn && !themeBtn.getAttribute("onclick")) {
    event.preventDefault();
    event.stopPropagation();
    window.toggleTheme();
    return;
  }

  // Menu Toggle Button clicked without inline onclick
  const menuBtn = event.target.closest(
    "button[data-menu-toggle], .menu-toggle, button[onclick*='toggleMobileMenu']"
  );
  if (menuBtn && !menuBtn.getAttribute("onclick")) {
    event.preventDefault();
    event.stopPropagation();
    window.toggleMobileMenu();
    return;
  }

  // Click outside open mobile drawer to close
  if (document.body.classList.contains("ileri-menu-open")) {
    const isInsideDrawer = event.target.closest(
      "#nav-drawer-mobile, #site-menu, .ileri-menu-panel"
    );
    const isToggle = event.target.closest(
      "button[onclick*='toggleMobileMenu'], button[data-menu-toggle], .menu-toggle"
    );
    if (!isInsideDrawer && !isToggle) {
      window.toggleMobileMenu(false);
    }
  }
});

// Theme Toggle Logic
const root = document.documentElement;
const body = document.body;
let lastThemeToggleTimestamp = 0;

const themeToggleButtons = () =>
  Array.from(
    document.querySelectorAll(
      ".theme-toggle, [data-theme-toggle], #theme-toggle, button[data-icon='dark_mode'], button[data-icon='light_mode']",
    ),
  );

const currentTheme = () =>
  (typeof document !== "undefined" && (document.body?.classList.contains("dark-mode") || document.documentElement?.classList.contains("dark")))
    ? "dark"
    : "light";

window.applyTheme = function (theme) {
  const isDark = theme === "dark";
  if (document.documentElement) {
    document.documentElement.classList.toggle("dark", isDark);
  }
  if (document.body) {
    document.body.classList.toggle("dark-mode", isDark);
  }
  try {
    localStorage.setItem("theme", theme);
  } catch (e) {}

  themeToggleButtons().forEach((toggle) => {
    toggle.setAttribute("aria-pressed", String(isDark));
    toggle.setAttribute(
      "aria-label",
      isDark ? "Switch to light theme" : "Switch to dark theme",
    );

    const sunIcon = toggle.querySelector(".sun");
    const moonIcon = toggle.querySelector(".moon");
    if (sunIcon && moonIcon) {
      sunIcon.style.display = isDark ? "block" : "none";
      moonIcon.style.display = isDark ? "none" : "block";
    }

    if (
      toggle.dataset.icon === "dark_mode" ||
      toggle.dataset.icon === "light_mode" ||
      toggle.textContent.trim() === "dark_mode" ||
      toggle.textContent.trim() === "light_mode"
    ) {
      const nextIcon = isDark ? "light_mode" : "dark_mode";
      toggle.dataset.icon = nextIcon;
      toggle.textContent = nextIcon;
    }
  });

  try {
    window.dispatchEvent(new CustomEvent("themechange", { detail: { theme, isDark } }));
  } catch (e) {}
};
const applyTheme = window.applyTheme;

window.toggleTheme = function () {
  const next = currentTheme() === "dark" ? "light" : "dark";
  window.applyTheme(next);
};

// Check for saved theme preference or system preference
const savedTheme = (() => {
  try {
    return localStorage.getItem("theme");
  } catch (e) {
    return null;
  }
})();
const prefersDark =
  typeof window !== "undefined" &&
  window.matchMedia &&
  window.matchMedia("(prefers-color-scheme: dark)").matches;

if (savedTheme) {
  window.applyTheme(savedTheme);
} else {
  window.applyTheme(prefersDark ? "dark" : "light");
}

const initThemeToggle = () => {
  const toggles = themeToggleButtons();
  toggles.forEach((toggle) => {
    if (toggle.dataset.themeInitialized) return;
    toggle.dataset.themeInitialized = "true";
    if (!toggle.hasAttribute("onclick")) {
      toggle.addEventListener("click", (e) => {
        e.preventDefault();
        e.stopPropagation();
        window.toggleTheme();
      });
    }
  });
};

initThemeToggle();
initMenuHandlers();

if (typeof window !== "undefined" && window.addEventListener) {
  window.addEventListener("storage", (event) => {
    if (event.key === "theme" && event.newValue) {
      window.applyTheme(event.newValue);
    }
  });
}

if (typeof document !== "undefined" && document.addEventListener) {
  document.addEventListener("DOMContentLoaded", () => {
    initThemeToggle();
    initMenuHandlers();
  });
}

// --- Authentication & Session Inactivity Management ---
const INACTIVITY_TIMEOUT_MS = 30 * 60 * 1000; // 30 minutes

function getLoggedInUser() {
  const email = localStorage.getItem("userEmail");
  if (!email) return null;
  return {
    email: email,
    name: localStorage.getItem("userName") || email.split("@")[0],
    phone: localStorage.getItem("userPhone") || "",
  };
}

function loginUser(email, name = "", phone = "") {
  localStorage.setItem("userEmail", email);
  if (name) localStorage.setItem("userName", name);
  if (phone) localStorage.setItem("userPhone", phone);
  localStorage.setItem("lastActivityTime", Date.now().toString());
  updateLoggedInDisplay();
}

function logoutUser(redirectUrl = null) {
  localStorage.removeItem("userEmail");
  localStorage.removeItem("userName");
  localStorage.removeItem("userPhone");
  localStorage.removeItem("lastActivityTime");
  localStorage.removeItem("checkoutFullName");
  localStorage.removeItem("checkoutEmail");
  localStorage.removeItem("checkoutPhone");

  updateLoggedInDisplay();

  const finish = () => {
    if (redirectUrl) {
      window.location.href = redirectUrl;
    }
  };

  if (
    typeof window !== "undefined" &&
    window.supabaseAuth &&
    typeof window.supabaseAuth.signOut === "function"
  ) {
    Promise.resolve(window.supabaseAuth.signOut()).catch(() => {}).finally(finish);
  } else {
    finish();
  }
}

function recordActivity() {
  if (localStorage.getItem("userEmail")) {
    localStorage.setItem("lastActivityTime", Date.now().toString());
  }
}

function checkInactivityTimeout() {
  const userEmail = localStorage.getItem("userEmail");
  if (!userEmail) return false;

  const lastActivity = parseInt(localStorage.getItem("lastActivityTime") || "0", 10);
  const now = Date.now();

  if (lastActivity > 0 && (now - lastActivity) > INACTIVITY_TIMEOUT_MS) {
    logoutUser();
    alert("You have been automatically logged out due to 30 minutes of inactivity for safety. Please log in again.");
    if (!window.location.pathname.endsWith("login.html")) {
      window.location.href = "login.html";
    }
    return true;
  }
  return false;
}

if (typeof window !== "undefined") {
  window.loginUser = loginUser;
  window.logoutUser = logoutUser;
  window.checkInactivityTimeout = checkInactivityTimeout;
  window.getLoggedInUser = getLoggedInUser;

  ["mousemove", "keydown", "click", "scroll", "touchstart"].forEach((evt) => {
    window.addEventListener(evt, recordActivity, { passive: true });
  });

  if (!window.__disableInactivityInterval) {
    if (window.__inactivityInterval) clearInterval(window.__inactivityInterval);
    window.__inactivityInterval = setInterval(checkInactivityTimeout, 10000);
  }
}

function updateLoggedInDisplay() {
  if (typeof document === "undefined") return;

  const userEmail = localStorage.getItem("userEmail");
  const existingBadge = document.getElementById("logged-in-user");

  if (!userEmail) {
    // Show login/register buttons if logged out
    document
      .querySelectorAll('a[href$="login.html"], a[href$="register.html"]')
      .forEach((link) => {
        link.style.display = "";
      });
    if (existingBadge) {
      existingBadge.remove();
    }
    return;
  }

  // Hide login/register links
  document
    .querySelectorAll('a[href$="login.html"], a[href$="register.html"]')
    .forEach((link) => {
      link.style.display = "none";
    });

  if (existingBadge) return;

  const loggedInUser = document.createElement("div");
  loggedInUser.className = "logged-in-user flex items-center gap-3 bg-surface-container-high px-3 py-1.5 rounded-full border border-secondary/30";
  loggedInUser.id = "logged-in-user";

  const label = document.createElement("span");
  label.className = "text-xs text-on-surface-variant hidden sm:inline";
  label.textContent = "Logged in:";

  const email = document.createElement("a");
  email.href = "account.html";
  email.className = "text-xs text-secondary font-bold truncate max-w-[140px] hover:underline";
  email.title = "My Account";
  email.textContent = userEmail;

  const logout = document.createElement("button");
  logout.type = "button";
  logout.id = "logout-btn";
  logout.className = "text-xs font-bold text-error hover:underline ml-1 cursor-pointer bg-error/10 hover:bg-error/20 px-2 py-0.5 rounded";
  logout.textContent = "Logout";

  loggedInUser.append(label, email, logout);

  // Insert into header container if available
  const headerActions =
    document.querySelector(".header-actions") ||
    document.querySelector("header .flex.items-center.gap-2") ||
    document.querySelector("header");

  if (headerActions) {
    const menuToggle = headerActions.querySelector(".menu-toggle") || headerActions.firstElementChild;
    headerActions.insertBefore(loggedInUser, menuToggle || null);
  }

  const logoutBtn = document.getElementById("logout-btn");
  if (logoutBtn) {
    logoutBtn.addEventListener("click", (e) => {
      e.preventDefault();
      logoutUser("login.html");
    });
  }
}

updateLoggedInDisplay();

const recipientEmail = "info@electricalgadgetsolutions.com";
const forms = document.querySelectorAll(".mailto-form");

forms.forEach((form) => {
  form.addEventListener("submit", (event) => {
    event.preventDefault();

    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    const fields = [...form.querySelectorAll("input, select, textarea")];
    const lines = fields
      .filter((field) => {
        if (field.type === "checkbox" || field.type === "radio") {
          return field.checked;
        }
        return true;
      })
      .map((field) => {
        const label = field.name || field.id;
        return `${label}: ${field.value}`;
      });

    const subject = form.dataset.subject || "Website Form Submission";
    const body = encodeURIComponent(lines.join("\n"));
    const mailtoUrl = `mailto:${recipientEmail}?subject=${encodeURIComponent(subject)}&body=${body}`;

    const status = form.querySelector(".form-status");
    if (status) {
      status.textContent = "Opening your email app to complete submission...";
    }

    window.location.href = mailtoUrl;
  });
});

function showToast(msg) {
  let toast = document.getElementById("toast");
  if (!toast) {
    toast = document.createElement("div");
    toast.id = "toast";
    toast.className = "toast";
    toast.innerHTML = '<span class="toast-icon"></span><span id="toast-msg"></span>';
    document.body.appendChild(toast);
  }
  const msgEl = document.getElementById("toast-msg") || toast;
  if (msgEl) msgEl.textContent = msg;
  toast.classList.add("show");
  if (toast._hideTimeout) clearTimeout(toast._hideTimeout);
  toast._hideTimeout = setTimeout(() => toast.classList.remove("show"), 4000);
}

function handleNewsletter() {
  const input = document.getElementById("newsletter-email");
  if (input && input.value && input.value.includes("@")) {
    showToast(" You're subscribed to hardware updates!");
    input.value = "";
  } else if (input) {
    input.focus();
  }
}

// Preorder specialized handler if using local form instead of mailto:
function handlePreorder(e) {
  e.preventDefault();
  const email = document.getElementById("email");
  const emailVal = email ? email.value : "";
  showToast(` Priority slot reserved for ${emailVal}!`);
  e.target.reset();
}

// Intersection observer for nav active state (only if elements exist)
const sections = document.querySelectorAll("section[id], main[id]");
const navLinks = document.querySelectorAll(".site-nav a");
if (sections.length > 0 && navLinks.length > 0) {
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          navLinks.forEach((link) => {
            const href = link.getAttribute("href");
            if (href) {
              const isMatch = href.includes("#" + entry.target.id);
              if (isMatch) link.classList.add("active");
            }
          });
        }
      });
    },
    { threshold: 0.2 },
  );
  sections.forEach((s) => io.observe(s));
}

// --- E-Commerce & Charging Features ---

const CART_STORAGE_KEY = "ilerioluwaCart";
const WISHLIST_STORAGE_KEY = "ilerioluwaWishlist";
const PAYSTACK_SCRIPT_URL = "https://js.paystack.co/v2/inline.js";
const PAYMENT_CONFIG_URL = "/.netlify/functions/payment-config";
const PAYMENT_VERIFY_URL = "/.netlify/functions/verify-paystack";
const CHARGING_PAYMENT_AMOUNT = 500;
let paystackPublicKeyPromise;

var inventory = {
  "24-LED RGBW DMX Wall Washer Light Bar": { unitsLeft: 10, price: "NGN 115,000" },
  "Warm White COB Stage Spotlight": { unitsLeft: 12, price: "NGN 85,000" },
  "AVA 18\" Premium Standing Fan": { unitsLeft: 16, price: "NGN 38,000" },
  "Outdoor Edison Festoon String Lights": { unitsLeft: 30, price: "NGN 24,000" },
  "IWIN ECO Bpower 8\" Rechargeable Desktop Fan": { unitsLeft: 25, price: "NGN 18,000" },
  "IWIN 8\" Foldable Rechargeable Fan": { unitsLeft: 22, price: "NGN 38,000" },
  "Lithium Electric Portable Fan": { unitsLeft: 20, price: "NGN 38,000" },
  "Pro Track Lighting": { unitsLeft: 8, price: "NGN 180,000" },
  "100W Industrial Floodlight": { unitsLeft: 14, price: "NGN 127,500" },
  "COB LED Stage Wash": { unitsLeft: 5, price: "NGN 360,000" },
  "RGB Multi-Lens Par": { unitsLeft: 9, price: "NGN 270,000" },
  "Pro Moving Head Beam": { unitsLeft: 3, price: "NGN 675,000" },
  "Smart Electronics Pack": { unitsLeft: 12, price: "NGN 45,000" },
  "Automatic Changeover Switch": { unitsLeft: 14, price: "NGN 95,000" },
  "Copper Wiring Bundle": { unitsLeft: 47, price: "NGN 18,600" },
  "EV Wall Charger Basic": { unitsLeft: 12, price: "NGN 41,300" },
  "Industrial Circuit Breaker Set": { unitsLeft: 9, price: "NGN 63,000" },
  "LED Panel Light Pack": { unitsLeft: 35, price: "NGN 12,800" },
  "Smart Energy Meter": { unitsLeft: 29, price: "NGN 48,000" },
  "Solar Charge Controller": { unitsLeft: 18, price: "NGN 38,400" },
  "Surge Protection Kit": { unitsLeft: 16, price: "NGN 22,500" },
  "CCTV Security Camera System": { unitsLeft: 15, price: "NGN 145,000" },
  "4G Solar Dual-Lens PTZ CCTV Camera": { unitsLeft: 15, price: "NGN 60,000" },
  "Smart HD Dome CCTV Camera": { unitsLeft: 22, price: "NGN 35,000" },
  "Wireless Outdoor 4K Bullet Camera": { unitsLeft: 18, price: "NGN 48,000" },
  "4K Outdoor CCTV Bullet Camera": { unitsLeft: 18, price: "NGN 48,000" },
  "8-Channel CCTV NVR Security System": { unitsLeft: 7, price: "NGN 260,000" },
  "8-Channel NVR CCTV Kit": { unitsLeft: 7, price: "NGN 260,000" },
  "Cola 2000 2kWh Solar Generator": { unitsLeft: 5, price: "NGN 635,000" },
  "Cola 2000 2kWh": { unitsLeft: 5, price: "NGN 635,000" },
  "Cola 2000 2kwh": { unitsLeft: 5, price: "NGN 635,000" },
  "itel All-in-One 500W/1kWh": { unitsLeft: 25, price: "NGN 308,000" },
  "itel All-in-One 500W/1kwh": { unitsLeft: 25, price: "NGN 308,000" },
  "itel all in one 500w/1kwh": { unitsLeft: 25, price: "NGN 308,000" },
  "Meco 1kWh 300W Solar Generator": { unitsLeft: 6, price: "NGN 280,000" },
  "Meco 1kWh 300W": { unitsLeft: 6, price: "NGN 280,000" },
  "meco 1kwh 300w": { unitsLeft: 6, price: "NGN 280,000" },
  "5KVA Hybrid Solar Inverter System": { unitsLeft: 5, price: "NGN 635,000" },
  "5KW Hybrid Solar Inverter": { unitsLeft: 5, price: "NGN 635,000" },
  "300W Monocrystalline Solar Panel": { unitsLeft: 40, price: "NGN 95,000" },
  "Monocrystalline Solar Panel 450W": { unitsLeft: 30, price: "NGN 120,000" },
  "MPPT Solar Charge Controller 60A": { unitsLeft: 18, price: "NGN 38,400" },
  "Deep Cycle Lithium Solar Battery 200Ah": { unitsLeft: 6, price: "NGN 280,000" },
  "200Ah Lithium Solar Battery Pack": { unitsLeft: 6, price: "NGN 280,000" },
  "All-in-One Solar Street Light 100W": { unitsLeft: 25, price: "NGN 65,000" },
  "Solar Mounting Rack Kit": { unitsLeft: 20, price: "NGN 45,000" },
  "Solar Mounting Rack & Rooftop Kit": { unitsLeft: 20, price: "NGN 45,000" },
  "RG59 CCTV Cable Reel 100m": { unitsLeft: 25, price: "NGN 28,000" },
  "RG59 BNC & Power Cable Reel 100m": { unitsLeft: 25, price: "NGN 28,000" },
  "PTZ Speed Dome CCTV Camera": { unitsLeft: 12, price: "NGN 85,000" },
  "PTZ Speed Dome Surveillance Camera": { unitsLeft: 12, price: "NGN 85,000" },
  "Hybrid Solar + CCTV Off-Grid Security Package": { unitsLeft: 4, price: "NGN 1,250,000" },
  "Blue Character Mascot - Daily Rental": { unitsLeft: 2, price: "NGN 12,000" },
  "Blue Rabbit Mascot - Daily Rental": { unitsLeft: 2, price: "NGN 12,000" },
  "COB Lights - Daily Rental": { unitsLeft: 6, price: "NGN 32,000" },
  "Grey Cat (Tom) Mascot - Daily Rental": { unitsLeft: 2, price: "NGN 12,000" },
  "Grey Rabbit Mascot - Daily Rental": { unitsLeft: 2, price: "NGN 12,000" },
  "Long-eared Rabbit Mascot - Daily Rental": { unitsLeft: 2, price: "NGN 12,000" },
  "Parcan Lights - Daily Rental": { unitsLeft: 8, price: "NGN 25,000" },
  "Pink Bear Mascot - Daily Rental": { unitsLeft: 2, price: "NGN 12,000" },
  "Purple Character Mascot - Daily Rental": { unitsLeft: 2, price: "NGN 12,000" },
  "Teddy Bear Mascot - Daily Rental": { unitsLeft: 2, price: "NGN 12,000" },
  "Wall Washers - Daily Rental": { unitsLeft: 12, price: "NGN 18,000" },
};

let activeDrawerType = "cart";
let cartItems = loadStoreList(CART_STORAGE_KEY);
let wishlistItems = loadStoreList(WISHLIST_STORAGE_KEY);
let drawerOverlay = document.getElementById("drawer-overlay");
let sideDrawer = document.getElementById("side-drawer");
let drawerTitle = document.getElementById("drawer-title");
let drawerContent = document.getElementById("drawer-content");

function loadStoreList(key) {
  try {
    let raw = localStorage.getItem(key);
    if (!raw && key === "ilerioluwaCart") {
      raw = localStorage.getItem("michealStoreCart");
    } else if (!raw && key === "ilerioluwaWishlist") {
      raw = localStorage.getItem("michealStoreWishlist");
    }
    const stored = JSON.parse(raw || "[]");
    return Array.isArray(stored) ? stored : [];
  } catch (error) {
    return [];
  }
}

function saveStoreList(key, items) {
  localStorage.setItem(key, JSON.stringify(items));
}

function getItemDetails(name) {
  return inventory[name] || { unitsLeft: "Unknown", price: "TBD" };
}

function parseNairaAmount(price) {
  const match = String(price).match(/[\d,]+/);
  return match ? Number(match[0].replace(/,/g, "")) : 0;
}

function formatNaira(amount) {
  return `NGN ${amount.toLocaleString("en-NG")}`;
}

function getCartTotal() {
  return groupCartItems().reduce((total, item) => {
    return total + parseNairaAmount(item.price) * item.quantity;
  }, 0);
}

function getCustomerEmail(input) {
  const storedEmail = localStorage.getItem("userEmail");
  if (input && input.value.trim()) return input.value.trim();
  if (storedEmail) return storedEmail;
  return window.prompt("Enter your email address for the payment receipt:");
}

function getPaystackErrorMessage(error) {
  const message = error?.message || "";
  if (message.includes("configured") || message.includes("public key")) {
    return "Paystack is not configured for this site. Please contact support.";
  }
  return "Payment could not start. Check your Paystack setup.";
}

function getPaystackPublicKey() {
  if (window.PAYSTACK_PUBLIC_KEY)
    return Promise.resolve(window.PAYSTACK_PUBLIC_KEY);
  if (paystackPublicKeyPromise) return paystackPublicKeyPromise;

  paystackPublicKeyPromise = fetch(PAYMENT_CONFIG_URL)
    .then(async (response) => {
      const payload = await response.json().catch(() => ({}));
      if (!response.ok) {
        throw new Error(payload.error || "Payment config request failed.");
      }
      return payload;
    })
    .then((config) => {
      if (!config.publicKey) {
        throw new Error("PAYSTACK_PUBLIC_KEY is not configured.");
      }
      return config.publicKey;
    });

  return paystackPublicKeyPromise;
}

function loadPaystackScript() {
  if (window.PaystackPop) return Promise.resolve();

  return new Promise((resolve, reject) => {
    const existingScript = document.querySelector(
      `script[src="${PAYSTACK_SCRIPT_URL}"]`,
    );
    if (existingScript) {
      existingScript.addEventListener("load", resolve, { once: true });
      existingScript.addEventListener("error", reject, { once: true });
      return;
    }

    const script = document.createElement("script");
    script.src = PAYSTACK_SCRIPT_URL;
    script.async = true;
    script.onload = resolve;
    script.onerror = reject;
    document.head.appendChild(script);
  });
}

function verifyPaystackPayment({
  reference,
  amount,
  currency = "NGN",
  label,
  metadata,
}) {
  return fetch(PAYMENT_VERIFY_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      reference,
      amount,
      currency,
      label,
      metadata,
    }),
  }).then((response) =>
    response.json().then((payload) => {
      if (!response.ok || !payload.verified) {
        throw new Error(payload.error || "Payment verification failed.");
      }
      return payload;
    }),
  );
}

function startPaystackPayment({
  email,
  amount,
  label,
  metadata,
  onSuccess,
  onClose,
}) {
  if (!email || !email.includes("@")) {
    showToast("Please enter a valid email address.");
    return Promise.reject(new Error("Missing customer email."));
  }

  return Promise.all([loadPaystackScript(), getPaystackPublicKey()])
    .then(([, publicKey]) => {
      const reference = `MWS-${Date.now()}-${Math.floor(Math.random() * 1000000)}`;
      const popup = new window.PaystackPop();
      popup.newTransaction({
        key: publicKey,
        email,
        amount: amount * 100,
        currency: "NGN",
        reference,
        metadata: {
          custom_fields: [
            {
              display_name: "Order Type",
              variable_name: "order_type",
              value: label,
            },
          ],
          ...metadata,
        },
        onSuccess(transaction) {
          showToast("Payment received. Verifying...");
          verifyPaystackPayment({
            reference: transaction.reference || reference,
            amount,
            currency: "NGN",
            label,
            metadata,
          })
            .then((verification) => {
              onSuccess({
                ...transaction,
                reference:
                  verification.reference || transaction.reference || reference,
                verification,
              });
            })
            .catch((error) => {
              console.log("Payment verification failed:", error);
              showToast(
                "Payment could not be verified. Please contact support with your reference.",
              );
              if (onClose) onClose();
            });
        },
        onCancel() {
          if (onClose) onClose();
        },
        onError(error) {
          console.log("Payment error:", error);
          showToast("Payment failed. Please try again.");
          if (onClose) onClose();
        },
      });
    })
    .catch((error) => {
      console.log("Payment setup failed:", error);
      showToast(getPaystackErrorMessage(error));
      throw error;
    });
}

function updateStoreBadges() {
  const cartCountEl = document.getElementById("cart-count");
  const wishlistCountEl = document.getElementById("wishlist-count");

  if (cartCountEl) cartCountEl.textContent = cartItems.length;
  if (wishlistCountEl) wishlistCountEl.textContent = wishlistItems.length;
}

function ensureStoreDrawer() {
  if (!drawerOverlay) {
    drawerOverlay = document.createElement("div");
    drawerOverlay.className = "drawer-overlay";
    drawerOverlay.id = "drawer-overlay";
    document.body.appendChild(drawerOverlay);
  }

  if (!sideDrawer) {
    sideDrawer = document.createElement("div");
    sideDrawer.className = "side-drawer";
    sideDrawer.id = "side-drawer";
    sideDrawer.innerHTML = `
      <div class="drawer-header">
        <h2 id="drawer-title">Your Cart</h2>
        <button class="close-drawer" id="close-drawer" aria-label="Close">x</button>
      </div>
      <div class="drawer-content" id="drawer-content"></div>
    `;
    document.body.appendChild(sideDrawer);
  }

  drawerTitle = document.getElementById("drawer-title");
  drawerContent = document.getElementById("drawer-content");
}

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, (char) => {
    const entities = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    };
    return entities[char];
  });
}

function groupCartItems() {
  return [...new Set(cartItems)].map((name) => ({
    name,
    quantity: cartItems.filter((item) => item === name).length,
    ...getItemDetails(name),
  }));
}

function renderStoreDrawer(type) {
  ensureStoreDrawer();
  activeDrawerType = type;
  drawerTitle.textContent = type === "cart" ? "Your Cart" : "Your Wishlist";

  const items =
    type === "cart"
      ? groupCartItems()
      : wishlistItems.map((name) => ({
          name,
          quantity: 1,
          ...getItemDetails(name),
        }));

  if (!items.length) {
    drawerContent.innerHTML = `<div class="empty-state">Nothing here yet.</div>`;
    return;
  }

  const itemMarkup = items
    .map((item) => {
      const safeName = escapeHTML(item.name);
      return `
        <div class="drawer-item">
          <div class="item-details">
            <h4>${safeName}</h4>
            <span class="item-price">${escapeHTML(item.price)}</span>
            ${type === "cart" ? `<span class="item-qty">Qty: ${item.quantity}</span>` : ""}
          </div>
          <div class="item-stock">
            <span class="units-left">${escapeHTML(item.unitsLeft)} units left</span>
            <button class="drawer-remove" type="button" data-list="${type}" data-item="${safeName}">Remove</button>
          </div>
        </div>
      `;
    })
    .join("");

  const orderHref = buildCartMailto();
  const cartTotal = getCartTotal();
  drawerContent.innerHTML = `
    ${itemMarkup}
    <div class="drawer-actions">
      ${
        type === "cart"
          ? `<button class="btn-action" type="button" id="pay-cart-online">Pay ${formatNaira(cartTotal)} via Bank Transfer</button>
             <a class="btn-action-secondary" href="${orderHref}">Send Order</a>`
          : `<button class="btn-action" type="button" id="move-wishlist-to-cart">Move All to Cart</button>`
      }
      <button class="btn-action-secondary" type="button" id="clear-drawer-list">Clear ${type === "cart" ? "Cart" : "Wishlist"}</button>
    </div>
  `;
}

function buildCartMailto() {
  const lines = groupCartItems().map((item) => {
    return `${item.name} - Qty: ${item.quantity} - ${item.price}`;
  });
  const subject = encodeURIComponent("Equipment Order Request");
  const body = encodeURIComponent(
    ["Hello Ilerioluwa Electricals,", "", "I would like to order:", ...lines].join("\n"),
  );
  return `mailto:${recipientEmail}?subject=${subject}&body=${body}`;
}

function openDrawer(type) {
  renderStoreDrawer(type);
  sideDrawer.classList.add("open");
  drawerOverlay.classList.add("open");
}

function closeDrawer() {
  if (sideDrawer) sideDrawer.classList.remove("open");
  if (drawerOverlay) drawerOverlay.classList.remove("open");
}

window.addToCart = function (item) {
  cartItems.push(item);
  saveStoreList(CART_STORAGE_KEY, cartItems);
  updateStoreBadges();
  if (sideDrawer && sideDrawer.classList.contains("open")) {
    renderStoreDrawer(activeDrawerType);
  } else {
    ensureStoreDrawer();
    openDrawer("cart");
  }
  showToast(`${item} added to cart`);
};

window.addToWishlist = function (item) {
  if (wishlistItems.includes(item)) {
    showToast(`${item} is already in wishlist`);
    return;
  }

  wishlistItems.push(item);
  saveStoreList(WISHLIST_STORAGE_KEY, wishlistItems);
  updateStoreBadges();
  if (sideDrawer && sideDrawer.classList.contains("open")) {
    renderStoreDrawer(activeDrawerType);
  }
  showToast(`${item} saved to wishlist`);
};

window.openDrawer = openDrawer;

function removeStoreItem(list, item) {
  if (list === "cart") {
    const index = cartItems.indexOf(item);
    if (index >= 0) cartItems.splice(index, 1);
    saveStoreList(CART_STORAGE_KEY, cartItems);
  } else {
    wishlistItems = wishlistItems.filter(
      (wishlistItem) => wishlistItem !== item,
    );
    saveStoreList(WISHLIST_STORAGE_KEY, wishlistItems);
  }
  updateStoreBadges();
  renderStoreDrawer(activeDrawerType);
}

function clearStoreList(type) {
  if (type === "cart") {
    cartItems = [];
    saveStoreList(CART_STORAGE_KEY, cartItems);
  } else {
    wishlistItems = [];
    saveStoreList(WISHLIST_STORAGE_KEY, wishlistItems);
  }
  updateStoreBadges();
  renderStoreDrawer(type);
}

function setupDrawerListeners() {
  ensureStoreDrawer();

  const cartToggleEl = document.getElementById("cart-toggle");
  const wishlistToggleEl = document.getElementById("wishlist-toggle");
  const closeBtn = document.getElementById("close-drawer");

  if (cartToggleEl) {
    cartToggleEl.addEventListener("click", () => openDrawer("cart"));
  }
  if (wishlistToggleEl) {
    wishlistToggleEl.addEventListener("click", () => openDrawer("wishlist"));
  }
  if (closeBtn) closeBtn.addEventListener("click", closeDrawer);
  if (drawerOverlay) drawerOverlay.addEventListener("click", closeDrawer);

  if (drawerContent) {
    drawerContent.addEventListener("click", (event) => {
      const removeBtn = event.target.closest(".drawer-remove");
      if (removeBtn) {
        removeStoreItem(removeBtn.dataset.list, removeBtn.dataset.item);
        return;
      }

      if (event.target.id === "clear-drawer-list") {
        clearStoreList(activeDrawerType);
        return;
      }

      if (event.target.id === "pay-cart-online") {
        const total = getCartTotal();
        if (!total) {
          showToast("Your cart is empty.");
          return;
        }
        // Prefer bank transfer by default and open checkout directly on the payment stage
        localStorage.setItem("checkoutPaymentPref", "bank");
        window.location.href = "/checkout.html?method=bank&step=payment";
        return;
      }

      if (event.target.id === "move-wishlist-to-cart") {
        cartItems.push(...wishlistItems);
        wishlistItems = [];
        saveStoreList(CART_STORAGE_KEY, cartItems);
        saveStoreList(WISHLIST_STORAGE_KEY, wishlistItems);
        updateStoreBadges();
        openDrawer("cart");
      }
    });
  }

  updateStoreBadges();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", setupDrawerListeners);
} else {
  setupDrawerListeners();
}

// Code Generator / Charging Payment
const payChargeBtn = document.getElementById("pay-to-charge-btn");
const payChargeBtn2 = document.getElementById("pay-to-charge-btn-streak");
const generateCodeBtn = document.getElementById("generate-code-btn");
const codeDisplay = document.getElementById("code-display");
const codeDisplay2 = document.getElementById("code-display-streak");
const chargingCode = document.getElementById("charging-code");
const chargingCode2 = document.getElementById("charging-code-streak");
const paymentLoader = document.getElementById("payment-loader");
const paymentLoader2 = document.getElementById("payment-loader-streak");
const chargingEmailInput = document.getElementById("charging-email");
const chargingEmailInput2 = document.getElementById("charging-email-streak");
const chargingRecipient2 = document.getElementById("charging-recipient-streak");

// Legacy FormSubmit sender kept as a fallback reference.
function sendChargingCodeEmailLegacy(chargingCode) {
  const verificationEmail = "enochokpor3@gmail.com";
  const timestamp = new Date().toLocaleString();

  // Create form data for email submission
  const formData = new FormData();
  formData.append("email_to", verificationEmail);
  formData.append(
    "subject",
    `Charging Up Payment Confirmation - Code: ${chargingCode}`,
  );
  formData.append(
    "message",
    `
Payment Confirmation - Charging Up

Your Charging Code: ${chargingCode}

Payment Amount: NGN 500
Service: Phone Charging
Generated: ${timestamp}

HOW TO USE YOUR CODE:
1. Visit any Charging Up charging station
2. Connect your phone using available cables
3. Show this code to the attendant
4. Your charging session will begin immediately

This code is valid for ONE full charging session.
Average charging time: 30-45 minutes to 80% battery.

Thank you for using Charging Up!
---
Ilerioluwa Electricals
⚡ Charging Up Services
  `,
  );

  // Send via FormSubmit (public form submission service)
  fetch("https://formsubmit.co/ajax/" + verificationEmail, {
    method: "POST",
    body: formData,
  })
    .then((response) => {
      if (response.ok) {
        showToast(" Confirmation email sent successfully!");
      } else {
        showToast(" Code generated! Email confirmation in progress...");
      }
    })
    .catch((error) => {
      console.log("Email service note:", error);
      showToast(" Code generated! Confirmation email processing...");
    });
}

const CHARGING_EMAILJS_SERVICE_ID = "service_gof7ctd";
const CHARGING_EMAILJS_TEMPLATE_ID = "template_95kksvr";
const CHARGING_ADMIN_EMAIL = "enochokpor3@gmail.com";

function buildChargingCode() {
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
  let code = "";
  for (let i = 0; i < 5; i++) {
    code += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return `MWS-CHRG-${code}`;
}

function sendChargingCodeEmail(chargingCodeValue, customerEmail) {
  const timestamp = new Date().toLocaleString();
  const recipients = customerEmail
    ? [customerEmail, CHARGING_ADMIN_EMAIL]
    : [CHARGING_ADMIN_EMAIL];

  if (window.emailjs) {
    return Promise.all(
      recipients.map((toEmail) =>
        emailjs.send(
          CHARGING_EMAILJS_SERVICE_ID,
          CHARGING_EMAILJS_TEMPLATE_ID,
          {
            to_email: toEmail,
            charging_code: chargingCodeValue,
            amount: "NGN 500",
            service_name: "Phone Charging",
            generated_at: timestamp,
            subject: `Charging Up Payment Confirmation - Code: ${chargingCodeValue}`,
            customer_email: customerEmail || "Not provided",
            admin_email: CHARGING_ADMIN_EMAIL,
          },
        ),
      ),
    );
  }

  const formData = new FormData();
  formData.append(
    "_subject",
    `Charging Up Code Generated: ${chargingCodeValue}`,
  );
  formData.append("charging_code", chargingCodeValue);
  formData.append("amount", "NGN 500");
  formData.append("service_name", "Phone Charging");
  formData.append("generated_at", timestamp);
  formData.append("customer_email", customerEmail || "Not provided");
  formData.append("admin_email", CHARGING_ADMIN_EMAIL);

  return fetch(`https://formsubmit.co/ajax/${CHARGING_ADMIN_EMAIL}`, {
    method: "POST",
    body: formData,
  }).then((response) => {
    if (!response.ok) {
      throw new Error("FormSubmit email request failed.");
    }
    return response.json().catch(() => ({}));
  });
}

function updateChargingRecipients(customerEmail) {
  if (chargingRecipient2) {
    chargingRecipient2.textContent = customerEmail
      ? `${customerEmail} and ${CHARGING_ADMIN_EMAIL}`
      : CHARGING_ADMIN_EMAIL;
  }
}

function showChargingEmailStatus(emailPromise, customerEmail) {
  emailPromise.then(
    () => {
      updateChargingRecipients(customerEmail);
      showToast("Charging code generated and emailed successfully!");
    },
    (error) => {
      console.log("Charging email failed:", error);
      updateChargingRecipients(customerEmail);
      showToast("Charging code generated, but email delivery failed.");
    },
  );
}

// Handle pay-to-charge button on index page
if (payChargeBtn && codeDisplay && chargingCode && paymentLoader) {
  payChargeBtn.addEventListener("click", () => {
    if (chargingEmailInput && !chargingEmailInput.checkValidity()) {
      chargingEmailInput.reportValidity();
      return;
    }

    const customerEmail = getCustomerEmail(chargingEmailInput);
    if (!customerEmail) return;

    payChargeBtn.style.display = "none";
    paymentLoader.style.display = "block";

    startPaystackPayment({
      email: customerEmail,
      amount: CHARGING_PAYMENT_AMOUNT,
      label: "Charging Up Session",
      metadata: {
        service_name: "Phone Charging",
      },
      onSuccess(response) {
        const finalCode = buildChargingCode();
        chargingCode.textContent = finalCode;

        paymentLoader.style.display = "none";
        codeDisplay.style.display = "flex";

        showToast(`Payment successful. Reference: ${response.reference}`);
        showChargingEmailStatus(
          sendChargingCodeEmail(finalCode, customerEmail),
          customerEmail,
        );
      },
      onClose() {
        paymentLoader.style.display = "none";
        payChargeBtn.style.display = "";
      },
    }).catch(() => {
      paymentLoader.style.display = "none";
      payChargeBtn.style.display = "";
    });
  });
}

// Handle pay-to-charge button on charging-streak page
if (payChargeBtn2 && codeDisplay2 && chargingCode2 && paymentLoader2) {
  payChargeBtn2.addEventListener("click", () => {
    if (!chargingEmailInput2) {
      showToast("Please refresh and try again.");
      return;
    }

    if (!chargingEmailInput2.checkValidity()) {
      chargingEmailInput2.reportValidity();
      return;
    }

    const customerEmail = chargingEmailInput2.value.trim();

    payChargeBtn2.style.display = "none";
    paymentLoader2.style.display = "block";

    startPaystackPayment({
      email: customerEmail,
      amount: CHARGING_PAYMENT_AMOUNT,
      label: "Charging Up Session",
      metadata: {
        service_name: "Phone Charging",
      },
      onSuccess(response) {
        const finalCode = buildChargingCode();
        chargingCode2.textContent = finalCode;

        paymentLoader2.style.display = "none";
        codeDisplay2.style.display = "flex";

        showToast(`Payment successful. Reference: ${response.reference}`);
        showChargingEmailStatus(
          sendChargingCodeEmail(finalCode, customerEmail),
          customerEmail,
        );
      },
      onClose() {
        paymentLoader2.style.display = "none";
        payChargeBtn2.style.display = "";
      },
    }).catch(() => {
      paymentLoader2.style.display = "none";
      payChargeBtn2.style.display = "";
    });
  });
}

// Handle alternative generate-code button (fallback)
if (generateCodeBtn && codeDisplay && chargingCode) {
  generateCodeBtn.addEventListener("click", () => {
    // Generate random 5-character alphanumeric code
    const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
    let code = "";
    for (let i = 0; i < 5; i++) {
      code += chars.charAt(Math.floor(Math.random() * chars.length));
    }

    const finalCode = `MWS-CHRG-${code}`;
    chargingCode.textContent = finalCode;

    generateCodeBtn.style.display = "none";
    codeDisplay.style.display = "flex";
    showChargingEmailStatus(sendChargingCodeEmail(finalCode));

    showToast(" Charging code generated successfully!");
  });
}

// ─── CART & WISHLIST LOGIC ───
let legacyCartCount = 0;
let legacyWishlistCount = 0;

function legacyAddToCart(productName) {
  legacyCartCount++;
  const cartCountEl = document.getElementById("cart-count");
  if (cartCountEl) {
    cartCountEl.textContent = legacyCartCount;
    cartCountEl.classList.add("pulse");
    setTimeout(() => cartCountEl.classList.remove("pulse"), 300);
  }
  showToast(` ${productName} added to cart!`);
}

function legacyAddToWishlist(productName) {
  legacyWishlistCount++;
  const wishlistCountEl = document.getElementById("wishlist-count");
  if (wishlistCountEl) {
    wishlistCountEl.textContent = legacyWishlistCount;
    wishlistCountEl.classList.add("pulse");
    setTimeout(() => wishlistCountEl.classList.remove("pulse"), 300);
  }
  showToast(` ${productName} added to wishlist!`);
}

// ─── CCTV & FORM URL PARAM AUTO-SELECTION ───
document.addEventListener("DOMContentLoaded", () => {
  const urlParams = new URLSearchParams(window.location.search);
  
  // Auto-select subject in contact form
  const subjectParam = urlParams.get("subject");
  if (subjectParam) {
    const subjectSelect = document.querySelector('select[name="Subject"]');
    if (subjectSelect) {
      for (let option of subjectSelect.options) {
        if (
          option.value.toLowerCase().includes(subjectParam.toLowerCase()) ||
          option.text.toLowerCase().includes(subjectParam.toLowerCase())
        ) {
          option.selected = true;
          break;
        }
      }
    }
  }

  // Auto-select product in preorder form
  const productParam = urlParams.get("product");
  if (productParam) {
    const productSelect = document.getElementById("product");
    if (productSelect) {
      for (let option of productSelect.options) {
        if (
          option.value.toLowerCase().includes(productParam.toLowerCase()) ||
          option.text.toLowerCase().includes(productParam.toLowerCase())
        ) {
          option.selected = true;
          break;
        }
      }
    }
  }
});

