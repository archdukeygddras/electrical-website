const fs = require("fs");
const path = require("path");

describe("Solar & CCTV Showcase Page Verification", () => {
  const showcasePath = path.resolve(__dirname, "../solar-cctv.html");

  test("solar-cctv.html page exists", () => {
    expect(fs.existsSync(showcasePath)).toBe(true);
  });

  test("solar-cctv.html contains required interactive UI sections", () => {
    const htmlContent = fs.readFileSync(showcasePath, "utf8");
    expect(htmlContent.includes('id="showcase-catalog"')).toBe(true);
    expect(htmlContent.includes('id="search-input"')).toBe(true);
    expect(htmlContent.includes('id="sort-select"')).toBe(true);
    expect(htmlContent.includes('id="load-calculator"')).toBe(true);
    expect(htmlContent.includes('id="quickview-modal"')).toBe(true);
  });

  test("solar-cctv.html and main.js inventory contain all showcase products", () => {
    const htmlContent = fs.readFileSync(showcasePath, "utf8");
    const mainJsContent = fs.readFileSync(
      path.resolve(__dirname, "../assets/js/main.js"),
      "utf8",
    );

    const requiredProducts = [
      "4G Solar Dual-Lens PTZ CCTV Camera",
      "Cola 2000 2kWh Solar Generator",
      "Smart HD Dome CCTV Camera",
      "Wireless Outdoor 4K Bullet Camera",
      "8-Channel CCTV NVR Security System",
      "itel All-in-One 500W/1kWh",
      "Meco 1kWh 300W Solar Generator",
    ];

    requiredProducts.forEach((prod) => {
      expect(htmlContent.includes(prod)).toBe(true);
      expect(mainJsContent.includes(`"${prod}"`)).toBe(true);
    });

    expect(htmlContent.includes('data-price="60000"')).toBe(true);
    expect(htmlContent.includes('data-price="635000"')).toBe(true);
    expect(htmlContent.includes('data-price="308000"')).toBe(true);
    expect(htmlContent.includes('data-price="280000"')).toBe(true);
    expect(mainJsContent.includes('"Cola 2000 2kWh Solar Generator": { unitsLeft: 5, price: "NGN 635,000" }')).toBe(true);
    expect(mainJsContent.includes('"itel All-in-One 500W/1kWh": { unitsLeft: 25, price: "NGN 308,000" }')).toBe(true);
    expect(mainJsContent.includes('"Meco 1kWh 300W Solar Generator": { unitsLeft: 6, price: "NGN 280,000" }')).toBe(true);
  });
});
