const fs = require("fs");
const path = require("path");
const { JSDOM } = require("jsdom");

const rootDir = path.resolve(__dirname, "..");

const businessLines = [
  { href: "tel:07042124628", text: "0704 212 4628" },
  { href: "tel:08078571657", text: "0807 857 1657" },
];

function getSiteHtmlPages() {
  const rootPages = fs
    .readdirSync(rootDir)
    .filter((file) => file.endsWith(".html"))
    .sort();
  const equipmentPages = fs
    .readdirSync(path.join(rootDir, "equipment"))
    .filter((file) => file.endsWith(".html"))
    .sort()
    .map((file) => path.join("equipment", file));
  const rentalPages = fs
    .readdirSync(path.join(rootDir, "rentals"))
    .filter((file) => file.endsWith(".html"))
    .sort()
    .map((file) => path.join("rentals", file));

  return [...rootPages, ...equipmentPages, ...rentalPages];
}

describe("Business contact phone lines", () => {
  const pages = getSiteHtmlPages();

  test("all site HTML pages include both business lines as clickable tel links in the footer", () => {
    expect(pages.length).toBeGreaterThanOrEqual(32);

    for (const relPath of pages) {
      const html = fs.readFileSync(path.join(rootDir, relPath), "utf8");
      const dom = new JSDOM(html);
      const footer = dom.window.document.querySelector("footer");
      expect(footer).not.toBeNull();

      for (const { href, text } of businessLines) {
        const link = footer.querySelector(`a[href="${href}"]`);
        expect(link).not.toBeNull();
        expect(link.textContent.trim()).toBe(text);
      }
    }
  });

  test("contact.html and services.html main contact sections expose clickable tel links", () => {
    for (const relPath of ["contact.html", "services.html"]) {
      const html = fs.readFileSync(path.join(rootDir, relPath), "utf8");
      const dom = new JSDOM(html);
      const main = dom.window.document.querySelector("main");
      expect(main).not.toBeNull();

      for (const { href, text } of businessLines) {
        const link = main.querySelector(`a[href="${href}"]`);
        expect(link).not.toBeNull();
        expect(link.textContent.trim()).toBe(text);
      }
    }
  });
});
