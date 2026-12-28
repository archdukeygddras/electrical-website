import fs from 'fs';
import path from 'path';
import vm from 'vm';
import { JSDOM } from 'jsdom';

const ROOT_DIR = process.cwd();

function getAllFiles(dir, exts = ['.html', '.js', '.css']) {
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

const htmlFiles = getAllFiles(ROOT_DIR, ['.html']);

const categorized = {
  rootPages: [],
  equipmentPages: [],
  rentalPages: [],
  stitchPages: []
};

htmlFiles.forEach(file => {
  const relPath = path.relative(ROOT_DIR, file).replace(/\\/g, '/');
  const content = fs.readFileSync(file, 'utf8');
  const dir = path.dirname(file);
  const fileIssues = [];

  // Raw check for unclosed script pattern
  const rawScriptTags = content.match(/<script[\s\S]*?>/gi) || [];
  const rawCloseScriptTags = content.match(/<\/script>/gi) || [];
  if (rawScriptTags.length !== rawCloseScriptTags.length) {
    fileIssues.push({
      type: 'SCRIPT_TAG_COUNT_MISMATCH',
      openTags: rawScriptTags.length,
      closeTags: rawCloseScriptTags.length
    });
  }

  // Let's test DOM parsing and JS syntax of inline scripts
  try {
    const dom = new JSDOM(content, { runScripts: "outside-only" });
    const document = dom.window.document;

    // Check title tag
    const title = document.querySelector('title');
    if (!title || !title.textContent.trim()) {
      fileIssues.push({ type: 'MISSING_OR_EMPTY_TITLE' });
    }

    // Check meta viewport
    const viewport = document.querySelector('meta[name="viewport"]');
    if (!viewport) {
      fileIssues.push({ type: 'MISSING_VIEWPORT' });
    }

    // Check broken stylesheets
    const links = document.querySelectorAll('link[rel="stylesheet"]');
    links.forEach(link => {
      const href = link.getAttribute('href');
      if (href && !href.startsWith('http') && !href.startsWith('//')) {
        const cleanHref = href.split('?')[0].split('#')[0];
        const targetPath = cleanHref.startsWith('/')
          ? path.join(ROOT_DIR, cleanHref)
          : path.resolve(dir, cleanHref);
        if (!fs.existsSync(targetPath)) {
          fileIssues.push({ type: 'BROKEN_CSS_LINK', target: href });
        }
      }
    });

    // Check broken script src
    const scripts = document.querySelectorAll('script[src]');
    scripts.forEach(script => {
      const src = script.getAttribute('src');
      if (src && !src.startsWith('http') && !src.startsWith('//')) {
        const cleanSrc = src.split('?')[0].split('#')[0];
        const targetPath = cleanSrc.startsWith('/')
          ? path.join(ROOT_DIR, cleanSrc)
          : path.resolve(dir, cleanSrc);
        if (!fs.existsSync(targetPath)) {
          fileIssues.push({ type: 'BROKEN_SCRIPT_SRC', target: src });
        }
      }
    });

    // Check broken image src
    const imgs = document.querySelectorAll('img[src]');
    imgs.forEach(img => {
      const src = img.getAttribute('src');
      if (src && !src.startsWith('http') && !src.startsWith('//') && !src.startsWith('data:')) {
        const cleanSrc = src.split('?')[0].split('#')[0];
        const targetPath = cleanSrc.startsWith('/')
          ? path.join(ROOT_DIR, cleanSrc)
          : path.resolve(dir, cleanSrc);
        if (!fs.existsSync(targetPath)) {
          fileIssues.push({ type: 'BROKEN_IMAGE_SRC', target: src });
        }
      }
    });

    // Check broken anchor hrefs
    const anchors = document.querySelectorAll('a[href]');
    anchors.forEach(a => {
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
        if (cleanHref) {
          const targetPath = cleanHref.startsWith('/')
            ? path.join(ROOT_DIR, cleanHref)
            : path.resolve(dir, cleanHref);
          if (!fs.existsSync(targetPath)) {
            fileIssues.push({ type: 'BROKEN_ANCHOR_HREF', target: href });
          }
        }
      }
    });

    // Check inline scripts for syntax errors
    const inlineScripts = document.querySelectorAll('script:not([src])');
    inlineScripts.forEach((s, idx) => {
      const type = s.getAttribute('type');
      if (!type || type === 'text/javascript' || type === 'application/javascript') {
        const scriptCode = s.textContent;
        if (scriptCode && scriptCode.trim()) {
          try {
            new vm.Script(scriptCode);
          } catch (err) {
            fileIssues.push({ type: 'INLINE_SCRIPT_SYNTAX_ERROR', scriptIndex: idx, message: err.message });
          }
        }
      }
    });

  } catch (err) {
    fileIssues.push({ type: 'DOM_PARSE_ERROR', message: err.message });
  }

  if (fileIssues.length > 0) {
    const record = { file: relPath, issues: fileIssues };
    if (relPath.startsWith('equipment/')) {
      categorized.equipmentPages.push(record);
    } else if (relPath.startsWith('rentals/')) {
      categorized.rentalPages.push(record);
    } else if (relPath.startsWith('stitch/')) {
      categorized.stitchPages.push(record);
    } else {
      categorized.rootPages.push(record);
    }
  }
});

console.log('=== AUDIT SUMMARY ===');
console.log(`Root Pages with issues (${categorized.rootPages.length}):`);
console.log(JSON.stringify(categorized.rootPages, null, 2));

console.log(`\nEquipment Pages with issues (${categorized.equipmentPages.length}):`);
console.log(JSON.stringify(categorized.equipmentPages, null, 2));

console.log(`\nRentals Pages with issues (${categorized.rentalPages.length}):`);
console.log(JSON.stringify(categorized.rentalPages, null, 2));

console.log(`\nStitch Pages with issues (${categorized.stitchPages.length}):`);
console.log(`Found issues in ${categorized.stitchPages.length} stitch pages.`);
