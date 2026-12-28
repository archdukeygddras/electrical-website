const fs = require("fs");
const path = require("path");
const { JSDOM } = require("jsdom");

describe("Theme, Menu & Responsiveness Universal Suite", () => {
  const pages = [
    "index.html",
    "services.html",
    "solar-cctv.html",
    "preorder.html",
    "charging-station.html",
    "charging-streak.html",
    "checkout.html",
    "contact.html",
    "equipment-order.html",
    "login.html",
    "register.html",
    "menu.html",
  ];

  test.each(pages)("Page %s has valid viewport meta and loads styles", (pageName) => {
    const file = fs.readFileSync(path.resolve(__dirname, "..", pageName), "utf8");
    expect(file).toMatch(/name=["']viewport["']|content=["'][^"']*width=device-width/i);
    expect(file).toContain("styles.css");
    expect(file).toContain("main.js");
  });

  test("Theme toggle toggles dark and light classes dynamically and persists state", () => {
    const file = fs.readFileSync(path.resolve(__dirname, "../index.html"), "utf8");
    const script = fs.readFileSync(path.resolve(__dirname, "../assets/js/main.js"), "utf8");

    const dom = new JSDOM(file, {
      runScripts: "dangerously",
      url: "http://localhost/",
      beforeParse(window) {
        window.tailwind = {};
        window.scrollTo = () => {};
        window.matchMedia = () => ({ matches: false });
        window.IntersectionObserver = class {
          constructor() {}
          observe() {}
          unobserve() {}
          disconnect() {}
        };
      },
    });

    const win = dom.window;
    win.eval(script);

    expect(typeof win.applyTheme).toBe("function");

    // Switch to light
    win.applyTheme("light");
    expect(win.document.documentElement.classList.contains("dark")).toBe(false);
    expect(win.document.body.classList.contains("dark-mode")).toBe(false);
    expect(win.localStorage.getItem("theme")).toBe("light");

    // Switch to dark
    win.applyTheme("dark");
    expect(win.document.documentElement.classList.contains("dark")).toBe(true);
    expect(win.document.body.classList.contains("dark-mode")).toBe(true);
    expect(win.localStorage.getItem("theme")).toBe("dark");

    win.close();
  });

  test("Mobile menu drawer opens, updates ARIA, and closes smoothly", () => {
    const file = fs.readFileSync(path.resolve(__dirname, "../index.html"), "utf8");
    const script = fs.readFileSync(path.resolve(__dirname, "../assets/js/main.js"), "utf8");

    const dom = new JSDOM(file, {
      runScripts: "dangerously",
      url: "http://localhost/",
      beforeParse(window) {
        window.tailwind = {};
        window.scrollTo = () => {};
        window.matchMedia = () => ({ matches: false });
        window.IntersectionObserver = class {
          constructor() {}
          observe() {}
          unobserve() {}
          disconnect() {}
        };
      },
    });

    const win = dom.window;
    win.eval(script);

    expect(typeof win.toggleMobileMenu).toBe("function");

    const drawer = win.document.getElementById("nav-drawer-mobile");
    expect(drawer).not.toBeNull();

    // Open drawer
    win.toggleMobileMenu(true);
    expect(drawer.dataset.menuOpen).toBe("true");
    expect(drawer.getAttribute("aria-hidden")).toBe("false");
    expect(win.document.body.classList.contains("ileri-menu-open")).toBe(true);

    // Close drawer
    win.toggleMobileMenu(false);
    expect(drawer.dataset.menuOpen).toBe("false");
    expect(drawer.getAttribute("aria-hidden")).toBe("true");
    expect(win.document.body.classList.contains("ileri-menu-open")).toBe(false);

    win.close();
  });

  test.each(pages)("Page %s menu contains all 8 menu destinations", (pageName) => {
    const file = fs.readFileSync(path.resolve(__dirname, "..", pageName), "utf8");
    const expectedDestinations = [
      "index.html",
      "menu.html",
      "equipment-order.html",
      "solar-cctv.html",
      "services.html",
      "preorder.html",
      "charging-station.html",
      "contact.html",
    ];

    expectedDestinations.forEach((dest) => {
      expect(file).toContain(dest);
    });
  });

  test("Checkout page theme toggle button switches between light and dark mode", () => {
    const file = fs.readFileSync(path.resolve(__dirname, "../checkout.html"), "utf8");
    const script = fs.readFileSync(path.resolve(__dirname, "../assets/js/main.js"), "utf8");

    const dom = new JSDOM(file, {
      runScripts: "dangerously",
      url: "http://localhost/checkout.html",
      beforeParse(window) {
        window.tailwind = {};
        window.scrollTo = () => {};
        window.matchMedia = () => ({ matches: false });
        window.IntersectionObserver = class {
          constructor() {}
          observe() {}
          unobserve() {}
          disconnect() {}
        };
        window.localStorage.setItem(
          "ilerioluwaCart",
          JSON.stringify(["Pro Track Lighting"]),
        );
      },
    });

    const win = dom.window;
    win.eval(script);

    const themeBtn = win.document.getElementById("theme-toggle");
    expect(themeBtn).not.toBeNull();

    // Toggle theme to light
    win.applyTheme("light");
    expect(win.document.documentElement.classList.contains("dark")).toBe(false);
    expect(win.document.body.classList.contains("dark-mode")).toBe(false);
    expect(win.localStorage.getItem("theme")).toBe("light");

    // Toggle theme to dark
    win.toggleTheme();
    expect(win.document.documentElement.classList.contains("dark")).toBe(true);
    expect(win.document.body.classList.contains("dark-mode")).toBe(true);
    expect(win.localStorage.getItem("theme")).toBe("dark");

    // Toggle back to light
    win.toggleTheme();
    expect(win.document.documentElement.classList.contains("dark")).toBe(false);
    expect(win.document.body.classList.contains("dark-mode")).toBe(false);
    expect(win.localStorage.getItem("theme")).toBe("light");

    win.close();
  });
});

