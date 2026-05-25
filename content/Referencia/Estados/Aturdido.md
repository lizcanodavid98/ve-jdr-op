---
tipo: estado
nombre: Aturdido
label: "😵 Aturdido (pierde turno)"
atkMod: 0
dmgMod: 0
defMod: 0
skip: true
duracion: salvacion
momento: inicio
atrib: CON
dificultad: 11
maxAsaltos: 3
---

# 😵 Aturdido

El objetivo está desorientado por un golpe, explosión o efecto sensorial.

- **Pierde su turno** si falla la salvación
- Al inicio de su turno: tira **1d20 + Ins + mod. CON ≥ 11**. Éxito = actúa normal. Fallo = pierde el turno
- Se disipa automáticamente tras **3 asaltos** aunque falle todas las salvaciones
