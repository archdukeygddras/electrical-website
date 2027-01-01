const fs = require("fs");
const path = require("path");
const { JSDOM } = require("jsdom");

const rootDir = path.resolve(__dirname, "..");

function readFile(relPath) {
  return fs.readFileSync(path.join(rootDir, relPath), "utf8");
}

describe("Supabase Auth integration", () => {
  test("supabase-config.js exposes only public URL and publishable key", () => {
    const cfg = readFile("assets/js/supabase-config.js");
    expect(cfg).toContain("https://zqyncdidxoclyqqxijni.supabase.co");
    expect(cfg).toContain("sb_publishable_");
    expect(cfg).not.toMatch(/service_role/i);
    expect(cfg).not.toMatch(/sb_secret_/i);
    expect(cfg).not.toMatch(/re_[A-Za-z0-9_]{10,}/i);
  });

  test("supabase-auth.js exposes required auth and RLS profile helpers", () => {
    const code = readFile("assets/js/supabase-auth.js");
    expect(code).toContain("signUp");
    expect(code).toContain("signInWithPassword");
    expect(code).toContain("resetPasswordForEmail");
    expect(code).toContain("updateUser");
    expect(code).toContain("signOut");
    expect(code).toContain('.from("profiles")');
    expect(code).toContain("requireAuth");
    expect(code).not.toMatch(/service_role/i);
  });

  test("all auth pages exist and load Supabase SDK + helpers", () => {
    const pages = [
      "login.html",
      "register.html",
      "forgot-password.html",
      "reset-password.html",
      "account.html",
    ];
    for (const page of pages) {
      const html = readFile(page);
      expect(html).toContain("@supabase/supabase-js@2");
      expect(html).toContain("assets/js/supabase-config.js");
      expect(html).toContain("assets/js/supabase-auth.js");
      expect(html).not.toMatch(/service_role/i);
      expect(html).not.toMatch(/registeredUsers/);
    }
  });

  test("account.html guards access with requireAuth and provides logout + profile form", () => {
    const html = readFile("account.html");
    const dom = new JSDOM(html);
    const doc = dom.window.document;

    expect(doc.getElementById("account-loading")).not.toBeNull();
    expect(doc.getElementById("account-content")).not.toBeNull();
    expect(doc.getElementById("profileForm")).not.toBeNull();
    expect(doc.getElementById("accountLogoutBtn")).not.toBeNull();
    expect(html).toContain('requireAuth("login.html")');
  });

  test("login.html links to forgot-password.html and handles confirmed/reset query params", () => {
    const html = readFile("login.html");
    expect(html).toContain('href="forgot-password.html"');
    expect(html).toContain('loginParams.get("confirmed")');
    expect(html).toContain('loginParams.get("reset")');
  });

  test("Google OAuth is configured in supabase-auth.js and wired on login.html and register.html", () => {
    const authJs = readFile("assets/js/supabase-auth.js");
    expect(authJs).toContain("signInWithOAuth");
    expect(authJs).toContain('provider: "google"');
    expect(authJs).toContain("getOAuthErrorFromUrl");
    expect(authJs).not.toMatch(/client_secret/i);

    const loginHtml = readFile("login.html");
    const registerHtml = readFile("register.html");
    expect(loginHtml).toContain("Continue with Google");
    expect(loginHtml).toContain("handleGoogleSignIn()");
    expect(loginHtml).toContain("getOAuthErrorFromUrl");
    expect(registerHtml).toContain("Continue with Google");
    expect(registerHtml).toContain("handleGoogleSignIn()");
  });
});
