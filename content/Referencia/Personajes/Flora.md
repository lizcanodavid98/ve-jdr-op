---
tipo: personaje
nombre: Flora
jugador: Maria S.
raza: Humano
clase: Usuario de Fruta
nivel: 3
fue: 6
des: 15
con: 9
int: 18
sab: 9
car: 15
pvMax: 14
pvActual: 14
defensa: 11
movimiento: 12
ataques:
  - nombre: "Latigazo de Liana"
    bonus: 0
    daño: "1d6+1"
    usos: 6
  - nombre: "Bastón"
    bonus: 0
    daño: "1d6"
---

# 🏴‍☠️ Flora "El Hada de la Naturaleza"

![[Pictures/flora.png]]

> **Jugadora:** Maria S.
> **Rol:** Médica / controladora de área (estados y terreno)

## Ficha de Personaje

| Nombre |    Raza    |                   Clase                    | Nivel |
| :----: | :--------: | :----------------------------------------: | :---: |
| Flora  | [[Humano]] | [[Usuario de Fruta]] (UdF) - [[Paramecia]] | UdF 3 |

## Atributos

> [!NOTE] Atributos y modificadores
> Cada atributo tiene un **modificador** que se usa en las tiradas. El modificador depende del valor: 6 o menos = -1, 7-14 = 0, 15-17 = +1, 18 = +2. Cuando el DJ pide una "prueba de FUERZA" o "prueba de DESTREZA", tiras **1d20 + el modificador del atributo** y tienes que igualar o superar la dificultad que te diga el DJ.

|         | Atributo | mod. |
| :-----: | :------: | :--: |
| **FUE** |    6     |  -1  |
| **DES** |    15    |  +1  |
| **CON** |    9     |  0   |
| **INT** |    18    |  +2  |
| **SAB** |    9     |  0   |
| **CAR** |    15    |  +1  |

## Combate

> [!NOTE] Tiradas de Instintos (salvaciones)
> Cuando un enemigo usa un poder contra ti (veneno, fuego, parálisis...), el DJ te pedirá una tirada de Instintos: **1d20 + Ins + modificador del atributo relevante** (el DJ te dice cuál: CON para veneno, DES para esquivar, SAB para efectos mentales, etc.). Si igualas o superas la dificultad, resistes el efecto.

> [!NOTE] Curación
> - **Vendas** (fuera de combate): recuperas 1d4 PV. Máximo 1 vez entre combates.
> - **Descanso corto** (~1 hora): recuperas 1 DA de PV (sin mod. CON). Máx 1 entre descansos largos.
> - **Descanso largo** (noche entera): recuperas **todos** los PV y todo el Pod.

|         | Valor | Descripción |
| ------- | :---: | ----------- |
| **PV** | 15 | Puntos de Vida. A 0 caes incapacitado |
| **DEF** | 11 | Lo que tienen que sacar para golpearte |
| **Mov** | 12 | Metros que te mueves por asalto |
| **Pod** | 6 | Puntos de Poder (poderes de fruta) |
| **Atq** | +0 | Bonus a tus tiradas de ataque |
| **Ins** | +3 | Bonus para resistir efectos enemigos |
| **DA** | d6 | Dado que tiras al subir de nivel para ganar PV |

## Habilidades

> [!NOTE] Pruebas de habilidad
> Cuando intentas hacer algo que requiere pericia (sigilo, persuasión, orientarte...), el DJ te pide una prueba: **1d20 + tu puntuación en la habilidad relevante** ≥ dificultad. Si tienes ventaja, tiras 2d20 y te quedas el mejor.

|                   | Valor | Uso típico |
| ----------------- | :---: | ---------- |
| **Alerta** | 2 | Notar cosas, detectar emboscadas |
| **Comunicación** | 3 | Persuadir, intimidar, negociar |
| **Manipulación** | 0 | Cerraduras, trampas, pilotar |
| **Erudición** | 2 | Idiomas, leyendas, identificar |
| **Subterfugio** | 0 | Sigilo, ocultarse, disfrazarse |
| **Supervivencia** | 1 | Rastros, orientarse, forrajear |

