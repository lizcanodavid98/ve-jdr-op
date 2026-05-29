#!/usr/bin/env node
const fs = require('fs');
const path = require('path');
const dir = __dirname;

// Read Golgon as the reference template structure
const template = fs.readFileSync(path.join(dir, 'ficha-golgon.html'), 'utf8');

function mod(s) { return s <= 6 ? '-1' : s <= 14 ? '0' : s <= 17 ? '+1' : '+2'; }

function equipRows(items, total) {
  let rows = items.map(([name, bulk, notes]) =>
    `          <tr><td><span>${name}</span></td><td><span>${bulk}</span></td><td><span>${notes||''}</span></td></tr>`
  );
  while (rows.length < total) rows.push('          <tr><td><span></span></td><td><span></span></td><td><span></span></td></tr>');
  return rows.join('\n');
}

function generate(c) {
  let html = template;
  // Title
  html = html.replace('Ficha de Personaje - Golgon', `Ficha de Personaje - ${c.nombre}`);
  // Bounty value
  html = html.replace(/<div class="bounty-value">.*?<\/div>/s, `<div class="bounty-value">${c.bounty}</div>`);
  // Identity fields
  const idRegex = /<!-- IDENTITY -->[\s\S]*?<!-- MAIN/;
  const idBlock = `<!-- IDENTITY -->
  <div class="identity">
    <div class="field"><span class="field-label">Nombre</span><div class="field-value">${c.nombre}</div></div>
    <div class="field"><span class="field-label">Raza</span><div class="field-value">${c.raza}</div></div>
    <div class="field"><span class="field-label">Clase / Subclase</span><div class="field-value">${c.clase}</div></div>
    <div class="field"><span class="field-label">Nivel</span><div class="field-value">${c.nivel}</div></div>
  </div>

  <!-- MAIN`;
  html = html.replace(idRegex, idBlock);
  // Attributes
  const attrs = [['FUE',c.fue],['INT',c.int],['DES',c.des],['SAB',c.sab],['CON',c.con],['CAR',c.car]];
  attrs.forEach(([name, val]) => {
    html = html.replace(
      new RegExp(`<span class="attr-name">${name}</span>\\s*<div class="attr-score">.*?</div>\\s*<div class="attr-mod">.*?</div>`),
      `<span class="attr-name">${name}</span>\n          <div class="attr-score">${val}</div>\n          <div class="attr-mod">${mod(val)}</div>`
    );
  });
  // Combat stats
  const stats = [['PV',c.pv],['DEF',c.def],['Atq',c.atq],['Ins',c.ins],['Pod',c.pod],['Mov',c.mov]];
  stats.forEach(([label, val]) => {
    html = html.replace(
      new RegExp(`<div class="stat-label">${label}</div>\\s*<div class="stat-value">.*?</div>`),
      `<div class="stat-label">${label}</div>\n          <div class="stat-value">${val}</div>`
    );
  });
  // Skills
  const skills = [['Alerta',c.sk[0]],['Comunicación',c.sk[1]],['Manipulación',c.sk[2]],['Erudición',c.sk[3]],['Subterfugio',c.sk[4]],['Supervivencia',c.sk[5]]];
  skills.forEach(([name, val]) => {
    html = html.replace(
      new RegExp(`<span class="skill-name">${name}</span>\\s*<div class="skill-score">.*?</div>`),
      `<span class="skill-name">${name}</span>\n        <div class="skill-score">${val}</div>`
    );
  });
  // Talents (8 slots)
  const talentSlots = c.talentos.concat(Array(8).fill('')).slice(0,8)
    .map(t => `      <div class="talent-slot">${t}</div>`).join('\n');
  html = html.replace(/<div class="talents-grid">[\s\S]*?<\/div>\s*<\/div>\s*\n\s*<!-- EQUIPMENT/,
    `<div class="talents-grid">\n${talentSlots}\n    </div>\n  </div>\n\n  <!-- EQUIPMENT`);
  // Equipment
  html = html.replace(/<tbody>[\s\S]*?<\/tbody>/, `<tbody>\n${equipRows(c.equipo, 15)}\n        </tbody>`);
  // Berries + Bultos
  html = html.replace(/<div class="berries-value">.*?<\/div>/, `<div class="berries-value">${c.berries}</div>`);
  html = html.replace(/Bultos: .* \/ FUE: .*/, `Bultos: ${c.bultos} / FUE: ${c.fue}`);
  // Trasfondo, Objetivos, Notas
  const areas = html.match(/<div class="notes-area"[^>]*>.*?<\/div>/gs);
  if (areas && areas.length >= 3) {
    html = html.replace(areas[0], areas[0].replace(/>.*<\/div>$/, `>${c.trasfondo}</div>`));
    // re-match after first replace
    const areas2 = html.match(/<div class="notes-area"[^>]*>.*?<\/div>/gs);
    html = html.replace(areas2[1], areas2[1].replace(/>([^<]*)<\/div>$/, `>${c.objetivos}</div>`));
    const areas3 = html.match(/<div class="notes-area"[^>]*>.*?<\/div>/gs);
    html = html.replace(areas3[2], areas3[2].replace(/>([^<]*)<\/div>$/, `>${c.notas}</div>`));
  }
  // Wanted poster
  html = html.replace(/wanted-poster-golgon\.png/, `wanted-poster-${c.file}.png`);
  return html;
}

const chars = JSON.parse(fs.readFileSync(path.join(dir, 'characters.json'), 'utf8'));
chars.forEach(c => {
  let out = generate(c);
  // Remove wanted poster page if no poster
  if (c.poster === null) {
    out = out.replace(/\n<!-- WANTED POSTER -->[\s\S]*?<\/div>\s*\n/, '\n');
  }
  fs.writeFileSync(path.join(dir, `ficha-${c.file}.html`), out, 'utf8');
  console.log(`Generated ficha-${c.file}.html`);
});
