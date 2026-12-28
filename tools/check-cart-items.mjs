import fs from 'fs';
import path from 'path';

const ROOT_DIR = process.cwd();

function getAllFiles(dir, exts = ['.html']) {
  let results = [];
  const list = fs.readdirSync(dir);
  list.forEach(file => {
    if (file === 'node_modules' || file === '.git') return;
    const fullPath = path.join(dir, file);
    const stat = fs.statSync(fullPath);
    if (stat && stat.isDirectory()) {
      results = results.concat(getAllFiles(fullPath, exts));
    } else {
      if (exts.includes(path.extname(file))) {
        results.push(fullPath);
      }
    }
  });
  return results;
}

const htmlFiles = getAllFiles(ROOT_DIR);
const mainJs = fs.readFileSync(path.join(ROOT_DIR, 'assets/js/main.js'), 'utf8');
const checkoutHtml = fs.readFileSync(path.join(ROOT_DIR, 'checkout.html'), 'utf8');

const cartCalls = new Map();

htmlFiles.forEach(file => {
  const content = fs.readFileSync(file, 'utf8');
  const relPath = path.relative(ROOT_DIR, file).replace(/\\/g, '/');
  
  // Match addToCart('...') or addToCart("...")
  const matches = content.matchAll(/addToCart\s*\(\s*['"]([^'"]+)['"]\s*\)/g);
  for (const match of matches) {
    const item = match[1];
    if (!cartCalls.has(item)) {
      cartCalls.set(item, []);
    }
    cartCalls.get(item).push(relPath);
  }
});

console.log('--- ALL PRODUCTS ADDED TO CART ACROSS PAGES ---');
for (const [item, files] of cartCalls.entries()) {
  const inMain = mainJs.includes(`"${item}"`) || mainJs.includes(`'${item}'`);
  const inCheckout = checkoutHtml.includes(`"${item}"`) || checkoutHtml.includes(`'${item}'`);
  console.log(`[${inMain && inCheckout ? 'OK' : 'MISSING'}] "${item}" (Used in: ${files.join(', ')})`);
}
