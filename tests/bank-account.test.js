const fs = require("fs");
const path = require("path");
const { JSDOM } = require("jsdom");

describe("Checkout bank transfer account details", () => {
  const checkoutPath = path.resolve(__dirname, "../checkout.html");
  const html = fs.readFileSync(checkoutPath, "utf8");
  const dom = new JSDOM(html);
  const doc = dom.window.document;

  test("displays Moniepoint account 5339404126 and full business account name", () => {
    const bankInterface = doc.getElementById("bank-interface");
    expect(bankInterface).not.toBeNull();

    const text = bankInterface.textContent;
    expect(text).toContain("Moniepoint");
    expect(text).toContain("ILERIOLUWA ELECTRICALS AND ELECTRONICS SERVICES");
    expect(text).not.toContain("PalmPay");
    expect(text).not.toContain("ILERIOLUWA EMMANUEL");
    expect(text).not.toContain("ILERIOLUWA EMM...");
    expect(text).not.toContain("8078571657");

    const accNum = doc.getElementById("bank-acc-num");
    expect(accNum).not.toBeNull();
    expect(accNum.textContent.trim()).toBe("5339404126");

    const copyBtn = bankInterface.querySelector(
      'button[onclick*="5339404126"]',
    );
    expect(copyBtn).not.toBeNull();
  });

  test("payment option subtitle references Moniepoint instead of PalmPay", () => {
    const optLabel = doc.getElementById("opt-bank-label");
    expect(optLabel).not.toBeNull();
    expect(optLabel.textContent).toContain("Moniepoint");
    expect(optLabel.textContent).not.toContain("PalmPay");
  });
});
