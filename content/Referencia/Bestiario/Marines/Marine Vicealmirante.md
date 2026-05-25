---
tipo: enemigo
nombre: Marine Vicealmirante
categoría: Marines
nivel: 8
pv: 8d8
ataque: puño/arma (2d8)
defensa: 15
moral: 12
movimiento: 12
acciones:
  - nombre: "puño/arma"
    tipo: ataque
    daño: "2d8"
  - nombre: "alentar"
    tipo: accion
    efectos:
      - estado: "alentado"
        objetivo: "aliados"
        desc: "Aliados a 10m: +2 Moral mientras siga en pie"
talentos:
  - nombre: "2 ataques por asalto"
    desc: "Dos ataques de puño/arma"
    numAtaques: 2
  - nombre: "Haki de Armamento"
    desc: "+2 daño, +1 DEF. Ignora intangibilidad Logia"
    dmgMod: 2
    defMod: 1
    condicion: "activo"
  - nombre: "Haki de Observación"
    desc: "No puede ser sorprendido"
  - nombre: "Esquiva Haki"
    desc: "1/combate: esquiva un ataque automáticamente"
  - nombre: "Maniobra de combate"
    desc: "Como Luchador (empujar, derribar, desarmar)"
  - nombre: "Soru"
    desc: "Moverse 20m como acción libre 1/asalto"
inmunidades:
  - "sobresaltado por chancho"
  - "hipnotizado"
  - "enloquecido"
  - "aterrorizado"
---

# Marine Vicealmirante

**Niv** 8; **PV** 8d8; **DEF** 15; **Ins** +8; **Moral** 12; **Mov** 12

| Ataque | Daño | Efecto |
|--------|:----:|--------|
| Puño/arma | 2d8 | — |

| Acción | Usos | Efecto |
|--------|:----:|--------|
| Alentar | Libre | Aliados a 10m: +2 Moral mientras siga en pie |

| Talento | Efecto |
|---------|--------|
| 2 ataques por asalto | Dos ataques de puño/arma |
| Haki de Armamento | +2 daño, +1 DEF. Ignora intangibilidad Logia |
| Haki de Observación | No puede ser sorprendido |
| Esquiva Haki | 1/combate: esquiva un ataque automáticamente |
| Maniobra de combate | Como Luchador (empujar, derribar, desarmar) |
| Soru | Moverse 20m como acción libre 1/asalto |

> Amenaza seria. Un grupo de nivel 3-5 necesitará estrategia para vencerle. Aparece solo o con escolta de capitanes.
