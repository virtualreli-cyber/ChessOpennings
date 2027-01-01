import { hydrateOpeningLine, type CompactLineBlueprint } from '../../engine/moveNarrator';
import type { OpeningRepertoire } from '../../types/chess';

const mv = (pairs: Array<[string, number]>): Array<{ san: string; evalCp: number }> =>
  pairs.map(([san, evalCp]) => ({ san, evalCp }));

// ============================================================================
// 1. DEFENSA ESLAVA (D10–D19)
// ============================================================================
const SLAV_BLUEPRINTS: CompactLineBlueprint[] = [
  {
    id: 'slav-exchange',
    repertoireId: 'slav',
    name: 'Variante del Cambio',
    shortName: 'Variante del Cambio',
    eco: 'D13',
    character: 'Simétrica limpia y sin debilidades',
    difficulty: 'Base',
    difficultyOrder: 1,
    previewPly: 6,
    color: 'b',
    tagline: 'Iguala cómodamente desarrollando ...Af5 y rompiendo la clavada con ...Cd7',
    plans: {
      resumenPosicion:
        'Al cambiar peones en d5 en la jugada 3, las Blancas liberan la casilla c6 para el caballo negro y simplifican el centro. Las Negras desarrollan ambos caballos, sacan su alfil a f5 sin obstáculos y neutralizan Ab5 con la sólida maniobra ...Cd7.',
      estructuraPeones:
        'Estructura completamente simétrica con la columna c abierta y cero debilidades estructurales para ambos bandos.',
      planesBlancas: [
        'Disputar la columna c abierta con Tc1 y presionar la casilla c6 mediante Ab5.',
        'Intentar desequilibrar la simetría con Ce5 o un avance tardío en el flanco de dama.',
        'Mantener una ligera ventaja de desarrollo derivada del primer movimiento.',
      ],
      planesNegras: [
        'Deshacer la clavada sobre c6 con ...Cd7 y completar el desarrollo limpio con ...Ae7 y ...O-O.',
        'Disputar la columna c con ...Tc8 y evitar que el caballo blanco se instale cómodamente en e5.',
        'Mantener el alfil de f5 activo o cambiarlo por su homólogo blanco en d3 para igualar por completo.',
      ],
      transicionMedioJuego:
        'Igualdad posicional sólida (+0.17 Stockfish 19) con desarrollo armónico y todas las piezas negras activas.',
    },
    verifiedMoves: mv([
      ['d4', 25], ['d5', 25], ['c4', 26], ['c6', 25], ['cxd5', 29], ['cxd5', 19],
      ['Nc3', 24], ['Nf6', 28], ['Nf3', 17], ['Nc6', 10], ['Bf4', 24], ['Bf5', 25],
      ['e3', 29], ['e6', 25], ['Bb5', 33], ['Nd7', 19], ['O-O', 1], ['Be7', -7],
      ['Rc1', -7], ['O-O', 18], ['Bxc6', 11], ['bxc6', 16], ['Na4', 15], ['Rc8', 14],
      ['Ne5', 11], ['Nxe5', 6],
    ]),
    overrides: {
      5: {
        narracion: 'Las Negras recapturan con peón (3...cxd5), manteniendo la simetría central y abriendo la casilla c6 para su caballo de dama.',
        sentido: 'Conservar un sólido peón central en d5 y dejar el desarrollo del caballo por c6 totalmente libre.',
        amenaza: 'Desarrollar con máxima comodidad ...Cf6, ...Cc6 y ...Af5 sin restricciones en el alfil de casillas claras.',
        intencion: 'Conseguir una posición sin debilidades y disputar la columna c abierta de igual a igual.',
      },
      11: {
        narracion: 'Antes de cerrar con ...e6, las Negras sacan activamente su alfil a f5 (6...Af5), siguiendo la regla de oro de la Defensa Eslava.',
        sentido: 'Activar el alfil de casillas claras fuera de la cadena de peones antes de consolidar el centro.',
        amenaza: 'Controlar la diagonal h7-b1 y evitar que las Blancas instalen fácilmente su alfil en d3.',
        intencion: 'Completar el desarrollo armónico con ...e6, ...Ae7 y ...O-O manteniendo plena simetría activa.',
      },
      15: {
        narracion: 'Ante la molesta clavada 8.Ab5, las Negras responden con la profilaxis clásica de gran maestro 8...Cd7, rompiendo la clavada al instante.',
        sentido: 'Evitar Ce5 con presión sobre c6 y proteger indirectamente las casillas centrales clave.',
        amenaza: 'Continuar con ...Ae7, ...O-O y ...Tc8 disputando la columna c sin ceder debilidades.',
        intencion: 'Anular toda iniciativa blanca en la Variante del Cambio y alcanzar un medio juego muy cómodo.',
      },
    },
  },
  {
    id: 'slav-classical',
    repertoireId: 'slav',
    name: 'Eslava Clásica',
    shortName: 'Eslava Clásica',
    eco: 'D18',
    character: 'Sólida y clásica de torneo',
    difficulty: 'Base',
    difficultyOrder: 2,
    previewPly: 10,
    color: 'b',
    tagline: 'Captura en c4, desarrolla 5...Af5 fuera de la cadena y controla e4 con ...Ab4',
    plans: {
      resumenPosicion:
        'La Eslava Clásica (4...dxc4 5.a4 Af5) es uno de los pilares más fiables del ajedrez mundial. Las Negras ceden el peón de c4 de forma controlada, sacan su alfil de casillas claras a f5 y clavan el caballo de c3 con ...Ab4 para frenar e4.',
      estructuraPeones:
        'Muralla compacta negra e6-c6 contra la mayoría central blanca d4-e3; las Negras buscan romper más adelante con ...c5 o ...e5.',
      planesBlancas: [
        'Preparar el avance central e4 mediante De2 y Td1 para conquistar espacio en el centro.',
        'Conservar la pareja de alfiles o presionar la casilla b7 si el alfil negro de f5 se aleja.',
        'Atacar el flanco de rey si logran consolidar los peones centrales d4 y e4.',
      ],
      planesNegras: [
        'Completar el desarrollo con ...Cbd7, ...De7 y ...Ag6 manteniendo el control sobre e4.',
        'Ejecutar la ruptura liberadora ...c5 o ...e5 en cuanto las piezas menores estén coordinadas.',
        'Aprovechar la solidez de su estructura para neutralizar cualquier intento de ataque blanco.',
      ],
      transicionMedioJuego:
        'Posición clásica, sana y equilibrada (+0.28 Stockfish 19) lista para luchar con ...Cbd7 y ...c5.',
    },
    verifiedMoves: mv([
      ['d4', 25], ['d5', 25], ['c4', 26], ['c6', 25], ['Nf3', 24], ['Nf6', 29],
      ['Nc3', 24], ['dxc4', 19], ['a4', 27], ['Bf5', 26], ['e3', 30], ['e6', 36],
      ['Bxc4', 30], ['Bb4', 27], ['O-O', 29], ['O-O', 38], ['Qe2', 22], ['Nbd7', 29],
      ['e4', 29], ['Bg6', 29], ['Bd3', 39], ['Bh5', 47], ['e5', 52], ['Nd5', 48],
      ['Nxd5', 47], ['cxd5', 56],
    ]),
    overrides: {
      7: {
        narracion: 'Las Negras capturan en c4 (4...dxc4) en el momento exacto, obligando a las Blancas a invertir tiempos para recuperar el peón.',
        sentido: 'Liberar la tensión central en d5 y ganar el tiempo necesario para sacar el alfil de c8.',
        amenaza: 'Sostener el peón extra con ...b5 si las Blancas no responden con la profilaxis 5.a4.',
        intencion: 'Conseguir un desarrollo fluido de todas las piezas menores antes de cerrar la diagonal con ...e6.',
      },
      9: {
        narracion: 'Jugada emblemática de la Eslava Clásica (5...Af5): el alfil sale de la cadena de peones dominando la casilla estratégica e4.',
        sentido: 'Evitar que el alfil de c8 quede encerrado tras ...e6 y frenar el avance e4 blanco.',
        amenaza: 'Completar una fortaleza invulnerable con ...e6, ...Ab4 y ...O-O.',
        intencion: 'Asegurar el control de las casillas claras centrales durante toda la apertura.',
      },
      13: {
        narracion: 'Con 7...Ab4, las Negras desarrollan el segundo alfil con actividad y clavan el caballo de c3 para impedir la expansión e4.',
        sentido: 'Aumentar el control sobre e4 y acelerar el enroque corto en la siguiente jugada.',
        amenaza: 'Cambiar en c3 si conviene y preparar las rupturas temáticas ...c5 o ...e5.',
        intencion: 'Consolidar la muralla clásica con ...O-O y ...Cbd7 antes de contraatacar en el centro.',
      },
    },
  },
  {
    id: 'slav-chebanenko',
    repertoireId: 'slav',
    name: 'Sistema Chebanenko',
    shortName: 'Sistema Chebanenko',
    eco: 'D15',
    character: 'Flexible y camaleónica',
    difficulty: 'Intermedio',
    difficultyOrder: 3,
    previewPly: 8,
    color: 'b',
    tagline: 'Sorprende con 4...a6, toma espacio con ...b5 y activa el alfil en g4',
    plans: {
      resumenPosicion:
        'El Sistema Chebanenko (4...a6), conocido como la Eslava Camaleón, combina máxima flexibilidad con dinamismo en el flanco de dama. Amenaza ...dxc4 seguido de ...b5 y permite elegir entre ...Ag4, ...Af5 o ...b5 directo según la reacción blanca.',
      estructuraPeones:
        'Frente sólido c6-d5-e6 complementado por expansión rápida en el ala de dama con ...a6 y ...b5.',
      planesBlancas: [
        'Atacar la cadena avanzada del flanco de dama con a4 en el momento oportuno.',
        'Conseguir ventaja espacial central preparando e4 o consolidando la casilla e5.',
        'Explotar el ligero debilitamiento de las casillas claras en el flanco de dama negro (c5).',
      ],
      planesNegras: [
        'Desarrollar con fluidez ...Ad6, ...O-O y ...De7 manteniendo la presión sobre el centro.',
        'Romper con ...c5 o ...e5 para activar el alfil de casillas negras y abrir líneas.',
        'Mantener el control de c4 y evitar que las Blancas abran la columna a a su favor.',
      ],
      transicionMedioJuego:
        'Lucha estratégica rica (+0.34 Stockfish 19) con gran flexibilidad táctica y buen espacio negro en el ala de dama.',
    },
    verifiedMoves: mv([
      ['d4', 25], ['d5', 25], ['c4', 26], ['c6', 25], ['Nf3', 24], ['Nf6', 29],
      ['Nc3', 24], ['a6', 42], ['e3', 32], ['b5', 57], ['b3', 40], ['Bg4', 47],
      ['Be2', 28], ['e6', 32], ['O-O', 25], ['Nbd7', 32], ['h3', 23], ['Bh5', 23],
      ['Bb2', 17], ['Bd6', 23], ['Ne5', 18], ['Bxe2', 15], ['Nxe2', 11], ['Qc7', 0],
      ['cxd5', -2], ['cxd5', -2],
    ]),
    overrides: {
      7: {
        narracion: 'La jugada firma del Sistema Chebanenko (4...a6): cubre b5, mantiene intacta la tensión central y amenaza capturar en c4 para sostener el peón.',
        sentido: 'Conservar todas las opciones estratégicas abiertas mientras se prepara expansión en el flanco de dama.',
        amenaza: 'Jugar ...dxc4 seguido de ...b5 conservando el peón de ventaja si las Blancas juegan de forma rutinaria.',
        intencion: 'Desviar a las Blancas de los carriles clásicos y luchar por una posición dinámica y original.',
      },
      9: {
        narracion: 'Las Negras lanzan 5...b5 ganando espacio inmediato en el flanco de dama y cuestionando la estabilidad del peón blanco de c4.',
        sentido: 'Fijar espacio en el ala de dama y despejar la casilla b7 o presionar c4.',
        amenaza: 'Capturar en c4 en condiciones favorables o avanzar ...b4 si el caballo queda desprotegido.',
        intencion: 'Acompañar la expansión lateral con el desarrollo rápido ...Ag4, ...e6 y ...Cbd7.',
      },
      11: {
        narracion: 'Con 6...Ag4, las Negras desarrollan su alfil de casillas claras fuera de la cadena y clavan el caballo de f3.',
        sentido: 'Activar la pieza más problemática de las estructuras de peón dama antes de jugar ...e6.',
        amenaza: 'Presionar indirectamente el centro d4 debilitando la defensa del caballo de f3.',
        intencion: 'Seguir con ...e6, ...Cbd7 y ...Ad6 logrando un desarrollo totalmente armónico.',
      },
    },
  },
  {
    id: 'slav-meran',
    repertoireId: 'slav',
    name: 'Semieslava Merano',
    shortName: 'Semieslava Merano',
    eco: 'D47',
    character: 'Contraataque posicional de élite',
    difficulty: 'Intermedio',
    difficultyOrder: 4,
    previewPly: 10,
    color: 'b',
    tagline: 'Espera Ad3 para tomar en c4, gana tiempos con ...b5 y prepara la ruptura ...c5',
    plans: {
      resumenPosicion:
        'La Variante Merano es la joya clásica de la Defensa Semieslava: las Negras construyen el sólido triángulo c6-d5-e6 y aguardan a que el alfil blanco salga a d3 para capturar ...dxc4, ganar tiempos con ...b5 y fianchettar ...Ab7 antes de golpear con ...c5.',
      estructuraPeones:
        'Triángulo clásico que evoluciona a mayoría negra en el flanco de dama (a6-b5-c6) frente a la masa central blanca d4-e3.',
      planesBlancas: [
        'Lanzar el avance central e4-e5 para desalojar el caballo de f6 y atacar el flanco de rey.',
        'Atacar los peones avanzados del flanco de dama con a4 si las Negras retrasan ...c5.',
        'Coordinar De2 y Td1 para controlar las columnas centrales abiertas tras la ruptura.',
      ],
      planesNegras: [
        'Ejecutar la ruptura temática ...c5 para liberar al poderoso alfil de b7 sobre toda la gran diagonal.',
        'Mantener el centro bajo control y responder a e4 con contraataque inmediato sobre d4.',
        'Enrocar corto con seguridad y activar las torres en c8 y d8.',
      ],
      transicionMedioJuego:
        'Equilibrio dinámico de nivel magistral (+0.37 Stockfish 19) donde el golpe ...c5 desata toda la energía negra.',
    },
    verifiedMoves: mv([
      ['d4', 25], ['d5', 25], ['c4', 26], ['c6', 25], ['Nf3', 24], ['Nf6', 29],
      ['Nc3', 24], ['e6', 27], ['e3', 23], ['Nbd7', 22], ['Bd3', 24], ['dxc4', 20],
      ['Bxc4', 30], ['b5', 36], ['Bd3', 21], ['Bb7', 20], ['O-O', 28], ['a6', 16],
      ['e4', 13], ['c5', 13], ['d5', 17], ['Qc7', 8], ['dxe6', -1], ['fxe6', -1],
      ['Bc2', -1], ['Bd6', 3],
    ]),
    overrides: {
      11: {
        narracion: '¡Momento exacto de la Merano! Las Negras capturan 6...dxc4 justo después de Ad3 para hacer perder un tiempo al alfil blanco.',
        sentido: 'Forzar al alfil blanco a moverse dos veces en la apertura mientras se prepara la expansión ...b5.',
        amenaza: 'Ganar otro tiempo vital sobre el alfil de c4 con ...b5 en la siguiente jugada.',
        intencion: 'Reemplazar la aparente pasividad inicial por una rápida iniciativa en el flanco de dama.',
      },
      13: {
        narracion: 'Las Negras empujan 7...b5 con ganancia de tiempo sobre el alfil de c4, abriendo la casilla b7 para su alfil de casillas claras.',
        sentido: 'Expandirse en el flanco de dama y resolver definitivamente el problema del alfil de c8.',
        amenaza: 'Instalar un potente alfil en b7 y romper el centro blanco con ...c5.',
        intencion: 'Conseguir la configuración ideal de la Merano con ...Ab7, ...a6 y ...c5.',
      },
      17: {
        narracion: 'Con 9...a6, las Negras blindan b5 contra un eventual Cxb5 y preparan la ruptura liberadora ...c5 en las próximas jugadas.',
        sentido: 'Consolidar la estructura del flanco de dama antes de abrir el centro.',
        amenaza: 'Jugar ...c5 activando de golpe el alfil de b7 y atacando la base d4.',
        intencion: 'Completar el desarrollo con ...c5, ...Ae7 y ...O-O entrando en un medio juego muy vivo.',
      },
    },
  },
  {
    id: 'slav-modern',
    repertoireId: 'slav',
    name: 'Eslava Moderna',
    shortName: 'Eslava Moderna',
    eco: 'D17',
    character: 'Táctica y combativa con sacrificio en e4',
    difficulty: 'Avanzado',
    difficultyOrder: 5,
    previewPly: 10,
    color: 'b',
    tagline: 'Enfrenta 6.Ce5 con ...e6 y ...Ab4, golpeando el centro con el táctico ...Axe4',
    plans: {
      resumenPosicion:
        'El Ataque Krause (6.Ce5) es el intento más agudo de las Blancas por castigar la salida temprana 5...Af5 y construir un enorme centro con f3 y e4. Las Negras contraatacan con máxima precisión: ...e6, ...Ab4 y el golpe táctico ...Axe4! ...Cxe4! que dinamita el centro.',
      estructuraPeones:
        'Centro abierto y táctico tras los cambios en e4; las Negras conservan el peón de c4 y una posición muy activa.',
      planesBlancas: [
        'Recuperar el material o explotar la clavada sobre el caballo de e4 con Ad2 y Dg4.',
        'Aprovechar la pareja de alfiles y el centro abierto para atacar antes de que las Negras enroquen.',
        'Presionar las casillas g7 y f7 buscando compensación dinámica.',
      ],
      planesNegras: [
        'Consolidar el fuerte caballo central en e4 aprovechando la clavada sobre c3.',
        'Completar el desarrollo con ...Dd5 o ...Dh4+ y ...O-O asegurando el rey.',
        'Mantener la presión sobre d4 y convertir la solidez estructural en ventaja en el final.',
      ],
      transicionMedioJuego:
        'Batalla táctica moderna de alto voltaje (+0.39 Stockfish 19) donde el cálculo preciso garantiza pleno contrajuego negro.',
    },
    verifiedMoves: mv([
      ['d4', 25], ['d5', 25], ['c4', 26], ['c6', 25], ['Nf3', 24], ['Nf6', 29],
      ['Nc3', 24], ['dxc4', 19], ['a4', 27], ['Bf5', 26], ['Ne5', 10], ['e6', 57],
      ['f3', 62], ['Bb4', 4], ['e4', 38], ['Bxe4', 3], ['fxe4', -4], ['Nxe4', 18],
      ['Bd2', 35], ['Qxd4', 26], ['Nxe4', 16], ['Qxe4+', 15], ['Qe2', 28], ['Bxd2+', 32],
      ['Kxd2', 33], ['Qd5+', 30],
    ]),
    overrides: {
      10: {
        narracion: 'Las Blancas lanzan el agresivo Ataque Krause (6.Ce5), despejando la marcha de los peones f3 y e4 para apoderarse del centro.',
        sentido: 'Amenazar la captura del alfil de f5 o construir un centro abrumador con f3 y e4.',
        amenaza: 'Jugar f3 y e4 ganando espacio masivo y encerrando a las piezas negras.',
        intencion: 'Castigar la actividad temprana del alfil en f5 con juego directo en el centro.',
      },
      13: {
        narracion: 'Respuesta clave de la teoría moderna (7...Ab4): clava el caballo de c3 y prepara el brillante sacrificio táctico sobre e4.',
        sentido: 'Desactivar la defensa del punto e4 mediante la clavada sobre c3.',
        amenaza: 'Si las Blancas avanzan 8.e4, golpear de inmediato con 8...Axe4! y 9...Cxe4!.',
        intencion: 'Demostrar que el rey blanco aún sin enrocar no puede sostener un centro tan ambicioso.',
      },
      15: {
        narracion: '¡Sacrificio temático 8...Axe4! Las Negras entregan momentáneamente el alfil para volar por los aires el centro blanco.',
        sentido: 'Destruir los peones centrales blancos apoyándose en la clavada absoluta sobre el caballo de c3.',
        amenaza: 'Seguir con 9...Cxe4 atacando c3 y amenazando el devastador jaque ...Dh4+.',
        intencion: 'Tomar la iniciativa táctica inmediata y lograr excelente compensación por la pieza.',
      },
    },
  },
  {
    id: 'slav-anti-moscow',
    repertoireId: 'slav',
    name: 'Gambito Anti-Moscú',
    shortName: 'Gambito Anti-Moscú',
    eco: 'D43',
    character: 'Agudísima y combativa de élite',
    difficulty: 'Avanzado',
    difficultyOrder: 6,
    previewPly: 10,
    color: 'b',
    tagline: 'Acepta el reto de 6.Ah4 capturando en c4 y blindando el peón extra con ...g5 y ...b5',
    plans: {
      resumenPosicion:
        'El Gambito Anti-Moscú (5.Ag5 h6 6.Ah4 dxc4 7.e4 g5 8.Ag3 b5) es uno de los duelos más feroces de la historia moderna del ajedrez. Las Negras se quedan con un peón de ventaja y un muro sólido en el ala de dama a cambio de debilitar su flanco de rey.',
      estructuraPeones:
        'Las Negras poseen un peón de más y mayoría en el ala de dama (c6-b5-c4), mientras las Blancas disfrutan de un gran centro d4-e4 y opciones de ataque contra el rey negro.',
      planesBlancas: [
        'Atacar el centro y el flanco de rey negro con Ce5, h4 y f4 antes de que el rey negro halle refugio.',
        'Aprovechar la debilidad creada por ...g5 para abrir columnas sobre el ala de rey.',
        'Lanzar e5 o d5 rompiendo la coordinación de las piezas negras.',
      ],
      planesNegras: [
        'Completar el desarrollo con ...Ab7, ...Cbd7 y ...Db6 defendiendo sólidamente el centro.',
        'Refugiar al rey en el centro o enrocar largo según la reacción blanca.',
        'Consolidar el peón extra y aprovechar el poderoso alfil de b7 en la gran diagonal.',
      ],
      transicionMedioJuego:
        'Posición explosiva de máximo nivel (+0.27 Stockfish 19) donde el peón extra negro equilibra la iniciativa blanca.',
    },
    verifiedMoves: mv([
      ['d4', 25], ['d5', 25], ['c4', 26], ['c6', 25], ['Nf3', 24], ['Nf6', 29],
      ['Nc3', 24], ['e6', 27], ['Bg5', 22], ['h6', 18], ['Bh4', 17], ['dxc4', 15],
      ['e4', 15], ['g5', 23], ['Bg3', 27], ['b5', 21], ['Be2', 14], ['Bb7', 31],
      ['O-O', 24], ['Nbd7', 36], ['Ne5', 25], ['Bg7', 45], ['Nxd7', 36], ['Nxd7', 33],
      ['Bd6', 36], ['a6', 32],
    ]),
    overrides: {
      11: {
        narracion: '¡El guante está recogido! Con 6...dxc4, las Negras aceptan el Gambito Anti-Moscú dispuestas a defender el peón extra con uñas y dientes.',
        sentido: 'Ganar material real mientras la clavada en h4 permite romper la atadura con ...g5.',
        amenaza: 'Sostener el peón de c4 con ...b5 tras desclavar el caballo de f6 mediante ...g5.',
        intencion: 'Obligar a las Blancas a demostrar compensación real por el peón sacrificado.',
      },
      13: {
        narracion: 'Jugada valiente y obligatoria (7...g5): las Negras rompen la clavada sobre f6 para poder defender c4 sin temer e5.',
        sentido: 'Expulsar al alfil de h4 y liberar al caballo de f6 para controlar las casillas centrales.',
        amenaza: 'Consolidar el peón de c4 inmediatamente con 8...b5.',
        intencion: 'Aceptar cierto riesgo en el flanco de rey a cambio de una ventaja material y territorial tangible.',
      },
      17: {
        narracion: 'Con 9...Ab7, las Negras instalan su alfil en la gran diagonal apuntando directamente al corazón del centro blanco en e4.',
        sentido: 'Aumentar la presión sobre e4 y conectar el desarrollo del flanco de dama.',
        amenaza: 'Preparar ...Cbd7, ...Db6 y ...c5 contraatacando el centro blanco.',
        intencion: 'Neutralizar la iniciativa blanca y hacer valer el peón de ventaja en el medio juego.',
      },
    },
  },
];

