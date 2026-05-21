---
tipo: regla
nombre: Combate Naval
categoría: Mecánicas
---

# ⚓ Combate Naval

---

## Estadísticas de barco

| Stat | Qué representa |
|------|---------------|
| **Casco (PV)** | Puntos de vida del barco. A 0 se hunde |
| **Mov** | Velocidad (afectada por viento/corrientes) |
| **Cañones** | Número de cañones por banda |
| **Proa** | Cañones frontales (solo para persecuciones) |
| **DEF** | Lo difícil que es impactar (maniobrabilidad + tamaño) |

### Barcos de ejemplo

| Barco | Casco | Mov | Cañones | Proa | DEF |
|-------|:-----:|:---:|:-------:|:----:|:---:|
| Bote / dinghy | 10 | 6 | 0 | 0 | 13 |
| Carabela (Going Merry) | 30 | 10 | 2 | 0 | 11 |
| Bergantín (Thousand Sunny) | 50 | 12 | 4 | 0 | 10 |
| Galeón (barco marine) | 80 | 8 | 8 | 2 | 9 |
| Buque de guerra | 120 | 6 | 12 | 4 | 8 |

---

## Roles de tripulación

Cada PJ elige qué hace cada asalto:

| Rol | Acción |
|-----|--------|
| **Capitán** | Coordinar: tira Comunicación 11+ → +1 a todas las tiradas de la tripulación este asalto |
| **Piloto** | Maniobrar (+2 DEF del barco) **o** esquivar una salva (reducir daño ½). Con talento [[Navegación]]: puede hacer ambas + suma Manipulación al Mov |
| **Artillero** | Coordinar y disparar la salva (tirada de ataque) |
| **Cañonero** | Operar un cañón (tira 1d6 de daño si la salva impacta) |
| **Carpintero** | Reparar casco: 1d6 PV por asalto. Requiere talento [[Carpintero Naval]] |
| **Vigía** | Dar ventaja al artillero este asalto. Con talento [[Cartografía]]: además +Supervivencia a persecución |
| **Preparar abordaje** | Lanzar garfios — si el barco enemigo está adyacente, el abordaje comienza |

---

## Posiciones relativas

Dos barcos pueden estar en 4 posiciones uno respecto al otro:

| Posición | Descripción | Qué puede disparar |
|----------|-------------|-------------------|
| **Delante** (perseguido) | Huyendo del otro barco | Nada (cañones apuntan a los lados) |
| **Detrás** (perseguidor) | Persiguiendo al otro barco | Cañones de proa |
| **Al lado** (media distancia) | En paralelo, combate de banda | Cañones de banda |
| **Adyacente** (pegados) | Barcos enganchados | Nada (abordaje) |

### Transiciones

| De → A | Cómo | Coste |
|--------|------|-------|
| Delante → Al lado | Frenar y virar | Recibe 1 salva de proa. Piloto tira 11+ |
| Delante → Adyacente | Frenar y enganchar | Recibe 1 salva de proa. Piloto tira 11+ |
| Detrás → Al lado | Maniobrar en paralelo | Gana persecución (3 fallos del otro) |
| Detrás → Adyacente | Alcanzar y enganchar | Gana persecución (3 fallos del otro). Piloto tira 11+ |
| Al lado → Adyacente | Acercarse para abordar | Recibe 1 salva de banda. Piloto tira 11+ |
| Al lado → Delante | Iniciar huida | Empieza persecución (necesita 3 éxitos) |
| Adyacente → Al lado | Desengancharse | Prueba de FUE 11+ para cortar garfios. Recibe 1 asalto de combate personal |

> Si ambos barcos quieren el abordaje, pasan a adyacente sin tiradas.
> Las tiradas de piloto son **11+ por defecto**, pero el DJ puede modificar la dificultad según condiciones (tormenta, niebla, corrientes, etc.).

---

## Persecución naval

Se resuelve con tiradas enfrentadas, no asalto a asalto:

- El **Piloto** tira 1d20 + Manipulación + diferencia de Mov ≥ 11
- **Diferencia de Mov** = Mov propio − Mov enemigo (+ Manipulación si tiene talento [[Navegación]])
- Si hay un **Navegante como vigía**: suma también su Supervivencia
- Dificultad: **11+**, modificada por condiciones (viento, corrientes, niebla)
- Tras **3 éxitos** → escapa / alcanza
- Tras **3 fallos** → es alcanzado / pierde al objetivo

