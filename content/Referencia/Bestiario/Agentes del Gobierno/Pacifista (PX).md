---
tipo: enemigo
nombre: Pacifista (PX)
categoría: Agentes del Gobierno
nivel: 6
pv: 6d8
ataque: puño (1d10) o láser (2d8)
defensa: 16
moral: —
movimiento: 9
acciones:
  - nombre: "puño"
    tipo: ataque
    daño: "1d10"
  - nombre: "láser"
    tipo: ataque
    daño: "2d8"
inmunidades:
  - "asustado"
  - "confuso"
  - "hipnotizado"
  - "enloquecido"
  - "aterrorizado"
  - "deprimido"
  - "dormido"
talentos:
  - nombre: "2 ataques por asalto"
    desc: "Puño + láser"
    numAtaques: 2
  - nombre: "Inmune a moral"
    desc: "Autómata, no huye"
  - nombre: "Blindaje pesado"
    desc: "-2 al daño recibido de espadas/cuchillas"
    dmgMod: -2
    target: "incoming"
    condicion: "daño cortante"
---

# Pacifista (PX)

**Niv** 6; **PV** 6d8; **DEF** 16; **Ins** +6; **Moral** —; **Mov** 9

| Ataque | Daño | Efecto |
|--------|:----:|--------|
| Puño | 1d10 | — |
| Láser | 2d8 | Alcance 30m |

| Talento | Efecto |
|---------|--------|
| 2 ataques por asalto | Puño + láser |
| Inmune a moral | Autómata, no huye |
| Blindaje pesado | -2 al daño recibido de espadas/cuchillas |

> Arma de destrucción masiva del Gobierno. Inmune al miedo, imparable sin estrategia. Aparece solo.
