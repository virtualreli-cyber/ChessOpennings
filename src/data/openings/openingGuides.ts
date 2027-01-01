export interface OpeningGuide {
  repertoireId: string;
  /** 2–3 párrafos extensos explicando filosofía, carácter, decisiones clave y cómo jugarla */
  introduction: string[];
  /** «La regla de oro» — síntesis práctica clara para nuestro bando y qué vigilar del rival */
  goldenRule: string;
  /** Secuencia del tronco común en notación española */
  trunkMovesLabel: string;
  /** Explicación pedagógica extensa de qué construye el tronco común antes de las bifurcaciones */
  trunkSummary: string;
  /** 3–4 ideas clave que un jugador amateur debe recordar */
  keyIdeas: string[];
}

/**
 * Guías extensas de las 32 aperturas y sus troncos comunes, inspiradas directamente
 * en los documentos PDF de cada apertura del proyecto (notación española C, A, T, D, R).
 */
export const OPENING_GUIDES: Record<string, OpeningGuide> = {
  // =========================================================================
  // BLANCAS (17)
  // =========================================================================
  italian: {
    repertoireId: 'italian',
    introduction: [
      'La Apertura Italiana (1.e4 e5 2.Cf3 Cc6 3.Ac4) nace de una idea directa y eterna: desarrollar piezas rápido apuntando al punto más débil del campo negro al inicio de la partida, f7, defendido únicamente por el rey. A lo largo de los siglos ha evolucionado desde los gambitos tácticos del siglo XIX hasta la versión moderna más sólida y usada en la élite.',
      'El gran debate llega tras la respuesta negra: imitar con 3...Ac5 (donde las Blancas eligen entre el Giuoco Pianissimo tranquilo con d3 y c3 o la vía clásica rompiendo con d4), contraatacar con 3...Cf6 (Dos Caballos, con líneas agudas como Cg5 y d3 posicional), o solidificar con 3...Ae7 (Defensa Húngara). Además existe el Gambito Evans con b4 para quien busque iniciativa a cambio de un peón.',
      'Su mayor virtud para el jugador amateur es que enseña principios universales de ajedrez: control central, seguridad del rey, maniobras típicas de caballo (Cd2–f1–g3) y cómo preparar una ruptura central solo cuando todas las piezas están coordinadas.',
    ],
    goldenRule:
      'Con blancas: monta la foto del sistema (peones en c3, d3 y e4, rey en g1, torre en e1, alfil en b3 o c4, caballos en f3 y g3) y rompe con d4 solo cuando tus piezas estén detrás y el alfil no quede colgando. Con negras: contraataca en el centro con ...d5 cuando te aprieten y nunca captures en d5 con el caballo tras Cg5 sin conocer la teoría.',
    trunkMovesLabel: '1.e4 e5 2.Cf3 Cc6 3.Ac4',
    trunkSummary:
      'Con 1.e4 y 2.Cf3 las Blancas reclaman el centro y atacan e5; 2...Cc6 lo defiende y 3.Ac4 coloca el alfil en su mejor diagonal apuntando a f7. Aquí termina el tronco común y se abre la gran elección negra entre 3...Ac5, 3...Cf6 y 3...Ae7.',
    keyIdeas: [
      'Vigila siempre el punto f7, pero no te precipites con ataques sin apoyo: prioriza desarrollo y enroque.',
      'La jugada c3 prepara tanto el empuje central d4 como el refugio b3/c2 para tu alfil ante ...Ca5 o ...b5.',
      'En las líneas lentas (Pianissimo), la maniobra Cbd2–f1–g3 y Te1 acumula presión paciente hacia el flanco de rey.',
      'Contra 3...Cf6 4.Cg5, el golpe negro es 4...d5; respeta la teoría antes de lanzarte a por f7.',
    ],
  },

  spanish: {
    repertoireId: 'spanish',
    introduction: [
      'La Apertura Española o Ruy López (1.e4 e5 2.Cf3 Cc6 3.Ab5) es la apertura clásica por excelencia: en lugar de lanzarse a por f7, las Blancas presionan de inmediato al defensor del peón de e5 (el caballo de c6) buscando ventaja estratégica duradera mediante coordinación pieza a pieza.',
      'Las Negras disponen de dos grandes mundos: la defensa principal con 3...a6 4.Aa4 Cf6 5.O-O Be7 (que deriva en las ricas variantes cerradas Chigorin, Breyer y Zaitsev, o en el temible Gambito Marshall) y el contraataque inmediato con 3...Cf6 (la sólida Defensa Berlinesa). También existen armas directas como la Española Abierta (5...Cxe4) o el agudo Gambito Schliemann (3...f5).',
      'Con blancas puedes optar entre la paciencia posicional de las líneas principales (Te1, c3, h3, d4 y la clásica maniobra Cd2–f1–g3) o la claridad estructural inmediata de la Variante del Cambio (4.Axc6).',
    ],
    goldenRule:
      'Con blancas: monta la foto del sistema (rey en g1, torre en e1, alfil en b3 o c2, peones en c3 y e4, caballos en f3 y g3 vía d2–f1) y rompe el centro con d4 solo cuando tus piezas estén detrás y el alfil tenga retirada. Con negras: contraataca el centro con ...c5 o ...d5 antes de quedarte sin aire y no defiendas pasivamente.',
    trunkMovesLabel: '1.e4 e5 2.Cf3 Cc6 3.Ab5',
    trunkSummary:
      'El tronco común sitúa el alfil en b5 amenazando indirectamente e5 a través del caballo de c6. El peón de e5 no se gana de golpe (tras ...a6 y Axc6 dxc6, ...Dd4 recupera el peón): la presión de Ab5 es una inversión a medio y largo plazo que obliga a las Negras a reorganizar sus piezas.',
    keyIdeas: [
      'No temas perder el alfil de b5: tras ...a6 y ...b5, su retirada a b3 y c2 lo convierte en un cañón apuntando hacia el rey negro.',
      'La jugada h3 evita ...Ag4 clavando tu caballo de f3 antes de romper en el centro con d4.',
      'En la Variante del Cambio, la mayoría blanca 4 contra 3 en el flanco de rey busca ganar el final tras cambiar piezas.',
      'Si tu rival entra en la Berlinesa (3...Cf6), conoce bien tanto el final clásico (4.O-O Cxe4 5.d4) como el tranquilo Anti-Berlín (4.d3).',
    ],
  },

  london: {
    repertoireId: 'london',
    introduction: [
      'El Sistema Londres (1.d4 Cf6 2.Af4) es el repertorio práctico más cómodo para el jugador de club: en vez de memorizar árboles gigantescos, construyes una estructura armónica (d4, Af4, e3, Cf3, c3, Cd2 y Ad3) sacando el alfil de c1 antes de cerrar con e3.',
      'Su gran secreto es que ante ...Ad6 retiras el alfil sin miedo a g3: si las Negras capturan ...Axg3, hxg3 abre la columna h a favor de tu torre. Aun así, no conviene jugarlo en piloto automático: las Negras suelen desafiar el sistema con ...c5 y ...Db6 atacando b2, con el espejo ...Af5, con fianchetto ...g6 (India de Rey) o con el golpe Benoni.',
      'La valoración honesta es clara: el Londres no regala ventaja decisiva, pero te asegura una posición sana, planes transparentes (puesto en e5 y ruptura e4 cuando todo esté listo) y cero sobresaltos si reaccionas con precisión a los antídotos negros.',
    ],
    goldenRule:
      'Con blancas: saca el alfil a f4 antes de e3, completa la pirámide c3–d4–e3 y rompe solo con todas las piezas detrás (Ag3 ante ...Ad6, Db3 ante ...Db6, c4 y Db3 contra el espejo ...Af5, Ce5 o e4 al completar el esquema). Con negras: golpea d4 con ...c5, ataca b2 con ...Db6 y ofrece el cambio ...Ad6.',
    trunkMovesLabel: '1.d4 Cf6 2.Af4',
    trunkSummary:
      'Las Blancas ocupan el centro con d4 y sacan inmediatamente su alfil de casillas oscuras fuera de la futura cadena de peones e3–d4–c3. A partir de aquí las respuestas negras (...d5, ...c5, ...g6 o ...Af5) deciden si la partida será de maniobras clásicas, de presión contra b2 o de ataque agudo.',
    keyIdeas: [
      'Nunca juegues en piloto automático: vigila b2 cuando la dama negra salga a b6 tras ...c5.',
      'Ante ...Ad6 retira siempre Ag3; recapturar hxg3 suele activar peligrosamente tu torre en la columna h.',
      'La casilla e5 es el puesto soñado para tu caballo de f3, apoyado por f4 o por la batería Ad3–Dc2.',
      'Contra el fianchetto negro (...g6), cambia el chip: monta un plan flexible con Cc3, e4 o h4–h5.',
    ],
  },

  'queens-gambit': {
    repertoireId: 'queens-gambit',
    introduction: [
      'El Gambito de Dama (1.d4 d5 2.c4) es uno de los pilares históricos del ajedrez posicional. A diferencia de 1.e4, donde las líneas se abren rápido con choques tácticos, 1.d4 construye con calma ofreciendo un peón lateral para desviar al peón negro de d5 y conquistar el centro.',
      'Las Blancas disfrutan de planes clarísimos sea cual sea la respuesta: en el Aceptado (2...dxc4) se desarrolla sin prisas antes de recuperar c4; en el Ortodoxo y el Cambio (cxd5 exd5) se fija la célebre estructura de Carlsbad para lanzar el ataque de minorías; y en la Tarrasch o Eslava se pelea por las casillas centrales y el peón aislado.',
      'Es la apertura ideal para aprender a ganar partidas por comprensión de planes: no exige memorizar jugadas únicas, sino saber leer la estructura de peones y ejecutar su plan natural en el medio juego y el final.',
    ],
    goldenRule:
      'Con blancas: desarrolla antes de recuperar y rompe solo con todas las piezas detrás (saca el alfil de c1 antes de jugar e3, coloca la torre detrás del peón que va a avanzar y elige plan según la estructura: ataque de minorías en Carlsbad, presión sobre d5 ante peón aislado, d5 o e4 en el Aceptado). Con negras: devuelve el peón desarrollando y rompe con ...c5 o ...e5.',
    trunkMovesLabel: '1.d4 d5 2.c4',
    trunkSummary:
      'Tras 1.d4 d5, el empuje 2.c4 desafía directamente la base central negra. No es un verdadero sacrificio (si 2...dxc4, las Blancas recuperan el peón cómodamente), sino una pregunta estructural que obliga a las Negras a elegir entre aceptar, defender con ...e6 (Ortodoxo) o sostener con ...c6 (Eslava).',
    keyIdeas: [
      'En la estructura Carlsbad (Variante del Cambio), b4–b5 crea una debilidad duradera en c6 o d5.',
      'Contra el Gambito de Dama Aceptado, prioriza Cf3 (para evitar ...e5) y el desarrollo rápido antes de Axc4.',
      'No te precipites en tomar ...cxd5 o ...dxc5 sin contar cómo mejora la actividad de tus piezas.',
      'Recuerda el tema de la columna c semiabierta: suele ser la autopista natural para tus torres.',
    ],
  },

  scotch: {
    repertoireId: 'scotch',
    introduction: [
      'La Apertura Escocesa (1.e4 e5 2.Cf3 Cc6 3.d4 exd4 4.Cxd4) es la hermana impaciente y directa de la Italiana y la Española: en lugar de preparar d4 durante varias jugadas, las Blancas golpean el centro en la tercera jugada obligando a definir la estructura desde el principio.',
      'Su enorme ventaja práctica es la claridad: reduce muchísimo el volumen de teoría pasiva y abre el tablero para piezas activas. La gran decisión negra llega en la jugada cuatro: 4...Cf6 (Mieses o Variante Principal), 4...Ac5 (Clásica), 4...Dh4 (Steinitz) o 4...Ab4+ (Malaniuk). Además, las Blancas pueden ofrecer el Gambito Escocés con 4.Ac4.',
      'En el medio juego, muchas variantes recompensan a las Blancas con una ventaja estructural concreta (como peones negros doblados en la columna c) o con una ventaja espacial gracias a la cuña en e5.',
    ],
    goldenRule:
      'Con blancas: abre el centro, centraliza las piezas y cobra la renta estructural (peones negros doblados en la columna c) apretando sin forzar, con la cuña e5 o la presión sobre d5. Con negras: contraataca el centro con ...d5 o ...d6 y ataca los apoyos de la cuña; defender a secas con peones doblados es perder despacio.',
    trunkMovesLabel: '1.e4 e5 2.Cf3 Cc6 3.d4 exd4 4.Cxd4',
    trunkSummary:
      'Al romper inmediatamente con 3.d4, las Blancas liquidan el peón central negro de e5 a cambio del suyo de d4. El caballo centralizado en d4 es poderoso, pero también ofrece objetivos tácticos que dan lugar a los distintos sistemas de respuesta negra.',
    keyIdeas: [
      'Contra 4...Cf6 5.Cxc6 bxc6 6.e5, vigila siempre el contragolpe ...De7 y quién defiende los peones centrales.',
      'Si las Negras juegan 4...Ac5, coordina Ae3, c3 y Cc2/Cxc6 defendiendo con precisión la casilla d4.',
      'El centro abierto castiga cada descuido: prioriza el enroque rápido antes de salir a cazar peones.',
      'En el Gambito Escocés (4.Ac4), la velocidad de desarrollo y la presión sobre f7 compensan el peón entregado.',
    ],
  },

  english: {
    repertoireId: 'english',
    introduction: [
      'La Apertura Inglesa (1.c4) plantea una pregunta indirecta desde el flanco: el peón de c4 no ocupa el centro como e4 o d4, sino que controla d5 a distancia. Es la filosofía de la Defensa Siciliana pero con los colores cambiados y un valioso tiempo extra para las Blancas.',
      'Es una apertura extraordinariamente flexible que suele combinarse con el fianchetto del alfil de rey (g3 y Ag2). Según la respuesta negra, lleva a la Siciliana Invertida (1...e5), a la Simétrica (1...c5), al sólido Sistema Botvinnik (c4–d3–e4–g3–Ag2) o a transposiciones cómodas hacia la Catalana y el Gambito de Dama.',
      'No busca un mate rápido en 15 jugadas, sino una ventaja posicional duradera: el alfil de g2 se vuelve determinante en cuanto se abre la diagonal larga y las Blancas imponen rupturas bien preparadas (b4, d4, e4 o f4) en el medio juego.',
    ],
    goldenRule:
      'Con blancas: desarrolla y fianchetta antes de romper, y ejecuta b4, e4 o f4 solo con todas las piezas detrás (Tb1 y a3 antes de b4; d3 y Cge2 antes de f4). Con negras: rompe el centro blanco con ...d5, ...f5 o ...c5 en cuanto puedas y cambia el alfil de g2 si te dejan para no quedar apretado.',
    trunkMovesLabel: '1.c4',
    trunkSummary:
      'Con 1.c4 las Blancas vigilan d5 sin comprometer todavía el peón de d ni el de e. Esa elasticidad permite adaptarse al esquema que elija el rival, ya sea 1...e5, 1...c5, 1...Cf6 o 1...e6, dirigiendo la partida hacia el terreno que mejor domines.',
    keyIdeas: [
      'En el esquema con g3 y Ag2, la gran diagonal h1–a8 es el alma de tu posición: nunca la bloquees sin motivo.',
      'Evita lanzar f4 o b4 de forma prematura sin apoyo de torre o peón previo.',
      'En la Siciliana Invertida (1.c4 e5), el control de la casilla d5 con Cc3, g3, Ag2 y Cf3 suele marcar la diferencia.',
      'El Sistema Botvinnik (c4, d3, e4, g3, Ag2, Cge2) ofrece un plan universal de ataque con f4 muy cómodo a nivel de club.',
    ],
  },

  catalan: {
    repertoireId: 'catalan',
    introduction: [
      'La Apertura Catalana (1.d4 Cf6 2.c4 e6 3.g3 d5 4.Ag2) combina la solidez estructural del Gambito de Dama con la presión hipermoderna del fianchetto en g2. Es una de las armas favoritas de campeones del mundo por la molestia constante que genera su alfil de casillas claras sobre el flanco de dama negro.',
      'El gran duelo surge cuando las Negras deciden si aceptan el peón de c4 (Catalana Abierta) o mantienen la fortaleza d5–e6–c6 (Catalana Cerrada). En ambos casos, las Blancas priorizan el desarrollo armónico y el enroque rápido sobre recuperar el peón de forma apresurada.',
      'El motor de la Catalana rara vez promete mates instantáneos: su fuerza aparece cuando las piezas negras quedan apretadas defendiendo b7, c6 y d5 mientras el alfil de g2 dispara por toda la gran diagonal.',
    ],
    goldenRule:
      'Con blancas: desarrolla antes de recuperar y rompe solo con todas las piezas detrás (en la Abierta, Dc2 antes de Dxc4 y a4 contra cualquier ...b5; en la Cerrada, Dc2 y Cbd2 antes de e4; y Ce5 destapando el alfil en cuanto el flanco de dama negro se debilite). Con negras: devuelve el peón desarrollando y rompe con ...c5 o ...e5.',
    trunkMovesLabel: '1.d4 Cf6 2.c4 e6 3.g3 d5 4.Ag2',
    trunkSummary:
      'Las Blancas mezclan el dúo central d4–c4 con el fianchetto g3–Ag2. Desde g2, el alfil ejerce presión invisible sobre d5, c6 y b7 incluso antes de que se abra el centro, condicionando desde el inicio toda la defensa negra.',
    keyIdeas: [
      'En la Catalana Abierta no corras a recuperar c4: el enroque y el desarrollo te garantizan compensación sobrada.',
      'El salto Ce5 es una firma temática de la apertura: destapa de golpe el alfil de g2 sobre la gran diagonal.',
      'Contra cadenas ...b5 en el flanco de dama, el golpe a4 suele desmontar la defensa del peón de c4.',
      'En la Catalana Cerrada, prepara e4 pacientemente con Dc2, Cbd2 y Td1.',
    ],
  },

  vienna: {
    repertoireId: 'vienna',
    introduction: [
      'La Apertura Vienesa (1.e4 e5 2.Cc3) es una alternativa elegante y venenosa contra 1...e5: en vez de atacar de inmediato e5 con Cf3, las Blancas desarrollan el caballo de dama protegiendo e4 y dejando libre la columna f para lanzar el temible Gambito Vienés con f4.',
      'El precio de retrasar Cf3 es que el centro c3–d4 típico de la Italiana no se monta igual, y si f4 avanza sin cuidado el peón de e4 puede convertirse en objetivo. En la jugada tres, contra 2...Cf6, las Blancas eligen entre el agresivo 3.f4, el táctico 3.Ac4 (donde espera el salvaje Frankenstein-Drácula) o la sólida 3.g3 (Variante Mieses).',
      'Es una apertura excelente para jugadores prácticos que disfrutan de estructuras dinámicas y rivales que responden en piloto automático aceptando un gambito que resulta letal si no se conoce.',
    ],
    goldenRule:
      'Con blancas: antes de empujar f4, asegúrate de que e4 esté protegido (por Cc3 o d3) y vigila siempre f2 y f7; si las Negras aceptan el gambito contra ...Cf6, cobra con e5 y desarrollo. Con negras: contra ...Cf6 3.f4 no aceptes el peón; contraataca en el centro con 3...d5.',
    trunkMovesLabel: '1.e4 e5 2.Cc3',
    trunkSummary:
      'Con 2.Cc3 las Blancas refuerzan e4, impiden ...d5 libremente y anuncian su plan silencioso: el avance f4 para abrir líneas hacia el enroque negro. El rival debe decidir si disputa e4 con 2...Cf6 o juega simétricamente con 2...Cc6.',
    keyIdeas: [
      'En el Gambito Vienés aceptado tras 2...Cf6 3.f4 exf4??, 4.e5 gana un tiempo demoledor sobre el caballo.',
      'Contra 2...Cf6 3.f4 d5! debes saber manejar con calma la tensión central tras fxe5 y d4.',
      'La Variante Mieses (3.g3) es un arma posicional muy sólida que evita riesgos y presiona d5 con Ag2.',
      'Vigila la casilla f2 y la diagonal a7–g1 cuando tu caballo ya haya salido de b1 y la dama aún esté en d1.',
    ],
  },

  'kings-gambit': {
    repertoireId: 'kings-gambit',
    introduction: [
      'El Gambito de Rey (1.e4 e5 2.f4) es el gran símbolo del ajedrez romántico: ofrece un peón en la segunda jugada para desviar al peón negro de e5, levantar un centro poderoso con d4 y abrir la columna f contra el punto f7.',
      'La valoración honesta es necesaria desde el principio: a altísimo nivel las defensas modernas (Fischer con 3...d6, Moderna con 3...d5 y el contragambito Falkbeer 2...d5) logran devolver el peón con igualdad o ligera comodidad explotando la debilidad de la diagonal e1–h4.',
      'Sin embargo, en partidas de club y rápidas sigue siendo un arma tremendamente peligrosa: exige al rival precisión inmediata y enseña como pocas aperturas el valor del tiempo, las diagonales abiertas y el ataque coordinado.',
    ],
    goldenRule:
      'Con blancas: controla h4 antes de atacar (por eso 3.Cf3 es la principal) y sabe siempre quién defiende f2 y f7. Cada jugada debe abrir líneas o ganar un tiempo: si el ataque se para, el peón de menos decide. Con negras: golpea el centro con ...d5, desarrolla sin pánico y devuelve el peón para simplificar.',
    trunkMovesLabel: '1.e4 e5 2.f4',
    trunkSummary:
      'El empuje 2.f4 plantea un dilema inmediato sobre e5: si las Negras aceptan (2...exf4), las Blancas juegan Cf3 para frenar ...Dh4+ y preparar d4 o Ac4; si lo rechazan con 2...d5 o 2...Ac5, la lucha se vuelve inmediatamente abierta y táctica.',
    keyIdeas: [
      'Nunca descuides la casilla h4: si dejas entrar ...Dh4+ con tu rey descubierto, la partida puede torcerse en segundos.',
      'En el Gambito de Rey cada tiempo cuenta más que el material: prioriza desarrollo y columnas abiertas.',
      'Contra 2...d5 (Falkbeer), recuerda que e4 y d5 chocan directamente y conviene asegurar el centro antes de capturar todo.',
      'Con el caballo de f3, el alfil de c4 y la torre en f1 apuntando a f7, incluso un solo error negro puede ser fatal.',
    ],
  },

  'four-knights': {
    repertoireId: 'four-knights',
    introduction: [
      'La Apertura de los Cuatro Caballos (1.e4 e5 2.Cf3 Cc6 3.Cc3 Cf6) es la vía más clásica, armónica y simétrica de iniciar una partida abierta: ambos bandos desarrollan sus caballos hacia las casillas naturales del centro antes de definir alfiles y rupturas.',
      'Aunque tiene fama injusta de tranquila, ofrece terrenos muy distintos según la cuarta jugada blanca: la ambiciosa Escocesa de los Cuatro Caballos (4.d4), la posicional Española (4.Ab5, con opciones contra 4...Ab4 o la Variante Rubinstein 4...Cd4), o el explosivo Gambito Belgrado (4.d4 exd4 5.Cd5).',
      'Es una escuela magnífica para el jugador de club porque enseña el valor del desarrollo rápido, el peligro de imitar demasiado tiempo (la simetría prolongada suele favorecer al blanco) y cómo aprovechar pequeñas imprecisiones en el orden de jugadas.',
    ],
    goldenRule:
      'Con blancas: rompe la simetría con energía usando d4 o Ab5 y castiga la imitación automática cuando surja un golpe táctico sobre e5 o d5. Con negras: mantén el equilibrio activo con ...Ab4 o el sólido ...Cd4 (Rubinstein) y no copies pasivamente hasta quedarte sin tiempos.',
    trunkMovesLabel: '1.e4 e5 2.Cf3 Cc6 3.Cc3 Cf6',
    trunkSummary:
      'Las cuatro piezas menores más naturales salen al tablero controlando el centro. El tronco común deja el tablero perfectamente equilibrado y traslada la decisión clave a la cuarta jugada blanca: abrir el juego con 4.d4 o presionar indirectamente e5 con 4.Ab5.',
    keyIdeas: [
      'La simetría tiene un límite: busca siempre el momento exacto para romper el espejo antes de ceder la iniciativa.',
      'Con 4.d4 exd4 5.Cxd4 entras en posiciones abiertas donde la actividad y el enroque rápido mandan.',
      'Contra 4.Ab5 Ab4, la clásica 5.O-O O-O 6.d3 d6 7.Bg5 exige saber manejar la clavada sobre los caballos.',
      'El Gambito Belgrado (4.d4 exd4 5.Cd5) es un arma práctica excelente si tu rival no conoce la defensa exacta.',
    ],
  },

  reti: {
    repertoireId: 'reti',
    introduction: [
      'La Apertura Reti (1.Cf3 d5 2.c4) es el emblema del hipermodernismo: en vez de ocupar el centro con peones en la jugada 1, el caballo de f3 vigila e5 y d4 desde el primer momento y el peón de c4 ataca el peón negro de d5 desde el costado.',
      'Su gran fortaleza es la flexibilidad extrema: las Blancas evitan muchas defensas teóricas cerradas (como la Nimzoindia o la Grünfeld clásica) y despliegan uno o ambos alfiles en fianchetto (g3–Ag2 y b3–Ab2) esperando a que el centro se abra para que las diagonales largas decidan.',
      'Contra 2...e6 o 2...c6 bien jugados la partida es muy equilibrada, pero ofrece planes fáciles, un rey seguro y presión posicional sostenida sobre las casillas centrales y el flanco de dama.',
    ],
    goldenRule:
      'Con blancas: desarrolla y fianchetta antes de romper, y empuja d4, e4 o b4 solo con todas las piezas detrás (e3 antes de recoger c4, doble fianchetto antes de abrir el centro). Con negras: define el centro con ...e6 o ...c6, devuelve el peón si capturas en c4 y rompe antes de quedar encerrado.',
    trunkMovesLabel: '1.Cf3 d5 2.c4',
    trunkSummary:
      'Sin poner todavía ningún peón en d4 o e4, las Blancas golpean d5 desde el flanco con 2.c4. Si las Negras avanzan 2...d4, el centro se convierte en objetivo de ...b4 o ...e3; si sostienen con 2...c6 o 2...e6, las Blancas construyen un fianchetto flexible con máxima armonía.',
    keyIdeas: [
      'El doble fianchetto (Ag2 y Ab2) solo brilla cuando logras abrir las diagonales centrales en el momento oportuno.',
      'Si las Negras aceptan 2...dxc4, no entres en pánico: e3 o Ca3 recuperan el peón con excelente desarrollo.',
      'Contra 2...d4, golpea la base y el espacio negro con e3, b4 y el alfil de g2 apuntando a b7.',
      'La Reti permite transponer cómodamente a la Catalana, la Inglesa o el Ataque de Rey Indio según prefieras.',
    ],
  },

  trompowsky: {
    repertoireId: 'trompowsky',
    introduction: [
      'El Ataque Trompowsky (1.d4 Cf6 2.Ag5) evita de un plumazo la enorme teoría de la Nimzoindia, la Grünfeld y la India de Rey: antes de jugar c4 o Cf3, las Blancas sacan el alfil de c1 amenazando doblar los peones negros con Axf6.',
      'El compromiso estratégico es claro: el alfil sale pronto (dejando el peón de b2 indefenso y pudiendo ser atacado con ...h6 o ...Ce4) y a menudo las Negras obtienen la pareja de alfiles. A cambio, las Blancas sacan al rival de su preparación en la jugada dos y juegan estructuras claras de peones doblados o centros grandes.',
      'Es un arma muy eficaz en club y torneo: las líneas con 2...Ce4, 2...e6 y 2...d5 están equilibradas con juego correcto, pero premian al bando que entienda mejor la compensación entre estructura y pareja de alfiles.',
    ],
    goldenRule:
      'Con blancas: contra 2...Ce4 responde Af4 y f3 (nunca Ah4, que ...g5 castiga) y construye centro con d5–e4 si juegan ...c5, devolviendo el alfil a c1 si atacan b2; contra ...d5 o ...c5 cambia en f6 y presiona los peones doblados. Con negras: golpea el centro con ...c5 o ...d5 y aprovecha tu pareja de alfiles abriendo el juego.',
    trunkMovesLabel: '1.d4 Cf6 2.Ag5',
    trunkSummary:
      'En lugar del clásico 2.c4 o 2.Cf3, 2.Ag5 pregunta de inmediato a las Negras cómo desean resolver la amenaza posicional 3.Axf6. El caballo se mueve (2...Ce4), se bloquea la columna (2...e6) o se disputa el centro (2...d5, 2...c5).',
    keyIdeas: [
      'No tengas miedo de cambiar en f6 cuando toque: la estructura de peones doblados negros es un objetivo real.',
      'Contra 2...Ce4, mantén la calma con Af4 o el agresivo Raptor (3.h4), vigilando siempre el peón de b2.',
      'Contra 2...e6, aprovecha la clavada para instalar un buen centro con 3.e4.',
      'Si retiras el alfil sin criterio y permites ...h6 y ...g5 con tiempos, perderás el control del flanco de rey.',
    ],
  },

  'bishop-opening': {
    repertoireId: 'bishop-opening',
    introduction: [
      'La Apertura del Alfil (1.e4 e5 2.Ac4) es una de las maneras más inteligentes de alcanzar estructuras tipo Italiana evitando la Defensa Petrov (2...Cf6) y los esquemas secundarios tras 2.Cf3. Al sacar primero el alfil de rey en lugar del caballo, las Blancas mantienen intacta la opción de jugar f4 o d3–Cf3.',
      'Apunta desde la segunda jugada al clásico punto débil f7 y permite elegir entre transiciones tranquilas (hacia la Italiana o la Vienesa) y golpes tácticos sorprendentes como el Gambito Urusov (2...Cf6 3.d4 exd4 4.Cf3).',
      'Es especialmente práctica para jugadores que quieren claridad de ideas: las piezas salen hacia casillas activas, el enroque llega pronto y el rival debe vigilar posibles sorpresas en el centro y la diagonal a2–g8.',
    ],
    goldenRule:
      'Con blancas: desarrolla rápido apuntando a f7 y conserva la flexibilidad entre f4, c3–d4 y Cf3 según la respuesta negra; si las Negras buscan simetría con 2...Ac5, presiona con c3 o d3 y Cf3. Con negras: desarrolla con 2...Cf6 (Berlín) golpeando e4 y prepara ...d5 para desafiar la diagonal del alfil blanco.',
    trunkMovesLabel: '1.e4 e5 2.Ac4',
    trunkSummary:
      'Con 2.Ac4 las Blancas conquistan la diagonal a2–g8 antes de comprometer el caballo de g1. Obliga a las Negras a responder con 2...Cf6, 2...Ac5 o 2...Cc6, definiendo si la partida entrará en terrenos tipo Urusov, Italiana o Vienesa.',
    keyIdeas: [
      'La principal ventaja práctica es evitar la Petrov manteniendo todas tus ideas de la Apertura Italiana.',
      'Conocer el Gambito Urusov (tras 2...Cf6 3.d4) te da un arma táctica muy peligrosa ante rivales desprevenidos.',
      'Si tu rival juega 2...Ac5 y luego ...Cf6, puedes volver suavemente a planes posicionales con d3, c3 y Cf3.',
      'Al igual que en la Vienesa, vigila el orden exacto de f4 para no debilitar tu propia diagonal e1–h4.',
    ],
  },

  bird: {
    repertoireId: 'bird',
    introduction: [
      'La Apertura Bird (1.f4) es literalmente una Defensa Holandesa con los colores cambiados y un tiempo extra. Desde la primera jugada controla la casilla central e5 y orienta la partida hacia luchas asimétricas donde el puesto avanzado de e5 y el ataque en el flanco de rey son protagonistas.',
      'Valoración honesta: 1.f4 no conserva la ventaja teórica de 1.e4, pues debilita ligeramente la diagonal e1–h4. Sin embargo, a nivel de club es un arma muy incómoda porque casi nadie la prepara en profundidad y ofrece planes claros de ataque.',
      'El gran examen táctico llega con el Gambito From (1...e5!): aceptarlo exige conocer la secuencia defensiva exacta (Cf3, g3 y Ch4 para sellar h4), o devolverlo con la sólida Variante Lasker (3.Cf3 y 4.e4).',
    ],
    goldenRule:
      'Con blancas: vigila h4 antes que ninguna otra casilla y rompe solo con el rey enrocado (en el From, Cf3 antes que Cc3 o g3; en sistemas tranquilos, caballo en e5 sostenido por f4). Con negras: castiga la diagonal e1–h4 con el Gambito From o disputa e5 y rompe el centro con ...c5, ...d4 o ...e5.',
    trunkMovesLabel: '1.f4',
    trunkSummary:
      'Al avanzar el peón de f en la jugada 1, las Blancas fijan su mirada en e5 y renuncian a la protección inmediata de la diagonal e1–h4. El rival puede aceptar el reto táctico con 1...e5 (From) o plantear esquemas sólidos con 1...d5, 1...Cf6 o 1...c5.',
    keyIdeas: [
      'Contra el Gambito From (1...e5 2.fxe5 d6), la casilla h4 es sagrada: juega 4.Cf3 para tapar la diagonal.',
      'En la estructura Stonewall (f4–e3–d4–c3), instala el caballo en e5 y ataca en el flanco de rey solo tras enrocar.',
      'La opción con fianchetto (estilo Leningrado blanco con g3 y Ag2) es más elástica y segura para tu rey.',
      'No empujes g4 ni e4 de forma prematura sin respaldo: el peón de f4 deja aire detrás de tu propio rey.',
    ],
  },

  colle: {
    repertoireId: 'colle',
    introduction: [
      'El Sistema Colle (1.d4 Cf6 2.Cf3 e6 3.e3 d5 4.Ad3) es una construcción sólida y metódica basada en una pirámide de peones (c3–d4–e3), el alfil activo en d3 y los caballos en f3 y d2, todo preparado para romper el centro con e4 en el momento justo.',
      'A diferencia del Londres, el alfil de c1 queda encerrado al principio, pero a cambio el ataque directo hacia h7 con Ad3, Cg5 y Dh5 (incluyendo el clásico sacrificio griego Axh7+) es mucho más peligroso cuando las Negras enrocan sin cuidado.',
      'Su mayor reto aparece cuando las Negras responden con ...g6, ...c4 o el fianchetto de dama ...b6 y ...Ab7 (donde conviene variar hacia el esquema Colle-Zukertort con b3 y Ab2).',
    ],
    goldenRule:
      'Con blancas: completa primero la pirámide y rompe con e4 solo cuando todas las piezas estén detrás (b3 y Ab2 en el Zukertort si quieres activar el alfil de c1; Ac2 y b3 contra el cierre ...c4; paciencia contra ...g6). Con negras: golpea d4 con ...c5, cierra con ...c4 o fianchetta ...b6 para frenar e4.',
    trunkMovesLabel: '1.d4 Cf6 2.Cf3 e6 3.e3 d5 4.Ad3',
    trunkSummary:
      'El tronco común del Colle levanta un esquema compacto que protege d4 y alinea el alfil hacia h7. A partir de la cuarta jugada se decide si las Blancas buscan la ruptura central e4 (Koltanowski) o activan el otro alfil por b2 (Zukertort).',
    keyIdeas: [
      'El objetivo estrella es preparar e4 con Cbd2, O-O, Te1 y c3 (o capturando dxc5 antes para ganar un tiempo).',
      'Siempre que el negro enroque corto sin defender h7, revisa si aparece el clásico sacrificio griego Axh7+.',
      'No recites la pirámide a ciegas ante ...c4 o ...g6: adapta tu ruptura y el desarrollo del alfil de c1.',
      'La versión Colle-Zukertort (con b3 y Ab2) apunta ambos alfiles simultáneamente contra el flanco de rey negro.',
    ],
  },

  larsen: {
    repertoireId: 'larsen',
    introduction: [
      'La Apertura Larsen o Nimzo-Larsen (1.b3) renuncia a ocupar el centro en la primera jugada con un único objetivo protagonista: abrir la diagonal a1–h8 para que el alfil de c1 domine desde b2 toda la gran diagonal.',
      'Un mecanismo clave se repite en casi todas las variantes: el caballo de dama suele salir por a3 o d2 —casi nunca por c3 tapando la diagonal del alfil de b2— y las rupturas centrales valen precisamente porque abren fuego para ese alfil.',
      'Honestamente, 1.b3 no promete ventaja teórica frente a respuestas precisas como 1...e5 o 1...d5 bien sostenidas; pero en la práctica saca al rival del libro desde la jugada 1 y provoca muchos excesos de ambición cuando intenta construir un gran centro sin apoyos.',
    ],
    goldenRule:
      'Con blancas: Ab2 primero, caballos por a3, d2 o e2 sin tapar la diagonal y rupturas solo con apoyo (e3 antes que c4 contra d5–c5; Ab5 se cambia en c6 sin retirarlo a a4). Con negras: ocupa el centro con ...e5 o ...d5, sosténlo con piezas y rompe antes de que la presión de b2 lo desmonte.',
    trunkMovesLabel: '1.b3',
    trunkSummary:
      'Con 1.b3 las Blancas invitan al rival a ocupar el centro para convertir esos peones en objetivos del alfil de b2. Las respuestas más frecuentes son 1...e5, 1...d5, 1...Cf6 y 1...c5, dando lugar a batallas frescas y muy poco trilladas.',
    keyIdeas: [
      'La gran diagonal a1–h8 es tu activo principal: evita colocar un caballo en c3 que tape a tu alfil estrella.',
      'Contra 1...e5, presionar e5 con Cf3, e3, Ab5 y c4 crea incomodidad real al centro negro.',
      'Si el rival construye un centro exagerado (...e5, ...d5 y ...f5), ábrelo con e3/c4 y tu alfil de b2 decidirá.',
      'La flexibilidad te permite alternar planes posicionales tipo Inglesa con ataques rápidos sobre el flanco de rey.',
    ],
  },

  'kings-indian-attack': {
    repertoireId: 'kings-indian-attack',
    introduction: [
      'El Ataque de Rey Indio (1.g3) es la filosofía de la Defensa India de Rey jugada con blancas y un tiempo de más: fianchetto en g2, Cf3, enroque corto, d3 y Cbd2 para después elegir la ruptura e4–e5, c4 o f4 según la respuesta negra.',
      'Es un sistema universal ideal para jugadores a quienes les gustan los esquemas cómodos y el ataque en el flanco de rey (especialmente devastador contra la Defensa Francesa). El precio que debes conocer es que g3 debilita ligeramente f3 y h3 si pierdes tu alfil de g2.',
      'Como en toda apertura de fianchetto, el secreto está en completar la formación con calma antes de lanzar el centro o los peones del ala de rey.',
    ],
    goldenRule:
      'Con blancas: formación completa antes de romper (Ag2, Cf3, O-O, d3 y Cbd2 antes de e4–e5; Cc3 y d3 antes de f4; a3 y Tb1 antes de b4). Con negras: define el centro pronto y rompe con ...c5, ...d5, ...e5 o ...f5 antes de quedar encerrado.',
    trunkMovesLabel: '1.g3',
    trunkSummary:
      'Con 1.g3 las Blancas preparan su alfil estrella en g2 dejando abierto qué forma tendrá el centro. Ya sea contra esquemas con ...e6, ...c5, ...d5 o ...g6, el plan de fondo combina seguridad del rey y ataques por el centro y el flanco de rey.',
    keyIdeas: [
      'Contra defensas tipo Francesa (...e6, ...d5), el plan clásico con e4–e5, h4, Cf1–h2–g4 y Af4 es demoledor.',
      'Protege a tu alfil de g2: si te lo cambian con ...Ah3, vigila las casillas claras alrededor de tu rey.',
      'No te precipites jugando e4 o f4 en la jugada 3 sin piezas desarrolladas detrás.',
      'Las maniobras de caballo Cbd2–f1–g3/h2 son el sello del medio juego en este sistema.',
    ],
  },

  // =========================================================================
  // NEGRAS (15)
  // =========================================================================
  'caro-kann': {
    repertoireId: 'caro-kann',
    introduction: [
      'La Defensa Caro-Kann (1.e4 c6 2.d4 d5) es la respuesta sólida y ambiciosa para quien quiere pelear por el centro con una estructura de peones sanísima y sin el problema clásico de la Francesa: aquí el alfil de c8 sale antes de jugar ...e6.',
      'Todo el debate de la apertura ocurre en la tercera jugada blanca: 3.e5 (Avance, donde luchas por espacio y la cadena con ...Af5 y ...c5), 3.exd5 (Cambio y Panov, centro abierto o peón aislado), o defender e4 con un caballo (Clásica y Karpov, donde capturas ...dxe4 y buscas desarrollo limpio y ...c5).',
      'Es una apertura excelente para subir de Elo porque casi nunca pierdes por accidente en la apertura, tienes planes claros en cada estructura y llegas a finales excelentes gracias a tu estructura intacta.',
    ],
    goldenRule:
      'Con negras: saca el alfil de c8 (a f5 o g4) antes de jugar ...e6, completa el desarrollo y rompe el centro con ...c5 (o ...e5) en cuanto puedas. Con blancas: usa tu ventaja de espacio antes de que rompan; si te quedas quieto, la estructura negra te gana el final.',
    trunkMovesLabel: '1.e4 c6 2.d4 d5',
    trunkSummary:
      'Con 1...c6 las Negras preparan 2...d5 con apoyo de peón para desafiar de inmediato a e4. En este punto las Blancas definen el carácter de toda la partida al avanzar (3.e5), cambiar (3.exd5) o defender (3.Cc3 / 3.Cd2).',
    keyIdeas: [
      'Saca siempre el alfil de casillas claras fuera de la cadena antes de cerrar con ...e6.',
      'En el Avance (3.e5), la ruptura temática ...c5 golpea la base d4; contra 4.h4 (Tal), responde con la profilaxis 4...h5.',
      'En la Clásica (3.Cc3 dxe4 4.Cxe4 Af5), el alfil se retira a g6 y luego ...e6, ...Cd7 y ...Cgf6 completan una fortaleza.',
      'Nunca te quedes pasivo: tu recompensa en el medio juego exige romper a tiempo con ...c5 o ...e5.',
    ],
  },

  sicilian: {
    repertoireId: 'sicilian',
    introduction: [
      'La Defensa Siciliana (1.e4 c5) es el arma más combativa y puntuadora contra 1.e4. En lugar de responder en espejo con 1...e5, las Negras luchan por el centro desde un flanco provocando una partida asimétrica donde ambos bandos buscan ganar.',
      'Tras 2.Cf3, tu segunda jugada define tu estilo: 2...d6 abre las puertas a la Najdorf, el Dragón o la Clásica (luchas tácticas y enroques opuestos); 2...Cc6 lleva a la energética Sveshnikov o a Rossolimo; y 2...e6 conduce a las flexibles Kan y Taimanov. Además conviene conocer los antídotos contra las anti-sicilianas (Alapin 2.c3 y Cerrada 2.Cc3).',
      'En la Siciliana no basta con defender: la columna c semiabierta y tu mayoría central son un cheque que debes cobrar antes de que el ataque blanco llegue a tu rey.',
    ],
    goldenRule:
      'Con negras: contraataca siempre. Tu mayoría central y la columna c solo valen si las usas: rompe con ...d5 o ...e5, expande con ...b5–b4 y presiona c3 y e4 sin perder tiempos. Con blancas: ataca antes de que llegue el contrajuego; en enroques opuestos gana quien golpea primero.',
    trunkMovesLabel: '1.e4 c5 2.Cf3',
    trunkSummary:
      '1...c5 impide un centro cómodo con d4 sin conceder un cambio lateral favorable (tras Cf3 y d4 cxd4 Cxd4, las Negras quedan con dos peones centrales frente a uno). A partir de aquí se decide la familia siciliana y si las Blancas aceptan el reto abierto o eligen una anti-siciliana.',
    keyIdeas: [
      'La columna c semiabierta es tu autopista principal: ...Tc8 y el sacrificio típico en c3 son temas recurrentes.',
      'Aprende a detectar cuándo llega la ruptura liberadora ...d5: suele igualar o volcar la partida a tu favor.',
      'En enroques opuestos (Dragón, Najdorf, Rauzer), no pierdas tiempos en defensa pasiva: lanza tu contraataque en el flanco de dama.',
      'Ten siempre listas respuestas sencillas contra Alapin (2.c3), Cerrada (2.Cc3) y Rossolimo (3.Ab5).',
    ],
  },

  french: {
    repertoireId: 'french',
    introduction: [
      'La Defensa Francesa (1.e4 e6 2.d4 d5) construye un muro de peones sólido y agresivo a la vez. Las Negras desafían e4 desde la segunda jugada obligando a las Blancas a decidir en el turno tres entre cerrar con 3.e5 (Avance), defender con 3.Cc3 (Winawer, Clásica, Rubinstein), defender con 3.Cd2 (Tarrasch) o abrir con 3.exd5 (Cambio).',
      'Su precio es bien conocido: el alfil de c8 queda inicialmente encerrado tras la cadena e6–d5. Su gran recompensa es un plan estratégico cristalino en el medio juego: golpear inmediatamente la base de la cadena blanca con ...c5 y minar la cabeza con ...f6.',
      'La Francesa premia la comprensión de las cadenas de peones y el cálculo concreto alrededor de la casilla d4.',
    ],
    goldenRule:
      'Con negras: golpea la cadena en la base con ...c5 y en la cabeza con ...f6, y libera el alfil de c8 cambiándolo, fianchettándolo por b6 o abriendo su diagonal. Cuenta siempre atacantes y defensores de d4. Con blancas: apunta la cadena con c3 y f4 y ataca el flanco de rey con f5/Dg4.',
    trunkMovesLabel: '1.e4 e6 2.d4 d5',
    trunkSummary:
      'Al apoyar 2...d5 con 1...e6, las Negras aceptan un ligero encierro del alfil de c8 a cambio de cuestionar de raíz el peón blanco de e4. En la jugada 3 las Blancas fijan el terreno (Avance, Tarrasch, Winawer/Clásica o Cambio).',
    keyIdeas: [
      'La jugada ...c5 combinada con ...Cc6 y ...Db6 acumula una presión asfixiante sobre d4.',
      'Nunca te olvides de la segunda ruptura temática: ...f6 ataca la cabeza de la cadena en e5.',
      'En la Winawer (3.Cc3 Ab4), cede la pareja de alfiles en c3 para dañar los peones blancos y atacar c3–a4.',
      'Resuelve tu alfil de c8 con ...Ad7–b5, ...b6–a6 o ...f6 antes de llegar al final.',
    ],
  },

  slav: {
    repertoireId: 'slav',
    introduction: [
      'La Defensa Eslava (1.d4 d5 2.c4 c6) ofrece la estructura más sana y fiable contra 1.d4. A diferencia del Gambito de Dama Declinado (...e6), el peón de c6 defiende d5 sin encerrar al alfil de c8, que podrá salir activamente a f5 o g4.',
      'Según cómo presionen las Blancas, el repertorio ofrece respuestas muy claras: capturar 4...dxc4 seguido de 5...Af5 en la Clásica, jugar la camaleónica 4...a6 (Chebanenko), disputar la columna c con 4...Cc6 y ...Af5 en el Cambio, o entrar en las ricas batallas de la Merano y Anti-Moscú.',
      'Es una defensa ideal para jugadores que valoran la seguridad estructural y el contraataque preciso en el flanco de dama sin sufrir debilidades gratuitas.',
    ],
    goldenRule:
      'Con negras: saca el alfil de c8 a f5 o g4 antes de jugar ...e6, captura en c4 cuando ganes un tiempo con ello, cobra las casillas debilitadas (b4 tras a4, b2 tras Db3) y rompe con ...c5 o ...e5. Con blancas: recupera c4 sin perder tiempos y ataca ...b5 con a4.',
    trunkMovesLabel: '1.d4 d5 2.c4 c6 3.Cf3 Cf6',
    trunkSummary:
      'Con 2...c6 las Negras crean una roca en d5 dejando abierta la diagonal del alfil de c8. El desarrollo de los dos caballos (Cf3 y Cf6) completa el tronco común antes de que 4.Cc3 o 4.cxd5 abran las variantes principales.',
    keyIdeas: [
      'Regla de oro: nunca cierres con ...e6 si puedes sacar antes el alfil a f5 o g4.',
      'En la Clásica (4...dxc4 5.a4 Af5), la casilla b4 y el control de e4 compensan con creces la pérdida de c4.',
      'En la Chebanenko (4...a6), la amenaza ...dxc4 seguida de ...b5 obliga a las Blancas a reaccionar con precisión.',
      'No te quedes solo aguantando: las rupturas ...c5 o ...e5 completan tu liberación en el medio juego.',
    ],
  },

  'kings-indian': {
    repertoireId: 'kings-indian',
    introduction: [
      'La Defensa India de Rey (1.d4 Cf6 2.c4 g6 3.Cc3 Ag7 4.e4 d6) es el arma predilecta de los campeones atacantes como Fischer y Kasparov. En lugar de pelear por el centro en la jugada 1, las Negras dejan que las Blancas construyan un centro amplio para atacarlo después con rupturas dinámicas y fianchetto en g7.',
      'La gran decisión blanca determina tu ruptura: contra el sistema clásico (Cf3, Ae2, O-O) respondes ...e5 entrando en carreras de flancos opuestos (Mar del Plata) o la presión del Gligorić; contra sistemas ambiciosos y posicionales (Sämisch f3, Cuatro Peones f4, Averbakh Ag5) golpeas con ...c5; y contra el Fianchetto (g3, Ag2) maniobras con ...Cbd7, ...e5 y ...c6.',
      'Toda la apertura responde a una misma contabilidad: el centro blanco es una fortaleza mientras esté intacto, pero se convierte en una diana gigante si golpeas su base antes de que su espacio sea permanente.',
    ],
    goldenRule:
      'Con negras: fianchetto, ...d6, enroque y ruptura en el momento justo (...e5 contra el sistema clásico, ...c5 contra los ambiciosos y posicionales, ...b5 contra el Fianchetto y Sämisch); si cierran con d5, avalancha ...f5, ...f4 y ...g5 contra su rey sin distraerte comiendo peones en el flanco de dama. Con blancas: construye tu centro y rompe con c5 antes de que llegue la tormenta.',
    trunkMovesLabel: '1.d4 Cf6 2.c4 g6 3.Cc3 Ag7 4.e4 d6',
    trunkSummary:
      'El tronco común reúne el duelo filosófico más puro del ajedrez moderno: un gran centro blanco (c4–d4–e4) frente al enroque rápido y el alfil hipermoderno en g7. En la jugada 5 las Blancas eligen sistema (Cf3, f3, f4, Ae2 o g3) y con ello qué ruptura negra será la reina.',
    keyIdeas: [
      'En el Mar del Plata (d5), no temas al espacio blanco: tu contraataque ...f5–f4 y ...g5–g4 llega con fuerza tremenda.',
      'Tu alfil de g7 es tu tesoro: cuídalo y evita cambiarlo sin compensación cuando el centro siga abierto.',
      'Contra 5.f3 (Sämisch) y 5.f4 (Cuatro Peones), golpea sin miedo con ...c5 y ...e6 aprovechando el retraso de desarrollo.',
      'Nunca te duermas en defensa pasiva: una India de Rey sin ruptura (...e5 o ...c5) se ahoga sola.',
    ],
  },

  'nimzo-indian': {
    repertoireId: 'nimzo-indian',
    introduction: [
      'La Defensa Nimzoindia (1.d4 Cf6 2.c4 e6 3.Cc3 Ab4) es considerada la respuesta más sólida, elástica y respetada de la historia contra 1.d4. En lugar de disputar e4 con peones, clava al caballo de c3 con ...Ab4 paralizando el avance blanco e4 y acelerando el enroque negro.',
      'Las Blancas tienen un abanico amplio contra la clavada: Rubinstein (4.e3, el plan más clásico), Clásica (4.Dc2, evitando peones doblados), Sämisch (4.f3 o 4.a3, pagando estructura por centro) y Kasparov/Hübner. En todos los casos, las Negras disponen de una estructura sana y planes claros.',
      'Si tu rival evita la Nimzoindia jugando 3.Cf3 en lugar de 3.Cc3, la transición natural es su defensa hermana: la Defensa India de Dama.',
    ],
    goldenRule:
      'Con negras: clava con ...Ab4 controlando e4, golpea el centro con ...c5 o ...d5 en el momento justo y cambia en c3 cuando los peones doblados o el aislado queden como debilidades duraderas. Con blancas: rompe con e4 o d5 solo cuando tus piezas lo apoyen y no regales debilidades estructurales gratis.',
    trunkMovesLabel: '1.d4 Cf6 2.c4 e6 3.Cc3 Ab4',
    trunkSummary:
      'El tronco común gira en torno a una sola casilla: e4. Con 3...Ab4 las Negras niegan e4 y amenazan deteriorar la estructura blanca de c3, obligando a las Blancas a decidir qué concesión prefieren aceptar en la jugada 4.',
    keyIdeas: [
      'No cambies ...Axc3+ por inercia: hazlo cuando logres fijar peones doblados atacables (estructura Hübner) o ganar un tiempo clave.',
      'El control de las casillas negras centrales (e4 y d5) es tu gran ventaja a largo plazo.',
      'Contra 4.Dc2, combina ...O-O, ...d5 o ...b6 y ...Ab7 sin perder iniciativa.',
      'Si logras simplificar hacia un final con mejor estructura de peones, tu ventaja técnica suele imponerse.',
    ],
  },

  scandinavian: {
    repertoireId: 'scandinavian',
    introduction: [
      'La Defensa Escandinava (1.e4 d5 2.exd5) es la excepción descarada contra 1.e4: ataca el peón de rey en la mismísima jugada 1 desmontando el centro blanco desde el minuto cero.',
      'El precio es claro: al recuperar con la dama, las Blancas pueden ganar tiempos acosándola con Cc3. El arte de la Escandinava consiste en que ese peaje salga barato eligiendo un refugio seguro (...Da5 la clásica, ...Dd6 la moderna, ...Dd8 la prudente) o recuperando con el caballo (2...Cf6, que incluye los agudos gambitos Islandés y Portugués).',
      'La recompensa práctica es enorme: estructuras muy parecidas a la Caro-Kann (c6–e6 con el alfil de c8 fuera en f5 o g4), pocos riesgos tácticos y rivales que gastan energía persiguiendo la dama sin mejorar realmente su posición.',
    ],
    goldenRule:
      'Con negras: desmonta el centro el primer día, saca el alfil de c8 a f5 antes de jugar ...e6 y monta la fortaleza c6–e6 con la dama a salvo. No te aferres a peones de gambito. Con blancas: cobra el tiempo acosando a la dama, ocupa el centro con d4 y apunta a f7 con Ac4.',
    trunkMovesLabel: '1.e4 d5 2.exd5',
    trunkSummary:
      'Tras 1.e4 d5 2.exd5 el peón blanco ya no está en e4 y las Negras deben elegir cómo recapturar: inmediatamente con la dama (2...Dxd5) o con desarrollo activo mediante 2...Cf6.',
    keyIdeas: [
      'Como en la Caro-Kann, saca el alfil de c8 (a f5 o g4) antes de jugar ...e6 para no dejarlo encerrado.',
      'Con 2...Dxd5 3.Cc3, conoce bien la ruta de escape de tu dama (...Da5, ...Dd6 o ...Dd8) y prepara ...c6.',
      'Contra 2...Cf6, recuerda no caer en la codicia de sostener peones si tus piezas siguen en la primera fila.',
      'Evita jugar ...c6 y ...e6 sin vigilar la diagonal b5–e8 (posibles jaques o clavadas en d7).',
    ],
  },

  petrov: {
    repertoireId: 'petrov',
    introduction: [
      'La Defensa Petrov o Rusa (1.e4 e5 2.Cf3 Cf6) responde al ataque sobre e5 con un contraataque simétrico sobre e4. Ha sido durante más de un siglo el escudo favorito de campeones mundiales como Karpov, Kramnik y Caruana gracias a su solidez extraordinaria.',
      'Conviene grabarse una trampa básica desde el principio: tras 3.Cxe5, nunca imites con 3...Cxe4?? (pierde tras 4.De2). La jugada exacta es 3...d6! echando al caballo antes de recapturar en e4.',
      'A partir de ahí, las Blancas eligen entre la Clásica (3.Cxe5), la Steinitz (3.d4), el Nimzowitsch (3...d6 4.Cf3 Cxe4 5.Cc3) o los Cuatro Caballos, pero en todas ellas las Negras conservan una estructura sana sin debilidades.',
    ],
    goldenRule:
      'Con negras: primero ...d6 echando al caballo, después capturar en e4; apoya el caballo con ...d5, desarrolla ...Ae7 o ...Ad6, enroca y neutraliza la presión. Nunca captures sin ...d6 ni defiendas el caballo con ...Af5 (caen en De2). Con blancas: asedia el caballo con c4 y Te1, o cámbialo con Cc3 y busca ataque con enroque largo.',
    trunkMovesLabel: '1.e4 e5 2.Cf3 Cf6',
    trunkSummary:
      'En lugar de defender pasivamente e5 con ...Cc6, las Negras devuelven el ataque sobre e4. Tras 3.Cxe5 d6! 4.Cf3 Cxe4 las Negras recuperan el peón con desarrollo cómodo y plena igualdad estructural.',
    keyIdeas: [
      'Grábate a fuego 3.Cxe5 d6!: jamás imites 3...Cxe4?? porque 4.De2 te atrapa la pieza.',
      'Una vez en e4, respalda tu caballo con ...d5 y completa rápido el enroque corto.',
      'Contra 3.d4 (Steinitz), las Negras obtienen juego activo con ...Cxe4 o ...exd4.',
      'La simetría en la Petrov no es aburrida: es un arma que desespera a rivales impacientes y te regala finales sanos.',
    ],
  },

  grunfeld: {
    repertoireId: 'grunfeld',
    introduction: [
      'La Defensa Grünfeld (1.d4 Cf6 2.c4 g6 3.Cc3 d5) es la respuesta hipermoderna más radical contra 1.d4: en vez de ceder el centro en silencio, permite a las Blancas construir un centro enorme con cxd5 y e4 para demolerlo de inmediato con piezas y la ruptura ...c5.',
      'Las Blancas pueden aceptar el desafío con la Variante del Cambio (4.cxd5 Cxd5 5.e4), presionar pronto con la Variante Rusa (4.Cf3 Ag7 5.Db3), buscar juego posicional con el Fianchetto (g3) o evitar la demolición con 4.Af4 o 4.e3.',
      'Es la defensa perfecta para quien no teme a los peones centrales rivales y disfruta de gran actividad de piezas, presión sobre d4 y finales donde las debilidades blancas (c3, d4 o a2) se convierten en objetivos permanentes.',
    ],
    goldenRule:
      'Con negras: fianchetta a g7 mirando d4, rompe con ...c5 contra la base del centro, presiona los alfiles blancos con ...Ag4 y ...Ca5 y cambia en d4 cuando el peón quede vulnerable. Con blancas: sostén tu centro y avanza d5 o e5 solo cuando tus piezas lo apoyen sin regalar debilidades.',
    trunkMovesLabel: '1.d4 Cf6 2.c4 g6 3.Cc3 d5',
    trunkSummary:
      'A diferencia de la India de Rey (3...Ag7), la Grünfeld golpea el centro en la jugada 3 con ...d5 antes de fianchettar el alfil. Tras 4.cxd5 Cxd5 5.e4 Cxc3 6.bxc3 Ag7, todo el duelo gira sobre el peón de d4.',
    keyIdeas: [
      'En la Variante del Cambio, la pareja ...c5 y ...Ag7 convierte el majestuoso peón blanco de d4 en un blanco constante.',
      'No temas doblar los peones blancos en c3: suele ser el precio ideal por presionar d4 desde la gran diagonal.',
      'Contra 5.Db3 (Rusa), la lucha es dinámica sobre b7 y d5; prioriza el desarrollo activo (...Ag4, ...Cc6).',
      'Si las Blancas juegan sistemas tranquilos sin e4 (Fianchetto, Anti-Grünfeld), mantén elasticidad con ...c5 y ...dxc4.',
    ],
  },

  pirc: {
    repertoireId: 'pirc',
    introduction: [
      'La Defensa Pirc (1.e4 d6 2.d4 Cf6 3.Cc3 g6) adopta una filosofía hipermoderna provocadora contra 1.e4: deja que las Blancas levanten el centro clásico de dos peones (e4–d4) para atacarlo después desde la diagonal del alfil en g7 y mediante rupturas exactas (...c5 o ...e5).',
      'Tu rival elegirá la agresividad del duelo: el Ataque Austriaco (4.f4) lanza tres peones hacia adelante buscando e5; el Ataque 150 y el sistema con Ag5 buscan enroque largo y ataque directo contra g7; y la Clásica (4.Cf3) o el Fianchetto (4.g3) plantean una lucha posicional de maniobras.',
      'En todos los sistemas manda la misma ley: el centro blanco es muy fuerte si avanza apoyado por piezas, pero se derrumba si queda fijo o se estira demasiado pronto.',
    ],
    goldenRule:
      'Con negras: fianchetta el alfil a g7, protégelo y rompe la base del centro con ...c5 o ...e5 en cuanto tus piezas lo apoyen. Contra Dd2 y enroque largo, no enroques pronto: contraataca con ...c6 y ...b5. Con blancas: desarróllate antes de empujar el centro y ataca el alfil de g7.',
    trunkMovesLabel: '1.e4 d6 2.d4 Cf6 3.Cc3 g6',
    trunkSummary:
      'Sin pelear todavía por las casillas centrales con peones, las Negras bloquean e5 con ...d6, atacan e4 con ...Cf6 y preparan ...Ag7. El tronco común deja lista la elección blanca de cómo atacar el fianchetto.',
    keyIdeas: [
      'No tengas prisa por enrocar si las Blancas arman Ae3, Dd2 y O-O-O: busca primero contrajuego con ...c6 y ...b5.',
      'Contra el Ataque Austriaco (4.f4), el contraataque inmediato con ...c5 o ...O-O y ...Na6–c5 es esencial.',
      'Evita jugar ...e6 antes de fianchettar el alfil: debilitarías innecesariamente tus casillas oscuras.',
      'A la mínima oportunidad de que el rival empuje e5 sin apoyo, golpea su base d4 y los peones adelantados.',
    ],
  },

  dutch: {
    repertoireId: 'dutch',
    introduction: [
      'La Defensa Holandesa (1.d4 f5) es una respuesta combativa e inmediata: desde la primera jugada las Negras miran tanto a la casilla central e4 como al futuro flanco de rey blanco, anunciando una partida desequilibrada con planes de ataque.',
      'Conviene elegir cuál de las tres grandes Holandesas encaja mejor contigo: la Leningrado (...g6 y ...Ag7, dinámica con ruptura ...e5), la Stonewall (...d5, ...e6 y ...c6, una muralla férrea que cede e5 a cambio de e4 y ataque) o la Clásica (...Ae7 y ...d6, flexible con ...De8–h5). Además debes conocer los antídotos contra los gambitos Staunton (2.e4) y el molesto 2.Ag5.',
      'El punto delicado es permanente: el avance ...f5 descubre ligeramente la diagonal e8–h5 y el rey negro, por lo que nunca debes atacar sin antes asegurar el centro y vigilar Dh5+.',
    ],
    goldenRule:
      'Con negras: controla e4 con ...f5, ocupa e4 o rompe con ...e5 según tu sistema, defiende la diagonal e8–h5 antes de atacar y no lances ...g5 sin calcular Dh5+. Con blancas: fianchetta con g3 para blindar al rey, ocupa e5 y presiona la estructura negra.',
    trunkMovesLabel: '1.d4 f5 2.g3 Cf6',
    trunkSummary:
      'Frente a 1...f5 las Blancas responden casi siempre con el sólido fianchetto 2.g3 para proteger su enroque y luchar por e4 y e5. Aquí las Negras eligen entre Leningrado (...g6), Stonewall (...e6 y ...d5) o Clásica (...e6 y ...Ae7).',
    keyIdeas: [
      'El control de la casilla e4 (para negras) frente a e5 (para blancas) decide el medio juego en casi toda la Holandesa.',
      'En la Stonewall, acepta el agujero e5 pero coloca tu caballo estrella en e4 y prepara ...Tf6–h6 o ...De8–h5.',
      'En la Leningrado, combina el alfil de g7 con la ruptura ...e5 para dinamitar el centro.',
      'Vigila siempre las sorpresas tácticas por la diagonal e8–h5 antes de mover tu peón g.',
    ],
  },

  alekhine: {
    repertoireId: 'alekhine',
    introduction: [
      'La Defensa Alekhine (1.e4 Cf6) es la provocación más ingeniosa contra 1.e4: ataca el peón de rey en la jugada 1 invitando a las Blancas a perseguir al caballo (2.e5 Cd5 3.d4 d6) para construir un gran frente de peones que después se convertirá en un objetivo.',
      'El duelo principal se decide tras 3.d4 d6: el ambicioso Ataque de los Cuatro Peones (c4 y f4), la sólida Variante Moderna (Cf3), la simplificadora Variante del Cambio (exd6) o la Escandinava de la Alekhine (2.Cc3 d5).',
      'La clave para triunfar con la Alekhine es la valentía bien calculada: si provocas el centro pero luego no lo golpeas a tiempo con ...c5, ...f6 o ...Ag4, acabarás sin espacio.',
    ],
    goldenRule:
      'Con negras: provoca con ...Cf6, recoloca el caballo en d5 y b6, golpea el centro con ...d6 y rompe su base con ...c5, ...f6 o ...d5 atacando antes a sus defensores (...Ag4, ...Axf3). Con blancas: construye el centro pero sostenlo con piezas (Cf3, Ae3, Cc3) y enroca antes de lanzarlo hacia delante.',
    trunkMovesLabel: '1.e4 Cf6 2.e5 Cd5 3.d4 d6',
    trunkSummary:
      'Las Blancas ganan espacio persiguiendo al caballo hasta d5, pero ya han estirado su peón de e hasta la quinta fila. Con 3...d6 las Negras comienzan de inmediato a cuestionar la cabeza del centro blanco.',
    keyIdeas: [
      'No te asustes por perder tiempos moviendo el caballo: tu compensación llega cuando el centro blanco se sobreextiende.',
      'En la Moderna (4.Cf3), la clavada ...Ag4 ataca al principal defensor del peón central de d4.',
      'Contra los Cuatro Peones (c4 y f4), calcula con precisión las rupturas ...dxe5 y ...c5 antes de que te aplasten.',
      'El caballo negro suele vivir cómodo en b6 vigilando c4 y d5 mientras se abre la columna d.',
    ],
  },

  benoni: {
    repertoireId: 'benoni',
    introduction: [
      'La Defensa Benoni Moderna (1.d4 Cf6 2.c4 c5 3.d5 e6) crea una partida desequilibrada desde la tercera jugada: tras el cambio ...exd5 cxd5, las Negras aceptan un centro blanco avanzado y una debilidad potencial en d6 a cambio de una mayoría de peones 3 contra 2 en el flanco de dama, la columna e abierta y la gran diagonal del alfil en g7.',
      'La lucha estratégica es una carrera apasionante: las Blancas preparan la ruptura central e5 o f4 (Clásica, Taimanov, Cuatro Peones), mientras las Negras presionan e4 con ...Te8, maniobran los caballos hacia c7/b4/e5 y preparan la ruptura ...b5.',
      'Quien entiende que la cuña blanca de d5 es a la vez fortaleza y objetivo entiende toda la magia de la Benoni.',
    ],
    goldenRule:
      'Con negras: fianchetta a g7 mirando c3, presiona e4 con ...Te8, recoloca los caballos hacia e5, b4 o c7 y rompe con ...b5 en cuanto tu mayoría lo apoye. Con blancas: construye el centro, rompe con e5 o f4 solo con apoyo de piezas y frena ...b5 con a4 sin abrir la columna a.',
    trunkMovesLabel: '1.d4 Cf6 2.c4 c5 3.d5 e6',
    trunkSummary:
      'Con 2...c5 y 3...e6 las Negras obligan a definir la cuña central de d5. Al aceptar la estructura asimétrica Benoni, cada bando recibe un flanco favorito y una ruptura clarísima para todo el medio juego.',
    keyIdeas: [
      'La casilla e5 es oro puro para tus caballos y la columna e semiabierta potencia tu torre en e8.',
      'Prepara pacientemente la ruptura ...b5 con ...a6, ...Tb8 o ...Ca6–c7.',
      'Si las Blancas avanzan e4–e5 prematuramente, tu caballo suele aprovechar las casillas oscuras debilitadas.',
      'El Gambito Benko (...b5 sacrificando el peón) es un primo directo muy peligroso basado en abrir las columnas a y b.',
    ],
  },

  'queens-indian': {
    repertoireId: 'queens-indian',
    introduction: [
      'La Defensa India de Dama (1.d4 Cf6 2.c4 e6 3.Cf3 b6) es la defensa hermana de la Nimzoindia cuando las Blancas evitan la clavada ...Ab4 jugando 3.Cf3. Mantiene exactamente el mismo objetivo estratégico: luchar por el control absoluto de la casilla central e4.',
      'Su estructura es extraordinariamente sana y elástica: el alfil de c8 sale sin problemas por la diagonal larga (a b7, o a a6 en la línea moderna contra 4.g3) apuntando directamente a e4 y c4. Las Blancas suelen responder con Fianchetto (g3), la profilaxis de Petrosian (a3), el sólido e3 o sistemas con Cc3 y Ag5.',
      'Es una apertura ideal para jugadores posicionales que buscan igualdad confiable, ausencia de debilidades y excelentes perspectivas en el medio juego y el final.',
    ],
    goldenRule:
      'Con negras: ...b6 y alfil activo a b7 o a6 controlando e4, desarrollo armónico sin debilidades y golpe central a tiempo (...d5 contra los sistemas que preparan e4, ...c5 contra los que ya lo tienen). Con blancas: prepara e4 o d5 con todas tus piezas apoyando sin regalar peones débiles en c4 o d4.',
    trunkMovesLabel: '1.d4 Cf6 2.c4 e6 3.Cf3 b6',
    trunkSummary:
      'Tras 3.Cf3 (que impide ...Ab4 eficazmente), las Negras fianchettan su alfil de dama para seguir dominando la casilla crítica e4. A partir de la cuarta jugada se decide entre la vía moderna con g3–Ag2 y ...Aa6 o esquemas clásicos con e3, a3 y Cc3.',
    keyIdeas: [
      'Toda la apertura gira sobre el control de e4: evita que las Blancas logren un centro e4–d4 gratis.',
      'Contra 4.g3, el enfoque moderno 4...Aa6 ataca c4 obligando a concesiones prácticas.',
      'Las rupturas ...c5 y ...d5 se calculan siempre para evitar quedar apretado tras un e4 sólido.',
      'Cada simplificación limpia suele acercarte a un final muy cómodo gracias a tu excelente estructura.',
    ],
  },

  modern: {
    repertoireId: 'modern',
    introduction: [
      'La Defensa Moderna (1.e4 g6 2.d4 Ag7 3.Cc3 d6) comparte el ADN hipermoderno de la Pirc, pero mantiene la máxima flexibilidad al retrasar ...Cf6. Ese pequeño matiz evita ciertas trampas, permite esquemas dinámicos con ...a6 y ...b5 (Defensa Tigre) o ...c6 y ...Cc6, e incluso sirve de repertorio universal contra 1.d4.',
      'El precio es ceder espacio inicial y asumir la obligación de romper el centro a tiempo (...c5, ...e5 o ...d5). Si las Negras no golpean el centro blanco, terminarán ahogadas; si lo golpean con precisión, el alfil de g7 se convierte en una pieza demoledora.',
      'Frente al Ataque Austriaco (f4), la Averbakh (c4), el Ataque 150 (Ae3 y Dd2) o los sistemas posicionales con Cf3 y g3, el jugador de la Moderna aprende a mantener la tensión y elegir la ruptura exacta.',
    ],
    goldenRule:
      'Con negras: fianchetta el alfil a g7, protégelo, expande con ...a6 y ...b5 o presiona d4 con ...Cc6 según el sistema rival y rompe el centro con ...c5, ...e5 o ...d5 cuando tus piezas lo apoyen. Contra enroque largo, retrasa tu enroque. Con blancas: desarróllate antes de empujar y ataca el alfil de g7.',
    trunkMovesLabel: '1.e4 g6 2.d4 Ag7 3.Cc3 d6',
    trunkSummary:
      'Las Negras renuncian momentáneamente al centro de peones y aplazan la salida del caballo de g8 para mantener abiertas opciones como ...Cge7, ...a6–b5 o ...c5 sin verse molestadas por e5 temprano.',
    keyIdeas: [
      'Retrasar ...Cf6 evita que el avance e5 te gane un tiempo automático sobre el caballo.',
      'El sistema Tigre (...a6 y ...b5) genera contrajuego rapidísimo contra los enroques largos blancos.',
      'Mantén vivo tu alfil de g7: es la pieza que coordina toda la defensa y el contraataque sobre d4.',
      'La misma estructura hipermoderna funciona como arma versátil tanto contra 1.e4 como contra 1.d4.',
    ],
  },
};

export function getOpeningGuide(repertoireId: string): OpeningGuide | undefined {
  return OPENING_GUIDES[repertoireId];
}
