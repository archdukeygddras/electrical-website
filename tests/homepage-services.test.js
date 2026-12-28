const fs = require("fs");
const path = require("path");
const { JSDOM } = require("jsdom");

describe("Homepage Services & Hero CTA Suite", () => {
  let dom;
  let window;

  beforeEach(() => {
    const indexHtml = fs.readFileSync(
      path.resolve(__dirname, "../index.html"),
      "utf8",
    );
    dom = new JSDOM(indexHtml, {
      runScripts: "outside-only",
      url: "http://localhost/index.html",
    });
    window = dom.window;
  });

  afterEach(() => {
    window.close();
  });

  test("Primary CTA button updated to 'Explore Electronics' linking to preorder.html", () => {
    const heroCtaButton = Array.from(
      window.document.querySelectorAll("a"),
    ).find((a) => a.textContent.includes("Explore Electronics"));

    expect(heroCtaButton).toBeDefined();
    expect(heroCtaButton.getAttribute("href")).toContain("preorder.html");
  });

  test("Homepage service grid features Solar Services, CCTV Services, and Rental Services", () => {
    const serviceCards = Array.from(
      window.document.querySelectorAll("#services .card-glass, #services a.card-glass"),
    );
    const cardTitles = serviceCards.map((card) => {
      const h4 = card.querySelector("h4");
      return h4 ? h4.textContent.trim() : "";
    });

    const expectedCategories = [
      "Solar Services",
      "CCTV Services",
      "Rental Services",
    ];
    expectedCategories.forEach((cat) => {
      expect(cardTitles).toContain(cat);
    });
  });

  test("Service card buttons navigate to solar-cctv.html and services.html", () => {
    const serviceCards = Array.from(
      window.document.querySelectorAll("#services .card-glass, #services a.card-glass"),
    );
    const solarCard = serviceCards.find((card) =>
      card.querySelector("h4")?.textContent.includes("Solar Services"),
    );
    const cctvCard = serviceCards.find((card) =>
      card.querySelector("h4")?.textContent.includes("CCTV Services"),
    );
    const rentalCard = serviceCards.find((card) =>
      card.querySelector("h4")?.textContent.includes("Rental Services"),
    );

    expect(solarCard.getAttribute("href")).toContain("solar-cctv.html");
    expect(cctvCard.getAttribute("href")).toContain("solar-cctv.html");
    expect(rentalCard.getAttribute("href")).toContain("services.html");
  });
});
