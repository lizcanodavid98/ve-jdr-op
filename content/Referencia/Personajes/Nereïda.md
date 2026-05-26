---
tipo: personaje
nombre: Nereïda
jugador: Laura
raza: Tritón
clase: Especialista
nivel: 3
fue: 6
des: 15
con: 10
int: 8
sab: 15
car: 18
pvMax: 18
pvActual: 18
defensa: 11
movimiento: 12
ataques:
  - nombre: "Pistola de chispa"
    bonus: 2
    daño: "1d6+1"
  - nombre: "Daga"
    bonus: 0
    daño: "1d4-1"
  - nombre: "Daga (lanzada)"
    bonus: 2
    daño: "1d4+1"
---

# 🏴‍☠️ Nereïda

![[Pictures/nereida.png]]

> **Jugadora:** Laura
> **Rol:** Piloto / controladora (canto)

## Ficha de Personaje

|  Nombre  |    Raza     |          Clase           | Nivel |
| :------: | :---------: | :----------------------: | :---: |
| Nereïda  | [[Tritón]]  | [[Especialista]] (Música) |   3   |

## Atributos

> [!NOTE] Atributos y modificadores
> Cada atributo tiene un **modificador** que se usa en las tiradas. El modificador depende del valor: 6 o menos = -1, 7-14 = 0, 15-17 = +1, 18 = +2. Cuando el DJ pide una "prueba de FUERZA" o "prueba de DESTREZA", tiras **1d20 + el modificador del atributo** y tienes que igualar o superar la dificultad que te diga el DJ.

|         | Atributo | mod. |
| :-----: | :------: | :--: |
| **FUE** |    6     |  -1  |
| **DES** |    15    |  +1  |
| **CON** |    10    |  0   |
| **INT** |    8     |  0   |
| **SAB** |    15    |  +1  |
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
| **DEF** | 11 | Lo que tienen que sacar para golpearte |
| **Mov** | 12 (tierra) / 24 (agua) | Metros que te mueves por asalto |
| **Atq** | +1 | Bonus a tus tiradas de ataque |
| **Ins** | +2 | Bonus para resistir efectos enemigos |
| **DA** | d8 | Dado que tiras al subir de nivel para ganar PV |

## Habilidades

> [!NOTE] Pruebas de habilidad
> Cuando intentas hacer algo que requiere pericia (sigilo, persuasión, orientarte...), el DJ te pide una prueba: **1d20 + tu puntuación en la habilidad relevante** ≥ dificultad. Si tienes ventaja, tiras 2d20 y te quedas el mejor.

|                   | Valor | Uso típico |
| ----------------- | :---: | ---------- |
| **Alerta** | 1 | Notar cosas, detectar emboscadas |
| **Comunicación** | 4 | Persuadir, intimidar, negociar |
| **Manipulación** | 3 | Cerraduras, trampas, pilotar |
| **Erudición** | 0 | Idiomas, leyendas, identificar |
| **Subterfugio** | 0 | Sigilo, ocultarse, disfrazarse |
| **Supervivencia** | 1 | Rastros, orientarse, forrajear |

## Talentos

- [[Anfibio]] — Respirar bajo el agua indefinidamente. Mov 24 en agua
- [[Voz del Mar]] — Comunicarse con criaturas marinas (Comunicación 11+ peces, 14+ Reyes Marinos)
- [[Navegación]] — Pilotar usa Manipulación. +Manipulación al Mov en persecuciones. Maniobra+esquiva en el mismo asalto
- [[Música]] — 3 inspiraciones/descanso largo: acción libre, un aliado gana +1d6 a una tirada. Ventaja Comunicación al entretener
- [[Doble Personalidad]] — Talento único. Ver sección abajo

## Ataques

> [!NOTE] Tiradas de ataque
> Al atacar, primero hay que tirar 1d20 + Bonus (o 2d20 si tienes ventaja o desventaja). Si superas la defensa del enemigo (esto te lo dice el DJ), entonces tiras los dados de daño (que dependen del arma o ataque que utilices).

