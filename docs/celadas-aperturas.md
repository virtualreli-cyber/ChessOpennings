# Celadas, desvíos y trampas típicas por apertura (ChessOpennings)

Referencia completa y auditada con `chess.js` para las **32 aperturas** (**17 con Blancas · 15 con Negras**, **216 líneas teóricas**).
Cada celada está enlazada directamente al movimiento exacto donde ocurre dentro de su línea en el modal de **Explicaciones** y en el modo interactivo **Celadas de esta línea**.

> **Total verificado:** **32 aperturas** · **216 líneas** · **471 celadas/desvíos interactivos** · **1459 jugadas narradas paso a paso**.

### Índice de cobertura

- **Apertura Italiana**: 10 líneas · 30 celadas/desvíos
- **Apertura Española**: 10 líneas · 30 celadas/desvíos
- **Sistema Londres**: 10 líneas · 30 celadas/desvíos
- **Gambito de Dama**: 6 líneas · 22 celadas/desvíos
- **Apertura Escocesa**: 6 líneas · 12 celadas/desvíos
- **Apertura Inglesa**: 6 líneas · 12 celadas/desvíos
- **Apertura Catalana**: 6 líneas · 7 celadas/desvíos
- **Apertura Vienesa**: 6 líneas · 18 celadas/desvíos
- **Gambito de Rey**: 6 líneas · 7 celadas/desvíos
- **Apertura de los Cuatro Caballos**: 6 líneas · 12 celadas/desvíos
- **Apertura Reti**: 6 líneas · 12 celadas/desvíos
- **Ataque Trompowsky**: 6 líneas · 6 celadas/desvíos
- **Apertura del Alfil**: 6 líneas · 12 celadas/desvíos
- **Apertura Bird**: 6 líneas · 13 celadas/desvíos
- **Sistema Colle**: 6 líneas · 12 celadas/desvíos
- **Apertura Larsen**: 6 líneas · 12 celadas/desvíos
- **Ataque de Rey Indio**: 6 líneas · 6 celadas/desvíos
- **Defensa Caro-Kann**: 10 líneas · 20 celadas/desvíos
- **Defensa Siciliana**: 10 líneas · 31 celadas/desvíos
- **Defensa Francesa**: 10 líneas · 30 celadas/desvíos
- **Defensa Eslava**: 6 líneas · 18 celadas/desvíos
- **Defensa India de Rey**: 6 líneas · 6 celadas/desvíos
- **Defensa Nimzoindia**: 6 líneas · 12 celadas/desvíos
- **Defensa Escandinava**: 6 líneas · 12 celadas/desvíos
- **Defensa Petrov (Rusa)**: 6 líneas · 11 celadas/desvíos
- **Defensa Grünfeld**: 6 líneas · 12 celadas/desvíos
- **Defensa Pirc**: 6 líneas · 18 celadas/desvíos
- **Defensa Holandesa**: 6 líneas · 6 celadas/desvíos
- **Defensa Alekhine**: 6 líneas · 18 celadas/desvíos
- **Defensa Benoni Moderna**: 6 líneas · 12 celadas/desvíos
- **Defensa India de Dama**: 6 líneas · 6 celadas/desvíos
- **Defensa Moderna**: 6 líneas · 6 celadas/desvíos

---

## Apertura Italiana (Blancas · ECO C50–C59)

### Giuoco Pianissimo (`C50`)

- **Jugada 6 · Castigar trampa rival** — *Castigar 6...Ag4? sin enrocar con 7.Db3!* (`mala`)
  - Secuencia: `Ag4 → Db3 → O-O → Dxb7`
  - Por qué tienta: Clavar el caballo de f3 antes de enrocar parece molesto, pero deja desprotegido el peón de b7 mientras f7 sigue bajo fuego del alfil de c4.
  - Regla de memoria: Si el rival juega ...Ag4 antes de enrocar y con su alfil en c5, busca siempre Db3 atacando f7 y b7 a la vez.
- **Jugada 8 · Evitar celada propia** — *Evitar 8.d4? prematuro sin h3 ni Te1* (`mala`)
  - Secuencia: `d4 → Ag4 → Ae3 → exd4`
  - Por qué tienta: Como ya pusiste c3 y Ab3, parece que ha llegado la hora de romper con d4, pero sin h3 ni Te1 el caballo de f3 queda indefenso frente a la clavada ...Ag4.
  - Regla de memoria: En el Pianissimo, juega h3 y Te1 antes de romper con d4 para que ...Ag4 nunca desmonte tu centro.
- **Jugada 12 · Desvío rival** — *Desvío típico: 12...Dd7 manteniendo ambos alfiles* (`buena`)
  - Secuencia: `Dd7 → Axa7 → Txa7 → Cg3`
  - Por qué tienta: En vez de ceder e3 al caballo blanco, las Negras conectan torres y esperan que seas tú quien resuelva la tensión de alfiles.
  - Regla de memoria: Si el rival evita cambiar en e3 con ...Dd7, toma en a7 y completa Cg3 buscando f5 y d4.

### Contra Defensa Húngara (`C50`)

- **Jugada 4 · Castigar trampa rival** — *Castigar 4...exd4? con el gambito relámpago 5.c3!* (`imprecisa`)
  - Secuencia: `exd4 → c3 → dxc3 → Dd5 → Ch6`
  - Por qué tienta: Cambiar en d4 parece aliviar la presión central, pero deja al rey negro sin desarrollo y abre líneas justo cuando f7 es vulnerable.
  - Regla de memoria: Si contra la Húngara el negro cede el centro con 4...exd4, 5.c3! castiga cualquier codicia con Dd5 sobre f7.
- **Jugada 7 · Evitar celada propia** — *No liberes al rival cambiando 7.dxe5? demasiado pronto* (`imprecisa`)
  - Secuencia: `dxe5 → dxe5 → Dxd8 → Txd8`
  - Por qué tienta: Cambiar en e5 y cambiar damas parece garantizar ventaja sin riesgos, pero en realidad libera la falta de espacio de la Defensa Húngara.
  - Regla de memoria: Contra una defensa apretada como la Húngara, mantén la tensión central y evita simplificaciones gratuitas.
- **Jugada 10 · Castigar trampa rival** — *Castigar 10...c6? si olvidan capturar el alfil* (`mala`)
  - Secuencia: `c6 → Ad3 → Dc7 → Af4`
  - Por qué tienta: Sostener d5 primero parece sólido, pero permite que tu alfil escape tranquilamente conservando un peón limpio de ventaja.
  - Regla de memoria: Tras 10.dxe5, si las Negras no capturan en c4, retira el alfil a d3 y consolida tu peón extra de e5.

### Italiana Moderna (`C54`)

- **Jugada 7 · Desvío rival** — *Desvío típico: 7...a5?! regalando la casilla b5* (`imprecisa`)
  - Secuencia: `a5 → Ab5 → O-O → Cbd2`
  - Por qué tienta: Las Negras quieren frenar a5 y b4, pero tras haber jugado ya ...a6 pierden un tiempo entero y abandonan para siempre la casilla b5.
  - Regla de memoria: Si el rival juega ...a6 y luego ...a5, ocupa enseguida el hueco de b5 con tu alfil o caballo.
- **Jugada 10 · Castigar trampa rival** — *Castigar 10...Ch5? con el golpe táctico 11.Cxe5!* (`mala`)
  - Secuencia: `Ch5 → Cxe5 → Cxe5 → Dxh5`
  - Por qué tienta: Saltar a h5 buscando f4 parece muy agresivo en la Italiana, pero deja el caballo de h5 completamente sin defensa.
  - Regla de memoria: En la Italiana con c3-d3, si el rival salta ...Ch5 con tu dama libre en d1, revisa siempre Cxe5! atacando h5 a la descubierta.
- **Jugada 11 · Evitar celada propia** — *Evitar 11.d4? antes de retirar el alfil de c4* (`imprecisa`)
  - Secuencia: `d4 → Axc4 → Cxc4 → exd4`
  - Por qué tienta: Romper con d4 parece lógico porque ya tienes Te1 y h3, pero el peón de d3 era el único peón que sostenía c4.
  - Regla de memoria: Con el alfil todavía en c4 frente a ...Ae6, retira primero a Ab3 antes de empujar d4.

### Dos Caballos — Enfoque Posicional (`C55`)

- **Jugada 4 · Desvío rival** — *Desvío sólido: 4...Ae7 evitando tensiones en c5* (`buena`)
  - Secuencia: `Ae7 → O-O → O-O → Te1`
  - Por qué tienta: Un jugador posicional prefiere colocar el alfil en e7 para evitar golpes sobre c5 y preparar un ...d5 sólido.
  - Regla de memoria: Contra 4...Ae7 aplica exactamente el mismo esquema tranquilo: O-O, Te1, c3 y Cd2-f1-g3.
- **Jugada 9 · Evitar celada propia** — *¡Trampa clásica! 9.d4?? cuelga el alfil de c4* (`trampa`)
  - Secuencia: `d4 → exd4 → cxd4 → Ab4+ → Ad2`
  - Por qué tienta: Ya tienes c3, Te1 y h3, así que romper con d4 parece de manual... pero el peón de d3 era el único defensor del alfil de c4 frente a ...Ae6.
  - Regla de memoria: Con tu alfil en c4, peón en d3 y alfil rival en e6, d4?? cuelga el alfil tras ...exd4 cxd4 ...Ab4+!: retira el alfil primero.
- **Jugada 12 · Castigar trampa rival** — *Castigar 12...d5? prematuro con 13.exd5 y 14.Cxe5!* (`imprecisa`)
  - Secuencia: `d5 → exd5 → Axd5 → dxe5`
  - Por qué tienta: Contraatacar en el centro parece activo, pero deja el peón de e5 sobrecargado frente a tu torre de e1.
  - Regla de memoria: Cuando tu torre ya domina e1 y el rival rompe con ...d5 sin sostén, cambia en d5 y cobra el peón de e5.

### Giuoco Piano Clásico (`C54`)

- **Jugada 6 · Castigar trampa rival** — *Castigar 6...Ab6? sin jaque tomando el centro con 7.d5!* (`mala`)
  - Secuencia: `Ab6 → d5 → Ce7 → e5`
  - Por qué tienta: Retirar el alfil a b6 parece conservar una diagonal peligrosa sobre f2, pero te deja las manos libres en el centro.
  - Regla de memoria: Si el negro retira 6...Ab6? en vez de dar jaque en b4, aplasta el centro de inmediato con 7.d5! y 8.e5!.
- **Jugada 8 · Desvío rival** — *Castigar 8...O-O? pasivo avanzando 9.e5! o 9.d5!* (`imprecisa`)
  - Secuencia: `O-O → d5 → Ce7 → O-O`
  - Por qué tienta: Enrocar antes de romper con ...d5 parece prudente, pero te regala el tempo necesario para consolidar tu centro gigante.
  - Regla de memoria: En el Giuoco Piano clásico, si las Negras olvidan romper con 8...d5, impídelo de inmediato con 9.d5!.
- **Jugada 10 · Evitar celada propia** — *Evitar 10.Db3? antes de enrocar* (`imprecisa`)
  - Secuencia: `Db3 → Ca5 → Da4+ → c6`
  - Por qué tienta: Presionar de inmediato al caballo de d5 y al peón de b7 parece ganar tiempos, pero deja a tu rey todavía en e1.
  - Regla de memoria: En posiciones con peón aislado en d4, enroca antes de sacar la dama a b3 para no sufrir ...Ca5 ni jaques en la columna e.

### Gambito Escocés desde Italiana (`C56`)

- **Jugada 5 · Desvío rival** — *Desvío clásico: 5...Ac5 entrando en el Ataque Max Lange* (`buena`)
  - Secuencia: `Ac5 → e5 → d5 → exf6`
  - Por qué tienta: Las Negras rechazan el peón de e4 para desarrollar su alfil y preparar el enroque rápido.
  - Regla de memoria: Contra 5...Ac5 en el Gambito Escocés, golpea de inmediato con 6.e5! antes de que el rival enroque.
- **Jugada 6 · Castigar trampa rival** — *Castigar 6...f5? con 7.Cc3! y el mate sobre f7* (`mala`)
  - Secuencia: `f5 → Cc3 → dxc3 → Dd5`
  - Por qué tienta: Defender el caballo clavado con ...f5 parece natural, pero debilita fatalmente la diagonal e8-h5 y deja el rey completamente indefenso.
  - Regla de memoria: Si contra 6.Te1 el negro defiende el caballo con 6...f5?, ataca sin piedad con 7.Cc3! y Dd5 sobre f7.
- **Jugada 8 · Evitar celada propia** — *No te precipites con 8.Txe4+? regalando desarrollo al negro* (`mala`)
  - Secuencia: `Txe4+ → Ae6 → Cxd4 → Dxe4`
  - Por qué tienta: Recuperar el caballo con jaque parece automático, pero permite al negro desarrollar su alfil de c8 ganando tiempos y enrocar largo.
  - Regla de memoria: Tras 7.Axd5 Dxd5, juega siempre 8.Cc3! antes de capturar en e4 para atacar la dama ganando un tiempo decisivo.

### Gambito Evans (`C51`)

- **Jugada 4 · Desvío rival** — *Gambito Evans Declinado (4...Ab6): espacio gratis* (`buena`)
  - Secuencia: `Ab6 → a4 → a6 → Cc3`
  - Por qué tienta: Muchos rivales temen el ataque del Evans y rehúsan el peón para no perder tiempos.
  - Regla de memoria: Si declinan el Evans con 4...Ab6, juega enseguida 5.a4! amenazando encerrar el alfil con a5.
- **Jugada 5 · Castigar trampa rival** — *Castigar 5...Ac5? con d4, O-O y el golpe Axf7+!* (`imprecisa`)
  - Secuencia: `Ac5 → d4 → exd4 → O-O`
  - Por qué tienta: Volver a c5 parece natural para seguir mirando f2, pero regala dos tiempos enteros y deja al alfil expuesto a d4 y Dd5+.
  - Regla de memoria: Contra 5...Ac5? en el Evans, abre con 6.d4 exd4 7.O-O! y vigila el truco táctico Axf7+ seguido de Dd5+.
- **Jugada 7 · Castigar trampa rival** — *Castigar la codicia 7...dxc3? con la batería 8.Db3!* (`mala`)
  - Secuencia: `dxc3 → Db3 → Df6 → e5`
  - Por qué tienta: Comerse un segundo peón en c3 parece una ganga, pero deja el rey negro completamente solo frente a la batería Db3 + Ac4.
  - Regla de memoria: En el Evans, si el rival se zampa el segundo peón con 7...dxc3?, castígalo de inmediato con 8.Db3! y 9.e5!.

### Ataque Greco (`C54`)

- **Jugada 8 · Castigar trampa rival** — *¡La trampa inmortal de Greco! Castigar 8...Cxc3? con 9.bxc3 y 10.Aa3!* (`trampa`)
  - Secuencia: `Cxc3 → bxc3 → Axc3 → Aa3`
  - Por qué tienta: Capturar con caballo parece conservar la pareja de alfiles y atacar tu dama y torre, pero deja al rey negro sin escapatoria en e8.
  - Regla de memoria: Si en el Ataque Greco el negro come 8...Cxc3? y 9...Axc3?, entrega la torre de a1 con 10.Aa3! y Te1+.
- **Jugada 9 · Evitar celada propia** — *Evitar 9.bxc3? porque 9...d5! apaga todo tu ataque* (`mala`)
  - Secuencia: `bxc3 → d5 → Aa3 → dxc4`
  - Por qué tienta: Recapturar el alfil de c3 parece automático, pero regala al negro el tiempo exacto para golpear con ...d5 y enrocar.
  - Regla de memoria: Tras 8...Axc3, jamás recaptures enseguida con 9.bxc3?: juega siempre la intermedia 9.d5!.
- **Jugada 9 · Castigar trampa rival** — *Castigar 9...Ca5? con el doble 10.bxc3 y 11.Dd4!* (`mala`)
  - Secuencia: `Ca5 → bxc3 → Cxc4 → Dd4`
  - Por qué tienta: Salvar el caballo atacando tu alfil de c4 parece astuto, pero deja a ambos caballos negros indefensos tras Dd4.
  - Regla de memoria: Si tras 9.d5 el rival intenta 9...Ca5?, come en c3 y remata con el doble de dama Dd4! sobre c4, e4 y g7.

### Dos Caballos — Ataque Polerio (`C58`)

- **Jugada 4 · Castigar trampa rival** — *Desactivar el Contragambito Traxler (4...Ac5?!) con 5.Axf7+!* (`trampa`)
  - Secuencia: `Ac5 → Axf7+ → Re7 → Ad5`
  - Por qué tienta: Las Negras ignoran la amenaza en f7 para lanzarte 5.Cxf7?? Axf2+! y un ataque feroz sobre tu rey. ¡No caigas en su terreno: toma con ALFIL!
  - Regla de memoria: Contra el Traxler (4...Ac5), nunca tomes con 5.Cxf7 permitiendo ...Axf2+: juega 5.Axf7+! Re7 6.Ad5! con peón de más y rey seguro.
- **Jugada 5 · Castigar trampa rival** — *Castigar 5...Cxd5? con el Ataque Hígado Frito (6.Cxf7!)* (`trampa`)
  - Secuencia: `Cxd5 → Cxf7 → Rxf7 → Df3+`
  - Por qué tienta: Recapturar el peón central con el caballo parece lo más natural del mundo, pero deja el punto f7 a merced del sacrificio más famoso de la Italiana.
  - Regla de memoria: En cuanto veas 5...Cxd5? tras 4.Cg5 d5 5.exd5, sacrifica sin dudar con 6.Cxf7! Rxf7 7.Df3+.
- **Jugada 9 · Evitar celada propia** — *Evitar 9.Ch3? porque ...Axh3 destroza tu enroque* (`mala`)
  - Secuencia: `Ch3 → Axh3 → gxh3 → Dd5`
  - Por qué tienta: Retirar a h3 parece evitar que el peón negro avance a e4 atacando tu caballo, pero deja tu estructura de rey a merced del alfil de c8.
  - Regla de memoria: En la Polerio tras 8...h6, retira siempre 9.Cf3! camino de e5 y jamás 9.Ch3?.

### Ataque Fegatello / Hígado Frito (`C57`)

- **Jugada 7 · Castigar trampa rival** — *Castigar 7...Rg8?? con mate forzado en tres jugadas* (`trampa`)
  - Secuencia: `Rg8 → Axd5+ → Dxd5 → Dxd5+`
  - Por qué tienta: A casi todos los aficionados les da pánico llevar el rey a e6, así que retroceden a g8... ¡y pierden en el acto!
  - Regla de memoria: Si contra 7.Df3+ el negro esconde el rey en g8 o e8, 8.Axd5+ gana la dama y da mate inmediato.
- **Jugada 8 · Castigar trampa rival** — *Castigar la defensa pasiva 8...Ce7? abriendo el centro con 9.d4!* (`mala`)
  - Secuencia: `Ce7 → d4 → c6 → Ag5`
  - Por qué tienta: Sobreproteger d5 con ...Ce7 parece sólido y seguro, pero encierra al alfil de f8 y te regala el golpe central d4.
  - Regla de memoria: Contra 8...Ce7? en el Hígado Frito, abre enseguida el centro con 9.d4! y clava con 10.Ag5!.
- **Jugada 9 · Evitar celada propia** — *Evitar 9.O-O? dejando caer el peón de c2 con 9...Cxc2!* (`mala`)
  - Secuencia: `O-O → Cxc2 → Tb1 → Cd4`
  - Por qué tienta: Enrocar rápido para jugar Te1 parece imparable, pero olvida la amenaza directa del caballo negro sobre c2 y a1.
  - Regla de memoria: En el Hígado Frito, tras 8...Cb4 defiende SIEMPRE c2 primero con 9.Ab3! (o 9.De4) antes de enrocar.

## Apertura Española (Blancas · ECO C60–C99)

### Variante del Cambio (`C68`)

- **Jugada 5 · Evitar celada propia** — *¡Trampa clásica! 5.Cxe5? cae en la horquilla 5...Dd4!* (`trampa`)
  - Secuencia: `Cxe5 → Dd4 → Cf3 → Dxe4+`
  - Por qué tienta: Acabas de eliminar al caballo defensor de c6 y el peón de e5 parece un regalo gratis, pero tu rey sigue en e1 sin la torre en e1.
  - Regla de memoria: En la Variante del Cambio jamás comas 5.Cxe5? antes de enrocar: 5.O-O! primero convierte Cxe5 en amenaza real.
- **Jugada 5 · Castigar trampa rival** — *Castigar 5...Cf6? con 6.Cxe5! y la clavada letal Te1!* (`mala`)
  - Secuencia: `Cf6 → Cxe5 → Dd4 → Cf3`
  - Por qué tienta: Muchos jugadores creen que ...Dd4 sigue defendiendo e5, olvidando que tras 5.O-O la torre blanca llega a e1.
  - Regla de memoria: Tras 5.O-O en la Variante del Cambio, 6.Cxe5 ya es amenaza real porque 6...Dd4 7.Cf3 Dxe4?? pierde la dama ante 8.Te1!.
- **Jugada 9 · Desvío rival** — *Desvío tranquilo: 9...Ad7 preparando ...O-O-O sin provocar f3* (`buena`)
  - Secuencia: `Ad7 → Af4 → O-O-O → Cc3`
  - Por qué tienta: Evita regalar el tiempo de f3 a las Blancas y prepara enrocar largo defendiendo c6/c7.
  - Regla de memoria: Contra 9...Ad7 en el final de la Variante del Cambio, apunta enseguida al peón débil de c7 con 10.Af4.

### Anti-Berlinesa (`C65`)

- **Jugada 4 · Castigar trampa rival** — *Celada de Mortimer (4...Ce7?!): ¡no comas en e5 y castígala con 5.Cc3!* (`trampa`)
  - Secuencia: `Ce7 → Cc3 → c6 → Aa4`
  - Por qué tienta: Las Negras retiran el caballo dejando e5 aparentemente colgado, ¡pero 5.Cxe5?? cae en 5...c6! 6.Ac4 Da5+ perdiendo el caballo de e5!
  - Regla de memoria: Contra 4...Ce7 (celada de Mortimer), jamás comas 5.Cxe5?? por ...c6 y ...Da5+: juega 5.Cc3! o 5.O-O y disfruta tu ventaja de desarrollo.
- **Jugada 9 · Desvío rival** — *Alternativa sólida: 9...Ce7 camino de g6* (`buena`)
  - Secuencia: `Ce7 → Te1 → Cg6 → Cf1`
  - Por qué tienta: Un jugador más posicional lleva el caballo a g6 sin comprometerse en h5 y prepara ...c6 y ...d5.
  - Regla de memoria: Si el negro juega tranquilo con 9...Ce7, sigue con el plan clásico Te1 y Cd2-f1-g3.
- **Jugada 10 · Evitar celada propia** — *Evitar 10.Cxe5? (el truco italiano aquí falla por 11...Cxd3!)* (`imprecisa`)
  - Secuencia: `Cxe5 → Cxe5 → Dxh5 → Cxd3`
  - Por qué tienta: En la Italiana Cxe5 caza a menudo al caballo colgado de h5, pero aquí tu peón de d3 queda sin defensa tras el cambio en e5.
  - Regla de memoria: Contra 9...Ch5 en la Anti-Berlinesa, golpea el centro con 10.d4! en vez de 10.Cxe5? que cede la casilla d3.

### Contra Defensa Steinitz Moderna (`C75`)

- **Jugada 6 · Evitar celada propia** — *Por qué 6.c3! va antes de 6.d4? (evitar el Arca de Noé)* (`imprecisa`)
  - Secuencia: `d4 → b5 → Ab3 → Cxd4`
  - Por qué tienta: Como las Negras jugaron pasivo con ...d6 y ...Ad7, romper ya con 6.d4 parece natural, pero sin c3 tu alfil en b3 puede quedar encerrado.
  - Regla de memoria: En la Steinitz Diferida juega siempre 6.c3! antes de d4 para garantizar el escape Ac2 y burlar el Arca de Noé.
- **Jugada 7 · Castigar trampa rival** — *Castigar 7...Cxe4? con el rey negro en e8 mediante 8.Te1!* (`mala`)
  - Secuencia: `Cxe4 → Te1 → Cf6 → Axc6`
  - Por qué tienta: El peón de e4 parece sin defender, pero capturarlo con el rey aún en el centro abre la columna e contra e8.
  - Regla de memoria: En la Steinitz, si las Negras comen 7...Cxe4? antes de enrocar, clava de inmediato con 8.Te1!.
- **Jugada 8 · Desvío rival** — *Desvío típico: 8...exd4 entregando el centro* (`imprecisa`)
  - Secuencia: `exd4 → cxd4 → O-O → Cc3`
  - Por qué tienta: Cambiar en d4 quita presión sobre e5, pero concede a las Blancas el centro clásico d4-e4 sin oposición.
  - Regla de memoria: Si la Steinitz entrega el centro con ...exd4, recaptura cxd4 y desarrolla Cc3 con ventaja espacial limpia.

### Anti-Marshall (`C88`)

- **Jugada 8 · Evitar celada propia** — *Por qué 8.a4! esquiva el feroz Gambito Marshall (8.c3 d5!)* (`trampa`)
  - Secuencia: `c3 → d5 → exd5 → Cxd5`
  - Por qué tienta: 8.c3 es la jugada automática de la Española cerrada, pero cuando el negro jugó 7...O-O sin ...d6 desata el ataque de sacrificio más temido de la Ruy López.
  - Regla de memoria: Ante 7...O-O, juega 8.a4! (Anti-Marshall) para impedir 8...d5! y llevar la batalla a un medio juego estratégico limpio.
- **Jugada 8 · Castigar trampa rival** — *Castigar 8...d5?! si intentan el Marshall igual contra 8.a4!* (`mala`)
  - Secuencia: `d5 → axb5 → dxe4 → Cg5`
  - Por qué tienta: Un jugador de Marshall en piloto automático puede lanzar ...d5 igual, olvidando que su peón de b5 y su caballo de c6 están colgados.
  - Regla de memoria: Si el rival intenta ...d5 contra tu 8.a4!, castígalo de inmediato con 9.axb5! destruyendo su flanco de dama.
- **Jugada 9 · Desvío rival** — *Desvío típico: 9...Te8 buscando ...Af8 y ...d5* (`buena`)
  - Secuencia: `Te8 → Cbd2 → Af8 → Cf1`
  - Por qué tienta: Las Negras evitan cerrar con ...d6 esperando poder romper todavía con ...d5 tras defender e5 con la torre.
  - Regla de memoria: En el Anti-Marshall con 9.d3, si el negro juega ...Te8-Af8, sigue tranquilo con Cbd2-f1-g3.

### Defensa Berlinesa — Final de Berlín (`C67`)

- **Jugada 5 · Castigar trampa rival** — *Castigar 5...exd4? abriendo la columna e con 6.Te1!* (`mala`)
  - Secuencia: `exd4 → Te1 → d5 → Cxd4`
  - Por qué tienta: Quedarse con un peón central de más parece sencillo, pero deja al caballo de e4 clavado mortalmente frente a su propio rey en e8.
  - Regla de memoria: Si contra 5.d4 en la Berlinesa el rival come 5...exd4?, clava al instante con 6.Te1! y 7.Cxd4!.
- **Jugada 6 · Castigar trampa rival** — *Castigar 6...bxc6? aprovechando el encierro del alfil de c8* (`mala`)
  - Secuencia: `bxc6 → dxe5 → Cb7 → Cc3`
  - Por qué tienta: Capturar hacia el centro suele ser buena regla, pero aquí sepulta al alfil de c8 detrás de d7 y deja al caballo de d6 sin buenas casillas.
  - Regla de memoria: En el Muro de Berlín, si el rival recaptura 6...bxc6?, gana tiempos con 7.dxe5 y 8.Cc3 dejando sepultado al alfil de c8.
- **Jugada 9 · Evitar celada propia** — *Evitar 9.Cg5?! prematuro atacando f7 sin desarrollo* (`imprecisa`)
  - Secuencia: `Cg5 → Re8 → Cc3 → h6`
  - Por qué tienta: Saltar a g5 parece amenazar Cxf7+ ganando la torre de h8, pero el rey negro simplemente se aparta a e8 defendiendo todo.
  - Regla de memoria: En el Final de Berlín no lances 9.Cg5?! a por f7: 9...Re8 lo para gratis; desarrolla primero con 9.Td1+ o 9.Cc3.

### Española Cerrada — Variante Chigorin (`C97`)

- **Jugada 8 · Evitar celada propia** — *¡El Arca de Noé! Por qué 8.d4?? sin 8.c3 encierra tu alfil de b3* (`trampa`)
  - Secuencia: `d4 → Cxd4 → Cxd4 → exd4`
  - Por qué tienta: Como ya tienes Te1, apetece golpear enseguida con d4 ahorrándote c3, pero sin c3 tu alfil de b3 no tiene salida hacia c2.
  - Regla de memoria: La ley sagrada de la Española: juega SIEMPRE c3 antes de d4 para que el alfil de b3 pueda escapar a c2.
- **Jugada 9 · Evitar celada propia** — *Evitar 9.d4?! sin h3 permitiendo la molesta clavada 9...Ag4* (`imprecisa`)
  - Secuencia: `d4 → Ag4 → d5 → Ca5`
  - Por qué tienta: Como ya jugaste c3, parece que puedes ahorrar h3 y romper ya con d4, pero dejas libre g4.
  - Regla de memoria: En la Española cerrada juega 9.h3! antes de 10.d4! para eliminar la clavada ...Ag4.
- **Jugada 11 · Desvío rival** — *Alternativa clásica: 11...cxd4 abriendo pronto la columna c* (`buena`)
  - Secuencia: `cxd4 → cxd4 → Cc6 → d5`
  - Por qué tienta: Abrir la columna c permite a las Negras devolver su caballo de a5 a c6 y activar ...Tc8.
  - Regla de memoria: Si la Chigorin cambia 11...cxd4 y vuelve ...Cc6, avanza 12.d5! para ganar espacio y dejar sin juego al caballo.

### Española Cerrada — Variante Breyer (`C95`)

- **Jugada 10 · Castigar trampa rival** — *Castigar 10...exd4? antes de sacar Cb8-d7 tomando el centro* (`imprecisa`)
  - Secuencia: `exd4 → cxd4 → Ab7 → Cc3`
  - Por qué tienta: Abrir el centro parece aliviar la presión, pero con el caballo negro aún dormido en b8 cede un centro ideal blanco.
  - Regla de memoria: Si contra 10.d4 la Breyer cede el centro con 10...exd4?, recaptura cxd4 y saca el caballo por c3 con ventaja limpia.
- **Jugada 13 · Evitar celada propia** — *Evitar 13.d5? prematuro encerrando tu propio alfil de c2* (`imprecisa`)
  - Secuencia: `d5 → c6 → dxc6 → Axc6`
  - Por qué tienta: Empujar d5 parece ganar espacio de inmediato, pero sin piezas en g3/f5 deja al negro romper tranquilamente la cadena con ...c6.
  - Regla de memoria: En la Breyer mantén la tensión en d4 mientras completas Cf1-g3; cerrar con d5 demasiado pronto invita a ...c6.
- **Jugada 13 · Desvío rival** — *Línea clásica Breyer: 13...Af8 preparando ...g6 y ...Ag7* (`buena`)
  - Secuencia: `Af8 → Cg3 → g6 → a4`
  - Por qué tienta: La jugada más frecuente de la Breyer clásica: despeja la columna e, blinda g7 y prepara el fianchetto defensivo.
  - Regla de memoria: Contra la Breyer clásica (13...Af8), completa 14.Cg3 y abre presión en el ala de dama con 15.a4.

### Española Cerrada — Variante Zaitsev (`C92`)

- **Jugada 10 · Castigar trampa rival** — *Castigar 10...exd4? prematuro antes de ...Te8-Af8* (`imprecisa`)
  - Secuencia: `exd4 → cxd4 → Te8 → Cc3`
  - Por qué tienta: Abrir la columna e parece activar al alfil de b7, pero regala el centro d4-e4 y la casilla c3 al caballo blanco.
  - Regla de memoria: Si la Zaitsev cambia 10...exd4? demasiado pronto, recaptura cxd4 y desarrolla Cc3 con ventaja central clara.
- **Jugada 12 · Evitar celada propia** — *¡Trampa táctica de la Zaitsev! 12.Cf1? en piloto automático cuelga e4* (`trampa`)
  - Secuencia: `Cf1 → exd4 → cxd4 → Cxe4`
  - Por qué tienta: Jugar Cd2-f1-g3 es tan automático en la Española que muchos olvidan que al mover el caballo de d2 dejan el peón de e4 con un defensor menos.
  - Regla de memoria: En la Zaitsev tras 11...Af8, jamás juegues 12.Cf1? en piloto automático: suelta e4 y cae ante ...exd4 y ...Cxe4!.
- **Jugada 12 · Desvío rival** — *Desvío de Campeonato Mundial: 12...h6 (Karpov) frenando Cg5* (`buena`)
  - Secuencia: `h6 → Ac2 → exd4 → cxd4`
  - Por qué tienta: Antes de definir el centro, Karpov siempre quitaba g5 para anular el truco táctico Cg5 sobre f7.
  - Regla de memoria: Si la Zaitsev juega 12...h6, protege primero e4 con 13.Ac2 antes de seguir con Cf1-g3.

### Defensa Abierta (`C80`)

- **Jugada 6 · Evitar celada propia** — *Evitar 6.Te1?! antes de d4 porque 6...Cc5! caza tu alfil español* (`imprecisa`)
  - Secuencia: `Te1 → Cc5 → Axc6 → dxc6`
  - Por qué tienta: Clavar al caballo de e4 de inmediato con 6.Te1 parece ganar rápido, pero olvida que el caballo puede saltar atacando tu alfil de a4.
  - Regla de memoria: Contra 5...Cxe4 juega SIEMPRE 6.d4! primero (y nunca 6.Te1?! permitiendo 6...Cc5!).
- **Jugada 6 · Castigar trampa rival** — *Castigar 6...exd4? con la clavada 7.Te1! y ganancia de pieza* (`trampa`)
  - Secuencia: `exd4 → Te1 → d5 → Cxd4`
  - Por qué tienta: Comerse un segundo peón central parece irresistible, pero abre la columna e contra el rey negro todavía en e8.
  - Regla de memoria: En la Defensa Abierta, si el negro come 6...exd4? antes de ...b5, 7.Te1! d5 8.Cxd4! gana material en la columna e.
