---
tipo: enemigo
nombre: Cieno Tóxico
categoría: Criaturas de Isla
nivel: 3
pv: 3d8
ataque: golpe (2d6)
defensa: 11
moral: —
movimiento: 6
acciones:
  - nombre: "golpe"
    tipo: ataque
    daño: "2d6"
talentos:
  - nombre: "Inmune a moral"
    desc: "No huye"
  - nombre: "Inmune a cortante/perforante"
    desc: "No recibe daño de armas cortantes o perforantes"
  - nombre: "Secreciones tóxicas"
    desc: "Quien le ataque CaC recibe 1d4 daño"
    dmgMod: "1d4"
    target: "attacker"
  - nombre: "Vulnerable al fuego"
    desc: "Recibe daño doble de fuego"
    dmgMult: 2
    target: "incoming"
    condicion: "daño de fuego"
---

# Cieno Tóxico

**Niv** 3; **PV** 3d8; **DEF** 11; **Ins** +3; **Moral** —; **Mov** 6

| Ataque | Daño | Efecto |
|--------|:----:|--------|
| Golpe | 2d6 | — |

| Talento | Efecto |
|---------|--------|
| Inmune a moral | No huye |
| Inmune a cortante/perforante | No recibe daño de armas cortantes o perforantes |
| Secreciones tóxicas | Quien le ataque CaC recibe 1d4 daño |
| Vulnerable al fuego | Recibe daño doble de fuego |

> Habita zonas contaminadas o laboratorios abandonados.
