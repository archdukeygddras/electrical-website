const fs = require('fs');
const path = require('path');
const vm = require('vm');
const { JSDOM } = require('jsdom');

describe('Full Audit & Fixes Verification Suite', () => {
  const rootDir = path.join(__dirname, '..');

  test('login.html and register.html inline scripts parse and execute without syntax errors', () => {
    ['login.html', 'register.html'].forEach(page => {
      const html = fs.readFileSync(path.join(rootDir, page), 'utf8');
      const dom = new JSDOM(html);
      const scripts = dom.window.document.querySelectorAll('script');
      
      scripts.forEach(script => {
        if (!script.src && script.textContent.trim()) {
          const code = script.textContent;
          expect(() => {
            const context = vm.createContext({
              document: dom.window.document,
              window: dom.window,
              tailwind: { config: {} },
              URLSearchParams,
              localStorage: { getItem: () => null, setItem: () => {} },
              alert: () => {},
              setTimeout: () => 1,
              clearTimeout: () => {},
              setInterval: () => 1,
              clearInterval: () => {},
              console: { log: () => {}, debug: () => {}, error: () => {} }
            });
            vm.runInContext(code, context);
          }).not.toThrow();
        }
      });
    });
  });

  test('showToast dynamically creates #toast DOM container if missing', () => {
    const mainJs = fs.readFileSync(path.join(rootDir, 'assets/js/main.js'), 'utf8');
    const dom = new JSDOM('<!DOCTYPE html><html><body></body></html>');

    const context = vm.createContext({
      document: dom.window.document,
      window: dom.window,
      tailwind: { config: {} },
      URLSearchParams,
      localStorage: { getItem: () => null, setItem: () => {} },
      setTimeout: () => 1,
      clearTimeout: () => {},
      setInterval: () => 1,
      clearInterval: () => {},
      addEventListener: () => {},
      console: { log: () => {}, debug: () => {}, error: () => {} }
    });

    vm.runInContext(mainJs, context);
    expect(dom.window.document.getElementById('toast')).toBeNull();

    context.showToast('Test notification message');
    const toast = dom.window.document.getElementById('toast');
    expect(toast).not.toBeNull();
    expect(toast.classList.contains('show')).toBe(true);
    expect(toast.textContent).toContain('Test notification message');
  });

  test('all rental products have accurate inventory entries in main.js and checkout.html', () => {
    const mainJs = fs.readFileSync(path.join(rootDir, 'assets/js/main.js'), 'utf8');
    const checkoutHtml = fs.readFileSync(path.join(rootDir, 'checkout.html'), 'utf8');

    const expectedRentalItems = [
      "Blue Character Mascot - Daily Rental",
      "Blue Rabbit Mascot - Daily Rental",
      "COB Lights - Daily Rental",
      "Grey Cat (Tom) Mascot - Daily Rental",
      "Grey Rabbit Mascot - Daily Rental",
      "Long-eared Rabbit Mascot - Daily Rental",
      "Parcan Lights - Daily Rental",
      "Pink Bear Mascot - Daily Rental",
      "Purple Character Mascot - Daily Rental",
      "Teddy Bear Mascot - Daily Rental",
      "Wall Washers - Daily Rental"
    ];

    expectedRentalItems.forEach(item => {
      expect(mainJs).toContain(`"${item}"`);
      expect(checkoutHtml).toContain(`"${item}"`);
    });
  });

  test('all equipment pages contain an opening <main> tag and article', () => {
    const equipmentDir = path.join(rootDir, 'equipment');
    const files = fs.readdirSync(equipmentDir).filter(f => f.endsWith('.html'));

    files.forEach(file => {
      const html = fs.readFileSync(path.join(equipmentDir, file), 'utf8');
      expect(html).toContain('<main');
      expect(html).toContain('</main>');
      expect(html).toContain('<article class="equipment-detail">');
    });
  });

  test('services.html, charging-station.html, and contact.html contain mobile drawer and styles.css', () => {
    ['services.html', 'charging-station.html', 'contact.html'].forEach(page => {
      const html = fs.readFileSync(path.join(rootDir, page), 'utf8');
      expect(html).toContain('id="nav-drawer-mobile"');
      expect(html).toContain('id="nav-overlay-mobile"');
      expect(html).toContain('assets/js/main.js');
      expect(html).toContain('assets/css/styles.css');
    });
  });

  test('checkout.html and preorder.html link styles.css for light/dark theme support', () => {
    ['checkout.html', 'preorder.html'].forEach(page => {
      const html = fs.readFileSync(path.join(rootDir, page), 'utf8');
      expect(html).toContain('assets/css/styles.css');
    });
  });

  test('checkout.html always initializes strictly at Step 1', () => {
    const checkoutHtml = fs.readFileSync(path.join(rootDir, 'checkout.html'), 'utf8');
    expect(checkoutHtml).toContain('const initialStep = 1;');
    expect(checkoutHtml).not.toContain('initialStep = 2;');
  });

  test('top desktop navigation displays Home + Current Page across major pages', () => {
    const pages = [
      { file: 'menu.html', current: 'Materials' },
      { file: 'equipment-order.html', current: 'Equipment' },
      { file: 'solar-cctv.html', current: 'Solar & CCTV' },
      { file: 'services.html', current: 'Rentals' },
      { file: 'preorder.html', current: 'Electronics' },
      { file: 'charging-station.html', current: 'Charging Station' },
      { file: 'charging-streak.html', current: 'Charging Streak' },
      { file: 'contact.html', current: 'Contact' },
      { file: 'checkout.html', current: 'Checkout' },
      { file: 'login.html', current: 'Login' },
      { file: 'register.html', current: 'Sign Up' }
    ];

    pages.forEach(({ file, current }) => {
      const html = fs.readFileSync(path.join(rootDir, file), 'utf8');
      const dom = new JSDOM(html);
      const header = dom.window.document.querySelector('header');
      expect(header).not.toBeNull();
      const navLinks = Array.from(header.querySelectorAll('nav a')).map(a => a.textContent.trim());
      expect(navLinks[0]).toBe('Home');
      expect(navLinks[1]).toContain(current);
      expect(navLinks.length).toBe(2);
    });
  });
});
