const fs = require("fs");
const path = require("path");
const { JSDOM } = require("jsdom");

describe("Authentication & Inactivity Timeout Suite", () => {
  let dom;
  let window;

  beforeEach(() => {
    const html = `<!DOCTYPE html><html><head></head><body><header><div class="header-actions"><a href="login.html">Login</a><a href="register.html">Register</a></div></header></body></html>`;
    const mainJsCode = fs.readFileSync(
      path.resolve(__dirname, "../assets/js/main.js"),
      "utf8",
    );

    dom = new JSDOM(html, {
      runScripts: "dangerously",
      url: "http://localhost/login.html",
    });
    window = dom.window;
    window.__disableInactivityInterval = true;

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

  test("loginUser correctly sets session storage and activity timestamp", () => {
    window.loginUser("testuser@example.com", "Test User", "08012345678");
    expect(window.localStorage.getItem("userEmail")).toBe("testuser@example.com");
    expect(window.localStorage.getItem("userName")).toBe("Test User");
    expect(window.localStorage.getItem("userPhone")).toBe("08012345678");
    expect(window.localStorage.getItem("lastActivityTime")).toBeDefined();
  });

  test("logoutUser completely purges user session", () => {
    window.loginUser("testuser@example.com", "Test User", "08012345678");
    window.logoutUser();
    expect(window.localStorage.getItem("userEmail")).toBeNull();
    expect(window.localStorage.getItem("userName")).toBeNull();
    expect(window.localStorage.getItem("userPhone")).toBeNull();
    expect(window.localStorage.getItem("lastActivityTime")).toBeNull();
  });

  test("30-minute inactivity auto-logout triggers cleanly", () => {
    window.loginUser("security@example.com", "Security User", "09000000000");
    const thirtyOneMinsAgo = Date.now() - 31 * 60 * 1000;
    window.localStorage.setItem("lastActivityTime", thirtyOneMinsAgo.toString());

    window.alert = jest.fn();
    const isTimedOut = window.checkInactivityTimeout();
    expect(isTimedOut).toBe(true);
    expect(window.localStorage.getItem("userEmail")).toBeNull();
  });

  test("checkout.html includes Use Logged-in Info and Fill Details Manually options", () => {
    const checkoutHtml = fs.readFileSync(
      path.resolve(__dirname, "../checkout.html"),
      "utf8",
    );
    expect(checkoutHtml.includes("use-account-info-btn")).toBe(true);
    expect(checkoutHtml.includes("fill-manual-info-btn")).toBe(true);
  });
});
