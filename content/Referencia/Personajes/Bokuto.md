---
tipo: personaje
nombre: Bokuto
jugador: Rivas
raza: Humano
clase: Usuario de Fruta
nivel: 3
fue: 7
des: 18
con: 11
int: 18
sab: 8
car: 10
pvMax: 14
pvActual: 14
defensa: 12
movimiento: 15
ataques:
  - nombre: "Killer Serve"
    bonus: 2
    daño: "1d8"
    usos: 6
  - nombre: "Remate"
    bonus: 2
    daño: "1d8"
  - nombre: "Daga"
    bonus: 0
    daño: "1d4"
---

# 🏴‍☠️ Bokuto

![[Pictures/bokuto.png]]

> **Jugador:** Rivas
> **Rol:** Protector de equipo / daño condicional (combos de voleibol)

## Ficha de Personaje

| Nombre |    Raza    |                   Clase                    | Nivel |
| :----: | :--------: | :----------------------------------------: | :---: |
| Bokuto | [[Humano]] | [[Usuario de Fruta]] (UdF) - [[Paramecia]] | UdF 3 |

## Atributos

> [!NOTE] Atributos y modificadores
> Cada atributo tiene un **modificador** que se usa en las tiradas. El modificador depende del valor: 6 o menos = -1, 7-14 = 0, 15-17 = +1, 18 = +2. Cuando el DJ pide una "prueba de FUERZA" o "prueba de DESTREZA", tiras **1d20 + el modificador del atributo** y tienes que igualar o superar la dificultad que te diga el DJ.

|         | Atributo | mod. |
| :-----: | :------: | :--: |
| **FUE** |    7     |  0   |
| **DES** |    18    |  +2  |
| **CON** |    11    |  0   |
| **INT** |    18    |  +2  |
| **SAB** |    8     |  0   |
| **CAR** |    10    |  0   |

## Combate

> [!NOTE] Tiradas de Instintos (salvaciones)
> Cuando un enemigo usa un poder contra ti (veneno, fuego, parálisis...), el DJ te pedirá una tirada de Instintos: **1d20 + Ins + modificador del atributo relevante** (el DJ te dice cuál: CON para veneno, DES para esquivar, SAB para efectos mentales, etc.). Si igualas o superar la dificultad, resistes el efecto.

> [!NOTE] Curación
> - **Vendas** (fuera de combate): recuperas 1d4 PV. Máximo 1 vez entre combates.
> - **Descanso corto** (~1 hora): recuperas 1 DA de PV (sin mod. CON). Máx 1 entre descansos largos.
> - **Descanso largo** (noche entera): recuperas **todos** los PV y todo el Pod.

|         | Valor | Descripción |
| ------- | :---: | ----------- |
| **PV** | 15 | Puntos de Vida. A 0 caes incapacitado |
| **DEF** | 12 | Lo que tienen que sacar para golpearte |
| **Mov** | 15 | Metros que te mueves por asalto (12 + 3 Velocidad Extrema) |
| **Pod** | 6 | Puntos de Poder (poderes de fruta) |
| **Atq** | +0 | Bonus a tus tiradas de ataque |
| **Ins** | +3 | Bonus para resistir efectos enemigos |
| **DA** | d6 | Dado que tiras al subir de nivel para ganar PV |

## Habilidades

> [!NOTE] Pruebas de habilidad
> Cuando intentas hacer algo que requiere pericia (sigilo, persuasión, orientarte...), el DJ te pide una prueba: **1d20 + tu puntuación en la habilidad relevante** ≥ dificultad. Si tienes ventaja, tiras 2d20 y te quedas el mejor.

|                   | Valor | Uso típico |
| ----------------- | :---: | ---------- |
| **Alerta** | 1 | Notar cosas, detectar emboscadas |
| **Comunicación** | 2 | Persuadir, intimidar, negociar |
| **Manipulación** | 3 | Cerraduras, trampas, pilotar |
| **Erudición** | 1 | Idiomas, leyendas, identificar |
| **Subterfugio** | 0 | Sigilo, ocultarse, disfrazarse |
| **Supervivencia** | 1 | Rastros, orientarse, forrajear |

## Talentos

- [[Polivalente]] → [[Acróbata]] — Ventaja DES esquivar/saltar/trepar, terreno difícil sin penalización
- [[Adaptable]] — +1 Instintos (ya incluido)
- [[Fruta Paramecia]] (Bōru Bōru no Mi — Fruta de la Pelota)
- [[Velocidad Extrema]] — +3 Mov (ya incluido), actuar primero 1/combate

## Ataques

> [!NOTE] Tiradas de ataque
> Al atacar, primero hay que tirar 1d20 + Bonus (o 2d20 si tienes ventaja o desventaja). Si superas la defensa del enemigo (esto te lo dice el DJ), entonces tiras los dados de daño (que dependen del arma o ataque que utilices).

| Nombre        | Bonus | Daño | Usos |
| ------------- | :---: | :--: | :--: |
| Killer Serve  |  +2   | 1d8  | Pod  |
| Saque Flotante|  +2   | 1d4  | Pod  |
| Remate        |  +2   | 1d8+Momentum | ∞ (requiere rally) |
| Tip           |  +2   | 1d4  | ∞ (requiere rally) |
| Setter Dump   |  +2   | 1d4  | ∞ (requiere rally) |
| Daga          |  +2   | 1d4+2  | ∞ |

## Técnicas de Fruta (Bōru Bōru no Mi)

> Crea y controla pelotas de energía cinética — contornos invisibles que se manifiestan como ondas de impacto al golpear.

### Mecánica: El Rally