- **Jugada 9 · Desvío rival** — *Alternativa aguda: 9...Ac5 preparando presión sobre f2* (`buena`)
  - Secuencia: `Ac5 → c3 → O-O → Ac2`
  - Por qué tienta: Las Negras activan el alfil mirando f2 y buscan sacrificar en f2 si te descuidas.
  - Regla de memoria: Contra 9...Ac5 en la Defensa Abierta, juega tranquilo c3 y Ac2 para echar al caballo de e4.

### Contra Gambito Schliemann (`C63`)

- **Jugada 4 · Evitar celada propia** — *Evitar 4.exf5? porque 4...e4! echa tu caballo y cede el centro* (`mala`)
  - Secuencia: `exf5 → e4 → De2 → De7`
  - Por qué tienta: Comerse un peón gratis en f5 parece castigar el gambito, pero entrega el control del centro y deja sin casillas a tu caballo de f3.
  - Regla de memoria: Contra el Schliemann (3...f5), jamás tomes 4.exf5? permitiendo 4...e4!: juega 4.Cc3!.
- **Jugada 7 · Castigar trampa rival** — *Castigar 7...bxc6? con la horquilla mortal 8.Axc6+! y 9.Dh5+!* (`trampa`)
  - Secuencia: `bxc6 → Axc6+ → Ad7 → Dh5+`
  - Por qué tienta: Recapturar el caballo de c6 parece automático, pero abre la diagonal entera contra el rey negro y la torre de a8.
  - Regla de memoria: En el Schliemann tras 7.Cxc6, si recapturan 7...bxc6?, remata al instante con 8.Axc6+ Ad7 9.Dh5+!.
- **Jugada 8 · Castigar trampa rival** — *Castigar 8...Dg5? con 9.d4! y el doble ganador Dh5+ / De5+* (`mala`)
  - Secuencia: `Dg5 → d4 → Dxg2 → Dh5+`
  - Por qué tienta: Atacar el peón de g2 parece generar contrajuego rápido contra tu flanco de rey.
  - Regla de memoria: Si tras 8.c4 la dama negra va a g5 buscando g2, abre con 9.d4! y castiga con 10.Dh5+!.

## Sistema Londres (Blancas · ECO D00–D02)

### Esquema Clásico — Pirámide (`D02`)

- **Jugada 2 · Castigar trampa rival** — *Echar al alfil con ...f6? y ...e5?* (`trampa`)
  - Secuencia: `f6 → e3 → e5 → dxe5 → fxe5 → Dh5+`
  - Por qué tienta: Muchos rivales odian el alfil en f4 e intentan expulsarlo a golpes de peón preparando ...e5, pero debilitan fatalmente la diagonal e8-h5 hacia su propio rey.
  - Regla de memoria: Nunca temas ...f6 y ...e5 contra Af4: responde e3, come dxe5 y entra con Dh5+ cobrando e5 y amenazando la torre de h8.
- **Jugada 5 · Desvío rival** — *Desvío típico: 5...Db6 atacando b2* (`buena`)
  - Secuencia: `Db6 → Db3 → c4 → Dc2`
  - Por qué tienta: La jugada más molesta en torneos de club: la dama negra sale a b6 atacando inmediatamente el peón de b2 que dejó libre tu alfil de f4.
  - Regla de memoria: Contra ...Db6, nunca juegues Tb1 ni b3 prematuro: responde Db3 y, ante ...c4, retira a Dc2 preparando b3.
- **Jugada 8 · Castigar trampa rival** — *Comer ...Axg3? sin ...g6 abre la columna h* (`mala`)
  - Secuencia: `Axg3 → hxg3 → Dc7 → Ce5`
  - Por qué tienta: Un error posicional de club muy frecuente: eliminar el molesto alfil de g3 con el rey negro ya en g8 y sin haber bloqueado la diagonal d3-h7.
  - Regla de memoria: Si el rival cambia ...Axg3 con su rey ya en g8, come hxg3 sin enrocar todavía y lanza Ce5 + presión por la columna h.

### Contra Ruptura Temprana del Centro (`D02`)

- **Jugada 3 · Castigar trampa rival** — *El peón envenenado de b2 (3...Db6?!)* (`trampa`)
  - Secuencia: `Db6 → Cc3 → Dxb2 → Cb5 → Ca6`
  - Por qué tienta: Como aún no jugaste c3 ni Cd2, las Negras creen poder robar el peón indefenso de b2 al instante con 3...Db6, sin ver que su dama quedará atrapada mientras desarrollas con tiempos.
  - Regla de memoria: Si el rival juega ...Db6 antes de que tú hagas c3, entrega b2 con 4.Cc3! y castiga ...Dxb2 con 5.Cb5! amenazando Cc7+.
- **Jugada 5 · Castigar trampa rival** — *Celada mortal con 5...Db6 y ...Af5??* (`buena`)
  - Secuencia: `Db6 → Db3 → c4 → Dc2 → Af5 → Dxf5`
  - Por qué tienta: Las Negras salen a por b2 con 5...Db6. Si tras 6.Db3 c4 7.Dc2 se confían y atacan tu dama con 7...Af5??, el orden moderno con Cd2 ya hecho les cuesta una pieza limpia.
  - Regla de memoria: Con el caballo ya en d2 (b1 libre), tras Db3 c4 Dc2 si el rival juega ...Af5?? cómete el alfil con Dxf5 y responde a ...Dxb2 con Db1!.
- **Jugada 7 · Evitar celada propia** — *Evitar 7.Axd6? regalando actividad gratis* (`imprecisa`)
  - Secuencia: `Axd6 → Dxd6 → Ad3 → e5`
  - Por qué tienta: Muchos jugadores cambian en d6 por miedo a doblarse los peones, sin darse cuenta de que cambian su mejor pieza y activan gratis la dama negra.
  - Regla de memoria: Ante ...Ad6 nunca cambies tú con Axd6: retira siempre a Ag3 y haz que sean las Negras quienes paguen el precio de abrir tu columna h.

### Ataque al Flanco de Rey (`D02`)

- **Jugada 6 · Castigar trampa rival** — *Si 6...Axg3? la columna h se cobra sola* (`mala`)
  - Secuencia: `Axg3 → hxg3 → Cbd7 → Ce5`
  - Por qué tienta: Las Negras eliminan tu alfil de g3 esperando simplificar, pero ya tienen el rey en g8 y acaban de encender un ataque directo por la columna h.
  - Regla de memoria: Jamás enroques antes de tiempo si el rival puede comer ...Axg3: tras hxg3, tu torre en h1 y Ce5 lanzan un ataque inmediato sobre h7.
- **Jugada 8 · Evitar celada propia** — *No romper con 8.e4?? antes de tiempo* (`mala`)
  - Secuencia: `e4 → dxe4 → Cxe4 → Cxe4 → Axe4`
  - Por qué tienta: Con Ad3 y Cd2 ya puestos, 8.e4?? parece la ruptura soñada del Londres, pero las Negras tienen tres piezas controlando e4 (d5, Cf6 y Ab7) y te ganan una pieza limpia.
  - Regla de memoria: Cuando el rival ya tiene alfil en b7 mirando a e4, olvida e4: clava el caballo en e5 (8.Ce5!) y ataca por el flanco de rey.
- **Jugada 8 · Castigar trampa rival** — *Cambiar 8...Axe5? desnuda el enroque negro* (`mala`)
  - Secuencia: `Axe5 → dxe5 → Cfd7 → Dh5 → g6`
  - Por qué tienta: Muchos jugadores no aguantan el caballo en e5 y lo eliminan con 8...Axe5?, pero al entregar su alfil defensor de casillas oscuras reciben una cuña imparable en e5.
  - Regla de memoria: Si el rival captura tu caballo de e5 con ...Axe5?, come dxe5 echando al caballo de f6 y salta de inmediato con Dh5 amenazando mate en h7.

### Duelo de Alfiles (`D02`)

- **Jugada 4 · Castigar trampa rival** — *Aceptar el peón con 4...dxc4? regala el centro y b7* (`imprecisa`)
  - Secuencia: `dxc4 → Axc4 → e6 → Db3`
  - Por qué tienta: Algunos rivales capturan el peón de c4 pensando que ganan material o simplifican, pero ceden el centro y activan gratis tus piezas sobre b7.
  - Regla de memoria: Si contra 4.c4 el rival come 4...dxc4?, recupera con Axc4 y salta enseguida con Db3 castigando el peón débil de b7.
- **Jugada 5 · Evitar celada propia** — *Cuidado con 5.Db3? y el peón envenenado de b7* (`trampa`)
  - Secuencia: `Db3 → Cc6 → Dxb7 → Cb4`
  - Por qué tienta: Parece tentador atacar b7 una jugada antes con 5.Db3?, pero si luego comes 6.Dxb7??, el caballo negro salta a b4 amenazando Cc2+ y atrapando a tu dama.
  - Regla de memoria: Desarrolla 5.Cc3 antes de jugar Db3 para cubrir b4/c2 y nunca comas b7 si el rival puede responder ...Cb4 amenazando Cc2+.
- **Jugada 6 · Castigar trampa rival** — *Si el rival enroca (6...O-O??), se deja el alfil de b4* (`trampa`)
  - Secuencia: `O-O → Dxb4 → Cc6 → Db3`
  - Por qué tienta: En partidas rápidas es muy común que el rival enroque en automático tras 5...Ab4 olvidando que el alfil quedó en el aire tras 6.Db3.
  - Regla de memoria: Cuando juegues 6.Db3 contra ...Ab4, comprueba siempre si el rival olvida defender su alfil de b4: ¡Dxb4 gana pieza al instante!

### Contra Estructura Eslava (`D02`)

- **Jugada 6 · Castigar trampa rival** — *Defender b7 con 6...b6? destroza las casillas claras* (`mala`)
  - Secuencia: `b6 → cxd5 → exd5 → Tc1`
  - Por qué tienta: Parece lógico salvar el peón avanzándolo, pero en la estructura Eslava ...c6 y ...b6 juntos dejan el peón de c6 atrasado y un agujero en c6/a6.
  - Regla de memoria: Si el rival defiende b7 con ...b6 en una Eslava, abre la columna c con cxd5 y clava Tc1 sobre el peón débil de c6.
- **Jugada 7 · Castigar trampa rival** — *Retirar la dama 7...Dd8?? regala b7 y c6* (`trampa`)
  - Secuencia: `Dd8 → Dxb7 → Cbd7 → Dxc6`
  - Por qué tienta: A muchos jugadores de club no les gusta abrirte la columna a con ...Dxb3 y retiran la dama a d8, olvidando que b7 seguía colgando.
  - Regla de memoria: Tras 7.c5!, si el rival se retira con ...Dd8 para evitar axb3, captura inmediatamente 8.Dxb7 y luego Dxc6.
- **Jugada 10 · Castigar trampa rival** — *Romper demasiado pronto con 10...b6?? pierde material* (`trampa`)
  - Secuencia: `b6 → Aa6 → Cxa6 → Txa6`
  - Por qué tienta: Las Negras quieren deshacerse ya de tu cuña en c5 con 10...b6??, pero olvidan que la diagonal f1-a6 está vacía y la torre de a8 queda encerrada.
  - Regla de memoria: En el final con c5 y columna a abierta, vigila siempre el golpe Aa6! cuando el rival empuje ...b6 antes de sacar su caballo de b8.

### Contra Dama Activa (`D02`)

- **Jugada 5 · Evitar celada propia** — *No jugar 5.Dc2? mientras el caballo siga en b1* (`trampa`)
  - Secuencia: `Dc2 → Af5 → Dxf5 → Dxb2`
  - Por qué tienta: Muchos aficionados mezclan las líneas y defienden b2 con 5.Dc2?, olvidando que sin Cd2 la casilla b1 está ocupada y 5...Af5! castiga a tu dama.
  - Regla de memoria: Ante ...Db6 juega siempre Db3: nunca metas la dama en c2 mientras el caballo siga en b1 porque ...Af5 te destruye.
- **Jugada 5 · Castigar trampa rival** — *Sacar 5...Af5? deja caer c5 y b7* (`trampa`)
  - Secuencia: `Af5 → dxc5 → Dxc5 → Dxb7`
  - Por qué tienta: Algunos rivales intentan desarrollar rápido con 5...Af5 antes de resolver la tensión, dejando el peón de c5 sin sostén y b7 expuesto.
  - Regla de memoria: Si ante 5.Db3 el rival no cierra con ...c4 ni defiende c5 (p. ej. 5...Af5?), golpea con 6.dxc5! y cobra b7.
- **Jugada 7 · Desvío rival** — *Si 7...Af5 sin ...b5, 8.e4! recupera c4 con ventaja* (`imprecisa`)
  - Secuencia: `Af5 → e4 → Axe4 → Cxe4 → dxe4`
  - Por qué tienta: Si las Negras desarrollan 7...Af5 antes de asegurar c4 con ...b5, tu ruptura central e4 ataca el alfil y el peón de c4 a la vez.
  - Regla de memoria: En este final sin damas, si las Negras no juegan ...b5, golpea con e4! para castigar el peón suelto de c4.

### Londres Moderno (`D02`)

- **Jugada 9 · Castigar trampa rival** — *Capturar 9...Cxe5?? pierde el caballo de h5* (`trampa`)
  - Secuencia: `Cxe5 → dxe5 → Axe5 → Dxh5`
  - Por qué tienta: A primera vista e5 parece un peón o caballo gratis (dos atacantes contra un peón), pero las Negras olvidan que el caballo de h5 está colgado en la diagonal de tu dama.
  - Regla de memoria: Con el caballo negro en h5, Ce5! está defendido tácticamente: tras ...Cxe5?? dxe5 ataca el alfil de d6 y el caballo de h5 a la vez.
- **Jugada 10 · Castigar trampa rival** — *Cambiar 10...Axe5? abre la columna f y cede Dh5!* (`mala`)
  - Secuencia: `Axe5 → fxe5 → Cd7 → Dh5`
  - Por qué tienta: Muchos jugadores cambian en e5 intentando aliviar la presión, pero tras fxe5 abren tu columna f y dejan a su rey sin refugio.
  - Regla de memoria: Cuando ya jugaste f4 sosteniendo Ce5, si el rival cambia ...Axe5?, recaptura fxe5! para expulsar al caballo de f6 y entrar con Dh5.
- **Jugada 11 · Evitar celada propia** — *No regalar b2 con 11.Ad3? sin caballo en c3* (`mala`)
  - Secuencia: `Ad3 → Dxb2 → Tc1 → Dxa2`
  - Por qué tienta: Si confundes esta posición con el truco Cc3-Cb5 del peón envenenado, dejas caer b2 completamente gratis porque tu caballo está en d2.
  - Regla de memoria: El peón de b2 solo está envenenado si tienes el caballo disponible para Cc3-Cb5; con Cd2 y c3 ya jugados, defiéndelo con Db3.

### Contra India de Rey (`D02`)

- **Jugada 3 · Castigar trampa rival** — *Permitir 3...Ag7? regala el temible Ataque 150* (`imprecisa`)
  - Secuencia: `Ag7 → e4 → d6 → Dd2`
  - Por qué tienta: Muchos jugadores de India de Rey juegan ...Ag7 en piloto automático, olvidando que sin ...d5 las Blancas montan el centro perfecto e4 + d4 y atacan h7.
  - Regla de memoria: Si contra 3.Cc3 el jugador de India de Rey sigue con 3...Ag7 sin impedir e4, lanza 4.e4!, 5.Dd2 y 6.Ah6 para arrasar su fianchetto.
- **Jugada 5 · Castigar trampa rival** — *Enrocar pasivamente (5...O-O?) invita al sacrificio Txh5!* (`mala`)
  - Secuencia: `O-O → h5 → Cxh5 → Txh5 → gxh5`
  - Por qué tienta: Parece natural poner el rey a salvo con 5...O-O, pero metes el rey justo en la línea de fuego del peón de h4 y la torre de h1.
  - Regla de memoria: Contra ...g6 y ...O-O temprano, empuja h4-h5 sin miedo: si responden ...Cxh5, el sacrificio Txh5! gxh5 Dxh5 arrasa el enroque.
- **Jugada 6 · Castigar trampa rival** — *Olvidar c7 con 6...O-O?? pierde la torre* (`trampa`)
  - Secuencia: `O-O → Cc7 → Cc6 → Cxa8`
  - Por qué tienta: Muchos rivales subestiman 6.Cb5 y enrocan pensando que ya no hay jaque en c7, pero la torre de a8 sigue completamente atrapada.
  - Regla de memoria: Tras 6.Cb5, si el rival enroca olvidando defender c7, 7.Cc7! gana la torre de a8 aunque no sea jaque.

### Londres Jobava (`D01`)

- **Jugada 3 · Castigar trampa rival** — *Si 3...e6 sin ...a6, 4.Cb5! obliga a ceder la estructura* (`imprecisa`)
  - Secuencia: `e6 → Cb5 → Ad6 → Cxd6+`
  - Por qué tienta: La jugada más natural del mundo contra 1.d4, pero en el Jobava permite 4.Cb5! forzando ...Ca6 o destruyendo el centro negro si tapan con ...Ad6.
  - Regla de memoria: En el Jobava, si el rival no frena b5 con ...a6, salta 4.Cb5! de inmediato: ganas pareja de alfiles o mandas su caballo a la triste casilla a6.
- **Jugada 6 · Castigar trampa rival** — *Saltar al centro con 6...Ce4? pierde peón y coordinación* (`mala`)
  - Secuencia: `Ce4 → Cxe4 → dxe4 → dxc5`
  - Por qué tienta: Muchos rivales rechazan retroceder a d7 y contraatacan en el centro con 6...Ce4?, pero simplificas en e4 y rompes su centro en c5.
  - Regla de memoria: Si tras 6.g5 el caballo negro salta a e4, cámbialo con Cxe4 y captura dxc5 abriendo la columna d con ventaja.
- **Jugada 10 · Castigar trampa rival** — *Retirar 10...De7? permite 11.Ad6! y colapso en casillas oscuras* (`trampa`)
  - Secuencia: `De7 → Ad6 → Dd8 → Axf8`
  - Por qué tienta: 10...De7 parece más activa que 10...Dc8, pero deja la casilla d6 completamente indefensa frente a tu alfil invasor.
  - Regla de memoria: Tras 10.Ac7, si la dama negra va a e7 en vez de c8, clava 11.Ad6! ganando el alfil de f8 y el dominio total de casillas oscuras.

### Contra Estructura Benoni (`A45`)

- **Jugada 5 · Evitar celada propia** — *Nunca juegues 5.Tb1?? dejando colgado el caballo de c3* (`trampa`)
  - Secuencia: `Tb1 → Dxc3+ → Ad2 → Dd4`
  - Por qué tienta: El reflejo inmediato tras 4...Dxb2 es atacar la dama con 5.Tb1??, pero olvidas que el caballo de c3 estaba sin defensa y cae con jaque.
  - Regla de memoria: Tras 4.Cc3 Dxb2, juega SIEMPRE 5.Ad2! defendiendo c3 primero; jamás 5.Tb1?? porque ...Dxc3+ te quita la pieza con jaque.
- **Jugada 5 · Castigar trampa rival** — *Quedarse codiciosa con 5...Da3?? pierde la torre* (`trampa`)
  - Secuencia: `Da3 → Cb5 → Da4 → Cc7+ → Rd8`
  - Por qué tienta: Muchos rivales apartan la dama solo un paso a a3 para mantener la presión sobre a2, pero regalan el salto demoledor 6.Cb5!.
  - Regla de memoria: Tras 5.Ad2, si la dama negra va a a3 en vez de regresar a b6, castiga al instante con 6.Cb5! y 7.Cc7+.
- **Jugada 9 · Castigar trampa rival** — *Tapar con 9...Cbd7? permite el derrumbe 10.dxe6 y 11.e5!* (`mala`)
  - Secuencia: `Cbd7 → dxe6 → fxe6 → e5 → dxe5`
  - Por qué tienta: Cubrir el jaque con el caballo parece ahorrar un cambio, pero deja al caballo de d7 clavado contra el rey y listo para ser arrollado por e5.
  - Regla de memoria: Si ante 9.Ab5+ tapan con ...Cbd7 en vez de ...Ad7, abre con dxe6 y rompe de inmediato con e5! aprovechando la clavada.

## Gambito de Dama (Blancas · ECO D06–D69)

### Gambito de Dama Aceptado (`D27`)

- **Jugada 2 · Desvío rival** — *Contragambito Albin (2...e5?!) y la Trampa de Lasker* (`imprecisa`)
  - Secuencia: `e5 → dxe5 → d4 → Cf3 → Cc6`
  - Por qué tienta: Un contragambito muy popular en rápidas: las Negras buscan plantar una cuña en d4 y tender la famosa Trampa de Lasker si juegas la natural 4.e3?? (4...Ab4+ 5.Ad2 dxe3 6.Axb4 exf2+ 7.Re2 fxg1=C+! 8.Txg1 Ag4+ ganando la dama).
  - Regla de memoria: Contra el Albin (2...e5 3.dxe5 d4), NUNCA juegues 4.e3?? (Trampa de Lasker): juega siempre 4.Cf3! seguido de g3 y Ag2.
- **Jugada 3 · Evitar celada propia** — *Evitar 3.e3? demasiado pronto (permite 3...e5!)* (`imprecisa`)
  - Secuencia: `e3 → e5 → Axc4 → exd4`
  - Por qué tienta: Parece lógico querer recuperar c4 ya con el alfil, pero sin Cf3 en el tablero las Negras golpean inmediatamente tu centro con 3...e5! igualando de golpe.
  - Regla de memoria: Tras 2...dxc4 juega siempre 3.Cf3 antes de 4.e3 para frenar en seco el golpe liberador 3...e5!.
- **Jugada 3 · Castigar trampa rival** — *Aferrarse a c4 con 3...b5? colapsa tras 4.a4!* (`trampa`)
  - Secuencia: `b5 → a4 → c6 → axb5 → cxb5`
  - Por qué tienta: El error clásico de todo jugador que acepta el Gambito de Dama por primera vez: defender el botín de c4 con 3...b5? sin piezas desarrolladas detrás.
  - Regla de memoria: En el Aceptado el peón de c4 NO se puede retener: ante ...b5? golpea siempre con a4!, axb5 y Cc3/b3 aprovechando la torre indefensa en a8.
- **Jugada 7 · Castigar trampa rival** — *Cambiar 7...cxd4? demasiado pronto activa tu torre en d1* (`imprecisa`)
  - Secuencia: `cxd4 → Td1 → Ae7 → Txd4`
  - Por qué tienta: Muchos jugadores simplifican en d4 buscando darte un peón aislado, pero al hacerlo antes de enrocar dejan la columna d abierta para tu torre.
  - Regla de memoria: Cuando ya jugaste De2, si las Negras comen ...cxd4 antes de enrocar, responde con la intermedia Td1! clavando el peón contra su dama.

### Variante del Cambio (`D35`)

- **Jugada 5 · Desvío rival** — *La Trampa del Elefante (5...Cbd7): ¡el peón de d5 está envenenado!* (`trampa`)
  - Secuencia: `Cbd7 → e3 → c6 → Ad3`
  - Por qué tienta: La celada más famosa del Gambito de Dama: las Negras desarrollan 5...Cbd7 dejando "gratis" el peón de d5 para que piques con 6.Cxd5?? Cxd5! 7.Axd8 Ab4+! 8.Dd2 Axd2+ 9.Rxd2 Rxd8 perdiendo pieza limpia.
  - Regla de memoria: Ante 4.cxd5 exd5 5.Ag5 Cbd7, JAMÁS comas 6.Cxd5?? (Trampa del Elefante: ...Cxd5! Axd8 Ab4+! pierde pieza): juega tranquilo 6.e3.
- **Jugada 6 · Evitar celada propia** — *Nunca comas 6.Cxd5?? tras 5...Ae7 (pierde caballo limpio)* (`trampa`)
  - Secuencia: `Cxd5 → Cxd5 → Axe7 → Dxe7`
  - Por qué tienta: En partidas rápidas es frecuente olvidar que 5...Ae7 ya desclavó al caballo de f6 y regalar el caballo creyendo que el peón de d5 estaba colgado.
  - Regla de memoria: Antes de capturar un peón basado en una clavada, comprueba siempre si ...Ae7 o un jaque intermedio (...Ab4+) ya la rompieron.
- **Jugada 8 · Castigar trampa rival** — *Saltar impaciente con 8...Ce4? pierde un peón limpio* (`mala`)
  - Secuencia: `Ce4 → Axe7 → Dxe7 → Cxe4 → dxe4`
  - Por qué tienta: Muchos rivales buscan simplificar piezas con 8...Ce4 antes de enrocar, pero no cuentan bien los defensores de e4 frente a tu batería Dc2-Ad3-Cc3.
  - Regla de memoria: Con Dc2, Ad3 y Cc3 vigilando e4, si el rival salta ...Ce4 antes de defenderlo con ...f5, cambia en e7 y cobra el peón con Cxe4 y Axe4.

### Defensa Ortodoxa (`D63`)

- **Jugada 4 · Desvío rival** — *Defensa Cambridge Springs (4...Cbd7 y ...Da5)* (`buena`)
  - Secuencia: `Cbd7 → e3 → c6 → Cf3 → Da5`
  - Por qué tienta: Un arma temible en clubes: las Negras posponen ...Ae7 para jugar ...c6 y ...Da5 clavando tu caballo de c3. Si juegas 7.Ad3? en automático, pierdes pieza tras 7...dxc4 8.Axc4 Ce4!.
  - Regla de memoria: Contra la Cambridge Springs (...Cbd7, ...c6, ...Da5), nunca saques Ad3 en piloto automático: juega 7.Cd2! para neutralizar la clavada y frenar ...Ce4.
- **Jugada 5 · Evitar celada propia** — *No caer en 5.Cxd5?? (Ae7 ya desclavó el caballo)* (`trampa`)
  - Secuencia: `Cxd5 → Cxd5 → Axe7 → Dxe7`
  - Por qué tienta: Muchos jugadores ven dos atacantes sobre d5 (c4 y Cc3) y piensan que el caballo de f6 está clavado, pero 4...Ae7 rompió la clavada.
  - Regla de memoria: Una vez jugado 4...Ae7, el caballo de f6 está libre: nunca captures en d5 contando con una clavada que ya no existe.
- **Jugada 6 · Castigar trampa rival** — *Romper demasiado pronto con 6...c5? pierde el peón de d5* (`trampa`)
  - Secuencia: `c5 → dxc5 → Axc5 → cxd5 → exd5`
  - Por qué tienta: Las Negras intentan liberarse ya sin preparar ...c6 ni ...Cbd7, pero al cambiar ambos peones centrales dejas sobrecargado el punto d5.
  - Regla de memoria: Si en la Ortodoxa el rival juega ...c5 antes de ...Cbd7, desvía su alfil con dxc5! y luego cobra d5 con cxd5 + Axf6.
- **Jugada 8 · Castigar trampa rival** — *Saltar 8...Ce4? sin comer antes en c4 regala un peón* (`mala`)
  - Secuencia: `Ce4 → Axe7 → Dxe7 → Cxe4 → dxe4`
  - Por qué tienta: Parece un intento activo de cambiar piezas menores, pero sin abrir el centro primero tu alfil de d3 y caballo de c3 controlan e4 con mayoría.
  - Regla de memoria: En la Ortodoxa, ...Ce4 solo funciona si antes simplificaron o si e4 está defendido; sin eso, Axe7 + Cxe4 + Axe4 gana un peón limpio.

### Contra Defensa Eslava (`D18`)

- **Jugada 5 · Evitar celada propia** — *Olvidar 5.a4 y jugar 5.e3? permite a las Negras retener el peón* (`mala`)
  - Secuencia: `e3 → b5 → a4 → b4`
  - Por qué tienta: Quien juega el Aceptado suele hacer 5.e3 por costumbre pensando que ...b5? pierde por a4, pero en la Eslava el peón de c6 ya sostiene b5 y el caballo de c3 estorba.
  - Regla de memoria: En la Eslava tras 4...dxc4, juega SIEMPRE 5.a4! antes de e3: si te olvidas, 5...b5! y 6...b4 te dejan con un peón de menos.
- **Jugada 5 · Castigar trampa rival** — *Clavar prematuramente con 5...Ag4? deja al alfil atrapado* (`mala`)
  - Secuencia: `Ag4 → Ce5 → Ah5 → g4 → Ag6`
  - Por qué tienta: Algunos jugadores de Eslava sacan el alfil hasta g4 en vez de f5 para clavar Cf3, olvidando que el caballo salta con fuerza a e5 atacando f7 y el alfil.
  - Regla de memoria: Si contra 5.a4 en la Eslava el rival saca 5...Ag4? en vez de 5...Af5, castiga inmediatamente con 6.Ce5! y g4-h4.
- **Jugada 6 · Castigar trampa rival** — *Saltar 6...Cd5? permite tomar todo el centro con e4!* (`imprecisa`)
  - Secuencia: `Cd5 → Axc4 → Cb4 → e4`
  - Por qué tienta: Las Negras intentan invadir la casilla b4 enseguida con ...Cd5-b4, pero descuidan el control de e4.
  - Regla de memoria: Si el rival quita su caballo de f6 con ...Cd5 antes de ...e6, recupera Axc4 y dispara e4! ganando tiempo sobre el alfil de f5.

### Variante Tartakower (`D59`)

- **Jugada 6 · Castigar trampa rival** — *Saltar 6...Ce4? sin ...h6 previo te regala centro y estructura* (`imprecisa`)
  - Secuencia: `Ce4 → Axe7 → Dxe7 → cxd5 → Cxc3`
  - Por qué tienta: Las Negras intentan copiar la Defensa Lasker una jugada antes (sin ...h6), pero tras los cambios quedas con mayoría central y presión directa sobre d5.
  - Regla de memoria: Si el rival intenta 6...Ce4 antes de 6...h6, castiga con 7.Axe7 Dxe7 8.cxd5! fortaleciendo tu centro con bxc3.
- **Jugada 7 · Evitar celada propia** — *No regalar la pareja de alfiles con 7.Axf6?* (`imprecisa`)
  - Secuencia: `Axf6 → Axf6 → cxd5 → exd5`
  - Por qué tienta: Parece cómodo simplificar y quitar tensión, pero entregas tu alfil de casillas oscuras por un caballo sin debilitar nada en el campo negro.
  - Regla de memoria: Ante 6...h6 retira SIEMPRE 7.Ah4 manteniendo la clavada; nunca regales la pareja de alfiles con 7.Axf6?.
- **Jugada 7 · Desvío rival** — *Desvío clásico: Defensa Lasker (7...Ce4)* (`buena`)
  - Secuencia: `Ce4 → Axe7 → Dxe7 → Tc1`
  - Por qué tienta: La otra gran defensa de campeonato del mundo: Emanuel Lasker buscaba simplificar dos piezas menores de golpe para liberar la estrechez negra.
  - Regla de memoria: Contra la Defensa Lasker (7...Ce4), responde 8.Axe7 Dxe7 9.Tc1! conservando la iniciativa en la columna c.
- **Jugada 8 · Castigar trampa rival** — *Recapturar 8...exd5? entierra al alfil de b7 y debilita c7* (`imprecisa`)
  - Secuencia: `exd5 → Ad3 → Ab7 → O-O`
  - Por qué tienta: Parece natural mantener un peón central en d5, pero tras 7...b6 ese peón bloquea la gran diagonal del futuro alfil de b7 y deja c7/c6 débiles.
  - Regla de memoria: Si tras 7...b6 8.cxd5 el rival come 8...exd5?, sonríe: su alfil de b7 queda muerto contra d5 y tu torre en c1 aplastará c7.

### Defensa Tarrasch (`D34`)

- **Jugada 4 · Castigar trampa rival** — *Intercalar 4...cxd4?? pierde un peón central limpio* (`trampa`)
  - Secuencia: `cxd4 → Dxd4 → Cc6 → Dd1 → exd5`
  - Por qué tienta: Muchos jugadores de club capturan en d4 pensando que tras 5.Dxd4 exd5 la posición es igual, pero olvidan que el caballo de g8 aún no ha salido a f6 para defender d5.
  - Regla de memoria: Si contra 4.cxd5 el rival intercala 4...cxd4??, come 5.Dxd4, retira a Dd1 ante ...Cc6 y cobra 7.Dxd5! con peón limpio de más.
- **Jugada 7 · Castigar trampa rival** — *Cerrar con 7...c4? (Tarrasch Sueca) cede el dominio central* (`imprecisa`)
  - Secuencia: `c4 → O-O → Ae7 → Ce5`
  - Por qué tienta: Para evitar que les aísles el peón en d5, muchos rivales cierran con 7...c4?, pero abandonan toda presión sobre d4 y te regalan la casilla e5 y la ruptura e4.
  - Regla de memoria: Si en la Tarrasch el rival cierra con ...c4?, enroca y salta con Ce5! destapando Ag2 sobre d5 y preparando e4.
- **Jugada 9 · Evitar celada propia** — *No capturar 9.dxc5? activando gratis el alfil negro* (`imprecisa`)
  - Secuencia: `dxc5 → Axc5 → Ag5 → d4`
  - Por qué tienta: Parece bonito aislar ya el peón de d5 comiendo 9.dxc5?, pero le ahorras un tiempo al alfil negro de e7 y le permites librarse de su debilidad empujando ...d4!.
  - Regla de memoria: En la Tarrasch nunca comas dxc5 antes de tiempo: juega 9.Ag5 manteniendo la tensión para que sean las Negras quienes coman ...cxd4 y tú bloquees d4 con Cxd4!.
- **Jugada 9 · Castigar trampa rival** — *Defender con 9...Ae6? pierde el peón de d5 en tres jugadas* (`trampa`)
  - Secuencia: `Ae6 → dxc5 → Axc5 → Axf6 → Dxf6`
  - Por qué tienta: Una jugada súper natural para sobreproteger d5, pero ahora sí dxc5! seguido de Axf6 destruye al único sostén del peón central.
  - Regla de memoria: Tras 9.Ag5 en la Tarrasch, si las Negras responden 9...Ae6? en vez de ...cxd4, castiga con 10.dxc5! Axc5 11.Axf6 Dxf6 12.Cxd5!.

## Apertura Escocesa (Blancas · ECO C44–C45)

### Variante Clásica (`C45`)

- **Jugada 5 · Castigar trampa rival** — *Trampa de club: 5...Cf6?? pierde pieza limpia tras 6.Cxc6!* (`trampa`)
  - Secuencia: `Cf6 → Cxc6 → bxc6 → Axc5`
  - Por qué tienta: Desarrollar el caballo atacando e4 parece súper natural, pero las Negras olvidan que su alfil de c5 está en el aire y la dama de d8 queda sobrecargada.
  - Regla de memoria: Tras 4...Ac5 5.Ae3, si el negro juega 5...Cf6??, castiga siempre con 6.Cxc6! y 7.Axc5 ganando pieza.
