#!/usr/bin/env node
// add-cheatsheet.js — Adds a 3rd page (cheat sheet) to each character's HTML
const fs = require('fs');
const path = require('path');
const dir = __dirname;
const vaultDir = path.join(dir, '..', 'Jugadores', 'Personajes');

const charFiles = {
  'golgon': 'Golgon.md',
  'horu': 'Horu el Búho.md',
  'shinobu': 'Shinobu.md',
  'kajiro': 'Kajiro.md',
  'bardolo': 'Bardolo el Lameversos.md',
  'muisu': 'Muisu D Ao.md',
  'bokuto': 'Bokuto.md',
  'flora': 'Flora.md',
  'chancho': 'Chancho el Tontatta Peruano.md',
  'nereida': 'Nereïda.md',
  'kai': 'Kai.md',
  'zanki': 'Zanki.md',
};

function extractSections(md) {
  // Extract from ## Ataques up to ## Equipo (exclusive)
  const start = md.indexOf('## Ataques');
  const end = md.indexOf('## Equipo');
  if (start === -1 || end === -1) return '';
  return md.slice(start, end).trim();
}

function mdTableToHTML(tableStr) {
  const lines = tableStr.split('\n').filter(l => l.trim().startsWith('|'));
  if (lines.length < 3) return '';
  const headers = lines[0].split('|').filter(c => c.trim()).map(c => c.trim());
  const rows = lines.slice(2).map(line =>
    line.split('|').filter(c => c.trim() !== '' || c.includes(' ')).map(c => c.trim()).filter(c => c)
  );
  let html = '<table class="cs-table"><thead><tr>';
  headers.forEach(h => { html += `<th>${h.replace(/\*\*/g,'')}</th>`; });
  html += '</tr></thead><tbody>';
  rows.forEach(r => {
    html += '<tr>';
    r.forEach(c => { html += `<td>${c.replace(/\*\*/g,'<b>').replace(/\*\*/g,'</b>').replace(/\[\[([^\]]+)\]\]/g,'$1').replace(/<br>/g,' / ')}</td>`; });
    html += '</tr>';
  });
  html += '</tbody></table>';
  return html;
}

function mdToHTML(section) {
  const lines = section.split('\n');
  let html = '';
  let inTable = false;
  let tableLines = [];

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    // Skip NOTE callouts
    if (line.startsWith('> [!NOTE]') || (line.startsWith('> ') && !line.startsWith('> -') && !line.startsWith('> **'))) continue;

    // Page break marker
    if (line.trim() === '<!-- PAGE BREAK -->') {
      if (inTable) { html += mdTableToHTML(tableLines.join('\n')); tableLines = []; inTable = false; }
      html += '</div></div><div style="page-break-before: always; width: 210mm; height: 297mm; background: #f4e8c1; position: relative; overflow: hidden;"><div style="position: absolute; inset: 4mm; border: 2px solid #8b5a2b; border-radius: 2px; pointer-events: none; z-index: 3;"></div><div style="position: relative; z-index: 2; padding: 8mm 10mm 6mm; font-family: \'IM Fell English\', serif; font-size: 9pt; color: #1a1a1a;">';
      continue;
    }

    if (line.trim().startsWith('|')) {
      tableLines.push(line);
      inTable = true;
      continue;
    }
    if (inTable) {
      html += mdTableToHTML(tableLines.join('\n'));
      tableLines = [];
      inTable = false;
    }
    if (line.startsWith('## ')) {
      html += `<h2 class="cs-h2">${line.replace('## ','')}</h2>`;
    } else if (line.startsWith('### ')) {
      html += `<h3 class="cs-h3">${line.replace('### ','')}</h3>`;
    } else if (line.startsWith('- ')) {
      const content = line.slice(2).replace(/\*\*([^*]+)\*\*/g,'<b>$1</b>').replace(/\[\[([^\]]+)\]\]/g,'$1');
      html += `<div class="cs-bullet">• ${content}</div>`;
    } else if (line.trim() === '') {
      continue;
    }
  }
  if (inTable) html += mdTableToHTML(tableLines.join('\n'));
  return html;
}

function cheatSheetPage(nombre, contentHTML) {
  return `
<!-- CHEAT SHEET -->
<div style="page-break-before: always; width: 210mm; height: 297mm; background: #f4e8c1; position: relative; overflow: hidden;">
  <div style="position: absolute; inset: 4mm; border: 2px solid #8b5a2b; border-radius: 2px; pointer-events: none; z-index: 3;"></div>
  <div style="position: relative; z-index: 2; padding: 8mm 10mm 6mm; font-family: 'IM Fell English', serif; font-size: 9pt; color: #1a1a1a;">
    <div style="font-family: 'Pirata One', cursive; font-size: 20pt; color: #4a2c17; border-bottom: 3px double #8b5a2b; padding-bottom: 2mm; margin-bottom: 4mm;">${nombre} — Referencia Rápida</div>
${contentHTML}
  </div>
</div>
`;
}

const csStyles = `
<style>
.cs-h2 { font-family: 'Pirata One', cursive; font-size: 13pt; color: #4a2c17; border-bottom: 1.5px solid #8b5a2b; padding-bottom: 1mm; margin: 3mm 0 2mm; }
.cs-h3 { font-family: 'Pirata One', cursive; font-size: 11pt; color: #4a2c17; margin: 2mm 0 1mm; }
.cs-table { width: 100%; border-collapse: collapse; font-size: 8pt; margin-bottom: 3mm; table-layout: fixed; }
.cs-table th { font-size: 7pt; text-transform: uppercase; color: #8b5a2b; text-align: left; border-bottom: 1.5px solid #8b5a2b; padding: 1mm; }
.cs-table td { border-bottom: 1px dotted #8b5a2b; padding: 1mm; overflow: hidden; text-overflow: ellipsis; }
.cs-bullet { margin: 1mm 0; font-size: 8.5pt; }
</style>`;

Object.entries(charFiles).forEach(([key, mdFile]) => {
  const htmlPath = path.join(dir, `ficha-${key}.html`);
  const mdPath = path.join(vaultDir, mdFile);

  if (!fs.existsSync(htmlPath) || !fs.existsSync(mdPath)) {
    console.log(`Skipping ${key}: file not found`);
    return;
  }

  const md = fs.readFileSync(mdPath, 'utf8');
  const section = extractSections(md);
  if (!section) { console.log(`Skipping ${key}: no Ataques/Equipo sections`); return; }

  const contentHTML = mdToHTML(section);
  const nombre = md.match(/^nombre: (.+)$/m)?.[1] || key;

  let html = fs.readFileSync(htmlPath, 'utf8');

  // Add CS styles if not already present
  if (!html.includes('.cs-table')) {
    html = html.replace('</style>', csStyles + '\n</style>');
  }

  // Remove existing cheat sheet if regenerating
  html = html.replace(/\n<!-- CHEAT SHEET -->[\s\S]*?(?=\n<\/body>)/, '');

  // Insert before </body>
  const page = cheatSheetPage(nombre, contentHTML);
  html = html.replace('</body>', page + '\n</body>');

  fs.writeFileSync(htmlPath, html, 'utf8');
  console.log(`Added cheat sheet to ficha-${key}.html`);
});