- **Primer turno**: siempre Saque (Flotante o Killer). Cuesta 1 Pod.
- **No repetir** la última acción usada.
- **1 reacción por asalto** (salvo combos pagados).
- Cada acción exitosa: **+1 Momentum** (máx +5).
- **Pelota cae** si: pifia (1 natural), falla reacción, no actúa en su turno, queda incapacitado → Momentum a 0.

### Pasiva: Chance Bōru

- Enemigo **no puede moverse** → tiradas automáticas (impactan sin tirar)
- Enemigo con **movimiento reducido** → tiradas con ventaja
- Enemigo **Acelerado** → tiradas con desventaja
- **1 Pod** → reintentar una tirada fallida

### Acciones de Voleibol

| Acción | Tipo | Efecto | Tirada |
|--------|------|--------|--------|
| **Saque Flotante** | Ataque (turno) | 1d4 daño. Ventaja en siguiente acción contra ese objetivo | Atq vs DEF. Fallo = pelota cae |
| **Killer Serve** | Ataque (turno) | 1d8 daño. Si mata → devuelve el Pod gastado | Atq vs DEF. Fallo = pelota cae |
| **Recepción** | Reacción (CaC) | Reduce daño a un **aliado adyacente** en 1d6+mod.DES | DES ≥ Atq enemigo. Fallo = pelota cae |
| **Bloqueo** | Reacción (distancia) | Reduce daño a un **aliado adyacente** en 1d6+mod.DES | DES ≥ Atq enemigo. Fallo = pelota cae |
| **Diving Save** | Reacción (cualquiera) | Esquiva totalmente un ataque contra sí mismo + se mueve 3m | DES ≥ Atq enemigo. Fallo = pelota cae |
| **Colocación** | Apoyo (turno) | Aliado gana +1d6 a su próximo ataque | Automático |
| **Remate** | Ataque (turno) | 1d8 + Momentum | Atq vs DEF |
| **Dejada** | Ataque (turno) | 1d4 + aplica [[Frenado]] | Atq vs DEF |
| **Finta del Colocador** | Ataque (turno) | 1d4 + Ins SAB (10+Momentum) o [[Confuso]] 1 asalto | Atq vs DEF |

> Todos los ataques son a distancia: sumar mod.DES (+2) al ataque y al daño. El Remate **consume** todo el Momentum acumulado (vuelve a 0 tras el ataque).

### Combos pagados (+1 Pod — 2 acciones en el mismo asalto)

| Nombre | Acciones | Efecto |
|--------|----------|--------|
| **Funnel Blocking** | Bloqueo + Recepción | 2 reacciones: protege aliado de 1 distancia + 1 CaC |
| **Rolling Thunder** | Diving Save + Dejada | Esquiva + contraataca con Dejada al enemigo que le atacó |
| **One Man Army** | Colocación + Remate | Se coloca a sí mismo: Remate gana +1d6 |
| **Overhand Pass** | Recepción + Colocación | Reduce daño CaC a aliado + coloca para ese aliado (+1d6) |
| **Guardian Deity** | Bloqueo + Diving Save | Bloquea proyectil (reduce daño a aliado) + esquiva otro ataque + se mueve 3m |

### Combos naturales (gratis — secuencia en turnos consecutivos)

| Nombre | Secuencia | Bonus |
|--------|-----------|-------|
| **Perfect Receive** | Recepción → Colocación → Remate | Remate hace daño **×2** (el +1d6 del Set no se suma; el ×2 lo reemplaza) |
| **Stuff Block** | Bloqueo → Recepción → Finta del Colocador | Finta del Colocador aplica **[[Aturdido]]** (en vez de Confuso) |

<!-- PAGE BREAK -->

### Ultimate

| Nombre | Requisito | Coste | Efecto |
|--------|-----------|:-----:|--------|
| **Total Defense to Full Offense** | Momentum 5 + Funnel Blocking exitoso ese asalto | +1 Pod (One Man Army) | Colocación + Remate. Daño = **(1d8 + 1d6 + Momentum) × 3**. Ignora defensas. Resetea Momentum a 0 |

### 🏴‍☠️ Notas Juegos Piratas
- **Ataques de voleibol**: alcance 6 sub
- **Reacciones**: 1 gratis/asalto. Combo (+1 Pod): 2 reacciones. Tirada: DES vs Atq rival
- **Mov**: 8 sub. Velocidad Extrema: actuar primero 1/minijuego
- **Diving Save**: se mueve 1 sub al esquivar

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

| Equipo              | Bultos |
| ------------------- | :----: |
| Daga                |  0.5   |
| Vendas (∞)          |   0    |

## Trasfondo

> [!NOTE] Uso del trasfondo
> Cuando una acción esté relacionada con tu trasfondo, ganas **+2** a la tirada. Si es muy relevante, el DJ puede darte **ventaja**.

Ex-gladiador del Coliseo de Dressrosa que luchaba por su libertad. Huyó cuando cayó Doflamingo.

## Bounty

**฿15.000.000**

Ex-gladiador del Coliseo de Dressrosa. Asociación con la organización de Doflamingo. Fuga tras la caída del Shichibukai.

## Notas

- **Objetivo**: Encontrar y retar a los luchadores más fuertes del mundo
- **Concepto**: Jugador de voleibol sobrenatural. Crea pelotas de energía cinética y mantiene un "rally" de combate encadenando acciones de voleibol. Protege a sus aliados y acumula Momentum para remates devastadores.
- **Velocidad Extrema**: puede actuar primero 1/combate (interrumpe orden de iniciativa).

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
| Momentum | Acciones exitosas acumuladas en el rally (máx 5) |
