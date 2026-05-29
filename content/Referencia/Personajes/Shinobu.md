---
tipo: personaje
nombre: Shinobu
jugador: Marta
raza: Humano
clase: Luchador/Especialista
nivel: 3
fue: 7
des: 18
con: 15
int: 8
sab: 15
car: 9
pvMax: 22
pvActual: 22
defensa: 12
movimiento: 12
ataques:
  - nombre: "Espada Aguijón"
    bonus: 3
    daño: "1d6+3"
  - nombre: "Daga"
    bonus: 2
    daño: "1d4+2"
  - nombre: "Daga (lanzada)"
    bonus: 2
    daño: "1d4+2"
---

# 🏴‍☠️ Shinobu

![[Pictures/shinobu.png]]

> **Jugadora:** Marta
> **Rol:** Asesina sigilosa / envenenadora

## Ficha de Personaje

| Nombre  |    Raza    |                    Clase                     | Nivel |
| :-----: | :--------: | :------------------------------------------: | :---: |
| Shinobu | [[Humano]] | [[Luchador]] 1 / [[Especialista]] 2          |   3   |

## Atributos

> [!NOTE] Atributos y modificadores
> Cada atributo tiene un **modificador** que se usa en las tiradas. El modificador depende del valor: 6 o menos = -1, 7-14 = 0, 15-17 = +1, 18 = +2. Cuando el DJ pide una "prueba de FUERZA" o "prueba de DESTREZA", tiras **1d20 + el modificador del atributo** y tienes que igualar o superar la dificultad que te diga el DJ.

|         | Atributo | mod. |
| :-----: | :------: | :--: |
| **FUE** |    7     |  0   |
| **DES** |    18    |  +2  |
| **CON** |    15    |  +1  |
| **INT** |    8     |  0   |
| **SAB** |    15    |  +1  |
| **CAR** |    9     |  0   |

## Combate

> [!NOTE] Tiradas de Instintos (salvaciones)
> Cuando un enemigo usa un poder contra ti (veneno, fuego, parálisis...), el DJ te pedirá una tirada de Instintos: **1d20 + Ins + modificador del atributo relevante** (el DJ te dice cuál: CON para veneno, DES para esquivar, SAB para efectos mentales, etc.). Si igualas o superas la dificultad, resistes el efecto.

> [!NOTE] Curación
> - **Vendas** (fuera de combate): recuperas 1d4 PV. Máximo 1 vez entre combates.
> - **Descanso corto** (~1 hora): recuperas 1 DA de PV (sin mod. CON). Máx 1 entre descansos largos.
> - **Descanso largo** (noche entera): recuperas **todos** los PV y todo el Pod.

|         | Valor | Descripción |
| ------- | :---: | ----------- |
| **PV** | 26 | Puntos de Vida. A 0 caes incapacitado |
| **DEF** | 12 | Lo que tienen que sacar para golpearte |
| **Mov** | 12 | Metros que te mueves por asalto |
| **Atq** | +0 | Bonus a tus tiradas de ataque |
| **Ins** | +3 | Bonus para resistir efectos enemigos |
| **DA** | d10/d8 | Dado que tiras al subir de nivel para ganar PV |

## Habilidades

> [!NOTE] Pruebas de habilidad
> Cuando intentas hacer algo que requiere pericia (sigilo, persuasión, orientarte...), el DJ te pide una prueba: **1d20 + tu puntuación en la habilidad relevante** ≥ dificultad. Si tienes ventaja, tiras 2d20 y te quedas el mejor.

|                   | Valor | Uso típico |
| ----------------- | :---: | ---------- |
| **Alerta** | 2 | Notar cosas, detectar emboscadas |
| **Comunicación** | 0 | Persuadir, intimidar, negociar |
| **Manipulación** | 1 | Cerraduras, trampas, pilotar |
| **Erudición** | 1 | Idiomas, leyendas, identificar |
| **Subterfugio** | 3 | Sigilo, ocultarse, disfrazarse |
| **Supervivencia** | 1 | Rastros, orientarse, forrajear |