// ============================================================================
// 2. DEFENSA INDIA DE REY (E60–E99)
// ============================================================================
const KINGS_INDIAN_BLUEPRINTS: CompactLineBlueprint[] = [
  {
    id: 'kid-mar-del-plata',
    repertoireId: 'kings-indian',
    name: 'Clásica Mar del Plata',
    shortName: 'Clásica Mar del Plata',
    eco: 'E99',
    character: 'Ataque en flancos opuestos clásico',
    difficulty: 'Base',
    difficultyOrder: 1,
    previewPly: 10,
    color: 'b',
    tagline: 'Cierra el centro con ...e5 y ...Cc6 para desatar la avalancha ...f5-f4 contra el rey blanco',
    plans: {
      resumenPosicion:
        'La Variante Mar del Plata es el corazón palpitante de la Defensa India de Rey. Tras cerrarse el centro con d5, se desata una carrera legendaria en alas opuestas: las Blancas atacan en el flanco de dama con c5 y las Negras se lanzan al mate sobre el rey blanco con ...f5, ...f4 y ...g5-g4.',
      estructuraPeones:
        'Centro bloqueado clásico: cadena blanca c4-d5-e4 frente a la cadena negra d6-e5, dictando ataques en flancos opuestos.',
      planesBlancas: [
        'Ejecutar la ruptura c4-c5 respaldada por Cd3 y Tc1 para abrir líneas en el flanco de dama.',
        'Atacar el peón retrasado de d6 y penetrar por la columna c.',
        'Frenar la tormenta negra en el flanco de rey con f3 y defensas precisas.',
      ],
      planesNegras: [
        'Lanzar inmediatamente ...f5, seguido de ...Cf6, ...f4 y la avalancha ...g5-g4-g3.',
        'Acumular piezas menores y pesadas sobre el enroque blanco (...Tf7-g7, ...Cg6, ...Af8-g7).',
        'Sacrificar si es necesario en h3 o g4 para destrozar el escudo del rey blanco.',
      ],
      transicionMedioJuego:
        'La batalla más icónica de la India de Rey (+0.52 Stockfish 19), donde la velocidad del ataque ...f5 decide la partida.',
    },
    verifiedMoves: mv([
      ['d4', 25], ['Nf6', 22], ['c4', 25], ['g6', 42], ['Nc3', 33], ['Bg7', 42],
      ['e4', 43], ['d6', 44], ['Nf3', 38], ['O-O', 40], ['Be2', 37], ['e5', 40],
      ['O-O', 44], ['Nc6', 39], ['d5', 26], ['Ne7', 53], ['Ne1', 52], ['Nd7', 49],
      ['Be3', 68], ['f5', 72], ['f3', 72], ['f4', 97], ['Bf2', 93], ['g5', 92],
      ['Rc1', 67], ['Ng6', 64],
    ]),
    overrides: {
      11: {
        narracion: 'Ruptura central esencial de la India de Rey (6...e5): las Negras reclaman su parte del centro y obligan a las Blancas a definir la estructura.',
        sentido: 'Frenar la expansión blanca y preparar el esquema de contraataque en el flanco de rey.',
        amenaza: 'Presionar d4 con ...Cc6 y forzar a las Blancas a cerrar el centro con d5.',
        intencion: 'Entrar en la clásica lucha estratégica de la Mar del Plata con gran potencial de ataque.',
      },
      15: {
        narracion: 'Tras 8.d5, el caballo negro retrocede a e7 (8...Ce7) rumbo al flanco de rey, desde donde saltará a g6 o apoyará ...f5.',
        sentido: 'Despejar el camino para el peón c o f y acercar el caballo al futuro teatro de ataque en el ala de rey.',
        amenaza: 'Preparar la maniobra ...Cd7 y el inmediato empuje ...f5.',
        intencion: 'Construir una batería demoledora de peones y piezas menores contra el enroque blanco.',
      },
      17: {
        narracion: 'Jugada temática imprescindible (9...Cd7): despeja la casilla f6 para el avance ...f5 y a la vez vigila la ruptura blanca c5.',
        sentido: 'Abrir paso al peón f sin perder el control sobre la casilla crítica c5.',
        amenaza: 'Lanzar 10...f5 en la siguiente jugada iniciando la tormenta sobre el rey blanco.',
        intencion: 'Sincronizar la defensa en el flanco de dama con un ataque demoledor en el ala de rey.',
      },
    },
  },
  {
    id: 'kid-fianchetto',
    repertoireId: 'kings-indian',
    name: 'Variante del Fianchetto',
    shortName: 'Variante del Fianchetto',
    eco: 'E68',
    character: 'Posicional, sólida y flexible',
    difficulty: 'Base',
    difficultyOrder: 2,
    previewPly: 10,
    color: 'b',
    tagline: 'Enfrenta el sólido Ag2 con ...Cbd7, ...e5 y ...c6 luchando por el centro con calma',
    plans: {
      resumenPosicion:
        'La Variante del Fianchetto (g3 y Ag2) es el antídoto posicional más respetado contra la India de Rey: el alfil de g2 protege el rey blanco y complica el ataque ...f5. Las Negras responden con la sólida formación ...Cbd7, ...e5 y ...c6 buscando juego activo en el centro.',
      estructuraPeones:
        'Estructura flexible d6-e5-c6 frente al centro blanco d4-c4-e4; las Negras mantienen la opción de cambiar ...exd4 o sostener la tensión.',
      planesBlancas: [
        'Ganar espacio central con h3, Ae3 y d5 o mantener tensión central esperando concesiones negras.',
        'Presionar la debilidad de d6 tras el cambio de peones centrales.',
        'Aprovechar la seguridad del rey bajo Ag2 para maniobrar en ambos flancos.',
      ],
      planesNegras: [
        'Activar las piezas con ...Te8, ...a5 y ...exd4 seguido de ...Cc5 apuntando al peón de e4.',
        'Controlar la casilla c5 y evitar quedar apretadas por un d5 prematuro.',
        'Buscar contrajuego dinámico sobre la columna e y la gran diagonal h8-a1.',
      ],
      transicionMedioJuego:
        'Lucha estratégica equilibrada (+0.64 Stockfish 19) ideal para jugadores posicionales que disfrutan maniobrando.',
    },
    verifiedMoves: mv([
      ['d4', 25], ['Nf6', 22], ['c4', 25], ['g6', 42], ['Nf3', 37], ['Bg7', 32],
      ['g3', 17], ['O-O', 20], ['Bg2', 23], ['d6', 42], ['O-O', 40], ['Nbd7', 45],
      ['Nc3', 34], ['e5', 47], ['e4', 60], ['c6', 53], ['h3', 57], ['Qb6', 81],
      ['Re1', 42], ['exd4', 59], ['Nxd4', 68], ['Re8', 65], ['Nc2', 70], ['Nc5', 68],
      ['b4', 70], ['Ne6', 71],
    ]),
    overrides: {
      11: {
        narracion: 'Con 6...Cbd7, las Negras preparan la ruptura ...e5 sin obstruir al peón de c7 ni al alfil de g7.',
        sentido: 'Apoyar el inminente avance ...e5 y conservar la opción de reforzar el centro con ...c6.',
        amenaza: 'Tomar su parte del centro con ...e5 y activar el caballo hacia c5 más adelante.',
        intencion: 'Plantear una lucha posicional sólida frente al fianchetto blanco de g2.',
      },
      15: {
        narracion: 'La jugada clásica 8...c6 controla d5, abre paso a ...Db6 y permite a las Negras mantener máxima elasticidad en el centro.',
        sentido: 'Impedir saltos molestos a d5 y preparar ...Te8 junto a ...exd4 o ...a5.',
        amenaza: 'Presionar d4 y b2 con ...Db6 o activar el caballo vía ...Cc5 tras cambiar en d4.',
        intencion: 'Asegurar contrajuego central fluido y evitar una posición pasiva contra Ag2.',
      },
    },
  },
  {
    id: 'kid-gligoric',
    repertoireId: 'kings-indian',
    name: 'Sistema Gligorić',
    shortName: 'Sistema Gligorić',
    eco: 'E92',
    character: 'Estratégica con columna e abierta',
    difficulty: 'Intermedio',
    difficultyOrder: 3,
    previewPly: 10,
    color: 'b',
    tagline: 'Castiga la jugada 7.Ae3 cambiando 7...exd4 y presionando el centro blanco con ...Te8 y ...c6',
    plans: {
      resumenPosicion:
        'En el Sistema Gligorić (7.Ae3), las Blancas evitan el típico cierre inmediato y vigilan el centro con precisión. Las Negras responden con la energía moderna de 7...exd4 8.Cxd4 Te8 9.f3 c6, abriendo la gran diagonal del alfil de g7 y preparando el contraataque central ...d5.',
      estructuraPeones:
        'Columna e semiabierta para las Negras y peón retrasado en d6 que las Negras pretenden liquidar rápidamente mediante la ruptura ...d5!.',
      planesBlancas: [
        'Consolidar el fuerte caballo central en d4 y defender e4 con Dd2 y f3.',
        'Evitar la ruptura liberadora ...d5 y aprovechar la ventaja espacial en el centro.',
        'Enrocar corto o largo buscando presión sobre el punto d6.',
      ],
      planesNegras: [
        'Preparar la ruptura central temática ...d5 apoyada por ...Te8, ...c6 y ...Cbd7.',
        'Mantener una intensa presión sobre e4 con la torre de e8 y el caballo hacia c5 o e5.',
        'Desatar al poderoso alfil de g7 a lo largo de toda la diagonal h8-a1.',
      ],
      transicionMedioJuego:
        'Excelente contrajuego dinámico (+0.45 Stockfish 19) con el golpe ...d5 listo para liberar toda la posición negra.',
    },
    verifiedMoves: mv([
      ['d4', 25], ['Nf6', 22], ['c4', 25], ['g6', 42], ['Nc3', 33], ['Bg7', 42],
      ['e4', 43], ['d6', 44], ['Nf3', 38], ['O-O', 40], ['Be2', 37], ['e5', 40],
      ['Be3', 38], ['exd4', 52], ['Nxd4', 65], ['Re8', 34], ['f3', 32], ['c6', 26],
      ['Bf2', 15], ['d5', 10], ['exd5', 26], ['cxd5', 26], ['O-O', 28], ['Nc6', 34],
      ['c5', 32], ['Nh5', 25],
    ]),
    overrides: {
      13: {
        narracion: 'Ante 7.Ae3, las Negras abren de inmediato la columna e y la diagonal del alfil de g7 con 7...exd4.',
        sentido: 'Impedir que las Blancas consoliden su centro sin tensión y crear un objetivo directo en e4.',
        amenaza: 'Presionar e4 de inmediato con 8...Te8 obligando a las Blancas a debilitar sus casillas con f3.',
        intencion: 'Cambiar el carácter de la partida hacia una lucha abierta favorable al alfil de g7.',
      },
      15: {
        narracion: 'Con 8...Te8, la torre negra entra en acción con ganancia de tiempo atacando directamente el peón central de e4.',
        sentido: 'Forzar 9.f3, lo cual quita la casilla f3 al caballo y deja vulnerable la diagonal a7-g1.',
        amenaza: 'Capturar en e4 o preparar inmediatamente la ruptura central ...d5.',
        intencion: 'Aumentar la iniciativa central y preparar ...c6 seguido de ...d5!.',
      },
      17: {
        narracion: 'Jugada profiláctica y agresiva a la vez (9...c6): controla d5 y b5 y prepara el golpe liberador ...d5 en la siguiente jugada.',
        sentido: 'Reforzar el avance ...d5 y dejar libre la diagonal para una eventual salida de dama por b6.',
        amenaza: 'Ejecutar ...d5 destruyendo el centro blanco y activando todas las piezas menores.',
        intencion: 'Conseguir igualdad dinámica plena antes de que las Blancas completen el enroque.',
      },
    },
  },
  {
    id: 'kid-samisch',
    repertoireId: 'kings-indian',
    name: 'Ataque Sämisch',
    shortName: 'Ataque Sämisch',
    eco: 'E81',
    character: 'Contragolpe agudo en el centro con ...c5',
    difficulty: 'Intermedio',
    difficultyOrder: 4,
    previewPly: 10,
    color: 'b',
    tagline: 'Rompe el rígido centro 5.f3 con 6...c5 y recoloca el caballo a e5 buscando actividad inmediata',
    plans: {
      resumenPosicion:
        'El Ataque Sämisch (5.f3) blinda e4 y amenaza montar un ataque feroz con Dd2, O-O-O y g4-h4. Las Negras no esperan pasivamente: golpean de inmediato el centro blanco con 6...c5!, atraen d5 y redirigen su caballo hacia e5 para lanzar contrajuego con ...e6.',
      estructuraPeones:
        'Estructura tipo Benoni tras d5 donde el peón blanco en f3 quita su casilla natural al caballo de g1 y concede casillas negras útiles a las Negras.',
      planesBlancas: [
        'Consolidar el espacio de d5 con Cg3, Ae2 y O-O o lanzar ataque directo en el ala de rey.',
        'Sostener el peón de c4 ante la presión negra sobre las casillas oscuras.',
        'Mantener el centro cerrado para restringir al alfil de g7.',
      ],
      planesNegras: [
        'Atacar la cadena central con ...e6 abriendo la columna e y la diagonal del alfil de g7.',
        'Expandirse en el flanco de dama con ...a6 y ...b5 explotando el caballo activo de e5.',
        'Vigilar la casilla c4 y aprovechar la falta de coordinación temporal de las piezas blancas del flanco de rey.',
      ],
      transicionMedioJuego:
        'Contrajuego enérgico y moderno (+0.29 Stockfish 19) que desarma los sueños de ataque del Sämisch.',
    },
    verifiedMoves: mv([
      ['d4', 25], ['Nf6', 22], ['c4', 25], ['g6', 42], ['Nc3', 33], ['Bg7', 42],
      ['e4', 43], ['d6', 44], ['f3', 26], ['O-O', 35], ['Be3', 31], ['c5', 31],
      ['Nge2', 29], ['Nc6', 22], ['d5', 0], ['Ne5', 9], ['Ng3', 28], ['e6', 20],
      ['Be2', 18], ['exd5', 18], ['cxd5', 37], ['a6', 35], ['a4', 35], ['Bd7', 26],
      ['O-O', 9], ['b5', 7],
    ]),
    overrides: {
      11: {
        narracion: 'Golpe clásico contra el Sämisch (6...c5!): aprovecha que 5.f3 retrasa el desarrollo blanco para atacar de raíz el peón de d4.',
        sentido: 'Impedir que las Blancas organicen tranquilamente Dd2 y O-O-O con un centro inamovible.',
        amenaza: 'Abrir el centro con ...cxd4 o forzar 7.d5 concediendo la casilla e5 y la diagonal al alfil de g7.',
        intencion: 'Pasar de inmediato al contraataque en el centro y el flanco de dama.',
      },
      15: {
        narracion: 'Con 8...Ce5, el caballo negro aterriza en una casilla dominante atacando c4 y obligando a las Blancas a maniobrar con Cg3.',
        sentido: 'Explotar la casilla e5 y atacar el vulnerable peón de c4 antes de abrir el centro con ...e6.',
        amenaza: 'Ganar el peón de c4 si las Blancas se descuidan, y preparar la ruptura ...e6.',
        intencion: 'Conseguir actividad excelente de piezas menores y contrajuego dinámico en ambos flancos.',
      },
    },
  },
  {
    id: 'kid-averbakh',
    repertoireId: 'kings-indian',
    name: 'Variante Averbakh',
    shortName: 'Variante Averbakh',
    eco: 'E73',
    character: 'Táctica y contragolpeadora con ...c5 y ...e6',
    difficulty: 'Avanzado',
    difficultyOrder: 5,
    previewPly: 10,
    color: 'b',
    tagline: 'Responde a 6.Ag5 con el golpe 6...c5, expulsa el alfil con ...h6 y dinamita el centro con ...e6',
    plans: {
      resumenPosicion:
        'La Variante Averbakh (5.Ae2 y 6.Ag5) busca impedir la ruptura ...e5 y clavar el juego negro. Las Negras responden exactamente donde duele: golpean el centro con 6...c5!, ganan un tiempo valioso con 7...h6 y lanzan 8...e6 aprovechando que el rey blanco sigue en el centro.',
      estructuraPeones:
        'Tensión Benoni inmediata con ...e6; tras ...exd5 cxd5, las Negras abren la columna e contra el rey blanco sin enrocar.',
      planesBlancas: [
        'Completar el desarrollo con Dd2, Cf3 y O-O antes de que el centro se abra.',
        'Aprovechar su ventaja de espacio en d5 y el control de las casillas claras.',
        'Atacar sobre el debilitado punto h6 si logran consolidar el centro.',
      ],
      planesNegras: [
        'Abrir la columna e mediante ...exd5 y presionar e4 con ...Te8.',
        'Expandirse en el flanco de dama con ...a6 y ...b5 activando el alfil de g7.',
        'Mantener alta iniciativa táctica mientras el rey blanco tarde en enrocar.',
      ],
      transicionMedioJuego:
        'Posición aguda y perfectamente igualada (+0.36 Stockfish 19) donde el contragolpe ...c5/...e6 neutraliza la Averbakh.',
    },
    verifiedMoves: mv([
      ['d4', 25], ['Nf6', 22], ['c4', 25], ['g6', 42], ['Nc3', 33], ['Bg7', 42],
      ['e4', 43], ['d6', 44], ['Be2', 48], ['O-O', 54], ['Bg5', 38], ['c5', 30],
      ['d5', 33], ['h6', 65], ['Be3', 36], ['e6', 40], ['Qd2', 40], ['exd5', 45],
      ['exd5', 25], ['Kh7', 34], ['h3', 8], ['Re8', 20], ['Bd3', -1], ['b5', -22],
      ['cxb5', -60], ['Nbd7', -43],
    ]),
    overrides: {
      11: {
        narracion: 'Como 6.Ag5 frena temporalmente ...e5, las Negras cambian de plan al vuelo y atacan el centro con 6...c5!.',
        sentido: 'Castigar la salida temprana del alfil de c1 atacando la base d4 y la diagonal del flanco de dama.',
        amenaza: 'Forzar d5 y abrir el tablero antes de que las Blancas desarrollen su caballo de g1.',
        intencion: 'Conseguir contrajuego activo tipo Benoni en excelentes condiciones de desarrollo.',
      },
      15: {
        narracion: '¡Contragolpe preciso 8...e6! Con el caballo blanco aún en g1 y el rey en e1, las Negras abren la columna e inmediatamente.',
        sentido: 'Desafiar el peón avanzado de d5 y activar la torre de f8 por la columna e.',
        amenaza: 'Cambiar ...exd5 seguido de ...Te8 presionando el peón central de e4.',
        intencion: 'Mantener la iniciativa dinámica y evitar que las Blancas consoliden su ventaja de espacio.',
      },
    },
  },
  {
    id: 'kid-four-pawns',
    repertoireId: 'kings-indian',
    name: 'Ataque de los Cuatro Peones',
    shortName: 'Ataque de los Cuatro Peones',
    eco: 'E77',
    character: 'Explosiva contra un centro sobreextendido',
    difficulty: 'Avanzado',
    difficultyOrder: 6,
    previewPly: 10,
    color: 'b',
    tagline: 'Demuele la ambiciosa falange c4-d4-e4-f4 con ...c5, ...e6 y la presión ...Te8',
    plans: {
      resumenPosicion:
        'El Ataque de los Cuatro Peones (5.f4) es el desafío más agresivo contra la India de Rey: las Blancas lanzan una marea central de cuatro peones buscando aplastar al rival. Las Negras responden con la medicina clásica: ...c5, ...e6, ...exd5 y ...Te8, convirtiendo la ambición blanca en un blanco vulnerable.',
      estructuraPeones:
        'Columna e abierta para las Negras frente a un centro blanco muy avanzado (d5-e4-f4) vulnerable a contraataques de piezas.',
      planesBlancas: [
        'Consolidar el enroque corto y lanzar la ruptura e4-e5 para abrir líneas hacia el rey negro.',
        'Sostener el peón de d5 y aprovechar la ventaja espacial en el flanco de rey.',
        'Evitar que las piezas negras se infiltren por las casillas negras debilitadas por f4.',
      ],
      planesNegras: [
        'Presionar de inmediato el peón de e4 con ...Te8, ...Ag4 y ...Cbd7.',
        'Atacar las casillas oscuras debilitadas por 5.f4 con el alfil de g7 y la ruptura ...b5.',
        'Mantener bajo vigilancia la ruptura blanca e5 y golpear si el centro blanco se extiende demasiado.',
      ],
      transicionMedioJuego:
        'Duelo táctico electrizante (+0.32 Stockfish 19) donde el centro blanco queda bajo fuego cruzado de ...Te8 y ...Ag7.',
    },
    verifiedMoves: mv([
      ['d4', 25], ['Nf6', 22], ['c4', 25], ['g6', 42], ['Nc3', 33], ['Bg7', 42],
      ['e4', 43], ['d6', 44], ['f4', 23], ['O-O', 40], ['Nf3', 47], ['c5', 43],
      ['d5', 29], ['e6', 7], ['Be2', 13], ['exd5', 13], ['cxd5', 21], ['Re8', 26],
      ['e5', 34], ['dxe5', 36], ['fxe5', 34], ['Ng4', 34], ['Bg5', -13], ['Qb6', -21],
      ['O-O', -29], ['Nxe5', -29],
    ]),
    overrides: {
      11: {
        narracion: 'Contra el masivo frente de cuatro peones, las Negras golpean sin dudar con 6...c5, desestabilizando el centro antes de que se consolide.',
        sentido: 'Empezar a socavar la estructura blanca mientras el rey rival sigue sin enrocar.',
        amenaza: 'Abrir el centro si las Blancas no definen d5 y activar el alfil de g7.',
        intencion: 'Aplicar la regla hipermoderna: atacar un centro sobreextendido con rupturas rápidas.',
      },
      17: {
        narracion: 'Jugada demoledora de desarrollo (9...Te8): coloca la torre en la columna recién abierta y ataca directamente el peón central de e4.',
        sentido: 'Aprovechar que el rey blanco sigue en e1 para crear amenazas tácticas sobre la columna e.',
        amenaza: 'Capturar en e4 si las Blancas descuidan su defensa, o jugar ...Ag4 aumentando la presión.',
        intencion: 'Demostrar que los cuatro peones blancos son más una debilidad que una fortaleza.',
      },
    },
  },
];

