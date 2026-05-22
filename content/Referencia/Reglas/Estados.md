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
| **[[Aletargado]]** | -1 Atq, -1 daño | No | X asaltos (fijo) |
| **[[Deprimido]]** | -1 Atq, -1 DEF | CAR 11+ fin de turno | Hasta salvación |
| **[[Aturdido]]** | Pierde su turno | CON 11+ inicio de turno | Hasta salvación (máx 3) |
| **[[Confuso]]** | Ataca a un objetivo aleatorio | SAB 11+ fin de turno | Hasta salvación |
| **[[Dormido]]** | Pierde su turno, -4 DEF | Se despierta con daño o ruido | Hasta despertarse |
| **[[Agarrado]]** | No puede moverse, desventaja ataques | FUE 11+ inicio de turno | Hasta liberarse |
| **[[Envenenado]]** | 1d4 daño al inicio de su turno | CON 11+ fin de turno | Hasta salvación |
| **[[Asustado]]** | -1 Atq, debe alejarse | SAB 11+ fin de turno | Hasta salvación |
| **[[Cegado]]** | Desventaja en ataques | No | X asaltos (fijo) |
| **[[Frenado]]** | -1 Atq, -1 DEF, -1 daño, ½ Mov | No | Fin del siguiente turno |
| **[[Inmovilizado]]** | Pierde su turno, -1 DEF | DES 11+ inicio de turno | Hasta salvación (máx fuente) |
| **[[Enredado]]** | No se mueve, desventaja, 1d4 dmg/turno | FUE (DC fuente) inicio de turno | Hasta liberarse |
| **[[Atrapado]]** | No puede moverse (puede actuar) | DES 12+ inicio de turno | Hasta liberarse |
| **[[Inconsciente]]** | Pierde su turno, -4 DEF | No | X asaltos (fijo) |
| **[[Alentado]]** | +2 Moral | No (mientras la fuente viva) | Especial |
| **[[Sobresaltado por Chancho]]** | Desventaja DES | Alerta vs Subterfugio | 1 asalto (fijo) |

---

## Notas generales

- Un personaje solo puede tener **un estado** a la vez. Si recibe un nuevo estado, reemplaza al anterior
- Si un estado no indica duración, dura **hasta que se supere la salvación**
- Las salvaciones usan **Instintos + mod. del atributo indicado** salvo que se diga lo contrario
- La dificultad estándar es **11+**, pero la fuente del efecto puede indicar otra
- Los estados con `maxAsaltos` se disipan automáticamente al llegar al límite aunque no se supere la salvación

### Momento de la salvación

- **Inicio de turno**: estados que **impiden actuar o restringen movimiento**. La salvación determina si puedes hacer algo este turno. Si fallas, pierdes el turno o sigues restringido.
- **Fin de turno**: estados que **te dejan actuar pero penalizado**. Actúas con la penalización y luego intentas sacudírtelo.