## Talentos

- [[Polivalente]] → [[Emboscar]] — Ventaja Subterfugio, +1d6 daño a desprevenidos
- [[Adaptable]] — +1 Instintos (ya incluido)
- [[Lucha con Espada]] — +1 Atq y +1 daño con espadas
- [[Toxicología]] — Prepara venenos (1d4+1 dosis/descanso corto, máx 4). Aplica a arma (acción libre, permanece hasta impactar). DC 12 (10 + niv Esp 2). Ventaja Erudición venenos

## Ataques

> [!NOTE] Tiradas de ataque
> Al atacar, primero hay que tirar 1d20 + Bonus (o 2d20 si tienes ventaja o desventaja). Si superas la defensa del enemigo (esto te lo dice el DJ), entonces tiras los dados de daño (que dependen del arma o ataque que utilices).

| Nombre            | Bonus | Daño   | Usos |
| ----------------- | :---: | :----: | :--: |
| Espada Aguijón    |  +3   | 1d6+3  |  ∞   |
| Daga              |  +2   | 1d4+2  |  ∞   |
| Daga (lanzada)    |  +2   | 1d4+2  |  ∞   |

## Toxicología

> [!NOTE] Cómo funcionan los venenos
> - **Preparar**: en un descanso corto, tira 1d4+1 → esas son tus dosis (máx 4 a la vez). Necesitas ingredientes (Supervivencia 11+).
> - **Aplicar**: acción libre, untas una dosis en tu arma. Permanece hasta que **impactes** con un ataque.
> - **Efecto**: al impactar, el objetivo tira Ins CON ≥ DC de tu veneno. Si falla, recibe el estado del veneno.
> - **Tipos**: puedes preparar distintos venenos (básico, somnífero, debilitante...) si tienes los ingredientes.
> - Ver reglas completas: [[Venenos]]

| Aspecto | Detalle |
|---------|---------|
| **Dosis actuales** | 4/4: básico ×1, somnífero (inhalado) ×1, debilitante ×1, irritante (inhalado) ×1 |
| **DC del veneno** | 12 (10 + nivel Especialista 2) |
| **Efecto base** | Ins CON ≥ 12 o [[Envenenado]] (1d4 dmg/turno) |
| **Preparar** | Descanso corto + Supervivencia 11+ → 1d4+1 dosis |
| **Aplicar** | Acción libre. Permanece en el arma hasta impactar |

### 🏴‍☠️ Notas Juegos Piratas
- **Emboscada**: Subterfugio vs Alerta → +1d6 daño
- **Venenos**: 4-5 dosis, elige al inicio del minijuego. DC 12. Se recuperan al respawnear
- **Aplicar**: acción libre, permanece en arma hasta impactar
- **Daga lanzada**: alcance 3 sub
- **Mov**: 6 sub

### Tipos de veneno (elegir al inicio, Ins CON ≥ 12)

| Veneno | Formato | Efecto si falla |
|--------|---------|-----------------|
| **Básico** | Contacto/Inyectado | Envenenado (1d4 dmg/turno, CON 12+ fin turno para purgar) |
| **Somnífero** | Inhalado | Dormido (pierde turno, -4 DEF, se despierta con daño) |
| **Debilitante** | Contacto/Inyectado | Frenado (-1 Atq, -1 DEF, -1 dmg, ½ Mov, 1 asalto) |
| **Irritante** | Inhalado | Cegado (desventaja ataques, 2 asaltos) |
| **Paralizante** | Contacto/Inyectado | Inmovilizado (pierde turno, -1 DEF, DES 12+ inicio turno, máx 2 asaltos) |
| **Incapacitante** | Inyectado/Ingestión | Aturdido (pierde turno, CON 12+ inicio turno, máx 3 asaltos) |
| **Neurotóxico** | Inhalado/Inyectado | Confuso (ataca al azar, SAB 12+ fin turno) |
| **Letal** | Inyectado | Envenenado 2d4 dmg/turno (CON 12+ fin turno para purgar) |