// ============================================================================
// 3. DEFENSA NIMZOINDIA (E20–E59)
// ============================================================================
const NIMZO_INDIAN_BLUEPRINTS: CompactLineBlueprint[] = [
  {
    id: 'nimzo-rubinstein',
    repertoireId: 'nimzo-indian',
    name: 'Sistema Rubinstein',
    shortName: 'Sistema Rubinstein',
    eco: 'E54',
    character: 'Clásica batalla posicional con peón aislado',
    difficulty: 'Base',
    difficultyOrder: 1,
    previewPly: 8,
    color: 'b',
    tagline: 'Enfrenta 4.e3 con ...O-O, ...d5 y ...c5 liquidando hacia un peón aislado fácil de bloquear',
    plans: {
      resumenPosicion:
        'El Sistema Rubinstein (4.e3) es la línea principal más clásica de la Nimzoindia. Con 4...O-O, 5...d5 y 6...c5, las Negras disputan el centro de frente y tras los cambios en c4 y d4 logran la estructura ideal contra el peón de dama aislado blanco.',
      estructuraPeones:
        'Tras 9.exd4, las Blancas quedan con peón aislado en d4 (IQP) frente a la sana estructura negra con control firme de la casilla de bloqueo d5.',
      planesBlancas: [
        'Usar las líneas abiertas y la casilla e5 para lanzar un ataque de piezas sobre el flanco de rey.',
        'Evitar simplificaciones de piezas menores para que el peón aislado de d4 no se vuelva débil.',
        'Preparar la ruptura temática d4-d5 cuando las piezas estén plenamente coordinadas.',
      ],
      planesNegras: [
        'Fianchettar el alfil en b7 (...b6, ...Ab7) y bloquear sólidamente la casilla d5.',
        'Simplificar piezas menores para transformar el peón de d4 en un objetivo vulnerable.',
        'Desarrollar con armonía ...Cc6, ...Tc8 y ...Ca5 o ...Ae7 asegurando una ventaja estructural duradera.',
      ],
      transicionMedioJuego:
        'Igualdad clásica de campeonato mundial (+0.25 Stockfish 19) con excelentes perspectivas estratégicas para las Negras.',
    },
    verifiedMoves: mv([
      ['d4', 25], ['Nf6', 22], ['c4', 25], ['e6', 14], ['Nc3', 17], ['Bb4', 19],
      ['e3', 13], ['O-O', 17], ['Bd3', 26], ['d5', 20], ['Nf3', 6], ['c5', 7],
      ['O-O', 12], ['dxc4', 23], ['Bxc4', 19], ['cxd4', 16], ['exd4', 22], ['b6', 20],
      ['Bg5', 16], ['Bb7', 23], ['Qe2', 13], ['Nbd7', 24], ['Rac1', 19], ['Bxc3', 14],
      ['bxc3', -3], ['Qc7', -2],
    ]),
    overrides: {
      5: {
        narracion: 'Jugada fundacional de la Defensa Nimzoindia (3...Ab4): clava el caballo de c3, lucha por el control absoluto de e4 y prepara un rápido enroque.',
        sentido: 'Impedir el cómodo avance e4 blanco y amenazar con dañar la estructura de peones en c3.',
        amenaza: 'Dominar la casilla e4 o doblar los peones blancos del flanco de dama si las Blancas juegan sin precisión.',
        intencion: 'Conducir la apertura hacia una lucha posicional rica donde las piezas negras brillan.',
      },
      11: {
        narracion: 'Con 6...c5, las Negras atacan el centro blanco en el instante óptimo, impidiendo que las Blancas consoliden su estructura con tranquilidad.',
        sentido: 'Disputar el control de d4 y abrir líneas para las piezas negras ya preparadas para la acción.',
        amenaza: 'Crear un peón de dama aislado blanco mediante los cambios en c4 y d4.',
        intencion: 'Alcanzar la célebre estructura Karpov-Gligorić donde la casilla d5 pertenece a las Negras.',
      },
    },
  },
  {
    id: 'nimzo-classical',
    repertoireId: 'nimzo-indian',
    name: 'Variante Clásica',
    shortName: 'Variante Clásica',
    eco: 'E32',
    character: 'Control de casillas negras y desarrollo veloz',
    difficulty: 'Base',
    difficultyOrder: 2,
    previewPly: 8,
    color: 'b',
    tagline: 'Cede la pareja de alfiles tras 4.Dc2 para dominar e4 con ...b6, ...Ab7 y ...d6',
    plans: {
      resumenPosicion:
        'La Variante Clásica (4.Dc2) defiende c3 para evitar peones doblados y conquistar la pareja de alfiles. Las Negras no temen cambiar en c3 tras 5.a3, pues ganan valiosos tiempos de desarrollo e instalan un poderoso fianchetto en b7 que frena por completo e4.',
      estructuraPeones:
        'Estructura blanca sana con pareja de alfiles contra el sólido bloque negro de casillas negras (b6-d6-e6) y control de e4.',
      planesBlancas: [
        'Abrir el centro con e4 y f3 para que su pareja de alfiles cobre vida en todo el tablero.',
        'Presionar la clavada en g5 o trasladar la dama hacia el flanco de rey.',
        'Impedir que las Negras bloqueen las casillas negras con ...Ce4 o ...c5.',
      ],
      planesNegras: [
        'Completar el desarrollo flexible con ...Cbd7, ...De7 y ...c5 o ...h6 expulsando al alfil de g5.',
        'Mantener bajo llave la casilla e4 con el alfil de b7 y el caballo de f6.',
        'Aprovechar su ventaja de desarrollo para crear contrajuego antes de que los alfiles blancos se activen.',
      ],
      transicionMedioJuego:
        'Posición sólida y moderna (+0.28 Stockfish 19) donde el control de e4 compensa plenamente la pareja de alfiles.',
    },
    verifiedMoves: mv([
      ['d4', 25], ['Nf6', 22], ['c4', 25], ['e6', 14], ['Nc3', 17], ['Bb4', 19],
      ['Qc2', 24], ['O-O', 48], ['a3', 14], ['Bxc3+', 22], ['Qxc3', 20], ['b6', 23],
      ['Bg5', 22], ['Bb7', 33], ['e3', 29], ['d6', 20], ['Ne2', 13], ['Nbd7', 5],
      ['Qc2', 2], ['c5', 6], ['Rd1', 6], ['Qe7', 17], ['Nc3', 16], ['cxd4', 7],
      ['Rxd4', 1], ['Rfd8', 10],
    ]),
    overrides: {
      9: {
        narracion: 'Las Negras cambian sin dudar en c3 (5...Axc3+): entregan la pareja de alfiles pero dejan a la dama blanca expuesta y toman ventaja de desarrollo.',
        sentido: 'Evitar retrocesos pasivos y seguir luchando por las casillas centrales con ganancia de tiempos.',
        amenaza: 'Fianchettar rápidamente ...b6 y ...Ab7 para dominar la casilla clave e4.',
        intencion: 'Conseguir un esquema compacto de casillas negras muy difícil de perforar.',
      },
      13: {
        narracion: 'Con 7...Ab7, las Negras coronan su fianchetto apuntando con rayos X a la casilla e4 y al flanco de rey blanco.',
        sentido: 'Sustituir al alfil de casillas negras ya cambiado por una nueva fuerza dominante en la gran diagonal.',
        amenaza: 'Impedir el avance e4 blanco y preparar ...Cbd7 seguido de ...c5 o ...Ce4.',
        intencion: 'Neutralizar la pareja de alfiles manteniendo la posición bien controlada.',
      },
    },
  },
  {
    id: 'nimzo-kasparov',
    repertoireId: 'nimzo-indian',
    name: 'Variante Kasparov',
    shortName: 'Variante Kasparov',
    eco: 'E21',
    character: 'Abierta y dinámica en el centro',
    difficulty: 'Intermedio',
    difficultyOrder: 3,
    previewPly: 8,
    color: 'b',
    tagline: 'Golpea 4.Cf3 inmediatamente con 4...c5 y contraataca en el centro con ...d5',
    plans: {
      resumenPosicion:
        'La Variante Kasparov (4.Cf3) evita las concesiones inmediatas de 4.Dc2 o 4.a3 y busca un juego fluido con g3 y Ag2. Las Negras responden con la energía exacta: 4...c5! seguido de ...cxd4 y ...d5, disputando cada casilla del centro con piezas activas.',
      estructuraPeones:
        'Centro abierto sin debilidades tras los cambios en d4 y d5; juego vivo de piezas menores y columnas c y d abiertas.',
      planesBlancas: [
        'Aprovechar la fuerza del alfil en g2 presionando el flanco de dama negro y la casilla c6.',
        'Colocar una torre en c1 y buscar pequeñas ventajas sobre la columna c.',
        'Mantener la coordinación de piezas sin permitir simplificaciones cómodas para las Negras.',
      ],
      planesNegras: [
        'Consolidar el activo caballo en d5 y desarrollar rápidamente ...Cc6 o ...Ad7.',
        'Cambiar el fuerte alfil blanco de g2 o neutralizar su diagonal con piezas activas.',
        'Aprovechar la seguridad del rey enrocado y la buena estructura para igualar cómodamente.',
      ],
      transicionMedioJuego:
        'Medio juego abierto y muy equilibrado (+0.25 Stockfish 19) donde las piezas negras disfrutan de plena libertad.',
    },
    verifiedMoves: mv([
      ['d4', 25], ['Nf6', 22], ['c4', 25], ['e6', 14], ['Nc3', 17], ['Bb4', 19],
      ['Nf3', 15], ['c5', 27], ['g3', 25], ['cxd4', 22], ['Nxd4', 25], ['O-O', 22],
      ['Bg2', 37], ['d5', 22], ['cxd5', 8], ['Nxd5', 19], ['Qb3', 18], ['Nc6', 18],
      ['Nxc6', 18], ['bxc6', 35], ['O-O', 41], ['Qa5', 27], ['Bd2', 27], ['Bxc3', 27],
      ['bxc3', 27], ['Ba6', 23],
    ]),
    overrides: {
      7: {
        narracion: 'Respuesta enérgica contra 4.Cf3 (4...c5!): las Negras cuestionan al instante el centro blanco antes de que el alfil de f1 salga a g2.',
        sentido: 'Impedir que las Blancas consoliden un centro cómodo y crear presión inmediata sobre d4.',
        amenaza: 'Cambiar en d4 y romper con ...d5 obteniendo un desarrollo ágil y activo.',
        intencion: 'Mantener la iniciativa dinámica en una de las líneas más modernas de la Nimzoindia.',
      },
      13: {
        narracion: '¡Ruptura central precisa 7...d5! Las Negras aprovechan la seguridad de su enroque para liquidar el centro y activar todas sus piezas.',
        sentido: 'Desafiar el control blanco sobre el centro y abrir líneas para el alfil de c8 y las torres.',
        amenaza: 'Tomar en c3 tras los cambios en d5 o centralizar el caballo en una casilla fuerte.',
        intencion: 'Alcanzar igualdad completa mediante juego activo de piezas.',
      },
    },
  },
  {
    id: 'nimzo-hubner',
    repertoireId: 'nimzo-indian',
    name: 'Sistema Hübner',
    shortName: 'Sistema Hübner',
    eco: 'E41',
    character: 'Bloqueo estratégico magistral',
    difficulty: 'Intermedio',
    difficultyOrder: 4,
    previewPly: 10,
    color: 'b',
    tagline: 'Dobla los peones blancos en c3 y bloquea el centro con ...d6 y ...e5 paralizando los alfiles',
    plans: {
      resumenPosicion:
        'El Sistema Hübner es una obra maestra de estrategia nimzoindia: las Negras doblan voluntariamente los peones blancos con ...Axc3+ y fijan inmediatamente el centro en casillas oscuras con ...d6 y ...e5, dejando al alfil blanco de d3 chocando contra un muro.',
      estructuraPeones:
        'Peones doblados blancos en c3/c4 y centro cerrado d4-e4 frente a la estructura compacta negra c5-d6-e5.',
      planesBlancas: [
        'Abrir la posición en el flanco de rey con f4 o buscar dinamismo con d5 y g3.',
        'Activar el alfil de casillas negras mediante Aa3 presionando d6 y c5.',
        'Evitar que el peón de c4 quede inmóvil y expuesto al ataque de las piezas negras.',
      ],
      planesNegras: [
        'Atacar sin descanso el peón doblado de c4 mediante ...b6, ...Aa6 y ...Ca5.',
        'Mantener el centro cerrado si las Blancas no rompen, privando de diagonales a la pareja de alfiles.',
        'Enrocar corto o mantener flexibilidad con el rey según el ritmo del ataque blanco f4.',
      ],
      transicionMedioJuego:
        'Batalla posicional apasionante (+0.31 Stockfish 19) donde el bloqueo de casillas negras brilla con luz propia.',
    },
    verifiedMoves: mv([
      ['d4', 25], ['Nf6', 22], ['c4', 25], ['e6', 14], ['Nc3', 17], ['Bb4', 19],
      ['e3', 13], ['c5', 18], ['Bd3', 23], ['Nc6', 25], ['Nf3', 16], ['Bxc3+', 30],
      ['bxc3', 23], ['d6', 40], ['e4', 27], ['e5', 40], ['d5', 23], ['Ne7', 20],
      ['Nh4', 4], ['h6', 23], ['f4', 20], ['Ng6', 11], ['Nxg6', 12], ['fxg6', 12],
      ['O-O', 7], ['O-O', 7],
    ]),
    overrides: {
      11: {
        narracion: 'Decisión estratégica pura del Sistema Hübner (6...Axc3+): las Negras infligen peones doblados definitivos en la columna c.',
        sentido: 'Crear un objetivo fijo en c4 que absorberá la atención de las piezas blancas toda la partida.',
        amenaza: 'Bloquear el centro con ...d6 y ...e5 y luego cercar el peón de c4 con ...b6, ...Aa6 y ...Ca5.',
        intencion: 'Cambiar la pareja de alfiles por una ventaja estructural duradera en el flanco de dama.',
      },
      15: {
        narracion: 'Con 8...e5, las Negras frenan en seco la expansión e4-e5 blanca y fijan el centro en casillas negras.',
        sentido: 'Bloquear el tablero para que los caballos negros sean tan fuertes como los alfiles blancos.',
        amenaza: 'Forzar 9.d5 para saltar con ...Ce7 o preparar el asedio temático sobre c4.',
        intencion: 'Consolidar la fortaleza Hübner y luchar por una ventaja posicional a largo plazo.',
      },
    },
  },
  {
    id: 'nimzo-samisch',
    repertoireId: 'nimzo-indian',
    name: 'Variante Sämisch',
    shortName: 'Variante Sämisch',
    eco: 'E28',
    character: 'Asedio clásico al peón doblado de c4',
    difficulty: 'Avanzado',
    difficultyOrder: 5,
    previewPly: 8,
    color: 'b',
    tagline: 'Castiga la ambiciosa 4.a3 cercando el peón de c4 con ...c5, ...Cc6, ...b6 y ...Aa6',
    plans: {
      resumenPosicion:
        'En la Variante Sämisch (4.a3 Axc3+ 5.bxc3), las Blancas aceptan de inmediato peones doblados a cambio de la pareja de alfiles y un gran centro potencial con f3 y e4. Las Negras responden con la receta clásica de Nimzowitsch: ...c5, ...Cc6, ...O-O y ...b6 preparando ...Aa6 y ...Ca5.',
      estructuraPeones:
        'Peones doblados blancos en c3 y c4 frente a la estructura impecable negra c5-d6/d7-e6; el peón de c4 es el eje de la lucha.',
      planesBlancas: [
        'Construir el centro f3 y e4 para lanzar un ataque demoledor en el flanco de rey.',
        'Liberar el peón de c4 con e4-e5 o defenderlo indirectamente con juego táctico en el ala de rey.',
        'Aprovechar los dos alfiles si el centro llega a abrirse.',
      ],
      planesNegras: [
        'Completar el asedio sobre c4 con ...Aa6, ...Ca5 y ...Tc8 o ...Ce8-d6.',
        'Frenar la avalancha central blanca golpeando con ...d5 o bloqueando en casillas negras.',
        'Ganar el peón de c4 o atar permanentemente a las piezas blancas a su defensa.',
      ],
      transicionMedioJuego:
        'Clásico duelo estratégico completamente igualado (+0.12 Stockfish 19) entre el ataque blanco y el cerco negro a c4.',
    },
    verifiedMoves: mv([
      ['d4', 25], ['Nf6', 22], ['c4', 25], ['e6', 14], ['Nc3', 17], ['Bb4', 19],
      ['a3', 14], ['Bxc3+', 3], ['bxc3', 8], ['c5', 11], ['e3', 11], ['Nc6', 25],
      ['Bd3', 31], ['O-O', 23], ['Ne2', 31], ['b6', 15], ['e4', -3], ['Ne8', -6],
      ['O-O', 2], ['Ba6', 2], ['f4', 14], ['f5', 17], ['exf5', -9], ['exf5', -4],
      ['dxc5', -5], ['bxc5', 12],
    ]),
    overrides: {
      9: {
        narracion: 'Inmediatamente tras los peones doblados, 5...c5 fija la debilidad blanca en c4 impidiendo que las Blancas avancen c4-c5.',
        sentido: 'Inmovilizar el complejo de peones doblados blancos y ganar control sobre d4.',
        amenaza: 'Atacar el peón fijo de c4 con la maniobra clásica ...Cc6, ...b6, ...Aa6 y ...Ca5.',
        intencion: 'Demostrar la vulnerabilidad estructural de la Variante Sämisch desde la jugada 5.',
      },
      15: {
        narracion: 'Con 8...b6, las Negras abren la diagonal a6-f1 para instalar el alfil en a6 y comenzar el asedio directo sobre el peón de c4.',
        sentido: 'Activar el alfil de casillas claras sobre el punto más débil de la formación blanca.',
        amenaza: 'Seguir con ...Aa6 y ...Ca5 ganando el peón de c4 o forzando concesiones tácticas.',
        intencion: 'Tomar la iniciativa en el flanco de dama antes de que las Blancas lancen e4 y f4.',
      },
    },
  },
  {
    id: 'nimzo-kmoch',
    repertoireId: 'nimzo-indian',
    name: 'Variante Kmoch',
    shortName: 'Variante Kmoch',
    eco: 'E20',
    character: 'Táctica y contragolpeadora contra 4.f3',
    difficulty: 'Avanzado',
    difficultyOrder: 6,
    previewPly: 8,
    color: 'b',
    tagline: 'Castiga la jugada 4.f3 golpeando el centro con ...d5, ...c5 y la salida activa ...Da5',
    plans: {
      resumenPosicion:
        'La Variante Kmoch (4.f3) busca imponer el avance e4 a toda costa, descuidando el desarrollo del flanco de rey. Las Negras responden con extrema energía: golpean al instante con 4...d5, doblan los peones en c3, rompen con 6...c5 y activan 8...Da5 atacando simultáneamente c3 y c5.',
      estructuraPeones:
        'Flanco de dama blanco fracturado (peones aislados en a3, c3 y c5) contra la posición limpia y muy dinámica de las Negras.',
      planesBlancas: [
        'Defender c3 con Dd4 o Ad2 y tratar de justificar el centro con e4.',
        'Aprovechar su pareja de alfiles una vez que logren completar el desarrollo y enrocar.',
        'Conservar el peón extra de c5 si las Negras no logran recuperarlo con comodidad.',
      ],
      planesNegras: [
        'Recuperar el peón en c5 o c3 con excelente actividad de piezas mayores y menores.',
        'Castigar el retraso de desarrollo blanco aprovechando que 4.f3 quitó la casilla f3 al caballo.',
        'Completar el desarrollo con ...O-O, ...Cd7 y ...Tc8 dominando las columnas abiertas.',
      ],
      transicionMedioJuego:
        'Contrajuego táctico brillante (+0.18 Stockfish 19) que expone el coste de desarrollo de 4.f3.',
    },
    verifiedMoves: mv([
      ['d4', 25], ['Nf6', 22], ['c4', 25], ['e6', 14], ['Nc3', 17], ['Bb4', 19],
      ['f3', -13], ['d5', 4], ['a3', -6], ['Bxc3+', -3], ['bxc3', -6], ['c5', 3],
      ['cxd5', 34], ['Nxd5', 34], ['dxc5', 31], ['Qa5', 24], ['e4', 27], ['Ne7', 33],
      ['Be3', 31], ['O-O', 33], ['Qb3', 31], ['Qc7', 48], ['Bb5', 31], ['Nec6', 6],
      ['Ne2', 8], ['Na5', 8],
    ]),
    overrides: {
      7: {
        narracion: 'Antídoto inmediato contra 4.f3: 4...d5 impide e4 y abre la lucha central mientras las piezas blancas del flanco de rey siguen dormidas.',
        sentido: 'Luchar por el centro antes de que las Blancas consoliden su proyecto e4.',
        amenaza: 'Golpear la estructura blanca con ...c5 y explotar la debilitada diagonal e1-h4.',
        intencion: 'Obligar a las Blancas a justificar su ambiciosa jugada 4.f3 en una posición abierta.',
      },
      15: {
        narracion: 'Con 8...Da5, las Negras atacan al mismo tiempo los peones débiles de c3 y c5, manteniendo una presión táctica constante.',
        sentido: 'Explotar la fractura del flanco de dama blanco con una salida de dama muy activa.',
        amenaza: 'Capturar en c3 con jaque o recuperar en c5 con ventaja posicional.',
        intencion: 'Forzar a las Blancas a defenderse pasivamente mientras las Negras enrocan y dominan el tablero.',
      },
    },
  },
];

// ============================================================================
// 4. DEFENSA ESCANDINAVA (B01)
// ============================================================================
const SCANDINAVIAN_BLUEPRINTS: CompactLineBlueprint[] = [
  {
    id: 'scand-classical',
    repertoireId: 'scandinavian',
    name: 'Variante Clásica',
    shortName: 'Variante Clásica',
    eco: 'B01',
    character: 'Sólida y estructurada con ...Da5',
    difficulty: 'Base',
    difficultyOrder: 1,
    previewPly: 8,
    color: 'b',
    tagline: 'Retira la dama a a5, instala el muro ...c6/...e6 con ...Af5 y clava el caballo con ...Ab4',
    plans: {
      resumenPosicion:
        'La Variante Clásica (3...Da5) es el estandarte histórico de la Escandinava. Al retirar la dama a a5, las Negras clavan potencialmente el caballo de c3, construyen la sólida muralla tipo Caro-Kann (...c6, ...e6, ...Af5) y desarrollan todas sus piezas sin debilidades.',
      estructuraPeones:
        'Estructura rocosa negra c6-e6 con alfil de casillas claras fuera de la cadena en f5, frente al centro blanco d4.',
      planesBlancas: [
        'Aprovechar los tiempos ganados sobre la dama negra con Ad2, Ce5 o O-O-O.',
        'Lanzar un ataque directo en el centro con d5 o en el ala de rey con Ce5 y g4.',
        'Crear descubiertas peligrosas con Cd5 si las Negras descuidan la columna d o la dama en a5.',
      ],
      planesNegras: [
        'Completar el desarrollo con ...Cbd7 y ...O-O o ...O-O-O logrando una fortaleza muy sólida.',
        'Mantener la dama segura en c7 cuando las Blancas amenacen descubiertas con Cd5.',
        'Cambiar el fuerte alfil blanco de c4 y buscar un final estructuralmente sano.',
      ],
      transicionMedioJuego:
        'Estructura tipo Caro-Kann muy fiable (+0.41 Stockfish 19) donde el alfil de f5 y la solidez central protegen a las Negras.',
    },
    verifiedMoves: mv([
      ['e4', 32], ['d5', 70], ['exd5', 65], ['Qxd5', 69], ['Nc3', 67], ['Qa5', 77],
      ['d4', 70], ['Nf6', 66], ['Nf3', 70], ['c6', 56], ['Bc4', 60], ['Bf5', 63],
      ['Bd2', 47], ['e6', 49], ['Qe2', 43], ['Bb4', 35], ['O-O-O', 30], ['Nbd7', 43],
      ['a3', 33], ['Bxc3', 31], ['Bxc3', 47], ['Qc7', 40], ['Ne5', 43], ['Nxe5', 45],
      ['dxe5', 45], ['Nd5', 47],
    ]),
    overrides: {
      5: {
        narracion: 'Retirada clásica 3...Da5: la dama sale del ataque de Cc3 manteniéndose activa en la quinta fila y vigilando el centro.',
        sentido: 'Conservar actividad de la dama mientras se prepara el desarrollo rápido de las piezas menores.',
        amenaza: 'Montar una sólida estructura ...Cf6, ...c6, ...Af5 y ...e6 sin debilidades.',
        intencion: 'Conducir la partida a una fortaleza posicional donde las Blancas tendrán difícil abrir brecha.',
      },
      11: {
        narracion: 'Con 6...Af5, las Negras sacan su alfil de casillas claras fuera de la cadena de peones antes de jugar ...e6.',
        sentido: 'Garantizar que el alfil de c8 sea una pieza activa que controle la diagonal h7-b1.',
        amenaza: 'Completar el desarrollo armónico con ...e6, ...Ab4 y ...Cbd7.',
        intencion: 'Evitar cualquier pasividad y controlar la casilla e4 con piezas menores bien ubicadas.',
      },
      15: {
        narracion: 'Con 8...Ab4, las Negras activan su alfil de casillas negras, clavan el caballo de c3 y preparan el enroque corto inmediato.',
        sentido: 'Neutralizar cualquier descubierta peligrosa con Cd5 y acelerar la seguridad del rey.',
        amenaza: 'Enrocar en la siguiente jugada dejando las torres conectadas y la dama lista para regresar a c7.',
        intencion: 'Consolidar completamente la posición entrando en un medio juego sólido y equilibrado.',
      },
    },
  },
  {
    id: 'scand-modern-qd6',
    repertoireId: 'scandinavian',
    name: 'Variante Moderna Dama d6',
    shortName: 'Variante Moderna Dama d6',
    eco: 'B01',
    character: 'Sólida y moderna de élite',
    difficulty: 'Base',
    difficultyOrder: 2,
    previewPly: 8,
    color: 'b',
    tagline: 'Coloca la dama en d6 para controlar e5, evita descubiertas y enroca rápido con ...c6 y ...Af5',
    plans: {
      resumenPosicion:
        'Popularizada por grandes maestros como Sergei Tiviakov y Magnus Carlsen, la moderna 3...Dd6 evita las descubiertas de Ad2 contra Da5, mantiene control directo sobre e5 y permite construir un esquema compacto con ...c6, ...Af5, ...e6 y ...Ae7.',
      estructuraPeones:
        'Muro limpio c6-e6 con el alfil desarrollado en f5 y control central desde d6 frente al esquema blanco con fianchetto en g2.',
      planesBlancas: [
        'Presionar la casilla d6 con Af4 o Ce5 buscando incomodar a la dama negra.',
        'Activar el alfil de g2 a lo largo de la gran diagonal y preparar d5 o c4.',
        'Ganar espacio en el flanco de dama con a3 y b4.',
      ],
      planesNegras: [
        'Enrocar corto con rapidez y recolocar la dama a c7 o d8 cuando las Blancas jueguen Af4.',
        'Desarrollar el caballo por d7 y disputar las columnas centrales con ...Tad8 y ...Tfe8.',
        'Mantener una estructura sin fisuras y contragolpear con ...e5 o ...c5 en el momento oportuno.',
      ],
      transicionMedioJuego:
        'Posición muy resistente y práctica (+0.79 Stockfish 19) ideal para jugadores que buscan esquemas claros sin sobresaltos.',
    },
    verifiedMoves: mv([
      ['e4', 32], ['d5', 70], ['exd5', 65], ['Qxd5', 69], ['Nc3', 67], ['Qd6', 89],
      ['d4', 68], ['Nf6', 75], ['Nf3', 53], ['c6', 76], ['g3', 67], ['Bf5', 69],
      ['Bg2', 78], ['e6', 72], ['O-O', 51], ['Be7', 70], ['Bf4', 41], ['Qd8', 48],
      ['Nh4', 48], ['Bg4', 43], ['Qd3', 21], ['h6', 22], ['Bd2', 27], ['O-O', 24],
      ['Rae1', 46], ['Na6', 46],
    ]),
    overrides: {
      5: {
        narracion: 'La retirada moderna 3...Dd6 mantiene la dama centralizada controlando e5 y esquiva las típicas tácticas sobre la diagonal a5-e1.',
        sentido: 'Conservar una dama flexible cerca del centro sin exponerla a ataques de flanco de dama.',
        amenaza: 'Desarrollar con máxima limpieza ...Cf6, ...c6, ...Af5 y ...e6.',
        intencion: 'Conseguir una posición súper sólida y fácil de jugar en el medio juego.',
      },
      11: {
        narracion: 'Con 6...Af5, las Negras sacan de inmediato su alfil de casillas claras para controlar e4 y completar la estructura antes de jugar ...e6.',
        sentido: 'Activar el alfil antes de cerrar su diagonal y vigilar la posible maniobra blanca Af4.',
        amenaza: 'Seguir con ...e6, ...Ae7 y ...O-O logrando un desarrollo armónico sin puntos débiles.',
        intencion: 'Neutralizar la presión del alfil blanco de g2 y asegurar una defensa impenetrable.',
      },
    },
  },
  {
    id: 'scand-qd8',
    repertoireId: 'scandinavian',
    name: 'Retirada Sólida',
    shortName: 'Retirada Sólida',
    eco: 'B01',
    character: 'Pragmática y libre de objetivos tácticos',
    difficulty: 'Intermedio',
    difficultyOrder: 3,
    previewPly: 6,
    color: 'b',
    tagline: 'Regresa la dama a d8 sin dejar objetivos, cambia el alfil por el caballo de f3 y construye una roca',
    plans: {
      resumenPosicion:
        'La Retirada Sólida (3...Dd8) es una especialidad moderna usada incluso en la élite mundial. Las Negras renuncian a mantener la dama expuesta para que las Blancas no ganen ni un solo tiempo más, cambian en f3 tras ...Ag4 y levantan una fortaleza en casillas claras (...c6, ...e6, ...Cd7).',
      estructuraPeones:
        'Sólida estructura de peones en casillas claras (c6-e6) tras cambiar el alfil de c8 por el caballo blanco de f3.',
      planesBlancas: [
        'Aprovechar su pareja de alfiles y ventaja de desarrollo con Ad3, O-O-O y ataque en el ala de rey.',
        'Abrir el centro con d5 para que los alfiles dominen las diagonales abiertas.',
        'Evitar simplificaciones prematuras manteniendo piezas en el tablero.',
      ],
      planesNegras: [
        'Completar el desarrollo con ...Cbd7, ...Ad6 o ...Ae7, ...O-O y ...Dc7.',
        'Mantener el centro firme sin crear debilidades en el enroque para neutralizar la pareja de alfiles.',
        'Preparar las rupturas liberadoras ...e5 o ...c5 una vez terminado el desarrollo.',
      ],
      transicionMedioJuego:
        'Fortaleza práctica muy difícil de derribar (+0.66 Stockfish 19) donde las Negras juegan sin ningún objetivo táctico expuesto.',
    },
    verifiedMoves: mv([
      ['e4', 32], ['d5', 70], ['exd5', 65], ['Qxd5', 69], ['Nc3', 67], ['Qd8', 70],
      ['d4', 67], ['Nf6', 68], ['Nf3', 62], ['Bg4', 105], ['h3', 119], ['Bxf3', 98],
      ['Qxf3', 101], ['c6', 106], ['Be3', 65], ['e6', 75], ['Bd3', 75], ['Nbd7', 90],
      ['O-O', 60], ['Bd6', 66], ['Rad1', 59], ['O-O', 69], ['Rfe1', 69], ['Re8', 71],
      ['Bc1', 70], ['h6', 65],
    ]),
    overrides: {
      5: {
        narracion: 'Con la pragmática 3...Dd8, las Negras retiran la dama a casa de inmediato: se acabaron los ataques con ganancia de tiempo para las Blancas.',
        sentido: 'Priorizar la seguridad absoluta de la dama y alcanzar una estructura tipo Caro-Kann sin complicaciones tácticas.',
        amenaza: 'Desarrollar con calma ...Cf6, ...Ag4, ...c6 y ...e6 sin ofrecer objetivos.',
        intencion: 'Conducir la partida a una lucha estratégica pura donde la solidez negra brilla.',
      },
      11: {
        narracion: 'Las Negras cambian en f3 (6...Axf3), deshaciéndose de su alfil de casillas claras para poner todos sus peones en casillas claras sin remordimientos.',
        sentido: 'Eliminar un defensor de d4 y facilitar el bloque defensivo ...c6, ...e6, ...Cbd7 y ...Ae7.',
        amenaza: 'Consolidar una posición irrompible y neutralizar el centro blanco con ...c6 y ...e6.',
        intencion: 'Construir una fortaleza de casillas negras y buscar el empate posicional o el contragolpe tardío.',
      },
    },
  },
  {
    id: 'scand-marshall-nf6',
    repertoireId: 'scandinavian',
    name: 'Variante del Caballo',
    shortName: 'Variante del Caballo',
    eco: 'B01',
    character: 'Hipermoderna con fianchetto contra d4',
    difficulty: 'Intermedio',
    difficultyOrder: 4,
    previewPly: 6,
    color: 'b',
    tagline: 'Evita sacar la dama con 2...Cf6, retoma con caballo y ataca d4 con el fianchetto ...Ag7',
    plans: {
      resumenPosicion:
        'Con 2...Cf6 (Variante Moderna o del Caballo), las Negras se niegan a exponer su dama en el centro. Tras 3.d4 Cxd5, optan por un dinámico esquema tipo Grünfeld con ...g6, ...Ag7, ...O-O, ...Cb6 y ...Cc6 apuntando toda su artillería sobre el peón blanco de d4.',
      estructuraPeones:
        'Centro amplio blanco c4-d4 frente a la estructura hipermoderna negra con fianchetto en g7 y presión directa sobre d4.',
      planesBlancas: [
        'Sostener el centro d4 con Ae3, Dd2 y h3 antes de avanzar d5 ganando espacio.',
        'Aprovechar su ventaja territorial en el centro y restringir las piezas negras.',
        'Cambiar el fuerte alfil de g7 mediante Ah6 si surge la oportunidad.',
      ],
      planesNegras: [
        'Acumular presión máxima sobre d4 con ...Ag7, ...Cc6 y ...Ag4 eliminando al defensor f3.',
        'Atacar el centro blanco con ...e5 si las Blancas retrasan d5.',
        'Activar las torres en d8 o e8 aprovechando el desarrollo veloz del flanco de rey.',
      ],
      transicionMedioJuego:
        'Posición viva estilo Grünfeld (+0.98 Stockfish 19) con ataque directo de piezas sobre el centro blanco d4.',
    },
    verifiedMoves: mv([
      ['e4', 32], ['d5', 70], ['exd5', 65], ['Nf6', 59], ['d4', 66], ['Nxd5', 65],
      ['Nf3', 60], ['g6', 82], ['Be2', 54], ['Bg7', 54], ['O-O', 54], ['O-O', 77],
      ['c4', 63], ['Nb6', 56], ['Nc3', 67], ['Nc6', 116], ['d5', 92], ['Ne5', 102],
      ['Nxe5', 107], ['Bxe5', 101], ['Bh6', 75], ['Re8', 75], ['Qd2', 34], ['e6', 48],
      ['Rad1', 31], ['exd5', 35],
    ]),
    overrides: {
      3: {
        narracion: 'En lugar de sacar la dama, 2...Cf6 desarrolla una pieza menor con ritmo rápido y promete juego dinámico sin pérdidas de tiempo.',
        sentido: 'Recuperar el peón de d5 con caballo o pasar a gambitos tácticos si las Blancas intentan aferrarse al peón con 3.c4.',
        amenaza: 'Retomar ...Cxd5 y desplegar un esquema hipermoderno contra el centro blanco.',
        intencion: 'Conseguir juego rápido de piezas evitando las líneas tranquilas de la Escandinava clásica.',
      },
      15: {
        narracion: 'Con 8...Cc6, las Negras lanzan presión directa sobre el peón de d4 combinando el alfil de g7 con el caballo de dama.',
        sentido: 'Forzar a las Blancas a defender d4 con Ae3 o avanzar d5 cediendo casillas negras.',
        amenaza: 'Seguir con ...Ag4 aumentando la presión sobre f3 y d4, o golpear con ...e5.',
        intencion: 'Aplicar la estrategia hipermoderna clásica: provocar un centro grande para atacarlo con piezas.',
      },
    },
  },
  {
    id: 'scand-icelandic',
    repertoireId: 'scandinavian',
    name: 'Gambito Islandés',
    shortName: 'Gambito Islandés',
    eco: 'B01',
    character: 'Gambito táctico veloz y agresivo',
    difficulty: 'Avanzado',
    difficultyOrder: 5,
    previewPly: 8,
    color: 'b',
    tagline: 'Sacrifica un peón con 3...e6 para desatar ...Axe6, ...Ab4+ y ataque fulminante por la columna e',
    plans: {
      resumenPosicion:
        'Cuando las Blancas intentan conservar el peón con 3.c4, el Gambito Islandés (3...e6! 4.dxe6 Axe6) responde entregando el peón definitivamente a cambio de un desarrollo explosivo: ...Cc6, ...Ab4+, ...De7 y ...O-O-O con enorme presión táctica sobre el rey blanco.',
      estructuraPeones:
        'Las Negras entregan un peón pero abren la columna e y la diagonal del alfil de e6, dejando al centro blanco d4 bajo presión inmediata.',
      planesBlancas: [
        'Completar el desarrollo del flanco de rey con Ae2 y O-O para consolidar el peón extra.',
        'Neutralizar la clavada sobre c3 con Ae3 y buscar cambios de piezas que alivien la iniciativa negra.',
        'Defender cuidadosamente d4 y las casillas centrales antes de pasar al contraataque.',
      ],
      planesNegras: [
        'Enrocar largo (...O-O-O) metiendo de golpe la torre en la columna d contra el peón de d4.',
        'Mantener el rey blanco atrapado en el centro con ...Ag4 y presión constante en la columna e.',
        'Buscar sacrificios tácticos en d4 o c3 antes de que las Blancas logren enrocar.',
      ],
      transicionMedioJuego:
        'Gambito de gran peligro práctico (+1.23 Stockfish 19) donde el menor descuido blanco se paga con un ataque demoledor.',
    },
    verifiedMoves: mv([
      ['e4', 32], ['d5', 70], ['exd5', 65], ['Nf6', 59], ['c4', 13], ['e6', 58],
      ['dxe6', 41], ['Bxe6', 35], ['Nf3', 41], ['Nc6', 55], ['d4', 85], ['Bb4+', 80],
      ['Nc3', 85], ['Qe7', 128], ['Be3', 159], ['O-O-O', 186], ['Bd3', 190], ['Bg4', 190],
      ['a3', 188], ['Bxc3+', 181], ['bxc3', 187], ['Ne4', 177], ['h3', 166], ['Bh5', 188],
      ['O-O', 188], ['Nxc3', 198],
    ]),
    overrides: {
      5: {
        narracion: '¡Gambito Islandés en marcha (3...e6)! Las Negras entregan un peón sin pestañear para abrir líneas y adelantarse masivamente en desarrollo.',
        sentido: 'Castigar 3.c4 abriendo diagonales y la columna e mientras las Blancas solo han movido peones.',
        amenaza: 'Recapturar ...Axe6 y desplegar una tormenta de piezas con ...Cc6, ...Ab4+ y ...De7.',
        intencion: 'Tomar una iniciativa táctica inmediata que ponga a prueba la defensa del rey blanco.',
      },
      13: {
        narracion: 'Con 7...De7, las Negras alinean la dama contra el rey blanco en la columna e y preparan un peligroso enroque largo (...O-O-O).',
        sentido: 'Crear rayos X mortales sobre e1 y amenazar descubiertas con ...Ag4 o ...Axc4.',
        amenaza: 'Jugar ...O-O-O incorporando la torre de a8 directo contra d4 y el rey rival.',
        intencion: 'Sostener una presión asfixiante antes de que las Blancas consigan consolidar su peón extra.',
      },
    },
  },
  {
    id: 'scand-portuguese',
    repertoireId: 'scandinavian',
    name: 'Gambito Portugués',
    shortName: 'Gambito Portugués',
    eco: 'B01',
    character: 'Táctica y provocadora en casillas negras',
    difficulty: 'Avanzado',
    difficultyOrder: 6,
    previewPly: 8,
    color: 'b',
    tagline: 'Sorprende con 3...Ag4 provocando 4.f3 para golpear las casillas debilitadas con ...e6',
    plans: {
      resumenPosicion:
        'El Gambito Portugués (3.d4 Ag4!) es un arma táctica muy incisiva: las Negras ignoran el peón de d5 para clavar o provocar 4.f3, debilitando la diagonal del rey blanco, y luego abren líneas rápidamente con ...Cbd7 y ...e6 para atacar un rey blanco incómodo.',
      estructuraPeones:
        'Peón blanco en f3 que debilita las casillas claras y retrasa el desarrollo del flanco de rey blanco; las Negras entregan un peón por gran actividad.',
      planesBlancas: [
        'Sostener el peón de ventaja consolidando con Ce2, Cbc3 y O-O.',
        'Cambiar piezas menores para apagar la iniciativa negra y llegar a un final ganado.',
        'Proteger las casillas debilitadas por 4.f3 y el punto d4.',
      ],
      planesNegras: [
        'Desarrollar a toda velocidad con ...Ad6 o ...Ab4+, ...O-O y ...Te8 presionando el rey blanco.',
        'Atacar el peón de d4 con ...c6 o ...Cb6 para abrir aún más el tablero.',
        'Explotar las debilidades creadas por 4.f3 en la diagonal a7-g1 y e1-h4.',
      ],
      transicionMedioJuego:
        'Compensación dinámica real y juego muy entretenido (+0.59 Stockfish 19) gracias al desarrollo rapidísimo negro.',
    },
    verifiedMoves: mv([
      ['e4', 32], ['d5', 70], ['exd5', 65], ['Nf6', 59], ['d4', 66], ['Bg4', 101],
      ['f3', 95], ['Bf5', 74], ['Bb5+', 65], ['Nbd7', 72], ['c4', 47], ['e6', 56],
      ['dxe6', 54], ['Bxe6', 45], ['d5', 50], ['Bf5', 61], ['Nc3', 59], ['Bc5', 84],
      ['Qe2+', 84], ['Qe7', 82], ['Bf4', 41], ['O-O-O', 43], ['O-O-O', 43], ['Rhe8', 51],
      ['Qxe7', 46], ['Rxe7', 44],
    ]),
    overrides: {
      5: {
        narracion: '¡El toque venenoso del Gambito Portugués (3...Ag4)! En vez de retomar en d5, las Negras desarrollan atacando la dama y provocando debilidades.',
        sentido: 'Obligar a las Blancas a elegir entre ceder desarrollo o debilitar su flanco de rey con 4.f3.',
        amenaza: 'Atacar la estructura blanca con rápido despliegue de piezas menores.',
        intencion: 'Sacar a las Blancas de su zona de confort con un gambito moderno y muy peligroso.',
      },
      11: {
        narracion: 'Con 6...e6, las Negras rematan el espíritu del gambito: abren la columna e y la diagonal del alfil de f8 mientras el flanco de rey blanco está sin desarrollar.',
        sentido: 'Dinamitar el centro de peones blancos aprovechando que 4.f3 dejó sin su mejor casilla al caballo de g1.',
        amenaza: 'Recapturar ...Axe6 y seguir con ...Ab4+ o ...c6 atacando la estructura blanca.',
        intencion: 'Conseguir excelente compensación dinámica y ataque directo contra el rey blanco.',
      },
    },
  },
];

