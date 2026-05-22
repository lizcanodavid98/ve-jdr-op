---
tipo: enemigo
nombre: Planta Carnívora Gigante
categoría: Criaturas de Isla
nivel: 3
pv: 3d8
ataque: mordisco (1d6)
defensa: 11
moral: —
movimiento: 0
acciones:
  - nombre: "mordisco"
    tipo: ataque
    daño: "1d6"
    efectos:
      - estado: "enredado"
        salvacion: "FUE 12+"
        desc: "No se mueve, 1d4 dmg/turno, desventaja. FUE 12+ inicio turno"
  - nombre: "esporas somníferas"
    tipo: accion
    usos: 1
    efectos:
      - estado: "dormido"
        salvacion: "CON 12+"
        duracion: "1d4"
        desc: "Pierde turno, -4 DEF. Se despierta con daño"
---

# Planta Carnívora Gigante

**Niv** 3; **PV** 3d8; **Atq** mordisco (1d6, alcance 6m); **DEF** 11; **Ins** +3; **Moral** —; **Mov** 0

**Talentos**: inmune a moral (planta), mordisco con agarre (si impacta, aplica [[Enredado]] DC FUE 12+; atrae al objetivo 3m por asalto), esporas somníferas (1/combate, todos a 6m tiran Instintos CON 12+ o [[Dormido]] 1d4 asaltos).

> No se mueve. Embosca a quien pasa cerca. Común en islas de vegetación densa.
