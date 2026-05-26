#!/usr/bin/env node
// generate-fichas.js — Generates filled character sheets + wanted posters HTML
const fs = require('fs');
const path = require('path');

function mod(score) {
  if (score <= 6) return '-1';
  if (score <= 14) return '0';
  if (score <= 17) return '+1';
  return '+2';
}

const characters = [
  {
    nombre: 'Golgon', raza: 'Tontatta', clase: 'Usuario de Fruta (Zoan Mítica)', nivel: 3,
    fue: 15, des: 9, con: 15, int: 18, sab: 8, car: 7,
    pv: 15, def: 10, mov: 15, atq: '+0', ins: '+2', pod: 6,
    skills: { alerta: 2, comunicacion: 0, manipulacion: 3, erudicion: 0, subterfugio: 1, supervivencia: 2 },
    talentos: ['Tamaño Diminuto', 'Fuerza Insólita', 'Fruta Zoan Mítica (Ryu Ryu — Fafnir)', 'Cocina'],
    ataques: [
      { nombre: 'Chupitazo Ardiente', bonus: '+0', daño: '1d4' },
      { nombre: 'Garras (híbrida)', bonus: '+2', daño: '1d6+3' },
      { nombre: 'Daga', bonus: '+1', daño: '1d4+1' },
    ],
    bounty: '฿15.000.000', trasfondo: 'Leyenda pirata de una era olvidada, mantenido vivo por su fruta.',
    poster: 'wanted-poster-golgon.png'
  },
  {
    nombre: 'Horu el Búho', raza: 'Mink', clase: 'Especialista 2 / Luchador 1', nivel: 3,
    fue: 11, des: 18, con: 9, int: 9, sab: 18, car: 7,
    pv: 20, def: 12, mov: 12, atq: '+0', ins: '+2', pod: null,
    skills: { alerta: 3, comunicacion: 1, manipulacion: 0, erudicion: 0, subterfugio: 1, supervivencia: 4 },
    talentos: ['Electro', 'Forma Sulong', 'Cartografía', 'Sentidos Agudos', 'Estilo de Piernas'],
    ataques: [
      { nombre: 'Patada (picado)', bonus: '+2', daño: '1d8+2' },
      { nombre: 'Picotazo', bonus: '+2', daño: '1d4+2' },
    ],
    bounty: '฿12.000.000', trasfondo: 'Cartógrafo del Ejército Revolucionario. Mapeaba posiciones marines desde el aire.',
    poster: 'wanted-poster-horu.png'
  },
  {
    nombre: 'Shinobu', raza: 'Humano', clase: 'Luchador 1 / Especialista 2', nivel: 3,
    fue: 7, des: 18, con: 15, int: 8, sab: 15, car: 9,
    pv: 26, def: 12, mov: 12, atq: '+0', ins: '+3', pod: null,
    skills: { alerta: 2, comunicacion: 0, manipulacion: 1, erudicion: 1, subterfugio: 3, supervivencia: 1 },
    talentos: ['Emboscar', 'Adaptable', 'Lucha con Espada', 'Toxicología'],
    ataques: [
      { nombre: 'Espada Aguijón', bonus: '+3', daño: '1d6+3' },
      { nombre: 'Daga', bonus: '+2', daño: '1d4+2' },
      { nombre: 'Daga (lanzada)', bonus: '+2', daño: '1d4+2' },
    ],
    bounty: '฿15.000.000', trasfondo: 'Asesina a sueldo que se cansó de matar por encargo.',
    poster: 'wanted-poster-shinobu.png'
  },
  {
    nombre: 'Kajiro', raza: 'Mink', clase: 'Luchador (Espadachín)', nivel: 3,
    fue: 18, des: 15, con: 15, int: 7, sab: 9, car: 8,
    pv: 22, def: 11, mov: 12, atq: '+1', ins: '+3', pod: null,
    skills: { alerta: 3, comunicacion: 1, manipulacion: 0, erudicion: 0, subterfugio: 2, supervivencia: 2 },
    talentos: ['Electro', 'Forma Sulong', 'Lucha a Dos Manos', 'Sentidos Agudos'],
    ataques: [
      { nombre: 'Nodachi', bonus: '+4', daño: '1d10+3' },
      { nombre: 'Daga', bonus: '+3', daño: '1d4+2' },
      { nombre: 'Daga (lanzada)', bonus: '+2', daño: '1d4+1' },
    ],
    bounty: '฿18.000.000', trasfondo: 'Ronin mink que busca al espadachín que mató a su maestro.',
    poster: 'wanted-poster-kajiro.png'
  },
  {
    nombre: 'Bardolo el Lameversos', raza: 'Cyborg', clase: 'Especialista (Músico)', nivel: 3,
    fue: 7, des: 15, con: 15, int: 8, sab: 9, car: 18,
    pv: 18, def: 12, mov: 12, atq: '+1', ins: '+2', pod: null,
    skills: { alerta: 0, comunicacion: 3, manipulacion: 3, erudicion: 1, subterfugio: 1, supervivencia: 0 },
    talentos: ['Cuerpo Modificado (cañón sónico)', 'Dependencia de Combustible', 'Música (3 insp.)', 'Voluntad de Hierro'],
    ataques: [
      { nombre: 'Cañón Sónico', bonus: '+2', daño: '1d6+1' },
      { nombre: 'Daga', bonus: '+1', daño: '1d4' },
      { nombre: 'Daga (lanzada)', bonus: '+2', daño: '1d4+1' },
    ],
    bounty: '฿10.000.000', trasfondo: 'Músico callejero convertido en cyborg tras un accidente.',
    poster: 'wanted-poster-bardolo.png'
  },
  {
    nombre: 'Muisu D Ao', raza: 'Humano', clase: 'Luchador 1 / UdF 2', nivel: 3,
    fue: 11, des: 18, con: 10, int: 18, sab: 9, car: 6,
    pv: 20, def: 12, mov: 12, atq: '+0', ins: '+3', pod: 4,
    skills: { alerta: 2, comunicacion: 0, manipulacion: 1, erudicion: 0, subterfugio: 3, supervivencia: 2 },
    talentos: ['Acróbata', 'Adaptable', 'Artes Marciales', 'Emboscar', 'Fruta Paramecia (Soku Soku)'],
    ataques: [
      { nombre: 'Puñetazo', bonus: '+3', daño: '1d6+2' },
      { nombre: 'Golpe Acelerado', bonus: '+3', daño: '2d6+2' },
      { nombre: 'Daga', bonus: '+2', daño: '1d4+2' },
    ],
    bounty: '฿20.000.000', trasfondo: 'Luchador callejero con la voluntad de la D.',
    poster: 'wanted-poster-muisu.png'
  },
  {
    nombre: 'Bokuto', raza: 'Humano', clase: 'Usuario de Fruta (Paramecia)', nivel: 3,
    fue: 7, des: 18, con: 11, int: 18, sab: 8, car: 10,
    pv: 15, def: 12, mov: 15, atq: '+0', ins: '+3', pod: 6,
    skills: { alerta: 1, comunicacion: 2, manipulacion: 3, erudicion: 1, subterfugio: 0, supervivencia: 1 },
    talentos: ['Acróbata', 'Adaptable', 'Fruta Paramecia (Bōru Bōru)', 'Velocidad Extrema'],
    ataques: [
      { nombre: 'Killer Serve', bonus: '+2', daño: '1d8' },
      { nombre: 'Remate', bonus: '+2', daño: '1d8' },
      { nombre: 'Daga', bonus: '+0', daño: '1d4' },
    ],
    bounty: '฿12.000.000', trasfondo: 'Jugador de voleibol obsesionado con ser el mejor rematador del mundo.',
    poster: 'wanted-poster-bokuto.png'
  },
  {
    nombre: 'Flora', raza: 'Humano', clase: 'Usuario de Fruta (Paramecia)', nivel: 3,
    fue: 6, des: 15, con: 9, int: 18, sab: 9, car: 15,
    pv: 15, def: 11, mov: 12, atq: '+0', ins: '+3', pod: 6,
    skills: { alerta: 2, comunicacion: 3, manipulacion: 0, erudicion: 2, subterfugio: 0, supervivencia: 1 },
    talentos: ['Voz de la Naturaleza', 'Adaptable', 'Fruta Paramecia (Shoku Shoku)', 'Medicina'],
    ataques: [
      { nombre: 'Latigazo de Liana', bonus: '+0', daño: '1d6+1' },
      { nombre: 'Bastón', bonus: '+0', daño: '1d6' },
    ],
    bounty: '฿8.000.000', trasfondo: 'Herborista y médica que comió una fruta por accidente.',
    poster: 'wanted-poster-flora.png'
  },
  {
    nombre: 'Chancho', raza: 'Tontatta', clase: 'Luchador (Demoledor)', nivel: 3,
    fue: 18, des: 15, con: 15, int: 6, sab: 8, car: 10,
    pv: 26, def: 11, mov: 15, atq: '+1', ins: '+3', pod: null,
    skills: { alerta: 2, comunicacion: 1, manipulacion: 0, erudicion: 0, subterfugio: 3, supervivencia: 2 },
    talentos: ['Tamaño Diminuto', 'Fuerza Insólita', 'Lucha a Dos Manos', 'Ataques Múltiples', 'Flauta Terrorífica'],
    ataques: [
      { nombre: 'Hacha de Batalla (2m)', bonus: '+4', daño: '1d8+3' },
      { nombre: 'Daga', bonus: '+3', daño: '1d4+2' },
      { nombre: 'Daga (lanzada)', bonus: '+2', daño: '1d4+1' },
    ],
    bounty: '฿16.000.000', trasfondo: 'Guerrero tontatta peruano que busca gloria en combate.',
    poster: 'wanted-poster-chancho.png'
  },
  {
    nombre: 'Nereïda', raza: 'Tritón', clase: 'Especialista (Música)', nivel: 3,
    fue: 6, des: 15, con: 10, int: 8, sab: 15, car: 18,
    pv: 18, def: 11, mov: 12, atq: '+1', ins: '+2', pod: null,
    skills: { alerta: 1, comunicacion: 4, manipulacion: 3, erudicion: 0, subterfugio: 0, supervivencia: 1 },
    talentos: ['Anfibio', 'Voz del Mar', 'Navegación', 'Música (3 insp.)', 'Doble Personalidad'],
    ataques: [
      { nombre: 'Pistola de chispa', bonus: '+2', daño: '1d6+1' },
      { nombre: 'Daga', bonus: '+0', daño: '1d4-1' },
      { nombre: 'Daga (lanzada)', bonus: '+2', daño: '1d4+1' },
    ],
    bounty: '฿9.000.000', trasfondo: 'Piloto tritón con doble personalidad: dulce cantante y fría asesina.',
    poster: 'wanted-poster-nereida.png'
  },
];