// ============================================================================
// 5. DEFENSA PETROV (RUSA) (C42–C43)
// ============================================================================
const PETROV_BLUEPRINTS: CompactLineBlueprint[] = [
  {
    id: 'petrov-classical',
    repertoireId: 'petrov',
    name: 'Variante Clásica',
    shortName: 'Variante Clásica',
    eco: 'C42',
    character: 'Clásica, limpia y ultra sólida',
    difficulty: 'Base',
    difficultyOrder: 1,
    previewPly: 10,
    color: 'b',
    tagline: 'Devuelve el peón con 3...d6, ocupa e4 y neutraliza el alfil de d3 con ...Cc6 y ...Cb4',
    plans: {
      resumenPosicion:
        'La Variante Clásica de la Petrov (3.Cxe5 d6 4.Cf3 Cxe4 5.d4 d5 6.Ad3 Cc6) es el muro de granito de los campeonatos mundiales. Las Negras nunca copian 3...Cxe4??, sino que primero expulsan al caballo blanco con 3...d6, estabilizan el centro con ...d5 y desactivan el peligroso alfil de d3 saltando con ...Cb4.',
      estructuraPeones:
        'Estructura simétrica y abierta en la columna e con peón negro fuerte en d5 apoyando al caballo centralizado de e4.',
      planesBlancas: [
        'Presionar la columna e con Te1 y golpear el centro con c4 para crear debilidades en d5.',
        'Conservar el alfil de casillas claras retirándolo a f1 o a4 tras ...Cb4.',
        'Mantener iniciativa en la columna e aprovechando la salida de salida blanca.',
      ],
      planesNegras: [
        'Eliminar el peligroso alfil blanco de d3 con ...Cxd3 y completar el enroque corto (...O-O).',
        'Sostener el puesto avanzado de e4 y responder a Te1 con ...Af5 o ...Cf6 sólido.',
        'Simplificar oportunamente hacia un medio juego o final totalmente igualado.',
      ],
      transicionMedioJuego:
        'Solidez de campeonato mundial (+0.45 Stockfish 19) donde el salto ...Cb4 elimina las opciones de ataque blanco.',
    },
    verifiedMoves: mv([
      ['e4', 32], ['e5', 20], ['Nf3', 24], ['Nf6', 47], ['Nxe5', 46], ['d6', 39],
      ['Nf3', 36], ['Nxe4', 43], ['d4', 39], ['d5', 42], ['Bd3', 34], ['Nc6', 37],
      ['O-O', 43], ['Be7', 36], ['c4', 37], ['Nb4', 33], ['Be2', 47], ['O-O', 50],
      ['Nc3', 50], ['Bf5', 45], ['a3', 39], ['Nxc3', 33], ['bxc3', 32], ['Nc6', 42],
      ['Re1', 29], ['Re8', 49],
    ]),
    overrides: {
      5: {
        narracion: 'Jugada obligatoria y vital de la Petrov (3...d6): jamás hay que copiar 3...Cxe4?? porque 4.De2 ganaría material. Primero se expulsa al caballo blanco.',
        sentido: 'Ahuyentar al caballo de e5 antes de recuperar el peón de e4 sin caer en clavadas letales.',
        amenaza: 'Recuperar el peón con 4...Cxe4 en la siguiente jugada logrando plena igualdad.',
        intencion: 'Entrar en las aguas sólidas y seguras de la Defensa Petrov clásica.',
      },
      15: {
        narracion: 'Recurso maestro de la Variante Clásica (8...Cb4): ataca de inmediato el peligroso alfil blanco de d3 antes de que apunte al enroque negro.',
        sentido: 'Eliminar al mejor atacante blanco o forzarlo a una casilla pasiva mientras se defiende d5.',
        amenaza: 'Cambiar ...Cxd3 y seguir con ...O-O y ...Af5 con una posición como una roca.',
        intencion: 'Neutralizar la presión de c4 y consolidar una igualdad impecable.',
      },
    },
  },
  {
    id: 'petrov-steinitz',
    repertoireId: 'petrov',
    name: 'Ataque Steinitz',
    shortName: 'Ataque Steinitz',
    eco: 'C43',
    character: 'Simétrica limpia y de fácil desarrollo',
    difficulty: 'Base',
    difficultyOrder: 2,
    previewPly: 8,
    color: 'b',
    tagline: 'Enfrenta 3.d4 con 3...Cxe4 y ...d5, cambiando caballos con ...Cd7 y blindando d5 con ...c6',
    plans: {
      resumenPosicion:
        'En el Ataque Steinitz o Moderno (3.d4), las Blancas evitan las líneas largas de 3.Cxe5 buscando un desarrollo ágil. Las Negras toman con seguridad en e4, estabilizan el centro con ...d5 y cambian el caballo blanco de e5 con 5...Cd7, alcanzando una estructura extremadamente sólida con ...Ad6 y ...c6.',
      estructuraPeones:
        'Sólida cadena d5-c6 negra sosteniendo el puesto avanzado de e4, con desarrollo libre de ambos alfiles.',
      planesBlancas: [
        'Atacar el centro con c4 y Cc3 intentando socavar el apoyo del caballo en e4.',
        'Disputar la columna e con Te1 buscando ligera presión sobre el enroque negro.',
        'Crear juego táctico sobre f7 o h7 si las Negras se descuidan al enrocar.',
      ],
      planesNegras: [
        'Enrocar corto con rapidez (...O-O) y reforzar e4 con ...f5 o retirando el caballo a f6.',
        'Responder a c4 con ...c6 manteniendo intacto el fuerte punto central d5.',
        'Activar las torres en e8 y c8 alcanzando un equilibrio total.',
      ],
      transicionMedioJuego:
        'Igualdad limpia y cómoda (+0.35 Stockfish 19) con desarrollo armónico y cero problemas estructurales.',
    },
    verifiedMoves: mv([
      ['e4', 32], ['e5', 20], ['Nf3', 24], ['Nf6', 47], ['d4', 33], ['Nxe4', 28],
      ['Bd3', 28], ['d5', 25], ['Nxe5', 27], ['Nd7', 22], ['Nxd7', 25], ['Bxd7', 18],
      ['O-O', 28], ['Bd6', 29], ['c4', 31], ['c6', 33], ['cxd5', 37], ['cxd5', 39],
      ['Nc3', 26], ['Nxc3', 25], ['bxc3', 28], ['O-O', 31], ['Qh5', 36], ['g6', 32],
      ['Qxd5', 43], ['Qc7', 28],
    ]),
    overrides: {
      9: {
        narracion: 'Jugada precisa contra el Ataque Steinitz (5...Cd7): desafía inmediatamente al activo caballo blanco de e5 y facilita el desarrollo del flanco de dama.',
        sentido: 'Eliminar la pieza más molesta de las Blancas y evitar cualquier iniciativa temprana sobre f7.',
        amenaza: 'Cambiar caballos y sacar rápidamente el alfil a d6 para enrocar sin obstáculos.',
        intencion: 'Simplificar hacia una estructura tranquila donde las Negras igualan con facilidad.',
      },
      15: {
        narracion: 'Con 8...c6, las Negras apuntalan definitivamente el peón de d5 frente a 8.c4, preparando ...O-O y actividad en la columna e.',
        sentido: 'Mantener un centro inconmovible en d5 y dejar una salida limpia para la dama si hace falta.',
        amenaza: 'Enrocar en la siguiente jugada con una posición muy armoniosa y bien defendida.',
        intencion: 'Consolidar la igualdad completa y pasar al medio juego sin debilidades.',
      },
    },
  },
  {
    id: 'petrov-three-knights',
    repertoireId: 'petrov',
    name: 'Tres Caballos',
    shortName: 'Tres Caballos',
    eco: 'C42',
    character: 'Activa y dinámica evitando la Cuatro Caballos',
    difficulty: 'Intermedio',
    difficultyOrder: 3,
    previewPly: 8,
    color: 'b',
    tagline: 'Rompe la simetría contra 3.Cc3 con la enérgica 3...Ab4 recuperando e4 con ...Te8',
    plans: {
      resumenPosicion:
        'Muchos jugadores de Blancas juegan 3.Cc3 esperando entrar en la tranquila Apertura de los Cuatro Caballos. Las Negras responden con la ambiciosa 3...Ab4!, invitando a 4.Cxe5 O-O 5.Ae2 Te8 y recuperando el peón central con excelente actividad de piezas.',
      estructuraPeones:
        'Peones doblados blancos en c2/c3 tras ...Axc3 dxc3 a cambio de la pareja de alfiles; estructura negra impecable.',
      planesBlancas: [
        'Activar su pareja de alfiles con Af4 o Ae3 aprovechando las columnas abiertas.',
        'Evitar demasiados cambios de piezas menores para que los alfiles pesen en el medio juego.',
        'Atacar el centro con c4 o buscar iniciativa en el flanco de rey.',
      ],
      planesNegras: [
        'Completar el desarrollo con ...Cc6, ...Af5 y ...Df6 disfrutando de una estructura superior.',
        'Controlar las casillas centrales aprovechando la columna e ya ocupada por la torre.',
        'Simplificar hacia un final donde los peones doblados blancos en c3 sean un lastre.',
      ],
      transicionMedioJuego:
        'Lucha fresca y asimétrica (+0.40 Stockfish 19) donde la estructura sana negra neutraliza los alfiles blancos.',
    },
    verifiedMoves: mv([
      ['e4', 32], ['e5', 20], ['Nf3', 24], ['Nf6', 47], ['Nc3', 14], ['Bb4', 36],
      ['Nxe5', 33], ['O-O', 33], ['Be2', 37], ['Re8', 38], ['Nd3', 37], ['Bxc3', 38],
      ['dxc3', 33], ['Nxe4', 41], ['O-O', 34], ['d6', 35], ['Re1', 27], ['Nd7', 40],
      ['Bf1', 21], ['b6', 19], ['f3', 24], ['Nec5', 24], ['Rxe8+', 19], ['Qxe8', 15],
      ['c4', 21], ['a5', 18],
    ]),
    overrides: {
      5: {
        narracion: 'En vez de la pasiva 3...Cc6, 3...Ab4 clava el caballo de c3 y amenaza tomar en e4, dando vida táctica inmediata a la Petrov.',
        sentido: 'Evitar posiciones aburridas y luchar por la iniciativa desde la tercera jugada.',
        amenaza: 'Capturar el peón de e4 o contraatacar por la columna e tras ...O-O y ...Te8.',
        intencion: 'Conseguir un desequilibrio estructural favorable doblando los peones blancos en c3.',
      },
      11: {
        narracion: 'Las Negras capturan 6...Axc3 antes de recuperar el peón de e4, dejando a las Blancas con peones doblados en la columna c.',
        sentido: 'Asegurar una ventaja estructural permanente mientras se recupera el material sin retraso.',
        amenaza: 'Tomar 7...Cxe4 con una posición sana y la torre ya activa en la columna e.',
        intencion: 'Mantener un desarrollo ágil con ...d6, ...Cc6 y ...Af5.',
      },
    },
  },
  {
    id: 'petrov-cozio',
    repertoireId: 'petrov',
    name: 'Variante Cozio',
    shortName: 'Variante Cozio',
    eco: 'C42',
    character: 'Técnica y simplificada hacia el final',
    difficulty: 'Intermedio',
    difficultyOrder: 4,
    previewPly: 10,
    color: 'b',
    tagline: 'Responde a 5.De2 con 5...De7 cambiando damas para alcanzar un final sólido e igualado',
    plans: {
      resumenPosicion:
        'La Variante Cozio o Lasker (5.De2) pretende llevar el partido a un final técnico temprano evitando las líneas agudas de 5.d4. Las Negras responden con total naturalidad mediante 5...De7, cambian damas en e2 y desarrollan con rapidez ...Ae7, ...O-O y ...d5 igualando sin esfuerzo.',
      estructuraPeones:
        'Estructura completamente simétrica con la columna e abierta y sin damas en el tablero.',
      planesBlancas: [
        'Intentar aprovechar su pequeña ventaja de desarrollo con Cc3 y O-O-O.',
        'Mantener la clavada en g5 o presionar d5 para buscar un desequilibrio técnico.',
        'Coordinar las torres en e1 y d1 luchando por la única columna abierta.',
      ],
      planesNegras: [
        'Completar el desarrollo sin problemas con ...O-O, ...Cc6, ...Te8 y ...h6.',
        'Disputar la columna e con ...Te8 y neutralizar cualquier presión sobre el centro.',
        'Buscar pequeñas imprecisiones blancas en un final donde las Negras no corren ningún riesgo.',
      ],
      transicionMedioJuego:
        'Igualdad absoluta (+0.05 Stockfish 19) en un final técnico impecable para las Negras.',
    },
    verifiedMoves: mv([
      ['e4', 32], ['e5', 20], ['Nf3', 24], ['Nf6', 47], ['Nxe5', 46], ['d6', 39],
      ['Nf3', 36], ['Nxe4', 43], ['Qe2', 14], ['Qe7', 10], ['d3', 17], ['Nf6', 10],
      ['Bg5', 6], ['Qxe2+', 11], ['Bxe2', 8], ['Be7', 4], ['Nc3', 4], ['c6', 12],
      ['O-O-O', 18], ['Na6', 8], ['Rhe1', 9], ['Nc7', 31], ['Ne4', 31], ['Nxe4', 27],
      ['dxe4', 46], ['Bxg5+', 43],
    ]),
    overrides: {
      9: {
        narracion: 'Respuesta exacta contra 5.De2: 5...De7 defiende el caballo clavado de e4 y ofrece el cambio de damas en condiciones de igualdad absoluta.',
        sentido: 'Neutralizar la clavada en la columna e sin ceder tiempos ni empeorar la estructura.',
        amenaza: 'Retirar el caballo a f6 y cambiar damas pasando a un final completamente sano.',
        intencion: 'Desactivar cualquier aspiración de ataque blanco y llevar la lucha a terreno técnico.',
      },
      15: {
        narracion: 'Con 8...Ae7, las Negras rompen la clavada de Ag5 y preparan el enroque corto inmediato dejando una posición simétrica sin grietas.',
        sentido: 'Asegurar el rey y conectar las torres para disputar la columna e con ...Te8.',
        amenaza: 'Enrocar y expulsar al alfil con ...h6 alcanzando plena igualdad.',
        intencion: 'Consolidar una defensa perfecta en el final temprano de la Variante Cozio.',
      },
    },
  },
  {
    id: 'petrov-nimzowitsch',
    repertoireId: 'petrov',
    name: 'Ataque Nimzowitsch',
    shortName: 'Ataque Nimzowitsch',
    eco: 'C42',
    character: 'Moderna de enroques opuestos',
    difficulty: 'Avanzado',
    difficultyOrder: 5,
    previewPly: 10,
    color: 'b',
    tagline: 'Enfrenta la moderna 5.Cc3 con ...Cxc3, ...Ae7, ...O-O y ...Cd7 frenando el ataque con O-O-O',
    plans: {
      resumenPosicion:
        'El Ataque Nimzowitsch (5.Cc3 Cxc3 6.dxc3) es la gran moda moderna contra la Petrov: las Blancas aceptan peones doblados a cambio de desarrollo relámpago con Ae3, Dd2 y O-O-O buscando un ataque al rey negro. Las Negras responden con sangre fría: ...Ae7, ...O-O y ...Cd7, listas para maniobrar a e5 o c5.',
      estructuraPeones:
        'Peones doblados blancos en c2/c3 (que ceden el final a largo plazo) compensados por líneas abiertas para las piezas blancas.',
      planesBlancas: [
        'Enrocar largo (O-O-O) y lanzar un ataque rápido con h4, Ad3 y el sacrificio o avance en el flanco de rey.',
        'Mantener piezas en el tablero para aprovechar la actividad de sus alfiles.',
        'Presionar la columna d abierta con The1 y Td1.',
      ],
      planesNegras: [
        'Llevar el caballo desde d7 hacia e5 o c5 para bloquear diagonales y cambiar piezas atacantes.',
        'Responder al enroque largo blanco con contraataque sólido en el centro (...Te8, ...Af6) o el ala de dama.',
        'Llevar la partida hacia el final, donde los peones doblados blancos en c3 dan ventaja a las Negras.',
      ],
      transicionMedioJuego:
        'Duelo moderno de élite totalmente equilibrado (+0.18 Stockfish 19) entre el ataque blanco y la técnica negra.',
    },
    verifiedMoves: mv([
      ['e4', 32], ['e5', 20], ['Nf3', 24], ['Nf6', 47], ['Nxe5', 46], ['d6', 39],
      ['Nf3', 36], ['Nxe4', 43], ['Nc3', 13], ['Nxc3', 28], ['dxc3', 23], ['Be7', 22],
      ['Be3', 9], ['O-O', 27], ['Qd2', 14], ['Nd7', 27], ['O-O-O', 15], ['Nf6', 32],
      ['Bd3', 33], ['c5', 42], ['Rhe1', 28], ['Be6', 28], ['Kb1', 11], ['Qa5', 6],
      ['c4', 14], ['Qxd2', 18],
    ]),
    overrides: {
      9: {
        narracion: 'Contra 5.Cc3, las Negras aceptan el reto cambiando 5...Cxc3, lo que deja a las Blancas con peones doblados en c3 para toda la partida.',
        sentido: 'Conseguir una ventaja estructural duradera a cambio de defender con precisión el ataque blanco de enroque largo.',
        amenaza: 'Simplificar piezas hacia un final favorable tras consolidar el flanco de rey.',
        intencion: 'Entrar en la batalla técnica predilecta de la élite moderna en la Defensa Petrov.',
      },
      15: {
        narracion: 'Maniobra clave de gran maestro (8...Cd7): el caballo apunta tanto a e5 (centralización defensiva) como a c5 (ataque al flanco de dama tras O-O-O).',
        sentido: 'Elegir la casilla más flexible del caballo de dama sin obstruir la columna c ni el alfil de c8.',
        amenaza: 'Saltar a e5 o c5 en la siguiente jugada y neutralizar cualquier ofensiva blanca.',
        intencion: 'Desactivar el ataque de enroques opuestos y hacer pesar la mejor estructura negra.',
      },
    },
  },
  {
    id: 'petrov-modern',
    repertoireId: 'petrov',
    name: 'Línea Moderna',
    shortName: 'Línea Moderna',
    eco: 'C42',
    character: 'Sólida y activa de campeonato mundial',
    difficulty: 'Avanzado',
    difficultyOrder: 6,
    previewPly: 10,
    color: 'b',
    tagline: 'Desarrolla el alfil agresivamente a d6 y apuntala el centro con ...c6 buscando actividad directa',
    plans: {
      resumenPosicion:
        'La Línea Moderna con 6...Ad6 (arma predilecta de Caruana y Nepomniachtchi) es la forma más ambiciosa de jugar la Petrov clásica. Al colocar el alfil en d6 en vez de e7, las Negras apuntan al flanco de rey blanco, sostienen d5 con 8...c6 y se reservan planes muy activos con ...Ag4 y ...Cd7.',
      estructuraPeones:
        'Sólida cadena negra c6-d5 sosteniendo el potente caballo en e4 frente a la ruptura blanca c4.',
      planesBlancas: [
        'Cambiar en d5 y activar el caballo por c3 presionando el punto e4 y la diagonal del rey negro.',
        'Lanzar Te1 o Db3 buscando incomodar los peones de b7 y d5.',
        'Forzar concesiones tácticas antes de que el caballo negro de b8 salga a juego.',
      ],
      planesNegras: [
        'Activar el alfil de casillas claras en g4 o f5 clavando al caballo de f3 o defendiendo e4.',
        'Desarrollar el caballo vía ...Cd7 o ...Ca6-c7 manteniendo el control férreo de d5.',
        'Aprovechar la fuerza del alfil de d6 para crear contrajuego directo contra el enroque blanco.',
      ],
      transicionMedioJuego:
        'Equilibrio activo de máximo nivel (+0.37 Stockfish 19) con excelentes recursos dinámicos para las Negras.',
    },
    verifiedMoves: mv([
      ['e4', 32], ['e5', 20], ['Nf3', 24], ['Nf6', 47], ['Nxe5', 46], ['d6', 39],
      ['Nf3', 36], ['Nxe4', 43], ['d4', 39], ['d5', 42], ['Bd3', 34], ['Bd6', 53],
      ['O-O', 40], ['O-O', 49], ['c4', 51], ['c6', 48], ['Re1', 33], ['Bf5', 52],
      ['Qb3', 48], ['Qd7', 53], ['Nc3', 41], ['dxc4', 41], ['Bxc4', 50], ['Nxc3', 48],
      ['bxc3', 48], ['b5', 44],
    ]),
    overrides: {
      11: {
        narracion: 'La moderna 6...Ad6 coloca el alfil en su diagonal más activa, mirando al flanco de rey blanco y preparando el enroque inmediato.',
        sentido: 'Conservar máxima flexibilidad para el peón c y el caballo de b8 en lugar de comprometerse con ...Cc6.',
        amenaza: 'Enrocar rápido, reforzar d5 con ...c6 y clavar f3 con ...Ag4.',
        intencion: 'Jugar una Petrov moderna con verdadero potencial de contraataque.',
      },
      15: {
        narracion: 'Con 8...c6, las Negras blindan el punto central d5 ante 8.c4, preparando ...Ag4 o ...Af5 para completar un desarrollo impecable.',
        sentido: 'Asegurar que el centro negro permanezca firme y sostenga al caballo avanzado de e4.',
        amenaza: 'Seguir con ...Af5 o ...Ag4 seguido de ...Cd7 logrando un equilibrio muy dinámico.',
        intencion: 'Consolidar la línea principal de élite y combatir por la iniciativa en el medio juego.',
      },
    },
  },
];

