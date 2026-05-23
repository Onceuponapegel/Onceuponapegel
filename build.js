#!/usr/bin/env node
/**
 * build.js
 * Bundles src/ into a single self-contained HTML file in dist/.
 * Useful for deploying to GitHub Pages, sending as a single file, or using offline.
 */

const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const SRC = path.join(ROOT, 'src');
const DIST = path.join(ROOT, 'dist');

if (!fs.existsSync(DIST)) fs.mkdirSync(DIST, { recursive: true });

const css = fs.readFileSync(path.join(SRC, 'styles.css'), 'utf-8');
const config = fs.readFileSync(path.join(SRC, 'config.js'), 'utf-8');
const state = fs.readFileSync(path.join(SRC, 'state.js'), 'utf-8');
const budget = fs.readFileSync(path.join(SRC, 'budget.js'), 'utf-8');
const views = fs.readFileSync(path.join(SRC, 'views.js'), 'utf-8');
const app = fs.readFileSync(path.join(SRC, 'app.js'), 'utf-8');

const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">
<meta name="apple-mobile-web-app-title" content="Once Upon a Pegel">
<meta name="theme-color" content="#FAF7F2">
<link rel="apple-touch-icon" href="data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 180 180'><rect width='180' height='180' fill='%23FAF7F2'/><text x='90' y='115' font-family='Georgia' font-size='80' font-style='italic' text-anchor='middle' fill='%23C8755A'>%26</text></svg>">
<title>Austin & Elle · Wedding Portal</title>
<link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500&family=Inter:wght@300;400;500;600&display=swap" rel="stylesheet">
<script src="https://cdnjs.cloudflare.com/ajax/libs/Chart.js/4.4.1/chart.umd.min.js"></script>
<style>
${css}
</style>
</head>
<body>
<div id="app"></div>
<div id="modal-root"></div>
<div id="toast-root"></div>
<div id="chat-root"></div>
<script>
${config}
${state}
${budget}
${views}
${app}
</script>
</body>
</html>`;

const outPath = path.join(DIST, 'index.html');
fs.writeFileSync(outPath, html);

const size = (html.length / 1024).toFixed(1);
console.log(`✓ Built dist/index.html (${size} KB)`);
console.log(`  Open dist/index.html in any browser to run.`);
console.log(`  Or run: npm run preview`);
