---
tipo: enemigo
nombre: Cazarrecompensas
categoría: Bandidos y Matones
nivel: 4
pv: 4d8
ataque: arma variada (1d8+1)
defensa: 14
moral: 7
movimiento: 12
acciones:
  - nombre: "arma variada"
    tipo: ataque
    daño: "1d8+1"
  - nombre: "red/boleadoras"
    tipo: ataque
    efectos:
      - estado: "atrapado"
        salvacion: "DES 12+"
        desc: "No se mueve. DES 12+ inicio turno para liberarse"
talentos:
  - nombre: "Rastrear"
    desc: "Ventaja Supervivencia para seguir un objetivo"
---

# Cazarrecompensas

**Niv** 4; **PV** 4d8; **DEF** 14; **Ins** +4; **Moral** 7; **Mov** 12

| Ataque | Daño | Efecto |
|--------|:----:|--------|
| Arma variada | 1d8+1 | — |
| Red/boleadoras | — | [[Atrapado]] (DES 12+) |

| Talento | Efecto |
|---------|--------|
| Rastrear | Ventaja Supervivencia para seguir un objetivo |

> Trabaja solo. Persigue piratas con bounty. Puede ser aliado o enemigo según la situación.