| Nombre            | Bonus | Daño   | Usos |
| ----------------- | :---: | :----: | :--: |
| Pistola de chispa |  +2   | 1d6+1  |  ∞ (recargar 1 asalto)  |
| Daga              |  +0   | 1d4-1  |  ∞   |
| Daga (lanzada)    |  +2   | 1d4+1  |  ∞   |

## Doble Personalidad

Nereïda tiene dos personalidades. El jugador elige cuál está activa y puede cambiar como acción libre (1 vez por asalto).

| Personalidad | Bonus |
|---|---|
| **Serena** (la buena) | Puede usar Inspiraciones y Canto de Sirena. Ventaja Comunicación (persuadir/calmar) |
| **Sombra** (la mala) | +1 Atq, +1 daño, +2 Subterfugio, ventaja Comunicación (mentir/intimidar). No puede usar Inspiraciones |

Ambas personalidades pueden usar el Canto de Sirena, pero solo Sombra puede cantar a volumen **Grito**.

## Canto de Sirena

Nereïda canta y elige un efecto. Mientras cante, los afectados permanecen bajo el estado. Gasta su turno cada asalto para mantenerlo.

| Aspecto | Detalle |
|---------|---------|
| **DC** | 15 (10 + mod. CAR + nivel Especialista) |
| **Resistir** | Ins SAB ≥ DC |
| **Mantener** | Gasta su turno cada asalto. Puede cambiar de efecto al mantener |
| **Se rompe** | Nereïda deja de cantar, recibe daño, o daño al afectado (solo Dormido) |
| **Inmunes** | Sordos, Haki de Observación |

### Volumen

| Volumen | Área | Restricción |
|---|---|---|
| **Susurro** | 1 objetivo adyacente (3m) | — |
| **Voz** | Todos los enemigos a 10m | — |
| **Grito** | Todos a 20m (**aliados incluidos**) | Solo personalidad Sombra |

### Efectos a elegir

| Efecto | Estado aplicado | Se rompe con daño al afectado |
|---|---|---|
| Dormir | [[Dormido]] — pierde turno, -4 DEF | ✅ Sí |
| Hipnotizar | [[Hipnotizado]] — pierde turno, -2 DEF, se acerca 3m | ❌ Solo si Nereïda para |
| Aterrorizar | [[Aterrorizado]] — -1 Atq, debe huir | ❌ Solo si Nereïda para |
| Enloquecer | [[Enloquecido]] — ataca al más cercano (aliado o enemigo) | ❌ Solo si Nereïda para |

## Equipo

> [!NOTE] Carga
> Puedes cargar tantos **bultos** como tu puntuación de FUE. Si te pasas → sobrecargado (desventaja en ataques y pruebas de movimiento).

| Equipo               | Bultos |
| -------------------- | :----: |
| Pistola de chispa    |   1    |
| Daga ×2              |   1    |
| Munición ×10         |  0.5   |
| Mochila              |   0    |
| Raciones de viaje ×5 |  2.5   |
| Vendas ×2            |   1    |
| 9.080 ฿              |   0    |

## Trasfondo

> [!NOTE] Uso del trasfondo
> Cuando una acción esté relacionada con tu trasfondo, ganas **+2** a la tirada. Si es muy relevante, el DJ puede darte **ventaja**.

Cantante en la Isla Gyojin. Siempre ha tenido dos voces en su cabeza — una dulce y una cruel. Huyó cuando la Sombra hizo algo imperdonable una noche.

## Bounty

**฿10.000.000**

Desorden público reiterado. Agresiones inexplicables. Huida de la justicia de la Isla Gyojin.

## Notas

- **Objetivo**: Aprender a convivir con sus dos personalidades (o elegir una)
- **Forma**: Piernas en tierra, cola en agua (cambia a voluntad)
- **Doble Personalidad**: El jugador controla ambas. Sombra es egoísta y agresiva pero no suicida — actúa por interés propio.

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