- **Jugada 6 · Evitar celada propia** — *Cuidado con el Blumenfeld: 6.Cb5 entrega e4 y h1 si no calculas hasta el final* (`imprecisa`)
  - Secuencia: `Cb5 → Axe3 → fxe3 → Dh4+`
  - Por qué tienta: Amenazar Cxc7+ parece demoledor, pero deja tu diagonal a7-g1 y tu peón de e4 vulnerables.
  - Regla de memoria: Contra 5...Df6 en la Escocesa, consolida primero con 6.c3 en vez de lanzarte a ciegas con 6.Cb5.

### Variante Schmidt (`C45`)

- **Jugada 5 · Castigar trampa rival** — *Desvío rival: 5...dxc6? entrega el final tras 6.Dxd8+ Rxd8* (`imprecisa`)
  - Secuencia: `dxc6 → Dxd8+ → Rxd8 → Cc3`
  - Por qué tienta: Abrir las líneas para la dama y el alfil de c8 parece liberar el juego negro, pero te permite forzar un final sin damas con mejor estructura.
  - Regla de memoria: Si ante 5.Cxc6 el rival retoma 5...dxc6?, cambia damas 6.Dxd8+ y disfruta de un final superior con tu mayoría en el flanco de rey.
- **Jugada 7 · Evitar celada propia** — *Imprecisión a evitar: 7.e5? deja al alfil de d3 bloqueado y cede actividad a 7...Cg4!* (`imprecisa`)
  - Secuencia: `e5 → Cg4 → O-O → Ac5`
  - Por qué tienta: Empujar e5 atacando el caballo parece ganar espacio como en la Mieses, pero aquí el negro ya tiene d5 y su caballo salta activo a g4 atacando e5.
  - Regla de memoria: Tras 6.Ad3 d5 no empujes 7.e5? (7...Cg4! y ...Ac5); cambia limpio 7.exd5 cxd5 8.O-O y golpea con 9.c4!.

### Variante Mieses (`C45`)

- **Jugada 6 · Castigar trampa rival** — *Trampa 1 de la Mieses: 6...Cg4?? regala el caballo a 7.Dxg4!* (`trampa`)
  - Secuencia: `Cg4 → Dxg4 → De7 → Ae2`
  - Por qué tienta: Saltar a g4 atacando e5 y f2 parece un contraataque feroz, pero al avanzar tu peón de e4 a e5 quedó abierta la diagonal d1-h5 de tu dama.
  - Regla de memoria: En la Mieses tras 6.e5, recuerda que la diagonal d1-h5 está abierta: 6...Cg4?? pierde el caballo en el acto ante 7.Dxg4!.
- **Jugada 9 · Evitar celada propia** — *Blunder fatal de club: 9.cxd5?? olvida la clavada de Aa6 y pierde la dama* (`trampa`)
  - Secuencia: `cxd5 → Axe2 → Axe2 → Dxe5`
  - Por qué tienta: Ver un caballo aparentemente colgado en d5 dispara el reflejo de comerlo, olvidando que el alfil de a6 apunta en línea recta a tu dama de e2.
  - Regla de memoria: Cuando el negro juegue 8...Aa6 en la Mieses, c4 está clavado contra De2: defiende con 9.b3! y nunca comas en d5.

### Gambito Escocés (`C44`)

- **Jugada 4 · Castigar trampa rival** — *Trampa clásica del Gambito Escocés: 4...Ac5 5.c3 dxc3? cae en 6.Axf7+!* (`trampa`)
  - Secuencia: `Ac5 → c3 → dxc3 → Axf7+ → Rxf7`
  - Por qué tienta: Tras 4...Ac5 5.c3 muchos jugadores de club devoran el segundo peón en c3 sin ver la geometría letal de f7 y d5.
  - Regla de memoria: Contra 4...Ac5 5.c3 dxc3??, sacrifica siempre 6.Axf7+! Rxf7 7.Dd5+ ganando el alfil de c5 y el rey negro.
- **Jugada 5 · Castigar trampa rival** — *Trampa de club: 5...Cg4? cae en 6.Axf7+! Rxf7 7.Cg5+* (`trampa`)
  - Secuencia: `Cg4 → Axf7+ → Rxf7 → Cg5+ → Rg8`
  - Por qué tienta: Atacar e5 con el caballo parece ahorrar el contragolpe ...d5, pero deja al caballo desprotegido en g4 y el punto f7 vulnerable.
  - Regla de memoria: Tras 4.Ac4 Cf6 5.e5, si el rival salta 5...Cg4?, castiga con 6.Axf7+! Rxf7 7.Cg5+ y 8.Dxg4.

### Variante Steinitz (`C45`)

- **Jugada 5 · Evitar celada propia** — *Trampa mortal de club: 5.g3?? pierde la torre de h1 tras 5...Dxe4+!* (`trampa`)
  - Secuencia: `g3 → Dxe4+ → Ae2 → Dxh1+`
  - Por qué tienta: Expulsar a la dama adelantada con un peón parece lógico y gratuito, pero abre la diagonal e4-h1 contra tu torre indefensa y deja e4 colgando con jaque.
  - Regla de memoria: Contra 4...Dh4 en la Escocesa, jamás juegues 5.g3?? (pierde la torre por 5...Dxe4+); desarrolla 5.Cc3!.
- **Jugada 7 · Castigar trampa rival** — *Desvío rival: si 7...De5?, 8.f4! expulsa la dama y deja c7 indefenso* (`mala`)
  - Secuencia: `De5 → f4 → Axc3+ → bxc3 → Dc5`
  - Por qué tienta: Volver con la dama a e5 parece defender c7 y mantener el alfil de b4, pero la dama queda expuesta al golpe de peón 8.f4!.
  - Regla de memoria: Si el negro intenta defender c7 con 7...De5?, golpea de inmediato con 8.f4! para desviar la dama y entrar en c7.

### Línea Malaniuk (`C45`)

- **Jugada 5 · Castigar trampa rival** — *Desvío de club: 5...Aa5? deja débil g7 tras 6.Cxc6 bxc6 7.Dd4!* (`imprecisa`)
  - Secuencia: `Aa5 → Cxc6 → bxc6 → Dd4`
  - Por qué tienta: Mantener el alfil activo en la diagonal a5-e1 parece más enérgico que volver a e7, pero aleja al alfil del flanco de rey.
  - Regla de memoria: Si ante 5.c3 el negro retira a 5...Aa5?, cambia 6.Cxc6 bxc6 y golpea de inmediato g7 con 7.Dd4!.
- **Jugada 6 · Castigar trampa rival** — *Error de orden: 6...Cf6? permite 7.Cxc6 bxc6 8.e5! con enorme iniciativa* (`imprecisa`)
  - Secuencia: `Cf6 → Cxc6 → bxc6 → e5`
  - Por qué tienta: Sacar el caballo de rey atacando e4 es reflejo automático, pero sin ...d6 el peón blanco de e4 puede saltar a e5 ganando tiempos.
  - Regla de memoria: Si el negro juega 6...Cf6 sin ...d6 en la Malaniuk, castiga con 7.Cxc6 bxc6 8.e5!.

## Apertura Inglesa (Blancas · ECO A10–A39)

### Siciliana Invertida (`A25`)

- **Jugada 6 · Evitar celada propia** — *Trampa a evitar: 6.b4? sin preparar regala el peón y abre a1* (`mala`)
  - Secuencia: `b4 → Cxb4 → Tb1 → Cc6`
  - Por qué tienta: Empujar b4 de inmediato parece ahorrar el tiempo de Tb1, pero el caballo de c6 y el alfil de g7 castigan al instante la torre desprotegida en a1.
  - Regla de memoria: En la Inglesa cerrada nunca juegues b4 sin apoyo detrás: primero Tb1 (y a3 si juegan ...a5), luego b4.
- **Jugada 8 · Desvío rival** — *Desvío de club: 8...Cd7?! cede espacio y permite 9.b5!* (`imprecisa`)
  - Secuencia: `Cd7 → b5 → Ce7 → Cf3`
  - Por qué tienta: Las Negras preparan ...f5 retirando el caballo de f6, pero entregan la iniciativa en el flanco de dama antes de resolver la tensión en b4.
  - Regla de memoria: Si el negro ignora b4 retirando el caballo en el otro flanco, empuja 9.b5! al instante y aprovecha la gran diagonal.

### Variante Simétrica (`A35`)

- **Jugada 6 · Castigar trampa rival** — *Desvío de club: 6...Cxc3?! 7.bxc3 regala la columna b y un centro fuerte* (`imprecisa`)
  - Secuencia: `Cxc3 → bxc3 → e5 → O-O`
  - Por qué tienta: Cambiar en c3 parece aliviar la presión sobre d5 y doblar peones blancos, pero en realidad refuerza d4 y abre la columna b para la torre blanca.
  - Regla de memoria: Si el negro cambia en c3, recaptura siempre bxc3: abres la columna b y tu alfil de g2 domina toda la diagonal.
- **Jugada 6 · Evitar celada propia** — *Imprecisión común: 6.Cxd5? permite 6...Dxd5 y 7...e5 con centro negro cómodo* (`imprecisa`)
  - Secuencia: `Cxd5 → Dxd5 → Ag2 → e5`
  - Por qué tienta: Simplificar en d5 parece práctico antes de fianchettar el alfil, pero permite que la dama negra se centralice sin perder tiempos.
  - Regla de memoria: En la Inglesa Simétrica con fianchetto, juega 6.Ag2 primero y deja la captura en d5 para después.

### Cuatro Caballos Inglesa (`A28`)

- **Jugada 4 · Castigar trampa rival** — *Desvío de club: 4...e4?! deja el peón de e4 aislado y vulnerable* (`imprecisa`)
  - Secuencia: `e4 → Cd2 → Cxd4 → Cdxe4`
  - Por qué tienta: Empujar ...e4 ataca el caballo de f3 y parece ganar espacio, pero ese peón avanzado queda sin soporte y expuesto a d5.
  - Regla de memoria: Contra 4.d4 e4?!, retira 5.Cd2 atacando e4 y prepara e3/d5 para desmoronar su cuña prematura.
- **Jugada 6 · Castigar trampa rival** — *Trampa táctica: 6...Cxe4?? cae en 7.Axd8 Cxc3 8.Cxc6!* (`mala`)
  - Secuencia: `Ce4 → Axd8 → Cxc3 → Cxc6`
  - Por qué tienta: Las Negras creen que pueden desclavarse atacando c3 y g5 a la vez, pero olvidan que su dama de d8 queda sin defensa.
  - Regla de memoria: Si tras 6.Ag5 el negro salta ...Ce4??, come la dama 7.Axd8 y ante ...Cxc3 responde 8.Cxc6! ganando pieza limpia.

### Sistema Botvinnik (`A26`)

- **Jugada 7 · Evitar celada propia** — *Trampa clásica: 7.f4? antes de enrocar pierde el enroque por ...Dh4+* (`mala`)
  - Secuencia: `f4 → exf4 → gxf4 → Dh4+`
  - Por qué tienta: Responder de golpe con f4 parece chocar de frente contra ...f5, pero con el rey todavía en e1 y el peón en g3 abres la fatal diagonal e1-h4.
  - Regla de memoria: En el Botvinnik, f4 solo se juega DESPUÉS de Cge2 y O-O; lanzarlo antes regala el enroque por ...Dh4+.
- **Jugada 9 · Desvío rival** — *Desvío típico: 9...Cxd5 10.cxd5 expulsa al caballo de c6 y abre la columna c* (`imprecisa`)
  - Secuencia: `Cxd5 → cxd5 → Ce7 → exf5`
  - Por qué tienta: Eliminar el molesto caballo de d5 parece lógico, pero al recapturar 10.cxd5 las Blancas ganan espacio, echan al caballo de c6 y abren la columna c hacia c7.
  - Regla de memoria: En el Botvinnik, si cambian en d5, recaptura casi siempre cxd5: ganas tiempo sobre c6 y abres la columna c.

### Dragón Invertido (`A29`)

- **Jugada 6 · Castigar trampa rival** — *Trampa clásica: si el negro deja el caballo en d5 (6...Ae6 7.O-O Ae7), 8.d4! y Cb5* (`imprecisa`)
  - Secuencia: `Ae6 → O-O → Ae7 → d4`
  - Por qué tienta: Defender d5 con 6...Ae6 parece muy natural y evita retirar el caballo a b6, pero deja el caballo en la mira de una ruptura central d4.
  - Regla de memoria: En el Dragón Invertido, si el negro no retira el caballo a b6 y lo sostiene con ...Ae6, enroca y golpea con d4! + Cb5.
- **Jugada 9 · Evitar celada propia** — *Imprecisión típica: 9.d4? sin preparar regala el peón central* (`mala`)
  - Secuencia: `d4 → exd4 → Cb5 → Af6`
  - Por qué tienta: Abrir el centro con d4 parece natural porque ya enrocaste, pero tras ...exd4 el caballo de c6 y el alfil de e7 sostienen todo y tú pierdes un peón.
  - Regla de memoria: Una vez el caballo negro se retiró a b6, no rompas con d4 sin apoyo: expande en el flanco de dama con a3-b4 y d3.

### Defensa Agincourt (`A13`)

- **Jugada 6 · Desvío rival** — *Desvío típico: 6...d4?! gana espacio pero entrega la casilla e4 y la gran diagonal* (`imprecisa`)
  - Secuencia: `d4 → e3 → c5 → exd4`
  - Por qué tienta: Empujar ...d4 parece cortar la diagonal de tu alfil de b2 antes de que salga, pero sin ...c5 detrás el peón avanzado queda colgado.
  - Regla de memoria: Si el negro avanza ...d4 antes de consolidar con ...c5, socava al instante con e3! y abre la gran diagonal para Ag2.
- **Jugada 8 · Evitar celada propia** — *Imprecisión común: 8.cxd5 exd5 9.d4? demasiado pronto libera al alfil de c8* (`imprecisa`)
  - Secuencia: `cxd5 → Cxd5 → Cc3 → Af6`
  - Por qué tienta: Cambiar en d5 parece simplificar hacia peones colgantes negros, pero hecho antes de e3 y Cc3 permite al negro desarrollar cómodamente sin tensión.
  - Regla de memoria: En la Agincourt mantén la tensión en c4 hasta completar e3, Cc3 y De2; cambiar pronto en d5 ayuda al negro a liberar sus piezas.

## Apertura Catalana (Blancas · ECO E01–E09)

### Catalana Abierta (`E04`)

- **Jugada 7 · Desvío rival** — *Error táctico rival: 7...cxd4? olvida la clavada de c6 tras 8.Cxd4!* (`imprecisa`)
  - Secuencia: `cxd4 → Cxd4 → Ad7 → Cxc6`
  - Por qué tienta: Comer el peón central d4 parece gratis, pero tu caballo de c6 sigue clavado al rey en e8 por Da4.
  - Regla de memoria: En la Catalana Abierta con Da4, recuerda la clavada de c6: tras 7...cxd4? responde 8.Cxd4! sumando la gran diagonal.
- **Jugada 9 · Evitar celada propia** — *Ojo táctico: tras 9...Tc8, NO dejes tu dama alineada en c4* (`buena`)
  - Secuencia: `Tc8 → Cxc6 → Axc6 → Axc6+`
  - Por qué tienta: 9...Tc8 es la jugada de libro que amenaza la descubierta ...Cxd4 atacando tu dama.
  - Regla de memoria: Cuando aparezca ...Tc8 frente a tu dama en c4, comprueba primero si 10.Cxc6 Axc6 11.Axc6+ te elimina el truco.

### Catalana Cerrada (`E06`)

- **Jugada 9 · Desvío rival** — *Desvío rival: 9...dxe4 10.Cxe4 deja al blanco con mando central* (`buena`)
  - Secuencia: `dxe4 → Cxe4 → c5 → Cxf6+`
  - Por qué tienta: Cambiar en e4 busca simplificar y activar el alfil de b7.
  - Regla de memoria: Tras 9.e4 dxe4 10.Cxe4, vigila siempre el truco típico Cxf6+ seguido de Cg5! mirando h7 y b7.

### Línea Clásica (`E05`)

- **Jugada 8 · Evitar celada propia** — *Error de pasividad: ignorar ...a6 dejando entrar 8...b5 entrega el flanco* (`imprecisa`)
  - Secuencia: `Dxc4 → b5 → Dc2 → Ab7`
  - Por qué tienta: Recuperar de inmediato el peón parece obvio, pero concede ...b5 con ganancia de tiempo sobre tu dama.
  - Regla de memoria: Cuando el negro juegue ...a6 en la Catalana Clásica, frena SIEMPRE ...b5 primero con 8.a4! antes de capturar en c4.

### Jaque en b4 (`E01`)

- **Jugada 5 · Desvío rival** — *Desvío táctico rival: 5...c5? regala pieza o peón ante 6.Axb4 cxb4 7.Da4+* (`mala`)
  - Secuencia: `c5 → Axb4 → cxb4 → Da4+`
  - Por qué tienta: Golpear el centro con ...c5 es una idea habitual de la Catalana, pero aquí el alfil de b4 queda en el aire frente a un jaque doble.
  - Regla de memoria: Con el alfil negro en b4 y el rey aún en e8, vigila siempre el doble Da4+ tras Axb4 cxb4.

### Cambio en d2 (`E04`)

- **Jugada 6 · Desvío rival** — *Alternativa rival: 6...dxc4 abre la gran diagonal y te devuelve 7.Cxc4* (`buena`)
  - Secuencia: `dxc4 → Cxc4 → O-O → Cf3`
  - Por qué tienta: Las Negras intentan ganar un peón o provocar concesiones antes de enrocar.
  - Regla de memoria: Tras ...Axd2+ Cxd2, si el rival abre con ...dxc4, retoma activo con Cxc4: activas caballo y Ag2 a la vez.

### Sistema Bogo-Catalán (`E01`)

- **Jugada 9 · Alternativa propia** — *Continuación natural tras 9...e5: 10.d5 gana espacio sobre el caballo* (`buena`)
  - Secuencia: `e5 → d5 → Cb8 → c5`
  - Por qué tienta: Las Negras bloquean el centro para limitar a tu alfil de g2.
  - Regla de memoria: En el Bogo-Catalán, si el rival cierra con ...e5, gana tiempo con d5 y ataca el flanco de dama con b4/c5.

## Apertura Vienesa (Blancas · ECO C25–C29)

### Gambito Vienés (`C29`)

- **Jugada 3 · Castigar trampa rival** — *Trampa 1: Aceptar el gambito (3...exf4?) devuelve el caballo a g8* (`mala`)
  - Secuencia: `exf4 → e5 → Cg8 → Cf3 → d6`
  - Por qué tienta: Un peón gratis en f4 parece irresistible, pero el caballo negro de f6 queda atrapado en la trayectoria del peón blanco de e4.
  - Regla de memoria: Contra 2...Cf6 3.f4, si el negro come en f4, responde siempre 4.e5!: su caballo vuelve a g8 y tú conquistas el centro.
- **Jugada 3 · Castigar trampa rival** — *Desvío de club: 3...Ac5? cae en el golpe 4.fxe5!* (`mala`)
  - Secuencia: `Ac5 → fxe5 → Cg8 → d4 → Ab4`
  - Por qué tienta: Las Negras sacan el alfil mirando a f2 y creen que, si capturas e5, podrán contraatacar con ...Cxe4 o ...Axg1.
  - Regla de memoria: Ante 3...Ac5? sin haber golpeado el centro, 4.fxe5! y 5.d4 ganan un peón y barren el centro.
- **Jugada 8 · Evitar celada propia** — *No olvides la captura al paso: 8.O-O? deja eterno al caballo de e4* (`imprecisa`)
  - Secuencia: `O-O → Ae6 → Ce2 → c5`
  - Por qué tienta: Enrocar parece seguro y natural, pero pierdes la única oportunidad de capturar al paso en f6 y abrir la columna f.
  - Regla de memoria: Si el negro juega ...f5 en el Gambito Vienés, captura al paso 8.exf6 de inmediato para abrir la columna f.

### Línea Principal (`C28`)

- **Jugada 3 · Castigar trampa rival** — *Truco central 3...Cxe4?: castígalo con 4.Dh5! (nunca Cxe4?)* (`trampa`)
  - Secuencia: `Cxe4 → Dh5 → Cd6 → Ab3 → Cc6`
  - Por qué tienta: Las Negras intentan el truco del tenedor central esperando 4.Cxe4?? d5!, recuperando la pieza con centro superior.
  - Regla de memoria: Tras 3.Ac4 Cxe4?, NUNCA captures el caballo: juega 4.Dh5! atacando mate en f7 y el peón de e5.
- **Jugada 4 · Castigar trampa rival** — *Desvío de club 4...Ac5?: lanza f4 de inmediato* (`imprecisa`)
  - Secuencia: `Ac5 → f4 → d6 → Cf3 → Ag4`
  - Por qué tienta: Parece natural copiar el alfil a c5, pero sin clavar c3 las Negras no impiden que montes el ataque f4 con ganancia de iniciativa.
  - Regla de memoria: Cuando el rival juega ...Ac5 sin clavar en b4, ya tienes d3 sosteniendo e4 y puedes golpear con 5.f4!.
- **Jugada 5 · Evitar celada propia** — *Por qué 5.Cf3? desperdicia el espíritu vienés* (`imprecisa`)
  - Secuencia: `Cf3 → d5 → exd5 → Cxd5`
  - Por qué tienta: Sacar el caballo a f3 parece lo más automático, pero tapona tu propio peón de f2 y deja a las Negras igualar cómodamente en el centro.
  - Regla de memoria: En la Vienesa tranquila, el caballo de rey va a e2, nunca a f3, para que el peón de f4 quede libre.

### Variante Max Lange (`C25`)

- **Jugada 4 · Alternativa propia** — *Trampa 3: Romper el espejo con 4.Dg4! quitando el enroque* (`buena`)
  - Secuencia: `Dg4 → Rf8 → d4 → exd4`
  - Por qué tienta: Como el negro copió 3...Ac5 antes de sacar su caballo de g8, el peón de g7 quedó sin defensa natural.
  - Regla de memoria: Si tras 2...Cc6 3.Ac4 el rival copia con 3...Ac5, recuerda que 4.Dg4! rompe la simetría y arrebata el enroque.
- **Jugada 4 · Castigar trampa rival** — *Celada de club: el mate del pastor prematuro 4...Dh4?* (`mala`)
  - Secuencia: `Dh4 → g3 → Df6 → Cf3`
  - Por qué tienta: En partidas rápidas muchos jugadores intentan 4...Dh4 amenazando mate en f2 aprovechando que tu caballo aún no salió a f3.
  - Regla de memoria: Ante el mate del pastor 4...Dh4?, juega tranquilo 5.g3 y 6.Cf3: la dama negra se convierte en el blanco de Cd5.
- **Jugada 6 · Castigar trampa rival** — *Descuido rival 6...Ag4?: deja el alfil de c5 en el aire* (`imprecisa`)
  - Secuencia: `Ag4 → Cxc5 → dxc5 → h3`
  - Por qué tienta: Clavar el caballo de f3 parece activo, pero olvida que el alfil de c5 queda sin casilla de retirada buena.
  - Regla de memoria: Si el rival ignora 6.Ca4, come en c5 de inmediato: le doblas peones en c sin darle ni siquiera la columna a.

### Ataque Frankenstein-Drácula (`C27`)

- **Jugada 4 · Evitar celada propia** — *Trampa 2: NUNCA recaptures 4.Cxe4? por la horquilla 4...d5!* (`mala`)
  - Secuencia: `Cxe4 → d5 → Axd5 → Dxd5`
  - Por qué tienta: Parece que el negro se dejó un caballo gratis en e4, pero tu alfil en c4 y tu caballo en e4 forman el blanco perfecto para un tenedor de peón.
  - Regla de memoria: Contra 3.Ac4 Cxe4, JAMÁS juegues 4.Cxe4? por 4...d5!: tu respuesta única y feroz es 4.Dh5!.
- **Jugada 4 · Castigar trampa rival** — *Error fatal 4...g6??: 5.Dxe5+ gana la torre de h8* (`mala`)
  - Secuencia: `g6 → Dxe5+ → De7 → Dxh8`
  - Por qué tienta: El rival intenta echar a la dama con ganancia de tiempo sin ver que el peón de e5 queda indefenso con jaque.
  - Regla de memoria: Si el rival responde 4...g6?? contra 4.Dh5!, come en e5 con jaque (5.Dxe5+) y cobra la torre de h8.
- **Jugada 7 · Castigar trampa rival** — *Error 7...Cf5?: 8.Dd5 sigue amenazando mate y c7* (`mala`)
  - Secuencia: `Cf5 → Dd5 → De7 → Cxc7+`
  - Por qué tienta: Intentar bloquear la columna f con el caballo parece ahorrar el avance debilitador ...f5, pero abandona el control de c7.
  - Regla de memoria: Tras 7.Df3, si el rival bloquea con 7...Cf5?, juega igualmente 8.Dd5! y 9.Cxc7+ ganando la torre sin compensación.

### Sistema Mieses (`C26`)

- **Jugada 3 · Alternativa propia** — *Alternativa romántica: 3.f4 exf4 4.Cf3 g5 (ruta Hamppe-Muzio / Allgaier)* (`buena`)
  - Secuencia: `f4 → exf4 → Cf3 → g5 → h4`
  - Por qué tienta: Contra 2...Cc6 el gambito 3.f4 es un sacrificio de verdad (no existe e5 echando un caballo de f6) y conduce a ataques clásicos violentos.
  - Regla de memoria: Contra 2...Cc6, 3.g3 es el camino estratégico seguro; 3.f4 abre la puerta a los sacrificios románticos Muzio y Allgaier.
- **Jugada 5 · Castigar trampa rival** — *Ataque prematuro 5...Df6?: Cd5 castiga la dama expuesta* (`mala`)
  - Secuencia: `Df6 → Cf3 → Ag4 → Cd5`
  - Por qué tienta: Un clásico de partidas rápidas: el negro busca mate rápido en f2 antes de desarrollar sus piezas menores.
  - Regla de memoria: Contra salidas tempranas de dama a f6 mirando f2, desarrolla con Cf3 y golpea con Cd5 atacando dama y c7.
- **Jugada 6 · Castigar trampa rival** — *Retirada errónea 6...Ab4+?: ganas espacio gratis en el ala de dama* (`imprecisa`)
  - Secuencia: `Ab4+ → c3 → Aa5 → b4`
  - Por qué tienta: El negro quiere salvar su alfil con jaque, pero acaba regalando tiempos de expansión a tus peones.
  - Regla de memoria: Si el rival escapa de Ca4 con ...Ab4+?, empújalo con c3 y b4 ganando espacio gratis antes de rematar en b6.

### Variante Falkbeer (`C26`)

- **Jugada 4 · Castigar trampa rival** — *Desvío 4...Ag4?: 5.Cge2 bloquea fácil y conserva la diagonal* (`imprecisa`)
  - Secuencia: `Ag4 → Cge2 → Cxd5 → Ag2`
  - Por qué tienta: El negro intenta fastidiar a la dama antes de recapturar en d5 para descolocar tus piezas.
  - Regla de memoria: Si el negro intercala 4...Ag4? antes de retomar en d5, tapa tranquilo con 5.Cge2 y despliega Ag2 con ganancia de tiempo.
- **Jugada 5 · Castigar trampa rival** — *Retirada pasiva 5...Cb6?: te deja estructura intacta y ventaja de desarrollo* (`imprecisa`)
  - Secuencia: `Cb6 → Cf3 → Cc6 → O-O`
  - Por qué tienta: Evitar el cambio en c3 parece conservar el caballo, pero cede la iniciativa y te deja sin ninguna debilidad en el ala de dama.
  - Regla de memoria: Si el rival retira 5...Cb6? en vez de cambiar en c3, juega Cf3, O-O, Te1 y d4 disfrutando de estructura limpia.
- **Jugada 6 · Evitar celada propia** — *Evita 6.dxc3?: cambia damas y pierdes el derecho al enroque* (`imprecisa`)
  - Secuencia: `dxc3 → Dxd1+ → Rxd1 → Cc6`
  - Por qué tienta: Abrir la diagonal del alfil de c1 parece rápido, pero entrega la iniciativa y deja tu rey sin enroque.
  - Regla de memoria: En la Falkbeer tras 5...Cxc3, recaptura SIEMPRE 6.bxc3 para abrir la columna b y apoyar d4.

## Gambito de Rey (Blancas · ECO C30–C39)

### Gambito Aceptado Clásico (`C37`)

- **Jugada 4 · Desvío rival** — *Gambito Muzio: ante 4...g4?! puedes sacrificar en 5.O-O!* (`imprecisa`)
  - Secuencia: `g4 → O-O → gxf3 → Dxf3`
  - Por qué tienta: Expulsar tu caballo de f3 parece ganar un peón o la iniciativa.
  - Regla de memoria: Ante 4...g4 en el Gambito de Rey con Ac4, recuerda el legendario Gambito Muzio: 5.O-O! y 6.Dxf3 contra f7.
- **Jugada 8 · Castigar trampa rival** — *Error negro: 8...Dd7? no frena 9.g3 y 9...g4 abre el rey negro* (`imprecisa`)
  - Secuencia: `Dd7 → g3 → g4 → Ch4`
  - Por qué tienta: La dama quiere defender f7 y conectarse con las torres, pero abandona e7 y d8.
  - Regla de memoria: Tras Db3 en el Gambito de Rey, usa siempre la ruptura g3! para volar el escudo f4-g5 y activar tu torre de f1.

### Defensa Fischer (`C34`)

- **Jugada 8 · Desvío rival** — *Desvío rival: 8...fxg3?? abre la columna f y regala mate rápido* (`mala`)
  - Secuencia: `fxg3 → Axf7+ → Rxf7 → Ce5+`
  - Por qué tienta: Comer en g3 parece destrozar el escudo del rey blanco en g1.
  - Regla de memoria: En la Defensa Fischer tras 8.g3, si el negro come ...fxg3??, golpea al instante con Axf7+ y Ce5+ doble.

### Defensa Moderna (`C36`)

- **Jugada 5 · Desvío rival** — *Si 5...Ad7, cambia 6.Axd7+ y conserva una estructura limpia* (`buena`)
  - Secuencia: `Ad7 → Axd7+ → Cbxd7 → c4`
  - Por qué tienta: Cubrir de alfil evita doblar peones en c6.
  - Regla de memoria: Si ante 5.Ab5+ el negro cubre con ...Ad7, simplifica Axd7+ y reclama el centro con c4.

### Contragambito Falkbeer (`C32`)

- **Jugada 4 · Evitar celada propia** — *Error de orden: 4.c4? retrasa el desarrollo y deja viva la cuña e4* (`imprecisa`)
  - Secuencia: `c4 → Cf6 → d3 → Ab4+`
  - Por qué tienta: Intentar aferrarte al peón extra con c4 ignora que la cuña negra en e4 bloquea tu caballo de g1 y abre vías contra e1.
  - Regla de memoria: Ante el Falkbeer (2...d5 3.exd5 e4), rompe SIEMPRE con 4.d3 para abrir tu alfil y eliminar la cuña.

### Defensa Clásica (`C30`)

- **Jugada 7 · Desvío rival** — *Desvío rival: si 7...exf4, recapturas 8.Cxb6 axb6 9.Axf4 con pareja de alfiles* (`buena`)
  - Secuencia: `exf4 → Cxc5 → dxc5 → Axf4`
  - Por qué tienta: Abrir la columna f permite activar al caballo de e5 o aliviar la presión sobre d5.
  - Regla de memoria: Contra ...Ac5 en el Gambito de Rey rehusado, maniobra Ca4-Cxb6 para reconquistar tu enroque corto y la pareja de alfiles.

### Gambito Kieseritzky (`C39`)

- **Jugada 8 · Desvío rival** — *Trampa clásica: si 8...De7?! clava el rey, cubre con 9.De2* (`buena`)
  - Secuencia: `De7 → De2 → d5 → Cd2`
  - Por qué tienta: Clavar al caballo de e4 parece ganar una pieza en la columna e.
  - Regla de memoria: En el Kieseritzky tras ...Cxe4 Axf4, no temas ...De7: cubre con De2 y combate el caballo con Cd2.

## Apertura de los Cuatro Caballos (Blancas · ECO C46–C49)

### Escocesa de Cuatro Caballos (`C47`)

- **Jugada 5 · Castigar trampa rival** — *Desvío de club: 5...Cxd4?! 6.Dxd4 deja tu dama intocable en el centro* (`imprecisa`)
  - Secuencia: `Cxd4 → Dxd4 → d6 → Af4`
  - Por qué tienta: Cambiar caballos en d4 parece simplificar hacia una posición tranquila, pero al no haber caballo negro en c6 tu dama queda impune en d4 ganando espacio.
  - Regla de memoria: Si el negro cambia 5...Cxd4?!, retoma 6.Dxd4 sin miedo: sin caballo en c6, tu dama manda en todo el tablero.
- **Jugada 7 · Castigar trampa rival** — *Trampa táctica: 7...O-O? sin ...d5 deja al negro sin centro tras 8.e5!* (`imprecisa`)
  - Secuencia: `O-O → e5 → Te8 → O-O`
  - Por qué tienta: Enrocar antes de disputar el centro con ...d5 parece prudente, pero regala la iniciativa al avance 8.e5! y el ataque directo sobre h7.
  - Regla de memoria: Si tras 7.Ad3 el negro enroca sin jugar ...d5, empuja 8.e5! de inmediato para abrir la diagonal de Ad3 hacia h7.

### Española de Cuatro Caballos (`C48`)

- **Jugada 6 · Desvío rival** — *Desvío de club: 6...Cd4?! permite 7.Cxd4 exd4 8.Ce2 ganando iniciativa en el centro* (`imprecisa`)
  - Secuencia: `Cd4 → Cxd4 → exd4 → Ce2`
  - Por qué tienta: Saltar a d4 parece molestar al alfil de b5 y aliviar la estrechez negra, pero deja un peón aislado en d4 tras el cambio de caballos.
  - Regla de memoria: Ante un salto prematuro ...Cd4 en la Española de Cuatro Caballos, cambia Cxd4 y retira Ce2 atacando el peón de d4.
- **Jugada 8 · Castigar trampa rival** — *Trampa clásica: 8...g5?! rompe el enroque negro y cae ante 9.Cxg5!* (`mala`)
  - Secuencia: `g5 → Cxg5 → hxg5 → Axg5`
  - Por qué tienta: Romper la clavada a toda costa con ...g5 parece liberar al caballo de f6, pero desnuda por completo al rey enrocado en g8.
  - Regla de memoria: Si el rival rompe tu clavada Ah4 empujando ...g5? con el rey ya en g8, sacrifica 9.Cxg5! hxg5 10.Axg5 seguido de Cd5 y Df3.