## Talentos

- [[Polivalente]] → [[Voz de la Naturaleza]] — Ventaja Supervivencia/Alerta en vegetación. +1 mod. DES en vegetación. Comunicarse con plantas
- [[Adaptable]] — +1 Instintos (ya incluido)
- [[Fruta Paramecia]] (Shoku Shoku no Mi — Fruta de la Vegetación) - Ver Técnicas de Fruta
- [[Medicina]] — Vendas curan 1d6. Puede curar en combate (gasta turno, 1 vez por aliado y combate)

## Ataques

> [!NOTE] Tiradas de ataque
> Al atacar, primero hay que tirar 1d20 + Bonus (o 2d20 si tienes ventaja o desventaja). Si superas la defensa del enemigo (esto te lo dice el DJ), entonces tiras los dados de daño (que dependen del arma o ataque que utilices).

| Nombre            | Bonus | Daño  | Usos |
| ----------------- | :---: | :---: | :--: |
| Latigazo de Liana |  +1   | 1d6+1 | Pod  |
| Bastón            |  -1   |  1d6  |  ∞   |

## Técnicas de Fruta (Shoku Shoku no Mi)

| Técnica                 | Coste  |      Daño      | Efecto |
| ----------------------- | :----: | :------------: | ------ |
| **Hojas curativas**     | Gratis |       -        | Hojas enormes que usa como vendas |
| **Latigazo de Liana**   | 1 Pod  | 1d6 + mod. DES | Alcance 5 sub |
| **Enredadera**          | 1 Pod  |   1d4/turno    | Al impactar: Enredado (no se mueve, 1d4 dmg/turno, FUE 13+ para liberarse) |
| **Esporas Somníferas**  | 2 Pod  |       -        | Lanzar 5 sub, radio 2 sub. Ins CON 13+ o Dormido. Si supera: Ins CON 18+ o Aletargado |
| **Escudo de Corteza**   | 1 Pod  |       -        | Reacción: reduce daño a aliado adyacente en 1d6 |
| **Crecimiento Salvaje** | 2 Pod  |       -        | Lanzar 5 sub. Terreno difícil radio 2 sub (3 asaltos) O muro 3 sub largo (10 PV, permanente) |
| **Enchantix**           | 3 Pod  |       -        | Acción libre. Volar, +2 DEF, +1 a todo, +5 PV temp. Dura 3 asaltos |

### 🏴‍☠️ Notas Juegos Piratas
- **Medicina**: cura 1d6 a aliado adyacente, gasta turno. 1 vez por aliado hasta respawnear
- **Mov**: 6 sub (tierra). Enchantix: vuelo (mismas reglas de vuelo: -2 DEF, 2 sub para mantenerse)
- **Crecimiento (muro)**: bloquea línea de visión totalmente. 10 PV, destruible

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

| Equipo                                     | Bultos |
| ------------------------------------------ | ------ |
| Bastón de madera                           | 1      |
| Kit de herbalismo (herramientas de oficio) | 2      |
| Vendas (∞)                                 | 0      |

## Trasfondo

> [!NOTE] Uso del trasfondo
> Cuando una acción esté relacionada con tu trasfondo, ganas **+2** a la tirada. Si es muy relevante, el DJ puede darte **ventaja**.

Herbalista de una isla de primavera eterna que buscaba plantas raras cuando comió una fruta extraña.

## Bounty

**฿18.000.000**

Colaboración con los eruditos de Ohara. Posesión de conocimiento prohibido sobre especies vegetales del Siglo Vacío. Usuaria de Fruta del Diablo.

## Notas

- **Objetivo**: Catalogar todas las especies de plantas del mundo entero
- **Conexión Ohara**: Los eruditos la contactaron por sus conocimientos sobre especies vegetales antiguas que aparecen en los Poneglyphs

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
