const fs = require("fs");
const path = require("path");
const { JSDOM } = require("jsdom");

function getAllHtmlFiles(dir) {
  let results = [];
  const list = fs.readdirSync(dir);
  list.forEach((file) => {
    const fullPath = path.join(dir, file);
    const stat = fs.statSync(fullPath);
    if (stat && stat.isDirectory()) {
      if (file !== "node_modules" && file !== ".git" && file !== "stitch" && file !== ".vscode" && file !== ".sixth") {
        results = results.concat(getAllHtmlFiles(fullPath));
      }
    } else if (file.endsWith(".html")) {
      results.push(fullPath);
    }
  });
  return results;
}

describe("Light/Dark Theme Toggle Suite", () => {
  let dom;
  let window;
  const rootDir = path.resolve(__dirname, "..");
  const allHtmlFiles = getAllHtmlFiles(rootDir);
  const mainJsCode = fs.readFileSync(
    path.resolve(__dirname, "../assets/js/main.js"),
    "utf8",
  );

  beforeEach(() => {
    const indexHtml = fs.readFileSync(
      path.resolve(__dirname, "../index.html"),
      "utf8",
    );

    dom = new JSDOM(indexHtml, {
      runScripts: "dangerously",
      url: "http://localhost/index.html",
      beforeParse(win) {
        win.__disableInactivityInterval = true;
        win.tailwind = {};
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

  test("Light mode removes dark class and saves theme to localStorage", () => {
    window.applyTheme("light");
    expect(window.document.documentElement.classList.contains("dark")).toBe(false);
    expect(window.localStorage.getItem("theme")).toBe("light");
  });

  test("Dark mode adds dark class and saves theme to localStorage", () => {
    window.applyTheme("dark");
    expect(window.document.documentElement.classList.contains("dark")).toBe(true);
    expect(window.localStorage.getItem("theme")).toBe("dark");
  });

  test("Every page contains theme toggle button, early theme script, and styles", () => {
    allHtmlFiles.forEach((file) => {
      const rel = path.relative(rootDir, file);
      const html = fs.readFileSync(file, "utf8");
      expect(html).toContain("theme-toggle");
      expect(html).toContain("localStorage.getItem");
      expect(html).toMatch(/styles\.css/);
      expect(html).toMatch(/main\.js/);
    });
  });

  test.each(allHtmlFiles)("Page %s toggles theme dynamically on button click", (file) => {
    const rel = path.relative(rootDir, file);
    const html = fs.readFileSync(file, "utf8");

    const pageDom = new JSDOM(html, {
      runScripts: "dangerously",
      url: "http://localhost/" + rel.replace(/\\/g, "/"),
      beforeParse(win) {
        win.__disableInactivityInterval = true;
        win.tailwind = {};
        win.IntersectionObserver = class {
          constructor() {}
          observe() {}
          unobserve() {}
          disconnect() {}
        };
        win.localStorage.setItem("theme", "light");
      },
    });
    const win = pageDom.window;

    const scriptEl = win.document.createElement("script");
    scriptEl.textContent = mainJsCode;
    win.document.body.appendChild(scriptEl);

    expect(win.document.documentElement.classList.contains("dark")).toBe(false);

    const btn = win.document.querySelector("#theme-toggle, .theme-toggle");
    expect(btn).not.toBeNull();

    // Toggle to dark
    win.toggleTheme();
    expect(win.document.documentElement.classList.contains("dark")).toBe(true);
    expect(win.document.body.classList.contains("dark-mode")).toBe(true);
    expect(win.localStorage.getItem("theme")).toBe("dark");

    // Toggle back to light
    win.toggleTheme();
    expect(win.document.documentElement.classList.contains("dark")).toBe(false);
    expect(win.document.body.classList.contains("dark-mode")).toBe(false);
    expect(win.localStorage.getItem("theme")).toBe("light");

    if (win.__inactivityInterval) {
      clearInterval(win.__inactivityInterval);
    }
    win.close();
  });
});
