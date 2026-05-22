---
tipo: enemigo
nombre: Serpiente Marina Menor
categoría: Bestias y Criaturas
nivel: 2
pv: 2d8
ataque: mordisco (1d6+veneno)
defensa: 11
moral: 6
movimiento: 12
acciones:
  - nombre: "mordisco"
    tipo: ataque
    daño: "1d6"
    efectos:
      - estado: "envenenado"
        salvacion: "CON 11+"
        desc: "1d4 daño/turno, CON 11+ fin de turno para purgar"
talentos: []
---

# Serpiente Marina Menor

**Niv** 2; **PV** 2d8; **Atq** mordisco (1d6 + veneno); **DEF** 11; **Ins** +2; **Moral** 6; **Mov** 12 (nado)

| Ataque | Daño | Efecto |
|--------|:----:|--------|
| Mordisco | 1d6 | [[Envenenado]] (Ins CON 11+) |

> Habita aguas costeras. Puede aparecer durante la pesca o al nadar.
