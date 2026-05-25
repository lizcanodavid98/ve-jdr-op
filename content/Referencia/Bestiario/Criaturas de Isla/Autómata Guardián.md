---
tipo: enemigo
nombre: Autómata Guardián
categoría: Criaturas de Isla
nivel: 4
pv: 4d8
ataque: puño de piedra (1d10)
defensa: 15
moral: —
movimiento: 9
acciones:
  - nombre: "puño de piedra"
    tipo: ataque
    daño: "1d10"
inmunidades:
  - "envenenado"
  - "dormido"
  - "confuso"
  - "asustado"
  - "aterrorizado"
  - "deprimido"
  - "hipnotizado"
  - "enloquecido"
talentos:
  - nombre: "Inmune a moral"
    desc: "Constructo, no huye"
  - nombre: "Inmune a cortante/perforante"
    desc: "No recibe daño de armas cortantes o perforantes"
  - nombre: "Resistencia al daño"
    desc: "-1 a todo daño recibido (mín 1)"
    dmgMod: -1
    target: "incoming"
  - nombre: "Vulnerable a contundente"
    desc: "Recibe +2 daño de mazas/martillos"
    dmgMod: 2
    target: "incoming"
    condicion: "daño contundente"
---

# Autómata Guardián

**Niv** 4; **PV** 4d8; **DEF** 15; **Ins** +4; **Moral** —; **Mov** 9

| Ataque | Daño | Efecto |
|--------|:----:|--------|
| Puño de piedra | 1d10 | — |

| Talento | Efecto |
|---------|--------|
| Inmune a moral | Constructo, no huye |
| Inmune a cortante/perforante | No recibe daño de armas cortantes o perforantes |
| Resistencia al daño | -1 a todo daño recibido (mín 1) |
| Vulnerable a contundente | Recibe +2 daño de mazas/martillos |

> Guardián de ruinas o templos antiguos. Se activa al entrar en su zona.
