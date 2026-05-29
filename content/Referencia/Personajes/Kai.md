---
tipo: personaje
nombre: Kai
jugador: (pendiente)
raza: Gyojin
clase: Luchador
nivel: 3
fue: 15
des: 18
con: 15
int: 8
sab: 8
car: 8
pvMax: 23
pvActual: 23
defensa: 12
movimiento: 12
ataques:
  - nombre: "Pistola de Agua"
    bonus: 4
    daño: "1d8+3"
  - nombre: "Daga"
    bonus: 2
    daño: "1d4+1"
  - nombre: "Daga (lanzada)"
    bonus: 4
    daño: "1d4+3"
---

# 🏴‍☠️ Kai

![[Pictures/kai.png]]

> **Jugador:** (pendiente)
> **Rol:** Tiradora a distancia / CaC acuático

## Ficha de Personaje

| Nombre |    Raza     |           Clase            | Nivel |
| :----: | :---------: | :------------------------: | :---: |
|  Kai   | [[Gyojin]]  | [[Luchador]] ([[Tirador]])  |   3   |

## Atributos

> [!NOTE] Atributos y modificadores
> Cada atributo tiene un **modificador** que se usa en las tiradas. El modificador depende del valor: 6 o menos = -1, 7-14 = 0, 15-17 = +1, 18 = +2. Cuando el DJ pide una "prueba de FUERZA" o "prueba de DESTREZA", tiras **1d20 + el modificador del atributo** y tienes que igualar o superar la dificultad que te diga el DJ.

|         | Atributo | mod. |
| :-----: | :------: | :--: |
| **FUE** |    15    |  +1  |
| **DES** |    18    |  +2  |
| **CON** |    15    |  +1  |
| **INT** |    8     |  0   |
| **SAB** |    8     |  0   |
| **CAR** |    8     |  0   |

## Combate

> [!NOTE] Tiradas de Instintos (salvaciones)
> Cuando un enemigo usa un poder contra ti (veneno, fuego, parálisis...), el DJ te pedirá una tirada de Instintos: **1d20 + Ins + modificador del atributo relevante** (el DJ te dice cuál: CON para veneno, DES para esquivar, SAB para efectos mentales, etc.). Si igualas o superas la dificultad, resistes el efecto.

> [!NOTE] Curación
> - **Vendas** (fuera de combate): recuperas 1d4 PV. Máximo 1 vez entre combates.
> - **Descanso corto** (~1 hora): recuperas 1 DA de PV (sin mod. CON). Máx 1 entre descansos largos.
> - **Descanso largo** (noche entera): recuperas **todos** los PV y todo el Pod.

|         | Valor | Descripción |
| ------- | :---: | ----------- |
| **PV** | 23 | Puntos de Vida. A 0 caes incapacitado |
| **DEF** | 12 | Lo que tienen que sacar para golpearte |
| **Mov** | 12 (tierra) / 18 (agua) | Metros que te mueves por asalto |
| **Atq** | +1 | Bonus a tus tiradas de ataque |
| **Ins** | +3 | Bonus para resistir efectos enemigos |
| **DA** | d10 | Dado que tiras al subir de nivel para ganar PV |

## Habilidades

> [!NOTE] Pruebas de habilidad
> Cuando intentas hacer algo que requiere pericia (sigilo, persuasión, orientarte...), el DJ te pide una prueba: **1d20 + tu puntuación en la habilidad relevante** ≥ dificultad. Si tienes ventaja, tiras 2d20 y te quedas el mejor.

|                   | Valor | Uso típico |
| ----------------- | :---: | ---------- |
| **Alerta** | 3 | Notar cosas, detectar emboscadas |
| **Comunicación** | 0 | Persuadir, intimidar, negociar |
| **Manipulación** | 1 | Cerraduras, trampas, pilotar |
| **Erudición** | 0 | Idiomas, leyendas, identificar |
| **Subterfugio** | 2 | Sigilo, ocultarse, disfrazarse |
| **Supervivencia** | 2 | Rastros, orientarse, forrajear |

## Talentos

- [[Anfibio]] — Respirar bajo el agua indefinidamente. Mov 18 en agua
- [[Fuerza Abisal]] — Ventaja FUE en agua, +1 daño CaC bajo agua
- [[Lucha con Proyectiles]] — +1 Atq y +1 daño con armas a distancia
- [[Puntería Letal]] — +2 Atq con proyectiles si sacrificas todo tu movimiento este asalto

## Ataques

> [!NOTE] Tiradas de ataque
> Al atacar, primero hay que tirar 1d20 + Bonus (o 2d20 si tienes ventaja o desventaja). Si superas la defensa del enemigo (esto te lo dice el DJ), entonces tiras los dados de daño (que dependen del arma o ataque que utilices).

| Nombre          | Bonus | Daño   | Usos |
| --------------- | :---: | :----: | :--: |
| Pistola de Agua |  +4 (+6 quieta)  | 1d8+3  | 5/cantimplora |
| Puñetazo        |  +2   | 1d4+1  |  ∞   |
| Daga            |  +3   | 1d4+2  |  ∞   |
| Daga (lanzada)  |  +4   | 1d4+3  |  ∞   |

## Pistola de Agua

Kai comprime agua en sus branquias y la dispara como un proyectil a presión letal.

| Aspecto | Detalle |
|---------|---------|
| **Munición** | Requiere beber agua (acción libre) para recargar entre disparos |
| **Capacidad** | 5 disparos por cantimplora |
| **Cerca del agua** (mar, río) | Munición infinita (beber acción libre) |
| **Bajo el agua** | No necesita recargar — disparo libre cada asalto |
| **En tierra seca** | Limitada a sus cantimploras (10 disparos con 2 cantimploras) |

### 🏴‍☠️ Notas Juegos Piratas
- **Pistola de agua**: alcance 12 sub. Munición infinita (río en el mapa)
- **Puntería Letal**: +2 Atq si no te mueves (total +6 quieta)
- **Mov**: 6 sub (tierra), 9 sub (agua)
- **Fuerza Abisal**: ventaja FUE y +1 daño CaC bajo el agua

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

| Equipo              | Bultos |
| ------------------- | :----: |
| Daga ×2             |   1    |
| Cantimplora ×2      |   2    |
| Vendas (∞)          |   0    |

## Trasfondo

> [!NOTE] Uso del trasfondo
> Cuando una acción esté relacionada con tu trasfondo, ganas **+2** a la tirada. Si es muy relevante, el DJ puede darte **ventaja**.

Cazadora que protegía los arrecifes de la Isla Gyojin. Hundió barcos esclavistas.

## Bounty

**฿14.000.000**

Destrucción de embarcaciones vinculadas al comercio de esclavos. Agresión a tripulaciones bajo protección del Gobierno Mundial. Resistencia armada a la Marina.

## Notas

- **Objetivo**: Que ningún Gyojin vuelva a ser capturado
- **Concepto**: Francotiradora Gyojin pez arquero. Escupe agua a presión letal como un rifle. Cerca del mar es imparable; en tierra seca debe gestionar su munición. Bajo el agua cambia a CaC con Fuerza Abisal.
- **Tipo de Gyojin**: Pez arquero (Toxotes) — esbelto, mandíbula pronunciada, escamas plateadas/verdes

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
