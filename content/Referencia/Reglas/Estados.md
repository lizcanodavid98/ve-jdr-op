---
tipo: regla
nombre: Estados
categoría: Mecánicas
---

# 🎭 Estados (Problemas de Estado)

> Condiciones que afectan a personajes y enemigos durante el combate. Se aplican por talentos, poderes de fruta, efectos ambientales o habilidades especiales.

---

## Lista de Estados

| Estado                           | Efecto                                 | Salvación                       |       Duración típica        |
| -------------------------------- | -------------------------------------- | ------------------------------- | :--------------------------: |
| **[[Acelerado]]**                | +6 Mov, +1 DEF                         | No                              |       1 asalto (fijo)        |
| **[[Agarrado]]**                 | No puede moverse, desventaja ataques   | FUE 11+ inicio de turno         |       Hasta liberarse        |
| **[[Alentado]]**                 | +2 Moral                               | No (mientras la fuente viva)    |           Especial           |
| **[[Aletargado]]**               | -1 Atq, -1 daño                        | No                              |       X asaltos (fijo)       |
| **[[Asustado]]**                 | -1 Atq, debe alejarse                  | SAB 11+ fin de turno            |       Hasta salvación        |
| **[[Aterrorizado]]**             | -1 Atq, debe huir (sin salvación)      | No (daño o fin de canto)        |          Especial            |
| **[[Atrapado]]**                 | No puede moverse (puede actuar)        | DES 12+ inicio de turno         |       Hasta liberarse        |
| **[[Aturdido]]**                 | Pierde su turno                        | CON 11+ inicio de turno         |   Hasta salvación (máx 3)    |
| **[[Cegado]]**                   | Desventaja en ataques                  | No                              |       X asaltos (fijo)       |
| **[[Confuso]]**                  | Ataca a un objetivo aleatorio          | SAB 11+ fin de turno            |       Hasta salvación        |
| **[[Deprimido]]**                | -1 Atq, -1 DEF                         | CAR 11+ fin de turno            |       Hasta salvación        |
| **[[Derribado]]**                | -1 DEF, desventaja ataques a distancia | No (2 sub de Mov para levantarse) |          Especial            |
| **[[Desarmado]]**                | Sin arma (puños 1d4)                   | No (1 sub de Mov para recoger)  |          Especial            |
| **[[Dormido]]**                  | Pierde su turno, -4 DEF                | Se despierta con daño o ruido   |      Hasta despertarse       |
| **[[Enredado]]**                 | No se mueve, desventaja, 1d4 dmg/turno | FUE (DC fuente) inicio de turno |       Hasta liberarse        |
| **[[Enloquecido]]**              | Ataca al más cercano (aliado o enemigo)| No (daño o fin de canto)        |          Especial            |
| **[[Envenenado]]**               | 1d4 daño al inicio de su turno         | CON 11+ fin de turno            |       Hasta salvación        |
| **[[Frenado]]**                  | -1 Atq, -1 DEF, -1 daño, ½ Mov         | No                              |   Fin del siguiente turno    |
| **[[Hipnotizado]]**              | Pierde turno, -2 DEF, se acerca 3m     | No (daño o fin de canto)        |          Especial            |
| **[[Inconsciente]]**             | Pierde su turno, -4 DEF                | No                              |       X asaltos (fijo)       |
| **[[Inmovilizado]]**             | Pierde su turno, -1 DEF                | DES 11+ inicio de turno         | Hasta salvación (máx fuente) |
| **[[Quemado]]**                  | 1d4 fuego al inicio de su turno        | No                              |       1 asalto (fijo)        |
| **[[Preparado]]**                | Ataque si enemigo entra en CaC         | No (se consume al dispararse)   |          Especial            |
| **[[Provocado]]**                | Solo puede atacar al provocador        | No                              |       1 asalto (fijo)        |
| **[[Sobresaltado por Chancho]]** | Desventaja DES                         | Alerta vs Subterfugio           |       1 asalto (fijo)        |
| **[[Terreno Difícil]]**          | ½ Mov, ventaja enemiga a distancia     | No                              |          Especial            |
| **[[Volando]]**                  | -2 DEF, no puede atacar CaC           | No (aterrizar)                  |          Especial            |

---

## Notas generales

- Los estados se clasifican en **4 categorías**. Un personaje puede tener **1 buff + 1 debuff + cualquier número de posicionales/maniobra** a la vez
- Un nuevo buff reemplaza al buff anterior. Un nuevo debuff reemplaza al debuff anterior
- Si un estado no indica duración, dura **hasta que se supere la salvación**
- Las salvaciones usan **Instintos + mod. del atributo indicado** salvo que se diga lo contrario
- La dificultad estándar es **11+**, pero la fuente del efecto puede indicar otra
- Los estados con `maxAsaltos` se disipan automáticamente al llegar al límite aunque no se supere la salvación

### Categorías de estados

| Categoría | Regla de apilamiento | Estados |
|-----------|---------------------|---------|
| **Buff** | Máx 1. Nuevo reemplaza anterior | Acelerado, Alentado |
| **Debuff** | Máx 1. Nuevo reemplaza anterior | Aletargado, Asustado, Aterrorizado, Aturdido, Cegado, Confuso, Deprimido, Dormido, Enloquecido, Envenenado, Frenado, Hipnotizado, Inconsciente, Inmovilizado, Quemado, Sobresaltado por Chancho |
| **Posicional** | Sin límite. Se acumula con buff/debuff | Volando, Derribado, Desarmado, Preparado, Terreno Difícil |
| **Maniobra** | Sin límite. Se acumula con buff/debuff | Provocado, Agarrado, Atrapado, Enredado |

### Momento de la salvación

- **Inicio de turno**: estados que **impiden actuar o restringen movimiento**. La salvación determina si puedes hacer algo este turno. Si fallas, pierdes el turno o sigues restringido.
- **Fin de turno**: estados que **te dejan actuar pero penalizado**. Actúas con la penalización y luego intentas sacudírtelo.
