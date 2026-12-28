const fs = require("fs");
const path = require("path");

describe("CCTV Inputs & Integration Verification", () => {
  test("contact.html has CCTV subject option", () => {
    const contactHtml = fs.readFileSync(
      path.resolve(__dirname, "../contact.html"),
      "utf8",
    );
    expect(
      contactHtml.includes("CCTV Security & Surveillance Installation"),
    ).toBe(true);
  });

  test("preorder.html has CCTV product options", () => {
    const preorderHtml = fs.readFileSync(
      path.resolve(__dirname, "../preorder.html"),
      "utf8",
    );
    expect(preorderHtml.includes("cctv_system")).toBe(true);
    expect(preorderHtml.includes("cctv_camera")).toBe(true);
  });

  test("services.html has CCTV event type option", () => {
    const servicesHtml = fs.readFileSync(
      path.resolve(__dirname, "../services.html"),
      "utf8",
    );
    expect(
      servicesHtml.includes("CCTV & Security Surveillance Setup"),
    ).toBe(true);
  });

  test("solar-cctv.html has CCTV products and equipment-order.html focuses purely on electrical equipment", () => {
    const solarCctvHtml = fs.readFileSync(
      path.resolve(__dirname, "../solar-cctv.html"),
      "utf8",
    );
    const equipmentHtml = fs.readFileSync(
      path.resolve(__dirname, "../equipment-order.html"),
      "utf8",
    );
    expect(solarCctvHtml.includes("CCTV")).toBe(true);
    expect(equipmentHtml.includes("Automatic Changeover Switch")).toBe(true);
    expect(equipmentHtml.includes("CCTV Security Camera System")).toBe(false);
  });

  test("main.js has CCTV items in inventory and URL auto-selection script", () => {
    const mainJs = fs.readFileSync(
      path.resolve(__dirname, "../assets/js/main.js"),
      "utf8",
    );
    expect(mainJs.includes('"CCTV Security Camera System"')).toBe(true);
    expect(mainJs.includes("subjectParam")).toBe(true);
    expect(mainJs.includes("productParam")).toBe(true);
  });

  test("equipment/cctv-camera.html detail page exists", () => {
    expect(
      fs.existsSync(path.resolve(__dirname, "../equipment/cctv-camera.html")),
    ).toBe(true);
  });
});
