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
pvMax: 15
pvActual: 15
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

| Técnica                 | Coste  |      Daño      | Efecto                                                                                                          |                                                                              Aclaración                                                                              |
| ----------------------- | :----: | :------------: | --------------------------------------------------------------------------------------------------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------: |
| **Hojas curativas**     | Gratis |       -        | Puede hacer crecer hojas enormes de sus manos que usa como vendas.                                              |                                                                                  -                                                                                   |
| **Latigazo de Liana**   | 1 Pod  | 1d6 + mod. DES | Ataque a distancia (10m), 1d6 + mod. DES                                                                        |                                                                                  -                                                                                   |
| **Enredadera**          | 1 Pod  |   1d4/turno    | Al impactar, aplica [[Enredado]] (no se mueve, 1d4 daño/turno, FUE 10+nivel UdF para liberarse)                 |                                                            Enemigo tiene que superar prueba de FUERZA 13+                                                            |
| **Esporas Somníferas**  | 2 Pod  |       -        | Área 6m. Ins CON 10+nivel UdF o [[Dormido]]. Si supera: [[Aletargado]] 1 asalto salvo Ins CON 15+nivel UdF      | Enemigo tiene que superar prueba de CONSTITUCION 13+ o se queda [[Dormido]]. Si supera la tirada, tiene que superar prueba de CONSITUCION 18+ o queda [[Aletargado]] |
| **Escudo de Corteza**   | 1 Pod  |       -        | Reacción: reduce daño a un aliado adyacente en 1d6                                                              |                                                    Es una reacción (se puede usar cuando es el turno del enemigo)                                                    |
| **Crecimiento Salvaje** | 2 Pod  |       -        | Crea [[Terreno Difícil]] en área 6m, o muro/puente de vegetación (estructuras en general)                       |                                                                                  -                                                                                   |
| **Enchantix**           | 3 Pod  |       -        | Acción libre. Le crecen alas de hada: volar (Mov 9), +2 DEF, +1 a todas las tiradas, +5 PV temp. Dura 3 asaltos |                                                 Todos los bonus duran hasta que acabe la transformación (3 asaltos)                                                  |

## Equipo

> [!NOTE] Carga
> Puedes cargar tantos **bultos** como tu puntuación de FUE. Si te pasas → sobrecargado (desventaja en ataques y pruebas de movimiento).

| Equipo                                     | Bultos |
| ------------------------------------------ | ------ |
| Bastón de madera                           | 1      |
| Mochila                                    | 0      |
| Kit de herbalismo (herramientas de oficio) | 2      |
| Raciones de viaje x4                       | 2      |
| Yesca y pedernal                           | 0.5    |
| 7.150 ฿                                    | 0      |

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