### Contragambito Rubinstein (`C48`)

- **Jugada 5 · Evitar celada propia** — *Trampa clásica: 5.Cxe5? antes de retirar el alfil permite 5...De7!* (`imprecisa`)
  - Secuencia: `Cxe5 → De7 → Cf3 → Cxb5`
  - Por qué tienta: Comer el peón de e5 parece ganar material gratis mientras tu alfil de b5 está defendido, pero 5...De7 ataca el caballo y amenaza comerse el alfil y el peón de e4.
  - Regla de memoria: Contra 4...Cd4 retira SIEMPRE 5.Aa4! primero (o cambia 5.Cxd4); comer 5.Cxe5? de golpe cae en 5...De7!.
- **Jugada 6 · Castigar trampa rival** — *Desvío de club: 6...De7?! pierde otro tiempo ante 7.Cd3 y consolidación* (`imprecisa`)
  - Secuencia: `De7 → Cd3 → Ab6 → O-O`
  - Por qué tienta: Las Negras intentan el mismo truco ...De7 esperando recuperar e4, pero como tu alfil ya está a salvo en a4 el caballo se retira a d3 atacando c5 y defendiendo todo.
  - Regla de memoria: Una vez retiraste a 5.Aa4 y comiste 6.Cxe5, la respuesta universal contra ...O-O o ...De7 es 7.Cd3! atacando el alfil de c5.

### Gambito Belgrado (`C47`)

- **Jugada 5 · Desvío rival** — *Desvío típico: 5...Cxd5 6.exd5 deja al caballo de c6 sin buenas casillas* (`imprecisa`)
  - Secuencia: `Cxd5 → exd5 → Cb4 → Ac4`
  - Por qué tienta: Eliminar el amenazante caballo de d5 parece sensato, pero 6.exd5 abre la columna e contra el rey negro todavía en e8.
  - Regla de memoria: Si el negro cambia 5...Cxd5 contra el Belgrado, retoma 6.exd5 y apunta rápido a la columna e con Ac4, O-O y Te1.
- **Jugada 7 · Castigar trampa rival** — *Trampa mortal: 7...Ae7? cae en 8.Cxe4 fxe4 9.Dxe4 con ataque ganador* (`mala`)
  - Secuencia: `Ae7 → Cxe4 → fxe4 → Dxe4`
  - Por qué tienta: Intentar desclavar el rey con 7...Ae7 parece lógico para poder enrocar, pero cede el centro y deja el rey negro destrozado.
  - Regla de memoria: Si el negro responde pasivamente 7...Ae7?, captura 8.Cxe4 fxe4 9.Dxe4 y ataca por las casillas claras y la columna e.

### Variante Simétrica (`C49`)

- **Jugada 7 · Castigar trampa rival** — *Trampa clásica del espejo: copiar 7...Ag4? pierde ante 8.Cd5!* (`mala`)
  - Secuencia: `Ag4 → Cd5 → Cd4 → Axf6`
  - Por qué tienta: Seguir copiando al blanco con 7...Ag4 parece mantener la simetría intacta, pero tu tiempo de ventaja decide con el salto 8.Cd5.
  - Regla de memoria: En la Cuatro Caballos Simétrica, si el negro te copia con 7...Ag4?, salta al instante 8.Cd5! para castigar el espejo.
- **Jugada 9 · Evitar celada propia** — *Imprecisión de orden: 9.d4? sin Te1 permite 9...Ag4 o 9...exd4 perdiendo control de e4* (`imprecisa`)
  - Secuencia: `d4 → h6 → Ah4 → exd4`
  - Por qué tienta: Empujar d4 de inmediato parece ahorrar el tiempo de Te1, pero deja tu peón de e4 sin el respaldo de la torre en cuanto cambien en d4.
  - Regla de memoria: Antes de romper con d4 en la Cuatro Caballos Simétrica, defiende siempre e4 con 9.Te1!

### Doble Española (`C49`)

- **Jugada 7 · Evitar celada propia** — *Trampa clásica: 7.Cxe5?! no gana peón por 7...Axc3 y 8...Cxe4* (`imprecisa`)
  - Secuencia: `Cxe5 → Te8 → Cf3 → Axc3`
  - Por qué tienta: El peón de e5 parece indefenso tras 6...dxc6, pero las Negras tienen dos formas directas de recuperarlo con actividad superior.
  - Regla de memoria: Tras 6.Axc6 dxc6, el peón de e5 está envenenado por ...Te8; juega primero 7.d3! y maniobra con calma.
- **Jugada 9 · Desvío rival** — *Desvío típico: 9...Ac5 permite 10.Cg3 y 11.c3 preparando d4* (`buena`)
  - Secuencia: `Ac5 → Cg3 → Cf8 → c3`
  - Por qué tienta: Retirar el alfil antes de que juegues c3 evita perder un tiempo, pero te permite ocupar g3 y preparar el golpe central d4 con total tranquilidad.
  - Regla de memoria: Tras 9.Ce2, continúa con Cg3 y c3: limitas el alfil de casillas oscuras y preparas tanto Cf5 como d4.

## Apertura Reti (Blancas · ECO A04–A09)

### Reti Clásica (`A09`)

- **Jugada 6 · Desvío rival** — *Desvío típico: 6...dxc4 7.bxc4 cede el centro y activa tu diagonal de dama* (`imprecisa`)
  - Secuencia: `dxc4 → bxc4 → c5 → Ab2`
  - Por qué tienta: Cambiar en c4 parece ganar estructura al obligarte a recapturar con el peón de b, pero en realidad te entrega la columna b y un centro móvil con d4.
  - Regla de memoria: Si el negro captura ...dxc4 contra 6.b3, recaptura siempre bxc4: ganas mayoría central y la columna b abierta.
- **Jugada 8 · Evitar celada propia** — *Imprecisión común: 8.d4?! antes de e3 permite ...cxd4 y simplificaciones cómodas* (`imprecisa`)
  - Secuencia: `d4 → cxd4 → Cxd4 → Cxd4`
  - Por qué tienta: Empujar d4 en la jugada 8 parece tomar el centro por fin, pero tras ...cxd4 y ...dxc4 tus piezas del flanco de dama aún no están coordinadas.
  - Regla de memoria: En la Réti Clásica juega primero e3, Cc3 y De2 antes de tocar d4; la fuerza está en mantener la tensión hasta que tus piezas pesadas lleguen.

### Gambito Reti (`A09`)

- **Jugada 3 · Evitar celada propia** — *Trampa clásica de Ca3: ante 3...e5, ¡NO comas 4.Cxe5? porque pierdes pieza!* (`trampa`)
  - Secuencia: `e5 → Cxe5 → Axa3 → Da4+ → Cd7`
  - Por qué tienta: Si las Negras golpean con 3...e5, el peón parece gratis para el caballo de f3, pero capturar 4.Cxe5? abre la fatal diagonal f8-a3 contra tu caballo de a3.
  - Regla de memoria: Tras 3.Ca3 e5, NUNCA captures 4.Cxe5? (pierde por 4...Axa3 5.Da4+ Cd7!): juega simplemente 4.Cxc4! atacando e5.
- **Jugada 3 · Castigar trampa rival** — *Trampa clásica: defender el peón con 3...b5? permite 4.Cxb5 y destruye el flanco* (`mala`)
  - Secuencia: `b5 → Cxb5 → c6 → Ca3`
  - Por qué tienta: Las Negras intentan aferrarse al peón ganado con ...b5, olvidando que el caballo de a3 controla precisamente esa casilla.
  - Regla de memoria: Si el rival intenta aferrarse al peón con 3...b5? contra 3.Ca3, cómetelo al instante con 4.Cxb5!.

### Respuesta Avance (`A09`)

- **Jugada 5 · Castigar trampa rival** — *Desvío prematuro: 5...e4? regala el peón central y abre la diagonal de Ag2* (`mala`)
  - Secuencia: `e4 → dxe4 → Cf6 → O-O`
  - Por qué tienta: Empujar ...e4 parece ganar espacio y atacar f3, pero sin desarrollo en el flanco de rey solo deja ambos peones avanzados colgando.
  - Regla de memoria: Contra 2...d4, 5.d3 frena ...e4 por completo; si el negro lo empuja igual, captura 6.dxe4! y consolida el peón de más.
- **Jugada 7 · Evitar celada propia** — *Trampa táctica: 7.b4?! sin preparar permite 7...Axb4 y debes saber compensar* (`imprecisa`)
  - Secuencia: `b4 → Axb4 → Cxe5 → Cxe5`
  - Por qué tienta: Sacrificar b4 estilo Gambito Benko invertido parece muy agresivo, pero si el negro captura con alfil y enroca rápido, sin e3 previo te quedas sin romper su centro.
  - Regla de memoria: Primero golpea el centro con 7.e3! y abre la columna e; prepara b4 después con a3 y Ca3/Cbd2.

### Ataque Indio de Rey (`A07`)

- **Jugada 7 · Desvío rival** — *Desvío típico: 7...dxe4 8.dxe4 despeja la casilla c4 para tu caballo y la diagonal de Ag2* (`imprecisa`)
  - Secuencia: `dxe4 → dxe4 → Cc6 → c3`
  - Por qué tienta: Cambiar en e4 busca evitar tu cuña e5, pero deja un centro simétrico donde tu caballo llega a c4 con enorme actividad y tu peón de e4 domina d5.
  - Regla de memoria: Si el negro cambia ...dxe4, retoma dxe4, juega c3 para quitarle d4 y activa Cc4 + De2 + Td1.
- **Jugada 9 · Evitar celada propia** — *Error estratégico: 9.exd5?! exd5 regala la iniciativa y libera al alfil de c8* (`imprecisa`)
  - Secuencia: `exd5 → exd5 → Cf1 → Te8`
  - Por qué tienta: Cambiar en d5 parece abrir la columna e para tu torre, pero en realidad quita toda la fuerza al ataque al rey y deja que el alfil negro de c8 salga libremente.
  - Regla de memoria: En el Ataque Indio de Rey nunca cambies exd5 sin motivo táctico: tu ataque vive de cerrar con 9.e5! y echar al caballo de f6.

### Doble Fianchetto (`A05`)

- **Jugada 6 · Castigar trampa rival** — *Trampa táctica: 6...e5? sin apoyo pierde un peón en el centro* (`mala`)
  - Secuencia: `e5 → dxe5 → Cg4 → O-O`
  - Por qué tienta: Las Negras intentan golpear de inmediato con 6...e5 creyendo que tras dxe5 dxe5 el cambio de damas lo iguala todo, pero olvidan que el alfil de b2 también apunta a e5.
  - Regla de memoria: Con tu alfil en b2 y caballo en f3, si el negro juega ...e5 sin ...Cbd7 ni ...Te8 detrás, captura dxe5! ganando material o iniciativa.
- **Jugada 9 · Evitar celada propia** — *Imprecisión común: 9.d5?! demasiado pronto entierra a tu propio alfil de b2* (`imprecisa`)
  - Secuencia: `d5 → a5 → Cc3 → Cc5`
  - Por qué tienta: Empujar d5 parece ganar espacio en el centro, pero cierra la diagonal del alfil de b2 y regala la casilla c5 al caballo negro.
  - Regla de memoria: En el Doble Fianchetto evita cerrar con d5 salvo que ganes espacio concreto: tu alfil de b2 necesita la diagonal abierta.

### Contra Sistema Eslavo (`A06`)

- **Jugada 3 · Evitar celada propia** — *Trampa clásica: 3.e4? prematuro contra ...c6 regala el centro y el desarrollo* (`mala`)
  - Secuencia: `e4 → dxe4 → Cg5 → Cf6`
  - Por qué tienta: La ruptura e4 es el objetivo estratégico contra la pirámide negra, pero jugarla en la jugada 3 sin fianchetto ni enroque regala un peón central limpio.
  - Regla de memoria: Contra 2...c6, NUNCA rompas con 3.e4 sin piezas detrás: completa primero b3-Ab2, g3-Ag2, O-O, d3 y Cbd2, y solo entonces prepara e4.
- **Jugada 9 · Desvío rival** — *Desvío de club: 9...dxc4?! 10.Cxc4 te regala un caballo ideal y la gran diagonal* (`imprecisa`)
  - Secuencia: `dxc4 → Cxc4 → O-O → e4`
  - Por qué tienta: Cambiar en c4 parece ganar flexibilidad central, pero entrega el puesto avanzado de c4 a tu caballo y despeja la diagonal h1-a8 para tu alfil de g2.
  - Regla de memoria: Si el negro cede la tensión con ...dxc4, retoma 10.Cxc4!: el caballo brilla en c4 y el alfil de g2 cobra vida.

## Ataque Trompowsky (Blancas · ECO A45)

### Respuesta Caballo e4 (`A45`)

- **Jugada 9 · Desvío rival** — *Trampa posicional: si 9...Axg3, 10.hxg3 abre la columna h gratis* (`buena`)
  - Secuencia: `Axg3 → hxg3 → h6 → Ce5`
  - Por qué tienta: Doblar los peones g blancos parece dañar la estructura del rey blanco.
  - Regla de memoria: No temas ...Axg3 en el Trompowsky/Londres: retoma hxg3 y usa la columna h abierta con tu torre sin mover.

### Respuesta Central (`A45`)

- **Jugada 5 · Desvío rival** — *Desvío rival: 5...O-O permite 6.c5! ganando espacio sobre el alfil* (`imprecisa`)
  - Secuencia: `O-O → c5 → Ae7 → Ad3`
  - Por qué tienta: Enrocar rápido parece seguro, pero deja que tu peón de c4 empuje a c5 desalojando al alfil de d6.
  - Regla de memoria: En el Trompowsky contra 2...d5, si el negro enroca antes de cambiar ...dxc4, empuja c5! ganando espacio gratis.

### Contra c5 (`A45`)

- **Jugada 5 · Desvío rival** — *Error de piloto automático: 5...Dxb2?? cuelga la dama ante 6.Dxb2* (`mala`)
  - Secuencia: `Dxb2 → Dxb2 → f5 → Cc3`
  - Por qué tienta: Muchos jugadores comen b2 por reflejo tras ...Db6, olvidando que tu retirada 5.Dc1 defiende exactamente b2.
  - Regla de memoria: La retirada 5.Dc1 es el escudo exacto contra ...Db6: si el rival se despista comiendo b2, cobra la dama.

### Respuesta Sólida (`A45`)

- **Jugada 3 · Desvío rival** — *Desvío rival: 3...Ae7 cede iniciativa ante 4.e5 Cd5 5.Axe7* (`imprecisa`)
  - Secuencia: `Ae7 → e5 → Cd5 → Axe7`
  - Por qué tienta: Desclavar rápido con ...Ae7 parece prudente, pero regala el avance central e5 con ganancia de tiempo.
  - Regla de memoria: Si ante 3.e4 el negro evita ...h6 y juega 3...Ae7, empuja 4.e5! y simplifica en e7 para tomar espacio.

### Variante Raptor (`A45`)

- **Jugada 3 · Desvío rival** — *Aceptación arriesgada: 3...Cxg5? 4.hxg5 abre tu columna h gratis* (`imprecisa`)
  - Secuencia: `Cxg5 → hxg5 → e6 → Cf3`
  - Por qué tienta: Ganar la pareja de alfiles parece tentador, pero entrega la columna h abierta a tu torre de h1.
  - Regla de memoria: En la Raptor (3.h4!), si el rival come en g5, retoma hxg5: tu torre de h1 ya dispara hacia h7.

### Esquema Fianchetto (`A45`)

- **Jugada 6 · Desvío rival** — *Plan típico rival: si 6...f5 temprano, ataca d5 con Ce2 y c4* (`buena`)
  - Secuencia: `f5 → Ce2 → d5 → c4`
  - Por qué tienta: Avanzar el peón doblado ...f5 busca ganar espacio en el ala de rey, pero deja debilidades en e5.
  - Regla de memoria: Ante los peones doblados f6/f5 en el Trompowsky fianchetto, mantén libre g2 y golpea con c4.

## Apertura del Alfil (Blancas · ECO C23–C24)

### Defensa Berlín (`C24`)

- **Jugada 3 · Desvío rival** — *Trampa de club: 3...Cxe4? 4.dxe4 no entrega nada* (`mala`)
  - Secuencia: `Cxe4 → dxe4 → d5 → exd5`
  - Por qué tienta: Algunos jugadores creen que 3...Cxe4 seguido de ...d5 recupera la pieza, igual que en la Petrov con Cf3.
  - Regla de memoria: Tras 1.e4 e5 2.Ac4 Cf6 3.d3, ...Cxe4?? simplemente regala el caballo: captura 4.dxe4 y ante ...d5 juega 5.exd5.
- **Jugada 7 · Castigar trampa rival** — *Codicia castigada: 7...exd3?? abre la diagonal de mate en f7* (`mala`)
  - Secuencia: `exd3 → Axf7+ → Rd7 → Dxd3`
  - Por qué tienta: Las Negras comen otro peón olvidando que su punto f7 está siendo atacado por dos piezas y que el alfil de b3 mantiene la clavada.
  - Regla de memoria: Cuando 7.Cg5 presione f7 junto a Ab3, prioriza O-O: si el rival se entretiene comiendo ...exd3??, castiga con Axf7+.

### Gambito Urusov (`C24`)

- **Jugada 4 · Desvío rival** — *Alternativa sólida rival: 4...d5 evita la caída de f7* (`buena`)
  - Secuencia: `d5 → exd5 → Ab4+ → c3`
  - Por qué tienta: Las Negras devuelven el peón para neutralizar tu alfil de c4 y desarrollar rápido.
  - Regla de memoria: Si contra el Urusov el negro devuelve el peón con 4...d5, captura 5.exd5 y ante 5...Ab4+ cubre activo con 6.c3.
- **Jugada 8 · Castigar trampa rival** — *Error de impaciencia: 8...O-O? deja la columna e abierta al asalto* (`imprecisa`)
  - Secuencia: `O-O → The1 → d5 → Ad3`
  - Por qué tienta: Enrocar en corto parece poner a salvo el rey negro, pero sin ...d5 ni ...Ae6 deja a las Blancas lanzar h4 y The1 con ataque directo.
  - Regla de memoria: En el Urusov con enroques opuestos, lleva The1 y Ad3 hacia h7; tu ataque siempre suele ir más rápido que la defensa negra.

### Defensa Clásica (`C23`)

- **Jugada 5 · Desvío rival** — *Imprecisión rival: 5...Ce4? permite 6.Ad5 atacando el caballo* (`imprecisa`)
  - Secuencia: `Ce4 → Ad5 → Cxf2 → Rxf2`
  - Por qué tienta: Parece centralizar el caballo a una casilla activa sin abrir ...d5.
  - Regla de memoria: Si ante 5.e5 el negro salta ...Ce4? en vez de ...d5, clava y caza el caballo con 6.Ad5!.
- **Jugada 6 · Evitar celada propia** — *Cuidado con el truco 6.exf6? dxc4: pierdes el hilo táctico* (`imprecisa`)
  - Secuencia: `exf6 → dxc4 → fxg7 → Tg8`
  - Por qué tienta: Comer el caballo parece ganar pieza, pero el negro responde comiendo tu alfil de c4 dejando tu enroque y estructura comprometidos.
  - Regla de memoria: Tras 5.e5 d5, intercala siempre 6.Ab5+ antes de recapturar nada para mantener intacto el orden táctico.

### Transposición Vienesa (`C24`)

- **Jugada 5 · Desvío rival** — *Desvío rival: 5...exf4? cede el centro tras 6.Axf4 o 6.Cf3* (`imprecisa`)
  - Secuencia: `exf4 → Cf3 → O-O → Axf4`
  - Por qué tienta: Abrir la columna f comiendo en f4 parece activo, pero libera por completo tu alfil de c1 y te deja un gran centro d3-e4.
  - Regla de memoria: Ante ...exf4 en esquemas de Vienesa con d3, saca primero Cf3 para bloquear Dh4+ y recupera con Axf4.
- **Jugada 7 · Alternativa propia** — *Idea clave: si 6...O-O, f5 gana aún más espacio antes de ...a6* (`buena`)
  - Secuencia: `O-O → Ag5 → h6 → Ah4`
  - Por qué tienta: Las Negras aseguran su rey rápido sin gastar ...a6.
  - Regla de memoria: Cuando clavas f5 contra un enroque corto, usa el gancho ...h6 para acelerar g4-g5.

### Esquema Philidor (`C23`)

- **Jugada 5 · Desvío rival** — *Desvío rival: 5...Cc6 deja un peón de d5 fácil de presionar* (`imprecisa`)
  - Secuencia: `Cc6 → Cf3 → e4 → Ce5`
  - Por qué tienta: Cubrir de caballo evita cambiar alfiles, pero clava al caballo contra el rey en e8.
  - Regla de memoria: Si ante 5.Ab5+ el negro cubre con ...Cc6, ataca sin piedad la clavada con Cf3-Ce5.
- **Jugada 7 · Alternativa propia** — *Alternativa blanca: 7.Cf3 permite 7...dxe4 dejando tensión central* (`buena`)
  - Secuencia: `Cf3 → e4 → Ce5 → Cgf6`
  - Por qué tienta: Desarrollar antes de comer en e5 mantiene más piezas, aunque permite ...dxe4 o ...e4.
  - Regla de memoria: Recuerda el patrón estructural: tras Ab5+ Ad7 Axd7+ ...Cxd7, captura dxe5 para fijar un peón aislado en d5.

### Variante Boi (`C23`)

- **Jugada 3 · Alternativa propia** — *Celada táctica clásica: 3...d6 4.Axf7+?? no funciona aquí, usa 4.d3* (`buena`)
  - Secuencia: `d6 → Axf7+ → Rxf7 → Dc4+`
  - Por qué tienta: Un jugador impaciente recuerda trucos de mate y se lanza a sacrificar en f7 demasiado pronto.
  - Regla de memoria: Tras 3.De2 construye con calma (c3, d3, Cf3, O-O); no busques sacrificios en f7 sin piezas de apoyo.
- **Jugada 7 · Desvío rival** — *Desvío rival: 7...d5 prematuro abre líneas hacia el rey negro* (`imprecisa`)
  - Secuencia: `d5 → exd5 → Cxd5 → Cxe5`
  - Por qué tienta: Golpear el centro parece igualar de inmediato, pero tu dama y tu alfil ya dominan e4 y d5.
  - Regla de memoria: En la Variante Boi vigila siempre la columna e: si el rival abre con ...d5 Cxd5, tu dama en e2 sostiene el golpe Cxe5.

## Apertura Bird (Blancas · ECO A02–A03)

### Gambito From Principal (`A02`)

- **Jugada 2 · Alternativa propia** — *Alternativa práctica: 2.e4 transpone al Gambito de Rey* (`buena`)
  - Secuencia: `e4 → exf4 → Cf3`
  - Por qué tienta: Si no deseas memorizar la receta táctica exacta contra el Gambito From, 2.e4 lleva de inmediato a posiciones conocidas del Gambito de Rey.
  - Regla de memoria: Si prefieres evitar el camino estrecho del From, 2.e4 transpone limpiamente al Gambito de Rey.
- **Jugada 4 · Evitar celada propia** — *Trampa 1 del PDF: 4.Cc3?? en el From recibe mate en tres* (`trampa`)
  - Secuencia: `Cc3 → Dh4+ → g3 → Dxg3+ → hxg3 → Axg3#`
  - Por qué tienta: Sacar el caballo de dama parece un desarrollo natural y activo, pero deja completamente abierta la casilla h4.
  - Regla de memoria: En el Gambito From, 4.Cf3 va SIEMPRE antes que cualquier otra pieza: 4.Cc3?? es mate forzado.
- **Jugada 4 · Evitar celada propia** — *Trampa 2 del PDF: 4.g3? sin Cf3 abre la columna h* (`mala`)
  - Secuencia: `g3 → h5 → Cf3 → h4`
  - Por qué tienta: Avanzar 4.g3 parece cerrar la diagonal de forma definitiva sin mover el caballo, pero crea un gancho perfecto para la avalancha negra ...h5-h4.
  - Regla de memoria: Primero 4.Cf3 y solo ante 4...g5 se responde 5.g3: jugar 4.g3 antes entrega la columna h a ...h5-h4.

### Variante Lasker contra el From (`A02`)

- **Jugada 4 · Evitar celada propia** — *Desvío tentador: 4.Cxe5? permite ...Dh4+ o ...Ad6 con iniciativa* (`imprecisa`)
  - Secuencia: `Cxe5 → Dh4+ → g3 → De4`
  - Por qué tienta: Comer el peón de e5 parece ganar material gratis, pero el caballo deja de vigilar h4 y regala un ataque peligroso sobre tu rey sin enrocar.
  - Regla de memoria: En la Lasker jamás comas en e5 con 4.Cxe5?: sueltas h4 y pierdes la torre tras ...Dh4+ y ...De4!
- **Jugada 6 · Desvío rival** — *Desvío rival: 6...Ab4+? en vez de cambiar en d4* (`imprecisa`)
  - Secuencia: `Ab4+ → Ad2 → exd4 → cxd4`
  - Por qué tienta: Dar jaque en b4 parece activar el alfil salvándolo con tiempo, pero las Blancas cubren desarrollando y sostienen todo su centro.
  - Regla de memoria: Ante un jaque ...Ab4+ en la Lasker, cubre con Ad2 (no con Cc3, que ocupa el peón) y sostén el centro con cxd4.

### Bird Clásica con Puesto Central (`A03`)

- **Jugada 5 · Evitar celada propia** — *Error típico: cerrar con d4 antes de tiempo bloquea a tu propio Ab2* (`imprecisa`)
  - Secuencia: `d4 → O-O → Ad3 → c5`
  - Por qué tienta: Parece atractivo mezclar el fianchetto b3-Ab2 con la muralla d4-f4, pero el peón en d4 convierte al alfil de b2 en un espectador pasivo si el negro fija con ...c5.
  - Regla de memoria: En la Bird Clásica con Ab2, mantén el peón en d2/d3 para no enterrar tu gran diagonal.
- **Jugada 8 · Desvío rival** — *Desvío rival: 8...Cxe5? abre gratis la gran diagonal de Ab2* (`imprecisa`)
  - Secuencia: `Cxe5 → Axe5 → Db6 → Af3`
  - Por qué tienta: Eliminar el molesto caballo de e5 parece aliviar la posición negra, pero permite que tu alfil de b2 cobre vida absoluta.
  - Regla de memoria: Si el rival cambia en e5, recaptura con Axe5 o fxe5 según quieras dominar la diagonal larga o abrir la columna f.

### Muralla Stonewall (`A03`)

- **Jugada 8 · Evitar celada propia** — *Trampa 3 del PDF: 8.e4?? prematuro cae en el tenedor ...dxe4* (`trampa`)
  - Secuencia: `e4 → dxe4 → Ac2 → exf3`
  - Por qué tienta: Empujar e4 parece liberar de golpe al alfil encerrado de c1 y abrir el centro con ataque, pero ni Cd2 ni Te1 respaldan todavía la casilla.
  - Regla de memoria: En la Stonewall jamás rompas con e4 mientras Ad3 y Cf3 puedan sufrir el tenedor ...dxe4: primero Ce5 y Cd2.
- **Jugada 8 · Desvío rival** — *Desvío rival: 8...cxd4 buscando abrir la columna c* (`buena`)
  - Secuencia: `cxd4 → exd4 → Dc7 → Cd2`
  - Por qué tienta: Cambiar en d4 fija la estructura y busca activar ...Cb4 o la torre en c8.
  - Regla de memoria: Si en la Stonewall el negro cambia ...cxd4, recaptura exd4 para liberar gratis al alfil de c1.

### Fianchetto Leningrado (`A03`)

- **Jugada 6 · Evitar celada propia** — *Imprecisión típica: 6.e4? antes de d3 regala un peón* (`mala`)
  - Secuencia: `e4 → dxe4 → Cg5 → Dd4+`
  - Por qué tienta: Lanzar e4 sin preparación parece ganar espacio inmediato, pero d5 y Cf6 ya controlan esa casilla dos veces.
  - Regla de memoria: En el Leningrado, prepara siempre e4 con d3 y De1 antes de empujar el peón.
- **Jugada 8 · Desvío rival** — *Desvío rival: 8...Te8 dejando libre el centro para 9.e4* (`buena`)
  - Secuencia: `Te8 → e4 → dxe4 → dxe4`
  - Por qué tienta: Las Negras preparan ...e5 para golpear primero en el centro.
  - Regla de memoria: Tras 8.De1, si el negro no avanza ...d4, ejecuta de inmediato 9.e4 con gran dinamismo.

### Bird contra Siciliana Invertida (`A02`)

- **Jugada 5 · Evitar celada propia** — *Desvío inferior: 5.Cxd4? permite ...e5 o simplificación pasiva* (`imprecisa`)
  - Secuencia: `Cxd4 → d5 → Ab5 → Ad7`
  - Por qué tienta: Recapturar con el caballo parece centralizar una pieza, pero renuncia al soporte de peón sobre e5 y deja al alfil de c1 encerrado tras e3.
  - Regla de memoria: Contra 1...c5 y ...cxd4, recaptura siempre 5.exd4! para abrir la columna e y liberar tu alfil de dama.
- **Jugada 9 · Desvío rival** — *Desvío rival: 9...Af5 en vez de cambiar en e2* (`buena`)
  - Secuencia: `Af5 → Cd2 → O-O → g4`
  - Por qué tienta: Las Negras conservan su alfil de casillas claras vigilando e4.
  - Regla de memoria: Tras 9.Ce5, tanto 9...Axe2 Dxe2 como 9...Af5 Cd2 te dejan una columna e abierta y fuerte control central.

## Sistema Colle (Blancas · ECO D04–D05)

### Colle-Koltanowski Principal (`D05`)

- **Jugada 6 · Castigar trampa rival** — *Trampa 4 del PDF: 6...Db6 y el peón envenenado de b2* (`imprecisa`)
  - Secuencia: `Db6 → Tb1 → Dxb2 → Txb2`
  - Por qué tienta: La dama presiona b2 y d4 al estilo de la Eslava, pero si el negro se vuelve codicioso con ...Dxb2 queda sin escape.
  - Regla de memoria: Ante 6...Db6, no te asustes: defiende con De2 o Tb1 y mantén tu plan dxc5 + e4.
- **Jugada 9 · Castigar trampa rival** — *Trampa 1 y 2 del PDF: 9...dxe4 10.Cxe4 Cxe4 11.Axe4 f5? debilita el muro* (`buena`)
  - Secuencia: `dxe4 → Cxe4 → Cxe4 → Axe4`
  - Por qué tienta: Cambiar en e4 parece simplificar el ataque, pero abre de par en par la diagonal d3-h7 y tienta al negro a empujar ...f5 debilitando e6.
  - Regla de memoria: Tras 9.e4 dxe4 10.Cxe4 Cxe4 11.Axe4, tu alfil domina ambas alas y tu alfil de c1 por fin sale a g5.

### Sistema Colle-Zukertort (`D05`)

- **Jugada 8 · Evitar celada propia** — *Error de esquema: 8.Cc3? bloquea tu propio alfil de b2* (`imprecisa`)
  - Secuencia: `Cc3 → cxd4 → exd4 → Cb4`
  - Por qué tienta: Cc3 presiona d5 de inmediato, pero tapa el cañón de b2 y deja al caballo expuesto tras ...cxd4 y ...Ab4.
  - Regla de memoria: En el Colle-Zukertort el caballo de dama va SIEMPRE a d2 para dejar despejada la diagonal a1-h8.
- **Jugada 9 · Desvío rival** — *Desvío rival: 9...Axe5? 10.dxe5 Cd7 deja a h7 sin defensor* (`mala`)
  - Secuencia: `Axe5 → dxe5 → Cd7 → f4`
  - Por qué tienta: Cambiar el molesto caballo parece lógico, pero abre la diagonal de d3 y expulsa al caballo de f6 que defendía h7.
  - Regla de memoria: Si en el Zukertort el negro come en e5 con el alfil, retoma 10.dxe5! expulsando al defensor de f6 y desatando el ataque al rey.

### Colle contra Estructura Eslava (`D05`)

- **Jugada 8 · Alternativa propia** — *Alternativa blanca: 8.e4 directo sin Dc2 previo* (`buena`)
  - Secuencia: `e4 → dxe4 → Cxe4`
  - Por qué tienta: Romper en la jugada 8 se adelanta a ...e5 y fuerza simplificaciones inmediatas en el centro.
  - Regla de memoria: Contra la Eslava, tanto 8.Dc2 como 8.e4 directo son sanos; Dc2 además prepara h7 y responde bien a 8...e5.
- **Jugada 8 · Evitar celada propia** — *Trampa táctica: ignorar 8...e5 con 9.Te1? cae en 9...e4!* (`trampa`)
  - Secuencia: `Te1 → e4 → Ae2 → exf3`
  - Por qué tienta: Preparar e4 con 9.Te1 parece lógico, pero olvida que el peón negro de e5 amenaza avanzar con tenedor.
  - Regla de memoria: Cuando el negro juega ...e5 frente a Ad3 y Cf3, captura SIEMPRE 9.dxe5 para evitar el tenedor ...e4!

### Colle contra Clavada Temprana (`D04`)

- **Jugada 4 · Desvío rival** — *Desvío rival: 4...Axf3 cede la pareja de alfiles gratis* (`imprecisa`)
  - Secuencia: `Axf3 → Dxf3 → e6 → c4`
  - Por qué tienta: Eliminar el caballo parece simplificar, pero concede la pareja de alfiles sin debilitar la estructura blanca.
  - Regla de memoria: Si ante 4.h3 el rival cede su alfil con 4...Axf3, retoma 5.Dxf3 y disfruta de la pareja de alfiles abriendo con c4 o e4.
- **Jugada 9 · Evitar celada propia** — *Imprecisión de club: 9.g4? desnuda tu propio rey recién enrocado* (`imprecisa`)
  - Secuencia: `g4 → Ag6 → De2 → O-O`
  - Por qué tienta: Desclavarte con g4 y quitar el alfil de h5 parece enérgico, pero abre tu escudo de peones con el centro aún sin resolver.
  - Regla de memoria: Con el rey ya enrocado en g1, resuelve la clavada con dxc5 + e4 en el centro, no debilitando tu enroque con g4.

### Colle contra Fianchetto de Rey (`D04`)

- **Jugada 7 · Evitar celada propia** — *Error típico: jugar 8.e4? sin cambiar primero en e5* (`imprecisa`)
  - Secuencia: `e4 → exd4 → cxd4 → c5`
  - Por qué tienta: Ocupar e4 de golpe parece natural, pero permite a las Negras abrir el centro y activar su alfil de g7 sobre d4.
  - Regla de memoria: Ante 7...e5, cambia primero 8.dxe5 dxe5 y solo entonces juega 9.e4 para mantener bloqueado al alfil de g7.
