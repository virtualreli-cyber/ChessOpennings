import verifiedData from './verified53.json';
import { hydrateOpeningLine, type CompactLineBlueprint } from '../../engine/moveNarrator';
import type { OpeningRepertoire } from '../../types/chess';

const V = verifiedData as Record<string, { opening: string; plies: Array<{ san: string; evalCp: number }> }>;

const SPANISH_BLUEPRINTS: CompactLineBlueprint[] = [
  {
    id: 'sp-exchange',
    repertoireId: 'spanish',
    name: 'Variante del Cambio (4.Axc6)',
    shortName: 'Variante del Cambio',
    eco: 'C68',
    character: 'Estructural y directa al final',
    difficulty: 'Base',
    difficultyOrder: 1,
    previewPly: 10,
    color: 'w',
    tagline: 'Dobla los peones negros y busca un final de peones ganador 4 contra 3',
    plans: {
      resumenPosicion:
        'Arma predilecta de Bobby Fischer: con 4.Axc6 dxc6, las Blancas ceden la pareja de alfiles a cambio de una ventaja estructural permanente (mayoría sana 4 contra 3 en el flanco de rey mientras los peones doblados negros en el ala de dama no pueden crear fácilmente un peón pasado).',
      estructuraPeones:
        'Peones doblados negros en c6/c7 (luego c5) frente a una estructura blanca completamente sana con mayoría ganadora en el flanco de rey.',
      planesBlancas: [
        'Cambiar damas y piezas menores para alcanzar un final donde la mayoría 4 contra 3 en el flanco de rey decida.',
        'Bloquear cualquier avance dinámico de la pareja de alfiles negra manteniendo un centro compacto.',
        'Activar rápidamente el rey y las torres en la columna d abierta.',
      ],
      planesNegras: [
        'Evitar simplificaciones excesivas y activar al máximo su pareja de alfiles.',
        'Buscar contrajuego activo en casillas negras y presionar sobre e4.',
        'Mantener piezas en el tablero para compensar la inferioridad estructural del final.',
      ],
      transicionMedioJuego:
        'Sin damas sobre el tablero, la partida entra en un medio juego técnico/final donde las Blancas juegan cómodamente por dos resultados.',
    },
    verifiedMoves: V['sp-exchange'].plies,
  },
  {
    id: 'sp-anti-berlin',
    repertoireId: 'spanish',
    name: 'Anti-Berlinesa (4.d3)',
    shortName: 'Anti-Berlinesa (4.d3)',
    eco: 'C65',
    character: 'Posicional de élite moderna',
    difficulty: 'Base',
    difficultyOrder: 2,
    previewPly: 10,
    color: 'w',
    tagline: 'Esquiva el seco Final de Berlín manteniendo todas las piezas sobre el tablero',
    plans: {
      resumenPosicion:
        'La Anti-Berlinesa (4.d3) es la respuesta más popular de los super-GMs contra 3...Cf6: protege e4 sin riesgos, mantiene las damas en el tablero y traslada la batalla a un terreno rico en maniobras estratégicas.',
      estructuraPeones:
        'Estructura cerrada/semicerrada c3-d3-e4 contra d6-e5; el alfil español se conserva en la diagonal a2-g8 vía a4-c2 o b3.',
      planesBlancas: [
        'Maniobrar Cbd2-f1-g3 y conservar el valioso alfil español.',
        'Preparar la ruptura central d4 o el ataque de flanco f4 en el momento óptimo.',
        'Controlar la casilla clave f5 y mantener presión a largo plazo.',
      ],
      planesNegras: [
        'Desarrollar con solidez (...Ac5, ...O-O, ...d6) buscando la ruptura ...d5 o ...f5.',
        'Cambiar el fuerte alfil blanco de casillas claras cuando surja la oportunidad.',
        'Mantener actividad en el flanco de dama con ...a6 y ...b5.',
      ],
      transicionMedioJuego:
        'Medio juego estratégico de gran riqueza con igualdad dinámica y múltiples planes de largo alcance para las Blancas.',
    },
    verifiedMoves: V['sp-anti-berlin'].plies,
  },
  {
    id: 'sp-steinitz-deferred',
    repertoireId: 'spanish',
    name: 'Contra Defensa Steinitz Moderna (4...d6)',
    shortName: 'Contra Steinitz (4...d6)',
    eco: 'C75',
    character: 'Sólida con ventaja espacial',
    difficulty: 'Base',
    difficultyOrder: 3,
    previewPly: 10,
    color: 'w',
    tagline: 'Aprovecha la pasividad de ...d6 para construir un centro imponente con c3 y d4',
    plans: {
      resumenPosicion:
        'La Steinitz Moderna busca una fortaleza sin debilidades alrededor de e5, pero concede a las Blancas tiempo libre para establecer el dúo central c3 + d4 con excelente desarrollo y clara ventaja de espacio.',
      estructuraPeones:
        'Centro clásico blanco d4-e4 frente a la estructura compacta negra d6-e5.',
      planesBlancas: [
        'Mantener la tensión central con d4, Te1 y Cbd2 sin ceder espacio gratuitamente.',
        'Maniobrar piezas hacia el flanco de rey aprovechando la falta de espacio rival.',
        'Explotar cualquier concesión en el centro si las Negras capturan ...exd4.',
      ],
      planesNegras: [
        'Sostener firmemente e5 y cambiar piezas menores para aliviar la estrechez.',
        'Buscar contrajuego en el flanco de dama con ...b5 y ...Ca5-c4.',
        'Evitar que las Blancas abran columnas hacia su rey.',
      ],
      transicionMedioJuego:
        'Las Blancas conservan ventaja espacial y cómoda iniciativa (+0.58 Stockfish 19) listas para presionar en ambos sectores.',
    },
    verifiedMoves: V['sp-steinitz-deferred'].plies,
  },
  {
    id: 'sp-anti-marshall',
    repertoireId: 'spanish',
    name: 'Anti-Marshall (8.a4)',
    shortName: 'Anti-Marshall (8.a4)',
    eco: 'C88',
    character: 'Estratégico de campeonato mundial',
    difficulty: 'Intermedio',
    difficultyOrder: 4,
    previewPly: 15,
    color: 'w',
    tagline: 'Frena el Gambito Marshall con 8.a4 y lucha por el control del flanco de dama',
    plans: {
      resumenPosicion:
        'Para evitar la feroz preparación teórica del Ataque Marshall (8.c3 d5!), las Blancas desvían con 8.a4!, atacando b5 y forzando a las Negras a resolver la tensión en el flanco de dama antes de desarrollar un juego posicional profundo.',
      estructuraPeones:
        'Estructura española flexible donde el avance a4 abre o tensiona las columnas a y b y permite a las Blancas jugar con d3 y c3 de forma muy sólida.',
      planesBlancas: [
        'Explotar la columna a y la debilidad potencial de los peones avanzados negros en el ala de dama.',
        'Reagrupar Cbd2-f1-g3 y elegir el momento oportuno para d4.',
        'Mantener al alfil de b3 activo sobre la diagonal a2-g8.',
      ],
      planesNegras: [
        'Defender b5 con ...Ab7 o ...b4 buscando contraataque central con ...d5.',
        'Activar el alfil de b7 sobre e4 y coordinar torres en e8 y c8.',
        'Evitar quedar con debilidades crónicas en b5 o a6.',
      ],
      transicionMedioJuego:
        'Posición de torneo de primer nivel donde las Blancas evitan sacrificios forzados y disfrutan de una lucha estratégica duradera.',
    },
    verifiedMoves: V['sp-anti-marshall'].plies,
  },
  {
    id: 'sp-berlin-endgame',
    repertoireId: 'spanish',
    name: 'Defensa Berlinesa — Final de Berlín',
    shortName: 'Final de Berlín (8.Dxd8+)',
    eco: 'C67',
    character: 'Técnico y profundo',
    difficulty: 'Intermedio',
    difficultyOrder: 5,
    previewPly: 16,
    color: 'w',
    tagline: 'Navega el famoso Muro de Berlín aprovechando tu mayoría de peones en el ala de rey',
    plans: {
      resumenPosicion:
        'El célebre Final de Berlín con el que Kramnik destronó a Kasparov: las damas desaparecen en la jugada 8 dejando a las Blancas con una sana mayoría 4 contra 3 en el flanco de rey y al rey negro en d8, mientras las Negras confían en su pareja de alfiles.',
      estructuraPeones:
        'Peones doblados negros en c6/c7 y rey sin enroque frente a la mayoría blanca e5-f2-g2-h2 en el flanco de rey.',
      planesBlancas: [
        'Activar piezas menores (Cc3, h3, Af4/Ag5) y poner en marcha la mayoría del ala de rey con f4-g4.',
        'Impedir que los dos alfiles negros abran el tablero fácilmente.',
        'Cambiar uno de los alfiles negros para quedarse con una ventaja técnica limpia.',
      ],
      planesNegras: [
        'Situar el rey en e8/e7 y activar ambos alfiles en diagonales abiertas.',
        'Usar el caballo en f5 o e7 para frenar la expansión blanca en el flanco de rey.',
        'Generar contrajuego sobre las casillas claras y el peón de e5.',
      ],
      transicionMedioJuego:
        'Batalla puramente estratégica de técnica fina en un final sin damas completamente equilibrado.',
    },
    verifiedMoves: V['sp-berlin-endgame'].plies,
  },
  {
    id: 'sp-closed-chigorin',
    repertoireId: 'spanish',
    name: 'Española Cerrada — Variante Chigorin (9...Ca5)',
    shortName: 'Cerrada · Chigorin',
    eco: 'C97',
    character: 'Clásico estratégico monumental',
    difficulty: 'Intermedio',
    difficultyOrder: 6,
    previewPly: 20,
    color: 'w',
    tagline: 'Conserva el alfil en c2, domina el centro con d4 y lanza la maniobra Cbd2-f1-g3',
    plans: {
      resumenPosicion:
        'La Variante Chigorin (9...Ca5 10.Ac2 c5 11.d4 Dc7) es el alma clásica de la Ruy López cerrada. Las Blancas construyen un centro poderoso con c3 y d4 y preparan su ataque sistemático en el flanco de rey mientras las Negras presionan la columna c.',
      estructuraPeones:
        'Centro tenso d4-e4 contra d6-e5-c5; suele definirse en bloqueo d5 (ataque blanco al ala de rey) o tensión central con ...cxd4.',
      planesBlancas: [
        'Completar la maniobra eterna Cbd2-f1-g3 para atacar el enroque negro y saltar a f5.',
        'Cerrar con d5 cuando convenga o mantener la tensión en d4 para abrir líneas al alfil de c2.',
        'Evitar que el caballo de a5 regrese cómodamente al juego vía c4.',
      ],
      planesNegras: [
        'Presionar sobre d4 y abrir la columna c con ...cxd4 y ...Tc8.',
        'Activar el caballo de a5 hacia c4 o devolverlo a c6 tras abrir el centro.',
        'Mantener el punto e5 firmemente protegido.',
      ],
      transicionMedioJuego:
        'Las Blancas salen con clara ventaja de espacio y excelente coordinación (+0.99 Stockfish 19) listas para presionar ambos flancos.',
    },
    verifiedMoves: V['sp-closed-chigorin'].plies,
  },
  {
    id: 'sp-closed-breyer',
    repertoireId: 'spanish',
    name: 'Española Cerrada — Variante Breyer (9...Cb8)',
    shortName: 'Cerrada · Breyer',
    eco: 'C95',
    character: 'Maniobras profundas de élite',
    difficulty: 'Avanzado',
    difficultyOrder: 7,
    previewPly: 20,
    color: 'w',
    tagline: 'Responde al reciclaje ...Cb8-d7 tomando el centro con 10.d4 y máxima armonía',
    plans: {
      resumenPosicion:
        'En la sofisticada Variante Breyer, las Negras retiran su caballo hasta b8 para recolocarlo en d7 sin obstruir al alfil de c8 ni al peón c. Las Blancas aprovechan el ritmo pausado negro ocupando el centro con 10.d4 y desplegando sus piezas hacia el flanco de rey.',
      estructuraPeones:
        'Centro español clásico e4-d4 frente a e5-d6; las Negras buscan solidez total antes de romper con ...c5.',
      planesBlancas: [
        'Mantener ventaja central con d4, Cbd2-f1-g3 y Ac2.',
        'Decidir en el momento justo si cerrar con d5 o mantener tensión central.',
        'Aprovechar que el caballo negro tardó dos tiempos en reciclarse por b8-d7.',
      ],
      planesNegras: [
        'Completar la fortaleza con ...Ab7, ...Te8, ...Af8 y ...g6.',
        'Contraatacar en el centro con ...c5 o ...exd4 cuando las Blancas se sobrecarguen.',
        'Defender e5 con múltiples piezas para neutralizar la iniciativa blanca.',
      ],
      transicionMedioJuego:
        'Duelo posicional de ajedrez total donde las Blancas mantienen la iniciativa (+0.40 Stockfish 19).',
    },
    verifiedMoves: V['sp-closed-breyer'].plies,
  },
  {
    id: 'sp-closed-zaitsev',
    repertoireId: 'spanish',
    name: 'Española Cerrada — Variante Zaitsev (9...Ab7)',
    shortName: 'Cerrada · Zaitsev',
    eco: 'C92',
    character: 'Dinámica de Campeonato Mundial',
    difficulty: 'Avanzado',
    difficultyOrder: 8,
    previewPly: 20,
    color: 'w',
    tagline: 'Enfrenta el esquema de Karpov (...Ab7, ...Te8, ...Af8) con presión central sostenida',
    plans: {
      resumenPosicion:
        'El sistema favorito de Anatoly Karpov en sus legendarios duelos contra Kasparov: las Negras presionan inmediatamente e4 con ...Ab7 y ...Te8. Las Blancas sostienen el centro con Cbd2 y Ac2 manteniendo ventaja espacial duradera.',
      estructuraPeones:
        'Tensión viva en e4 y d4 frente a e5 y d6; las Negras buscan provocar concesiones en el centro.',
      planesBlancas: [
        'Consolidar e4 y desarrollar el plan a4 o Cbd2-f1-g3.',
        'Aprovechar el ligero retraso negro en el flanco de dama para abrir la columna a.',
        'Mantener al alfil de b3/c2 mirando el enroque negro.',
      ],
      planesNegras: [
        'Presionar e4 con ...Ab7 y ...Te8 y preparar ...c5 o ...exd4.',
        'Reagrupar ...Af8 y ...g6 para reforzar el flanco de rey.',
        'Activar las torres en las columnas centrales en cuanto se abra el centro.',
      ],
      transicionMedioJuego:
        'Posición de altísimo nivel estratégico con ligera ventaja blanca (+0.37 Stockfish 19).',
    },
    verifiedMoves: V['sp-closed-zaitsev'].plies,
  },
  {
    id: 'sp-open-defense',
    repertoireId: 'spanish',
    name: 'Defensa Abierta (5...Cxe4)',
    shortName: 'Defensa Abierta (5...Cxe4)',
    eco: 'C80',
    character: 'Táctica y abierta',
    difficulty: 'Avanzado',
    difficultyOrder: 9,
    previewPly: 16,
    color: 'w',
    tagline: 'Abre líneas con 6.d4 y domina la casilla d4/e5 contra el juego activo negro',
    plans: {
      resumenPosicion:
        'En la Defensa Abierta, las Negras aceptan el peón e4 para activar sus piezas a costa de ceder la seguridad estructural del flanco de dama. Las Blancas recuperan el peón o conquistan fuerte iniciativa central con 6.d4, 8.dxe5 y Cbd2.',
      estructuraPeones:
        'Estructura asimétrica con cuña blanca en e5 contra el peón avanzado negro en d5 y peones avanzados en el ala de dama.',
      planesBlancas: [
        'Expulsar al caballo negro y explotar la debilidad de la casilla c5 y la columna e.',
        'Coordinar Ac2, Cbd2-b3-d4 y ataque sobre el flanco de rey apoyado por e5.',
        'Evitar que las Negras consoliden su peón de d5 sin presión.',
      ],
      planesNegras: [
        'Aprovechar sus piezas activas (...Ae6, ...Ae7, ...Cc5) y la ruptura ...c5/...d4.',
        'Presionar el peón de e5 y mantener el juego dinámico en ambos flancos.',
        'Asegurar el enroque rápido para activar las torres.',
      ],
      transicionMedioJuego:
        'Medio juego abierto y enérgico con ligera ventaja blanca (+0.35 Stockfish 19).',
    },
    verifiedMoves: V['sp-open-defense'].plies,
  },
  {
    id: 'sp-schliemann',
    repertoireId: 'spanish',
    name: 'Contra Gambito Schliemann / Jaenisch (3...f5)',
    shortName: 'Contra Schliemann (3...f5)',
    eco: 'C63',
    character: 'Agudo y táctico',
    difficulty: 'Élite',
    difficultyOrder: 10,
    previewPly: 14,
    color: 'w',
    tagline: 'Refuta 3...f5 con 4.Cc3!, 6.Cxe5! y presión implacable sobre el rey negro',
    plans: {
      resumenPosicion:
        'El Gambito Schliemann (3...f5) busca sorprender a jugadores de la Española con una lucha salvaje. La respuesta más contundente y moderna de las Blancas es 4.Cc3! fxe4 5.Cxe4 d5 6.Cxe5!, castigando inmediatamente la debilidad de la diagonal e8-h5.',
      estructuraPeones:
        'Centro abierto con debilidades negras en las casillas oscuras del flanco de rey y un rey negro vulnerable.',
      planesBlancas: [
        'Mantener el golpe táctico con c4, d4 y desarrollo veloz castigando la falta de desarrollo negro.',
        'Aprovechar la debilidad creada por ...f5 en las casillas claras y oscuras del ala de rey.',
        'Consolidar la ventaja material o estructural alcanzada tras las complicaciones.',
      ],
      planesNegras: [
        'Buscar contrajuego táctico desesperado con su pareja de alfiles y la columna f abierta.',
        'Intentar enrocar largo para salvar al rey de la tormenta central.',
        'Complicar al máximo antes de que las Blancas simplifiquen.',
      ],
      transicionMedioJuego:
        'Las Blancas emergen de las complicaciones con clara ventaja (+1.25 Stockfish 19) y posición dominante.',
    },
    verifiedMoves: V['sp-schliemann'].plies,
  },
];

export const SPANISH_REPERTOIRE: OpeningRepertoire = {
  id: 'spanish',
  name: 'Apertura Española',
  ecoRange: 'C60–C99',
  color: 'w',
  sectionLabel: 'APERTURA ESPAÑOLA (RUY LÓPEZ) · 10 VARIANTES',
  tagline: 'La reina de las aperturas abiertas: presión duradera y dominio estratégico',
  overview:
    'La Apertura Española o Ruy López (1.e4 e5 2.Cf3 Cc6 3.Ab5) es el sistema clásico más respetado de todos los tiempos. Presiona indirectamente el centro negro desde la jugada 3 y ofrece riqueza estratégica desde el nivel de club hasta el Campeonato Mundial.',
  lines: SPANISH_BLUEPRINTS.map(hydrateOpeningLine),
};