// ============================================================================
// 6. DEFENSA GRÜNFELD (D70–D99)
// ============================================================================
const GRUNFELD_BLUEPRINTS: CompactLineBlueprint[] = [
  {
    id: 'grunfeld-exchange-classical',
    repertoireId: 'grunfeld',
    name: 'Variante del Cambio Clásica',
    shortName: 'Variante del Cambio Clásica',
    eco: 'D85',
    character: 'Hipermoderna icónica contra el centro d4-e4',
    difficulty: 'Base',
    difficultyOrder: 1,
    previewPly: 10,
    color: 'b',
    tagline: 'Cede el gran centro e4-d4 para bombardearlo con ...Ag7, ...c5 y ...Cc6',
    plans: {
      resumenPosicion:
        'La Variante del Cambio Clásica (7.Cf3 c5 8.Tb1) encarna la filosofía pura de la Defensa Grünfeld: las Negras ceden a las Blancas un imponente centro de peones (c3-d4-e4) y acto seguido descargan todas sus piezas menores y la ruptura ...c5 sobre el peón de d4.',
      estructuraPeones:
        'Gran centro blanco d4-e4 (sostenido por c3) bajo el fuego cruzado de la ruptura negra ...c5 y la gran diagonal del alfil de g7.',
      planesBlancas: [
        'Sostener el centro d4-e4 con Ae2, Ae3 y O-O para luego aplastar con d5 o f4-e5.',
        'Usar la torre en b1 para defender b2 y presionar la columna b abierta tras el cambio en d4.',
        'Lanzar un peón pasado central si logran consolidar su masa de peones.',
      ],
      planesNegras: [
        'Mantener presión implacable sobre d4 con ...cxd4, ...Ag4, ...Cc6 y ...Da5.',
        'Crear un peligroso peón pasado en el flanco de dama (mayoría 2 contra 1 tras ...cxd4).',
        'Activar al máximo el alfil de g7 para castigar cualquier exceso de ambición blanca en el centro.',
      ],
      transicionMedioJuego:
        'Batalla hipermoderna de libro (+0.64 Stockfish 19) donde el centro blanco lucha contra la mayoría negra del ala de dama.',
    },
    verifiedMoves: mv([
      ['d4', 25], ['Nf6', 22], ['c4', 25], ['g6', 42], ['Nc3', 33], ['d5', 32],
      ['cxd5', 31], ['Nxd5', 27], ['e4', 39], ['Nxc3', 41], ['bxc3', 26], ['Bg7', 38],
      ['Nf3', 24], ['c5', 35], ['Rb1', 22], ['O-O', 22], ['Be2', 24], ['Nc6', 47],
      ['d5', 39], ['Ne5', 46], ['Nxe5', 39], ['Bxe5', 32], ['Qd2', 17], ['e6', 46],
      ['f4', 52], ['Bc7', 34],
    ]),
    overrides: {
      5: {
        narracion: 'Jugada que da nombre a la Defensa Grünfeld (3...d5!): las Negras desafían el centro blanco de inmediato en vez de adoptar la India de Rey.',
        sentido: 'Provocar la construcción de un centro blanco ambicioso para atacarlo con piezas ágiles.',
        amenaza: 'Abrir la gran diagonal del alfil de g7 y golpear el centro con ...c5.',
        intencion: 'Conducir la partida a una lucha dinámica donde la actividad de piezas manda.',
      },
      13: {
        narracion: 'El golpe temático obligatorio de la Grünfeld (7...c5!): ataca la base d4 y desata toda la furia del alfil de g7 sobre la gran diagonal.',
        sentido: 'Impedir que las Blancas consoliden su centro cómodamente y activar la mayoría del flanco de dama.',
        amenaza: 'Cambiar ...cxd4 creando un blanco permanente en d4 y c3.',
        intencion: 'Poner el centro blanco bajo presión constante desde la jugada 7.',
      },
      17: {
        narracion: 'Con 9...Cc6, las Negras suman una pieza más al asedio de d4, obligando a las Blancas a definir el centro con d5 o defenderlo pasivamente.',
        sentido: 'Maximizar la presión táctica sobre d4 antes de cambiar en d4 o activar la dama en a5.',
        amenaza: 'Capturar en d4 ganando el peón central si las Blancas no responden con precisión.',
        intencion: 'Forzar concesiones en el centro blanco y activar el flanco de dama negro.',
      },
    },
  },
  {
    id: 'grunfeld-exchange-bc4',
    repertoireId: 'grunfeld',
    name: 'Cambio con Alfil c4',
    shortName: 'Cambio con Alfil c4',
    eco: 'D87',
    character: 'Aguda y clásica con ataques sobre d4',
    difficulty: 'Base',
    difficultyOrder: 2,
    previewPly: 10,
    color: 'b',
    tagline: 'Enfrenta 7.Ac4 y 8.Ce2 con el golpe inmediato ...c5, ...Cc6 y ...O-O atacando d4',
    plans: {
      resumenPosicion:
        'La línea clásica con 7.Ac4 y 8.Ce2 evita la clavada ...Ag4 sobre un caballo en f3 y apunta agresivamente contra f7. Las Negras golpean de inmediato con 7...c5, 8...Cc6 y 9...O-O, listas para lanzar ...Ag4, ...Ca5 y ...cxd4 demoliendo el centro blanco.',
      estructuraPeones:
        'Centro blanco c3-d4-e4 enfrentado a la presión concentrada de ...c5, ...Cc6 y el alfil de g7.',
      planesBlancas: [
        'Enrocar corto y sostener d4 con Ae3 y Tc1 antes de lanzar f4-f5 o d5.',
        'Atacar el flanco de rey negro aprovechando el alfil activo de c4 y el potencial avance h4.',
        'Mantener el centro intacto para que la ventaja espacial pese en el medio juego.',
      ],
      planesNegras: [
        'Atacar al alfil de c4 con ...Ca5 o ...cxd4 y ...Ag4 buscando liquidar el centro blanco.',
        'Aumentar la presión sobre d4 y c3 con ...Tc8 y ...Dc7 o ...Da5.',
        'Explotar la mayoría de peones del ala de dama en cuanto se simplifique el centro.',
      ],
      transicionMedioJuego:
        'Duelo clásico de alta tensión (+0.34 Stockfish 19) donde las piezas negras disfrutan de blancos concretos en c4 y d4.',
    },
    verifiedMoves: mv([
      ['d4', 25], ['Nf6', 22], ['c4', 25], ['g6', 42], ['Nc3', 33], ['d5', 32],
      ['cxd5', 31], ['Nxd5', 27], ['e4', 39], ['Nxc3', 41], ['bxc3', 26], ['Bg7', 38],
      ['Bc4', 33], ['c5', 28], ['Ne2', 38], ['Nc6', 1], ['Be3', 41], ['O-O', 35],
      ['O-O', 27], ['Bg4', 43], ['f3', 47], ['Na5', 49], ['Bd3', 41], ['cxd4', 28],
      ['cxd4', 41], ['Be6', 38],
    ]),
    overrides: {
      13: {
        narracion: 'De nuevo 7...c5! golpea sin demora: ataca d4 y ya prepara la futura maniobra ...Cc6-a5 para molestar al alfil blanco de c4.',
        sentido: 'Poner en jaque al centro blanco y abrir líneas de contraataque en la gran diagonal.',
        amenaza: 'Sumar ...Cc6 y ...cxd4 dejando muy expuestos los peones de d4 y c3.',
        intencion: 'Mantener el dinamismo típico de la Grünfeld contra el esquema agresivo Ac4-Ce2.',
      },
      15: {
        narracion: 'Con 8...Cc6, las Negras presionan d4 con tres unidades (peón, caballo y alfil de g7) y dejan lista la amenaza táctica ...Ca5.',
        sentido: 'Obligar a 9.Ae3 para defender d4 y coordinar el desarrollo del flanco de dama.',
        amenaza: 'Cambiar ...cxd4 y atacar el alfil de c4 con ...Ca5 o activar ...Ag4.',
        intencion: 'Asegurar contrajuego vigoroso antes de que las Blancas consoliden su centro.',
      },
    },
  },
  {
    id: 'grunfeld-russian',
    repertoireId: 'grunfeld',
    name: 'Sistema Ruso',
    shortName: 'Sistema Ruso',
    eco: 'D97',
    character: 'Dinámica con contragolpe ...a6 y ...b5',
    difficulty: 'Intermedio',
    difficultyOrder: 3,
    previewPly: 10,
    color: 'b',
    tagline: 'Responde a 5.Db3 con ...dxc4, ...O-O y la expansión húngara ...a6 y ...b5 contra la dama',
    plans: {
      resumenPosicion:
        'En el Sistema Ruso (4.Cf3 Ag7 5.Db3), las Blancas evitan la Variante del Cambio y presionan d5 con la dama para construir un centro e4-d4 sin peones doblados. Las Negras contraatacan con el moderno esquema húngaro: ...dxc4, ...O-O, 7...a6! y 8...b5! ganando tiempos valiosos sobre la dama blanca.',
      estructuraPeones:
        'Centro blanco d4-e4 frente a la rápida expansión negra en el flanco de dama (...a6, ...b5) y el golpe posterior ...c5.',
      planesBlancas: [
        'Reubicar la dama con seguridad y aprovechar su sano centro d4-e4 con O-O, Ae3 y Td1.',
        'Atacar la cadena avanzada del flanco de dama negro con a4 antes de que las Negras se consoliden.',
        'Controlar la casilla c5 y presionar el flanco de dama debilitado.',
      ],
      planesNegras: [
        'Fianchettar el segundo alfil en b7 (...Ab7) apuntando directamente contra el peón de e4.',
        'Ejecutar la ruptura temática ...c5 para demoler el centro blanco con ambos alfiles en las grandes diagonales.',
        'Aprovechar los tiempos ganados sobre la dama blanca para tomar la iniciativa.',
      ],
      transicionMedioJuego:
        'Contrajuego muy moderno y enérgico (+0.27 Stockfish 19) con doble fianchetto amenazando el centro blanco.',
    },
    verifiedMoves: mv([
      ['d4', 25], ['Nf6', 22], ['c4', 25], ['g6', 42], ['Nc3', 33], ['d5', 32],
      ['Nf3', 30], ['Bg7', 31], ['Qb3', 30], ['dxc4', 35], ['Qxc4', 26], ['O-O', 31],
      ['e4', 35], ['a6', 28], ['Be2', 10], ['b5', 28], ['Qb3', 27], ['c5', 16],
      ['dxc5', 13], ['Be6', 17], ['Qc2', 4], ['Nbd7', 20], ['Be3', 20], ['Rc8', 20],
      ['Rd1', 20], ['b4', 30],
    ]),
    overrides: {
      13: {
        narracion: 'Inicio de la célebre Variante Húngara contra el Sistema Ruso (7...a6!): prepara la expulsión inmediata de la dama blanca con ...b5.',
        sentido: 'Explotar la posición adelantada de la dama en c4 para ganar espacio y tiempos de desarrollo.',
        amenaza: 'Empujar 8...b5 seguido de ...Ab7 y ...c5 atacando de frente el centro e4-d4.',
        intencion: 'Conseguir contrajuego activo con doble fianchetto en las dos grandes diagonales.',
      },
      15: {
        narracion: 'Con 8...b5, las Negras golpean la dama blanca ganando un tiempo esencial para instalar su alfil en b7 contra el peón central de e4.',
        sentido: 'Desalojar a la dama de c4 y conquistar terreno en el flanco de dama.',
        amenaza: 'Seguir con ...Ab7 atacando e4 y preparar la ruptura demoledora ...c5.',
        intencion: 'Desestabilizar el centro blanco antes de que logre consolidarse.',
      },
    },
  },
  {
    id: 'grunfeld-fianchetto',
    repertoireId: 'grunfeld',
    name: 'Variante del Fianchetto',
    shortName: 'Variante del Fianchetto',
    eco: 'D78',
    character: 'Posicional y técnica con salto ...Ce4',
    difficulty: 'Intermedio',
    difficultyOrder: 4,
    previewPly: 10,
    color: 'b',
    tagline: 'Estabiliza d5 con ...c6 frente a Ag2 y salta con ...Ce4 para igualar limpiamente',
    plans: {
      resumenPosicion:
        'La Variante del Fianchetto (3.g3 Ag7 4.Ag2 d5) es el enfoque más posicional contra la Grünfeld: las Blancas evitan ceder objetivos y presionan la gran diagonal. Las Negras responden con la sólida formación ...c6 (Neo-Grünfeld), mantienen un peón firme en d5 y saltan con 8...Ce4 para simplificar e igualar.',
      estructuraPeones:
        'Estructura simétrica limpia con la columna c abierta tras ...cxd5 y control mutuo de las grandes diagonales.',
      planesBlancas: [
        'Presionar el flanco de dama negro con el alfil de g2 y Db3 atacando b7 y d5.',
        'Disputar la columna c con Tc1 o intentar ganar espacio con Ce5 y f3.',
        'Mantener tensión estratégica buscando pequeñas ventajas en el final.',
      ],
      planesNegras: [
        'Cambiar piezas menores mediante ...Cxc3 bxc3 y atacar la columna c o los peones de c3/d4.',
        'Desarrollar con soltura ...Cc6, ...Af5 o ...Ag4 y disputar la columna c con ...Tc8.',
        'Aprovechar la solidez del punto d5 para igualar cómodamente sin debilidades.',
      ],
      transicionMedioJuego:
        'Igualdad posicional muy limpia (+0.22 Stockfish 19) donde el salto ...Ce4 neutraliza el fianchetto blanco.',
    },
    verifiedMoves: mv([
      ['d4', 25], ['Nf6', 22], ['c4', 25], ['g6', 42], ['g3', 16], ['Bg7', 36],
      ['Bg2', 35], ['d5', 39], ['Nf3', 19], ['O-O', 39], ['O-O', 19], ['c6', 22],
      ['cxd5', 15], ['cxd5', 23], ['Nc3', 14], ['Ne4', 18], ['Ne5', 10], ['Nxc3', 24],
      ['bxc3', 27], ['Nc6', 27], ['Nxc6', 26], ['bxc6', 29], ['Qa4', 23], ['Qb6', 22],
      ['Ba3', 18], ['Qa6', 18],
    ]),
    overrides: {
      11: {
        narracion: 'Con 6...c6, las Negras blindan el punto central d5 frente al fianchetto blanco de g2, evitando que su centro se desmorone.',
        sentido: 'Conservar un sólido peón en d5 y preparar un desarrollo cómodo sin riesgos tácticos.',
        amenaza: 'Recapturar ...cxd5 manteniendo una estructura simétrica y abriendo la casilla c6.',
        intencion: 'Neutralizar la presión de Ag2 y alcanzar un medio juego equilibrado.',
      },
      15: {
        narracion: 'El activo salto central 8...Ce4 busca cambiar caballos en c3 y disputar de inmediato la iniciativa sobre la gran diagonal.',
        sentido: 'Aprovechar el sólido apoyo de d5 para instalar el caballo en el corazón del tablero.',
        amenaza: 'Tomar en c3 para dañar la estructura blanca o activar ...Cc6 y ...Af5 con fluidez.',
        intencion: 'Simplificar con precisión e igualar la Variante del Fianchetto sin dificultad.',
      },
    },
  },
  {
    id: 'grunfeld-bf4',
    repertoireId: 'grunfeld',
    name: 'Línea Alfil f4',
    shortName: 'Línea Alfil f4',
    eco: 'D92',
    character: 'Táctica y contragolpeadora con ...c5 y ...Da5',
    difficulty: 'Avanzado',
    difficultyOrder: 5,
    previewPly: 10,
    color: 'b',
    tagline: 'Castiga 5.Af4 con la ruptura inmediata ...c5 y el doble golpe táctico ...Da5',
    plans: {
      resumenPosicion:
        'Con 5.Af4 y 6.e3, las Blancas buscan un desarrollo sólido y armonioso evitando las líneas más caóticas de la Grünfeld. Las Negras responden con energía táctica: lanzan 6...c5!, aprovechan 7.dxc5 con el golpe 7...Da5! y capturan 8...dxc4, atacando c3 y c5 al mismo tiempo.',
      estructuraPeones:
        'Centro abierto y táctico donde las piezas negras salen disparadas contra el rey blanco aún sin enrocar y el peón de c5.',
      planesBlancas: [
        'Recuperar el peón en c4 con Axc4 y completar el enroque corto rápidamente.',
        'Mantener el control de la columna c con Tc1 y aprovechar el activo alfil de f4.',
        'Evitar pérdidas tácticas en c3 o e4 mientras las piezas negras presionan.',
      ],
      planesNegras: [
        'Recuperar el peón de c5 con ...Dxc5 o ...Ae6 manteniendo una presión enorme en la diagonal h8-a1.',
        'Activar ...Cc6, ...Td8 y ...Ae6 logrando desarrollo superior y juego libre de piezas.',
        'Explotar cualquier descoordinación blanca en el flanco de dama.',
      ],
      transicionMedioJuego:
        'Juego dinámico y abierto (+0.34 Stockfish 19) donde la dama en a5 y el alfil de g7 crean problemas inmediatos.',
    },
    verifiedMoves: mv([
      ['d4', 25], ['Nf6', 22], ['c4', 25], ['g6', 42], ['Nc3', 33], ['d5', 32],
      ['Nf3', 30], ['Bg7', 31], ['Bf4', 9], ['O-O', 22], ['e3', 0], ['c5', 1],
      ['dxc5', -29], ['Qa5', 17], ['Rc1', 22], ['dxc4', 35], ['Bxc4', 24], ['Qxc5', 8],
      ['Bb3', 11], ['Nc6', 36], ['O-O', 30], ['Qa5', 39], ['h3', 32], ['Bf5', 23],
      ['Qe2', 24], ['Ne4', 23],
    ]),
    overrides: {
      11: {
        narracion: 'Contra la tranquila 6.e3, las Negras golpean sin esperar con 6...c5!, cuestionando de raíz el centro blanco mientras el rey rival sigue en e1.',
        sentido: 'Abrir la gran diagonal del alfil de g7 y aprovechar que el alfil blanco de f4 ya abandonó la defensa de b2.',
        amenaza: 'Abrir el centro o explotar 7.dxc5 con la incursión táctica 7...Da5!.',
        intencion: 'Tomar la iniciativa táctica y evitar que las Blancas consoliden una ventaja tranquila.',
      },
      13: {
        narracion: '¡Doble golpe típico de la Grünfeld (7...Da5)! Clava el caballo de c3, amenaza ...Ce4 y apunta al peón de c5.',
        sentido: 'Castigar la salida temprana de Af4 presionando simultáneamente el centro y el flanco de dama.',
        amenaza: 'Jugar ...Ce4 aprovechando la clavada o capturar en c4 y recuperar c5 con gran actividad.',
        intencion: 'Forzar a las Blancas a la defensiva y lograr un medio juego abierto muy cómodo.',
      },
    },
  },
  {
    id: 'grunfeld-anti',
    repertoireId: 'grunfeld',
    name: 'Anti-Grünfeld',
    shortName: 'Anti-Grünfeld',
    eco: 'D70',
    character: 'Contragolpe moderno contra 3.f3',
    difficulty: 'Avanzado',
    difficultyOrder: 6,
    previewPly: 8,
    color: 'b',
    tagline: 'Enfrenta la moderna 3.f3 jugando 3...d5 de todos modos y presionando d4 con ...Cb6 y ...Cc6',
    plans: {
      resumenPosicion:
        'La Anti-Grünfeld (3.f3) es un arma muy popular en la élite para impedir el cambio en c3 y construir un gran centro con e4. Las Negras responden fieles al espíritu Grünfeld: golpean al instante con 3...d5!, retiran el caballo a b6 y lanzan ...Ag7, ...O-O y ...Cc6 bombardeando d4.',
      estructuraPeones:
        'Gran centro blanco d4-e4 apoyado por f3 frente a la estructura flexible negra lista para golpear con ...e5 o ...f5.',
      planesBlancas: [
        'Enrocar largo (O-O-O) y lanzar un ataque de flanco de rey con h4-h5 y Ah6.',
        'Consolidar el centro con d5 si las Negras no reaccionan rápido.',
        'Aprovechar su enorme ventaja espacial para ahogar las piezas negras.',
      ],
      planesNegras: [
        'Golpear el centro de inmediato con ...e5! o ...f5 aprovechando que 3.f3 retrasó el desarrollo del flanco de rey blanco.',
        'Presionar d4 con ...Ag7, ...Cc6 y ...e5 abriendo la posición contra el rey blanco.',
        'Usar la casilla c4 para el caballo de b6 si las Blancas avanzan d5.',
      ],
      transicionMedioJuego:
        'Igualdad completa y dinámica (+0.04 Stockfish 19) donde el golpe ...e5 desarma por completo 3.f3.',
    },
    verifiedMoves: mv([
      ['d4', 25], ['Nf6', 22], ['c4', 25], ['g6', 42], ['f3', 29], ['d5', 16],
      ['cxd5', 10], ['Nxd5', 29], ['e4', 27], ['Nb6', 24], ['Nc3', 25], ['Bg7', 28],
      ['Be3', 14], ['O-O', 6], ['Qd2', 10], ['Nc6', 2], ['O-O-O', 14], ['Qd6', 64],
      ['Kb1', 16], ['Rd8', 16], ['Nb5', 31], ['Qd7', 34], ['d5', 39], ['a6', 25],
      ['Nc3', 15], ['Qe8', 28],
    ]),
    overrides: {
      5: {
        narracion: 'Contra la Anti-Grünfeld 3.f3, las Negras no se intimidan y golpean igualmente con 3...d5!, desafiando el centro antes de que se forme.',
        sentido: 'Evitar que las Blancas jueguen e4 cómodamente con su caballo de b1 todavía en casa.',
        amenaza: 'Abrir el centro y explotar el debilitamiento de las diagonales del rey blanco provocado por 3.f3.',
        intencion: 'Conseguir contrajuego activo con piezas menores contra el centro d4-e4.',
      },
      15: {
        narracion: 'Con 8...Cc6, las Negras atacan d4 y preparan el golpe central definitivo ...e5! o la invasión ...Ca5-c4 si las Blancas empujan d5.',
        sentido: 'Impedir que las Blancas completen O-O-O sin tensión en el centro.',
        amenaza: 'Jugar 9...e5 abriendo el tablero contra el rey blanco sin enrocar y el debilitado punto f3.',
        intencion: 'Demostrar la fuerza táctica de las piezas negras y lograr igualdad plena.',
      },
    },
  },
];

