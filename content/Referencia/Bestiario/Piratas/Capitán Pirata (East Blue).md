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
  - nombre: "arma"
    tipo: ataque
    daño: "1d8+1"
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
talentos:
  - nombre: "Maniobra de combate"
    desc: "Como Luchador (empujar, derribar, desarmar)"
---

# Capitán Pirata (East Blue)

**Niv** 4; **PV** 4d8; **DEF** 14; **Ins** +4; **Moral** 8; **Mov** 12

| Ataque | Daño | Efecto |
|--------|:----:|--------|
| Arma | 1d8+1 | — |

| Acción | Usos | Efecto |
|--------|:----:|--------|
| Intimidar | 1/combate | Un enemigo a 10m: Ins SAB 12+ o [[Asustado]] |
| Alentar | Libre | Aliados a 10m: +2 Moral mientras siga en pie |

| Talento | Efecto |
|---------|--------|
| Maniobra de combate | Como Luchador (empujar, derribar, desarmar) |

> Capitán de una banda menor. Bounty 5-20 millones. Tiene 2d6 piratas comunes y 1d4 veteranos.
