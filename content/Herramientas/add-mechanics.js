#!/usr/bin/env node
// add-mechanics.js — Adds a final mechanics reference page to each character HTML
const fs = require('fs');
const path = require('path');
const dir = __dirname;

const mechanicsPage = `
<!-- MECHANICS REFERENCE -->
<div style="page-break-before: always; width: 210mm; height: 297mm; background: #f4e8c1; position: relative; overflow: hidden;">
  <div style="position: absolute; inset: 4mm; border: 2px solid #8b5a2b; border-radius: 2px; pointer-events: none; z-index: 3;"></div>
  <div style="position: relative; z-index: 2; padding: 8mm 10mm 6mm; font-family: 'IM Fell English', serif; font-size: 9pt; color: #1a1a1a;">
    <div style="font-family: 'Pirata One', cursive; font-size: 20pt; color: #4a2c17; border-bottom: 3px double #8b5a2b; padding-bottom: 2mm; margin-bottom: 4mm;">Referencia de Mecánicas</div>

    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 4mm;">

      <div>
        <div style="font-family: 'Pirata One', cursive; font-size: 12pt; color: #4a2c17; border-bottom: 1.5px solid #8b5a2b; margin-bottom: 2mm;">Atributos y Modificadores</div>
        <div style="font-size: 8.5pt; margin-bottom: 3mm;">
          Cada atributo tiene un <b>modificador</b>:<br>
          • 6 o menos = <b>-1</b><br>
          • 7–14 = <b>0</b><br>
          • 15–17 = <b>+1</b><br>
          • 18 = <b>+2</b><br><br>
          <b>Prueba de atributo:</b> 1d20 + mod. del atributo ≥ dificultad.
        </div>

        <div style="font-family: 'Pirata One', cursive; font-size: 12pt; color: #4a2c17; border-bottom: 1.5px solid #8b5a2b; margin-bottom: 2mm;">Pruebas de Habilidad</div>
        <div style="font-size: 8.5pt; margin-bottom: 3mm;">
          <b>1d20 + puntuación de habilidad</b> ≥ dificultad.<br>
          Con ventaja: tira 2d20, quédate el mejor.<br>
          Con desventaja: tira 2d20, quédate el peor.
        </div>

        <div style="font-family: 'Pirata One', cursive; font-size: 12pt; color: #4a2c17; border-bottom: 1.5px solid #8b5a2b; margin-bottom: 2mm;">Tiradas de Ataque</div>
        <div style="font-size: 8.5pt; margin-bottom: 3mm;">
          <b>1d20 + Bonus de ataque</b> ≥ DEF del enemigo → impacto.<br>
          Si impactas, tira los dados de daño del arma.<br>
          Ventaja/desventaja: 2d20 (mejor/peor).
        </div>

        <div style="font-family: 'Pirata One', cursive; font-size: 12pt; color: #4a2c17; border-bottom: 1.5px solid #8b5a2b; margin-bottom: 2mm;">Instintos (Salvaciones)</div>
        <div style="font-size: 8.5pt; margin-bottom: 3mm;">
          Cuando un enemigo usa un poder contra ti:<br>
          <b>1d20 + Ins + mod. atributo relevante</b> ≥ dificultad.<br><br>
          • CON → veneno, enfermedad<br>
          • DES → esquivar, reflejos<br>
          • SAB → efectos mentales, ilusiones
        </div>
      </div>

      <div>
        <div style="font-family: 'Pirata One', cursive; font-size: 12pt; color: #4a2c17; border-bottom: 1.5px solid #8b5a2b; margin-bottom: 2mm;">Curación</div>
        <div style="font-size: 8.5pt; margin-bottom: 3mm;">
          • <b>Vendas</b> (fuera de combate): recuperas 1d4 PV. Máx 1 vez entre combates.<br>
          • <b>Descanso corto</b> (~1 hora): recuperas 1 DA de PV (sin mod. CON). Máx 1 entre descansos largos.<br>
          • <b>Descanso largo</b> (noche entera): recuperas <b>todos</b> los PV y todo el Pod.
        </div>

        <div style="font-family: 'Pirata One', cursive; font-size: 12pt; color: #4a2c17; border-bottom: 1.5px solid #8b5a2b; margin-bottom: 2mm;">Carga</div>
        <div style="font-size: 8.5pt; margin-bottom: 3mm;">
          Puedes cargar tantos <b>bultos</b> como tu FUE.<br>
          Si te pasas → <b>sobrecargado</b> (desventaja en ataques y pruebas de movimiento).
        </div>

        <div style="font-family: 'Pirata One', cursive; font-size: 12pt; color: #4a2c17; border-bottom: 1.5px solid #8b5a2b; margin-bottom: 2mm;">Trasfondo</div>
        <div style="font-size: 8.5pt; margin-bottom: 3mm;">
          Si una acción está relacionada con tu trasfondo: <b>+2</b> a la tirada.<br>
          Si es muy relevante, el DJ puede darte <b>ventaja</b>.
        </div>

        <div style="font-family: 'Pirata One', cursive; font-size: 12pt; color: #4a2c17; border-bottom: 1.5px solid #8b5a2b; margin-bottom: 2mm;">Glosario</div>
        <div style="font-size: 8pt;">
          <b>Sub</b> — Subcasilla (2m). Unidad de movimiento<br>
          <b>Casilla</b> — Casilla grande (4m) = 2×2 sub<br>
          <b>mod.</b> — Modificador (bonus de atributo)<br>
          <b>DC</b> — Dificultad a igualar o superar<br>
          <b>XdY</b> — Tirar X dados de Y caras<br>
          <b>Ins</b> — Instintos (salvación)<br>
          <b>Ventaja</b> — 2d20, quédate el mejor<br>
          <b>Desventaja</b> — 2d20, quédate el peor<br>
          <b>Acción libre</b> — No gasta tu turno<br>
          <b>Asalto</b> — Un turno de combate (~10s)<br>
          <b>CaC</b> — Cuerpo a cuerpo<br>
          <b>Pod</b> — Puntos de Poder<br>
          <b>PV</b> — Puntos de Vida<br>
          <b>DEF</b> — Defensa<br>
          <b>DA</b> — Dado de Avance (PV al subir nivel)
        </div>
      </div>

    </div>
  </div>
</div>
`;

const files = fs.readdirSync(dir).filter(f => f.startsWith('ficha-') && f.endsWith('.html'));
files.forEach(f => {
  const filepath = path.join(dir, f);
  let html = fs.readFileSync(filepath, 'utf8');
  // Remove existing mechanics page if regenerating
  html = html.replace(/\n<!-- MECHANICS REFERENCE -->[\s\S]*?(?=\n<\/body>)/, '');
  html = html.replace('</body>', mechanicsPage + '\n</body>');
  fs.writeFileSync(filepath, html, 'utf8');
  console.log(`Added mechanics page to ${f}`);
});