// ============================================================================
// 7. DEFENSA PIRC (B07–B09)
// ============================================================================
const PIRC_BLUEPRINTS: CompactLineBlueprint[] = [
  {
    id: 'pirc-classical',
    repertoireId: 'pirc',
    name: 'Sistema Clásico',
    shortName: 'Sistema Clásico',
    eco: 'B08',
    character: 'Flexible y maniobrera contra 4.Cf3',
    difficulty: 'Base',
    difficultyOrder: 1,
    previewPly: 8,
    color: 'b',
    tagline: 'Frena a5 con ...c6 y ...a5, y activa el caballo por ...Ca6 rumbo a b4 o c7',
    plans: {
      resumenPosicion:
        'En el Sistema Clásico (4.Cf3 Ag7 5.Ae2 O-O 6.O-O), las Blancas optan por un desarrollo sólido y posicional. Las Negras responden con la elástica estructura 6...c6, frenan la expansión en el ala de dama con 7...a5 y maniobran con 8...Ca6 preparando las rupturas ...e5 o ...d5.',
      estructuraPeones:
        'Estructura compacta hipermoderna d6-c6-a5-g6 frente al centro clásico blanco d4-e4.',
      planesBlancas: [
        'Ganar espacio central con Ae3, Dd2 y e5 o presionar con Te1 y Af1.',
        'Explotar la casilla b6 debilitada tras ...a5 si las Negras descuidan el flanco de dama.',
        'Mantener el control del centro evitando que las Negras liberen su posición con ...e5.',
      ],
      planesNegras: [
        'Llevar el caballo de a6 a c7 o b4 para apoyar las rupturas temáticas ...e5 o ...d5.',
        'Activar el alfil de g7 en cuanto se abra el centro y presionar el peón de e4.',
        'Conservar una estructura sólida y flexible adaptándose al plan que elijan las Blancas.',
      ],
      transicionMedioJuego:
        'Lucha estratégica rica (+0.77 Stockfish 19) donde la flexibilidad negra ofrece múltiples planes de contrajuego.',
    },
    verifiedMoves: mv([
      ['e4', 32], ['d6', 55], ['d4', 38], ['Nf6', 56], ['Nc3', 46], ['g6', 59],
      ['Nf3', 55], ['Bg7', 54], ['Be2', 43], ['O-O', 46], ['O-O', 43], ['c6', 55],
      ['a4', 48], ['a5', 66], ['h3', 83], ['Na6', 81], ['Be3', 81], ['Nb4', 77],
      ['Nd2', 48], ['d5', 55], ['e5', 69], ['Ne8', 80], ['Na2', 49], ['Nxa2', 53],
      ['Rxa2', 52], ['f6', 50],
    ]),
    overrides: {
      11: {
        narracion: 'Con 6...c6, las Negras controlan la casilla d5, despejan el camino a ...Dc7 o ...Db6 y preparan expansión con ...b5 si las Blancas no la frenan.',
        sentido: 'Construir una base elástica que permita elegir entre ...e5, ...d5 o juego en el flanco de dama.',
        amenaza: 'Empujar ...b5 ganando espacio y atacando indirectamente el caballo de c3.',
        intencion: 'Mantener el carácter hipermoderno de la Pirc sin comprometer la estructura.',
      },
      15: {
        narracion: 'Maniobra típica de la Pirc moderna (8...Ca6): esquiva obstruir al alfil de c8 y apunta directamente a la casilla b4 o al apoyo central desde c7.',
        sentido: 'Aprovechar que 7.a4 dejó débil la casilla b4 y preparar ...Cb4 o ...Cc7 seguido de ...e5.',
        amenaza: 'Saltar a b4 incomodando la coordinación blanca y preparando la ruptura central ...e5.',
        intencion: 'Conseguir juego activo de piezas menores y romper el centro blanco en el momento justo.',
      },
    },
  },
  {
    id: 'pirc-150-attack',
    repertoireId: 'pirc',
    name: 'Ataque 150',
    shortName: 'Ataque 150',
    eco: 'B07',
    character: 'Carrera de ataques en enroques opuestos',
    difficulty: 'Base',
    difficultyOrder: 2,
    previewPly: 8,
    color: 'b',
    tagline: 'Retrasa el enroque contra Ae3-Dd2-f3 y lanza un contraataque veloz con ...c6, ...b5 y ...Cb6',
    plans: {
      resumenPosicion:
        'El temido Ataque 150 (Ae3, Dd2, f3 y O-O-O) busca cambiar el alfil de g7 con Ah6 y dar mate con h4-h5. La respuesta moderna más eficaz consiste en retrasar ...O-O y contraatacar de inmediato el enroque largo blanco con ...c6, ...b5, ...Cbd7 y ...Cb6.',
      estructuraPeones:
        'Batalla en flancos opuestos: las Negras empujan la avalancha ...b5-b4 y ...a5 sobre el rey blanco en b1 antes de comprometer su propio rey.',
      planesBlancas: [
        'Cambiar el alfil de g7 con Ah6 y abrir columnas en el flanco de rey con h4-h5 y g4.',
        'Romper en el centro con e5 si las Negras dejan al rey demasiado tiempo en e8.',
        'Frenar la avalancha negra ...b4 y ...Cc4 en el flanco de dama.',
      ],
      planesNegras: [
        'Lanzar ...b4, ...a5 y ...Cc4 atacando directamente la fortaleza del rey blanco en b1.',
        'Mantener al rey seguro en el centro o enrocar corto solo cuando el ataque blanco pierda fuerza.',
        'Activar el alfil de g7 a lo largo de la gran diagonal apuntando directamente al enroque largo blanco.',
      ],
      transicionMedioJuego:
        'Contraataque vertiginoso y muy equilibrado (+0.29 Stockfish 19) donde el rey blanco en b1 siente toda la presión.',
    },
    verifiedMoves: mv([
      ['e4', 32], ['d6', 55], ['d4', 38], ['Nf6', 56], ['Nc3', 46], ['g6', 59],
      ['Be3', 59], ['Bg7', 61], ['Qd2', 64], ['c6', 74], ['f3', 49], ['b5', 41],
      ['O-O-O', 19], ['Nbd7', 28], ['Kb1', 25], ['Nb6', 40], ['Bh6', 53], ['Bxh6', 44],
      ['Qxh6', 44], ['Qc7', 42], ['Nce2', 41], ['Bd7', 39], ['Nh3', 22], ['O-O-O', 16],
      ['Ng5', 9], ['Rdf8', 9],
    ]),
    overrides: {
      9: {
        narracion: 'Clave defensiva contra el Ataque 150 (5...c6): las Negras retrasan sabiamente el enroque para no poner su rey justo bajo la batería blanca Ae3-Dd2.',
        sentido: 'Preparar un contraataque instantáneo con ...b5 antes de definir dónde refugiar al rey.',
        amenaza: 'Avanzar ...b5-b4 y desatar una ofensiva en el flanco de dama contra O-O-O.',
        intencion: 'Llegar primero al rey blanco en b1 invirtiendo las tornas del Ataque 150.',
      },
      15: {
        narracion: 'Con 8...Cb6, las Negras apuntan a la codiciada casilla c4 para cazar al alfil de e3 o apoyar ...b4 y ...a5 contra el enroque largo.',
        sentido: 'Coordinar las piezas menores sobre el flanco de dama blanco y despejar la diagonal del alfil de c8.',
        amenaza: 'Saltar a c4 o lanzar ...b4-a5 abriendo brecha directa contra el rey de b1.',
        intencion: 'Conservar una iniciativa formidable en el flanco de dama que frena el ataque blanco.',
      },
    },
  },
  {
    id: 'pirc-fianchetto',
    repertoireId: 'pirc',
    name: 'Variante Fianchetto',
    shortName: 'Variante Fianchetto',
    eco: 'B07',
    character: 'Estratégica y sólida con ...e5',
    difficulty: 'Intermedio',
    difficultyOrder: 3,
    previewPly: 8,
    color: 'b',
    tagline: 'Enfrenta el fianchetto blanco con 6...e5, ...c6 y ...Cbd7 luchando por el centro con calma',
    plans: {
      resumenPosicion:
        'Contra la Variante Fianchetto (4.g3 y 5.Ag2), las Blancas renuncian a ataques directos y buscan presión posicional a largo plazo. Las Negras responden con la ruptura clásica 6...e5, logrando un esquema tipo India de Rey donde el alfil blanco en g2 encuentra un centro firme y flexible.',
      estructuraPeones:
        'Estructura central e5-d6-c6 negra frente al esquema blanco d4-e4-g3; juego maniobrero y rico en sutilezas.',
      planesBlancas: [
        'Ganar espacio con h3, Ae3 y d5 o mantener tensión central con Te1 y Dd2.',
        'Atacar el flanco de dama con a4-a5 aprovechando el control de la gran diagonal de g2.',
        'Buscar pequeñas ventajas espaciales sin correr riesgos.',
      ],
      planesNegras: [
        'Completar el desarrollo con ...Te8, ...a5 y ...exd4 o ...Dc7 manteniendo flexibilidad.',
        'Llevar el caballo de d7 a c5 tras ...exd4 para presionar e4 y b3.',
        'Mantener sólidamente defendido d6 y buscar actividad con ...Cf6-h5 o ...b5.',
      ],
      transicionMedioJuego:
        'Posición sana y cómoda (+0.42 Stockfish 19) donde las Negras igualan fácilmente con juego posicional.',
    },
    verifiedMoves: mv([
      ['e4', 32], ['d6', 55], ['d4', 38], ['Nf6', 56], ['Nc3', 46], ['g6', 59],
      ['g3', 23], ['Bg7', 28], ['Bg2', 24], ['O-O', 18], ['Nge2', 29], ['e5', 18],
      ['O-O', 14], ['c6', 34], ['a4', 33], ['Nbd7', 46], ['h3', 24], ['Re8', 53],
      ['Be3', 22], ['exd4', 38], ['Bxd4', 26], ['Qe7', 74], ['g4', 69], ['Nc5', 72],
      ['Ng3', 69], ['Ne6', 69],
    ]),
    overrides: {
      11: {
        narracion: 'Al ver 6.Cge2, las Negras reclaman inmediatamente su parte del centro con 6...e5, impidiendo que las Blancas dominen todo el tablero sin oposición.',
        sentido: 'Establecer presencia central firme y abrir líneas para el desarrollo fluido de las piezas negras.',
        amenaza: 'Sostener e5 con ...Cbd7 y ...Te8 o simplificar en d4 para activar las piezas menores.',
        intencion: 'Alcanzar un medio juego cómodo y estratégico sin concesiones.',
      },
      15: {
        narracion: 'Con 8...Cbd7, las Negras refuerzan el punto central e5 y dejan lista la ruta ...Te8, ...a5 y ...exd4 seguido de ...Cc5.',
        sentido: 'Coordinar armoniosamente los caballos sin bloquear el peón de c6 ni al alfil de g7.',
        amenaza: 'Abrir el centro en condiciones favorables con ...exd4 y ...Cc5 atacando e4.',
        intencion: 'Consolidar una excelente posición de contraataque frente al fianchetto blanco.',
      },
    },
  },
  {
    id: 'pirc-byrne',
    repertoireId: 'pirc',
    name: 'Variante Byrne',
    shortName: 'Variante Byrne',
    eco: 'B07',
    character: 'Expansiva en el ala de dama con ...c6 y ...b5',
    difficulty: 'Intermedio',
    difficultyOrder: 4,
    previewPly: 8,
    color: 'b',
    tagline: 'Responde a 4.Ag5 con ...c6 y ...b5 ganando espacio antes de completar el fianchetto ...Ag7',
    plans: {
      resumenPosicion:
        'La Variante Byrne (4.Ag5) es un arma incisiva que amenaza Dd2 y Ah6 con rápido ataque al flanco de rey. Con el orden astuto 4...c6 5.Dd2 b5!, las Negras desestabilizan el flanco de dama blanco desde temprano, obligan a defender e4 y desarrollan ...Cbd7, ...Ag7 y ...O-O con enorme dinamismo.',
      estructuraPeones:
        'Fuerte expansión negra en el ala de dama (...c6, ...b5) frente al centro blanco d4-e4; las Negras buscan ...b4 y ...e5.',
      planesBlancas: [
        'Atacar el centro con e5 o f4 aprovechando que el caballo negro de f6 está presionado por Ag5.',
        'Lanzar a4 para deshacer la cadena de peones avanzada del flanco de dama negro.',
        'Coordinar Tfe1, Ah6 y ataque al rey si logran frenar el contrajuego en el ala de dama.',
      ],
      planesNegras: [
        'Empujar ...b4 o romper el centro con ...e5 y ...c5 atacando la base d4.',
        'Activar el alfil de c8 en b7 para apuntar contra el peón de e4.',
        'Mantener el rey seguro tras ...O-O y aprovechar su ventaja espacial en el flanco de dama.',
      ],
      transicionMedioJuego:
        'Posición muy activa y equilibrada (+0.31 Stockfish 19) con fuerte iniciativa negra en el ala de dama.',
    },
    verifiedMoves: mv([
      ['e4', 32], ['d6', 55], ['d4', 38], ['Nf6', 56], ['Nc3', 46], ['g6', 59],
      ['Bg5', 52], ['c6', 73], ['Qd2', 87], ['b5', 73], ['Bd3', 73], ['Nbd7', 68],
      ['Nf3', 53], ['Bg7', 84], ['O-O', 44], ['O-O', 45], ['e5', 48], ['dxe5', 50],
      ['dxe5', 45], ['Ng4', 29], ['e6', 29], ['fxe6', 36], ['Be4', 31], ['Bb7', 28],
      ['Rad1', 27], ['Ngf6', 22],
    ]),
    overrides: {
      7: {
        narracion: 'Respuesta moderna contra la Variante Byrne (4...c6): ignora la presión sobre f6 y prepara de inmediato la expansión ...b5 en el ala de dama.',
        sentido: 'Mantener el rey seguro mientras se genera un contrajuego veloz que frena el plan blanco O-O-O.',
        amenaza: 'Avanzar 5...b5 amenazando ...b4 para desviar al defensor del peón de e4.',
        intencion: 'Neutralizar el agresivo esquema Ag5-Dd2 con iniciativa en el flanco opuesto.',
      },
      9: {
        narracion: 'Con 5...b5, las Negras ganan valioso espacio en el flanco de dama y obligan a las Blancas a vigilar constantemente el golpe ...b4.',
        sentido: 'Disuadir el enroque largo blanco y preparar ...Ab7 o ...b4 contra el caballo de c3.',
        amenaza: 'Jugar ...b4 expulsando al caballo de c3 y capturando el peón de e4.',
        intencion: 'Completar el desarrollo armónico ...Cbd7, ...Ag7 y ...O-O con gran actividad.',
      },
    },
  },
  {
    id: 'pirc-austrian',
    repertoireId: 'pirc',
    name: 'Ataque Austriaco',
    shortName: 'Ataque Austriaco',
    eco: 'B09',
    character: 'Contragolpe táctico contra la tormenta 4.f4',
    difficulty: 'Avanzado',
    difficultyOrder: 5,
    previewPly: 10,
    color: 'b',
    tagline: 'Detona el ambicioso centro 4.f4 con el inmediato golpe 5...c5 y la activa ...Da5',
    plans: {
      resumenPosicion:
        'El Ataque Austriaco (4.f4) es el test más feroz contra la Defensa Pirc: las Blancas levantan una muralla d4-e4-f4 para arrollar con e5. Las Negras responden con la línea principal de élite 5...c5! 6.dxc5 Da5 7.Ad3 Dxc5, desarticulando el centro blanco antes de que e5 cobre fuerza.',
      estructuraPeones:
        'Centro blanco despojado de su peón d4; quedan los peones en e4 y f4 frente a la sólida estructura negra con columna c semiabierta y el rey blanco todavía en el centro.',
      planesBlancas: [
        'Enrocar corto con Ae3, O-O y aprovechar su ventaja de espacio con e5 o f5.',
        'Lanzar un ataque sobre el flanco de rey negro mediante Dh4, Tae1 y f5.',
        'Evitar perder tiempos frente a la actividad de la dama negra en c5.',
      ],
      planesNegras: [
        'Atacar el centro y la diagonal a7-g1 con la dama en c5, ...Cc6, ...Ag4 y ...Tfc8.',
        'Vigilar la casilla e5 y responder a Ae3 con ...Da5 manteniendo gran actividad.',
        'Explotar las casillas negras debilitadas por 4.f4 gracias al poderoso alfil de g7.',
      ],
      transicionMedioJuego:
        'Contrajuego clásico de nivel magistral (+0.41 Stockfish 19) que desarma la peligrosidad del Ataque Austriaco.',
    },
    verifiedMoves: mv([
      ['e4', 32], ['d6', 55], ['d4', 38], ['Nf6', 56], ['Nc3', 46], ['g6', 59],
      ['f4', 70], ['Bg7', 65], ['Nf3', 58], ['c5', 66], ['dxc5', 49], ['Qa5', 49],
      ['Bd3', 49], ['Qxc5', 49], ['Qe2', 54], ['O-O', 46], ['Be3', 33], ['Qa5', 37],
      ['O-O', 34], ['Bg4', 34], ['h3', 35], ['Bxf3', 28], ['Qxf3', 39], ['Nc6', 46],
      ['a3', 15], ['Nd7', 22],
    ]),
    overrides: {
      9: {
        narracion: '¡El contragolpe de élite contra el Ataque Austriaco (5...c5)! En vez de esperar pasivamente el rodillo e5, las Negras atacan el centro al instante.',
        sentido: 'Destruir el apoyo del peón de d4 aprovechando que 4.f4 debilitó la diagonal a7-g1.',
        amenaza: 'Recuperar en c5 con ...Da5 clavando el caballo de c3 e impidiendo el cómodo enroque blanco.',
        intencion: 'Cambiar un duelo defensivo por una batalla abierta muy favorable al alfil de g7.',
      },
      13: {
        narracion: 'Con 7...Dxc5, las Negras recuperan el peón y bloquean temporalmente el enroque corto blanco controlando toda la diagonal g1-a7.',
        sentido: 'Mantener al rey blanco incómodo mientras las Negras enrocan y despliegan ...Cc6 y ...Ag4.',
        amenaza: 'Completar el desarrollo con ...O-O, ...Cc6 y ...Td8 atacando las debilidades blancas.',
        intencion: 'Conseguir plena igualdad dinámica contra el arma más agresiva contra la Pirc.',
      },
    },
  },
  {
    id: 'pirc-chinese',
    repertoireId: 'pirc',
    name: 'Sistema Chino',
    shortName: 'Sistema Chino',
    eco: 'B07',
    character: 'Contragolpe central castigando la prematura 5.g4',
    difficulty: 'Avanzado',
    difficultyOrder: 6,
    previewPly: 10,
    color: 'b',
    tagline: 'Castiga la ultra-agresiva 5.g4 frenando g5 con ...h6 y demoliendo el centro con ...c5 y ...e6',
    plans: {
      resumenPosicion:
        'En el Sistema Chino o Ataque Bayoneta (4.Ae2 Ag7 5.g4), las Blancas lanzan un asalto de peones en el ala de rey desde la jugada 5. Las Negras aplican la ley clásica del ajedrez: frenan el ala con 5...h6 y responden a un ataque de flanco demoliendo el centro con 6...c5! y 7...e6!.',
      estructuraPeones:
        'El avance blanco g4-h4 deja gravemente debilitado su propio flanco de rey, mientras las Negras abren las columnas centrales contra un rey blanco sin refugio.',
      planesBlancas: [
        'Buscar complicaciones tácticas lanzando g5 o h5 para justificar la exposición de su ala de rey.',
        'Intentar enrocar largo o consolidar las piezas antes de que el centro explote.',
        'Atacar la columna d aprovechando el peón retrasado negro en d6.',
      ],
      planesNegras: [
        'Completar el desarrollo rápido con ...Cc6, ...d5 o ...Da5 castigando al rey blanco en e1.',
        'Explotar las enormes debilidades creadas en g4 y f4 por el imprudente avance blanco.',
        'Controlar la casilla d5 y disfrutar de un alfil de casillas claras muy activo en e6.',
      ],
      transicionMedioJuego:
        'Las Negras incluso toman ventaja (-0.12 Stockfish 19) demostrando que 5.g4 se refuta rompiendo el centro.',
    },
    verifiedMoves: mv([
      ['e4', 32], ['d6', 55], ['d4', 38], ['Nf6', 56], ['Nc3', 46], ['g6', 59],
      ['Be2', 46], ['Bg7', 48], ['g4', 41], ['h6', 33], ['h4', 27], ['c5', 42],
      ['d5', 51], ['e6', 39], ['dxe6', -27], ['Bxe6', -33], ['Nh3', -30], ['Nc6', -30],
      ['Nf4', -30], ['Qe7', -4], ['Nxe6', -5], ['Qxe6', -16], ['Nd5', -16], ['O-O-O', -16],
      ['f3', -16], ['Ne7', -28],
    ]),
    overrides: {
      9: {
        narracion: 'Profilaxis impecable ante 5.g4 (5...h6): frena g5 con ganancia de tiempo y prepara el contraataque inmediato en el centro.',
        sentido: 'Impedir que el caballo de f6 sea desalojado de golpe mientras las Blancas debilitan su propia ala de rey.',
        amenaza: 'Contraatacar al instante con ...c5 y ...e6 abriendo líneas contra el rey blanco.',
        intencion: 'Aplicar el principio clásico: a un ataque prematuro de flanco se responde en el centro.',
      },
      13: {
        narracion: '¡Doble ruptura demoledora (...c5 y 7...e6)! Las Negras abren el centro de par en par mientras el rey blanco no tiene ningún flanco seguro.',
        sentido: 'Castigar el retraso de desarrollo blanco y la sobreextensión de los peones g4 y h4.',
        amenaza: 'Recapturar ...Axe6 y desplegar ...Cc6, ...Da5 y ...O-O-O con enorme iniciativa.',
        intencion: 'Tomar el mando de la partida refutando estratégicamente el Sistema Chino.',
      },
    },
  },
];

// ============================================================================
// 8. DEFENSA HOLANDESA (A80–A99)
// ============================================================================
const DUTCH_BLUEPRINTS: CompactLineBlueprint[] = [
  {
    id: 'dutch-stonewall',
    repertoireId: 'dutch',
    name: 'Muro de Piedra',
    shortName: 'Muro de Piedra',
    eco: 'A90',
    character: 'Fortaleza de peones con dominio absoluto de e4',
    difficulty: 'Base',
    difficultyOrder: 1,
    previewPly: 10,
    color: 'b',
    tagline: 'Erige la muralla c6-d5-e6-f5, protege tu alfil con ...De7 y controla la casilla clave e4',
    plans: {
      resumenPosicion:
        'El Muro de Piedra (Stonewall) es la estructura más reconocible de la Defensa Holandesa: las Negras colocan sus peones en c6-d5-e6-f5 para adueñarse de la casilla e4, evitan el cambio de su valioso alfil de d6 con 7...De7 y preparan un peligroso ataque en el flanco de rey.',
      estructuraPeones:
        'Cadena firme de peones negros en casillas claras (c6-d5-e6-f5) que otorga un control férreo de e4 a cambio de vigilar la casilla débil e5.',
      planesBlancas: [
        'Cambiar los alfiles de casillas negras con Aa3 para explotar el hueco de e5.',
        'Colocar un caballo permanente en e5 y abrir el flanco de dama con c5 o b4.',
        'Atacar la columna c o preparar el avance f3-e4 si las Negras ceden el control central.',
      ],
      planesNegras: [
        'Plantar un caballo poderoso en e4 respaldado por f5 y d5.',
        'Activar el alfil de c8 mediante la maniobra clásica ...Ad7-e8-h5 hacia el flanco de rey.',
        'Lanzar un ataque directo sobre el enroque blanco con ...Tf6-h6 y ...g5.',
      ],
      transicionMedioJuego:
        'Fortaleza estratégica clásica y muy fiable (+0.35 Stockfish 19) con planes de ataque cristalinos en el ala de rey.',
    },
    verifiedMoves: mv([
      ['d4', 25], ['f5', 57], ['g3', 60], ['Nf6', 63], ['Bg2', 56], ['e6', 52],
      ['Nf3', 44], ['d5', 48], ['O-O', 43], ['Bd6', 41], ['c4', 39], ['c6', 42],
      ['b3', 41], ['Qe7', 43], ['Bb2', 22], ['O-O', 31], ['Qc1', 33], ['b6', 34],
      ['Ba3', 32], ['Bb7', 31], ['Bxd6', 34], ['Qxd6', 31], ['Qa3', 41], ['Qxa3', 34],
      ['Nxa3', 27], ['Nbd7', 27],
    ]),
    overrides: {
      7: {
        narracion: 'Con 4...d5, las Negras erigen el célebre Muro de Piedra, fijando su cadena en casillas claras para controlar con firmeza la casilla e4.',
        sentido: 'Establecer una estructura sólida de bloqueo que garantiza planes claros en el ala de rey.',
        amenaza: 'Instalar un caballo dominante en e4 y lanzar un ataque de piezas contra el enroque blanco.',
        intencion: 'Conducir la partida a una lucha estratégica asimétrica muy cómoda para las Negras.',
      },
      13: {
        narracion: 'Profilaxis magistral del Muro de Piedra moderno (7...De7): impide el plan blanco Aa3 que busca cambiar el preciado alfil negro de d6.',
        sentido: 'Proteger la casilla a3 y conservar el alfil de casillas negras para vigilar el hueco de e5.',
        amenaza: 'Completar el enroque con ...O-O y activar el alfil de c8 por la ruta ...Ad7-e8-h5.',
        intencion: 'Evitar la estrategia ideal de las Blancas y consolidar un Muro de Piedra perfecto.',
      },
    },
  },
  {
    id: 'dutch-leningrad',
    repertoireId: 'dutch',
    name: 'Sistema Leningrado',
    shortName: 'Sistema Leningrado',
    eco: 'A87',
    character: 'Dinámica con fianchetto ...Ag7 y ruptura ...e5',
    difficulty: 'Base',
    difficultyOrder: 2,
    previewPly: 10,
    color: 'b',
    tagline: 'Combina 1...f5 con el fianchetto ...Ag7, prepara ...e5 con ...De8 y maniobra con ...Ca6',
    plans: {
      resumenPosicion:
        'El Sistema Leningrado fusiona la agresividad de la Defensa Holandesa (1...f5) con el dinamismo hipermoderno de la India de Rey (...g6 y ...Ag7). Con 7...De8 y 8...Ca6, las Negras preparan la ruptura central ...e5 sin obstruir su peón de c7 ni el alfil de c8.',
      estructuraPeones:
        'Frente flexible f5-d6-g6 con fianchetto en g7 apuntando al flanco de dama y listo para golpear el centro con ...e5 o ...c6.',
      planesBlancas: [
        'Aprovechar el avance d5 para ganar espacio y presionar la casilla e6 con Cd4.',
        'Atacar el flanco de dama con Tb1, b4 y c5 antes de que las Negras activen sus piezas.',
        'Controlar la ruptura ...e5 y castigar cualquier debilitamiento de la diagonal a2-g8.',
      ],
      planesNegras: [
        'Ejecutar la ruptura liberadora ...e5 (o ...c6 y ...e5) abriendo la posición para el alfil de g7.',
        'Recolocar el caballo desde a6 a c5 o c7 para presionar el centro y el ala de dama.',
        'Activar la dama por f7 o h5 apoyando un contraataque dinámico en el flanco de rey.',
      ],
      transicionMedioJuego:
        'Lucha asimétrica moderna de doble filo (+0.56 Stockfish 19) ideal para jugadores combativos que buscan ganar con Negras.',
    },
    verifiedMoves: mv([
      ['d4', 25], ['f5', 57], ['g3', 60], ['Nf6', 63], ['Bg2', 56], ['g6', 53],
      ['Nf3', 55], ['Bg7', 61], ['O-O', 56], ['O-O', 56], ['c4', 60], ['d6', 62],
      ['Nc3', 55], ['Qe8', 54], ['d5', 50], ['Na6', 55], ['Rb1', 50], ['Bd7', 62],
      ['b4', 59], ['c6', 71], ['dxc6', 66], ['bxc6', 64], ['a3', 56], ['Nc7', 60],
      ['Bb2', 55], ['Ne6', 73],
    ]),
    overrides: {
      13: {
        narracion: 'Jugada insignia del Sistema Leningrado (7...De8): la dama apoya el avance central ...e5 y deja abierta la opción de saltar hacia el flanco de rey.',
        sentido: 'Preparar la ruptura liberadora ...e5 que da vida al alfil de g7 y al peón de f5.',
        amenaza: 'Avanzar ...e5 en la siguiente jugada tomando espacio en el centro y el ala de rey.',
        intencion: 'Transformar el desarrollo lento inicial en una ofensiva dinámica en ambos flancos.',
      },
      15: {
        narracion: 'Maniobra típica de gran maestro en la Leningrado (8...Ca6): mantiene libre el peón de c7 y dirige el caballo hacia c5 o c7.',
        sentido: 'Evitar encerrar el alfil de c8 y reservarse ...c6 o ...Cc5 contra la cadena blanca c4-d5.',
        amenaza: 'Saltar a c5 dominando e4 o apoyar ...c6 para socavar el peón avanzado de d5.',
        intencion: 'Conservar máxima flexibilidad estructural y dinamismo de piezas menores.',
      },
    },
  },
  {
    id: 'dutch-classical',
    repertoireId: 'dutch',
    name: 'Holandesa Clásica',
    shortName: 'Holandesa Clásica',
    eco: 'A96',
    character: 'Ataque romántico al enroque con ...De8-h5',
    difficulty: 'Intermedio',
    difficultyOrder: 3,
    previewPly: 10,
    color: 'b',
    tagline: 'Desarrolla ...Ae7, ...d6 y traslada la dama con el clásico salto ...De8-h5 hacia el rey blanco',
    plans: {
      resumenPosicion:
        'La Holandesa Clásica (Variante Ilyin-Zhenevsky) es la línea más romántica y directa de la apertura: tras consolidar el flanco de rey con ...Ae7, ...O-O y ...d6, las Negras ejecutan la icónica transferencia de dama ...De8-h5 apuntando directamente a h2 y al enroque blanco.',
      estructuraPeones:
        'Estructura flexible d6-e6-f5 donde las Negras preparan ...e5 o el ataque directo de piezas en el flanco de rey.',
      planesBlancas: [
        'Contraatacar en el centro con e4 para castigar la excursión de la dama negra al flanco de rey.',
        'Expandirse en el flanco de dama con b4, Ab2 y c5.',
        'Frenar la amenaza ...Cg4 con h3 y simplificar las piezas atacantes negras.',
      ],
      planesNegras: [
        'Coordinar el ataque al enroque blanco con ...Dh5, ...Cg4, ...e5 y ...f4.',
        'Activar el caballo de b8 por c6 o d7 para sostener la ruptura central ...e5.',
        'Presionar h2 y f3 generando amenazas tácticas constantes sobre el rey blanco.',
      ],
      transicionMedioJuego:
        'Posición llena de veneno atacante (+0.79 Stockfish 19) donde el traslado ...De8-h5 plantea problemas reales al rey blanco.',
    },
    verifiedMoves: mv([
      ['d4', 25], ['f5', 57], ['g3', 60], ['Nf6', 63], ['Bg2', 56], ['e6', 52],
      ['Nf3', 44], ['Be7', 45], ['O-O', 46], ['O-O', 40], ['c4', 43], ['d6', 60],
      ['Nc3', 54], ['Qe8', 62], ['Qc2', 65], ['Qh5', 80], ['b3', 53], ['Nc6', 57],
      ['Bb2', 62], ['Bd7', 59], ['Rad1', 56], ['Rf7', 56], ['Qc1', 76], ['Ne4', 69],
      ['d5', 75], ['Nxc3', 52],
    ]),
    overrides: {
      13: {
        narracion: 'Con 7...De8, las Negras inician el famoso viaje de la dama de la Holandesa Clásica rumbo al flanco de rey.',
        sentido: 'Trasladar la dama a h5 para presionar el enroque blanco y apoyar la futura ruptura ...e5.',
        amenaza: 'Jugar 8...Dh5 seguida de ...Cg4 o ...e5 creando amenazas de ataque en el ala de rey.',
        intencion: 'Generar iniciativa agresiva sobre las casillas oscuras alrededor del rey rival.',
      },
      15: {
        narracion: '¡La dama aterriza en h5 (8...Dh5)! Desde aquí coordina con el caballo de f6 y el futuro avance ...e5-...f4 contra el rey blanco.',
        sentido: 'Establecer presión directa sobre h2 y preparar un ataque clásico en el ala de rey.',
        amenaza: 'Continuar con ...Cc6 y ...e5 abriendo el alfil de c8 hacia el ataque.',
        intencion: 'Mantener a las Blancas en alerta defensiva mientras se despliega toda la armada negra.',
      },
    },
  },
  {
    id: 'dutch-staunton',
    repertoireId: 'dutch',
    name: 'Contra Gambito Staunton',
    shortName: 'Contra Gambito Staunton',
    eco: 'A83',
    character: 'Refutación precisa del gambito 2.e4',
    difficulty: 'Intermedio',
    difficultyOrder: 4,
    previewPly: 8,
    color: 'b',
    tagline: 'Acepta 2.e4, contraataca con ...Cc6-...Ce5-...Cf7 ganando la pareja de alfiles y pateando con ...f5',
    plans: {
      resumenPosicion:
        'El Gambito Staunton (2.e4!?) intenta castigar de golpe 1...f5 con un ataque rápido al flanco de rey. La respuesta moderna de gran maestro (4...Cc6! 5.d5 Ce5 6.Dd4 Cf7! 7.Axf6 exf6) neutraliza todo el veneno: las Negras ganan la pareja de alfiles, devuelven el peón en óptimas condiciones y rechazan al caballo con 8...f5.',
      estructuraPeones:
        'Peones doblados en f6/f5 pero pareja de alfiles negra y juego fluido con ...g6, ...Ag7 y ...O-O.',
      planesBlancas: [
        'Retirar el caballo y intentar aprovechar el ligero retraso de desarrollo negro con Ad3 y Ce2.',
        'Atacar las casillas claras alrededor del rey negro antes de que logre enrocar.',
        'Presionar la columna e semiabierta con Te1.',
      ],
      planesNegras: [
        'Fianchettar el alfil en g7 (...g6, ...Ag7) y enrocar corto con absoluta seguridad.',
        'Aprovechar la pareja de alfiles abriendo la posición con ...d6 y ...Ae5.',
        'Convertir la ventaja de los dos alfiles en iniciativa duradera durante el medio juego.',
      ],
      transicionMedioJuego:
        'Igualdad absoluta y muy cómoda para las Negras (+0.06 Stockfish 19), anulando por completo el Gambito Staunton.',
    },
    verifiedMoves: mv([
      ['d4', 25], ['f5', 57], ['e4', 20], ['fxe4', 10], ['Nc3', 17], ['Nf6', 0],
      ['Bg5', 13], ['Nc6', 58], ['d5', 36], ['Ne5', 41], ['Qd4', 15], ['Nf7', 16],
      ['Bxf6', 3], ['exf6', 10], ['Nxe4', 16], ['f5', -10], ['Ng3', -30], ['g6', -35],
      ['O-O-O', -59], ['Bh6+', -69], ['f4', -70], ['O-O', -84], ['Nf3', -75], ['Bg7', -82],
      ['Qd2', -83], ['b5', -65],
    ]),
    overrides: {
      7: {
        narracion: 'Antídoto maestro contra el Gambito Staunton (4...Cc6!): provoca 5.d5 para trasladar el caballo a la casilla defensiva ideal f7.',
        sentido: 'Impedir el cómodo desarrollo blanco y preparar el contraataque sobre el alfil de g5.',
        amenaza: 'Saltar ...Ce5 y ...Cf7 atacando el alfil de g5 y protegiendo el punto crítico h8-e5.',
        intencion: 'Neutralizar la iniciativa del gambito y hacerse con la pareja de alfiles.',
      },
      15: {
        narracion: 'Con 8...f5, las Negras ganan un tiempo importante expulsando al caballo central blanco y abriendo la gran diagonal para el fianchetto ...g6-...Ag7.',
        sentido: 'Liberar la casilla f6, ganar espacio y activar la pareja de alfiles sin perder tiempos.',
        amenaza: 'Desarrollar ...g6, ...Ag7 y ...O-O con excelente actividad y pareja de alfiles.',
        intencion: 'Dejar sin compensación el gambito blanco y luchar por la ventaja en el medio juego.',
      },
    },
  },
  {
    id: 'dutch-bg5',
    repertoireId: 'dutch',
    name: 'Línea Alfil g5',
    shortName: 'Línea Alfil g5',
    eco: 'A80',
    character: 'Dinámica y táctica contra la molesta 2.Ag5',
    difficulty: 'Avanzado',
    difficultyOrder: 5,
    previewPly: 8,
    color: 'b',
    tagline: 'Esquiva la clavada con 2...g6 y ...Ag7, toma el peón e4 y contraataca el centro con ...d5 y ...c5',
    plans: {
      resumenPosicion:
        'El sistema Anti-Holandés 2.Ag5 busca molestar el desarrollo natural ...Cf6 y ...e6. Las Negras responden con la energética receta Leningrado 2...g6 y 3...Ag7: aceptan el gambito central 4.e4 fxe4, golpean el centro con 5...d5 y rematan con 8...c5 abriendo la diagonal del alfil de g7.',
      estructuraPeones:
        'Centro abierto y activo con peón negro en d5 y ruptura ...c5 atacando la estructura blanca mientras el rey negro ya está seguro.',
      planesBlancas: [
        'Completar el desarrollo con Dd2, O-O y aprovechar su control de la columna e.',
        'Atacar el centro negro si las Negras debilitan d5 tras ...c5.',
        'Buscar presión sobre el enroque negro aprovechando el alfil activo de g5.',
      ],
      planesNegras: [
        'Presionar inmediatamente d4 con ...c5, ...Cc6 y el poderoso alfil de g7.',
        'Neutralizar el alfil blanco de g5 con ...h6 o ...Af5 desarrollando todas las piezas con ritmo.',
        'Explotar el enroque rápido para tomar la iniciativa central antes que las Blancas.',
      ],
      transicionMedioJuego:
        'Juego vivo y excelente contrajuego central (+0.77 Stockfish 19) neutralizando el molesto sistema 2.Ag5.',
    },
    verifiedMoves: mv([
      ['d4', 25], ['f5', 57], ['Bg5', 41], ['g6', 59], ['Nc3', 48], ['Bg7', 42],
      ['e4', 26], ['fxe4', 30], ['Nxe4', 32], ['d5', 16], ['Nc3', 14], ['Nf6', 48],
      ['Nf3', 11], ['O-O', 36], ['Be2', 33], ['c5', 80], ['dxc5', 83], ['Nc6', 72],
      ['O-O', 69], ['Kh8', 69], ['h3', 100], ['Bf5', 81], ['Bd3', 75], ['e5', 54],
      ['Bxf5', 54], ['gxf5', 57],
    ]),
    overrides: {
      9: {
        narracion: 'Golpe central oportuno (5...d5): gana un tiempo vital sobre el caballo blanco de e4 y conquista espacio central con total fluidez.',
        sentido: 'Aprovechar que el alfil ya está en g7 para reclamar el centro y bloquear la diagonal del alfil blanco.',
        amenaza: 'Seguir con ...Cf6, ...O-O y la ruptura ...c5 contra el peón de d4.',
        intencion: 'Demostrar que el alfil en g5 queda descolocado ante un centro negro ágil.',
      },
      15: {
        narracion: 'Con el rey ya enrocado, 8...c5 ataca de raíz el peón blanco de d4 y libera toda la potencia del alfil de g7.',
        sentido: 'Desestabilizar el centro blanco mientras las Blancas todavía no han puesto a salvo su rey.',
        amenaza: 'Abrir el tablero con ...cxd4 y ...Cc6 tomando la iniciativa táctica.',
        intencion: 'Conseguir juego abierto muy activo para todas las piezas menores negras.',
      },
    },
  },
  {
    id: 'dutch-positional',
    repertoireId: 'dutch',
    name: 'Esquema Posicional',
    shortName: 'Esquema Posicional',
    eco: 'A84',
    character: 'Fusión Nimzo-Holandesa de control central',
    difficulty: 'Avanzado',
    difficultyOrder: 6,
    previewPly: 10,
    color: 'b',
    tagline: 'Combina 1...f5 con la clavada nimzoindia ...Ab4, cambia en c3 y domina e4 con ...b6 y ...Ab7',
    plans: {
      resumenPosicion:
        'Cuando las Blancas eligen un esquema clásico sin g3 (2.c4 y 3.Cc3), las Negras disponen del elegante híbrido Nimzo-Holandés: 4...Ab4! clava el caballo, fuerza 6...Axc3+ y despliega el fianchetto ...b6 y ...Ab7, logrando un control posicional absoluto de la casilla e4.',
      estructuraPeones:
        'Control férreo negro sobre las casillas negras centrales (e4) gracias a f5, ...Cf6 y ...Ab7 frente a la pareja de alfiles blanca.',
      planesBlancas: [
        'Activar el alfil en g2 y buscar la ruptura central d5 o e4 para abrir la posición a sus alfiles.',
        'Atacar el flanco de dama negro aprovechando que el alfil de casillas oscuras negro desapareció.',
        'Disputar la gran diagonal a1-h8 con Ag2 y Te1.',
      ],
      planesNegras: [
        'Instalar el caballo en el puesto avanzado de e4 (...Ce4) tras completar ...d6 y ...Cd7.',
        'Presionar la gran diagonal a8-h1 con el alfil de b7 mirando directamente al rey blanco.',
        'Lanzar un ataque temático en el flanco de rey si las Blancas no logran abrir el centro.',
      ],
      transicionMedioJuego:
        'Igualdad absoluta y gran armonía estratégica (+0.05 Stockfish 19) combinando lo mejor de la Nimzoindia y la Holandesa.',
    },
    verifiedMoves: mv([
      ['d4', 25], ['f5', 57], ['c4', 53], ['Nf6', 47], ['Nc3', 39], ['e6', 42],
      ['Nf3', 42], ['Bb4', 41], ['Qc2', 28], ['O-O', 33], ['a3', 13], ['Bxc3+', 8],
      ['Qxc3', 15], ['b6', 2], ['g3', 15], ['Bb7', 7], ['Bg2', 8], ['d6', 21],
      ['O-O', 19], ['Nbd7', 13], ['b4', 12], ['a5', 12], ['Bb2', 14], ['Qe7', 12],
      ['Rfd1', 11], ['Be4', 8],
    ]),
    overrides: {
      7: {
        narracion: 'Transposición astuta al espíritu Nimzoindio (4...Ab4): clava el caballo de c3 y refuerza por completo el dominio negro de e4.',
        sentido: 'Impedir el cómodo avance e4 y cambiar un alfil menos útil en estructuras holandesas por un caballo central clave.',
        amenaza: 'Enrocar rápido, cambiar en c3 y fianchettar ...b6-...Ab7 con pleno control estratégico.',
        intencion: 'Conseguir un medio juego posicional limpio donde el punto e4 pertenece a las Negras.',
      },
      15: {
        narracion: 'Con 8...Ab7, las Negras coronan la armonía Nimzo-Holandesa: el alfil domina la gran diagonal y neutraliza el fianchetto blanco de g2.',
        sentido: 'Apoyar el inminente salto ...Ce4 y apuntar directamente hacia el futuro enroque blanco.',
        amenaza: 'Instalar un caballo imparable en e4 y seguir con ...d6 y ...Cd7.',
        intencion: 'Alcanzar igualdad completa y luchar por la iniciativa sobre las casillas claras.',
      },
    },
  },
];

