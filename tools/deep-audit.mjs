import fs from 'fs';
import path from 'path';
import { JSDOM } from 'jsdom';

const ROOT_DIR = process.cwd();

const pages = [
  'index.html',
  'services.html',
  'charging-station.html',
  'charging-streak.html',
  'checkout.html',
  'contact.html',
  'equipment-order.html',
  'login.html',
  'menu.html',
  'preorder.html',
  'register.html',
  'solar-cctv.html',
];

const equipmentPages = fs.readdirSync(path.join(ROOT_DIR, 'equipment'))
  .filter(f => f.endsWith('.html'))
  .map(f => `equipment/${f}`);

const rentalPages = fs.readdirSync(path.join(ROOT_DIR, 'rentals'))
  .filter(f => f.endsWith('.html'))
  .map(f => `rentals/${f}`);

const allPages = [...pages, ...equipmentPages, ...rentalPages];

const report = [];

allPages.forEach(relPath => {
  const filePath = path.join(ROOT_DIR, relPath);
  if (!fs.existsSync(filePath)) {
    report.push({ file: relPath, issue: 'FILE_DOES_NOT_EXIST' });
    return;
  }
  const content = fs.readFileSync(filePath, 'utf8');
  const dom = new JSDOM(content);
  const doc = dom.window.document;

  // 1. Script checks
  const scripts = Array.from(doc.querySelectorAll('script'));
  const hasMainJs = scripts.some(s => s.src && s.src.includes('main.js'));
  const hasMenuJs = scripts.some(s => s.src && s.src.includes('ilerioluwa-menu.js'));

  // 2. CSS checks
  const css = Array.from(doc.querySelectorAll('link[rel="stylesheet"]'));
  const hasStylesCss = css.some(l => l.href && l.href.includes('styles.css'));

  // 3. Navigation drawer & overlay checks
  const drawer = doc.getElementById('nav-drawer-mobile');
  const overlay = doc.getElementById('nav-overlay-mobile');
  const menuButtons = Array.from(doc.querySelectorAll('button[onclick*="toggleMobileMenu"], .menu-toggle, [data-menu-toggle]'));

  // 4. Cart / wishlist elements
  const cartToggle = doc.getElementById('cart-toggle');
  const wishlistToggle = doc.getElementById('wishlist-toggle');
  const cartCount = doc.getElementById('cart-count');
  const wishlistCount = doc.getElementById('wishlist-count');

  // 5. Toast element
  const toast = doc.getElementById('toast');

  // 6. Check all anchor links
  const links = Array.from(doc.querySelectorAll('a[href]'));
  const brokenLinks = [];
  links.forEach(a => {
    const href = a.getAttribute('href');
    if (
      href &&
      !href.startsWith('http') &&
      !href.startsWith('//') &&
      !href.startsWith('mailto:') &&
      !href.startsWith('tel:') &&
      !href.startsWith('#') &&
      !href.startsWith('javascript:')
    ) {
      const cleanHref = href.split('?')[0].split('#')[0];
      const target = cleanHref.startsWith('/')
        ? path.join(ROOT_DIR, cleanHref)
        : path.resolve(path.dirname(filePath), cleanHref);
      if (!fs.existsSync(target)) {
        brokenLinks.push(href);
      }
    }
  });

  // 7. Check all images
  const imgs = Array.from(doc.querySelectorAll('img[src]'));
  const brokenImgs = [];
  imgs.forEach(img => {
    const src = img.getAttribute('src');
    if (src && !src.startsWith('http') && !src.startsWith('//') && !src.startsWith('data:')) {
      const cleanSrc = src.split('?')[0].split('#')[0];
      const target = cleanSrc.startsWith('/')
        ? path.join(ROOT_DIR, cleanSrc)
        : path.resolve(path.dirname(filePath), cleanSrc);
      if (!fs.existsSync(target)) {
        brokenImgs.push(src);
      }
    }
  });

  // 8. Check all buttons with onclick
  const onclickButtons = Array.from(doc.querySelectorAll('[onclick]'));
  const suspiciousOnclicks = [];
  onclickButtons.forEach(btn => {
    const code = btn.getAttribute('onclick');
    // Check if it calls undefined function or has obvious typo
    if (code.includes('addToCart') || code.includes('addToWishlist')) {
      // check if quotes or product name valid
    }
  });

  report.push({
    file: relPath,
    title: doc.title,
    hasMainJs,
    hasMenuJs,
    hasStylesCss,
    hasMobileDrawer: Boolean(drawer),
    hasMobileOverlay: Boolean(overlay),
    menuButtonCount: menuButtons.length,
    hasCartBadge: Boolean(cartCount),
    hasWishlistBadge: Boolean(wishlistCount),
    hasToast: Boolean(toast),
    brokenLinks,
    brokenImgs
  });
});

console.log(JSON.stringify(report, null, 2));
