---
tipo: regla
nombre: Estados
categoría: Mecánicas
---

# 🎭 Estados (Problemas de Estado)

> Condiciones que afectan a personajes y enemigos durante el combate. Se aplican por talentos, poderes de fruta, efectos ambientales o habilidades especiales.

---

## Lista de Estados

| Estado | Efecto | Salvación | Duración típica |
|--------|--------|-----------|:---:|
| **Aletargado** | -1 Atq, -1 daño | No | X asaltos (fijo) |
| **Deprimido** | -1 Atq, -1 DEF | CAR 11+ fin de turno | Hasta salvación |
| **Aturdido** | Pierde su turno | CON 11+ inicio de turno | Hasta salvación |
| **Confuso** | Ataca a un objetivo aleatorio (aliado o enemigo) | SAB 11+ fin de turno | Hasta salvación |
| **Dormido** | Pierde su turno, -4 DEF | Se despierta con daño o ruido fuerte | Hasta despertarse |
| **Agarrado** | No puede moverse (puede actuar normalmente) | FUE 11+ inicio de turno (acción libre) | Hasta liberarse |
| **Envenenado** | 1d4 daño al inicio de su turno | CON 11+ fin de turno | Hasta salvación |
| **Asustado** | -1 Atq, debe alejarse de la fuente del miedo | SAB 11+ fin de turno | Hasta salvación |
| **Cegado** | Desventaja en ataques, enemigos atacan con ventaja | No | X asaltos (fijo) |

---

## Detalle de cada Estado

### Aletargado
El objetivo está adormecido, relajado o ralentizado. Puede actuar pero con menos eficacia.
- **-1 Atq** y **-1 daño** a todos sus ataques
- Sin salvación: dura los asaltos indicados por la fuente

### Deprimido
El objetivo siente tristeza, desesperanza o apatía. Baja la guardia y pierde motivación.
- **-1 Atq** y **-1 DEF**
- Al final de su turno: tira **1d20 + Ins + mod. CAR ≥ 11** para recuperarse

### Aturdido
El objetivo está desorientado por un golpe, explosión o efecto sensorial.
- **Pierde su turno** si falla la salvación
- Al inicio de su turno: tira **1d20 + Ins + mod. CON ≥ 11**. Éxito = actúa normal. Fallo = pierde el turno

### Confuso
El objetivo no distingue aliados de enemigos. Alucinaciones, desorientación extrema.
- Ataca a un **objetivo aleatorio** dentro de su alcance (tirar dado para determinar)
- Al final de su turno: tira **1d20 + Ins + mod. SAB ≥ 11** para recuperarse

### Dormido
El objetivo está inconsciente o en trance profundo.
- **Pierde su turno** y tiene **-4 DEF**
- Se despierta inmediatamente si recibe daño o si hay ruido fuerte adyacente
- No hay salvación por tirada: solo estímulos externos lo despiertan

### Agarrado
El objetivo está sujeto por un enemigo, liana, red, etc. Puede actuar pero no moverse.
- **No puede moverse** de su posición
- Puede atacar, usar poderes y actuar normalmente
- Al inicio de su turno: tira **FUE 11+** como acción libre. Éxito = se libera y actúa normal

### Envenenado
Toxina activa en el cuerpo. Daño progresivo.
- **1d4 daño** al inicio de cada turno del afectado
- Al final de su turno: tira **1d20 + Ins + mod. CON ≥ 11** para purgar el veneno

### Asustado
Terror, pánico o intimidación sobrenatural.
- **-1 Atq** y **debe alejarse** de la fuente del miedo (usa su movimiento para huir)
- No puede acercarse voluntariamente a la fuente
- Al final de su turno: tira **1d20 + Ins + mod. SAB ≥ 11** para recuperarse

### Cegado
No puede ver: humo, flash, vendas, oscuridad mágica.
- **Desventaja** en todas sus tiradas de ataque (tira 2d20, usa el peor)
- Los enemigos que le atacan lo hacen **con ventaja** (tiran 2d20, usan el mejor)
- Sin salvación: dura los asaltos indicados por la fuente

---

## Notas generales

- Un personaje puede tener **múltiples estados** a la vez (los efectos se acumulan)
- Si un estado no indica duración, dura **hasta que se supere la salvación**
- Las salvaciones usan **Instintos + mod. del atributo indicado** salvo que se diga lo contrario
- La dificultad estándar es **11+**, pero la fuente del efecto puede indicar otra
