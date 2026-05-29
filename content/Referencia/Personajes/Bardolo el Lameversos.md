---
tipo: personaje
nombre: Bardolo el Lameversos
jugador: Benito
raza: Cyborg
clase: Especialista
nivel: 3
fue: 7
des: 15
con: 15
int: 8
sab: 9
car: 18
pvMax: 19
pvActual: 19
defensa: 12
movimiento: 12
ataques:
  - nombre: Cañón Sónico
    bonus: 2
    daño: 1d6+1
  - nombre: Daga
    bonus: 1
    daño: 1d4
  - nombre: Daga (lanzada)
    bonus: 2
    daño: 1d4+1
---

# 🏴‍☠️ Bardolo el Lameversos

![[Pictures/bardolo.png]]

> **Jugador:** Benito
> **Rol:** Músico / soporte (inspiraciones y cañón sónico)

## Ficha de Personaje

| Nombre                 |    Raza     |              Clase              | Nivel |
| :--------------------: | :---------: | :-----------------------------: | :---: |
| Bardolo el Lameversos  | [[Cyborg]]  | [[Especialista]] (Músico)       |   3   |

## Atributos

> [!NOTE] Atributos y modificadores
> Cada atributo tiene un **modificador** que se usa en las tiradas. El modificador depende del valor: 6 o menos = -1, 7-14 = 0, 15-17 = +1, 18 = +2. Cuando el DJ pide una "prueba de FUERZA" o "prueba de DESTREZA", tiras **1d20 + el modificador del atributo** y tienes que igualar o superar la dificultad que te diga el DJ.

|         | Atributo | mod. |
| :-----: | :------: | :--: |
| **FUE** |    7     |  0   |
| **DES** |    15    |  +1  |
| **CON** |    15    |  +1  |
| **INT** |    8     |  0   |
| **SAB** |    9     |  0   |
| **CAR** |    18    |  +2  |

## Combate

> [!NOTE] Tiradas de Instintos (salvaciones)
> Cuando un enemigo usa un poder contra ti (veneno, fuego, parálisis...), el DJ te pedirá una tirada de Instintos: **1d20 + Ins + modificador del atributo relevante** (el DJ te dice cuál: CON para veneno, DES para esquivar, SAB para efectos mentales, etc.). Si igualas o superas la dificultad, resistes el efecto.

> [!NOTE] Curación
> - **Vendas** (fuera de combate): recuperas 1d4 PV. Máximo 1 vez entre combates.
> - **Descanso corto** (~1 hora): recuperas 1 DA de PV (sin mod. CON). Máx 1 entre descansos largos.
> - **Descanso largo** (noche entera): recuperas **todos** los PV y todo el Pod.

|         | Valor | Descripción |
| ------- | :---: | ----------- |
| **PV** | 18 | Puntos de Vida. A 0 caes incapacitado |
| **DEF** | 12 | Lo que tienen que sacar para golpearte |
| **Mov** | 12 | Metros que te mueves por asalto |
| **Atq** | +1 | Bonus a tus tiradas de ataque |
| **Ins** | +2 | Bonus para resistir efectos enemigos |
| **DA** | d8 | Dado que tiras al subir de nivel para ganar PV |

## Habilidades

> [!NOTE] Pruebas de habilidad
> Cuando intentas hacer algo que requiere pericia (sigilo, persuasión, orientarte...), el DJ te pide una prueba: **1d20 + tu puntuación en la habilidad relevante** ≥ dificultad. Si tienes ventaja, tiras 2d20 y te quedas el mejor.

|                   | Valor | Uso típico |
| ----------------- | :---: | ---------- |
| **Alerta** | 0 | Notar cosas, detectar emboscadas |
| **Comunicación** | 3 | Persuadir, intimidar, negociar |
| **Manipulación** | 3 | Cerraduras, trampas, pilotar |
| **Erudición** | 1 | Idiomas, leyendas, identificar |
| **Subterfugio** | 1 | Sigilo, ocultarse, disfrazarse |
| **Supervivencia** | 0 | Rastros, orientarse, forrajear |

## Talentos

- [[Cuerpo Modificado]] — +1 DEF natural (ya incluido). Arma integrada (cañón sónico: 1d6, 20m, 2 usos/carga). Herramientas integradas (ventaja Manipulación, puede reparar)
- [[Dependencia de Combustible]] — 3 cargas. Recargar = 1 turno + alcohol
- [[Música]] — 3 inspiraciones/descanso largo (CAR +2, +1). Acción libre: un aliado gana +1d6 a una tirada. Ventaja Comunicación al entretener
- [[Voluntad de Hierro]] — Ventaja vs efectos mentales, miedo e intimidación

## Ataques

> [!NOTE] Tiradas de ataque
> Al atacar, primero hay que tirar 1d20 + Bonus (o 2d20 si tienes ventaja o desventaja). Si superas la defensa del enemigo (esto te lo dice el DJ), entonces tiras los dados de daño (que dependen del arma o ataque que utilices).

| Nombre                   | Bonus | Daño  |    Usos     |
| ------------------------ | :---: | :---: | :---------: |
| Cañón Sónico (guitarra)  |  +2   | 1d6+1 | 2 usos/carga |
| Daga                     |  +1   |  1d4  |      ∞      |
| Daga (lanzada)           |  +2   | 1d4+1 |      ∞      |

