const fs = require("fs");
const path = require("path");
const { JSDOM } = require("jsdom");

describe("Checkout Timer & Reset Suite", () => {
  let dom;
  let win;

  beforeEach(async () => {
    const file = fs.readFileSync(
      path.resolve(__dirname, "../checkout.html"),
      "utf8",
    );

    dom = new JSDOM(file, {
      runScripts: "dangerously",
      url: "http://localhost/checkout.html?step=payment",
      beforeParse(window) {
        window.tailwind = {};
        window.scrollTo = () => {};
        window.IntersectionObserver = class {
          constructor() {}
          observe() {}
          unobserve() {}
          disconnect() {}
        };
        // Preset cart items so checkout doesn't trigger empty cart redirect timer
        window.localStorage.setItem(
          "ilerioluwaCart",
          JSON.stringify(["Pro Track Lighting"]),
        );
      },
    });

    win = dom.window;
    // Allow inline DOM scripts to initialize
    await new Promise((r) => setTimeout(r, 100));
  });

  afterEach(() => {
    if (win && typeof win.clearCheckoutResetTimer === "function") {
      win.clearCheckoutResetTimer();
    }
    if (win) {
      win.close();
    }
  });

  test("resetCheckoutToStepOne clears checkoutPaymentPref and removes step param", () => {
    expect(typeof win.resetCheckoutToStepOne).toBe("function");

    // Set a preserved preference and verify initial URL has step param
    win.localStorage.setItem("checkoutPaymentPref", "bank");
    expect(new URL(win.location.href).searchParams.get("step")).toBe("payment");

    // Call reset and verify it cleared localStorage and removed param
    win.resetCheckoutToStepOne("Testing reset");

    expect(win.localStorage.getItem("checkoutPaymentPref")).toBeNull();
    expect(new URL(win.location.href).searchParams.get("step")).toBeNull();
  });
});
