import verifiedData from './verified53.json';
import { hydrateOpeningLine, type CompactLineBlueprint } from '../../engine/moveNarrator';
import type { OpeningRepertoire } from '../../types/chess';

const V = verifiedData as Record<string, { opening: string; plies: Array<{ san: string; evalCp: number }> }>;

const ITALIAN_BLUEPRINTS: CompactLineBlueprint[] = [
  {
    id: 'it-giuoco-pianissimo',
    repertoireId: 'italian',
    name: 'Giuoco Pianissimo (d3 sólido)',
    shortName: 'Giuoco Pianissimo (4.d3)',
    eco: 'C50',
    character: 'Posicional clásico y armónico',
    difficulty: 'Base',
    difficultyOrder: 1,
    previewPly: 8,
    color: 'w',
    tagline: 'Desarrollo tranquilo con c3, d3 y maniobra Cbd2-f1-g3',
    plans: {
      resumenPosicion:
        'El Giuoco Pianissimo es el rostro más sólido y flexible de la Apertura Italiana. En lugar de abrir el centro de inmediato, las Blancas consolidan e4 con d3, protegen su alfil de c4 con c3 y Bb3, y preparan la clásica maniobra de caballo Cbd2-f1-g3 junto a la ruptura central d4 en el momento ideal.',
      estructuraPeones:
        'Centro simétrico cerrado/semicerrado (e4/d3 contra e5/d6); ambos bandos conservan sus peones intactos preparando rupturas futuras en d4 (Blancas) o d5/f5 (Negras).',
      planesBlancas: [
        'Ejecutar la maniobra española/italiana Cbd2-f1-g3 apuntando a la casilla fuerte f5.',
        'Preparar con calma el avance central d4 cuando las piezas menores estén perfectamente coordinadas.',
        'Ganar espacio en el flanco de dama con a4 o b4 para restringir el alfil negro de a7.',
      ],
      planesNegras: [
        'Completar el desarrollo armónico con ...h6, ...Te8 y ...Ae6 para disputar la diagonal a2-g8.',
        'Preparar la ruptura central liberadora ...d5 o la maniobra ...Ca5-c6.',
        'Mantener el control de f5 evitando que un caballo blanco se instale cómodamente allí.',
      ],
      transicionMedioJuego:
        'Con la estructura intacta y las torres conectadas, la lucha pasa a un medio juego maniobrero donde el bando que mejor coordine sus caballos y elija el momento exacto de d4/d5 tomará ventaja.',
    },
    verifiedMoves: V['it-giuoco-pianissimo'].plies,
    overrides: {
      4: {
        narracion: '¡Entra la Apertura Italiana! El alfil se desarrolla a su diagonal natural a2-g8 apuntando directamente al punto más vulnerable del negro: f7.',
        sentido: 'Activar el alfil de casillas claras hacia el centro y el flanco de rey.',
        amenaza: 'Ejercer presión latente sobre f7 y facilitar un rápido enroque corto.',
        intencion: 'Controlar d5 y construir juego armónico contra el rey enemigo.',
      },
    },
  },
  {
    id: 'it-hungarian',
    repertoireId: 'italian',
    name: 'Contra Defensa Húngara (3...Ae7)',
    shortName: 'Contra Defensa Húngara',
    eco: 'C50',
    character: 'Ventaja de espacio limpia',
    difficulty: 'Base',
    difficultyOrder: 2,
    previewPly: 8,
    color: 'w',
    tagline: 'Aprovecha la pasividad de 3...Ae7 tomando el centro con 4.d4',
    plans: {
      resumenPosicion:
        'Al elegir 3...Ae7, las Negras evitan los ataques tácticos sobre f7 pero ceden terreno central. Las Blancas aprovechan de inmediato con 4.d4, logrando una cómoda ventaja de espacio, desarrollo rápido y presión sobre e5.',
      estructuraPeones:
        'Centro abierto o semiabierto donde las Blancas dominan e4 y d4 frente a la sólida pero algo comprimida barrera negra d6/e5.',
      planesBlancas: [
        'Mantener la superioridad espacial central con Cc3, O-O y Te1 sin precipitar cambios innecesarios.',
        'Presionar la columna d y controlar d5 para ahogar las piezas menores negras.',
        'Preparar f4 o Ae3 para multiplicar la actividad de las piezas.',
      ],
      planesNegras: [
        'Mantener el punto fuerte e5 bien defendido y buscar simplificaciones con ...exd4 o ...Ag4.',
        'Aliviar la falta de espacio cambiando al menos un par de piezas menores.',
        'Preparar ...Ca5 o ...c6 y ...d5 si las Blancas aflojan el control central.',
      ],
      transicionMedioJuego:
        'Las Blancas entran al medio juego con más espacio, piezas más activas y libertad total para presionar tanto en el centro como en el flanco de rey.',
    },
    verifiedMoves: V['it-hungarian'].plies,
  },
  {
    id: 'it-modern-d3-a4',
    repertoireId: 'italian',
    name: 'Italiana Moderna (c3, d3 y a4)',
    shortName: 'Italiana Moderna (a4)',
    eco: 'C54',
    character: 'Arma favorita de la élite 2025/2026',
    difficulty: 'Base',
    difficultyOrder: 3,
    previewPly: 14,
    color: 'w',
    tagline: 'Frena ...b5 con a4 y construye presión posicional de Gran Maestro',
    plans: {
      resumenPosicion:
        'Esta es la variante más jugada en torneos de élite mundial hoy en día: al combinar c3, d3 y el profiláctico a4, las Blancas impiden la expansión negra ...b5, aseguran la retirada de su alfil y construyen una presión duradera en ambos flancos.',
      estructuraPeones:
        'Cadena flexible blanca a4-b2-c3-d3-e4 contra la estructura negra a6-b7-d6-e5; el peón de a4 fija el flanco de dama negro.',
      planesBlancas: [
        'Reagrupar Cbd2-f1-g3 o Cbd2-c4 buscando dominio de las casillas claras.',
        'Usar el peón de a4 para frenar ...b5 y preparar en el momento oportuno b4 o d4.',
        'Mantener las piezas coordinadas sobre e4 y f5.',
      ],
      planesNegras: [
        'Contrarrestar la presión en el flanco de dama y disputar el centro con ...Ae6 y ...d5.',
        'Reciclar el caballo de c6 hacia e7-g6 para vigilar f4 y defender el rey.',
        'Mantener la diagonal a7-g1 activa apuntando a f2.',
      ],
      transicionMedioJuego:
        'Se llega a un medio juego rico en sutilezas estratégicas donde cada tiempo de reagrupamiento cuenta y las Blancas disfrutan de iniciativa cómoda sin riesgos.',
    },
    verifiedMoves: V['it-modern-d3-a4'].plies,
  },
  {
    id: 'it-two-knights-d3',
    repertoireId: 'italian',
    name: 'Dos Caballos — Enfoque Posicional (4.d3)',
    shortName: 'Dos Caballos · 4.d3',
    eco: 'C55',
    character: 'Sólido y práctico',
    difficulty: 'Intermedio',
    difficultyOrder: 4,
    previewPly: 10,
    color: 'w',
    tagline: 'Evita complicaciones salvajes de 4.Cg5 y transpón a una Italiana sana',
    plans: {
      resumenPosicion:
        'Contra la ambiciosa Defensa de los Dos Caballos (3...Cf6), 4.d3 es la elección pragmática de muchos Grandes Maestros: defiendes e4 limpiamente, evitas el gambito de peón de 4.Cg5 y llevas la partida a una lucha estratégica controlada.',
      estructuraPeones:
        'Estructura italiana clásica con c3-d3-e4 frente a d6-e5; ambos bandos buscan controlar las casillas d4 y d5.',
      planesBlancas: [
        'Completar el esquema c3, O-O, Te1 y Cbd2 con máxima armonía.',
        'Preparar d4 o b4 según dónde coloque las Negras sus piezas.',
        'Explotar cualquier debilidad en el flanco de dama tras el avance negro ...a5.',
      ],
      planesNegras: [
        'Aprovechar el desarrollo temprano de Cf6 para golpear con ...d5 si las Blancas se descuidan.',
        'Controlar la casilla b4 con ...a5 y activar el alfil de c8 por e6 o g4.',
        'Buscar equilibrio dinámico en el centro.',
      ],
      transicionMedioJuego:
        'Posición sana y equilibrada donde las Blancas conservan un ligero plus de iniciativa y libertad para decidir el ritmo del medio juego.',
    },
    verifiedMoves: V['it-two-knights-d3'].plies,
  },
  {
    id: 'it-giuoco-piano-c3',
    repertoireId: 'italian',
    name: 'Giuoco Piano Clásico (4.c3 y 5.d4)',
    shortName: 'Giuoco Piano (c3 + d4)',
    eco: 'C54',
    character: 'Clásico abierto y directo',
    difficulty: 'Intermedio',
    difficultyOrder: 5,
    previewPly: 14,
    color: 'w',
    tagline: 'Construye el centro clásico e4-d4 abriendo líneas a toda velocidad',
    plans: {
      resumenPosicion:
        'La línea clásica por excelencia de la Italiana: las Blancas preparan d4 con 4.c3 para abrir el centro inmediatamente. Tras los cambios en d4 y el jaque 6...Ab4+, las Blancas eligen 7.Ad2 entrando en un medio juego abierto con estructura de peón de dama aislado (IQP) y gran actividad de piezas.',
      estructuraPeones:
        'Tras 8...d5 9.exd5 Cxd5 queda un peón aislado blanco en d4 compensado con excelentes columnas abiertas (c y e) y casillas activas para caballos y alfiles.',
      planesBlancas: [
        'Usar las columnas abiertas c y e y la actividad de sus piezas para atacar antes de llegar al final.',
        'Presionar al caballo centralizado negro de d5 con Db3 y piezas mayores.',
        'Evitar cambios innecesarios de piezas menores mientras el peón de d4 siga aislado.',
      ],
      planesNegras: [
        'Mantener un bloqueo férreo en la casilla d5 con caballo y piezas menores.',
        'Simplificar piezas para que la debilidad estructural de d4 pese en el final.',
        'Asegurar el enroque rápido y presionar por la columna e.',
      ],
      transicionMedioJuego:
        'Medio juego abierto y dinámico donde la actividad de las piezas blancas compensa plenamente la estructura del peón aislado de d4.',
    },
    verifiedMoves: V['it-giuoco-piano-c3'].plies,
  },
  {
    id: 'it-scotch-gambit',
    repertoireId: 'italian',
    name: 'Gambito Escocés desde Italiana (4.d4)',
    shortName: 'Gambito Escocés (4.d4)',
    eco: 'C56',
    character: 'Dinámico y punzante',
    difficulty: 'Intermedio',
    difficultyOrder: 6,
    previewPly: 14,
    color: 'w',
    tagline: 'Abre la columna e con 4.d4 y 5.O-O castigando al rey negro en el centro',
    plans: {
      resumenPosicion:
        'Contra 3...Cf6, el golpe inmediato 4.d4 exd4 5.O-O acelera el desarrollo al máximo. Si las Negras aceptan en e4, la torre entra como un rayo en e1 creando enorme presión táctica sobre el rey negro todavía sin enrocar.',
      estructuraPeones:
        'Centro completamente abierto en la columna e y d, favoreciendo el juego rápido de piezas y táctica directa.',
      planesBlancas: [
        'Explotar la columna e abierta y la ventaja de desarrollo con Te1, Cc3 y Cxe4.',
        'Mantener la iniciativa constante obligando al rey negro a retrasar su seguridad.',
        'Generar amenazas sobre f7, d6 y la dama negra expuesta en el centro.',
      ],
      planesNegras: [
        'Devolver la tensión con ...d5 en el momento exacto para liberar sus alfiles.',
        'Asegurar el enroque largo o corto lo antes posible para neutralizar la columna e.',
        'Simplificar damas si surge la oportunidad.',
      ],
      transicionMedioJuego:
        'Las Blancas salen de la apertura con desarrollo superior, iniciativa activa y excelentes perspectivas tácticas.',
    },
    verifiedMoves: V['it-scotch-gambit'].plies,
  },
  {
    id: 'it-evans-gambit',
    repertoireId: 'italian',
    name: 'Gambito Evans (4.b4)',
    shortName: 'Gambito Evans (4.b4)',
    eco: 'C51',
    character: 'Romántico y agresivo',
    difficulty: 'Avanzado',
    difficultyOrder: 7,
    previewPly: 10,
    color: 'w',
    tagline: 'Sacrifica el peón b4 para ganar tiempos, construir el centro y atacar',
    plans: {
      resumenPosicion:
        'El inmortal Gambito Evans (4.b4! Axb4 5.c3) es una de las armas más electrizantes de la historia del ajedrez, usado desde Morphy hasta Kasparov. Entregas un peón lateral para desviar al alfil negro, ganar tiempos con c3 y d4 y lanzar una ofensiva relámpago.',
      estructuraPeones:
        'Las Blancas ceden el peón b a cambio de un centro móvil e4-d4, diagonales abiertas (a3-f8 y b2-g7) y clara ventaja de desarrollo.',
      planesBlancas: [
        'Aprovechar la diagonal a3-f8 con Aa3 para impedir que el rey negro se enroque corto.',
        'Atacar con Db3, Te1 y Cbd2-e4 manteniendo máxima presión táctica.',
        'Evitar simplificaciones pasivas: la iniciativa es la compensación por el peón.',
      ],
      planesNegras: [
        'Devolver el peón en el momento oportuno con ...d5 para romper la iniciativa blanca.',
        'Completar el desarrollo y poner a salvo al rey cuanto antes.',
        'Cambiar piezas atacantes para hacer valer la mejor estructura en el final.',
      ],
      transicionMedioJuego:
        'Lucha vibrante de iniciativa contra estructura donde las Blancas gozan de piezas hiperactivas y múltiples motivos tácticos.',
    },
    verifiedMoves: V['it-evans-gambit'].plies,
  },
  {
    id: 'it-greco-attack',
    repertoireId: 'italian',
    name: 'Ataque Greco (7.Cc3)',
    shortName: 'Ataque Greco (7.Cc3)',
    eco: 'C54',
    character: 'Táctico y agudo',
    difficulty: 'Avanzado',
    difficultyOrder: 8,
    previewPly: 16,
    color: 'w',
    tagline: 'Sacrifica material con 7.Cc3 y 8.O-O para atrapar al rey enemigo en el centro',
    plans: {
      resumenPosicion:
        'En el famoso Ataque Greco (7.Cc3!), las Blancas invitan a las Negras a capturar en e4 y c3 para lanzar 9.d5! y abrir la columna e con Te1. El juego es eléctrico y exige cálculo preciso de ambos bandos.',
      estructuraPeones:
        'Peones doblados blancos en la columna c compensados con una cuña en d5, pareja de alfiles y ventaja fulminante de desarrollo.',
      planesBlancas: [
        'Aumentar la presión sobre la columna e y la gran diagonal a3-f8 con Aa3 y Te1.',
        'Mantener al rey negro atrapado en el centro el mayor tiempo posible.',
        'Activar ambos alfiles en un tablero totalmente abierto.',
      ],
      planesNegras: [
        'Defender con precisión quirúrgica para devolver parte del material y asegurar el enroque.',
        'Bloquear la columna e y activar el alfil de f6 o c8.',
        'Consolidar la posición para aprovechar la mejor estructura de peones en el final.',
      ],
      transicionMedioJuego:
        'Posición explosiva donde la coordinación de los alfiles blancos y la columna e mantienen una presión constante.',
    },
    verifiedMoves: V['it-greco-attack'].plies,
  },
  {
    id: 'it-two-knights-polerio',
    repertoireId: 'italian',
    name: 'Dos Caballos — Ataque 4.Cg5 (Polerio)',
    shortName: 'Ataque 4.Cg5 · Polerio',
    eco: 'C58',
    character: 'Teoría táctica profunda',
    difficulty: 'Avanzado',
    difficultyOrder: 9,
    previewPly: 14,
    color: 'w',
    tagline: 'Presiona f7 con 4.Cg5 y consolida el peón de ventaja contra 5...Ca5',
    plans: {
      resumenPosicion:
        'El ataque directo 4.Cg5 es la prueba más exigente contra la Defensa de los Dos Caballos. Ante la respuesta principal 5...Ca5, las Blancas dan jaque en b5, ganan un peón limpio en c6 y se repliegan ordenadamente para consolidar su ventaja material.',
      estructuraPeones:
        'Las Blancas tienen un peón sano de más (mayoría en el flanco de rey) mientras las Negras buscan compensación dinámica con sus piezas activas.',
      planesBlancas: [
        'Neutralizar la actividad negra con Ce5/d3, O-O y cambio de piezas atacantes.',
        'Consolidar el flanco de rey y hacer valer el peón extra en el medio juego y final.',
        'Evitar debilidades en las casillas oscuras alrededor de su rey.',
      ],
      planesNegras: [
        'Jugar con máxima energía (...Ad6, ...Dc7, ...O-O) antes de que las Blancas completen el desarrollo.',
        'Atacar el enroque blanco aprovechando el espacio ganado por el peón avanzado de e4.',
        'Mantener tensión táctica sin permitir cambios gratuitos.',
      ],
      transicionMedioJuego:
        'Clásico combate entre ventaja material blanca e iniciativa negra: si consolidas con precisión, el peón de más decide.',
    },
    verifiedMoves: V['it-two-knights-polerio'].plies,
  },
  {
    id: 'it-fried-liver',
    repertoireId: 'italian',
    name: 'Ataque Fegatello / Hígado Frito (6.Cxf7)',
    shortName: 'Ataque Fegatello (6.Cxf7)',
    eco: 'C57',
    character: 'Sacrificio mítico al rey',
    difficulty: 'Élite',
    difficultyOrder: 10,
    previewPly: 14,
    color: 'w',
    tagline: 'Sacrifica el caballo en f7 para arrastrar al rey negro al centro del tablero',
    plans: {
      resumenPosicion:
        'Si las Negras cometen el error práctico de recapturar 5...Cxd5, las Blancas desatan el célebre Ataque Fegatello (6.Cxf7! Rxf7 7.Df3+ Re6 8.Cc3): el rey negro queda expuesto en medio del tablero bajo fuego cruzado de todas las piezas blancas.',
      estructuraPeones:
        'La estructura pasa a segundo plano frente a la seguridad del rey negro en e6 y la avalancha táctica blanca sobre d5.',
      planesBlancas: [
        'Acumular presión mortal sobre el caballo clavado de d5 con Cc3, d4 y Ab3/Ae3.',
        'Abrir líneas centrales (d4) para que la torre de a1 y el alfil de c1 rematen al rey en e6.',
        'Mantener al rey negro sin refugio mediante amenazas concretas en cada jugada.',
      ],
      planesNegras: [
        'Sostener d5 con ...Cb4 y ...c6 intentando sobrevivir a la tormenta táctica inicial.',
        'Buscar un refugio artificial para el rey y cambiar damas cuanto antes.',
        'Si logran sobrevivir, hacer valer la pieza extra en un final lejano.',
      ],
      transicionMedioJuego:
        'Ataque feroz con evaluación claramente favorable a las Blancas (+0.78 Stockfish 19) donde cada jugada busca abrir paso hacia el rey expuesto.',
    },
    verifiedMoves: V['it-fried-liver'].plies,
  },
];

export const ITALIAN_REPERTOIRE: OpeningRepertoire = {
  id: 'italian',
  name: 'Apertura Italiana',
  ecoRange: 'C50–C59',
  color: 'w',
  sectionLabel: 'APERTURA ITALIANA · 10 VARIANTES',
  tagline: 'Desarrollo relámpago, presión sobre f7 y ataques clásicos con Blancas',
  overview:
    'La Apertura Italiana (1.e4 e5 2.Cf3 Cc6 3.Ac4) combina la elegancia estratégica del ajedrez moderno de élite con los ataques tácticos más famosos de la historia. Ideal para dominar el centro y presionar el punto f7 desde la jugada 3.',
  lines: ITALIAN_BLUEPRINTS.map(hydrateOpeningLine),
};
