const fs = require("fs");
const path = require("path");
const { JSDOM } = require("jsdom");

describe("Electronics Catalog & Products Suite", () => {
  const newElectronics = [
    {
      name: "24-LED RGBW DMX Wall Washer Light Bar",
      image: "assets/images/led-wall-washer-bar.jpg",
      price: "NGN 115,000",
    },
    {
      name: "Warm White COB Stage Spotlight",
      image: "assets/images/warm-cob-stage-spotlight.jpg",
      price: "NGN 85,000",
    },
    {
      name: 'AVA 18" Premium Standing Fan',
      image: "assets/images/ava-18-standing-fan.jpg",
      price: "NGN 38,000",
    },
    {
      name: "Outdoor Edison Festoon String Lights",
      image: "assets/images/festoon-string-lights.jpg",
      price: "NGN 24,000",
    },
    {
      name: 'IWIN ECO Bpower 8" Rechargeable Desktop Fan',
      image: "assets/images/iwin-eco-desktop-fan.jpg",
      price: "NGN 18,000",
    },
    {
      name: 'IWIN 8" Foldable Rechargeable Fan',
      image: "assets/images/iwin-foldable-fan.jpg",
      price: "NGN 38,000",
    },
    {
      name: "Lithium Electric Portable Fan",
      image: "assets/images/lithium-electric-fan.jpg",
      price: "NGN 38,000",
    },
  ];

  test("All electronics image files exist on disk", () => {
    newElectronics.forEach((item) => {
      const fullPath = path.resolve(__dirname, "..", item.image);
      expect(fs.existsSync(fullPath)).toBe(true);
    });
  });

  test("preorder.html includes all electronics product cards, images, and form options", () => {
    const preorderHtml = fs.readFileSync(
      path.resolve(__dirname, "../preorder.html"),
      "utf8",
    );

    newElectronics.forEach((item) => {
      expect(preorderHtml.includes(item.image)).toBe(true);
    });

    expect(preorderHtml.includes("24-LED RGBW DMX Wall Washer Light Bar")).toBe(true);
    expect(preorderHtml.includes("Warm White COB Stage Spotlight")).toBe(true);
    expect(preorderHtml.includes('AVA 18" Premium Standing Fan')).toBe(true);
    expect(preorderHtml.includes("Outdoor Edison Festoon String Lights")).toBe(true);
    expect(preorderHtml.includes('IWIN ECO Bpower 8"')).toBe(true);
    expect(preorderHtml.includes('IWIN 8" Foldable')).toBe(true);
    expect(preorderHtml.includes("Lithium Electric Portable Fan")).toBe(true);

    // Form options
    expect(preorderHtml.includes("wall_washer_bar")).toBe(true);
    expect(preorderHtml.includes("warm_cob_spotlight")).toBe(true);
    expect(preorderHtml.includes("ava_standing_fan")).toBe(true);
    expect(preorderHtml.includes("festoon_lights")).toBe(true);
    expect(preorderHtml.includes("iwin_eco_fan")).toBe(true);
    expect(preorderHtml.includes("iwin_foldable_fan")).toBe(true);
    expect(preorderHtml.includes("lithium_fan")).toBe(true);
  });

  test("main.js and checkout.html contain inventory pricing for all 5 new electronics", () => {
    const mainJs = fs.readFileSync(
      path.resolve(__dirname, "../assets/js/main.js"),
      "utf8",
    );
    const checkoutHtml = fs.readFileSync(
      path.resolve(__dirname, "../checkout.html"),
      "utf8",
    );

    newElectronics.forEach((item) => {
      const escapedName = item.name.replace(/"/g, '\\"');
      const inMain = mainJs.includes(item.name) || mainJs.includes(escapedName);
      const inCheckout = checkoutHtml.includes(item.name) || checkoutHtml.includes(escapedName);
      expect(inMain).toBe(true);
      expect(inCheckout).toBe(true);
    });
  });

  test("Adding electronics items to cart updates cart counter in JSDOM", () => {
    const preorderHtml = fs.readFileSync(
      path.resolve(__dirname, "../preorder.html"),
      "utf8",
    );
    const mainJsCode = fs.readFileSync(
      path.resolve(__dirname, "../assets/js/main.js"),
      "utf8",
    );

    const dom = new JSDOM(preorderHtml, {
      runScripts: "dangerously",
      url: "http://localhost/preorder.html",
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

    const scriptEl = dom.window.document.createElement("script");
    scriptEl.textContent = mainJsCode;
    dom.window.document.body.appendChild(scriptEl);

    const initialCartCount = parseInt(
      dom.window.document.getElementById("cart-count").textContent || "0",
      10,
    );

    dom.window.addToCart('AVA 18" Premium Standing Fan');
    dom.window.addToCart("Outdoor Edison Festoon String Lights");
    dom.window.addToCart("Lithium Electric Portable Fan");

    const updatedCartCount = parseInt(
      dom.window.document.getElementById("cart-count").textContent || "0",
      10,
    );

    expect(updatedCartCount).toBe(initialCartCount + 3);

    if (dom.window.__inactivityInterval) {
      clearInterval(dom.window.__inactivityInterval);
    }
    dom.window.close();
  });
});