// ============================================================================
// 9. DEFENSA ALEKHINE (B02–B05)
// ============================================================================
const ALEKHINE_BLUEPRINTS: CompactLineBlueprint[] = [
  {
    id: 'alekhine-modern',
    repertoireId: 'alekhine',
    name: 'Variante Moderna',
    shortName: 'Variante Moderna',
    eco: 'B05',
    character: 'Clásica y sólida con clavada ...Ag4',
    difficulty: 'Base',
    difficultyOrder: 1,
    previewPly: 8,
    color: 'b',
    tagline: 'Provoca 2.e5, golpea con ...d6 y clava f3 con 4...Ag4 logrando una estructura sana tras ...cxd6',
    plans: {
      resumenPosicion:
        'La Variante Moderna (4.Cf3 Ag4) es la línea más respetada y fiable de la Defensa Alekhine. Tras atraer el peón blanco a e5 y minarlo con 3...d6, las Negras clavan el caballo de f3 con 4...Ag4, desarrollan con orden ...e6 y ...Ae7 y tras 8.exd6 cxd6 obtienen un centro elástico listo para presionar d4.',
      estructuraPeones:
        'Peón blanco avanzado en c4-d4 frente a la sólida formación negra d6-e6 con casilla fuerte en d5 y presión sobre d4.',
      planesBlancas: [
        'Aprovechar su ligera ventaja espacial con Cc3, Ae3 y b3 o h3 ganando la pareja de alfiles.',
        'Atacar la columna e y presionar el peón retrasado negro en d6.',
        'Preparar d5 en el momento oportuno para abrir el tablero a sus alfiles.',
      ],
      planesNegras: [
        'Completar el desarrollo con ...O-O, ...Cc6 y ...d5 rompiendo el centro blanco en condiciones ideales.',
        'Presionar el peón de d4 con ...Af6 y ...Axf3 si las Blancas no refuerzan el centro.',
        'Aprovechar la seguridad de su estructura sin debilidades para contragolpear.',
      ],
      transicionMedioJuego:
        'Posición clásica muy bien estructurada (+0.68 Stockfish 19) donde la ruptura ...d5 o la presión ...Af6 ofrecen excelente contrajuego.',
    },
    verifiedMoves: mv([
      ['e4', 32], ['Nf6', 54], ['e5', 64], ['Nd5', 56], ['d4', 51], ['d6', 55],
      ['Nf3', 58], ['Bg4', 85], ['Be2', 85], ['e6', 89], ['O-O', 74], ['Be7', 86],
      ['c4', 75], ['Nb6', 79], ['exd6', 68], ['cxd6', 71], ['Nc3', 69], ['O-O', 75],
      ['Be3', 30], ['d5', 32], ['c5', 32], ['Bxf3', 28], ['Bxf3', 20], ['Nc4', 21],
      ['Bc1', 26], ['Nc6', 31],
    ]),
    overrides: {
      1: {
        narracion: 'La provocación genial de Alexander Alekhine (1...Cf6): ataca de inmediato e4 invitando a las Blancas a adelantar sus peones centrales.',
        sentido: 'Atraer la masa de peones blancos hacia adelante para luego minarla y atacarla con piezas ágiles.',
        amenaza: 'Capturar en e4 si las Blancas no defienden el peón, o golpear e5 con ...d6 tras 2.e5 Cd5.',
        intencion: 'Conducir la partida a una batalla hipermoderna fuera de las líneas trilladas de 1.e4.',
      },
      7: {
        narracion: 'Jugada clave de la Variante Moderna (4...Ag4): saca el alfil de casillas claras fuera de la cadena antes de jugar ...e6 y presiona d4 indirectamente.',
        sentido: 'Clavar al caballo de f3 para debilitar el control blanco sobre el centro d4-e5.',
        amenaza: 'Seguir con ...e6, ...Ae7 y ...Cc6 acumulando presión sobre el centro blanco.',
        intencion: 'Conseguir un desarrollo armónico sin encerrar al alfil de c8.',
      },
    },
  },
  {
    id: 'alekhine-exchange',
    repertoireId: 'alekhine',
    name: 'Variante del Cambio',
    shortName: 'Variante del Cambio',
    eco: 'B03',
    character: 'Asimétrica con fianchetto ...Ag7 contra d4',
    difficulty: 'Base',
    difficultyOrder: 2,
    previewPly: 10,
    color: 'b',
    tagline: 'Recaptura 5...cxd6 para desbalancear la posición, fianchetta ...Ag7 y apunta directo a d4',
    plans: {
      resumenPosicion:
        'En la Variante del Cambio (4.c4 Cb6 5.exd6), las Blancas renuncian a la tensión de e5 para buscar una ventaja posicional tranquila. Con la ambiciosa recaptura 5...cxd6, las Negras desequilibran la estructura, instalan el fianchetto ...g6 y ...Ag7 y lanzan una presión feroz sobre d4 y c4.',
      estructuraPeones:
        'Estructura asimétrica con mayoría central negra (d6-e7) frente al frente avanzado blanco c4-d4; las Negras buscan ...d5 o ...e5.',
      planesBlancas: [
        'Sostener d4 con Ae2, Cf3 y O-O y aprovechar su ventaja de espacio en el flanco de dama con b3 y d5.',
        'Atacar el caballo de b6 con c5 si las Negras no reaccionan a tiempo.',
        'Dominar la columna e abierta con Te1.',
      ],
      planesNegras: [
        'Presionar d4 con ...Ag7, ...Cc6, ...Ag4 y la eventual ruptura ...d5 o ...e5.',
        'Vigilar el avance blanco c5 y aprovechar las casillas oscuras con el alfil de g7.',
        'Activar las torres en c8 y e8 creando contrajuego dinámico en el centro.',
      ],
      transicionMedioJuego:
        'Lucha asimétrica muy dinámica (+0.38 Stockfish 19) donde el alfil de g7 brinda magnífico contrajuego negro.',
    },
    verifiedMoves: mv([
      ['e4', 32], ['Nf6', 54], ['e5', 64], ['Nd5', 56], ['d4', 51], ['d6', 55],
      ['c4', 53], ['Nb6', 57], ['exd6', 44], ['cxd6', 59], ['Nc3', 46], ['g6', 39],
      ['Be3', 55], ['Bg7', 33], ['Rc1', 43], ['O-O', 46], ['b3', 25], ['e5', 33],
      ['dxe5', 28], ['dxe5', 28], ['Qxd8', 32], ['Rxd8', 32], ['c5', 25], ['N6d7', 32],
      ['Bc4', 28], ['Nc6', 33],
    ]),
    overrides: {
      9: {
        narracion: 'Decisión combativa clave (5...cxd6): en vez de la pasiva 5...exd6, las Negras abren la columna c y crean una mayoría central muy móvil.',
        sentido: 'Mantener vivas las rupturas ...d5 y ...e5 y preparar el potente fianchetto ...g6 y ...Ag7.',
        amenaza: 'Apuntar toda la artillería sobre d4 y c4 buscando una lucha desequilibrada para ganar.',
        intencion: 'Evitar posiciones simétricas y jugar activamente contra los peones avanzados blancos.',
      },
      13: {
        narracion: 'Con 7...Ag7, el alfil negro toma el mando de la gran diagonal apuntando directamente al peón blanco de d4.',
        sentido: 'Coordinar presión a distancia sobre el centro blanco mientras se asegura el enroque corto.',
        amenaza: 'Seguir con ...O-O, ...Cc6 y ...d5 o ...Ag4 dinamitando el centro blanco.',
        intencion: 'Conseguir una posición muy activa de estilo Grünfeld dentro de la Defensa Alekhine.',
      },
    },
  },
  {
    id: 'alekhine-two-pawns',
    repertoireId: 'alekhine',
    name: 'Ataque de los Dos Peones',
    shortName: 'Ataque de los Dos Peones',
    eco: 'B02',
    character: 'Contragolpe limpio contra la persecución c4-c5',
    difficulty: 'Intermedio',
    difficultyOrder: 3,
    previewPly: 8,
    color: 'b',
    tagline: 'Devuelve el caballo a d5 tras 4.c5, asegura el centro con ...e6 y desarma la cadena con ...d6 y ...cxd6',
    plans: {
      resumenPosicion:
        'En el Ataque de los Dos Peones o Persecución (3.c4 Cb6 4.c5), las Blancas persiguen al caballo sin desarrollar piezas menores. Las Negras responden con absoluta calma: vuelven con 4...Cd5, sostienen el puesto con 5...e6 y liquidan el peón avanzado c5 con 7...d6 y 8...cxd6, alcanzando igualdad total.',
      estructuraPeones:
        'Peón negro en d5 (apoyado tras ...cxd6) frente al centro blanco d4-e5; las Negras tienen desarrollo fluido y cero debilidades.',
      planesBlancas: [
        'Capturar en d6 y activar sus piezas con Cf3, Ad3 y O-O antes de que las Negras igualen del todo.',
        'Atacar el peón aislado potencial de d5 si las Negras no desarrollan con energía.',
        'Presionar la columna e abierta tras los cambios centrales.',
      ],
      planesNegras: [
        'Recapturar con ...Axd6 si las Blancas toman en d6, o cambiar ...dxe5 abriendo el centro.',
        'Completar el desarrollo con ...Cc6, ...Ae7 y ...O-O explotando los tiempos perdidos por c4-c5.',
        'Disputar las columnas abiertas con las torres disfrutando de una posición comodísima.',
      ],
      transicionMedioJuego:
        'Igualdad total desde la jugada 8 (0.00 Stockfish 19), demostrando la eficacia de esta respuesta contra 4.c5.',
    },
    verifiedMoves: mv([
      ['e4', 32], ['Nf6', 54], ['e5', 64], ['Nd5', 56], ['c4', 63], ['Nb6', 60],
      ['c5', 10], ['Nd5', 10], ['Nc3', 12], ['e6', 22], ['Nxd5', -11], ['exd5', 6],
      ['d4', -6], ['d6', 0], ['cxd6', 13], ['cxd6', 0], ['Nf3', 2], ['Nc6', 8],
      ['Be2', -9], ['dxe5', -7], ['dxe5', -2], ['Bb4+', -4], ['Bd2', -4], ['Qa5', 7],
      ['O-O', -4], ['Bxd2', -17],
    ]),
    overrides: {
      9: {
        narracion: 'Con 5...e6, las Negras refuerzan el caballo centralizado de d5 y preparan el ataque inmediato contra el sobreextendido peón de c5.',
        sentido: 'Asegurar una recaptura central firme en d5 y abrir paso al desarrollo del alfil de f8.',
        amenaza: 'Golpear el centro con ...d6 y ...b6 desmantelando los peones adelantados blancos.',
        intencion: 'Castigar la falta de desarrollo blanco con una reacción central sólida y precisa.',
      },
      15: {
        narracion: '¡Atención táctica imprescindible (8...cxd6)! Nunca debe jugarse 8...Axd6?? porque el peón blanco de e5 capturaría el alfil. Con ...cxd6 se iguala limpiamente.',
        sentido: 'Mantener intacto el material y dejar lista la recaptura de alfil si las Blancas cambian en d6.',
        amenaza: 'Seguir con ...Cc6, ...Ae7 y ...O-O con total armonía e igualdad absoluta.',
        intencion: 'Culminar la neutralización del Ataque de los Dos Peones sin conceder ninguna ventaja.',
      },
    },
  },
  {
    id: 'alekhine-scandinavian',
    repertoireId: 'alekhine',
    name: 'Variante Escandinava',
    shortName: 'Variante Escandinava',
    eco: 'B02',
    character: 'Rápida y equilibrada cuando las Blancas evitan 2.e5',
    difficulty: 'Intermedio',
    difficultyOrder: 4,
    previewPly: 6,
    color: 'b',
    tagline: 'Castiga la tímida 2.Cc3 golpeando de inmediato con 2...d5 y desarrollando limpio con ...Cb6 y ...Af5',
    plans: {
      resumenPosicion:
        'Cuando las Blancas eluden 2.e5 y juegan 2.Cc3, las Negras toman el mando de inmediato con 2...d5! (Variante Escandinava de la Alekhine). Tras 3.exd5 Cxd5, el caballo negro retrocede con seguridad a b6 ante Ac4 y las Negras completan un desarrollo rapidísimo con ...Cc6, ...Af5 y ...e6.',
      estructuraPeones:
        'Posición abierta y limpia sin peones en el centro todavía, con desarrollo simétrico veloz para ambos bandos.',
      planesBlancas: [
        'Avanzar d4 y buscar iniciativa rápida con Te1 o Ag5 antes de que las Negras enroquen.',
        'Atacar la casilla f7 combinando Ab3 y Cg5 si las Negras se descuidan.',
        'Ganar espacio en el centro con d4 y c3.',
      ],
      planesNegras: [
        'Completar el desarrollo con ...Ae7 y ...O-O alcanzando una igualdad impecable.',
        'Colocar las piezas con máxima armonía (...Af5, ...Cc6, ...Dd7) sin ninguna debilidad.',
        'Frenar la expansión blanca d4-d5 y aprovechar la excelente actividad de los dos alfiles.',
      ],
      transicionMedioJuego:
        'Igualdad casi total desde la apertura (+0.19 Stockfish 19) con desarrollo fluido y juego completamente libre.',
    },
    verifiedMoves: mv([
      ['e4', 32], ['Nf6', 54], ['Nc3', 13], ['d5', 22], ['exd5', 18], ['Nxd5', 17],
      ['Bc4', 6], ['Nb6', 27], ['Bb3', 31], ['Nc6', 33], ['Nf3', 29], ['Bf5', 16],
      ['O-O', 13], ['e6', 12], ['d4', 8], ['Be7', 36], ['Re1', 10], ['O-O', 14],
      ['a4', 14], ['Na5', 15], ['Ba2', 21], ['c5', 9], ['dxc5', 10], ['Qxd1', 10],
      ['Nxd1', 0], ['Bxc5', 4],
    ]),
    overrides: {
      3: {
        narracion: 'Respuesta contundente ante 2.Cc3 (2...d5!): las Negras aprovechan que las Blancas no ganaron espacio con e5 para tomar la iniciativa en el centro.',
        sentido: 'Impedir transponer pasivamente a una apertura de peón de rey y luchar de frente por el centro.',
        amenaza: 'Abrir el centro y lograr un desarrollo comodísimo sin ceder espacio.',
        intencion: 'Igualar de inmediato cuando el rival rehúye la batalla principal de la Alekhine.',
      },
      11: {
        narracion: 'Con 6...Af5, las Negras sacan su alfil de casillas claras a una diagonal óptima antes de cerrar con ...e6.',
        sentido: 'Completar el desarrollo de todas las piezas menores con total armonía y control de e4.',
        amenaza: 'Seguir con ...e6, ...Ae7 y ...O-O dejando una posición libre de problemas.',
        intencion: 'Alcanzar un medio juego abierto e igualado con piezas muy activas.',
      },
    },
  },
  {
    id: 'alekhine-four-pawns',
    repertoireId: 'alekhine',
    name: 'Ataque de los Cuatro Peones',
    shortName: 'Ataque de los Cuatro Peones',
    eco: 'B03',
    character: 'Explosiva lucha contra el muro c4-d4-e5-f4',
    difficulty: 'Avanzado',
    difficultyOrder: 5,
    previewPly: 10,
    color: 'b',
    tagline: 'Demuele la avalancha de cuatro peones con 5...dxe5, ...Cc6 y ...Af5 atacando el centro',
    plans: {
      resumenPosicion:
        'El Ataque de los Cuatro Peones (5.f4) es la prueba más salvaje de la Defensa Alekhine: las Blancas avanzan c4, d4, e5 y f4 intentando barrer a las Negras del tablero. Las Negras responden con máxima frialdad: cambian 5...dxe5, atacan d4 con 6...Cc6, sacan el alfil a f5 y preparan ...e6, ...Dd7 y ...O-O-O.',
      estructuraPeones:
        'Centro blanco masivo (c4-d4-e5) pero carente de desarrollo; las Negras concentran todas sus piezas contra el punto crítico d4.',
      planesBlancas: [
        'Completar el desarrollo con Cf3, Ae2 y O-O antes de que el centro se derrumbe.',
        'Lanzar d5 en el momento exacto para ganar espacio y expulsar al caballo de c6.',
        'Presionar la columna f semiabierta con Txf5 o ataque directo al rey negro.',
      ],
      planesNegras: [
        'Aumentar el fuego sobre d4 y c4 con ...e6, ...Ab4, ...Dd7 y ...O-O-O.',
        'Golpear el centro blanco con ...f6 si las Blancas retrasan su desarrollo.',
        'Explotar las casillas debilitadas por 5.f4 y el rey blanco todavía en el centro.',
      ],
      transicionMedioJuego:
        'Combate táctico apasionante (+0.64 Stockfish 19) donde el centro blanco queda sometido a un asedio implacable.',
    },
    verifiedMoves: mv([
      ['e4', 32], ['Nf6', 54], ['e5', 64], ['Nd5', 56], ['d4', 51], ['d6', 55],
      ['c4', 53], ['Nb6', 57], ['f4', 36], ['dxe5', 40], ['fxe5', 74], ['Nc6', 75],
      ['Be3', 68], ['Bf5', 76], ['Nc3', 80], ['e6', 64], ['Nf3', 70], ['Be7', 73],
      ['Be2', 74], ['O-O', 74], ['O-O', 81], ['f6', 75], ['exf6', 76], ['Bxf6', 67],
      ['Qd2', 64], ['Qe7', 76],
    ]),
    overrides: {
      11: {
        narracion: 'Contra el gigante de cuatro peones, 6...Cc6 ataca de inmediato el punto neurálgico d4 obligando a las Blancas a defenderlo con Ae3.',
        sentido: 'Movilizar piezas con ganancia de tiempo aprovechando que las Blancas solo han movido peones.',
        amenaza: 'Presionar d4 con ...Af5, ...Dd7 y ...O-O-O derrumbando el centro blanco.',
        intencion: 'Demostrar la tesis de Alekhine: un centro sobreextendido sin desarrollo es un objetivo vulnerable.',
      },
      13: {
        narracion: 'Con 7...Af5, las Negras activan su alfil de casillas claras fuera de la cadena, apuntando a c2 y preparando ...e6 y ...Ab4.',
        sentido: 'Dominar la diagonal h7-b1 y dejar el terreno listo para clavar c3 con ...Ab4 o enrocar largo.',
        amenaza: 'Seguir con ...e6, ...Dd7 y ...O-O-O descargando toda la fuerza sobre d4.',
        intencion: 'Mantener un ritmo vertiginoso de desarrollo frente al enorme centro blanco.',
      },
    },
  },
  {
    id: 'alekhine-alburt',
    repertoireId: 'alekhine',
    name: 'Variante Alburt',
    shortName: 'Variante Alburt',
    eco: 'B04',
    character: 'Hipermoderna y aguda con 4...g6',
    difficulty: 'Avanzado',
    difficultyOrder: 6,
    previewPly: 10,
    color: 'b',
    tagline: 'Sorprende en la Moderna con el fianchetto 4...g6 para presionar el centro e5-d4 desde g7',
    plans: {
      resumenPosicion:
        'La Variante Alburt (4.Cf3 g6) lleva el espíritu hipermoderno de la Alekhine al extremo: las Negras optan por fianchettar su alfil en g7 para atacar desde lejos el peón de e5 y la casilla d4, enrocar velozmente y contraatacar con ...Cc6 y ...Ag4 o ...dxe5.',
      estructuraPeones:
        'Estructura compacta con fianchetto en g7 apuntando contra el centro blanco d4-e5; gran flexibilidad táctica.',
      planesBlancas: [
        'Aprovechar el activo alfil de b3 y buscar juego rápido con Cg5, Te1 o h3.',
        'Conservar el peón de e5 bien defendido para restringir al alfil negro de g7.',
        'Lanzar un ataque en el flanco de rey con Ag5 o h4.',
      ],
      planesNegras: [
        'Presionar d4 y e5 con ...Cc6, ...Ag4 y el poderoso alfil de g7.',
        'Eliminar la tensión central en el momento justo mediante ...dxe5 o ...Ca5 cazando el alfil de b3.',
        'Aprovechar el enroque ya completado para crear contrajuego directo en el centro.',
      ],
      transicionMedioJuego:
        'Posición aguda y original (+0.65 Stockfish 19) ideal para sorprender a jugadores acostumbrados a 4...Ag4.',
    },
    verifiedMoves: mv([
      ['e4', 32], ['Nf6', 54], ['e5', 64], ['Nd5', 56], ['d4', 51], ['d6', 55],
      ['Nf3', 58], ['g6', 58], ['Bc4', 41], ['Nb6', 58], ['Bb3', 62], ['Bg7', 47],
      ['O-O', 42], ['O-O', 31], ['Qe2', 3], ['Nc6', 62], ['h3', 66], ['Na5', 59],
      ['Nc3', 58], ['Nxb3', 56], ['axb3', 56], ['Bf5', 60], ['Ne4', 43], ['a5', 43],
      ['Ng3', 42], ['Bd7', 42],
    ]),
    overrides: {
      7: {
        narracion: 'La creativa Variante Alburt (4...g6): en lugar de la clásica 4...Ag4, las Negras eligen el fianchetto para bombardear e5 y d4 desde g7.',
        sentido: 'Activar el alfil de casillas negras sobre la gran diagonal y acelerar el enroque corto.',
        amenaza: 'Instalar ...Ag7 y atacar el centro blanco con ...Cc6 y ...Ag4.',
        intencion: 'Sorprender al rival con una línea aguda llena de veneno posicional y táctico.',
      },
      15: {
        narracion: 'Con 8...Cc6, las Negras ponen en aprietos el peón de e5 y el centro d4, además de reservar la molesta maniobra ...Ca5 contra el alfil de b3.',
        sentido: 'Coordinar el caballo de dama con el alfil de g7 para atacar la punta e5 y la base d4.',
        amenaza: 'Jugar ...Ag4 clavando f3 y aumentando la presión insoportable sobre el centro blanco.',
        intencion: 'Conseguir un contrajuego enérgico y desequilibrado en el medio juego.',
      },
    },
  },
];

