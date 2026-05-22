---
tipo: enemigo
nombre: Capitán Pirata (East Blue)
categoría: Piratas
nivel: 4
pv: 4d8
ataque: arma (1d8+1)
defensa: 14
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

# Capitán Pirata (East Blue)

**Niv** 4; **PV** 4d8; **Atq** arma (1d8+1); **DEF** 14; **Ins** +4; **Moral** 8; **Mov** 12

**Talentos**: alentar (acción libre: aliados a 10m ganan +2 Moral), intimidar (1/combate, un enemigo a 10m tira Instintos SAB 12+ o [[Asustado]]), maniobra de combate (como Luchador).

> Capitán de una banda menor. Bounty 5-20 millones. Tiene 2d6 piratas comunes y 1d4 veteranos.