### Acciones generales (cualquier PJ)

| Acción | Efecto |
|--------|--------|
| **Atacar** | 1d20 + Bonus ≥ DEF rival → daño |
| **Moverse** | Hasta tu Mov en sub (8 direcciones) |
| **Vendas** | Cura 1d4 a ti mismo. Puedes moverte, no atacar |
| **Prepararse** | Renuncias a atacar. Si enemigo entra en tu alcance → ataque gratis (1 vez). CaC o distancia (elegir al prepararse). Voladores solo activables con distancia |
| **Maniobra** | Sustituye ataque: Empujar/Derribar/Desarmar/Agarrar/Provocar |

### Maniobras de Luchador (sustituyen ataque, no hacen daño)

| Maniobra | Efecto |
|----------|--------|
| **Empujar** | Retrocede 2 sub en dirección elegida |
| **Derribar** | -1 DEF, desventaja distancia. Levantarse = 2 sub Mov |
| **Desarmar** | Sin arma (puños 1d4). Recoger = 1 sub Mov |
| **Agarrar** | No se mueve. FUE 11+ inicio turno para liberarse. Portador suelta pelota |

### Tras acertar un ataque (además del daño)

| Efecto | Resultado |
|--------|-----------|
| **Provocar** | Ins SAB 11+ o solo puede atacar al provocador (1 asalto) |
| **Intimidar** | Ins SAB 11+ o -1 Atq y debe alejarse (1 asalto) |


## Equipo

> [!NOTE] Carga
> Puedes cargar tantos **bultos** como tu puntuación de FUE. Si te pasas → sobrecargado (desventaja en ataques y pruebas de movimiento).

| Equipo                        | Bultos |
| ----------------------------- | :----: |
| Espada Aguijón                |   1    |
| Daga ×2                       |   1    |
| Kit de venenos (oficio)       |   2    |
| Vendas (∞)                    |   0    |

## Trasfondo

> [!NOTE] Uso del trasfondo
> Cuando una acción esté relacionada con tu trasfondo, ganas **+2** a la tirada. Si es muy relevante, el DJ puede darte **ventaja**.

Asesina a sueldo que se cansó de matar por encargo.

## Bounty

**฿15.000.000**

Múltiples asesinatos por encargo. Uso de venenos prohibidos. Desaparición tras intentar asesinar a un oficial marine.

## Notas

- **Objetivo**: Catalogar todos los venenos del mundo y crear el antídoto universal
- **Concepto**: Asesina silenciosa tipo insecto. Estocadas rápidas con espada envenenada. Se oculta, golpea una vez y deja que el veneno haga el trabajo.
- **Combo principal**: Ocultarse (ventaja Subterfugio) → Ataque con espada envenenada → 1d6+3 + 1d6 (emboscada) + Envenenado DC 12

## Glosario

| Término | Significado |
|---------|-------------|
| mod. | Modificador (bonus derivado de un atributo) |
| FUE, DES, CON, INT, SAB, CAR | Fuerza, Destreza, Constitución, Inteligencia, Sabiduría, Carisma |
| DC | Dificultad (número que hay que igualar o superar) |
| XdY | Tirar X dados de Y caras (ej: 2d6 = 2 dados de 6) |
| Ins | Instintos (salvación para resistir efectos) |
| Ventaja | Tira 2d20, quédate el mejor |
| Desventaja | Tira 2d20, quédate el peor |
| Acción libre | No gasta tu turno |
| Asalto | Un turno de combate (~10 segundos) |
| CaC | Cuerpo a cuerpo |
| PV | Puntos de Vida |
| DEF | Defensa |
