const fs = require("fs");
const path = require("path");
const { JSDOM } = require("jsdom");

describe("Navigation & Equipment Integration Suite", () => {
  let dom;
  let window;

  beforeEach(() => {
    const equipmentHtml = fs.readFileSync(
      path.resolve(__dirname, "../equipment-order.html"),
      "utf8",
    );
    const mainJsCode = fs.readFileSync(
      path.resolve(__dirname, "../assets/js/main.js"),
      "utf8",
    );

    dom = new JSDOM(equipmentHtml, {
      runScripts: "dangerously",
      url: "http://localhost/equipment-order.html",
      beforeParse(win) {
        win.__disableInactivityInterval = true;
        win.tailwind = {};
        win.scrollTo = () => {};
        win.IntersectionObserver = class {
          constructor() {}
          observe() {}
          unobserve() {}
          disconnect() {}
        };
      },
    });
    window = dom.window;

    const scriptEl = window.document.createElement("script");
    scriptEl.textContent = mainJsCode;
    window.document.body.appendChild(scriptEl);
  });

  afterEach(() => {
    if (window && window.__inactivityInterval) {
      clearInterval(window.__inactivityInterval);
    }
    if (window) {
      window.close();
    }
  });

  test("Top header navigation bar is clean and streamlined", () => {
    const siteNavLinks = window.document.querySelectorAll(".site-nav a");
    expect(siteNavLinks.length).toBeLessThanOrEqual(3);
  });

  test("Navigation drawer contains all website sections and pages", () => {
    const drawer = window.document.getElementById("nav-drawer-mobile");
    expect(drawer).not.toBeNull();

    const drawerLinks = Array.from(drawer.querySelectorAll("nav a")).map((a) =>
      a.textContent.trim(),
    );
    const requiredSections = [
      "Home",
      "Materials",
      "Equipment",
      "Solar & CCTV",
      "Event Rentals",
      "Contact Us",
    ];
    requiredSections.forEach((sec) => {
      const match = drawerLinks.some((linkText) => linkText.includes(sec));
      expect(match).toBe(true);
    });
  });

  test("Hamburger menu toggle opens and closes drawer smoothly", () => {
    const drawer = window.document.getElementById("nav-drawer-mobile");
    window.toggleMobileMenu(true);
    expect(drawer.dataset.menuOpen).toBe("true");

    window.toggleMobileMenu(false);
    expect(drawer.dataset.menuOpen).toBe("false");
  });

  test("Equipment catalog features dedicated electrical equipment without CCTV and Solar items", () => {
    const equipmentCards = Array.from(
      window.document.querySelectorAll(".equipment-card"),
    );
    const cardTitles = equipmentCards.map((c) =>
      c.querySelector("h3") ? c.querySelector("h3").textContent.trim() : "",
    );

    const expectedEquipmentItems = [
      "Automatic Changeover Switch",
      "Copper Wiring Bundle",
      "EV Wall Charger Basic",
      "Industrial Circuit Breaker Set",
      "LED Panel Light Pack",
      "Smart Energy Meter",
      "Surge Protection Kit",
    ];

    expectedEquipmentItems.forEach((item) => {
      const match = cardTitles.some((t) => t.includes(item));
      expect(match).toBe(true);
    });

    const removedSolarCctvItems = [
      "Monocrystalline Solar Panel 450W",
      "5KW Hybrid Solar Inverter",
      "200Ah Lithium Solar Battery Pack",
      "4K Outdoor CCTV Bullet Camera",
      "CCTV Security Camera System",
      "Solar Charge Controller",
    ];

    removedSolarCctvItems.forEach((item) => {
      const match = cardTitles.some((t) => t.includes(item));
      expect(match).toBe(false);
    });
  });

  test("Adding equipment correctly updates the Cart count", () => {
    const initialCartCount = parseInt(
      window.document.getElementById("cart-count").textContent || "0",
      10,
    );
    window.addToCart("Automatic Changeover Switch");
    const updatedCartCount = parseInt(
      window.document.getElementById("cart-count").textContent || "0",
      10,
    );
    expect(updatedCartCount).toBe(initialCartCount + 1);
  });
});
