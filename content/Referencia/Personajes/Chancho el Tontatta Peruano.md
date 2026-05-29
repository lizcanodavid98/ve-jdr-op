---
tipo: personaje
nombre: Chancho el Tontatta Peruano
jugador: Mario
raza: Tontatta
clase: Luchador
nivel: 3
fue: 18
des: 15
con: 15
int: 6
sab: 8
car: 10
pvMax: 23
pvActual: 23
defensa: 11
movimiento: 15
ataques:
  - nombre: Hacha de Batalla (2 manos)
    bonus: 4
    daño: 1d8+3
  - nombre: Daga
    bonus: 3
    daño: 1d4+2
  - nombre: Daga (lanzada)
    bonus: 2
    daño: 1d4+1
---

# 🏴‍☠️ Chancho el Tontatta Peruano

![[Pictures/chancho.png]]

> **Jugador:** Mario
> **Rol:** Luchador CaC de daño explosivo

## Ficha de Personaje

|           Nombre            |     Raza     |            Clase             | Nivel |
| :-------------------------: | :----------: | :--------------------------: | :---: |
| Chancho el Tontatta Peruano | [[Tontatta]] | [[Luchador]] ([[Demoledor]]) |   3   |

## Atributos

> [!NOTE] Atributos y modificadores
> Cada atributo tiene un **modificador** que se usa en las tiradas. El modificador depende del valor: 6 o menos = -1, 7-14 = 0, 15-17 = +1, 18 = +2. Cuando el DJ pide una "prueba de FUERZA" o "prueba de DESTREZA", tiras **1d20 + el modificador del atributo** y tienes que igualar o superar la dificultad que te diga el DJ.

|         | Atributo | mod. |
| :-----: | :------: | :--: |
| **FUE** |    18    |  +2  |
| **DES** |    15    |  +1  |
| **CON** |    15    |  +1  |
| **INT** |    6     |  -1  |
| **SAB** |    8     |  0   |
| **CAR** |    10    |  0   |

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
| **DEF** | 11 | Lo que tienen que sacar para golpearte |
| **Mov** | 15 | Metros que te mueves por asalto |
| **Atq** | +1 | Bonus a tus tiradas de ataque |
| **Ins** | +3 | Bonus para resistir efectos enemigos |
| **DA** | d10 | Dado que tiras al subir de nivel para ganar PV |

## Habilidades

> [!NOTE] Pruebas de habilidad
> Cuando intentas hacer algo que requiere pericia (sigilo, persuasión, orientarte...), el DJ te pide una prueba: **1d20 + tu puntuación en la habilidad relevante** ≥ dificultad. Si tienes ventaja, tiras 2d20 y te quedas el mejor.

|                   | Valor | Uso típico |
| ----------------- | :---: | ---------- |
| **Alerta** | 2 | Notar cosas, detectar emboscadas |
| **Comunicación** | 1 | Persuadir, intimidar, negociar |
| **Manipulación** | 0 | Cerraduras, trampas, pilotar |
| **Erudición** | 0 | Idiomas, leyendas, identificar |
| **Subterfugio** | 3 | Sigilo, ocultarse, disfrazarse |
| **Supervivencia** | 2 | Rastros, orientarse, forrajear |

## Talentos

- [[Tamaño Diminuto]] — Ventaja Subterfugio para ocultarse. Desventaja enemiga a distancia. No puede usar armas grandes ni armaduras pesadas
- [[Fuerza Insólita]] — FUE normal pese al tamaño. Ventaja FUE si sorprende (1ª vez por enemigo)
- [[Lucha a Dos Manos]] — +1 Atq y +1 daño con armas a dos manos
- [[Ataques Múltiples]] — Al abatir un enemigo, ataque extra inmediato (máx extras/asalto = nivel)
- [[Flauta Terrorífica]] — Requiere estar oculto (Subterfugio exitoso). Todos en 10m (aliados incluidos) que no superen Alerta vs Subterfugio de Chancho → [[Sobresaltado por Chancho]] (desventaja DES, 1 asalto). Revela su posición al usarla. Usos ilimitados. Inmunes: criaturas que no pueden ser sorprendidas.
	- *"Un gran poder conlleva una gran responsabilidad"* - *Tío Ben*

## Ataques

> [!NOTE] Tiradas de ataque
> Al atacar, primero hay que tirar 1d20 + Bonus (o 2d20 si tienes ventaja o desventaja). Si superas la defensa del enemigo (esto te lo dice el DJ), entonces tiras los dados de daño (que dependen del arma o ataque que utilices).

| Nombre                   | Bonus | Daño   | Usos |
| ------------------------ | :---: | :----: | :--: |
| Hacha de Batalla (2 manos) | +4  | 1d8+3  |  ∞   |
| Daga                     |  +3   | 1d4+2  |  ∞   |
| Daga (lanzada)           |  +2   | 1d4+1  |  ∞   |

### 🏴‍☠️ Notas Juegos Piratas
- **Flauta Terrorífica**: oculto + flauta → todos en 5 sub radio: Alerta vs Subterfugio o Sobresaltado (desventaja DES, 1 asalto). Aliados incluidos
- **Emboscada**: Subterfugio vs Alerta → +1d6 daño
- **Mov**: 8 sub
- **Ataques Múltiples**: al abatir, ataque extra inmediato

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
| Flauta (horrible)   |  0.5   |
| Vendas (∞)          |   0    |

## Trasfondo

> [!NOTE] Uso del trasfondo
> Cuando una acción esté relacionada con tu trasfondo, ganas **+2** a la tirada. Si es muy relevante, el DJ puede darte **ventaja**.

Leñador en Green Bit que se subió a un barco mercante y ahora no sabe volver a casa.

## Bounty

**฿8.000.000**

Destrucción de propiedad pública reiterada. Resistencia a la autoridad (sin intención aparente). Peligrosidad física desproporcionada a su tamaño.

## Notas

- **Objetivo**: Volver a casa (no recuerda el nombre de la isla, solo sabrá que es su casa cuando llegue)
- La flauta suena como un gato pisado. Chancho cree que toca bien.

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
