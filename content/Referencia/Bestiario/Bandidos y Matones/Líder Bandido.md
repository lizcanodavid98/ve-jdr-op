---
tipo: enemigo
nombre: Líder Bandido
categoría: Bandidos y Matones
nivel: 3
pv: 3d8
ataque: espada pesada (1d8+1)
defensa: 13
moral: 8
movimiento: 12
acciones:
  - nombre: "intimidar"
    tipo: accion
    usos: 1
    efectos:
      - estado: "asustado"
        salvacion: "SAB 12+"
        desc: "-1 Atq, debe huir. SAB 11+ fin de turno"
  - nombre: "alentar"
    tipo: accion
    efectos:
      - estado: "alentado"
        objetivo: "aliados"
        desc: "Aliados a 10m: +2 Moral mientras siga en pie"
---

# Líder Bandido

**Niv** 3; **PV** 3d8; **Atq** espada pesada (1d8+1); **DEF** 13; **Ins** +3; **Moral** 8; **Mov** 12

| Acción | Usos | Efecto |
|--------|:----:|--------|
| Intimidar | 1/combate | Un enemigo a 10m: Ins SAB 12+ o [[Asustado]] |
| Alentar | Libre | Aliados a 10m: +2 Moral mientras siga en pie |

| Talento | Efecto |
|---------|--------|
| Emboscada | +2 Atq en el primer asalto si sorprende |

> Jefe de una banda de 10-20 bandidos. Bounty 2-8 millones.