function sheetHTML(c) {
  const talentSlots = c.talentos.map(t => `      <div class="talent-slot">${t}</div>`).join('\n');
  const attackRows = c.ataques.map(a => `        <tr><td>${a.nombre}</td><td>${a.bonus}</td><td>${a.daño}</td></tr>`).join('\n');
  const podStat = c.pod !== null
    ? `<div class="stat-box"><div class="stat-label">Pod</div><div class="stat-value">${c.pod}</div></div>`
    : `<div class="stat-box"><div class="stat-label">Pod</div><div class="stat-value">—</div></div>`;

  return `
<div class="page">
<div class="sheet">
  <div class="header">
    <div class="header-left">
      <div class="title">Ficha de Personaje</div>
      <div class="subtitle">One Piece - El juego de rol</div>
    </div>
    <div class="bounty-box">
      <div class="bounty-label">Bounty</div>
      <div class="bounty-value">${c.bounty}</div>
    </div>
  </div>

  <div class="identity">
    <div class="field"><span class="field-label">Nombre</span><div class="field-value">${c.nombre}</div></div>
    <div class="field"><span class="field-label">Raza</span><div class="field-value">${c.raza}</div></div>
    <div class="field"><span class="field-label">Clase / Subclase</span><div class="field-value">${c.clase}</div></div>
    <div class="field"><span class="field-label">Nivel</span><div class="field-value">${c.nivel}</div></div>
  </div>

  <div class="main">
    <div class="section">
      <div class="section-title">Atributos</div>
      <div class="attributes">
        <div class="attr-box"><span class="attr-name">FUE</span><div class="attr-score">${c.fue}</div><div class="attr-mod">${mod(c.fue)}</div></div>
        <div class="attr-box"><span class="attr-name">INT</span><div class="attr-score">${c.int}</div><div class="attr-mod">${mod(c.int)}</div></div>
        <div class="attr-box"><span class="attr-name">DES</span><div class="attr-score">${c.des}</div><div class="attr-mod">${mod(c.des)}</div></div>
        <div class="attr-box"><span class="attr-name">SAB</span><div class="attr-score">${c.sab}</div><div class="attr-mod">${mod(c.sab)}</div></div>
        <div class="attr-box"><span class="attr-name">CON</span><div class="attr-score">${c.con}</div><div class="attr-mod">${mod(c.con)}</div></div>
        <div class="attr-box"><span class="attr-name">CAR</span><div class="attr-score">${c.car}</div><div class="attr-mod">${mod(c.car)}</div></div>
      </div>
    </div>
    <div class="section">
      <div class="section-title">Combate</div>
      <div class="combat-stats">
        <div class="stat-box"><div class="stat-label">PV</div><div class="stat-value">${c.pv}</div></div>
        <div class="stat-box"><div class="stat-label">DEF</div><div class="stat-value">${c.def}</div></div>
        <div class="stat-box"><div class="stat-label">Atq</div><div class="stat-value">${c.atq}</div></div>
        <div class="stat-box"><div class="stat-label">Ins</div><div class="stat-value">${c.ins}</div></div>
        ${podStat}
        <div class="stat-box"><div class="stat-label">Mov</div><div class="stat-value">${c.mov}</div></div>
      </div>
    </div>
  </div>

  <div class="section">
    <div class="section-title">Habilidades</div>
    <div class="skills">
      <div class="skill-row"><span class="skill-name">Alerta</span><div class="skill-score">${c.skills.alerta}</div></div>
      <div class="skill-row"><span class="skill-name">Comunicación</span><div class="skill-score">${c.skills.comunicacion}</div></div>
      <div class="skill-row"><span class="skill-name">Manipulación</span><div class="skill-score">${c.skills.manipulacion}</div></div>
      <div class="skill-row"><span class="skill-name">Erudición</span><div class="skill-score">${c.skills.erudicion}</div></div>
      <div class="skill-row"><span class="skill-name">Subterfugio</span><div class="skill-score">${c.skills.subterfugio}</div></div>
      <div class="skill-row"><span class="skill-name">Supervivencia</span><div class="skill-score">${c.skills.supervivencia}</div></div>
    </div>
  </div>

  <div class="section">
    <div class="section-title">Talentos</div>
    <div class="talents-grid">
${talentSlots}
    </div>
  </div>

  <div class="section">
    <div class="section-title">Ataques</div>
    <table class="attacks-table">
      <thead><tr><th>Nombre</th><th>Bonus</th><th>Daño</th></tr></thead>
      <tbody>
${attackRows}
      </tbody>
    </table>
  </div>

  <div class="section">
    <div class="section-title">Trasfondo</div>
    <div class="notes-area">${c.trasfondo}</div>
  </div>
</div>
</div>

<div class="wanted-page">
  <img src="../Pictures/${c.poster}" alt="Wanted Poster - ${c.nombre}">
</div>
`;
}

// Read the template HTML
const templatePath = path.join(__dirname, 'fichas-completas.html');
let html = fs.readFileSync(templatePath, 'utf8');

// Generate all character pages
const pages = characters.map(c => sheetHTML(c)).join('\n');

// Insert before </body>
html = html.replace('</body>', pages + '\n</body>');

fs.writeFileSync(templatePath, html, 'utf8');
console.log(`Generated ${characters.length} character sheets + wanted posters`);
