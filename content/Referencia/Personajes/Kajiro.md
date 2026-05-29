---
tipo: personaje
nombre: Kajiro
jugador: Madri
raza: Mink
clase: Luchador
nivel: 3
fue: 18
des: 15
con: 15
int: 7
sab: 9
car: 8
pvMax: 23
pvActual: 23
defensa: 11
movimiento: 12
ataques:
  - nombre: "Nodachi"
    bonus: 4
    daño: "1d10+3"
  - nombre: "Daga"
    bonus: 3
    daño: "1d4+2"
  - nombre: "Daga (lanzada)"
    bonus: 2
    daño: "1d4+1"
---

# 🏴‍☠️ Kajiro

![[Pictures/kajiro.png]]

> **Jugador:** Madri
> **Rol:** Luchador CaC de daño puro (espadachín)

## Ficha de Personaje

| Nombre |    Raza    |          Clase           | Nivel |
| :----: | :--------: | :----------------------: | :---: |
| Kajiro | [[Mink]]   | [[Luchador]] (Espadachín) |   3   |

## Atributos

> [!NOTE] Atributos y modificadores
> Cada atributo tiene un **modificador** que se usa en las tiradas. El modificador depende del valor: 6 o menos = -1, 7-14 = 0, 15-17 = +1, 18 = +2. Cuando el DJ pide una "prueba de FUERZA" o "prueba de DESTREZA", tiras **1d20 + el modificador del atributo** y tienes que igualar o superar la dificultad que te diga el DJ.

|         | Atributo | mod. |
| :-----: | :------: | :--: |
| **FUE** |    18    |  +2  |
| **DES** |    15    |  +1  |
| **CON** |    15    |  +1  |
| **INT** |    7     |  0   |
| **SAB** |    9     |  0   |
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
| **PV** | 22 | Puntos de Vida. A 0 caes incapacitado |
| **DEF** | 11 | Lo que tienen que sacar para golpearte |
| **Mov** | 12 | Metros que te mueves por asalto |
| **Atq** | +1 | Bonus a tus tiradas de ataque |
| **Ins** | +3 | Bonus para resistir efectos enemigos |
| **DA** | d10 | Dado que tiras al subir de nivel para ganar PV |

## Habilidades

> [!NOTE] Pruebas de habilidad
> Cuando intentas hacer algo que requiere pericia (sigilo, persuasión, orientarte...), el DJ te pide una prueba: **1d20 + tu puntuación en la habilidad relevante** ≥ dificultad. Si tienes ventaja, tiras 2d20 y te quedas el mejor.

|                   | Valor | Uso típico |
| ----------------- | :---: | ---------- |
| **Alerta** | 3 | Notar cosas, detectar emboscadas |
| **Comunicación** | 1 | Persuadir, intimidar, negociar |
| **Manipulación** | 0 | Cerraduras, trampas, pilotar |
| **Erudición** | 0 | Idiomas, leyendas, identificar |
| **Subterfugio** | 2 | Sigilo, ocultarse, disfrazarse |
| **Supervivencia** | 2 | Rastros, orientarse, forrajear |

## Talentos

- [[Electro]] — +1d4 eléctrico, 2 usos/combate
- [[Forma Sulong]] — Bajo luna llena: +2 Atq, +2 daño, +6 Mov. SAB 14+ para controlar
- [[Lucha a Dos Manos]] — +1 Atq y +1 daño con armas a dos manos
- [[Sentidos Agudos]] — Ventaja Alerta (vista/oído)

## Ataques

> [!NOTE] Tiradas de ataque
> Al atacar, primero hay que tirar 1d20 + Bonus (o 2d20 si tienes ventaja o desventaja). Si superas la defensa del enemigo (esto te lo dice el DJ), entonces tiras los dados de daño (que dependen del arma o ataque que utilices).

| Nombre             | Bonus | Daño   | Usos |
| ------------------ | :---: | :----: | :--: |
| Nodachi (2 manos)  |  +4   | 1d10+3 |  ∞   |
| Daga               |  +3   | 1d4+2  |  ∞   |
| Daga (lanzada)     |  +2   | 1d4+1  |  ∞   |

### 🏴‍☠️ Notas Juegos Piratas
- **Electro**: +1d4 eléctrico, 2 usos. Se recupera al respawnear
- **Nodachi**: 1d10+3 (+4 Atq). CaC adyacente
- **Mov**: 6 sub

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
| Nodachi             |   2    |
| Daga                |  0.5   |
| Vendas (∞)          |   0    |

## Trasfondo

> [!NOTE] Uso del trasfondo
> Cuando una acción esté relacionada con tu trasfondo, ganas **+2** a la tirada. Si es muy relevante, el DJ puede darte **ventaja**.

Guardaespaldas de un noble afiliado al Gobierno Mundial incompetente y narcisista, hasta que cometió magnicidio.

## Bounty

**฿20.000.000**

Asesinato de un noble afiliado al Gobierno Mundial. Traición a su señor. Buscado vivo o muerto.

## Notas

- **Objetivo**: Redención — cree que lo que hizo fue necesario pero no justo. Busca expiar su crimen.
- **Concepto**: Tigre blanco noble y letal. Guardaespaldas leal que llegó a su límite tras años sirviendo a un gobernante narcisista e incompetente.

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
