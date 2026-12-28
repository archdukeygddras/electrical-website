import fs from 'fs';
import path from 'path';

// 1. Update assets/css/styles.css
let css = fs.readFileSync('assets/css/styles.css', 'utf8');

// Update early navbar button rules
const oldEarlyBtnRule = `.theme-toggle,
.cart-btn,
.wishlist-btn,
.icon-btn {
  background: var(--surface);
  border: 1px solid var(--border);
  color: var(--text-main);
  width: 40px;
  height: 40px;
  border-radius: 10px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  transition: all var(--transition);
}`;

const newEarlyBtnRule = `.theme-toggle,
.cart-btn,
.wishlist-btn,
.icon-btn,
.menu-toggle,
button[data-menu-toggle] {
  background: var(--surface-container);
  border: 1px solid var(--outline-variant);
  color: var(--on-surface-variant);
  width: 38px;
  height: 38px;
  min-width: 38px;
  min-height: 38px;
  border-radius: 10px;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  position: relative;
  transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
  box-sizing: border-box;
  padding: 0;
}`;

css = css.replace(oldEarlyBtnRule, newEarlyBtnRule);

// Clean up middle menu-toggle rules (around line 415 and line 615)
css = css.replace(/\.menu-toggle::before\s*\{[\s\S]*?\}/g, '.menu-toggle::before { display: none !important; }');

// Replace lines 3299-3465 (Shared header controls & Theme/Menu toggle controls)
const headerControlsRegex = /\/\*\s*Shared header controls\s*\*\/[\s\S]*?(?=\/\*\s*Mobile Navigation Drawer Animations\s*\*\/)/;

const modernHeaderControls = `/* ─── MODERN NAVBAR ACTION BUTTONS & MENU CONTROLS ─── */
.header-actions {
  display: flex;
  align-items: center;
  gap: 8px;
}

.theme-toggle,
.menu-toggle,
.icon-btn,
.cart-btn,
.wishlist-btn,
button[data-icon="dark_mode"],
button[data-icon="light_mode"],
button[data-menu-toggle] {
  position: relative !important;
  display: inline-flex !important;
  align-items: center !important;
  justify-content: center !important;
  flex: 0 0 38px !important;
  width: 38px !important;
  height: 38px !important;
  min-width: 38px !important;
  min-height: 38px !important;
  max-width: 38px !important;
  max-height: 38px !important;
  padding: 0 !important;
  border: 1px solid var(--outline-variant) !important;
  border-radius: 10px !important;
  background: var(--surface-container) !important;
  color: var(--on-surface-variant) !important;
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.04) !important;
  cursor: pointer !important;
  line-height: 1 !important;
  text-decoration: none !important;
  box-sizing: border-box !important;
  user-select: none !important;
  -webkit-user-select: none !important;
  transition:
    transform 0.18s cubic-bezier(0.4, 0, 0.2, 1),
    border-color 0.18s cubic-bezier(0.4, 0, 0.2, 1),
    background 0.18s cubic-bezier(0.4, 0, 0.2, 1),
    color 0.18s cubic-bezier(0.4, 0, 0.2, 1),
    box-shadow 0.18s cubic-bezier(0.4, 0, 0.2, 1) !important;
}

.menu-toggle,
button[data-menu-toggle] {
  color: var(--secondary, #d97706) !important;
}

html.dark body .theme-toggle,
html.dark body .menu-toggle,
html.dark body .icon-btn,
html.dark body .cart-btn,
html.dark body .wishlist-btn,
html.dark body button[data-icon="dark_mode"],
html.dark body button[data-icon="light_mode"],
html.dark body button[data-menu-toggle],
body.dark-mode .theme-toggle,
body.dark-mode .menu-toggle,
body.dark-mode .icon-btn,
body.dark-mode .cart-btn,
body.dark-mode .wishlist-btn,
body.dark-mode button[data-icon="dark_mode"],
body.dark-mode button[data-icon="light_mode"],
body.dark-mode button[data-menu-toggle] {
  background: rgba(255, 255, 255, 0.05) !important;
  border-color: rgba(234, 194, 78, 0.22) !important;
  color: var(--on-surface) !important;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.25) !important;
}

html.dark body .menu-toggle,
html.dark body button[data-menu-toggle],
body.dark-mode .menu-toggle,
body.dark-mode button[data-menu-toggle] {
  color: var(--secondary, #eac24e) !important;
}

.theme-toggle:hover,
.menu-toggle:hover,
.icon-btn:hover,
.cart-btn:hover,
.wishlist-btn:hover,
button[data-icon="dark_mode"]:hover,
button[data-icon="light_mode"]:hover,
button[data-menu-toggle]:hover,
.theme-toggle:focus-visible,
.menu-toggle:focus-visible,
.icon-btn:focus-visible {
  transform: translateY(-1px) !important;
  border-color: var(--secondary) !important;
  color: var(--secondary) !important;
  background: rgba(234, 194, 78, 0.12) !important;
  box-shadow: 0 4px 12px rgba(234, 194, 78, 0.18) !important;
}

.theme-toggle:active,
.menu-toggle:active,
.icon-btn:active,
button[data-menu-toggle]:active {
  transform: scale(0.95) !important;
}

.theme-toggle .material-symbols-outlined,
.menu-toggle .material-symbols-outlined,
.icon-btn .material-symbols-outlined,
button[data-menu-toggle] .material-symbols-outlined,
button[data-icon="dark_mode"],
button[data-icon="light_mode"] {
  font-family: "Material Symbols Outlined" !important;
  font-size: 20px !important;
  font-weight: normal !important;
  font-style: normal !important;
  line-height: 1 !important;
  display: inline-flex !important;
  align-items: center !important;
  justify-content: center !important;
  letter-spacing: 0 !important;
  text-transform: none !important;
  -webkit-font-smoothing: antialiased !important;
}

.icon-btn svg,
.cart-btn svg,
.wishlist-btn svg {
  width: 18px !important;
  height: 18px !important;
}

.theme-toggle .sun {
  display: none !important;
}
.theme-toggle .moon {
  display: inline-flex !important;
  color: var(--secondary, #d97706);
}

html.dark .theme-toggle .sun,
body.dark-mode .theme-toggle .sun,
html.dark [data-theme-toggle] .sun,
body.dark-mode [data-theme-toggle] .sun {
  display: inline-flex !important;
  color: var(--secondary, #eac24e);
}

html.dark .theme-toggle .moon,
body.dark-mode .theme-toggle .moon,
html.dark [data-theme-toggle] .moon,
body.dark-mode [data-theme-toggle] .moon {
  display: none !important;
}

`;

if (headerControlsRegex.test(css)) {
  css = css.replace(headerControlsRegex, modernHeaderControls);
} else {
  console.log('Regex did not match header controls block');
}

fs.writeFileSync('assets/css/styles.css', css, 'utf8');
console.log('Updated styles.css with modern navbar & menu button styles');