- **Jugada 9 · Alternativa propia** — *Continuación modelo: 10.Ac2 conservando la diagonal y la armonía* (`buena`)
  - Secuencia: `Ac2 → a5 → De2`
  - Por qué tienta: Mantener vivo tu alfil de casillas claras en c2 evita ceder la pareja de alfiles y deja defendido e4.
  - Regla de memoria: Ante ...Cc5, retira siempre 10.Ac2: proteges e4 y conservas el alfil activo sin gastar concesiones.

### Colle contra el Cierre de Flanco (`D05`)

- **Jugada 6 · Evitar celada propia** — *Error posicional: 6.Ae2? entrega gratis la iniciativa y el plan* (`imprecisa`)
  - Secuencia: `Ae2 → b5 → O-O → Ab7`
  - Por qué tienta: Ae2 parece seguro y despeja la columna d, pero renuncia por completo a apoyar e4 y a mirar al flanco de rey.
  - Regla de memoria: Ante 5...c4, retira SIEMPRE 6.Ac2 (nunca Ae2) para conservar el apoyo a e4 y la amenaza sobre h7.
- **Jugada 9 · Desvío rival** — *Trampa 3 del PDF: 9...b5 defendiendo c4 se golpea con 10.bxc4 o 10.a4* (`buena`)
  - Secuencia: `b5 → a4 → Aa6 → axb5`
  - Por qué tienta: Sostener c4 con ...b5 busca mantener cerrado el flanco de dama, pero las Blancas abren el frente de inmediato.
  - Regla de memoria: Contra ...c4 y ...b5, golpea con b3 y a4 a tiempo antes de que el cerco se cierre.

## Apertura Larsen (Blancas · ECO A01)

### Larsen Clásica con Clavada y Caballo por el Borde (`A01`)

- **Jugada 3 · Evitar celada propia** — *Trampa 1 del PDF: 3.f4? y la codicia 5.Axe5? pierden la iniciativa* (`mala`)
  - Secuencia: `f4 → exf4 → Cf3 → Cf6`
  - Por qué tienta: Atacar e5 desde el flanco con 3.f4 parece mezclar Bird y Larsen con gran agresividad, pero debilita tu diagonal e1-h4 sin desarrollo.
  - Regla de memoria: En la Larsen contra 1...e5, nunca lances 3.f4 prematuro: prepara con e3, Ab5 y desarrollo completo.
- **Jugada 4 · Desvío rival** — *Desvío rival: 4...a6 — recuerda cambiar Axc6, ¡nunca Aa4!* (`buena`)
  - Secuencia: `a6 → Axc6 → dxc6 → Ce2`
  - Por qué tienta: Las Negras echan al alfil de inmediato para librarse de la clavada.
  - Regla de memoria: Regla de oro de la Larsen: ante ...a6, cambia Axc6 o vuelve a e2; JAMÁS 5.Aa4?? donde ...b5 caza tu alfil.

### Larsen Inglesa contra Peón Rey (`A01`)

- **Jugada 5 · Desvío rival** — *Desvío rival: 5...Dxd5 expone la dama a ganancia de tiempos* (`imprecisa`)
  - Secuencia: `Dxd5 → Cc3 → Dd6 → Cf3`
  - Por qué tienta: Centralizar la dama parece activo, pero pierde tiempos ante el desarrollo natural del caballo blanco.
  - Regla de memoria: Si el rival retoma 5...Dxd5, castígalo de inmediato ganando un tiempo con 6.Cc3.
- **Jugada 9 · Alternativa propia** — *Alternativa activa: 9.Ae2 preparando O-O rápido* (`buena`)
  - Secuencia: `Ae2 → f5 → d3`
  - Por qué tienta: Acelerar el enroque corto pone al rey a salvo antes de que el negro empuje ...f5.
  - Regla de memoria: Tanto 9.d3 como 9.Ae2 son órdenes sólidos; la clave es jugar d3 antes de que ...e4 gane espacio.

### India de Dama Invertida (`A01`)

- **Jugada 3 · Evitar celada propia** — *Trampa 3 del PDF: 3.e4? prematuro regala un peón central* (`mala`)
  - Secuencia: `e4 → dxe4 → Cc3 → Af5`
  - Por qué tienta: Intentar sacrificar un peón al estilo gambito para abrir la diagonal de b2 parece romántico, pero no hay piezas desarrolladas para justificarlo.
  - Regla de memoria: Contra 1...d5 2.Ab2 Cf6, jamás regales el peón con 3.e4?: desarrolla primero con e3, Cf3 y c4.
- **Jugada 9 · Desvío rival** — *Desvío rival: 9...e5 abriendo el centro antes de completar ...Ab7* (`buena`)
  - Secuencia: `e5 → cxd5 → cxd5 → Cb5`
  - Por qué tienta: Las Negras intentan ganar espacio central y abrir su alfil de c8 de golpe.
  - Regla de memoria: Si el negro se adelanta con ...e5, cambia cxd5 y salta con Cb5 atacando Ad6 y c7.

### Nimzoindia con Colores Cambiados (`A01`)

- **Jugada 3 · Evitar celada propia** — *Trampa 4 del PDF: 3.c4? prematuro deja entrar la cuña 3...d4!* (`imprecisa`)
  - Secuencia: `c4 → d4 → e3 → e5`
  - Por qué tienta: Golpear d5 enseguida parece muy dinámico, pero sin e3 jugado el peón negro avanza gratis a d4 bloqueando tu diagonal estrella.
  - Regla de memoria: Contra ...d5 y ...c5, juega SIEMPRE 3.e3 antes que c4 para que ...d4 no entierre a tu alfil de b2.
- **Jugada 9 · Evitar celada propia** — *Trampa 2 del PDF: 10.Aa4?? pierde el alfil tras 10...b5!* (`trampa`)
  - Secuencia: `Aa4 → b5 → Axb5 → axb5`
  - Por qué tienta: Retirar el alfil a a4 manteniendo la clavada es un reflejo de la Española, pero en la Larsen tu propio peón de b3 le corta la retirada.
  - Regla de memoria: En la Larsen, con peón en b3, el alfil de b5 JAMÁS se retira a a4: ante ...a6 cambia siempre 10.Axc6.

### Doble Fianchetto contra India de Rey (`A01`)

- **Jugada 6 · Alternativa propia** — *Alternativa blanca: 6.Cf3 entrando en un esquema más clásico* (`buena`)
  - Secuencia: `Cf3 → c5 → O-O`
  - Por qué tienta: Cf3 controla d4 y e5 directamente y prepara O-O y d4 en lugar de f4.
  - Regla de memoria: Con 6.Ce2 reservas f4 y dejas libre a Ag2; con 6.Cf3 orientas el plan hacia d4.
- **Jugada 9 · Desvío rival** — *Desvío rival: 9...b5? sin ...a6 entrega peón o estructura* (`imprecisa`)
  - Secuencia: `b5 → axb5 → Txb5 → Cbc3`
  - Por qué tienta: Empujar ...b5 de golpe parece acelerar el contraataque negro en el ala de dama, pero el peón no tiene sostén suficiente.
  - Regla de memoria: Tras tu profilaxis 9.a4, si el negro insiste en ...b5 sin ...a6, abre con axb5 y gana tiempos con Cbc3.

### Larsen Inglesa Simétrica con Fianchetto (`A01`)

- **Jugada 6 · Desvío rival** — *Desvío rival: 6...d5 directo buscando abrir el centro* (`buena`)
  - Secuencia: `d5 → cxd5 → Cxd5 → Dc1`
  - Por qué tienta: Golpear el centro pronto intenta aprovechar que las Blancas aún no jugaron Cf3 ni O-O.
  - Regla de memoria: Contra ...d5 temprano en la Simétrica, cambia cxd5 y aprovecha la fuerza de Ag2 con Dc1 o Cxd5.
- **Jugada 9 · Alternativa propia** — *Alternativa central: 9.d4 abriendo la posición de golpe* (`buena`)
  - Secuencia: `d4 → cxd4 → Cxd4`
  - Por qué tienta: En vez de jugar en el flanco con a3-Tb1, puedes abrir el centro justo cuando el negro retiró su torre a b8.
  - Regla de memoria: En la Larsen Simétrica puedes alternar entre la ruptura de flanco a3-Tb1-b4 o el golpe central 9.d4.

## Ataque de Rey Indio (Blancas · ECO A00–A08)

### Ataque Clásico contra la Francesa (`A07`)

- **Jugada 8 · Desvío rival** — *Desvío rival: si 8...dxe4 9.dxe4 e5 deja d5 y f5 libres para tus caballos* (`buena`)
  - Secuencia: `dxe4 → dxe4 → e5 → c3`
  - Por qué tienta: Cambiar en e4 busca quitar el peligro del ataque de mate de e5.
  - Regla de memoria: Si el negro cambia ...dxe4 y fija ...e5 contra tu KIA, maniobra c3 + Cd2-f1-e3 rumbo a d5 y f5.

### Ruptura Lateral contra Centro Abierto (`A00`)

- **Jugada 6 · Desvío rival** — *Desvío rival: 6...dxc4? permite 7.Da4! recuperando el peón con iniciativa* (`imprecisa`)
  - Secuencia: `dxc4 → Da4 → O-O → Dxc4`
  - Por qué tienta: Comer en c4 parece ganar un peón gratis antes de completar desarrollo.
  - Regla de memoria: Contra 6.c4 en el KIA, si el negro come ...dxc4?, recupera activo con 7.Da4 y Dxc4.

### Inglesa con Fianchetto y Expansión (`A00`)

- **Jugada 7 · Evitar celada propia** — *Error de orden: 7.Cf3? bloquea la ruptura temática f4 del triángulo Botvinnik* (`imprecisa`)
  - Secuencia: `Cf3 → O-O → O-O → Tb8`
  - Por qué tienta: Sacar el caballo por f3 es natural en casi todas las aperturas, pero aquí te quita el plan agresivo f4.
  - Regla de memoria: Con el triángulo Botvinnik (c4-d3-e4), desarrolla el caballo por e2 (Cge2!) para conservar viva la ruptura f4.

### Fianchetto Espejo y Ataque de Flanco (`A00`)

- **Jugada 6 · Desvío rival** — *Desvío rival: 6...exf4?! abre la columna f y activa tu alfil de c1* (`buena`)
  - Secuencia: `exf4 → Axf4 → Cf6 → Cf3`
  - Por qué tienta: Comer en f4 busca simplificar y evitar que empujes f5.
  - Regla de memoria: Ante 6.f4 exf4 en el espejo 1.g3 g6, recaptura activo con Axf4 o gxf4 para abrir líneas al ataque.

### Contra la Pirámide Eslava (`A07`)

- **Jugada 7 · Desvío rival** — *Desvío rival: 7...Axf3? entrega la pareja de alfiles y despierta tu Dama* (`imprecisa`)
  - Secuencia: `Axf3 → Dxf3 → Ae7 → De2`
  - Por qué tienta: Las Negras cambian para presionar d4 o evitar e5.
  - Regla de memoria: Si ante 7.e4 en el KIA el negro cede 7...Axf3?, retoma activo con Dxf3 conservando la pareja de alfiles.

### Golpe Central contra la Holandesa (`A00`)

- **Jugada 4 · Desvío rival** — *Error rival: 4...e5? regala un peón limpio tras 5.exf5* (`imprecisa`)
  - Secuencia: `e5 → exf5 → c6 → g4`
  - Por qué tienta: Responder con ...e5 intenta contraatacar el centro sin ceder espacio.
  - Regla de memoria: Contra la Holandesa con 4.e4, si el rival se lanza con 4...e5?, captura 5.exf5 aprovechando el rayo X de Ag2.

## Defensa Caro-Kann (Negras · ECO B10–B19)

### Variante de los Dos Caballos (`B11`)

- **Jugada 3 · Desvío rival** — *Alternativa de club: 3...dxe4 4.Cxe4 deja al blanco iniciativa sin esfuerzo* (`imprecisa`)
  - Secuencia: `dxe4 → Cxe4 → Af5 → Cg3`
  - Por qué tienta: Cambiar en e4 parece simplificar el centro, pero al no haber jugado 2.d4 las Blancas ya tienen Cf3 desarrollado y pueden presionar f7 y e5 muy rápido.
  - Regla de memoria: Contra 2.Cc3 d5 3.Cf3, juega 3...Ag4 para clavar primero en f3 y no regalar tiempos a Ce5.
- **Jugada 4 · Evitar celada propia** — *Trampa a evitar: 4...Ah5? pierde el alfil o la estructura tras 5.exd5 cxd5 6.Ab5+* (`mala`)
  - Secuencia: `Ah5 → exd5 → cxd5 → Ab5+`
  - Por qué tienta: Mantener la clavada parece lógico para conservar la pareja de alfiles, pero deja indefenso b7 y vulnerables las casillas oscuras del rey.
  - Regla de memoria: Tras 3...Ag4 4.h3, cambia siempre 4...Axf3: retirar a h5 cae en 5.exd5 cxd5 6.Ab5+ y g4-Ce5.

### Variante del Cambio — Estructura Carlsbad (`B13`)

- **Jugada 6 · Evitar celada propia** — *Error mortal de piloto automático: 6...Af5?? cuelga el alfil* (`mala`)
  - Secuencia: `Af5 → Axf5 → e6 → Ad3`
  - Por qué tienta: Sacar el alfil a f5 funciona en casi toda la Caro-Kann, pero aquí todavía no has jugado ...e6: el alfil de d3 vigila f5 y no hay ningún peón en e6 que recaptura.
  - Regla de memoria: En la Variante del Cambio con Ad3 y Af4, saca el alfil a g4 —jamás a f5 con el peón aún en e7— porque 7.Axf5 regala el alfil.
- **Jugada 7 · Evitar celada propia** — *Trampa de club: 7...Ca5? pierde pieza o peón por 8.Da4+!* (`mala`)
  - Secuencia: `Ca5 → Da4+ → Ad7 → Ab5`
  - Por qué tienta: Atacar a la dama de b3 y despejar b7 parece muy activo, pero deja el rey negro expuesto a un jaque doble letal.
  - Regla de memoria: Ante 7.Db3 en el Cambio, defiende b7 con 7...Dd7; jamás saltes a a5 porque 8.Da4+ caza el caballo.

### Variante del Avance — Sistema Short (`B12`)

- **Jugada 3 · Evitar celada propia** — *Error de principiante: 3...e6? encierra tu propio alfil de c8* (`imprecisa`)
  - Secuencia: `e6 → Cf3 → c5 → c3`
  - Por qué tienta: Parece natural consolidar d5 y sacar el alfil de f8, pero conviertes la Caro-Kann en una Defensa Francesa con un tiempo de menos (c7-c6-c5).
  - Regla de memoria: Contra 3.e5 juega 3...Af5 (o 3...c5 directo), pero nunca 3...e6 encerrando el alfil de c8.
- **Jugada 6 · Desvío rival** — *Despiste táctico rival: 7.O-O?? regala el alfil de e3 tras 7...dxe3* (`mala`)
  - Secuencia: `O-O → dxe3 → fxe3 → Cc6`
  - Por qué tienta: El blanco enroca por inercia olvidando que tras ...cxd4 tu peón de d4 ataca directamente al alfil de e3.
  - Regla de memoria: Tras ...cxd4 frente a Ae3, recuerda siempre si el rival ignora la amenaza con O-O??: castiga al instante con ...dxe3.

### Ataque Panov-Botvinnik — Línea Principal (`B14`)

- **Jugada 4 · Evitar celada propia** — *Error de orden: 4...dxc4? 5.Axc4 activa gratis al alfil blanco* (`imprecisa`)
  - Secuencia: `dxc4 → Axc4 → Cf6 → Cf3`
  - Por qué tienta: Aislar el peón de d4 en la jugada cuatro parece muy goloso, pero desarrollas al alfil blanco de f1 en un solo tiempo mirando a f7.
  - Regla de memoria: En el Panov, desarrolla primero ...Cf6 y ...Cc6; solo captura en c4 cuando el alfil blanco haya movido o cuando convenga tácticamente.
- **Jugada 6 · Desvío rival** — *Desvío rival: si 7.cxd5 exd5, pasas a la batalla clásica del peón aislado* (`buena`)
  - Secuencia: `cxd5 → exd5 → Cf3 → Ae7`
  - Por qué tienta: Muchos rivales cambian en d5 buscando doblar peones en f6 o entrar en un duelo abierto de piezas.
  - Regla de memoria: Si el blanco cambia cxd5 tras 6...e6, retoma ...exd5 liberando al instante el alfil de c8.

### Variante Clásica — Línea Principal (Capablanca) (`B19`)

- **Jugada 6 · Evitar celada propia** — *Trampa clásica: 6...Cd7? olvida ...h6 y pierde el alfil con 7.h5!* (`trampa`)
  - Secuencia: `Cd7 → h5 → Af5 → Cxf5`
  - Por qué tienta: Desarrollar el caballo para frenar Ce5 es correcto una jugada después, pero en la jugada seis el peón h4 ya amenaza atrapar tu alfil de g6.
  - Regla de memoria: Ante 6.h4 en la Clásica, responde SIEMPRE 6...h6 primero para crear el refugio h7.
- **Jugada 7 · Evitar celada propia** — *Error típico: 7...Cf6? permite 8.Ce5! desmantelando el alfil de g6* (`mala`)
  - Secuencia: `Cf6 → Ce5 → Ah7 → Ad3`
  - Por qué tienta: Sacar el caballo de rey parece natural, pero deja la casilla e5 sin vigilancia justo cuando tu alfil sigue en g6.
  - Regla de memoria: En la Clásica, tras 7.Cf3 juega 7...Cd7 (no 7...Cf6) para prohibir 8.Ce5.

### Variante del Avance — Botvinnik-Carls (`B12`)

- **Jugada 3 · Desvío rival** — *Desvío rival: contra 4.c3 las Negras igualan fácil con 4...Cc6 y 5...Ag4* (`buena`)
  - Secuencia: `c3 → Cc6 → Cf3 → Ag4`
  - Por qué tienta: Sostener la cadena con 4.c3 es la jugada más frecuente en el club, intentando volver a una Francesa del Avance normal.
  - Regla de memoria: Si el blanco defiende d4 con 4.c3 tras 3...c5, juega 4...Cc6 y 5...Ag4 clavando al defensor del centro antes de cerrar con ...e6.
- **Jugada 12 · Evitar celada propia** — *Cuidado con la prisa: 12...f6? deja vulnerable g6 y el enroque tras 13.h5!* (`imprecisa`)
  - Secuencia: `f6 → h5 → Cgxe5 → Cxe5`
  - Por qué tienta: Romper e5 con ...f6 es una idea temática, pero dejar que h4 avance a h5 con ganancia de tiempo abre brechas delante de tu rey.
  - Regla de memoria: Cuando el blanco lance 12.h4 en la Botvinnik-Carls, captura 12...Cxh4! con valentía en lugar de dejarle empujar h5.

### Variante Karpov / Smyslov (`B17`)