### 🏴‍☠️ Notas Juegos Piratas
- **Cañón sónico**: alcance 10 sub. AoE (alcoholes especiales): radio 3 sub
- **Inspiraciones**: 3 por respawn. Acción libre: aliado +1d6 a una tirada
- **Cargas**: 3. Se recuperan al respawnear o volver a base. Recarga manual = 1 turno + botella
- **Mov**: 6 sub

### Alcoholes especiales (primer disparo tras recargar)

| Bebida | Efecto |
|--------|--------|
| Sake/ron | Normal |
| Whisky | 1d6+1 + aliado +1d4 daño próximo ataque |
| Aguardiente | 1d6+1 + Ins CON 12+ o Quemado |
| Hidromiel | No ataca. Cura 1d6 a 1 aliado a la vista |
| Piña colada | 1d6+1. Todos 3 sub (aliados incl.): Aletargado 1 asalto |
| Cerveza | +1d4 extra pero Bardolo Aturdido 1 asalto |
| Vino tinto | 1d6+1. Objetivo: Deprimido |
| Absenta | 1d6+1. Todos 3 sub (aliados incl.): Ins SAB 11+ o Confuso |
| Vodka | 1d6+1 + Ins CON 11+ o Frenado |
| Ginebra | 1d6+1 + 1 aliado: +1 DEF 2 asaltos |

### Acciones generales (cualquier PJ)

| Acción | Efecto |
|--------|--------|
| **Atacar** | 1d20 + Bonus ≥ DEF rival → daño |
| **Moverse** | Hasta tu Mov en sub (8 direcciones) |
| **Vendas** | Cura 1d4 a ti mismo. Puedes moverte, no atacar |
| **Prepararse** | Renuncias a atacar. Si enemigo entra en tu alcance → ataque gratis (1 vez). CaC o distancia (elegir al prepararse). Voladores solo activables con distancia |


## Equipo

> [!NOTE] Carga
> Puedes cargar tantos **bultos** como tu puntuación de FUE. Si te pasas → sobrecargado (desventaja en ataques y pruebas de movimiento).

| Equipo                                  | Bultos |
| --------------------------------------- | :----: |
| Guitarra eléctrica (cañón sónico)       |   1    |
| Daga ×2                                 |   1    |
| Botellas de alcohol ×5                  |  2.5   |
| Vendas (∞)                              |   0    |

## Trasfondo

> [!NOTE] Uso del trasfondo
> Cuando una acción esté relacionada con tu trasfondo, ganas **+2** a la tirada. Si es muy relevante, el DJ puede darte **ventaja**.

Estrella del rock que decidió que si el mundo no quería escuchar, iba a subir el volumen.

## Bounty

**฿10.000.000**

Canciones incendiarias contra el Gobierno Mundial difundidas a todo volumen con su altavoz integrado. Provocación pública reiterada.

## Notas

- **Objetivo**: Que todo el mundo escuche su música — especialmente los que no quieren oírla
- **Concepto**: Estrella del rock cyborg con altavoz integrado. Provoca al Gobierno Mundial con canciones incendiarias. Su guitarra ES su arma.

## Combustible: Alcohol

Recargar = 1 turno (10 min) o 1 asalto en combate (gasta turno entero). Capacidad: 3 cargas.

**Sake/ron** = funcionamiento normal, sin efecto extra.

**Otros alcoholes**: Cualquier cosa que lleve alcohol sirve como combustible y recargan 3 cargas igualmente, pero el siguiente disparo del cañón sónico tiene un efecto secundario impredecible (solo la primera vez tras recargar). Bardolo no sabe qué efecto tendrá un alcohol nuevo hasta que lo prueba. Una vez descubierto, puede elegir usarlo a propósito.

> ⚠️ Solo el **primer disparo** tras recargar con un alcohol especial aplica el efecto. Los siguientes disparos de esa carga funcionan normal.

| Bebida          | Efecto sonoro | Efecto del cañón sónico                                                           |
| --------------- | ------------- | --------------------------------------------------------------------------------- |
| Sake/ron        | Normal | Normal (sin efecto extra)                                                         |
| Whisky          | Grito de guerra | 1d6+1 daño + el siguiente ataque de un aliado tiene +1d4 daño               |
| Aguardiente     | Alarido ardiente | 1d6+1 daño + Ins CON 12+ o [[Quemado]]                                        |
| Hidromiel       | Balada reconfortante | No ataca. 1 aliado a la vista: cura 1d6 PV                          |
| Piña colada     | Voz dulce de niña | 1d6+1 daño. Todos a 10m (aliados incluidos): [[Aletargado]] 1 asalto       |
| Cerveza barata  | Eructo amplificado | +1d4 daño extra pero Bardolo queda [[Aturdido]] 1 asalto            |
| Vino tinto      | Tono melancólico | 1d6+1 daño. Objetivo: [[Deprimido]]                                         |
| Absenta         | Distorsión psicodélica | 1d6+1 daño. Todos a 6m (aliados incluidos): Ins SAB 11+ o [[Confuso]] |
| Vodka           | Himno de la URSS | 1d6+1 daño + Ins CON 11+ o [[Frenado]]                                      |
| Ginebra         | Música clásica | 1d6+1 daño + 1 aliado a la vista: +1 DEF durante 2 asaltos                    |
| Perfume/colonia | Chillido agudo | No ataca. 1d4 daño en área 6m (aliados incluidos), sin tirada de ataque     |
| Vinagre         | — | No ataca. El cañón se atasca. No funciona este combate. Manipulación 11+ para arreglar |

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
| Pod | Puntos de Poder (recurso para poderes de fruta) |
| PV | Puntos de Vida |
| DEF | Defensa |
