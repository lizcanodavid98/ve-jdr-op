---
tipo: índice
nombre: Personajes
---

# 🏴‍☠️ Personajes

```dataview
TABLE jugador AS "Jugador", raza AS "Raza", clase AS "Clase", nivel AS "Nivel"
FROM "Partida/Personajes"
WHERE tipo = "personaje"
SORT nombre ASC
```
