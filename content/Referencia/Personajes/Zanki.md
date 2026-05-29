---
tipo: personaje
nombre: Zanki
jugador: (pendiente)
raza: Oni
clase: Luchador
nivel: 3
fue: 18
des: 15
con: 15
int: 8
sab: 9
car: 7
pvMax: 29
pvActual: 29
defensa: 12
movimiento: 9
ataques:
  - nombre: "Hacha de Batalla"
    bonus: 4
    daño: "1d8+2"
  - nombre: "Embestida (cuernos)"
    bonus: 4
    daño: "1d8+2"
  - nombre: "Daga"
    bonus: 4
    daño: "1d4+2"
  - nombre: "Daga (lanzada)"
    bonus: 2
    daño: "1d4+1"
---

# 🏴‍☠️ Zanki

![[Pictures/zanki.png]]

> **Jugador:** (pendiente)
> **Rol:** Tanque defensivo / muro inamovible

## Ficha de Personaje

| Nombre |   Raza   |             Clase              | Nivel |
| :----: | :------: | :----------------------------: | :---: |
| Zanki  | [[Oni]]  | [[Luchador]] ([[Guardián]])     |   3   |

## Atributos

> [!NOTE] Atributos y modificadores
> Cada atributo tiene un **modificador** que se usa en las tiradas. El modificador depende del valor: 6 o menos = -1, 7-14 = 0, 15-17 = +1, 18 = +2. Cuando el DJ pide una "prueba de FUERZA" o "prueba de DESTREZA", tiras **1d20 + el modificador del atributo** y tienes que igualar o superar la dificultad que te diga el DJ.

|         | Atributo | mod. |
| :-----: | :------: | :--: |
| **FUE** |    18    |  +2  |
| **DES** |    15    |  +1  |
| **CON** |    15    |  +1  |
| **INT** |    8     |  0   |
| **SAB** |    9     |  0   |
| **CAR** |    7     |  0   |

## Combate

> [!NOTE] Tiradas de Instintos (salvaciones)
> Cuando un enemigo usa un poder contra ti (veneno, fuego, parálisis...), el DJ te pedirá una tirada de Instintos: **1d20 + Ins + modificador del atributo relevante** (el DJ te dice cuál: CON para veneno, DES para esquivar, SAB para efectos mentales, etc.). Si igualas o superas la dificultad, resistes el efecto.

> [!NOTE] Curación
> - **Vendas** (fuera de combate): recuperas 1d4 PV. Máximo 1 vez entre combates.
> - **Descanso corto** (~1 hora): recuperas 1 DA de PV (sin mod. CON). Máx 1 entre descansos largos.
> - **Descanso largo** (noche entera): recuperas **todos** los PV y todo el Pod.

|         | Valor | Descripción |
| ------- | :---: | ----------- |
| **PV** | 29 | Puntos de Vida. A 0 caes incapacitado |
| **DEF** | 12 | Lo que tienen que sacar para golpearte (14 con Guardia Firme) |
| **Mov** | 9 | Metros que te mueves por asalto |
| **Atq** | +2 | Bonus a tus tiradas de ataque |
| **Ins** | +3 | Bonus para resistir efectos enemigos |
| **DA** | d10 | Dado que tiras al subir de nivel para ganar PV |

## Habilidades

> [!NOTE] Pruebas de habilidad
> Cuando intentas hacer algo que requiere pericia (sigilo, persuasión, orientarte...), el DJ te pide una prueba: **1d20 + tu puntuación en la habilidad relevante** ≥ dificultad. Si tienes ventaja, tiras 2d20 y te quedas el mejor.

|                   | Valor | Uso típico |
| ----------------- | :---: | ---------- |
| **Alerta** | 3 | Notar cosas, detectar emboscadas |
| **Comunicación** | 2 | Persuadir, intimidar, negociar |
| **Manipulación** | 1 | Cerraduras, trampas, pilotar |
| **Erudición** | 0 | Idiomas, leyendas, identificar |
| **Subterfugio** | 0 | Sigilo, ocultarse, disfrazarse |
| **Supervivencia** | 2 | Rastros, orientarse, forrajear |

## Talentos

- [[Constitución Demoníaca]] — +2 PV/nivel, ventaja vs veneno/enfermedad
- [[Cuernos]] — Embestida 1d6 (1d8 con carga 6m+ y derribo FUE 11+)
- [[Lucha Defensiva]] — +1 Atq y +1 DEF permanente
- [[Guardia Firme]] — +2 DEF mientras no te muevas este asalto

## Ataques

> [!NOTE] Tiradas de ataque
> Al atacar, primero hay que tirar 1d20 + Bonus (o 2d20 si tienes ventaja o desventaja). Si superas la defensa del enemigo (esto te lo dice el DJ), entonces tiras los dados de daño (que dependen del arma o ataque que utilices).

| Nombre              | Bonus | Daño   | Usos |
| ------------------- | :---: | :----: | :--: |
| Hacha de Batalla    |  +4   | 1d8+2  |  ∞   |
| Embestida (cuernos) |  +4   | 1d8+2  |  ∞ (1d8 solo con carga 6m+)  |
| Daga                |  +4   | 1d4+2  |  ∞   |
| Daga (lanzada)      |  +3   | 1d4+1  |  ∞   |

### 🏴‍☠️ Notas Juegos Piratas
- **Guardia Firme**: +2 DEF si no te mueves (DEF 14 total)
- **Embestida (cuernos)**: necesita 3 sub en línea recta → 1d8+2 + derribo (FUE 11+)
- **Mov**: 5 sub. Con Acelerar de Muisu: 8 sub
- **Tanque**: 29 PV, el más resistente del evento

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
| Hacha de Batalla    |   2    |
| Daga ×2             |   1    |
| Vendas (∞)          |   0    |

## Trasfondo

> [!NOTE] Uso del trasfondo
> Cuando una acción esté relacionada con tu trasfondo, ganas **+2** a la tirada. Si es muy relevante, el DJ puede darte **ventaja**.

Último superviviente de un clan Oni exterminado por el Gobierno Mundial.

## Bounty

**฿12.000.000**

Superviviente de un clan Oni proscrito. Resistencia armada contra fuerzas del Gobierno Mundial. Múltiples enfrentamientos con marines en islas del Grand Line.

## Notas

- **Objetivo**: Encontrar un lugar donde los Oni puedan vivir sin ser temidos
- **Concepto**: Muro inamovible. Se planta, levanta el hacha y dice "por aquí no pasáis". Estoico, observador, pocas palabras.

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