Durante la persecución, solo los **cañones de proa** pueden disparar (el perseguidor contra la popa del perseguido, o viceversa).

### Ejemplo detallado de persecución

> **Bergantín (PJ)** huye de un **Galeón marine** (2 cañones proa, artillero +3).
> Tripulación del bergantín: Piloto con talento Timonel (Manipulación 2), Navegante como vigía (Supervivencia 2).

**Fórmula de persecución del piloto:**
```
1d20 + Manipulación + (Mov propio + Timonel - Mov enemigo) + Navegante ≥ 11
1d20 + 2 + (12 + 2 - 8) + 2 = 1d20 + 10 ≥ 11 → necesita 1+ (automático)
```

**Cada asalto:**
1. Galeón dispara cañones de proa: 1d20 + 3 (artillero) vs DEF 12 (10 + 2 maniobra)
2. Si impacta → 2d6 daño. Si falla por 3 o menos → 1d6 daño.
3. Piloto intenta esquivar: 1d20 + 2 (Manipulación) ≥ 11 → si éxito, daño ÷ 2
4. Piloto tira persecución: 1d20 + 10 ≥ 11
5. Éxito = +1 contador. Fallo = +1 contador enemigo.
6. **3 éxitos** → escapa. **3 fallos** → alcanzado (pasa a distancia media).

---

## Combate a cañones

Cada asalto naval (~1 minuto), cada banda puede disparar una vez. Se necesita **un tripulante por cañón** para operarlo.

### Tirada de ataque

El artillero principal (quien coordina la salva) tira:

```
1d20 + Atq + mod. DES ≥ DEF del barco enemigo
```

### Resultado

| Tirada | Efecto |
|--------|--------|
| **Impacta** (≥ DEF) | Todos los cañones activos hacen daño: **1d6 cada uno** |
| **Falla por 3 o menos** | Impacto parcial: **la mitad** de los cañones hacen daño (mín 1d6) |
| **Falla por más de 3** | Fallo total, la salva no impacta |

Cada jugador en un cañón tira su propio d6 de daño.

### Maniobra evasiva del piloto

Cuando el barco recibe una salva que impacta, el piloto puede intentar esquivar parcialmente:

- Tira **1d20 + Manipulación** contra dificultad **11+**
- **Éxito**: el daño se reduce a la mitad (redondeando abajo)
- **Fallo**: daño completo

> Solo se puede intentar **una vez por asalto** (el piloto gasta su acción en esto en vez de maniobrar para +2 DEF).

### Ejemplo

> El Thousand Sunny (4 cañones por banda) dispara contra un galeón marine (DEF 9 + 2 maniobra = 11). Usopp es el artillero (Atq +2, DES +1). Tira 1d20+3 = 14 → impacta. Los 4 PJ en los cañones tiran cada uno 1d6: 3 + 5 + 2 + 4 = 14 daño. El piloto marine intenta esquivar: tira 13 → éxito, daño reducido a 7.

---

## Abordaje

Cuando los barcos están en posición **adyacente**:

- La tripulación enemiga abandona los cañones para defender la cubierta
- Se vuelve a **combate normal** entre tripulaciones (reglas estándar)
- El barco enemigo se rinde cuando su tripulación **falla moral**

---

## Daño estructural

El daño al casco afecta la velocidad del barco:

| Casco restante | Efecto |
|:-:|--------|
| >50% | Mov normal |
| 25-50% | -2 Mov |
| <25% | -4 Mov (estado crítico) |

### Estado crítico (<25% Casco)

Cuando el barco cae por debajo del **25% de su Casco máximo**, está en estado crítico:
- Mov reducido en 4 (ver tabla)
- No puede participar en combate naval (demasiado dañado para maniobrar)
- Debe **fondear para reparación**

| Condición | Tiempo de reparación |
|-----------|:---:|
| Con carpintero | 1d6 días |
| Sin carpintero (astillero) | 2d6 días |

### Hundimiento

A **0 PV del Casco**, el barco se hunde en **1d6 asaltos**. La tripulación debe evacuar o ser rescatada.

---

## Daño al barco por otros medios

| Fuente | Daño al casco |
|--------|:---:|
| Cañón (por pieza) | 1d6 |
| Poder de fruta (técnica mayor) | 3d6 |
| Poder de fruta (técnica extrema) | 4d6+ |
| Rey Marino (embestida) | 2d6 a 4d6 según tamaño |
| Tormenta / arrecife | 1d6 por turno de exposición |