- **Jugada 5 · Evitar celada propia** — *Celada mortal de la Karpov: tras 5.De2, ¡5...Cgf6?? recibe 6.Cd6#!* (`trampa`)
  - Secuencia: `De2 → Cgf6 → Cd6#`
  - Por qué tienta: Muchísimos rivales juegan 5.De2 esperando que desarrolles automáticamente el caballo de g8 a f6... pero la dama en e2 clava el peón de e7 contra tu rey.
  - Regla de memoria: Contra 4...Cd7 5.De2, NUNCA juegues 5...Cgf6?? (6.Cd6# es mate ahogado): juega 5...Cdf6! o 5...e6.
- **Jugada 5 · Evitar celada propia** — *Trampa letal: 5...h6?? cae en el sacrificio 6.Ce6! cazando la dama* (`trampa`)
  - Secuencia: `h6 → Ce6 → Da5+ → Ad2`
  - Por qué tienta: Echar al caballo intruso de g5 en el acto parece súper lógico, pero debilita mortalmente la casilla g6 y la diagonal e8-h5.
  - Regla de memoria: Contra 5.Cg5 en la Karpov, desarrolla primero 5...Cgf6 y 6...e6; solo juega ...h6 cuando ya tengas f6, e6 y Ad6 cubriendo h5 y g6.

### Variante Tartakower (Korchnoi) (`B15`)

- **Jugada 5 · Desvío rival** — *Alternativa Bronstein-Larsen: 5...gxf6 abre la columna g pero deja al rey sin refugio corto* (`buena`)
  - Secuencia: `gxf6 → Cf3 → Ag4 → Ae2`
  - Por qué tienta: Capturar con el peón g abre la columna g para la torre y controla e5, creando un juego súper táctico.
  - Regla de memoria: 5...exf6 (Tartakower) da un rey ultra seguro y contrajuego claro; 5...gxf6 (Bronstein-Larsen) es mucho más arriesgado para tu rey.
- **Jugada 9 · Evitar celada propia** — *Error estructural: 9...g6? regala el punto de contacto h4-h5 al ataque blanco* (`imprecisa`)
  - Secuencia: `g6 → h4 → Cd7 → h5`
  - Por qué tienta: Defender h7 bloqueando la diagonal b1-h7 parece el reflejo más natural, pero deja las casillas negras alrededor de tu rey sin peón y ofrece un gancho directo en g6.
  - Regla de memoria: Ante la batería Dc2+Ad3 sobre h7 en la Tartakower, defiende con 8...Te8+ y 9...h5! (no 9...g6? que regala el gancho a h4-h5).

### Variante Fantasía (`B12`)

- **Jugada 5 · Castigar trampa rival** — *Trampa clásica de la Fantasía: 5.dxe5?? cae en 5...Dh4+!* (`trampa`)
  - Secuencia: `dxe5 → Dh4+ → g3 → Dxe4+ → De2`
  - Por qué tienta: Parece que las Negras regalaron un peón central en e5, pero el peón f blanco ya no está en f2 para proteger el rey ni el punto e4.
  - Regla de memoria: En la Fantasía (3.f3 dxe4 4.fxe4 e5!), si el blanco come 5.dxe5?? responde 5...Dh4+! 6.g3 Dxe4+ ganando la torre de h1.
- **Jugada 6 · Evitar celada propia** — *Trampa a evitar: 6...exd4? cae en el sacrificio 7.Axf7+! Rxf7 8.Ce5+* (`trampa`)
  - Secuencia: `exd4 → Axf7+ → Rxf7 → Ce5+`
  - Por qué tienta: Comer el peón central d4 parece gratis porque f3 está clavado, pero el alfil de g4 queda indefenso frente al doble táctico Ce5+.
  - Regla de memoria: Con Ac4 y Ag4 en el tablero, no comas en d4 antes de proteger e5 con 6...Cd7: evita siempre Axf7+ seguido de Ce5+.

### Variante del Avance — Ataque Tal (`B12`)

- **Jugada 4 · Evitar celada propia** — *Trampa clásica del Tal: 4...e6? permite 5.g4! y 6.h5 atrapando el alfil* (`trampa`)
  - Secuencia: `e6 → g4 → Ag6 → h5 → Ae4`
  - Por qué tienta: Jugar 4...e6 en piloto automático es el reflejo de otras líneas del Avance, pero aquí cierra el retorno de tu alfil y lo deja en una jaula.
  - Regla de memoria: Contra 4.h4 en el Avance, frena SIEMPRE con 4...h5 (o 4...h6) ANTES de jugar ...e6.
- **Jugada 15 · Evitar celada propia** — *Error de rey: 15...Rd7? expone al rey en la columna d y pierde b7* (`mala`)
  - Secuencia: `Rd7 → Cxb7 → Rc7 → Cc5`
  - Por qué tienta: Conectar las torres llevando el rey a d7 y atacar al caballo de d6 parece activo, pero deja b7 colgado y al rey en la línea de fuego de las torres blancas.
  - Regla de memoria: Ante 15.Cd6+ en el Ataque Tal, retira el rey siempre a 15...Rf8 (donde f7-g7 lo cubren y b7 sigue defendido), nunca a d7.

## Defensa Siciliana (Negras · ECO B20–B99)

### Contra Siciliana Alapin (`B22`)

- **Jugada 2 · Castigar trampa rival** — *Gambito Smith-Morra (2.d4) y la ruta a la Trampa Siberiana* (`buena`)
  - Secuencia: `d4 → cxd4 → c3 → dxc3 → Cxc3`
  - Por qué tienta: Muchos jugadores de club lanzan 2.d4 cxd4 3.c3 (Smith-Morra) ofreciendo un peón para abrir columnas, pero si sabes jugar ...e6, ...Dc7 y ...Cf6 puedes montar la letal Trampa Siberiana de mate en h2.
  - Regla de memoria: Contra el Smith-Morra (2.d4 cxd4 3.c3), acepta con ...dxc3 y vigila la batería ...Dc7 + ...Cg4 + ...Cd4!! (Trampa Siberiana en h2).
- **Jugada 2 · Alternativa propia** — *Antídoto alternativo: 2...d5! instalando la dama en el centro* (`buena`)
  - Secuencia: `d5 → exd5 → Dxd5 → d4 → Cf6`
  - Por qué tienta: Golpeas el centro de inmediato porque el peón blanco de c3 impide que Cc3 expulse a tu dama tras 3.exd5 Dxd5.
  - Regla de memoria: Contra la Alapin (2.c3), tanto 2...Cf6! como 2...d5! castigan que la casilla c3 esté bloqueada.
- **Jugada 5 · Evitar celada propia** — *Trampa clásica: 5...dxc3?? pierde el caballo de d5 en una jugada* (`mala`)
  - Secuencia: `dxc3 → Dxd5 → e6 → Dd1`
  - Por qué tienta: Parece que el blanco se dejó comer el peón de c3 gratis, pero tu caballo central en d5 quedó completamente sin defensa.
  - Regla de memoria: En la Alapin tras 5.Cf3, NUNCA captures 5...dxc3?? porque tu caballo de d5 está en el aire ante 6.Dxd5!.
- **Jugada 7 · Castigar trampa rival** — *El jaque prematuro 7.Da4+? en busca de tenedor* (`imprecisa`)
  - Secuencia: `Da4+ → Ad7 → Db3 → e6`
  - Por qué tienta: Muchos rivales dan el jaque Da4+ recordando la famosa trampa del tenedor en la Alapin, pero con tu caballo ya en c6 y d6 jugado no gana nada.
  - Regla de memoria: Contra 7.Da4+?, tapa siempre con 7...Ad7! desarrollando con ataque descubierto sobre la dama blanca.

### Contra Siciliana Cerrada (`B23`)

- **Jugada 2 · Castigar trampa rival** — *Trampa 3: El Grand Prix impaciente (2.f4?) castigado con 2...d5!* (`imprecisa`)
  - Secuencia: `f4 → d5 → exd5 → Cf6 → Ab5+`
  - Por qué tienta: En partidas rápidas el rival empuja 2.f4 sin sostener d5 con Cc3, debilitando la diagonal a7-g1 y regalando el centro.
  - Regla de memoria: Contra 2.f4 directo (sin Cc3 previo), golpea SIEMPRE el centro con 2...d5! y 3...Cf6.
- **Jugada 8 · Castigar trampa rival** — *Ataque prematuro 8.f5?!: te regala un peón y el control de e5* (`mala`)
  - Secuencia: `f5 → exf5 → exf5 → Cxf5`
  - Por qué tienta: El jugador agresivo empuja f5 sin preparar Ae3 o Dd2, pero el peón de e6 y el caballo de e7 controlan f5 dos veces.
  - Regla de memoria: Con ...e6 y ...Cge7 controlas f5 dos veces: si el blanco empuja 8.f5?! prematuramente, cómetelo con ...exf5 y ...Cxf5.
- **Jugada 11 · Castigar trampa rival** — *Error posicional 11.exd6?: entrega el centro y la diagonal a tus piezas* (`imprecisa`)
  - Secuencia: `exd6 → Dxd6 → Ce4 → Dc7`
  - Por qué tienta: Parece que cambiar en d6 deja un peón retrasado negro, pero en realidad libera todas tus piezas y regala la casilla d4.
  - Regla de memoria: Si el blanco cambia exd6, retoma con 11...Dxd6 y disfruta del dominio total de la casilla d4.

### Contra Ataque Rossolimo (`B30`)

- **Jugada 5 · Castigar trampa rival** — *Error de club 5.e5?: te regala el peón central limpio* (`mala`)
  - Secuencia: `e5 → Cxe5 → Cxe5 → Axe5`
  - Por qué tienta: Viendo el fianchetto negro, el blanco empuja e5 creyendo ganar espacio antes de que salga Cf6, pero olvida que Cc6 controla e5.
  - Regla de memoria: Antes de 5.Te1, si el blanco juega 5.e5? descuidando la casilla, cómetelo con 5...Cxe5!.
- **Jugada 6 · Desvío rival** — *Desvío típico 6.e5: maniobra ...Cd5-c7 ganando tiempos sobre Ab5* (`buena`)
  - Secuencia: `e5 → Cd5 → Cc3 → Cc7`
  - Por qué tienta: Aprovechando que 5.Te1 ya defiende e5, el blanco empuja para expulsar tu caballo de f6.
  - Regla de memoria: Si en el Rossolimo te empujan 6.e5, responde 6...Cd5 y 7...Cc7 golpeando al alfil de b5.
- **Jugada 7 · Evitar celada propia** — *Evita 7...d5? prematuro: regala espacio con 8.e5* (`imprecisa`)
  - Secuencia: `d5 → e5 → Cd7 → d4`
  - Por qué tienta: Romper el centro suena bien en principio, pero sin sostener e5 permites que el blanco cierre con ventaja de espacio y te deje sin contrajuego.
  - Regla de memoria: Contra 6.c3 y 7.h3 en el Rossolimo, frena d4 con 7...e5! en vez de 7...d5?.

### Variante Kan / Paulsen (`B42`)

- **Jugada 5 · Desvío rival** — *Desvío típico: La Tenaza de Maróczy (5.c4)* (`buena`)
  - Secuencia: `c4 → Cf6 → Cc3 → Ab4 → Ad3`
  - Por qué tienta: El blanco intenta sujetar d5 con c4-e4 antes de que puedas liberar el centro.
  - Regla de memoria: Contra la Tenaza de Maróczy (5.c4) en la Kan, golpea e4 enseguida con 5...Cf6 y 6...Ab4!.
- **Jugada 8 · Evitar celada propia** — *Evita 8...g6?: destrozas tus propias casillas oscuras* (`mala`)
  - Secuencia: `g6 → Ag5 → Dc7 → Af6`
  - Por qué tienta: Defender g7 avanzando el peón parece lo más instintivo, pero sin tu alfil en g7 las casillas f6 y h6 quedan totalmente indefensas.
  - Regla de memoria: Ante 8.Dg4 en la Kan, defiende g7 SIEMPRE con 8...Df6!, nunca con 8...g6?.
- **Jugada 9 · Castigar trampa rival** — *Descuido blanco 9.Ag5?: te deja comer b2 con ataque a la torre* (`imprecisa`)
  - Secuencia: `Ag5 → Dxb2 → Cbd2 → f6`
  - Por qué tienta: Atacar la dama negra en f6 parece ganador de tiempos, pero el peón de b2 queda desprotegido.
  - Regla de memoria: Si el blanco juega 9.Ag5? antes de sacar Cc3, cobra el peón de b2 con 9...Dxb2!.

### Variante Taimanov (`B48`)

- **Jugada 5 · Castigar trampa rival** — *El salto codicioso 5.Cb5?: neutralízalo con 5...d6 y estructura Erizo* (`buena`)
  - Secuencia: `Cb5 → d6 → c4 → Cf6`
  - Por qué tienta: El rival busca meter el caballo en d6 con jaque, pero 5...d6 lo frena en seco y el caballo de b5 acaba perdiendo tiempos.
  - Regla de memoria: Si el blanco salta 5.Cb5 en la Taimanov, responde tranquilo 5...d6 y 6...Cf6 sin miedo a Cd6+.
- **Jugada 9 · Castigar trampa rival** — *Error típico de club 9.a3?: pierdes el centro con 9...Axc3 y 10...Cxe4!* (`mala`)
  - Secuencia: `a3 → Axc3 → Dxc3 → Cxe4`
  - Por qué tienta: El blanco intenta expulsar al alfil molesto antes de defender e4 con f3, olvidando que el caballo de c3 era el único sostén de e4.
  - Regla de memoria: Si tras 8.O-O-O Ab4 el blanco olvida jugar 9.f3 y empuja 9.a3?, come en c3 y cobra el peón de e4 con ...Cxe4!.
- **Jugada 10 · Evitar celada propia** — *Evita 10...O-O?: metes tu rey directo en la tormenta g4-h4* (`imprecisa`)
  - Secuencia: `O-O → h4 → d5 → g5`
  - Por qué tienta: Enrocar parece lo más seguro, pero aquí le entregas al blanco un blanco fijo para su avalancha g4-h4-g5.
  - Regla de memoria: En la Taimanov contra 10.g4, golpea primero el centro con 10...d5! antes de comprometer tu rey con ...O-O.

### Variante Najdorf Posicional (`B92`)

- **Jugada 5 · Evitar celada propia** — *Por qué NO 5...e5? antes de 5...a6: permite 6.Ab5+!* (`imprecisa`)
  - Secuencia: `e5 → Ab5+ → Ad7 → Axd7+ → Dxd7`
  - Por qué tienta: Empujar ...e5 enseguida ahorra un tiempo en apariencia, pero deja sin control la casilla b5.
  - Regla de memoria: En la Najdorf SIEMPRE juega 5...a6 antes de 6...e5 para evitar 6.Ab5+ y conservar tu alfil de casillas claras.
- **Jugada 6 · Desvío rival** — *Trampa 2: La Variante del Peón Envenenado (6.Ag5 e6 7.f4 Db6)* (`buena`)
  - Secuencia: `Ag5 → e6 → f4 → Db6 → Dd2`
  - Por qué tienta: 6.Ag5 es el ataque clásico de la era Fischer: prepara f4 y e5, y las Negras contraatacan con ...Db6 apuntando al peón envenenado de b2.
  - Regla de memoria: Contra 6.Ag5 responde 6...e6 (nunca ...e5) y recuerda que tras 7.f4 Db6 8.Dd2, comer en b2 exige saber escapar a a3.
- **Jugada 7 · Castigar trampa rival** — *Error blanco 7.Cf5?: regalas el centro con 7...Axf5 y 8...d5!* (`imprecisa`)
  - Secuencia: `Cf5 → Axf5 → exf5 → d5`
  - Por qué tienta: Saltar a f5 parece agresivo, pero el caballo está indefenso y te permite liquidar tu peón retrasado de d6 de inmediato.
  - Regla de memoria: Si el blanco salta 7.Cf5? tras 6...e5, cómetelo con 7...Axf5! y libera el centro al instante con 8...d5!.

### Siciliana Clásica — Richter-Rauzer (`B66`)

- **Jugada 6 · Evitar celada propia** — *Evita 6...g6? contra 6.Ag5: tus peones del rey quedan destrozados* (`mala`)
  - Secuencia: `g6 → Axf6 → exf6 → Ab5`
  - Por qué tienta: Intentar entrar en el Dragón después de 6.Ag5 es un error de orden muy común.
  - Regla de memoria: Contra 6.Ag5 en la Clásica responde SIEMPRE 6...e6 (nunca 6...g6?).
- **Jugada 7 · Castigar trampa rival** — *Celada blanca 7.Cxc6 bxc6 8.e5?: contragolpe 8...Da5!* (`imprecisa`)
  - Secuencia: `Cxc6 → bxc6 → e5 → Da5`
  - Por qué tienta: El blanco cree que tras 7.Cxc6 bxc6 8.e5 gana el caballo clavado de f6, pero olvida la salida táctica de la dama negra.
  - Regla de memoria: En el Richter-Rauzer, ante 7.Cxc6 bxc6 8.e5? responde 8...Da5! atacando e5 y g5 al mismo tiempo.
- **Jugada 10 · Castigar trampa rival** — *Trampa clásica del Rauzer: 10.Ah4? cae en 10...Cxe4!!* (`mala`)
  - Secuencia: `Ah4 → Cxe4 → Axd8 → Cxd2`
  - Por qué tienta: Mantener la clavada parece lo más lógico, pero al ir a h4 el alfil queda sin defensa y desprotege indirectamente la dama blanca de d2.
  - Regla de memoria: En el Richter-Rauzer, si tras 9...h6 el blanco mantiene la clavada con 10.Ah4?, castígalo de golpe con 10...Cxe4!!.

### Variante Najdorf — Ataque Inglés (`B90`)

- **Jugada 6 · Desvío rival** — *Desvío clásico: El Ataque Sozin (6.Ac4) contra f7* (`buena`)
  - Secuencia: `Ac4 → e6 → Ab3 → b5`
  - Por qué tienta: Fischer hizo famoso 6.Ac4 apuntando a f7 y e6; aquí NO debes jugar ...e5 porque regalarías d5 y dejarías la diagonal abierta.
  - Regla de memoria: Contra 6.Ac4 (Sozin) cierra la diagonal con 6...e6! (nunca ...e5) y contraataca rápido con ...b5 y ...Ab7.
- **Jugada 11 · Evitar celada propia** — *Nunca crees un gancho con 11...h6? frente a la tormenta g4-h4* (`imprecisa`)
  - Secuencia: `h6 → h4 → b5 → g5`
  - Por qué tienta: Parece natural frenar g5 poniendo un peón en h6, pero ese peón se convierte en el punto de contacto exacto que el blanco necesita para abrir columnas.
  - Regla de memoria: Ante 11.g4 en la Najdorf, jamás pierdas un tiempo con 11...h6?: contraataca de inmediato con 11...b5!.
- **Jugada 12 · Castigar trampa rival** — *Carrera directa 12.g5: contraataca con 12...b4!* (`buena`)
  - Secuencia: `g5 → b4 → Ce2 → Ce8`
  - Por qué tienta: El blanco ignora tu avance ...b5 y ataca directamente tu caballo de f6.
  - Regla de memoria: Si el blanco empuja 12.g5 sin frenar tu ala de dama, responde SIEMPRE 12...b4! antes de mover tu caballo de f6.

### Variante Sveshnikov (`B33`)

- **Jugada 6 · Castigar trampa rival** — *Cambio precipitado 6.Cxc6?: te regala un centro impenetrable* (`imprecisa`)
  - Secuencia: `Cxc6 → bxc6 → Ac4 → Ae7`
  - Por qué tienta: Cambiar en c6 parece doblarte peones, pero en realidad elimina tu único problema (la casilla d5) y te deja listo para ...d5.
  - Regla de memoria: Si el blanco cambia 6.Cxc6? en la Sveshnikov, retoma 6...bxc6! y celebra: ya nunca tendrás un agujero en d5.
- **Jugada 9 · Castigar trampa rival** — *Sacrificio precipitado 9.Caxb5?: el negro se queda con pieza limpia* (`mala`)
  - Secuencia: `Caxb5 → axb5 → Axb5 → Ad7`
  - Por qué tienta: Sacrificar el caballo por dos peones clavando c6 parece muy peligroso, pero las Negras defienden c6 fácilmente y se quedan con material de más.
  - Regla de memoria: Si el blanco sacrifica 9.Caxb5? en la Sveshnikov, come 9...axb5 y responde 10...Ad7! quedándote con pieza de más.
- **Jugada 9 · Evitar celada propia** — *Trampa mortal: 9...Cxd5?? pierde la dama en el acto* (`mala`)
  - Secuencia: `Cxd5 → Axd8 → Rxd8 → exd5`
  - Por qué tienta: Ver un caballo invasor en d5 tienta a cambiarlo de inmediato, pero tu caballo de f6 estaba clavado contra la dama de d8.
  - Regla de memoria: En la Sveshnikov tras 9.Cd5, JAMÁS juegues 9...Cxd5?? porque f6 está clavado contra tu dama: juega 9...Ae7!.

### Variante del Dragón — Ataque Yugoslavo (`B76`)

- **Jugada 6 · Evitar celada propia** — *Trampa clásica: 6...Cg4? pierde pieza tras 7.Ab5+!* (`mala`)
  - Secuencia: `Cg4 → Ab5+ → Ad7 → Dxg4`
  - Por qué tienta: Saltar a g4 antes de que el blanco juegue f3 parece cazar al alfil de e3 gratis, pero tu rey sigue sin cubrir en e8.
  - Regla de memoria: Contra 6.Ae3 en el Dragón, JAMÁS juegues 6...Cg4? por el golpe táctico 7.Ab5+! seguido de 8.Dxg4.
- **Jugada 11 · Alternativa propia** — *Alternativa clásica (Trampa 5): 11...Ce5 y el freno ...h5 + sacrificio ...Txc3* (`buena`)
  - Secuencia: `Ce5 → h4 → h5 → Ag5`
  - Por qué tienta: La línea clásica del Dragón apunta a ...Cc4 y prepara el sacrificio de calidad ...Txc3 mientras frenas h4 con ...h5.
  - Regla de memoria: En el Dragón clásico, frena 12.h4 con 12...h5! y ten siempre en radar el sacrificio temático ...Txc3.
- **Jugada 13 · Castigar trampa rival** — *Trampa 5: 13.Axa7? desata el sacrificio letal 13...Txc3!* (`mala`)
  - Secuencia: `Axa7 → Txc3 → bxc3 → Dc7`
  - Por qué tienta: Comer el peón de a7 parece material gratis, pero el blanco pierde un tiempo crucial y abandona la defensa de c3.
  - Regla de memoria: En el Dragón, si el rival pierde un tiempo comiendo en a7, castígalo de inmediato con el sacrificio temático ...Txc3!!.

## Defensa Francesa (Negras · ECO C00–C19)

### Variante del Cambio (`C01`)

- **Jugada 5 · Evitar celada propia** — *Por qué 5...Ce7 supera a copiar 5...Cf6: evitas la molesta clavada Ag5* (`imprecisa`)
  - Secuencia: `Cf6 → Ag5 → O-O → O-O`
  - Por qué tienta: Copiar en espejo con 5...Cf6 parece natural, pero al ir un tiempo atrás sufres la clavada Ag5 sin poder cambiar el alfil de d3 tan limpiamente.
  - Regla de memoria: En la Variante del Cambio de la Francesa, desarrolla ...Ad6 y ...Ce7 (en vez de ...Cf6) para anular Ag5 y jugar ...Af5.
- **Jugada 7 · Castigar trampa rival** — *El Regalo Griego falso (7.Axh7+?): refutación limpia con 8...Rg8* (`mala`)
  - Secuencia: `Axh7+ → Rxh7 → Cg5+ → Rg8`
  - Por qué tienta: Muchos jugadores de club lanzan Axh7+ viendo que no hay caballo en f6, pero olvidan que tu caballo en e7 y tu alfil de c8 defienden el flanco de rey.
  - Regla de memoria: Si el blanco intenta un Regalo Griego prematuro (7.Axh7+?) con tu alfil aún en c8, come y responde ...Rg8 + ...Af5! ganando pieza.
- **Jugada 10 · Castigar trampa rival** — *Descuido blanco 10.Cxh4?: cede la iniciativa con 10...Dxh4* (`imprecisa`)
  - Secuencia: `Cxh4 → Dxh4 → g3 → Dh3`
  - Por qué tienta: Eliminar el caballo invasor parece automático, pero activa tu dama atacando h2 y d4 de golpe.
  - Regla de memoria: Si el blanco cambia en h4, retoma con 10...Dxh4! atacando h2 y obligándole a debilitar su enroque con g3.

### Contra Ataque Indio de Rey (`C00`)

- **Jugada 5 · Castigar trampa rival** — *Empuje prematuro 5.e5?: el peón avanzado queda bajo fuego inmediato* (`imprecisa`)
  - Secuencia: `e5 → Cfd7 → g3 → Cc6`
  - Por qué tienta: Avanzar e5 ya parece ganar espacio, pero sin Te1 ni g3-Ag2 el peón de e5 queda aislado y vulnerable.
  - Regla de memoria: Si el blanco empuja 5.e5? antes de completar su desarrollo, rodea e5 con ...Cfd7, ...Cc6 y ...Dc7.
- **Jugada 8 · Evitar celada propia** — *Evita ceder el centro con 8...dxe4?: regalas la casilla c4 y la columna d* (`imprecisa`)
  - Secuencia: `dxe4 → dxe4 → e5 → c3`
  - Por qué tienta: Abrir el tablero parece natural, pero en realidad ayudas al caballo blanco de d2 a activarse por c4 o e4 sin esfuerzo.
  - Regla de memoria: Contra el Indio de Rey, mantén la tensión central (no juegues ...dxe4? sin necesidad) y ataca el ala de dama con ...b5.
- **Jugada 10 · Castigar trampa rival** — *Plan clásico 10.e5: gana la carrera con ...a5 y ...b4* (`buena`)
  - Secuencia: `e5 → Cd7 → Cf1 → a5`
  - Por qué tienta: El blanco cierra el centro para lanzar su ataque tradicional Cf1-h2-g4 contra tu rey.
  - Regla de memoria: Si el Indio de Rey cierra con e5, empuja rápido ...b5, ...a5 y ...b4 abriendo el ala de dama.

### Variante Rubinstein (`C10`)

- **Jugada 4 · Evitar celada propia** — *Error de orden 4...Cf6?: te obligan a doblar peones en f6 o exponer la dama* (`imprecisa`)
  - Secuencia: `Cf6 → Cxf6+ → gxf6 → Cf3`
  - Por qué tienta: Sacar el caballo de rey primero parece ahorrar un tiempo, pero permite 5.Cxf6+ sin tener el respaldo del otro caballo en d7.
  - Regla de memoria: En la Rubinstein juega SIEMPRE 4...Cd7 antes de 5...Cgf6 para recapturar en f6 con el caballo.
- **Jugada 8 · Castigar trampa rival** — *Captura apresurada 8.dxc5: te regala desarrollo gratis con 8...Axc5* (`buena`)
  - Secuencia: `dxc5 → Axc5 → O-O → O-O`
  - Por qué tienta: Cambiar en c5 parece aliviar la tensión, pero permite que tu alfil de f8 salga en un solo tiempo.
  - Regla de memoria: Si el blanco cambia dxc5 en la Rubinstein, retoma ...Axc5 ganando un tiempo de desarrollo e igualando fácil.
- **Jugada 10 · Castigar trampa rival** — *Enroque corto tranquilo 10.O-O: gana espacio con 10...c4!* (`buena`)
  - Secuencia: `O-O → c4 → Ae4 → Cxe4`
  - Por qué tienta: Si el blanco enroca corto descuidando c5, puedes ganar espacio y cazar la pareja de alfiles.
  - Regla de memoria: Si el blanco no frena ...c4, empuja ...c4 ganando espacio y eliminando el alfil blanco de casillas claras.

### Variante del Avance (`C02`)

- **Jugada 6 · Castigar trampa rival** — *Trampa 2: Gambito Milner-Barry (6.Ad3?) y cómo evitar perder la dama o d5* (`imprecisa`)
  - Secuencia: `Ad3 → cxd4 → cxd4 → Ad7`
  - Por qué tienta: 6.Ad3 parece colgar d4 gratis, pero esconde dos celadas: 6...cxd4 7.cxd4 Cxd4?? 8.Cxd4 Dxd4 9.Ab5+! (pierde la dama), y si comes b2/c3 sin desarrollar te cazan la dama en b6 con Ae3.
  - Regla de memoria: Contra 6.Ad3 (Milner-Barry), juega 6...cxd4 7.cxd4 Ad7! (nunca 7...Cxd4?? por 9.Ab5+!) y vigila siempre la casilla de escape de tu dama en b6.
- **Jugada 6 · Castigar trampa rival** — *Descuido típico 6.Ab5+??: cuelga el alfil a la dama de b6* (`mala`)
  - Secuencia: `Ab5+ → Dxb5 → Ca3 → Da6`
  - Por qué tienta: Un jaque reflejo en partidas rápidas olvidando que la dama recién salida a b6 controla la casilla b5.
  - Regla de memoria: Tras 5...Db6, vigila siempre el descuido rival 6.Ab5+?? que regala el alfil entero.
- **Jugada 11 · Evitar celada propia** — *Evita retirarte pasivamente con 11...Cb8?: el centro blanco sobrevive* (`imprecisa`)
  - Secuencia: `Cb8 → O-O → O-O → Cc3`
  - Por qué tienta: Retirar el caballo atacado parece prudente, pero renuncias a cobrar el fruto de toda tu presión sobre d4.
  - Regla de memoria: En el Avance tras 10...a5 11.b5, NO retires el caballo: golpea el centro con 11...Ccxd4!.

### Variante Tarrasch Abierta (`C07`)

- **Jugada 5 · Castigar trampa rival** — *Trampa 4: 5.c4?! prematuro debilita d4 y regala el centro* (`imprecisa`)
  - Secuencia: `c4 → Dd6 → dxc5 → Dxc5`
  - Por qué tienta: Expulsar a la dama negra enseguida parece ganar espacio gratis, pero el blanco debilita d4 sin desarrollar una sola pieza del ala de rey.
  - Regla de memoria: Si en la Tarrasch el rival empuja 5.c4?! sin desarrollar, retira 5...Dd6! y explota sus peones débiles.
- **Jugada 6 · Castigar trampa rival** — *El jaque 6.Ab5+? buscando ataque descubierto sobre tu dama* (`imprecisa`)
  - Secuencia: `Ab5+ → Ad7 → Axd7+ → Cxd7`
  - Por qué tienta: El rival da jaque esperando que te equivoques o perder tiempos con la dama en el centro.
  - Regla de memoria: Ante 6.Ab5+? en la Tarrasch abierta, tapa siempre con 6...Ad7! liberando tu alfil de c8 con comodidad.
- **Jugada 8 · Evitar celada propia** — *Evita aferrarte al peón con 8...e5?: abres la columna e con tu rey en e8* (`mala`)
  - Secuencia: `e5 → Te1 → Cc6 → Ab5`
  - Por qué tienta: Defender el peón extra de d4 con ...e5 parece ganar material, pero tu rey sigue sin enrocar justo en la columna e.
  - Regla de memoria: En la Tarrasch 4...Dxd5, devuelve el peón de d4 con 8...Cc6: nunca juegues 8...e5? con el rey sin enrocar.

### Variante Tarrasch Cerrada (`C05`)

- **Jugada 6 · Castigar trampa rival** — *Descuido 6.Cgf3?: deja d4 sin sostén de peón tras 6...cxd4* (`imprecisa`)
  - Secuencia: `Cgf3 → cxd4 → O-O → Cc6`
  - Por qué tienta: Desarrollar el caballo rápido parece sano, pero olvida que 5.Ad3 ya tapó la defensa de la dama sobre d4.
  - Regla de memoria: Si el blanco juega 6.Cgf3? antes de 6.c3, cómete el peón de d4 al instante con 6...cxd4!.
- **Jugada 9 · Castigar trampa rival** — *Celada famosa 9.Cf4?: NO comas 9...Cxd4?? (10.Dh5+!) — juega 9...De7!* (`trampa`)
  - Secuencia: `Cf4 → De7 → Cf3 → fxe5`
  - Por qué tienta: El blanco parece dejarse el peón de d4 y e5, pero tiende la trampa más famosa de la Tarrasch: si 9...Cxd4?? 10.Dh5+ g6 11.Cxg6! ganas en el acto.
  - Regla de memoria: Contra la celada 9.Cf4 en la Tarrasch, JAMÁS juegues 9...Cxd4?? (por 10.Dh5+!): calma y juega 9...De7!.
- **Jugada 12 · Castigar trampa rival** — *Intento táctico 12.Cg5?: frena h7 con 12...h6 y domina e4* (`imprecisa`)
  - Secuencia: `Cg5 → h6 → Cf3 → Ce4`
  - Por qué tienta: El blanco busca un ataque rápido contra h7 o e6 con Cg5, pero sin apoyo suficiente.
  - Regla de memoria: Ante 12.Cg5? en la Tarrasch cerrada, expúlsalo con 12...h6! y salta luego a e4.

### Variante Burn (`C11`)

- **Jugada 9 · Castigar trampa rival** — *Juego tranquilo 9.Ad3?: golpe liberador inmediato 9...c5!* (`buena`)
  - Secuencia: `Ad3 → c5 → Cxf6+ → Dxf6`
  - Por qué tienta: Si el blanco renuncia a enrocar largo de inmediato, puedes golpear d4 con ...c5 al instante.
  - Regla de memoria: Si el blanco juega lento con 9.Ad3 en la Burn, rompe de inmediato con 9...c5!.
- **Jugada 11 · Castigar trampa rival** — *Cambio flojo 11.Cxf6+?: cede todo el protagonismo a tu alfil de b7* (`imprecisa`)
  - Secuencia: `Cxf6+ → Dxf6 → De3 → c5`
  - Por qué tienta: Cambiar antes de romper parece seguro, pero activa tu dama y deja tu alfil de b7 sin rival.
  - Regla de memoria: Si el blanco cambia 11.Cxf6+? sin romper, retoma ...Dxf6 y golpea enseguida con ...c5!.
- **Jugada 11 · Evitar celada propia** — *Evita 11...exd5?: pierdes el control de la columna d* (`imprecisa`)
  - Secuencia: `exd5 → Axd5 → Axd5 → Dxd5`
  - Por qué tienta: Capturar el peón central parece natural, pero abre la columna d justo frente a tu caballo de d7.
  - Regla de memoria: Ante 11.d5 en la Burn, NO captures 11...exd5?: contraataca con 11...b5! y 12...Cb6.

### Variante Clásica — Steinitz (`C11`)

- **Jugada 7 · Alternativa propia** — *Trampa 3: 7...Db6 y el peligro de la codicia en b4* (`buena`)
  - Secuencia: `Db6 → Ca4 → Da5+ → c3`
  - Por qué tienta: 7...Db6 es jugable y presiona d4 y b2, pero tras 8.Ca4 Da5+ 9.c3 cxd4 10.b4 JAMÁS muerdas el peón envenenado de b4.
  - Regla de memoria: Si juegas 7...Db6 en la Steinitz, nunca muerdas el peón envenenado b4 tras 8.Ca4 Da5+ 9.c3.
- **Jugada 9 · Castigar trampa rival** — *Antídoto contra el Regalo Griego (9.Ad3): cambia en d4 y caza el alfil con ...Cc5!* (`buena`)
  - Secuencia: `Ad3 → cxd4 → Cxd4 → Cc5`
  - Por qué tienta: 9.Ad3 apunta directo a h7 preparando el clásico sacrificio del Regalo Griego (Axh7+ Rxh7 Cg5+).
  - Regla de memoria: Si el blanco apunta a h7 con Ad3 en la Steinitz, juega ...cxd4 y ...Cc5! para eliminar su alfil atacante.
- **Jugada 11 · Evitar celada propia** — *Nunca captures 11...gxh6?: abres las columnas g y h hacia tu propio rey* (`mala`)
  - Secuencia: `gxh6 → O-O-O → b4 → Ca4`
  - Por qué tienta: Ganar el peón invasor de h6 parece natural, pero destroza el escudo de tu rey.
  - Regla de memoria: Ante h5-h6 contra tu enroque en la Francesa, cierra SIEMPRE con ...g6! y jamás captures ...gxh6?.

### Variante MacCutcheon (`C12`)

- **Jugada 6 · Castigar trampa rival** — *Captura codiciosa 6.exf6?: 6...hxg5 deja atrapado al peón blanco* (`imprecisa`)
  - Secuencia: `exf6 → hxg5 → fxg7 → Tg8`
  - Por qué tienta: Comer el caballo en f6 y luego g7 parece destruir el flanco de rey negro, pero en realidad abre la columna h y te da el centro.
  - Regla de memoria: Si el blanco captura 6.exf6? en la MacCutcheon, responde 6...hxg5 y 7...Tg8! recogiendo el peón de g7 con ventaja.
- **Jugada 8 · Castigar trampa rival** — *Juego pasivo 8.Ad3?: elimina la pareja de alfiles y ataca con 9...c5* (`imprecisa`)
  - Secuencia: `Ad3 → Cxd2 → Dxd2 → c5`
  - Por qué tienta: Desarrollar tranquilo permite que elimines al instante la única compensación blanca (la pareja de alfiles).
  - Regla de memoria: Si el rival no juega 8.Dg4 y desarrolla tranquilo 8.Ad3?, come en d2 (...Cxd2!) y ataca su centro con ...c5.
- **Jugada 8 · Evitar celada propia** — *Trampa letal 8...O-O?: 9.Axh6! amenaza mate en g7* (`mala`)
  - Secuencia: `O-O → Axh6 → g6 → Ad3`
  - Por qué tienta: Defender g7 enrocando parece el sueño de cualquier jugador, pero el peón de h6 queda colgado y clavado.
  - Regla de memoria: Ante 8.Dg4 en la MacCutcheon, JAMÁS enroques (8...O-O?? permite 9.Axh6!): juega 8...g6!.

### Variante Winawer — Línea Principal (`C18`)

- **Jugada 7 · Alternativa propia** — *Trampa 1: El Peón Envenenado (7...Dc7) y la celada 10.cxd4?? Dc3+!* (`buena`)
  - Secuencia: `Dc7 → Dxg7 → Tg8 → Dxh7 → cxd4`
  - Por qué tienta: La línea clásica entrega g7 y h7 para demoler el centro con ...cxd4: si el blanco recaptura 10.cxd4?? en vez de 10.Ce2, pierde la torre de a1 tras 10...Dc3+!.
  - Regla de memoria: En la Winawer del peón envenenado (7...Dc7 8.Dxg7 Tg8 9.Dxh7 cxd4), vigila siempre el error rival 10.cxd4?? que pierde la torre ante 10...Dc3+!.
- **Jugada 8 · Castigar trampa rival** — *Orden 8.Cf3: cierra el ataque con ...f5! y activa la torre por f6* (`buena`)
  - Secuencia: `Cf3 → Cbc6 → Ad3 → f5`
  - Por qué tienta: Sacar el caballo a f3 antes de Ad3 busca Cg5 y Dh5, pero te da tiempo para frenar todo con ...f5.
  - Regla de memoria: Cuando el blanco monta Cf3 + Ad3 contra tu enroque en la Winawer, frena la diagonal con ...f5!.
- **Jugada 9 · Evitar celada propia** — *Trampa mortal 9...h6?: invita al sacrificio demoledor 10.Axh6!* (`mala`)
  - Secuencia: `h6 → Axh6 → gxh6 → Dxh6`
  - Por qué tienta: Empujar ...h6 parece parar el mate de golpe, pero con el alfil de c1 mirando directo a h6 le regalas el sacrificio ganador.
  - Regla de memoria: Ante 9.Dh5 en la Winawer, defiende h7 SIEMPRE con 9...Cg6! (nunca con 9...h6? por 10.Axh6!).

## Defensa Eslava (Negras · ECO D10–D19)

### Variante del Cambio (`D13`)

- **Jugada 6 · Evitar celada propia** — *No encierres tu alfil: 6...e6? cede iniciativa posicional gratis* (`imprecisa`)
  - Secuencia: `e6 → e3 → Ad6 → Axd6`
  - Por qué tienta: Cerrar rápido con ...e6 parece prudente, pero renuncia al sentido principal de la Eslava y deja al alfil de c8 pasivo tras tus propios peones.
  - Regla de memoria: En la Eslava del Cambio saca SIEMPRE 6...Af5 antes de jugar 7...e6.
- **Jugada 8 · Desvío rival** — *Si el rival presiona b7 con 8.Db3: responde 8...Ab4!* (`buena`)
  - Secuencia: `Db3 → Ab4 → Ab5 → O-O`
  - Por qué tienta: Atacar b7 con 8.Db3 es muy popular en partidas de club esperando que juegues la pasiva 8...Db6.
  - Regla de memoria: Ante 8.Db3 en la Eslava del Cambio, responde activo con 8...Ab4! y enroca rápido.
- **Jugada 8 · Evitar celada propia** — *Error de simetría: 8...Ab4? permite el golpe 9.Ce5!* (`imprecisa`)
  - Secuencia: `Ab4 → Ce5 → Tc8 → Da4`
  - Por qué tienta: Copiar al rival sacando el alfil a b4 parece mantener la simetría, pero las Blancas juegan primero y golpean tu caballo clavado en c6.
  - Regla de memoria: Ante 8.Ab5 en la Eslava del Cambio, NO imites con 8...Ab4?: juega 8...Cd7! frenando 9.Ce5.

### Eslava Clásica (`D18`)

- **Jugada 4 · Evitar celada propia** — *Trampa clásica de la Eslava: 4...Af5? sin capturar antes pierde ante Db3!* (`mala`)
  - Secuencia: `Af5 → cxd5 → cxd5 → Db3 → Db6`
  - Por qué tienta: Sacar el alfil a f5 cuanto antes parece seguir la regla de la Eslava, pero al abandonar b7 mientras d5 sigue en tensión, 5.cxd5 y 6.Db3 ganan material.
  - Regla de memoria: En la Eslava Clásica captura PRIMERO 4...dxc4 y SOLO DESPUÉS saca el alfil con 5...Af5.
- **Jugada 5 · Evitar celada propia** — *No defiendas c4 tras 5.a4: 5...b5? destroza tu flanco de dama* (`mala`)
  - Secuencia: `b5 → axb5 → cxb5 → Cxb5`
  - Por qué tienta: Aferrarte al peón extra con ...b5 parece posible porque c6 lo apoya, pero tras axb5 y Cxb5 tu estructura desaparece.
  - Regla de memoria: Cuando el blanco frena con 5.a4, devuelve el peón de c4 de buen grado y desarrolla 5...Af5!.
- **Jugada 6 · Desvío rival** — *Desvío agudo rival: 6.Ce5 (Ataque Krause) busca f3 y e4* (`buena`)
  - Secuencia: `Ce5 → e6 → f3 → Ab4`
  - Por qué tienta: 6.Ce5 despeja f3-e4 para levantar un centro masivo y castigar la salida temprana del alfil a f5.
  - Regla de memoria: Ante 6.Ce5 responde 6...e6 y 7...Ab4, listo para golpear con ...Axe4! si empujan 8.e4.

### Sistema Chebanenko (`D15`)

- **Jugada 5 · Desvío rival** — *Desvío rival: 5.c5 cierra el flanco de dama y te invita a preparar ...e5* (`buena`)
  - Secuencia: `c5 → Cbd7 → Af4 → g6`
  - Por qué tienta: Cerrar con 5.c5 busca ahogar tu ala de dama y dejar a6 sin sentido, pero cede por completo la presión sobre d5.
  - Regla de memoria: Si el blanco cierra con 5.c5 contra la Chebanenko, prepara ...Cbd7, ...g6-...Ag7 y la ruptura ...e5.
- **Jugada 6 · Desvío rival** — *Si el blanco empuja 6.c5 tras 5...b5: dinamita el centro con ...e5!* (`buena`)
  - Secuencia: `c5 → Cbd7 → Ad3 → e5`
  - Por qué tienta: Cerrar ahora el flanco busca fijar tu estructura, pero deja a las Negras libres para golpear el centro sin contratiempos.
  - Regla de memoria: Cuando el blanco cierra con c5 tras ...b5, golpea al instante con ...Cbd7 y ...e5!.
- **Jugada 6 · Castigar trampa rival** — *Si el blanco cambia 6.cxb5: 6...axb5 te regala la columna a* (`imprecisa`)
  - Secuencia: `cxb5 → axb5 → Ad3 → Ag4`
  - Por qué tienta: Liquidar la tensión de inmediato parece simple, pero activa tu torre de a8 gratis manteniendo intacto el sólido muro c6-d5.
  - Regla de memoria: Ante 6.cxb5 retoma 6...axb5 para activar la torre de a8 sin romper tu muralla c6-d5.

### Semieslava Merano (`D47`)

- **Jugada 6 · Alternativa propia** — *Alternativa pasiva: 6...Ad6 cede la iniciativa central tras 8.e4* (`imprecisa`)
  - Secuencia: `Ad6 → O-O → O-O → e4`
  - Por qué tienta: Desarrollar rápido el alfil y enrocar parece seguro, pero sin 6...dxc4 permites al blanco preparar e4 con comodidad.
  - Regla de memoria: En la Semieslava Merano, en cuanto el blanco juegue 6.Ad3 captura al instante 6...dxc4! y empuja 7...b5.
- **Jugada 8 · Desvío rival** — *Desvío rival: 8.Ab3 evita c5 con ganancia de tiempo pero pierde presión sobre e4* (`buena`)
  - Secuencia: `Ab3 → Ab7 → O-O → a6`
  - Por qué tienta: Retirar a b3 mantiene la diagonal a2-g8 mirando a e6/f7 y evita que ...c5 toque al alfil.
  - Regla de memoria: Contra 8.Ab3 tu receta no cambia: ...Ab7, ...a6 y la ruptura liberadora ...c5.
- **Jugada 9 · Evitar celada propia** — *No apresures 9...b4?: dejas huecos y tu rey atrapado tras 10.Ce4* (`imprecisa`)
  - Secuencia: `b4 → Ce4 → c5 → Cxf6+ → Cxf6`
  - Por qué tienta: Ganar más espacio echando al caballo de c3 parece dinámico, pero el caballo salta felizmente a e4 y debilitas c4 y la diagonal a4-e8.
  - Regla de memoria: En la Merano juega SIEMPRE 9...a6 tranquilo antes de lanzar 10...c5; no te apresures con 9...b4?.

### Eslava Moderna (`D17`)

- **Jugada 6 · Alternativa propia** — *Alternativa clásica: 6...Cbd7 desafía al caballo de e5 y prepara ...e5* (`buena`)
  - Secuencia: `Cbd7 → Cxc4 → Dc7 → g3`
  - Por qué tienta: Si prefieres un juego estratégico sin sacrificar pieza en e4, 6...Cbd7 seguido de ...Dc7 y ...e5 es la línea principal clásica.
  - Regla de memoria: Contra 6.Ce5 elige 6...e6 + 7...Ab4 para el sacrificio táctico ...Axe4!, o 6...Cbd7 + ...Dc7 + ...e5 para juego clásico.
- **Jugada 8 · Desvío rival** — *Desvío prudente rival: 8.Cxc4 evita el sacrificio táctico* (`buena`)
  - Secuencia: `Cxc4 → O-O → e4 → Ag6`
  - Por qué tienta: Recuperar c4 antes de empujar e4 evita el caótico sacrificio ...Axe4! y mantiene al rey blanco más seguro.
  - Regla de memoria: Si el blanco frena con 8.Cxc4 en vez de 8.e4, enroca 8...O-O y prepara la ruptura ...c5.
- **Jugada 8 · Evitar celada propia** — *No te acobardes con 8...Ag6?: regalas un centro monstruoso* (`imprecisa`)
  - Secuencia: `Ag6 → Axc4 → Cbd7 → O-O`
  - Por qué tienta: Retirar el alfil parece prudente si temes sacrificar pieza, pero tras 9.Axc4 el blanco se queda con todo el centro y un desarrollo imparable.
  - Regla de memoria: Cuando juegas 7...Ab4 contra 7.f3, hazlo con valentía: ante 8.e4 golpea SIEMPRE 8...Axe4!.

### Gambito Anti-Moscú (`D43`)

- **Jugada 6 · Desvío rival** — *Alternativa sólida rival: 6.Axf6 (Variante Moscú) evita el caos* (`buena`)
  - Secuencia: `Axf6 → Dxf6 → e3 → Cd7`
  - Por qué tienta: Cambiar en f6 evita sacrificar peón y mantiene una estructura sólida, aunque te cede gratis la pareja de alfiles.
  - Regla de memoria: Si el blanco huye del gambito con 6.Axf6, retoma 6...Dxf6 y disfruta de tu pareja de alfiles.
- **Jugada 7 · Evitar celada propia** — *Orden mortal: 7...b5? antes de ...g5 cae en 8.e5!* (`mala`)
  - Secuencia: `b5 → e5 → g5 → Cxg5`
  - Por qué tienta: Defender ya el peón de c4 sin debilitar el ala de rey parece más prudente, pero deja a tu caballo de f6 clavado e indefenso.
  - Regla de memoria: En el Anti-Moscú juega SIEMPRE 7...g5 ANTES de 8...b5 para que 8.e5 no atrape tu caballo clavado en f6.
- **Jugada 9 · Castigar trampa rival** — *Castigo a la codicia 9.Cxb5?: pierde pieza limpia al instante* (`mala`)
  - Secuencia: `Cxb5 → cxb5 → Ae2 → Cxe4`
  - Por qué tienta: Ver la cadena b5-c4 y querer romperla con un sacrificio intuitivo de caballo es un espejismo típico de club.
  - Regla de memoria: Si el rival intenta romper tu cadena con 9.Cxb5?, come limpio 9...cxb5 y luego devora e4 con ...Cxe4.

## Defensa India de Rey (Negras · ECO E60–E99)

### Clásica Mar del Plata (`E99`)

- **Jugada 8 · Desvío rival** — *Desvío rival: 8.dxe5? dxe5 entrega d4 y la casilla f4 sin lucha* (`imprecisa`)
  - Secuencia: `dxe5 → dxe5 → Dxd8 → Txd8`
  - Por qué tienta: Cambiar en e5 parece abrir la columna d para cambiar damas y lograr un final fácil.
  - Regla de memoria: En la India de Rey Clásica, si el blanco abre con dxe5 dxe5 Dxd8 Txd8, ¡tuyo es el agujero d4!.

### Variante del Fianchetto (`E68`)

- **Jugada 8 · Desvío rival** — *Empuje rival: ante 9.d5? puedes jugar 9...Cc5! atacando e4* (`buena`)
  - Secuencia: `d5 → Cc5 → Te1 → a5`
  - Por qué tienta: Cerrar el centro en d5 deja un agujero en c5 para tu caballo de d7.
  - Regla de memoria: Contra el Fianchetto blanco tras ...c6, salta ...Cc5 si cierran con d5 y asegura el puesto con ...a5.

### Sistema Gligorić (`E92`)

- **Jugada 9 · Desvío rival** — *Plan de contragolpe: si 10.O-O, ejecuta al instante 10...d5!* (`buena`)
  - Secuencia: `O-O → d5 → cxd5 → Cxd5`
  - Por qué tienta: Las Blancas quieren poner a salvo su rey antes de que llegue ...d5.
  - Regla de memoria: En el Gligorić con ...exd4 y ...Te8, tu meta es preparar ...c6 y disparar ...d5! demoliendo e4.

### Ataque Sämisch (`E81`)

- **Jugada 8 · Desvío rival** — *Cuidado táctico: 9.Cg3 sostiene c4? ¡NO, deja caer e5!* (`buena`)
  - Secuencia: `b3 → a6 → Cg3 → e6`
  - Por qué tienta: b3 es la forma sólida de proteger c4, pero deja muy débiles las casillas c3 y a1 en la gran diagonal de tu Ag7.
  - Regla de memoria: Contra el Sämisch, usa ...c5, ...Cc6-e5 (atacando c4) y prepara ...e6 / ...b5 antes de que su ataque h4-h5 tome velocidad.

### Variante Averbakh (`E73`)

- **Jugada 8 · Desvío rival** — *Error blanco: 9.dxe6? entrega una actividad inmensa con 9...Axe6* (`imprecisa`)
  - Secuencia: `dxe6 → Axe6 → Dd2 → Cc6`
  - Por qué tienta: Cambiar en e6 busca dejar aislado tu peón de d6.
  - Regla de memoria: Contra la Averbakh (6.Ag5) evita ...e5 inmediato: rompe siempre con 6...c5!, 7...h6 y 8...e6!.

### Ataque de los Cuatro Peones (`E77`)

- **Jugada 9 · Desvío rival** — *Error blanco: 10.e5? abre el centro con su rey en e1* (`imprecisa`)
  - Secuencia: `e5 → dxe5 → fxe5 → Cg4`
  - Por qué tienta: Empujar e5 parece cumplir el sueño de los cuatro peones atacando tu caballo.
  - Regla de memoria: Contra los Cuatro Peones golpea ...c5, ...e6 y ...Te8: cuanto más avancen sus peones, más fácil será demoler e4-e5.

## Defensa Nimzoindia (Negras · ECO E20–E59)

### Sistema Rubinstein (`E54`)

- **Jugada 6 · Castigar trampa rival** — *Error de orden rival: 6.a3? regala los peones doblados sin ganar e4* (`imprecisa`)
  - Secuencia: `a3 → Axc3+ → bxc3 → dxc4 → Axc4`
  - Por qué tienta: Muchos jugadores de club preguntan al alfil con a3 por puro reflejo, pero una vez que ya jugaste ...d5 y las Blancas jugaron e3, echar al alfil les deja con peones doblados en c3 sin poder montar el centro e4 de la Sämisch.
  - Regla de memoria: En la Rubinstein, si el blanco juega a3? después de e3 y ...d5, cambia siempre en c3 y toma en c4: le regalas peones doblados sin centro.
- **Jugada 6 · Evitar celada propia** — *No retrasar ...c5 con 6...b6?: pierdes la lucha por d4* (`imprecisa`)
  - Secuencia: `b6 → cxd5 → exd5 → O-O`
  - Por qué tienta: Fianchettar pronto parece armonioso, pero sin la presión inmediata de ...c5 las Blancas cambian en d5 y dominan el centro cómodamente.
  - Regla de memoria: En la Rubinstein juega siempre 6...c5 ANTES de ...b6 para que cxd5 nunca tape tu diagonal a8-h1.

### Variante Clásica (`E32`)

- **Jugada 4 · Evitar celada propia** — *Evitar 4...Axc3+? sin provocar a3: regalas un tiempo entero* (`imprecisa`)
  - Secuencia: `Axc3+ → Dxc3 → b6 → f3`
  - Por qué tienta: Parece igual que la línea principal, pero cambiar sin forzar a3 ahorra a las Blancas un tiempo valioso que invierten al instante en dominar e4.
  - Regla de memoria: Contra 4.Dc2 nunca cambies en c3 por reflejo: enroca primero y obliga a las Blancas a pagar el peaje de 5.a3.
- **Jugada 5 · Desvío rival** — *Desvío ambicioso: 5.e4 directo sin a3 se castiga con 5...d5!* (`buena`)
  - Secuencia: `e4 → d5 → e5 → Ce4`
  - Por qué tienta: Si las Blancas omiten a3 para ocupar todo el centro de golpe con 5.e4, el rey blanco sigue en e1 y tu contraataque central explota la clavada.
  - Regla de memoria: Si contra 4.Dc2 O-O las Blancas se lanzan con 5.e4 sin jugar a3, golpea de inmediato con 5...d5! y salta a e4.

### Variante Kasparov (`E21`)

- **Jugada 5 · Castigar trampa rival** — *Trampa clásica de bullet: 5.dxc5? arruina la estructura blanca* (`imprecisa`)
  - Secuencia: `dxc5 → Axc3+ → bxc3 → Da5`
  - Por qué tienta: Tomar en c5 parece ganar un peón gratis y abrir la columna d, pero la clavada en b4 hace que las Negras destrocen los peones blancos y recuperen c5 con iniciativa.
  - Regla de memoria: Si contra 4.Cf3 c5 las Blancas comen 5.dxc5?, castiga siempre con 5...Axc3+ 6.bxc3 Da5! atacando c3 y c5 a la vez.
- **Jugada 5 · Castigar trampa rival** — *Empuje prematuro 5.d5?: el caballo salta a e4 y c3 cruje* (`imprecisa`)
  - Secuencia: `d5 → Ce4 → Ad2 → Cxd2`
  - Por qué tienta: Cerrar con 5.d5 parece ganar espacio tipo Benoni, pero con el caballo de c3 clavado y sin e3 jugado, las Negras explotan la diagonal a5-e1.
  - Regla de memoria: Si las Blancas empujan 5.d5? sin proteger c3, salta 5...Ce4! presionando la clavada y ganando la pareja de alfiles.

### Sistema Hübner (`E41`)

- **Jugada 5 · Castigar trampa rival** — *Desvío rival: 6.a3? en vez de Cf3 desperdicia un tiempo clave* (`imprecisa`)
  - Secuencia: `a3 → Axc3+ → bxc3 → d6`
  - Por qué tienta: Las Blancas intentan ahorrar el cambio en condiciones cómodas, pero tú YA ibas a cambiar en c3 de todas formas: 6.a3 simplemente te regala una jugada gratis.
  - Regla de memoria: En el Hübner, si las Blancas gastan un tiempo en a3?, acepta encantado con ...Axc3+, ...d6 y ...e5: te regalan un tiempo para cercar c4.
- **Jugada 6 · Evitar celada propia** — *Evitar 6...d5? aquí: pierdes el bloqueo y activas los alfiles blancos* (`imprecisa`)
  - Secuencia: `d5 → cxd5 → exd5 → O-O`
  - Por qué tienta: Golpear el centro con ...d5 parece natural, pero tras 7.cxd5 exd5 8.dxc5! el centro se abre y la pareja de alfiles blanca cobra vida.
  - Regla de memoria: En el Hübner (tras 4...c5 y 5...Cc6), juega 6...Axc3+ seguido de ...d6 y ...e5: nunca abras el centro con ...d5 antes de fijar los doblados.

### Variante Sämisch (`E28`)

- **Jugada 5 · Evitar celada propia** — *Evitar la pasiva 5...d6?: dejas construir f3-e4-f4 sin presión en d4* (`imprecisa`)
  - Secuencia: `d6 → f3 → e5 → e4`
  - Por qué tienta: Jugar ...d6 y ...e5 parece sólido, pero sin ...c5 fijando c4 las Blancas levantan f3 y e4 sin ninguna contrapresión sobre su flanco de dama.
  - Regla de memoria: Contra la Sämisch (4.a3 Axc3+ 5.bxc3), fija SIEMPRE el peón de c4 con 5...c5 antes de cualquier otra cosa.
- **Jugada 6 · Castigar trampa rival** — *Trampa Sämisch: 6.f3 y codicia con cxd5/dxc5 regala la casilla e3* (`buena`)
  - Secuencia: `f3 → d5 → cxd5 → Cxd5 → dxc5`
  - Por qué tienta: Las Blancas quieren e4 directo con 6.f3, pero eso debilita e3 y retrasa el desarrollo; debes golpear al instante con 6...d5! para explotar su rey en el centro.
  - Regla de memoria: Contra 6.f3 en la Sämisch, responde 6...d5!: si el rival come en d5 y c5, tu caballo en d5 y tu dama en a5 destrozan c3 y la casilla e3.

### Variante Kmoch (`E20`)

- **Jugada 5 · Castigar trampa rival** — *Trampa táctica: 5.e4? directo pierde el peón central por la clavada* (`mala`)
  - Secuencia: `e4 → dxe4 → fxe4 → Cxe4`
  - Por qué tienta: Las Blancas jugaron 4.f3 precisamente para hacer e4 y creen que el caballo de c3 defiende el peón; olvidan que está clavado al rey.
  - Regla de memoria: En la Kmoch tras 4.f3 d5, si el blanco juega 5.e4? sin desclavarse, come 5...dxe4 6.fxe4 Cxe4! aprovechando la clavada en c3.
- **Jugada 8 · Castigar trampa rival** — *Desvío ambicioso: 8.e4? deja caer c3 con ganancia de tiempos* (`mala`)
  - Secuencia: `e4 → Cxc3 → Dd2 → Dxd4`
  - Por qué tienta: Empujar 8.e4 parece echar al caballo de d5 y coronar el plan de 4.f3, pero el caballo simplemente se come el peón de c3 atacando la dama blanca.
  - Regla de memoria: En la Kmoch, tras 7.cxd5 Cxd5, si las Blancas juegan 8.e4? olvidando c3, castiga al instante con 8...Cxc3! y ...Dxd4.

## Defensa Escandinava (Negras · ECO B01)

### Variante Clásica (`B01`)

- **Jugada 3 · Desvío rival** — *Desvío rival: 4.b4?! es un truco falso que se refuta con 4...Dxb4* (`imprecisa`)
  - Secuencia: `b4 → Dxb4 → Tb1 → Dd6`
  - Por qué tienta: Algunos jugadores lanzan b4 buscando atacar a tu dama y ganar tiempos con Tb1.
  - Regla de memoria: En la Escandinava, si el rival entrega b4 prematuramente antes de d4, come tranquilo 4...Dxb4 y retírate a d6 o a5.
- **Jugada 7 · Evitar celada propia** — *Trampa mortal: tras 7.Ad2 e6 8.Cd5? cuida tu dama en a5* (`buena`)
  - Secuencia: `e6 → Cd5 → Dd8 → Cxf6+`
  - Por qué tienta: Jugar ...e6 es correcto, pero exige conocer al dedillo qué hacer si el blanco salta con 8.Cd5 o 8.d5 buscando la descubierta.
  - Regla de memoria: Si tras 7.Ad2 e6 el blanco dispara 8.Cd5 buscando doblete, retira sin miedo 8...Dd8!.

### Variante Moderna Dama d6 (`B01`)

- **Jugada 6 · Desvío rival** — *Plan típico rival: 7.Af4 ataca tu dama y 7...Dxf4?? pierde la dama* (`buena`)
  - Secuencia: `Af5 → Af4 → Db4 → Tb1`
  - Por qué tienta: Con ...Af5 ya preparas la retirada a d8 o b4 antes de que el rival pueda jugar Af4.
  - Regla de memoria: Con la dama en d6, ante un rápido Af4 mira siempre el contraataque ...Db4 sobre b2.
- **Jugada 8 · Alternativa propia** — *Idea profiláctica: ante 9.Af4, retira tranquilo a d8 o b4* (`buena`)
  - Secuencia: `Af4 → Dd8 → Ch4 → Ag6`
  - Por qué tienta: Es el intento más frecuente del blanco tras completar el enroque.
  - Regla de memoria: En la Escandinava moderna no temas Ch4 contra tu alfil en g6: ...hxg6 abre la columna h gratis para tu torre.

### Retirada Sólida (`B01`)

- **Jugada 7 · Evitar celada propia** — *Error fatal de club: 7...e6?? permite 8.Dxb7 ganando torre* (`mala`)
  - Secuencia: `e6 → Dxb7 → Cbd7 → Cb5`
  - Por qué tienta: Cerrar con ...e6 para desarrollar rápido el alfil de f8 parece natural, pero deja totalmente desprotegido el peón de b7.
  - Regla de memoria: Cuando la dama blanca está en f3 mirando b7, defiende SIEMPRE b7 con 7...c6 antes de jugar ...e6.
- **Jugada 7 · Desvío rival** — *Cuidado con la trampa: 7...Dxd4?? abre la dama a 8.Dxb7* (`mala`)
  - Secuencia: `Dxd4 → Dxb7 → De5+ → Ae2`
  - Por qué tienta: Comer el peón central d4 parece gratis tras ...Axf3, pero olvidas que b7 queda en el aire bajo el fuego directo de Df3.
  - Regla de memoria: ¡Nunca comas 7...Dxd4? con la dama blanca en f3! 8.Dxb7 atrapa tu torre de a8.

### Variante del Caballo (`B01`)

- **Jugada 7 · Desvío rival** — *Error de club: 7...Cf6 deja el peón de d4 sin presión* (`imprecisa`)
  - Secuencia: `Cf6 → Cc3 → Cc6 → Ae3`
  - Por qué tienta: Volver a f6 parece seguro, pero encierra tu alfil de g7 y deja libre a las Blancas para consolidar.
  - Regla de memoria: Ante 7.c4 retira el caballo a b6 (no a f6): desde b6 despejas la gran diagonal de Ag7 y atacas c4.
- **Jugada 8 · Castigar trampa rival** — *Empuje prematuro rival: 9.d5? entrega c4 y la casilla e5* (`imprecisa`)
  - Secuencia: `d5 → Ce5 → Cxe5 → Axe5`
  - Por qué tienta: Avanzar d5 echando a tu caballo parece ganar espacio, pero desprotege c4 y deja un agujero enorme en e5.
  - Regla de memoria: En la Escandinava fianchetto, si el rival se lanza con d5 prematuro, salta ...Ce5! atacando c4.

### Gambito Islandés (`B01`)

- **Jugada 6 · Castigar trampa rival** — *Error blanco: 7.Ad2? permite 7...De7 y pierde actividad contra el rey en e1* (`imprecisa`)
  - Secuencia: `Ad2 → De7 → Axb4 → Dxb4+`
  - Por qué tienta: Cubrir el jaque con Ad2 parece natural para mantener libre Cc3.
  - Regla de memoria: En el Islandés tras 6...Ab4+, si el rival cubre 7.Ad2?, mete 7...De7! para responder a Axb4 con ...Dxb4+.
- **Jugada 7 · Castigar trampa rival** — *Descubierta mortal: si 8.d5? juega 8...O-O-O! clavando d5 contra la dama* (`mala`)
  - Secuencia: `d5 → O-O-O → Ad2 → Axd5`
  - Por qué tienta: Las Blancas olvidan el rayo X de tu dama en e7 sobre e1 y empujan d5 atacando el alfil de e6.
  - Regla de memoria: Con ...De7 frente al rey en e1, si el rival apura 8.d5, enroca largo 8...O-O-O! clavando d5 a su dama.

### Gambito Portugués (`B01`)

- **Jugada 4 · Alternativa propia** — *Línea crítica: si el rival insiste en 5.c4 sin jaque, rompe con 5...e6* (`buena`)
  - Secuencia: `c4 → e6 → dxe6 → Cc6`
  - Por qué tienta: Intentar retener el peón de d5 sin dar jaque abre la diagonal para tu contraataque.
  - Regla de memoria: En el Gambito Portugués nunca te encierres: ante c4 rompe al instante con ...e6 y activa ...Cc6 / ...Ab4+.
- **Jugada 7 · Castigar trampa rival** — *Error blanco: 8.d5? permite 8...Axd5! o 8...Ab4+ demoliendo el centro* (`imprecisa`)
  - Secuencia: `d5 → Af5 → Ce2 → Ac5`
  - Por qué tienta: Avanzar d5 parece echar a tu alfil con ganancia de tiempo.
  - Regla de memoria: Si el blanco empuja d5 en el Portugués, disfruta instalando el alfil en c5 impidiendo su enroque corto.

## Defensa Petrov (Rusa) (Negras · ECO C42–C43)

### Variante Clásica (`C42`)

- **Jugada 3 · Evitar celada propia** — *Celada más famosa del ajedrez: 3...Cxe4?? pierde la dama o un peón* (`mala`)
  - Secuencia: `Cxe4 → De2 → Cf6 → Cc6+`
  - Por qué tienta: Copiar al rival parece mantener la simetría perfecta, pero la columna e abierta convierte a tu caballo en un blanco letal.
  - Regla de memoria: NUNCA copies 3...Cxe4?? en la Petrov: juega SIEMPRE 3...d6! primero para echar el caballo de e5 antes de recuperar e4.
- **Jugada 8 · Alternativa propia** — *Idea clave: si 9.cxd5? responde 9...Cxd3 ganando la pareja de alfiles* (`imprecisa`)
  - Secuencia: `cxd5 → Cxd3 → Dxd3 → Dxd5`
  - Por qué tienta: Las Blancas intentan mantener su alfil de d3 sin moverlo esperando ...Cxd5.
  - Regla de memoria: En la Petrov con ...Cc6-...Cb4, el objetivo es liquidar el alfil de d3 para lograr igualdad posicional total.

### Ataque Steinitz (`C43`)

- **Jugada 4 · Desvío rival** — *Alternativa de club: 4...d6? cede el puesto en e4 tras 5.dxe5* (`imprecisa`)
  - Secuencia: `d6 → Axe4 → d5 → Ad3`
  - Por qué tienta: Jugar ...d6 parece imitar la Clásica, pero aquí el peón de d4 blanco te abre la columna d sobre la dama.
  - Regla de memoria: Contra 3.d4 Cxe4 4.Ad3 juega siempre 4...d5 directo para sostener tu caballo en e4.
- **Jugada 8 · Alternativa propia** — *Cuidado con la táctica: 9.cxd5? cxd5 10.Cc3 permite ...Cxc3* (`buena`)
  - Secuencia: `cxd5 → cxd5 → Cc3 → Cxc3`
  - Por qué tienta: Cambiar en d5 busca abrir líneas contra el rey todavía en e8.
  - Regla de memoria: Frente al Steinitz, sostiene d5 con ...c6; si el blanco apura c4-cxd5 y Cc3, simplifica ...Cxc3 y enroca en paz.

### Tres Caballos (`C42`)

- **Jugada 5 · Alternativa propia** — *No olvides el truco: tras 6.d4? ganas ventaja inmediata con 6...Cxe4* (`imprecisa`)
  - Secuencia: `d4 → Cxe4 → O-O → Cxc3`
  - Por qué tienta: Un jugador que olvida la clavada busca sostener el centro con d4.
  - Regla de memoria: Ante 4.Cxe5 no te asustes: 4...O-O y 5...Te8 recuperan el material con ventaja de seguridad real.

### Variante Cozio (`C42`)

- **Jugada 5 · Evitar celada propia** — *Error de despiste: 5...d5? permite 6.d3 y pierdes el caballo de e4* (`mala`)
  - Secuencia: `d5 → d3 → De7 → dxe4`
  - Por qué tienta: Sostener el caballo con un peón funciona tras 5.d4, pero aquí el caballo está clavado al rey en e8.
  - Regla de memoria: Frente a 5.De2 no sostengas con 5...d5?? (cae por 6.d3): desclava SIEMPRE de inmediato con 5...De7!.
- **Jugada 7 · Alternativa propia** — *Idea clave: si 8.Axe2 no temas 8...Ae7 seguido de ...h6 y ...O-O* (`buena`)
  - Secuencia: `Cbd7 → Cc3 → Dxe2+ → Axe2`
  - Por qué tienta: Desarrollar rápido el caballo en lugar de cambiar damas mantiene más tensión si quieres jugar a ganar.
  - Regla de memoria: La Variante Cozio con 5...De7 elimina todo peligro táctico; tras ...Dxe2+ igualas sin esfuerzo.

### Ataque Nimzowitsch (`C42`)

- **Jugada 5 · Alternativa propia** — *Alternativa sólida: 5...Cf6 evita abrir la diagonal del alfil de c1* (`buena`)
  - Secuencia: `Cf6 → d4 → Ae7 → Ad3`
  - Por qué tienta: Si no te gusta defender contra un posible O-O-O agresivo, puedes retirar el caballo a f6.
  - Regla de memoria: Tras 5.Cc3 puedes aceptar ...Cxc3 (para luchar en el final contra los peones doblados) o retirar ...Cf6 si prefieres calma.
- **Jugada 8 · Desvío rival** — *Plan de ataque blanco: si 9.O-O-O, responde sólido con 9...Ce5* (`buena`)
  - Secuencia: `O-O-O → Ce5 → Cxe5 → dxe5`
  - Por qué tienta: Las Blancas enrocan largo para lanzar h4 y g4 contra tu rey en g8.
  - Regla de memoria: En el Nimzowitsch con enroques opuestos, salta ...Ce5 buscando simplificar hacia un final donde los peones doblados c2/c3 sufran.

### Línea Moderna (`C42`)

- **Jugada 8 · Desvío rival** — *Cuidado con la clavada: si 9.Te1, defiende firme con 9...Af5 o 9...f5* (`buena`)
  - Secuencia: `Te1 → Af5 → Cc3 → Cxc3`
  - Por qué tienta: Presionar por la columna e contra el caballo de e4 es el plan más lógico del blanco.
  - Regla de memoria: En la Petrov Moderna, sostiene e4 con ...Af5 (no temas ...Cxc3 y ...Axd3 para simplificar).
- **Jugada 8 · Evitar celada propia** — *Error estructural: 8...dxc4? deja aislado tu caballo de e4* (`imprecisa`)
  - Secuencia: `dxc4 → Axe4 → Te8 → Te1`
  - Por qué tienta: Comer en c4 parece ganar actividad y desarmar la presión blanca sobre d5.
  - Regla de memoria: Jamás entregues d5 comiendo ...dxc4 antes de tiempo: sostén d5 con ...c6 o ...Cc6 para que tu caballo en e4 no caiga.

## Defensa Grünfeld (Negras · ECO D70–D99)

### Variante del Cambio Clásica (`D85`)

- **Jugada 7 · Castigar trampa rival** — *Desvío tentador: 7.Da4+? intentando ganar tiempos choca con ...Ad7 y ...Ac6* (`imprecisa`)
  - Secuencia: `Da4+ → Ad7 → Da3 → O-O`
  - Por qué tienta: Un jaque en a4 parece molestar al rey negro y retrasar su desarrollo, pero en realidad ayuda a las Negras a desarrollar su alfil de c8 hacia c6 apuntando a e4.
  - Regla de memoria: Si en la Variante del Cambio te dan el jaque 7.Da4+?, responde tranquilo 7...Ad7!, enroca y golpea con ...c5: la dama blanca solo pierde tiempos.
- **Jugada 9 · Castigar trampa rival** — *Trampa mortal de la diagonal: 9.d5? cuelga c3 con jaque* (`trampa`)
  - Secuencia: `d5 → Axc3+ → Ad2 → Axd2+`
  - Por qué tienta: Empujar d5 parece ganar espacio y bloquear al alfil de g7, pero con el rey blanco todavía en e1 el peón de c3 queda colgado con jaque.
  - Regla de memoria: En la Grünfeld del Cambio, cada vez que el blanco avance d5 antes de proteger c3 y enrocar, revisa siempre ...Axc3+!.

### Cambio con Alfil c4 (`D87`)

- **Jugada 8 · Desvío rival** — *Desvío de club: 8.Cf3? en vez de Ce2 cae de lleno en la clavada 8...Ag4!* (`imprecisa`)
  - Secuencia: `Cf3 → Ag4 → Ae3 → Cc6`
  - Por qué tienta: Desarrollar el caballo a f3 parece más natural que a e2, pero permite que las Negras eliminen al único defensor estable de d4.
  - Regla de memoria: Si contra Ac4 las Blancas juegan 8.Cf3? en lugar de 8.Ce2, clava al instante con 8...Ag4! y remata la presión sobre d4 con ...Cc6.
- **Jugada 9 · Castigar trampa rival** — *Empuje prematuro 9.d5?: tu caballo salta a e5 y caza el alfil de c4* (`imprecisa`)
  - Secuencia: `d5 → Ce5 → Ab3 → c4`
  - Por qué tienta: Avanzar 9.d5 ataca al caballo de c6 y parece ganar espacio, pero regala un puesto central espléndido en e5 con ganancia de tiempo sobre Ac4.
  - Regla de memoria: Si en la línea Ac4-Ce2 las Blancas empujan 9.d5?, responde 9...Ce5! atacando el alfil y sigue con ...c4 para invadir d3.

### Sistema Ruso (`D97`)

- **Jugada 6 · Evitar celada propia** — *Evitar 6...Ae6? antes de enrocar: 7.Db5+ castiga b7 y c6* (`imprecisa`)
  - Secuencia: `Ae6 → Db5+ → Ad7 → Dxb7`
  - Por qué tienta: Atacar la dama blanca con ganancia de tiempo parece estupendo, pero sin haber enrocado todavía dejas libre el jaque molesto en b5 atacando b7.
  - Regla de memoria: En el Sistema Ruso (5.Db3 dxc4 6.Dxc4) enroca SIEMPRE 6...O-O primero; evita 6...Ae6? por el doble jaque 7.Db5+.
- **Jugada 8 · Castigar trampa rival** — *Desvío precipitado: 8.e5? sobreextiende el centro y activa ...Ae6 y ...Cd5* (`imprecisa`)
  - Secuencia: `e5 → b5 → Db3 → Cfd7`
  - Por qué tienta: Empujar e5 parece arrollar al caballo de f6, pero en realidad libera la magnífica casilla d5 para tus piezas y deja la dama blanca atrapada en c4.
  - Regla de memoria: Si en la Húngara el blanco se lanza con 8.e5?, golpea primero con 8...b5! echando la dama y luego mina el centro con ...Cfd7 y ...c5.

### Variante del Fianchetto (`D78`)

- **Jugada 6 · Evitar celada propia** — *Trampa clásica del fianchetto: no regales d5 en la diagonal de Ag2* (`imprecisa`)
  - Secuencia: `Cc6 → cxd5 → Cxd5 → e4`
  - Por qué tienta: Desarrollar el caballo a c6 parece muy activo, pero tras 7.cxd5 Cxd5? el alfil de g2 dispara a lo largo de la diagonal y las Blancas toman el centro con e4.
  - Regla de memoria: En la Grünfeld del Fianchetto (Ag2), protege SIEMPRE d5 con 6...c6 para retomar ...cxd5 y jamás exponerte a e4 sobre tu caballo.
- **Jugada 8 · Desvío rival** — *Si el blanco captura 9.Cxe4: retomas ...dxe4 y d4 queda bajo fuego* (`buena`)
  - Secuencia: `Cxe4 → dxe4 → Cg5 → Dxd4`
  - Por qué tienta: Quitarse de encima el caballo molesto de e4 parece simple, pero tras 9...dxe4 el peón negro ataca al caballo de f3 y descubre toda la diagonal del alfil de g7 sobre d4.
  - Regla de memoria: Tras 8...Ce4, si el blanco toma 9.Cxe4, retoma 9...dxe4!: atacas f3 y descubres al alfil de g7 directamente sobre d4.

### Línea Alfil f4 (`D92`)

- **Jugada 7 · Castigar trampa rival** — *Desvío táctico: 7.cxd5? Cxd5! castiga el centro con la diagonal de Ag7* (`imprecisa`)
  - Secuencia: `cxd5 → Cxd5 → Cxd5 → Dxd5`
  - Por qué tienta: Cambiar en d5 parece ganar espacio central, pero abre la gran diagonal justo cuando Af4 dejó indefenso el flanco de dama blanco.
  - Regla de memoria: Ante 6.e3 c5, si el blanco toma 7.cxd5?, retoma 7...Cxd5! atacando c3 y f4 con toda la fuerza del alfil de g7.
- **Jugada 8 · Castigar trampa rival** — *Error táctico rival: 8.a3? ignora la clavada de c3 y cae ante 8...Ce4!* (`mala`)
  - Secuencia: `a3 → Ce4 → b4 → Axc3+`
  - Por qué tienta: El blanco intenta proteger b4 y ganar espacio, olvidando que el caballo de c3 está clavado al rey en e1 por tu dama en a5.
  - Regla de memoria: Con la dama negra en a5 clavando c3 al rey en e1, cualquier jugada lenta como a3? se castiga al instante con ...Ce4!.

### Anti-Grünfeld (`D70`)

- **Jugada 4 · Castigar trampa rival** — *Desvío ambicioso: 4.e4? sin cambiar primero cae ante 4...dxe4 y ...e5!* (`imprecisa`)
  - Secuencia: `e4 → dxe4 → fxe4 → e5`
  - Por qué tienta: Ocupar todo el centro de golpe parece temible, pero deja al rey blanco desnudo en e1 mientras tus piezas abren las líneas centrales.
  - Regla de memoria: En la Anti-Grünfeld 3.f3 d5, si el blanco empuja 4.e4? sin cambiar en d5, responde 4...dxe4 5.fxe4 e5! volando su centro.
- **Jugada 8 · Desvío rival** — *Si el blanco cierra con 9.d5: tu caballo viaja a e5 y c4 paralizando el flanco* (`buena`)
  - Secuencia: `d5 → Ce5 → b3 → e6`
  - Por qué tienta: Ganar espacio expulsando al caballo de c6 parece muy cómodo, pero concede las casillas negras e5 y c4 a tus caballos y abre toda la diagonal de Ag7.
  - Regla de memoria: En la Anti-Grünfeld, si tras 8...Cc6 el blanco cierra con 9.d5, salta 9...Ce5! apuntando a c4 y mina el centro con ...e6.

## Defensa Pirc (Negras · ECO B07–B09)

### Sistema Clásico (`B08`)

- **Jugada 5 · Castigar trampa rival** — *Truco táctico contra 5.Ac4: el tenedor central ...Cxe4 y ...d5!* (`buena`)
  - Secuencia: `Ac4 → O-O → O-O → Cxe4 → Cxe4`
  - Por qué tienta: 5.Ac4 apunta a f7 y seduce a muchos jugadores de club, pero deja al alfil expuesto en la cuarta fila al clásico golpe táctico del centro.
  - Regla de memoria: Contra 5.Ac4 O-O 6.O-O?, golpea SIEMPRE con 6...Cxe4! 7.Cxe4 d5! desarmando el centro blanco.
- **Jugada 6 · Evitar celada propia** — *Evita 6...Cc6? bloqueando tu peón c: 7.d5! te encoge* (`imprecisa`)
  - Secuencia: `Cc6 → d5 → Cb8 → Te1`
  - Por qué tienta: Sacar el caballo a su casilla natural c6 parece rápido, pero obstruye ...c6/...c5 y entrega un tiempo gratis al avance central d5.
  - Regla de memoria: En la Pirc Clásica juega 6...c6 (o ...Ag4) antes de mover el caballo de b8 para no regalar 7.d5! con tiempo.
- **Jugada 7 · Alternativa propia** — *Alternativa central: 7...Cbd7 apunta rápido a ...e5* (`buena`)
  - Secuencia: `Cbd7 → a5 → e5 → Ae3`
  - Por qué tienta: Si prefieres luchar enseguida por el centro con ...e5 en lugar de maniobrar por b4, 7...Cbd7 es muy sólida.
  - Regla de memoria: Elige 7...a5 + 8...Ca6 para explotar b4, o 7...Cbd7 + ...e5 si prefieres un duelo central clásico.

### Ataque 150 (`B07`)

- **Jugada 5 · Evitar celada propia** — *Error típico de club: 5...O-O? regala un blanco fijo a la avalancha h4-h5* (`imprecisa`)
  - Secuencia: `O-O → Ah6 → Axh6 → Dxh6`
  - Por qué tienta: Enrocar por inercia parece seguro, pero sin el alfil de g7 tras Ah6, las casillas oscuras f6/h6 y la columna h quedan expuestas a un ataque rapidísimo.
  - Regla de memoria: Contra el Ataque 150 (Ae3 + Dd2), retrasa ...O-O y contraataca primero con 5...c6 y 6...b5!.
- **Jugada 6 · Castigar trampa rival** — *Castigo a 6.Ah6? sin f3: 7...Db6 y ...Cg4 destrozan la posición* (`imprecisa`)
  - Secuencia: `Ah6 → Axh6 → Dxh6 → Db6 → O-O-O`
  - Por qué tienta: Muchos rivales apresuran 6.Ah6 creyendo que cambiar el alfil de g7 siempre es bueno, olvidando proteger g4 y b2.
  - Regla de memoria: Si el blanco juega Ah6 sin haber jugado f3, cambia en h6 y castiga con ...Db6! y ...Cg4!.
- **Jugada 7 · Desvío rival** — *Desvío rival: 7.Ah6 antes de enrocar recibe 7...Axh6 y ...b4* (`buena`)
  - Secuencia: `Ah6 → Axh6 → Dxh6 → Da5`
  - Por qué tienta: Las Blancas intentan eliminar ya el alfil de g7 para desanimar tu futuro enroque corto.
  - Regla de memoria: Si tu rey sigue en e8, 7.Ah6 no asusta: cambia y acelera el contrajuego con ...Da5 y ...b4.

### Variante Fianchetto (`B07`)

- **Jugada 6 · Evitar celada propia** — *Evita 6...Cc6?: deja que 7.d5 te quite espacio central* (`imprecisa`)
  - Secuencia: `Cc6 → d5 → Ce5 → h3`
  - Por qué tienta: Desarrollar el caballo hacia el centro parece activo, pero al no tener peón en e5 ni c5, 7.d5 gana espacio central gratis.
  - Regla de memoria: Ante 6.Cge2 en la Fianchetto, ocupa el centro con 6...e5! antes de desarrollar el caballo de b8.
- **Jugada 7 · Desvío rival** — *Desvío simplificador: 7.dxe5 dxe5 8.Dxd8 Txd8 iguala al instante* (`buena`)
  - Secuencia: `dxe5 → dxe5 → Dxd8 → Txd8`
  - Por qué tienta: Muchos jugadores cambian damas buscando un final cómodo, pero tus piezas salen más rápido y tomas la columna d.
  - Regla de memoria: Si el blanco liquida con 7.dxe5 y cambia damas, retoma ...Txd8 y adueñate de la columna d.
- **Jugada 8 · Desvío rival** — *Si el blanco juega 8.h3 sin frenar el ala: expande con 8...b5!* (`buena`)
  - Secuencia: `h3 → b5 → a3 → Cbd7`
  - Por qué tienta: 8.h3 es una jugada profiláctica muy común contra ...Ag4, pero te deja libre el avance ...b5.
  - Regla de memoria: Si el blanco omite a4 en la Fianchetto y juega h3, toma espacio en el ala de dama con 8...b5!.

### Variante Byrne (`B07`)

- **Jugada 4 · Evitar celada propia** — *Cuidado con enrocar pronto tras 4...Ag7 5.Dd2 O-O?: entregas el alfil sin contrajuego* (`buena`)
  - Secuencia: `Ag7 → Dd2 → O-O → Ah6`
  - Por qué tienta: 4...Ag7 es jugable solo si luego juegas 5...c6, pero muchos aficionados completan 5...O-O? por rutina y sufren el ataque Ah6 + h4.
  - Regla de memoria: En la Byrne usa el orden 4...c6 y 5...b5! para enfriar el enroque largo antes de definir tu propio rey.
- **Jugada 6 · Castigar trampa rival** — *Castigo al enroque largo temerario 6.O-O-O?: 6...b4! gana el peón de e4* (`mala`)
  - Secuencia: `O-O-O → b4 → Cce2 → Cxe4`
  - Por qué tienta: El jugador de Byrne que enroca largo por costumbre ignora que el peón de e4 solo está defendido por el caballo de c3.
  - Regla de memoria: Si el blanco juega O-O-O sin reforzar e4 ante ...b5, golpea al instante con 6...b4! y 7...Cxe4!.
- **Jugada 7 · Desvío rival** — *Si el blanco juega 7.Ah6: cambia y golpea el centro con 8...e5!* (`buena`)
  - Secuencia: `Ah6 → Axh6 → Dxh6 → e5`
  - Por qué tienta: Aprovechar que el alfil sigue en f8 para forzar el cambio en h6 parece impedir tu enroque.
  - Regla de memoria: Si el blanco cambia en h6 antes de desarrollar Cf3, responde 7...Axh6 8.Dxh6 e5! tomando el centro.

### Ataque Austriaco (`B09`)

- **Jugada 5 · Castigar trampa rival** — *Trampa del Austriaco: 5.e5? prematuro regala la casilla d5* (`imprecisa`)
  - Secuencia: `e5 → dxe5 → fxe5 → Cd5`
  - Por qué tienta: Empujar 5.e5 de inmediato parece echar al caballo de f6 y apoderarse del tablero, pero sin piezas que lo respalden el centro blanco se desmorona.
  - Regla de memoria: Si el rival lanza 5.e5? antes de Cf3 en el Austriaco, captura 5...dxe5 y planta el caballo en 6...Cd5!.
- **Jugada 6 · Desvío rival** — *Desvío agudo rival: 6.Ab5+ buscando complicaciones con e5* (`buena`)
  - Secuencia: `Ab5+ → Ad7 → e5 → Cg4`
  - Por qué tienta: 6.Ab5+ es la otra gran línea teórica del Austriaco: molesta a tu desarrollo y busca abrir el centro con e5.
  - Regla de memoria: Ante 6.Ab5+ Ad7 7.e5, salta activo con 7...Cg4! atacando e5 en lugar de replegarte pasivo.
- **Jugada 7 · Castigar trampa rival** — *Castigo a la codicia 7.cxd6?: 7...Cxe4! aprovecha la clavada en c3* (`mala`)
  - Secuencia: `cxd6 → Cxe4 → Ad2 → Cxd6`
  - Por qué tienta: Comerse un segundo peón parece tentador, pero ignora que el caballo de c3 está clavado al rey en e1 y ya no defiende e4.
  - Regla de memoria: Con la dama en a5 clavando c3, si el blanco se come d6 responde al instante 7...Cxe4!.

### Sistema Chino (`B07`)

- **Jugada 5 · Evitar celada propia** — *No enroques 5...O-O? en la boca del lobo* (`imprecisa`)
  - Secuencia: `O-O → g5 → Cfd7 → h4`
  - Por qué tienta: Enrocar por rutina parece natural, pero le regalas al blanco un objetivo perfecto para lanzar g5 y h4-h5 con ganancia de tiempos.
  - Regla de memoria: Contra 5.g4 frena primero con 5...h6 y golpea el centro (...c5, ...e6) antes de pensar en enrocar corto.
- **Jugada 7 · Castigar trampa rival** — *Castigo a 7.dxc5?: 7...Da5! desmantela el centro blanco* (`mala`)
  - Secuencia: `dxc5 → Da5 → Ad2 → Dxc5`
  - Por qué tienta: Ganar el peón de c5 parece castigar tu avance, pero abre líneas directas contra el caballo de c3 y el rey blanco sin enrocar.
  - Regla de memoria: Si el blanco cambia 7.dxc5? en el Sistema Chino, clava al instante con 7...Da5!.
- **Jugada 8 · Desvío rival** — *Si el blanco insiste con 8.g5: abre las líneas centrales y castiga a Re1* (`imprecisa`)
  - Secuencia: `g5 → hxg5 → Axg5 → exd5`
  - Por qué tienta: Seguir adelante con el plan del flanco ignorando ...e6 parece valiente, pero deja todas las piezas negras listas para invadir el centro.
  - Regla de memoria: Si el blanco ignora ...e6 y empuja 8.g5, abre la columna h con ...hxg5 y el centro con ...exd5.

## Defensa Holandesa (Negras · ECO A80–A99)

### Muro de Piedra (`A90`)

- **Jugada 7 · Evitar celada propia** — *Error estratégico: permitir 8.Aa3 cambia tu mejor pieza defensora* (`imprecisa`)
  - Secuencia: `O-O → Aa3 → Axa3 → Cxa3`
  - Por qué tienta: Enrocar de inmediato parece natural, pero permite a las Blancas intercambiar tu alfil de casillas oscuras dejando e5 y d6 aún más débiles.
  - Regla de memoria: En el Muro de Piedra con b3, intercala 7...De7! antes de enrocar para impedir Aa3 y proteger tu alfil de d6.

### Sistema Leningrado (`A87`)

- **Jugada 8 · Evitar celada propia** — *Impaciencia táctica: 8...e5?? deja caer un peón por 9.dxe6 al paso* (`imprecisa`)
  - Secuencia: `e5 → dxe6 → Axe6 → Cd4`
  - Por qué tienta: Jugar ...e5 parece la idea automática de la Leningrado, pero el peón blanco en d5 captura al paso abriendo la posición sobre tu dama en e8.
  - Regla de memoria: En la Leningrado tras 8.d5, NO juegues 8...e5? directo por dxe6 y Cd4; maniobra primero ...Ca6-c5 y ...c6.

### Holandesa Clásica (`A96`)

- **Jugada 8 · Desvío rival** — *Plan crítico rival: 9.e4?! abre el juego mientras tu dama ya está en h5* (`buena`)
  - Secuencia: `e4 → fxe4 → Cxe4 → Cxe4`
  - Por qué tienta: Golpear el centro con e4 es la reacción clásica contra el ataque de flanco negro.
  - Regla de memoria: Con la dama instalada en h5, responde a 9.e4 con ...fxe4 y ...Cxe4 para abrir la columna f y la diagonal c8-h3.

### Contra Gambito Staunton (`A83`)

- **Jugada 6 · Evitar celada propia** — *Error de principiante: 6...Cg6? permite 7.Axf6 exf6 8.Cxe4 con ataque feroz* (`imprecisa`)
  - Secuencia: `Cg6 → Axf6 → exf6 → O-O-O`
  - Por qué tienta: Parece llevar el caballo a una casilla tranquila, pero abandona el ataque al alfil de g5.
  - Regla de memoria: Ante el Staunton con 6.Dd4, retira el caballo a f7 (no a g6): atacas al alfil de g5 y preparas ...f5.

### Línea Alfil g5 (`A80`)

- **Jugada 5 · Desvío rival** — *Despiste rival: 6.Cd2? bloquea a la dama y deja caer d4 tras 6...Axd4* (`mala`)
  - Secuencia: `Cd2 → Axd4 → c3 → Ag7`
  - Por qué tienta: El blanco retira el caballo hacia d2 para reciclarlo a f3, olvidando que bloquea la única defensa de su peón de d4.
  - Regla de memoria: Con tu alfil en g7 y peón en d5, comprueba siempre si el caballo blanco obstruye la defensa de d4.

### Esquema Posicional (`A84`)

- **Jugada 6 · Evitar celada propia** — *Error de pasividad: 6...Ae7? regala 7.e4! y pierde el sentido de ...Ab4* (`imprecisa`)
  - Secuencia: `Ae7 → e4 → fxe4 → Cxe4`
  - Por qué tienta: Retirar el alfil evita cambiar la pareja de alfiles, pero desperdicias dos tiempos y entregas el centro.
  - Regla de memoria: Si juegas ...Ab4 en la Holandesa, ante a3 cambia ...Axc3+! (no retrocedas ...Ae7 regalando e4).

## Defensa Alekhine (Negras · ECO B02–B05)

### Variante Moderna (`B05`)

- **Jugada 4 · Evitar celada propia** — *Trampa clásica de f7: tras 4...dxe5 5.Cxe5, nunca juegues 5...Cd7??* (`trampa`)
  - Secuencia: `dxe5 → Cxe5 → Cd7 → Cxf7 → Rxf7`
  - Por qué tienta: Cambiar en e5 (línea Kengis) es jugable si sigues con 5...c6, pero muchos jugadores de club ofrecen el cambio del molesto caballo con 5...Cd7?? y caen en el sacrificio mortal Cxf7!.
  - Regla de memoria: Si eliges 4...dxe5 5.Cxe5, responde SIEMPRE 5...c6 (nunca 5...Cd7??) para evitar el sacrificio 6.Cxf7!!.
- **Jugada 6 · Castigar trampa rival** — *Castigo al salto impaciente 6.Cg5?* (`imprecisa`)
  - Secuencia: `Cg5 → Axe2 → Dxe2 → dxe5`
  - Por qué tienta: Muchos jugadores de club saltan a g5 buscando atacar el alfil de g4 y presionar f7 antes de enrocar, pero descuidan el centro d4-e5.
  - Regla de memoria: Si el blanco salta pronto con Cg5, cambia en e2 y golpea 7...dxe5 para dejar su caballo fuera de juego.
- **Jugada 8 · Evitar celada propia** — *Error táctico típico: 8...Axd6? cae en el tenedor 9.c5!* (`mala`)
  - Secuencia: `Axd6 → c5 → Axf3 → Axf3`
  - Por qué tienta: Recapturar con el alfil parece ganar un tiempo de desarrollo y evitar doblar o aislar peones, pero olvida que el caballo de b6 y el alfil de d6 quedan alineados en la sexta fila.
  - Regla de memoria: Cuando el blanco cambia exd6 con tu caballo en b6 y su peón en c4, recaptura SIEMPRE con peón (8...cxd6) para no sufrir el tenedor 9.c5!.

### Variante del Cambio (`B03`)

- **Jugada 5 · Alternativa propia** — *Alternativa sólida: 5...exd6 busca actividad rápida en la columna e* (`buena`)
  - Secuencia: `exd6 → Cc3 → Ae7 → Cf3`
  - Por qué tienta: Si prefieres un desarrollo ultra-rápido con ...Ae7, ...O-O y ...Te8 en lugar de un fianchetto desequilibrado, 5...exd6 es totalmente jugable.
  - Regla de memoria: Usa 5...cxd6 cuando quieras desequilibrio y lucha a ganar con ...Ag7; usa 5...exd6 si buscas solidez pura.
- **Jugada 7 · Castigar trampa rival** — *Castigo al avance prematuro 7.c5?* (`mala`)
  - Secuencia: `c5 → dxc5 → dxc5 → Dxd1+ → Rxd1`
  - Por qué tienta: Expulsar al caballo de b6 y ganar espacio en el flanco de dama parece agresivo, pero el rey blanco sigue en e1 y la columna d se abre a favor del negro.
  - Regla de memoria: Si el blanco empuja c5 sin haber enrocado ni defendido d1, responde 7...dxc5! y 8...Dxd1+.
- **Jugada 8 · Desvío rival** — *Plan agresivo rival: 8.Dd2 busca Ah6 para quitar tu escudo de g7* (`buena`)
  - Secuencia: `Dd2 → O-O → Ah6 → Axh6 → Dxh6`
  - Por qué tienta: La batería Ae3-Dd2 apunta a cambiar tu precioso alfil de g7 con Ah6 y atacar las casillas oscuras f6/h6 de tu rey.
  - Regla de memoria: Si el blanco cambia tu alfil de g7 con Dd2-Ah6, golpea d4 de inmediato con ...Cc6 y ...e5 antes de que lance h4-h5.

### Ataque de los Dos Peones (`B02`)

- **Jugada 5 · Desvío rival** — *Desvío de club: 5.Ac4 atacando d5 con alfil* (`imprecisa`)
  - Secuencia: `Ac4 → e6 → Axd5 → exd5`
  - Por qué tienta: Desarrollar atacando el caballo de d5 parece ganar un tiempo, pero te permite blindar d5 con ...e6 y golpear luego con ...d6 igualando sin esfuerzo.
  - Regla de memoria: Contra 5.Ac4 no huyas ni captures: juega 5...e6 firme y deja que el peón de c5 caiga tras ...d6.
- **Jugada 5 · Evitar celada propia** — *Evita 5...Cxc3?: ayudas gratis al desarrollo blanco* (`imprecisa`)
  - Secuencia: `Cxc3 → dxc3 → e6 → Ae3`
  - Por qué tienta: Cambiar el caballo centralizado parece simplificar, pero en realidad abre las diagonales del blanco y fija su ventaja de espacio en c5.
  - Regla de memoria: Con el caballo en d5, sostén con 5...e6 y haz que sea el blanco quien gaste el tiempo en cambiar.
- **Jugada 8 · Evitar celada propia** — *Blunder fatal de club: 8...Axd6?? regala el alfil entero* (`mala`)
  - Secuencia: `Axd6 → exd6 → O-O → Cf3`
  - Por qué tienta: Ver la captura en d6 y querer recapturar con el alfil para evitar peones doblados es un reflejo automático... que ignora al peón blanco de e5.
  - Regla de memoria: Tras 7...d6 8.cxd6, revisa siempre el peón blanco de e5: recaptura 8...cxd6, ¡JAMÁS 8...Axd6??!

### Variante Escandinava (`B02`)

- **Jugada 2 · Desvío rival** — *Si el blanco empuja tarde 3.e5: responde 3...d4!* (`imprecisa`)
  - Secuencia: `e5 → d4 → exf6 → dxc3`
  - Por qué tienta: Empujar e5 atacando f6 parece recuperar la iniciativa, pero tu peón ya está en d5 y te permite un contragolpe inmediato sobre c3.
  - Regla de memoria: Contra 2.Cc3 d5 3.e5, no retrocedas pasivo: contraataca con 3...d4!.
- **Jugada 4 · Evitar celada propia** — *Trampa mortal de f7: nunca cambies 4...Cxc3?* (`mala`)
  - Secuencia: `Cxc3 → Df3 → e6 → dxc3`
  - Por qué tienta: Cambiar caballos parece doblar los peones blancos en la columna c, pero la dama blanca entra en f3 con doble amenaza de mate en f7 y captura en c3.
  - Regla de memoria: Ante 4.Ac4 retira siempre 4...Cb6; jamás cambies 4...Cxc3? porque 5.Df3! te ata a defender f7.
- **Jugada 6 · Castigar trampa rival** — *Desvío de club: 6.Df3? buscando ataque barato a f7* (`imprecisa`)
  - Secuencia: `Df3 → e6 → Cge2 → Ae7`
  - Por qué tienta: Muchos jugadores de club intentan repetir el patrón de mate pastor con Ab3 + Df3 apuntando a f7.
  - Regla de memoria: Si el blanco intenta Df3 contra f7, cierra con ...e6 y usa ...Cd4 o ...Ca5 para castigar la dama expuesta.

### Ataque de los Cuatro Peones (`B03`)

- **Jugada 6 · Castigar trampa rival** — *Error de club: 6.dxe5? cede el enroque y el control central* (`mala`)
  - Secuencia: `dxe5 → Dxd1+ → Rxd1 → Cc6`
  - Por qué tienta: Recapturar con el peón de d parece mantener intactos los peones del flanco de rey, pero abre la columna d directo contra la dama y el rey blanco.
  - Regla de memoria: Si el blanco recaptura 6.dxe5? en los Cuatro Peones, cambia damas 6...Dxd1+ y despliega ...Cc6 y ...Ag4+.
- **Jugada 7 · Castigar trampa rival** — *Castigo a 7.Cf3?: la clavada 7...Ag4! derrumba d4* (`imprecisa`)
  - Secuencia: `Cf3 → Ag4 → Ae3 → Axf3 → gxf3`
  - Por qué tienta: Desarrollar el caballo para defender d4 parece más natural que 7.Ae3, pero deja al caballo vulnerable a una clavada demoledora.
  - Regla de memoria: En los Cuatro Peones, si el blanco defiende d4 con Cf3 antes de Ae3, clava de inmediato con ...Ag4!.
- **Jugada 8 · Evitar celada propia** — *No te precipites con 8...Cb4?: el caballo queda sin retirada buena* (`imprecisa`)
  - Secuencia: `Cb4 → Tc1 → e6 → a3`
  - Por qué tienta: Amenazar el tenedor ...Cc2+ sobre rey y torre parece un golpe ganador instantáneo, pero se detiene con una sola jugada útil.
  - Regla de memoria: Juega 8...e6 sólido antes de lanzarte sobre c2; no regales tiempos con un 8...Cb4? prematuro.

### Variante Alburt (`B04`)

- **Jugada 7 · Castigar trampa rival** — *Castigo a 7.Cg5?: 7...d5! cierra en seco la diagonal de f7* (`imprecisa`)
  - Secuencia: `Cg5 → d5 → O-O → O-O`
  - Por qué tienta: Combinar Ab3 + Cg5 apuntando a f7 recuerda al Ataque Fegatello y tienta a atacar antes de que enroques.
  - Regla de memoria: Si el blanco ataca f7 con Ab3 + Cg5 en la Alburt, cierra el portón con 7...d5! y su caballo queda en fuera de juego.
- **Jugada 8 · Desvío rival** — *Desvío tranquilo rival: 8.exd6 cede la tensión del centro* (`buena`)
  - Secuencia: `exd6 → cxd6 → Te1 → Cc6`
  - Por qué tienta: Simplificar el peón de e5 parece quitar problemas tácticos, pero libera de golpe tu estructura y la diagonal de g7.
  - Regla de memoria: Si el blanco libera la tensión con exd6 en la Alburt, retoma ...cxd6 y activa ...Cc6 + ...Ag4 contra d4.
- **Jugada 8 · Evitar celada propia** — *No persigas al alfil con 8...a5? antes de desarrollar* (`imprecisa`)
  - Secuencia: `a5 → a4 → dxe5 → dxe5`
  - Por qué tienta: Amenazar ...a4 para encerrar el alfil de b3 suena ingenioso, pero el blanco frena ...a4 con una jugada útil y te deja el flanco de dama agujereado.
  - Regla de memoria: En la Alburt presiona el centro primero con 8...Cc6; reserva ...Ca5 para cazar al alfil sin debilitar el flanco con ...a5.

## Defensa Benoni Moderna (Negras · ECO A60–A79)

### Benoni Clásica (`A70`)

- **Jugada 9 · Castigar trampa rival** — *Ruptura prematura rival: 10.e5? sin apoyo regala el peón central* (`mala`)
  - Secuencia: `e5 → dxe5 → d6 → Cc6`
  - Por qué tienta: Empujar e5 es el plan soñado del blanco en la Benoni, pero hacerlo aquí sin Te1 ni Cd2 de respaldo simplemente cuelga el peón central en la columna e.
  - Regla de memoria: En la Benoni Clásica, si el blanco empuja 10.e5? antes de respaldarlo con Cd2/Te1, come 10...dxe5 y rodea la falsa cuña.
- **Jugada 9 · Evitar celada propia** — *Evitar 9...Cxe4?? sin haber desviado al caballo de c3* (`mala`)
  - Secuencia: `Cxe4 → Cxe4 → Te8 → Ad3`
  - Por qué tienta: El peón de e4 parece tentador cuando la diagonal de g7 apunta a c3, pero sin haber desviado al caballo de c3 (como en la Variante Moderna con ...b5), pierdes pieza.
  - Regla de memoria: En la Benoni, ...Cxe4 solo funciona cuando ...b5 desvía primero al caballo de c3; de lo contrario juega siempre 9...Te8.

### Variante del Fianchetto (`A62`)

- **Jugada 9 · Desvío rival** — *Si el blanco juega 10.e4 sin frenar ...b5: golpeas con 10...b5!* (`imprecisa`)
  - Secuencia: `e4 → b5 → Te1 → b4`
  - Por qué tienta: Ocupar el centro con e4 parece tentador, pero sin a4 previo ni apoyo suficiente sobre e4, la ruptura negra ...b5 desborda el flanco de dama.
  - Regla de memoria: En la Benoni del Fianchetto tras 9...Te8, si el blanco juega 10.e4 sin a4 previo, responde 10...b5! ganando el flanco de dama.
- **Jugada 9 · Alternativa propia** — *Alternativa de orden: 9...a6 permite 10.a4 frenando ...b5* (`buena`)
  - Secuencia: `a6 → a4 → Te8 → Cd2`
  - Por qué tienta: Preparar ...b5 de inmediato con 9...a6 es jugable, pero avisa demasiado pronto y las Blancas responden con la profilaxis 10.a4 antes de que tu torre controle e4.
  - Regla de memoria: En la Benoni del Fianchetto coloca primero 9...Te8 vigilando e4 y solo después prepara ...Cbd7, ...a6 y ...b5.

### Sistema Moderno (`A65`)

- **Jugada 9 · Castigar trampa rival** — *Trampa mortal: 10.Axb5? pierde el centro ante 10...Cxe4! y 11...Da5+!* (`mala`)
  - Secuencia: `Axb5 → Cxe4 → Cxe4 → Da5+`
  - Por qué tienta: Comer el peón de b5 con el alfil parece ganar material limpio y mantener el control de e4; en realidad desprotege e4 y deja al alfil de b5 expuesto a un doble de dama.
  - Regla de memoria: Tras 9.Ad3 b5!, si el rival muerde 10.Axb5?, castiga de memoria con 10...Cxe4! 11.Cxe4 Da5+! ganando el alfil y el centro.
- **Jugada 9 · Desvío rival** — *Captura con caballo 10.Cxb5: desvías al defensor de e4 y activas ...Te8!* (`buena`)
  - Secuencia: `Cxb5 → Te8 → O-O → Cxe4`
  - Por qué tienta: Comer con caballo evita el doble en b5, pero desvía al caballo de c3 que protegía e4 y abre la puerta al contragolpe ...Te8 y ...Cxe4.
  - Regla de memoria: Si tras 9...b5! las Blancas capturan 10.Cxb5, responde 10...Te8! y recupera en e4 con piezas súper activas.

### Ataque Taimanov (`A67`)

- **Jugada 8 · Evitar celada propia** — *Trampa mortal de la Taimanov: NUNCA tapes con 8...Ad7? (9.e5! destruye el centro)* (`mala`)
  - Secuencia: `Ad7 → e5 → dxe5 → fxe5`
  - Por qué tienta: Tapar el jaque con el alfil parece lógico porque desarrolla una pieza y ofrece el cambio de alfiles, pero deja el alfil clavado y tu caballo de f6 sin buenas casillas tras 9.e5!.
  - Regla de memoria: Contra el Ataque Taimanov (8.Ab5+) JAMÁS tapes con 8...Ad7?: juega siempre 8...Cfd7! reforzando e5 y despejando ...Dh4+.
- **Jugada 8 · Desvío rival** — *Si el blanco se precipita con 9.e5?: simplificas con 9...dxe5 y enrocas con ventaja* (`imprecisa`)
  - Secuencia: `e5 → dxe5 → fxe5 → O-O`
  - Por qué tienta: Las Blancas insisten en romper con 9.e5 de inmediato, pero ahora tu caballo en d7 y tu alfil de g7 controlan perfectamente la casilla e5.
  - Regla de memoria: Con tu caballo ya en d7, si el blanco se lanza con 9.e5? demasiado pronto, come 9...dxe5 y enroca 10...O-O: el peón de e5 caerá solo.

### Ataque de los Cuatro Peones (`A69`)

- **Jugada 9 · Castigar trampa rival** — *Trampa clásica: enrocar por reflejo (10.O-O??) cuelga el peón central de e4* (`trampa`)
  - Secuencia: `O-O → Cxe4 → Cxe4 → Txe4`
  - Por qué tienta: Después de 9.Ae2, enrocar en la jugada 10 es el reflejo más natural del mundo; el blanco olvida que 9...Te8 acaba de atacar e4 por segunda vez.
  - Regla de memoria: En los Cuatro Peones sin Ab5+, 9...Te8! clava la vista en e4: si el blanco enroca por reflejo 10.O-O??, cómete 10...Cxe4!.
- **Jugada 9 · Desvío rival** — *Si el blanco rompe 10.e5: responde 10...dxe5 11.fxe5 Cg4! atacando e5* (`buena`)
  - Secuencia: `e5 → dxe5 → fxe5 → Cg4`
  - Por qué tienta: Empujar 10.e5 parece la reacción natural para no perder el peón, pero con el rey blanco todavía en e1 el centro sobreextendido queda bajo fuego cruzado.
  - Regla de memoria: Si tras 9...Te8 el blanco empuja 10.e5, come 10...dxe5 y salta 11...Cg4! atacando tres veces el peón de e5.

### Gambito Benko (`A57`)

- **Jugada 4 · Desvío rival** — *Desvío rival: 5.Cc3 rechazando con caballo deja caer el ala de dama tras 5...axb5* (`imprecisa`)
  - Secuencia: `Cc3 → axb5 → Cxb5 → Da5+`
  - Por qué tienta: Muchos jugadores de Blancas temen abrir la columna a con bxa6 y desarrollan 5.Cc3, pero tras 5...axb5 6.Cxb5? cae un doble inmediato en a5.
  - Regla de memoria: En el Benko tras 4...a6, si el blanco juega 5.Cc3? en vez de bxa6, come 5...axb5 y castiga 6.Cxb5? con el doble 6...Da5+!.
- **Jugada 8 · Castigar trampa rival** — *Sobreextensión rival: 9.f4? con el rey en f1 deja el ala de rey en llamas* (`imprecisa`)
  - Secuencia: `f4 → Ag7 → Cf3 → O-O`
  - Por qué tienta: Lanzar f4 y e5 para arrollar el centro parece agresivo, pero con el rey blanco todavía en f1 y sin g3-Rg2, debilita la diagonal a7-g1 y cede la casilla g4.
  - Regla de memoria: En el Benko tras 8.Rxf1 g6, no te asustes por 9.f4?: completa tranquilo ...Ag7, ...O-O y ...Da5/...Tfb8 castigando al rey atrapado en f1.

## Defensa India de Dama (Negras · ECO E12–E19)

### Principal Moderna de Presión Lateral (`E15`)

- **Jugada 9 · Alternativa propia** — *Idea clave: si 10.Cxd7 Cxd7 y preparas ...Tc8 y ...c5* (`buena`)
  - Secuencia: `Cxd7 → Cxd7 → O-O → O-O`
  - Por qué tienta: Cambiar caballos simplifica la presión en el centro.
  - Regla de memoria: En la India de Dama con ...Aa6, usa la maniobra ...Ab4+-...Ae7 para descolocar Ad2 y combate Ce5 con ...Cfd7!.

### India de Dama Clásica (`E18`)

- **Jugada 7 · Desvío rival** — *Desvío rival: 8.Cxe4? deja un monstruo negro en la diagonal tras 8...Axe4* (`imprecisa`)
  - Secuencia: `Cxe4 → Axe4 → Ce1 → Axg2`
  - Por qué tienta: Eliminar el incómodo caballo de e4 parece simplificar hacia una posición tranquila.
  - Regla de memoria: Si el blanco cambia Cxe4 frente a tu alfil en b7, retoma ...Axe4 y apunta a g2 para igualar con creces.

### Contra el Sistema Petrosian (`E12`)

- **Jugada 5 · Evitar celada propia** — *Error de pasividad: 5...Ae7? permite 6.e4! regalando el centro completo* (`imprecisa`)
  - Secuencia: `Ae7 → e4 → O-O → e5`
  - Por qué tienta: Desarrollar ...Ae7 prepara enrocar rápido, pero entrega sin pelea el objetivo entero de 4.a3: jugar e4.
  - Regla de memoria: Contra 4.a3 (Sistema Petrosian), frena e4 SIEMPRE con 5...d5! (nunca ...Ae7 pasivo).

### Contra el Esquema Tranquilo sin Fianchetto (`E14`)

- **Jugada 5 · Desvío rival** — *Alternativa rival: 6.cxd5 exd5 despeja tu alfil de f8 hacia d6* (`buena`)
  - Secuencia: `cxd5 → exd5 → O-O → Ad6`
  - Por qué tienta: Las Blancas simplifican pronto buscando fijar el centro.
  - Regla de memoria: Si ante 4.e3 y 5...d5 el rival cambia cxd5, retoma ...exd5 y activa el alfil en d6.

### Contra Presión con Clavada de Dama (`E12`)

- **Jugada 5 · Desvío rival** — *Concesión rival: 6.Axf6? entrega la pareja de alfiles gratis* (`imprecisa`)
  - Secuencia: `Axf6 → Dxf6 → e4 → Ab4`
  - Por qué tienta: Las Blancas cambian rápido para acelerar su avance central e4.
  - Regla de memoria: Ante ...h6 en la India de Dama, si el rival cede 6.Axf6?, retoma ...Dxf6 y clava con ...Ab4!.

### Contra el Alfil de Dama Activo (`E12`)

- **Jugada 9 · Desvío rival** — *Ojo táctico: si 10.Axc7? pierde tiempos y deja iniciativa con 10...Tc8!* (`imprecisa`)
  - Secuencia: `Axc7 → Tc8 → Ag3 → Ab4+`
  - Por qué tienta: Comer el peón de c7 parece un regalo gratis que deja al blanco con ventaja material.
  - Regla de memoria: Tras ...Dxd5 con tu alfil en b7, si el rival se entretiene comiendo c7, activa ...Tc8! y ...Ab4+ contra el rey en e1.

## Defensa Moderna (Negras · ECO B06)

### Sistema del Tigre contra el Ataque 150 (`B06`)

- **Jugada 4 · Desvío rival** — *Impaciencia rival: 5.h4? sin Dd2 se frena en seco con 5...h5!* (`imprecisa`)
  - Secuencia: `h4 → h5 → Cf3 → b5`
  - Por qué tienta: Lanzar h4 pronto busca asustar tu fianchetto antes de completar desarrollo.
  - Regla de memoria: En el Sistema del Tigre, si el blanco empuja h4 prematuro, frénalo en seco con ...h5! y acelera ...b5.

### El Tigre contra el Ataque Austriaco (`B06`)

- **Jugada 8 · Desvío rival** — *Desvío rival: 9.dxc5? regala la casilla c5 y abre tu alfil de b7* (`imprecisa`)
  - Secuencia: `dxc5 → Cxc5 → Ae3 → Tc8`
  - Por qué tienta: Comer en c5 parece aliviar la presión sobre d4 y ganar un peón momentáneo.
  - Regla de memoria: Si ante 8...c5 el rival come dxc5, retoma ...Cxc5! atacando d3 y activando tu batería de flanco.

### Contra la Variante Averbakh (`B06`)

- **Jugada 7 · Alternativa propia** — *Ruptura alternativa: 7...h5 mina al instante el flanco de rey blanco* (`buena`)
  - Secuencia: `h5 → g5 → c6 → Dd2`
  - Por qué tienta: Cuando el rival adelanta g4 antes de enrocar, golpear con ...h5 abre líneas hacia su rey o gana g4.
  - Regla de memoria: Ante g4 temprano en la Averbakh puedes elegir tanto ...Cf6-h5 seguido de ...f5 como la ruptura directa ...h5.

### Contra el Esquema Clásico de Maniobras (`B06`)

- **Jugada 7 · Desvío rival** — *Empuje rival: ante 8.e5? responde con 8...d5! echando el alfil de c4* (`imprecisa`)
  - Secuencia: `e5 → d5 → Ad3 → c5`
  - Por qué tienta: Empujar e5 intenta ganar espacio antes de que completes ...Ab7 y ...O-O.
  - Regla de memoria: Contra un e5 prematuro en la Moderna clásica, golpea primero ...d5! y rompe luego con ...c5.

### Contra el Fianchetto Blanco (`B06`)

- **Jugada 5 · Desvío rival** — *Desvío rival: 6.e5?! se bloquea cómodo con 6...d5 dejando el centro firme* (`buena`)
  - Secuencia: `e5 → d5 → Cxd5 → Ab7`
  - Por qué tienta: Abrir la gran diagonal de g2 hacia a8 parece ganar la torre de golpe.
  - Regla de memoria: Si el blanco dispara e5 buscando la diagonal de g2 hacia a8, ciérrala firme con ...d5 o ...c6.

### Estructura Gurgenidze (`B06`)

- **Jugada 9 · Alternativa propia** — *Idea táctica clave: ante 10.Ab5/10.Ca4 evalúa ...Dxb2 o ...Dd6* (`buena`)
  - Secuencia: `Tb1 → Ce4 → Ae3 → Ag4`
  - Por qué tienta: Tb1 es la forma natural de defender b2.
  - Regla de memoria: En la Gurgenidze, cuando el blanco saque Ag5 dejando b2 suelto, castiga al instante con ...Db6! atacando b2 y d4.
