---
tipo: personaje
nombre: Muisu D Ao
jugador: David
raza: Humano
clase: Luchador/Usuario de Fruta
nivel: 3
fue: 15
des: 16
con: 10
int: 18
sab: 7
car: 6
pvMax: 20
pvActual: 20
defensa: 11
movimiento: 12
ataques:
  - nombre: "Puñetazo"
    bonus: 2
    daño: "1d6+1"
  - nombre: "Daga"
    bonus: 1
    daño: "1d4+1"
  - nombre: "Daga (lanzada)"
    bonus: 1
    daño: "1d4+1"
  - nombre: "Golpe Acelerado"
    bonus: 2
    daño: "2d6+1"
    usos: 4
---

# 🏴‍☠️ Muisu D Ao

> **Jugador:** David
> **Rol:** Luchador CaC rápido / debuffer

## Ficha de Personaje

| Nombre     |    Raza    |                    Clase                     | Nivel |
| :--------: | :--------: | :------------------------------------------: | :---: |
| Muisu D Ao | [[Humano]] | [[Luchador]] 1 / [[Usuario de Fruta]] (UdF) 2 | 3     |

## Atributos

> [!NOTE] Atributos y modificadores
> Cada atributo tiene un **modificador** que se usa en las tiradas. El modificador depende del valor: 6 o menos = -1, 7-14 = 0, 15-17 = +1, 18 = +2. Cuando el DJ pide una "prueba de FUERZA" o "prueba de DESTREZA", tiras **1d20 + el modificador del atributo** y tienes que igualar o superar la dificultad que te diga el DJ.

|         | Atributo | mod. |
| :-----: | :------: | :--: |
| **FUE** |    15    |  +1  |
| **DES** |    16    |  +1  |
| **CON** |    10    |  0   |
| **INT** |    18    |  +2  |
| **SAB** |    7     |  0   |
| **CAR** |    6     |  -1  |

## Combate

> [!NOTE] Tiradas de Instintos (salvaciones)
> Cuando un enemigo usa un poder contra ti (veneno, fuego, parálisis...), el DJ te pedirá una tirada de Instintos: **1d20 + Ins + modificador del atributo relevante** (el DJ te dice cuál: CON para veneno, DES para esquivar, SAB para efectos mentales, etc.). Si igualas o superas la dificultad, resistes el efecto.

> [!NOTE] Curación
> - **Vendas** (fuera de combate): recuperas 1d4 PV. Máximo 1 vez entre combates.
> - **Descanso corto** (~1 hora): recuperas 1 DA de PV (sin mod. CON). Máx 1 entre descansos largos.
> - **Descanso largo** (noche entera): recuperas **todos** los PV y todo el Pod.

|         | Combate |
| ------- | :-----: |
| **PV**  |   20    |
| **DEF** |   11    |
| **Mov** |   12    |
| **Pod** |    4    |
| **Atq** |   +0    |
| **Ins** |   +3    |
| **DA**  | d10/d6  |

## Habilidades

> [!NOTE] Pruebas de habilidad
> Cuando intentas hacer algo que requiere pericia (sigilo, persuasión, orientarte...), el DJ te pide una prueba: **1d20 + tu puntuación en la habilidad relevante** ≥ dificultad. Si tienes ventaja, tiras 2d20 y te quedas el mejor.

|                   | Habilidades |
| ----------------- | :---------: |
| **Alerta**        |      2      |
| **Comunicación**  |      0      |
| **Manipulación**  |      1      |
| **Erudición**     |      0      |
| **Subterfugio**   |      3      |
| **Supervivencia** |      2      |

## Talentos

- [[Polivalente]] → [[Acróbata]] — Ventaja DES esquivar/saltar/trepar, terreno difícil sin penalización
- [[Adaptable]] — +1 Instintos (ya incluido)
- [[Artes Marciales]] — Sin arma 1d6, +1 Atq sin arma
- [[Emboscar]] — Ventaja Subterfugio, +1d6 daño a desprevenidos
- [[Fruta Paramecia]] (Soku Soku no Mi - Fruta de la Velocidad)

## Ataques

> [!NOTE] Tiradas de ataque
> Al atacar, primero hay que tirar 1d20 + Bonus (o 2d20 si tienes ventaja o desventaja). Si superas la defensa del enemigo (esto te lo dice el DJ), entonces tiras los dados de daño (que dependen del arma o ataque que utilices).

| Nombre          | Bonus | Daño   | Usos |
| --------------- | :---: | :----: | :--: |
| Puñetazo        |  +2   | 1d6+1  |  ∞   |
| Daga            |  +1   | 1d4+1  |  ∞   |
| Daga (lanzada)  |  +1   | 1d4+1  |  ∞   |
| Golpe Acelerado |  +2   | 2d6+1  |  4   |

## Técnicas de Fruta (Soku Soku no Mi)

| Técnica             | Coste | Daño | Efecto                                                                                              |                                     Aclaración                                      |
| ------------------- | :---: | :--: | --------------------------------------------------------------------------------------------------- | :---------------------------------------------------------------------------------: |
| **Acelerar**        | 1 Pod |  -   | Libre. Tú o aliado tocado: [[Acelerado]] (+6 Mov, +1 mod. DES hasta el final de su siguiente turno) |                                          -                                          |
| **Golpe Acelerado** | 1 Pod | +1d6 | +1d6 daño a un ataque CaC                                                                           |                                          -                                          |
| **Freno**           | 1 Pod |  -   | Al impactar, aplica [[Frenado]] (-1 Atq, -1 DEF, -1 daño, ½ Mov, 1 asalto)                          |             Automático al impactar, sin tirada de salvación del enemigo             |
| **Congelar**        | 2 Pod |  -   | Al impactar, Ins DES 12+ o [[Inmovilizado]]. Si supera → [[Frenado]]                                | Enemigo tiene que superar prueba de DESTREZA 12+ o queda [[Inmovilizado]]. Si la supera, queda [[Frenado]] igualmente |

## Equipo

> [!NOTE] Carga
> Puedes cargar tantos **bultos** como tu puntuación de FUE. Si te pasas → sobrecargado (desventaja en ataques y pruebas de movimiento).

| Equipo              | Bultos |
| ------------------- | :----: |
| Daga ×2             |   1    |
| Mochila             |   0    |
| Raciones de viaje ×7 |  3.5  |
| Vendas ×4           |   2    |
| Cuerda (15m)        |   1    |
| Antorcha ×3         |  1.5   |
| Yesca y pedernal    |  0.5   |
| 9.247 ฿             |   0    |

## Trasfondo

> [!NOTE] Uso del trasfondo
> Cuando una acción esté relacionada con tu trasfondo, ganas **+2** a la tirada. Si es muy relevante, el DJ puede darte **ventaja**.

Huérfano de Sabaody que aprendió a vivir solo en las calles. Robó la fruta a un Tenryubito y ahora es buscado por la marina.

## Bounty

**฿32.000.000**

Robo a un Dragón Celestial en Sabaody + fuga con agresión a marines + fechorías varias.

## Notas

- **Objetivo**: Ser tan rápido que nadie pueda atraparlo nunca más
- **Multiclase**: Luchador 1 / Usuario de Fruta 2
- Tiene las habilidades sociales de un perro sarnoso. 
