import fs from 'fs';
import path from 'path';

function getAllHtmlFiles(dir) {
  let results = [];
  const list = fs.readdirSync(dir);
  list.forEach(file => {
    if (file === 'node_modules' || file === '.git' || file === 'stitch') return;
    const fullPath = path.join(dir, file);
    const stat = fs.statSync(fullPath);
    if (stat && stat.isDirectory()) {
      results = results.concat(getAllHtmlFiles(fullPath));
    } else if (file.endsWith('.html')) {
      results.push(fullPath);
    }
  });
  return results;
}

const htmlFiles = getAllHtmlFiles(process.cwd());

htmlFiles.forEach(filePath => {
  let content = fs.readFileSync(filePath, 'utf8');
  const rel = path.relative(process.cwd(), filePath);
  let changed = false;

  // Replace various menu toggle button markup with clean modern consistent button
  // For charging-streak.html:
  if (rel === 'charging-streak.html') {
    const streakBtnRegex = /<button[^>]*?(?:data-menu-toggle)[^>]*>[\s\S]*?<\/button>/;
    const cleanStreakBtn = `<button class="menu-toggle cursor-pointer" data-icon="menu" data-menu-toggle type="button" aria-controls="site-menu" aria-expanded="false" aria-label="Open Navigation Menu" onclick="toggleMobileMenu()"><span class="material-symbols-outlined">menu</span></button>`;
    if (streakBtnRegex.test(content)) {
      content = content.replace(streakBtnRegex, cleanStreakBtn);
      changed = true;
    }
  } else {
    // For all other pages
    const menuBtnRegex = /<button[^>]*?(?:class="[^"]*menu-toggle[^"]*"|onclick="toggleMobileMenu\(\)")[^>]*>[\s\S]*?<\/button>/;
    const cleanBtn = `<button class="menu-toggle cursor-pointer" onclick="toggleMobileMenu()" aria-label="Open Navigation Menu" type="button"><span class="material-symbols-outlined">menu</span></button>`;
    
    // Only replace inside header
    if (content.includes('<header')) {
      const headerMatch = content.match(/<header[\s\S]*?<\/header>/);
      if (headerMatch && menuBtnRegex.test(headerMatch[0])) {
        const newHeader = headerMatch[0].replace(menuBtnRegex, cleanBtn);
        content = content.replace(headerMatch[0], newHeader);
        changed = true;
      }
    }
  }

  if (changed) {
    fs.writeFileSync(filePath, content, 'utf8');
    console.log(`Standardized menu button in: ${rel}`);
  }
});
console.log('All HTML files updated.');