// ============================================================================
// 10. DEFENSA BENONI MODERNA (A60–A79)
// ============================================================================
const BENONI_BLUEPRINTS: CompactLineBlueprint[] = [
  {
    id: 'benoni-classical',
    repertoireId: 'benoni',
    name: 'Benoni Clásica',
    shortName: 'Benoni Clásica',
    eco: 'A70',
    character: 'Asimetría clásica con mayoría en el flanco de dama',
    difficulty: 'Base',
    difficultyOrder: 1,
    previewPly: 10,
    color: 'b',
    tagline: 'Establece la estructura clásica Benoni y coloca 9...Te8 atacando e4 antes de lanzar ...b5',
    plans: {
      resumenPosicion:
        'La Benoni Clásica (7.Cf3 Ag7 8.Ae2 O-O 9.O-O Te8) es el modelo estratégico esencial de esta defensa. Las Negras aceptan un peón retrasado en d6 a cambio de una dinámica mayoría en el ala de dama (...a6, ...b5), el potentísimo alfil de g7 y presión constante sobre e4 desde la columna semiabierta e.',
      estructuraPeones:
        'Asimetría clásica de la Benoni: mayoría blanca central (e4-d5) contra la móvil mayoría negra del flanco de dama (a7-b7-c5) y columna e semiabierta.',
      planesBlancas: [
        'Preparar la ruptura central e4-e5 apoyada por Cd2, Te1 y Af4.',
        'Frenar la expansión negra ...b5 mediante la jugada profiláctica a4.',
        'Explotar la debilidad del peón retrasado negro en d6.',
      ],
      planesNegras: [
        'Presionar e4 con ...Te8 y reubicar el caballo vía ...Cbd7-e5 o ...Ca6-c7.',
        'Ejecutar la ruptura temática ...b5 (a menudo como sacrificio temporal) para activar todas las piezas.',
        'Controlar la casilla clave e5 y desatar el alfil de g7 a lo largo de toda la gran diagonal.',
      ],
      transicionMedioJuego:
        'Batalla estratégica icónica (+0.77 Stockfish 19) donde el dinamismo de piezas negras compensa el espacio blanco.',
    },
    verifiedMoves: mv([
      ['d4', 25], ['Nf6', 22], ['c4', 25], ['c5', 76], ['d5', 76], ['e6', 80],
      ['Nc3', 80], ['exd5', 73], ['cxd5', 97], ['d6', 86], ['e4', 69], ['g6', 86],
      ['Nf3', 58], ['Bg7', 69], ['Be2', 71], ['O-O', 64], ['O-O', 50], ['Re8', 83],
      ['Nd2', 62], ['Nbd7', 75], ['a4', 70], ['Ne5', 77], ['Ra3', 82], ['g5', 76],
      ['Qc2', 86], ['g4', 101],
    ]),
    overrides: {
      5: {
        narracion: 'Jugada definitoria de la Benoni Moderna (3...e6): invita al cambio en d5 para abrir la columna e y forjar una estructura asimétrica explosiva.',
        sentido: 'Crear una mayoría de peones móvil en el flanco de dama y abrir la diagonal para el alfil de g7.',
        amenaza: 'Cambiar ...exd5 y presionar el futuro peón blanco de e4 por la columna semiabierta.',
        intencion: 'Plantear una lucha asimétrica llena de contraataque para evitar posiciones pasivas.',
      },
      17: {
        narracion: 'Jugada temática imprescindible de la Benoni Clásica (9...Te8): la torre ocupa la columna semiabierta e y ataca de inmediato el peón de e4.',
        sentido: 'Obligar a las Blancas a defender e4 con Cd2, quitándole coordinación temporal a su centro.',
        amenaza: 'Seguir con ...Ca6-c7 o ...Cbd7, ...a6 y la ruptura ...b5 en el flanco de dama.',
        intencion: 'Poner en marcha la máquina de contrajuego negro en el ala de dama y la columna e.',
      },
    },
  },
  {
    id: 'benoni-fianchetto',
    repertoireId: 'benoni',
    name: 'Variante del Fianchetto',
    shortName: 'Variante del Fianchetto',
    eco: 'A62',
    character: 'Posicional y fluida sin el avance e4',
    difficulty: 'Base',
    difficultyOrder: 2,
    previewPly: 10,
    color: 'b',
    tagline: 'Aprovecha la ausencia de e4 colocando ...Te8 y expandiéndote con ...Cbd7, ...a6 y ...b5',
    plans: {
      resumenPosicion:
        'En la Variante del Fianchetto (6.Cf3 g6 7.g3 Ag7 8.Ag2), las Blancas renuncian a e4 para luchar posicionalmente por las casillas claras y neutralizar al alfil de g7. Sin el peligro inmediato de e4-e5, las Negras gozan de mucha libertad con 9...Te8, ...Ca6-c7, ...a6 y ...b5.',
      estructuraPeones:
        'Estructura Benoni tranquila sin el peón blanco en e4: menos táctica central, más espacio para maniobrar en el flanco de dama.',
      planesBlancas: [
        'Frenar ...b5 con a4 y maniobrar con Cd2-c4 atacando el peón retrasado de d6.',
        'Preparar e4 más adelante una vez controladas las rupturas negras.',
        'Disputar la gran diagonal a1-h8 con su alfil en g2.',
      ],
      planesNegras: [
        'Activar los caballos con ...Cbd7 o ...Ca6-c7 y preparar la ruptura liberadora ...b5.',
        'Dominar la columna e con ...Te8 y controlar la casilla e5 con piezas menores.',
        'Aprovechar la ausencia de presión sobre e5 para tomar la iniciativa en el flanco de dama.',
      ],
      transicionMedioJuego:
        'Posición muy cómoda y equilibrada (+0.24 Stockfish 19) donde las Negras juegan sin miedo a e5.',
    },
    verifiedMoves: mv([
      ['d4', 25], ['Nf6', 22], ['c4', 25], ['c5', 76], ['d5', 76], ['e6', 80],
      ['Nc3', 80], ['exd5', 73], ['cxd5', 97], ['d6', 86], ['Nf3', 73], ['g6', 64],
      ['g3', 49], ['Bg7', 51], ['Bg2', 32], ['O-O', 22], ['O-O', 29], ['Re8', 26],
      ['Bf4', 14], ['Bf5', 60], ['Nh4', 48], ['Bg4', 69], ['Qd2', 52], ['b5', 44],
      ['Rfe1', 46], ['a6', 47],
    ]),
    overrides: {
      11: {
        narracion: 'Ante el tranquilo esquema con Cf3 y g3, 6...g6 prepara el fianchetto del alfil estrella de la Benoni hacia g7.',
        sentido: 'Dominar la gran diagonal oscura y completar el enroque corto rápidamente.',
        amenaza: 'Desplegar ...Ag7, ...O-O y ...Te8 con juego fluido y sin presión central inmediata.',
        intencion: 'Alcanzar una versión especialmente cómoda de la Benoni Moderna.',
      },
      17: {
        narracion: 'Con 9...Te8, las Negras toman el control de la única columna semiabierta y vigilan de cerca cualquier intento blanco de jugar e4.',
        sentido: 'Impedir que las Blancas jueguen e4 cómodamente y preparar ...Ca6-c7 junto a ...a6 y ...b5.',
        amenaza: 'Lanzar una rápida expansión en el flanco de dama con ...a6, ...Tb8 y ...b5.',
        intencion: 'Consolidar una posición armónica con excelente contrajuego en el ala de dama.',
      },
    },
  },
  {
    id: 'benoni-modern',
    repertoireId: 'benoni',
    name: 'Sistema Moderno',
    shortName: 'Sistema Moderno',
    eco: 'A65',
    character: 'Táctica y combativa con sacrificio temático ...b5',
    difficulty: 'Intermedio',
    difficultyOrder: 3,
    previewPly: 10,
    color: 'b',
    tagline: 'Contra la profilaxis 8.h3 y 9.Ad3, lanza el audaz golpe táctico 9...b5! abriendo el ala de dama',
    plans: {
      resumenPosicion:
        'El Sistema Moderno con 8.h3 y 9.Ad3 evita la clavada ...Ag4 y sitúa el alfil en su diagonal más activa. Las Negras responden con uno de los recursos tácticos más célebres de la Benoni: 9...b5!, aprovechando que 10.Axb5 permite 10...Cxe4! 11.Cxe4 Da5+ recuperando la pieza con juego magnífico.',
      estructuraPeones:
        'Estructura dinámica donde la ruptura ...b5 rompe en pedazos la tranquilidad blanca y activa el flanco de dama negro de inmediato.',
      planesBlancas: [
        'Rechazar el truco táctico en b5 jugando O-O o Cxb5 y luchar por consolidar el centro.',
        'Atacar el centro con e5 si las Negras se descuidan tras la apertura del ala de dama.',
        'Aprovechar su sólido desarrollo en el flanco de rey.',
      ],
      planesNegras: [
        'Aprovechar el recurso táctico ...Cxe4 y ...Da5+ si las Blancas capturan 10.Axb5.',
        'Avanzar ...c4 o desarrollar ...Cbd7 y ...Te8 si las Blancas rehúyen la captura en b5.',
        'Mantener alta energía táctica en la gran diagonal del alfil de g7.',
      ],
      transicionMedioJuego:
        'Contrajuego eléctrico y muy temático (+0.66 Stockfish 19) que demuestra el poder oculto de la ruptura ...b5.',
    },
    verifiedMoves: mv([
      ['d4', 25], ['Nf6', 22], ['c4', 25], ['c5', 76], ['d5', 76], ['e6', 80],
      ['Nc3', 80], ['exd5', 73], ['cxd5', 97], ['d6', 86], ['e4', 69], ['g6', 86],
      ['Nf3', 58], ['Bg7', 69], ['h3', 64], ['O-O', 72], ['Bd3', 80], ['b5', 45],
      ['Nxb5', 51], ['Re8', 48], ['O-O', 41], ['Nxe4', 41], ['Re1', 31], ['a6', 33],
      ['Na3', 25], ['Nf6', 32],
    ]),
    overrides: {
      15: {
        narracion: 'Ante 8.h3, las Negras completan primero su enroque (8...O-O), dejando al rey seguro antes de detonar el flanco de dama.',
        sentido: 'Poner a salvo al rey y liberar la torre de f8 para operar en la columna e.',
        amenaza: 'Preparar el sorprendente contragolpe táctico ...b5! en cuanto el alfil blanco salga a d3.',
        intencion: 'Sincronizar la seguridad del rey con una reacción táctica inmediata.',
      },
      17: {
        narracion: '¡El golpe relámpago de la Benoni Moderna (9...b5)! Si 10.Axb5, 10...Cxe4! 11.Cxe4 Da5+ gana el alfil de b5 con gran iniciativa.',
        sentido: 'Ejecutar la ruptura soñada de la Benoni sin perder tiempos en ...a6 gracias a la táctica sobre e4 y a5.',
        amenaza: 'Avanzar ...c4 ganando espacio y desestabilizando al alfil de d3, o activar ...b4.',
        intencion: 'Apoderarse de la iniciativa en el flanco de dama antes de que las Blancas enroquen.',
      },
    },
  },
  {
    id: 'benoni-taimanov',
    repertoireId: 'benoni',
    name: 'Ataque Taimanov',
    shortName: 'Ataque Taimanov',
    eco: 'A67',
    character: 'Defensa precisa contra el temible 7.f4 y 8.Ab5+',
    difficulty: 'Intermedio',
    difficultyOrder: 4,
    previewPly: 10,
    color: 'b',
    tagline: 'Enfrenta el peligroso Ataque Taimanov cubriendo el jaque con la exacta 8...Cfd7',
    plans: {
      resumenPosicion:
        'El Ataque Taimanov o Flick-Knife (7.f4 Ag7 8.Ab5+) es considerado el reto más peligroso contra la Benoni Moderna: las Blancas planean desatar un fulminante e5 aprovechando la clavada. La clave defensiva de gran maestro es 8...Cfd7!, evitando cambiar el valioso alfil de casillas claras y preparando ...a6, ...O-O y ...Dh4+.',
      estructuraPeones:
        'Centro blanco ultra agresivo d5-e4-f4 frente a la posición elástica negra que aguanta el choque para contragolpear las casillas negras.',
      planesBlancas: [
        'Retirar el alfil a d3 o e2 tras ...a6 y preparar el golpe central e5 o f5.',
        'Atacar el flanco de rey negro antes de que las piezas del ala de dama negra salgan a jugar.',
        'Aprovechar su enorme ventaja espacial para estrangular el desarrollo negro.',
      ],
      planesNegras: [
        'Expulsar al alfil blanco con ...a6, enrocar corto y aprovechar la diagonal e1-h4 debilitada por 7.f4 (con ...Dh4+ si conviene).',
        'Activar el flanco de dama con ...b5 y ...Ca6-c7 buscando contrajuego inmediato.',
        'Controlar la casilla e5 con el caballo en d7 y el alfil de g7.',
      ],
      transicionMedioJuego:
        'Batalla feroz de alto riesgo (+0.69 Stockfish 19) donde 8...Cfd7 mantiene vivas todas las opciones tácticas negras.',
    },
    verifiedMoves: mv([
      ['d4', 25], ['Nf6', 22], ['c4', 25], ['c5', 76], ['d5', 76], ['e6', 80],
      ['Nc3', 80], ['exd5', 73], ['cxd5', 97], ['d6', 86], ['e4', 69], ['g6', 86],
      ['f4', 83], ['Bg7', 85], ['Bb5+', 100], ['Nfd7', 87], ['a4', 83], ['O-O', 83],
      ['Nf3', 87], ['Na6', 97], ['O-O', 109], ['Nb4', 97], ['Re1', 89], ['a6', 99],
      ['Bf1', 103], ['Re8', 99],
    ]),
    overrides: {
      14: {
        narracion: 'Las Blancas lanzan el temible Ataque Taimanov (8.Ab5+): buscan forzar concesiones antes de abrir el centro con e5.',
        sentido: 'Incomodar la coordinación negra y acelerar un ataque directo sobre el centro y el rey negro.',
        amenaza: 'Retirar luego el alfil a d3 o e2 y detonar el tablero con Cf3, O-O y e5.',
        intencion: 'Poner a prueba la precisión teórica de las Negras desde la jugada 8.',
      },
      15: {
        narracion: 'Respuesta precisa de la teoría moderna (8...Cfd7!): evita el molesto cambio de alfiles que produciría 8...Ad7 y refuerza la casilla crítica e5.',
        sentido: 'Conservar el importante alfil de c8, despejar la diagonal a la dama hacia h4 y controlar e5.',
        amenaza: 'Jugar ...a6 expulsando al alfil blanco, enrocar corto y contragolpear con ...b5 o ...Dh4+.',
        intencion: 'Sobrevivir al asalto inicial del Taimanov y castigar las casillas oscuras debilitadas por 7.f4.',
      },
    },
  },
  {
    id: 'benoni-four-pawns',
    repertoireId: 'benoni',
    name: 'Ataque de los Cuatro Peones',
    shortName: 'Ataque de los Cuatro Peones',
    eco: 'A69',
    character: 'Contragolpe agudo contra el centro c4-d5-e4-f4',
    difficulty: 'Avanzado',
    difficultyOrder: 5,
    previewPly: 10,
    color: 'b',
    tagline: 'Enfrenta 7.f4 y 8.Cf3 con ...O-O y 9...Te8 clavando la mirada sobre e4 antes de lanzar ...b5',
    plans: {
      resumenPosicion:
        'En el Ataque de los Cuatro Peones de la Benoni (7.f4 Ag7 8.Cf3 O-O 9.Ae2), las Blancas renuncian al jaque en b5 para enrocar rápido y lanzar un feroz e5. Las Negras responden con 9...Te8!, atacando de inmediato el peón de e4 y preparando el contragolpe clásico ...c4, ...b5 o ...Ag4.',
      estructuraPeones:
        'Frente masivo blanco d5-e4-f4 expuesto por la columna e semiabierta a la presión de ...Te8 y los golpes tácticos en el ala de dama.',
      planesBlancas: [
        'Enrocar corto y preparar la ruptura e4-e5 para arrollar el centro y el flanco de rey negro.',
        'Sostener el peón de e4 con Cd2 o Dc2 antes de pasar al ataque.',
        'Mantener controlado el contrajuego negro en el ala de dama.',
      ],
      planesNegras: [
        'Aprovechar que el rey blanco aún no ha enrocado para crear amenazas sobre e4 con ...Te8 y ...b5!.',
        'Golpear el centro con ...Ag4 eliminando al defensor f3 o lanzar ...Cbd7 y ...a6-...b5.',
        'Explotar las casillas negras debilitadas por 7.f4 usando el alfil de g7.',
      ],
      transicionMedioJuego:
        'Igualdad dinámica espectacular (+0.14 Stockfish 19) donde 9...Te8 desactiva por completo el rodillo de los cuatro peones.',
    },
    verifiedMoves: mv([
      ['d4', 25], ['Nf6', 22], ['c4', 25], ['c5', 76], ['d5', 76], ['e6', 80],
      ['Nc3', 80], ['exd5', 73], ['cxd5', 97], ['d6', 86], ['e4', 69], ['g6', 86],
      ['f4', 83], ['Bg7', 85], ['Nf3', 28], ['O-O', 22], ['Be2', 21], ['Re8', 26],
      ['e5', 34], ['dxe5', 36], ['fxe5', 34], ['Ng4', 34], ['Bg5', -13], ['Qb6', -21],
      ['O-O', -29], ['Nxe5', -29],
    ]),
    overrides: {
      15: {
        narracion: 'Con 8...O-O, las Negras ponen al rey a resguardo mientras dejan lista la torre de f8 para saltar a la columna e contra el rey blanco.',
        sentido: 'Anticiparse al ataque blanco con desarrollo más rápido y preparación de ...Te8.',
        amenaza: 'Colocar 9...Te8 atacando e4 mientras el rey rival sigue en e1.',
        intencion: 'Tomar la iniciativa táctica aprovechando el tiempo invertido por las Blancas en 7.f4.',
      },
      17: {
        narracion: 'Golpe de precisión máxima (9...Te8): ataca directamente e4 impidiendo el cómodo enroque blanco sin defender antes el centro.',
        sentido: 'Castigar la falta de defensa de e4 y preparar el explosivo contragolpe ...b5! o ...c4.',
        amenaza: 'Capturar en e4 o lanzar ...b5 ganando fuerte iniciativa sobre las casillas negras.',
        intencion: 'Demostrar que el Ataque de los Cuatro Peones sin 8.Ab5+ concede pleno contrajuego negro.',
      },
    },
  },
  {
    id: 'benoni-benko',
    repertoireId: 'benoni',
    name: 'Gambito Benko',
    shortName: 'Gambito Benko',
    eco: 'A57',
    character: 'Sacrificio posicional de peón por presión eterna',
    difficulty: 'Avanzado',
    difficultyOrder: 6,
    previewPly: 10,
    color: 'b',
    tagline: 'Sacrifica el peón b5 en la jugada 3, quita el enroque con ...Axf1 y domina las columnas a y b',
    plans: {
      resumenPosicion:
        'El legendario Gambito Benko o Volga (3...b5! 4.cxb5 a6) es el sacrificio posicional más famoso del ajedrez moderno. Las Negras entregan un peón en la jugada 3 para abrir de golpe las columnas a y b, cambian los alfiles en f1 privando al rey blanco del enroque y ejercen una presión posicional que dura incluso hasta el final.',
      estructuraPeones:
        'Las Negras tienen un peón de menos pero dominan las dos columnas abiertas del flanco de dama (a y b) y la gran diagonal h8-a1 contra los peones blancos de a2 y b2.',
      planesBlancas: [
        'Reorganizar al rey con g3 y Rg2 (enroque artificial) para conectar las torres con seguridad.',
        'Consolidar el peón extra de ventaja sin debilitar los puntos vulnerables de a2 y b2.',
        'Lanzar e5 en el centro para castigar la falta de presencia central negra.',
      ],
      planesNegras: [
        'Completar el desarrollo con ...Ag7, ...O-O, ...Cbd7, ...Da5 y ...Tfb8 desatando fuego total por las columnas a y b.',
        'Maniobrar un caballo a la casilla soñada c4 o e5 para paralizar el flanco de dama blanco.',
        'Mantener la presión incluso tras cambiar damas: el Gambito Benko es igual de temible en los finales.',
      ],
      transicionMedioJuego:
        'Compensación posicional duradera (+0.73 Stockfish 19) y uno de los planes más claros y agradables para jugar con Negras.',
    },
    verifiedMoves: mv([
      ['d4', 25], ['Nf6', 22], ['c4', 25], ['c5', 76], ['d5', 76], ['b5', 57],
      ['cxb5', 46], ['a6', 53], ['bxa6', 55], ['Bxa6', 52], ['Nc3', 54], ['d6', 78],
      ['e4', 92], ['Bxf1', 79], ['Kxf1', 81], ['g6', 85], ['Nf3', 58], ['Bg7', 70],
      ['g3', 71], ['O-O', 75], ['Kg2', 76], ['Nbd7', 89], ['Re1', 58], ['Ng4', 55],
      ['Qe2', 70], ['Qa5', 94],
    ]),
    overrides: {
      5: {
        narracion: '¡El célebre Gambito Benko (3...b5)! Las Negras sacrifican un peón de flanco para abrir las columnas a y b y ganar una iniciativa posicional de por vida.',
        sentido: 'Cambiar un peón por líneas abiertas permanentes, ventaja de desarrollo y objetivos fijos en a2 y b2.',
        amenaza: 'Seguir con 4...a6 abriendo la columna a y activando el alfil de c8 hacia a6 con enorme potencia.',
        intencion: 'Someter el flanco de dama blanco a un asedio continuo desde la apertura hasta el final.',
      },
      13: {
        narracion: 'Con 7...Axf1, las Negras fuerzan 8.Rxf1 despojando a las Blancas del derecho al enroque y frenando la coordinación de sus torres.',
        sentido: 'Eliminar al buen alfil blanco de casillas claras y obligar a las Blancas a invertir tiempos en un enroque artificial.',
        amenaza: 'Seguir con ...g6, ...Ag7, ...O-O y ...Tfb8 acumulando presión abrumadora en las columnas a y b.',
        intencion: 'Asegurar una compensación posicional a largo plazo imposible de neutralizar sin gran precisión.',
      },
    },
  },
];

// ============================================================================
// EXPORTACIÓN DE LOS 10 REPERTORIOS ADICIONALES CON NEGRAS (60 VARIANTES)
// ============================================================================
export const EXTRA_BLACK_REPERTOIRES: OpeningRepertoire[] = [
  {
    id: 'slav',
    name: 'Defensa Eslava',
    ecoRange: 'D10–D19',
    color: 'b',
    sectionLabel: 'SECCIÓN 4 · MURALLA CONTRA 1.d4',
    tagline: 'Solidez granítica con ...c6, alfil activo fuera de la cadena y contragolpes precisos',
    overview:
      'La Defensa Eslava (1.d4 d5 2.c4 c6) es una de las defensas más respetadas y fiables contra 1.d4. Sostiene d5 sin encerrar al alfil de c8 y abarca desde líneas ultra sólidas como el Cambio hasta combates de élite como la Merano y el Gambito Anti-Moscú.',
    lines: SLAV_BLUEPRINTS.map(hydrateOpeningLine),
  },
  {
    id: 'kings-indian',
    name: 'Defensa India de Rey',
    ecoRange: 'E60–E99',
    color: 'b',
    sectionLabel: 'SECCIÓN 5 · CONTRAATAQUE DINÁMICO',
    tagline: 'Cede el centro al inicio para desatar ataques feroces con ...e5, ...f5 y el alfil de g7',
    overview:
      'La Defensa India de Rey (1.d4 Cf6 2.c4 g6 3.Cc3 Ag7) es el arma predilecta de campeones atacantes como Fischer y Kasparov. Combina un enroque veloz con feroces contraataques de peones y piezas en el flanco de rey o el centro.',
    lines: KINGS_INDIAN_BLUEPRINTS.map(hydrateOpeningLine),
  },
  {
    id: 'nimzo-indian',
    name: 'Defensa Nimzoindia',
    ecoRange: 'E20–E59',
    color: 'b',
    sectionLabel: 'SECCIÓN 6 · CONTROL POSICIONAL',
    tagline: 'Controla e4 con 3...Ab4, daña la estructura blanca y domina el medio juego con piezas activas',
    overview:
      'La Defensa Nimzoindia (1.d4 Cf6 2.c4 e6 3.Cc3 Ab4) está considerada la respuesta más sólida y completa de toda la historia contra 1.d4. Une control inmediato del centro con una riqueza estratégica inagotable en cualquier variante.',
    lines: NIMZO_INDIAN_BLUEPRINTS.map(hydrateOpeningLine),
  },
  {
    id: 'scandinavian',
    name: 'Defensa Escandinava',
    ecoRange: 'B01',
    color: 'b',
    sectionLabel: 'SECCIÓN 7 · RUPTURA DIRECTA',
    tagline: 'Desafía 1.e4 desde la primera jugada con 1...d5 eligiendo entre fortalezas sólidas o gambitos tácticos',
    overview:
      'La Defensa Escandinava (1.e4 d5) obliga al jugador de Blancas a abandonar sus planes favoritos desde la jugada 1. Ofrece desde esquemas súper sólidos estilo Caro-Kann con 3...Da5, 3...Dd6 o 3...Dd8 hasta gambitos muy agudos con 2...Cf6.',
    lines: SCANDINAVIAN_BLUEPRINTS.map(hydrateOpeningLine),
  },
  {
    id: 'petrov',
    name: 'Defensa Petrov (Rusa)',
    ecoRange: 'C42–C43',
    color: 'b',
    sectionLabel: 'SECCIÓN 8 · SOLIDEZ SIMÉTRICA',
    tagline: 'Contraataca de inmediato 2.Cf3 con 2...Cf6 logrando una muralla impenetrable de campeonato mundial',
    overview:
      'La Defensa Petrov o Defensa Rusa (1.e4 e5 2.Cf3 Cf6) neutraliza el ataque español e italiano desde la jugada 2. Es el refugio de máxima fiabilidad en los torneos de élite por su estructura sana y sus precisos recursos de simplificación.',
    lines: PETROV_BLUEPRINTS.map(hydrateOpeningLine),
  },
  {
    id: 'grunfeld',
    name: 'Defensa Grünfeld',
    ecoRange: 'D70–D99',
    color: 'b',
    sectionLabel: 'SECCIÓN 9 · CONTRAATAQUE AL CENTRO',
    tagline: 'Invita a las Blancas a construir un gran centro para bombardearlo con ...Ag7, ...c5 y piezas ágiles',
    overview:
      'La Defensa Grünfeld (1.d4 Cf6 2.c4 g6 3.Cc3 d5) es el paradigma del ajedrez hipermoderno dinámico. Las Negras desafían el centro con 3...d5 y luego presionan sin descanso los peones blancos de d4 y c3 apoyadas en su poderoso alfil de g7.',
    lines: GRUNFELD_BLUEPRINTS.map(hydrateOpeningLine),
  },
  {
    id: 'pirc',
    name: 'Defensa Pirc',
    ecoRange: 'B07–B09',
    color: 'b',
    sectionLabel: 'SECCIÓN 10 · FLEXIBILIDAD HIPERMODERNA',
    tagline: 'Lucha asimétrica contra 1.e4 con fianchetto en g7 y contragolpes oportunos ...c5, ...e5 o ...b5',
    overview:
      'La Defensa Pirc (1.e4 d6 2.d4 Cf6 3.Cc3 g6) permite a las Negras esquivar la teoría más simétrica de 1.e4 y buscar una partida viva de doble filo. Combina flexibilidad defensiva con rápidos contraataques en el centro y el ala de dama.',
    lines: PIRC_BLUEPRINTS.map(hydrateOpeningLine),
  },
  {
    id: 'dutch',
    name: 'Defensa Holandesa',
    ecoRange: 'A80–A99',
    color: 'b',
    sectionLabel: 'SECCIÓN 11 · LUCHA ASIMÉTRICA',
    tagline: 'Toma el control de e4 desde la jugada 1 con 1...f5 para luchar por el ataque en el flanco de rey',
    overview:
      'La Defensa Holandesa (1.d4 f5) declara desde el primer movimiento que las Negras vienen a luchar por la victoria. Permite elegir entre la fortaleza del Muro de Piedra, el dinamismo del Sistema Leningrado o el clásico ataque de la Holandesa Clásica.',
    lines: DUTCH_BLUEPRINTS.map(hydrateOpeningLine),
  },
  {
    id: 'alekhine',
    name: 'Defensa Alekhine',
    ecoRange: 'B02–B05',
    color: 'b',
    sectionLabel: 'SECCIÓN 12 · PROVOCACIÓN CENTRAL',
    tagline: 'Provoca el avance de los peones blancos con 1...Cf6 para atacarlos luego con golpes precisos',
    overview:
      'La Defensa Alekhine (1.e4 Cf6) es la defensa hipermoderna más provocadora contra 1.e4. Invita al centro blanco a sobreextenderse con 2.e5 para luego minarlo metódicamente con ...d6, presión de piezas menores y rupturas centrales limpias.',
    lines: ALEKHINE_BLUEPRINTS.map(hydrateOpeningLine),
  },
  {
    id: 'benoni',
    name: 'Defensa Benoni Moderna',
    ecoRange: 'A60–A79',
    color: 'b',
    sectionLabel: 'SECCIÓN 13 · JUEGO ACTIVO DE PIEZAS',
    tagline: 'Asimetría explosiva con ...c5, mayoría móvil en el flanco de dama y el legendario Gambito Benko',
    overview:
      'La Defensa Benoni Moderna (1.d4 Cf6 2.c4 c5 3.d5 e6) crea de inmediato un tablero desequilibrado donde las Negras apuestan por piezas dinámicas, presión por la columna e, la ruptura ...b5 y recursos posicionales como el Gambito Benko.',
    lines: BENONI_BLUEPRINTS.map(hydrateOpeningLine),
  },
];
