---
tipo: enemigo
nombre: Ciempiés Venenoso Gigante
categoría: Criaturas de Isla
nivel: 2
pv: 2d8
ataque: mordisco (1d6+veneno)
defensa: 12
moral: 7
movimiento: 12
acciones:
  - nombre: "mordisco"
    tipo: ataque
    daño: "1d6"
    efectos:
      - estado: "envenenado"
        salvacion: "CON 11+"
        desc: "1d4 daño/turno, CON 11+ fin de turno para purgar"
      - estado: "inmovilizado"
        salvacion: "CON 11+"
        duracion: "1d4"
        desc: "Paralizado. DES 11+ inicio turno para liberarse (máx 1d4 asaltos)"
talentos:
  - nombre: "Veneno paralizante"
    desc: "Si impacta: Ins CON 11+ o Envenenado + Inmovilizado 1d4 asaltos"
  - nombre: "Trepar paredes"
    desc: "Se mueve por superficies verticales"
---

# Ciempiés Venenoso Gigante

**Niv** 2; **PV** 2d8; **Atq** mordisco (1d6 + veneno); **DEF** 12; **Ins** +2; **Moral** 7; **Mov** 12

| Ataque | Daño | Efecto |
|--------|:----:|--------|
| Mordisco | 1d6 | [[Envenenado]] + [[Inmovilizado]] (Ins CON 11+) |

| Talento | Efecto |
|---------|--------|
| Veneno paralizante | Si impacta: Ins CON 11+ o [[Envenenado]] + [[Inmovilizado]] 1d4 asaltos |
| Trepar paredes | Se mueve por superficies verticales |

> Habita cuevas y ruinas. Aparece en parejas o solitario.
