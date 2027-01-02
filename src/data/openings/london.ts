import verifiedData from './verified53.json';
import { hydrateOpeningLine, type CompactLineBlueprint } from '../../engine/moveNarrator';
import type { OpeningRepertoire } from '../../types/chess';

const V = verifiedData as Record<string, { opening: string; plies: Array<{ san: string; evalCp: number }> }>;

const LONDON_BLUEPRINTS: CompactLineBlueprint[] = [
  {
    id: 'lo-classic-solid',
    repertoireId: 'london',
    name: 'Esquema Clásico — Pirámide',
    shortName: 'Pirámide Clásica',
    eco: 'D02',
    character: 'Sólido e intuitivo',
    difficulty: 'Base',
    difficultyOrder: 1,
    previewPly: 14,
    color: 'w',
    tagline: 'Construye el triángulo indestructible c3-d4-e3, Ag3 y prepara Ce5',
    plans: {
      resumenPosicion:
        'El corazón del Sistema Londres: sacas tu alfil de casillas oscuras a f4 ANTES de jugar e3, blindas d4 con la pirámide c3-d4-e3 y retiras el alfil a g3 ante ...Ad6 (si las Negras capturan en g3, abres la columna h para tu torre!).',
      estructuraPeones:
        'Pirámide blanca c3-d4-e3 súper sólida que absorbe ...c5 sin debilidades y controla de hierro la casilla e5.',
      planesBlancas: [
        'Instalar el caballo en el puesto avanzado e5 apoyado por f4 si las Negras juegan pasivamente.',
        'Si las Negras cambian ...Axg3, aprovechar la columna h abierta con hxg3 y ataque al enroque.',
        'Elegir el momento preciso para romper en el centro con e4 o c4.',
      ],
      planesNegras: [
        'Presionar d4 con ...c5, ...Cc6 y preparar la ruptura liberadora ...e5.',
        'Disputar el control de e5 sin ceder la columna h gratuitamente.',
        'Activar las piezas en el flanco de dama.',
      ],
      transicionMedioJuego:
        'Posición sumamente cómoda para las Blancas con planes claros en el centro y el flanco de rey.',
    },
    verifiedMoves: V['lo-classic-solid'].plies,
  },
  {
    id: 'lo-vs-c5-e6',
    repertoireId: 'london',
    name: 'Contra Ruptura Temprana del Centro',
    shortName: 'Contra Ruptura Temprana',
    eco: 'D02',
    character: 'Posicional seguro',
    difficulty: 'Base',
    difficultyOrder: 2,
    previewPly: 12,
    color: 'w',
    tagline: 'Absorbe la presión rápida sobre d4 manteniendo la estructura limpia del Londres',
    plans: {
      resumenPosicion:
        'Muchos jugadores reaccionan de inmediato con 2...c5 para desafiar el centro del Londres. Las Blancas mantienen la calma con e3, c3, Cd2 y Cgf3, neutralizando la presión sobre d4 y conservando todos sus planes temáticos.',
      estructuraPeones:
        'Pirámide blanca c3-d4-e3 frente a la tensión negra c5-d5-e6; cualquier cambio ...cxd4 permite a las Blancas recapturar con exd4 abriendo la columna e.',
      planesBlancas: [
        'Completar el desarrollo armónico con Ad3, Ag3 y O-O.',
        'Preparar el salto Ce5 o la ruptura e4 cuando las Negras definan su centro.',
        'Usar la columna e semiabierta si las Negras capturan ...cxd4.',
      ],
      planesNegras: [
        'Incrementar la presión sobre d4 y b2 con ...Cc6 y ...Db6.',
        'Buscar igualdad rápida cambiando en d4 y disputando las columnas centrales.',
        'Evitar quedar pasivas frente al control blanco de e5.',
      ],
      transicionMedioJuego:
        'Las Blancas salen con una posición libre de debilidades y clara iniciativa posicional.',
    },
    verifiedMoves: V['lo-vs-c5-e6'].plies,
  },
  {
    id: 'lo-ne5-attack',
    repertoireId: 'london',
    name: 'Ataque al Flanco de Rey',
    shortName: 'Ataque al Flanco de Rey',
    eco: 'D02',
    character: 'Ofensivo clásico del Londres',
    difficulty: 'Base',
    difficultyOrder: 3,
    previewPly: 15,
    color: 'w',
    tagline: 'Clava tu caballo en e5 y lanza f4, Df3 y ataque directo contra el enroque negro',
    plans: {
      resumenPosicion:
        'Cuando las Negras omiten ...c5 y optan por un fianchetto de dama (...b6, ...Ab7), las Blancas obtienen el escenario ideal del Londres: plantan un caballo dominante en e5 y montan una batería ofensiva sobre el rey negro.',
      estructuraPeones:
        'Pirámide blanca lista para transformarse en muro ofensivo con f4 sosteniendo el puesto avanzado de e5.',
      planesBlancas: [
        'Reforzar el caballo de e5 con f4 y pasar la dama y torres hacia el flanco de rey.',
        'Mantener el alfil de d3 apuntando directamente hacia h7.',
        'Aprovechar la ventaja espacial en el ala de rey para crear amenazas de mate.',
      ],
      planesNegras: [
        'Romper de inmediato con ...c5 para distraer a las Blancas en el centro.',
        'Cambiar el fuerte caballo de e5 mediante ...Ce4 o ...Cbd7.',
        'Reforzar la defensa de h7 y g7.',
      ],
      transicionMedioJuego:
        'Las Blancas gozan de un esquema ofensivo facilísimo de jugar y lleno de ideas de ataque directas.',
    },
    verifiedMoves: V['lo-ne5-attack'].plies,
  },
  {
    id: 'lo-vs-bf5',
    repertoireId: 'london',
    name: 'Duelo de Alfiles',
    shortName: 'Duelo de Alfiles',
    eco: 'D02',
    character: 'Activo e incisivo',
    difficulty: 'Intermedio',
    difficultyOrder: 4,
    previewPly: 12,
    color: 'w',
    tagline: 'Castiga la salida temprana de ...Af5 atacando b7 con 4.c4 y Db3',
    plans: {
      resumenPosicion:
        'Cuando las Negras copian el Londres sacando su alfil a f5, dejan desprotegido el peón de b7. Las Blancas cambian de marcha inmediatamente con 4.c4! y Db3, presionando simultáneamente d5 y b7.',
      estructuraPeones:
        'Estructura dinámica tipo Gambito de Dama (c4-d4-e3) con presión inmediata en el flanco de dama negro.',
      planesBlancas: [
        'Presionar b7 y d5 con Db3, Cc3 y Tc1.',
        'Aprovechar la ausencia del alfil de casillas claras negro en el flanco de dama.',
        'Abrir el centro con cxd5 o e4 cuando las Negras queden incómodas.',
      ],
      planesNegras: [
        'Defender b7 activamente o contraatacar en el centro con ...Ab4 y ...Cc6.',
        'Buscar simplificaciones para aliviar la presión sobre d5 y b7.',
        'Asegurar el rey y completar el desarrollo.',
      ],
      transicionMedioJuego:
        'Juego activo y rico donde las Blancas toman la iniciativa desde la cuarta jugada.',
    },
    verifiedMoves: V['lo-vs-bf5'].plies,
  },
  {
    id: 'lo-vs-slav-bf5',
    repertoireId: 'london',
    name: 'Contra Estructura Eslava',
    shortName: 'Contra Estructura Eslava',
    eco: 'D02',
    character: 'Posicional con expansión c5',
    difficulty: 'Intermedio',
    difficultyOrder: 5,
    previewPly: 13,
    color: 'w',
    tagline: 'Gana espacio en el flanco de dama con c4, Db3 y el bloqueo c5',
    plans: {
      resumenPosicion:
        'Frente a la sólida muralla eslava (...c6 y ...Af5), las Blancas vuelven a explotar la debilidad de b7 con 5.c4 y 6.Db3, y ante 6...Db6 empujan 7.c5! conquistando un enorme espacio en el flanco de dama.',
      estructuraPeones:
        'Cuña blanca c5-d4 contra b7-c6-d5-e6 que restringe el desarrollo negro y crea objetivos claros en b7 y c6.',
      planesBlancas: [
        'Expandirse en el flanco de dama con b4-b5 para resquebrajar la cadena negra.',
        'Mantener la columna a o b bajo control tras el cambio de damas en b3.',
        'Sostener c5 y presionar el peón atrasado de b7.',
      ],
      planesNegras: [
        'Romper la cuña blanca con ...b6 o contragolpear en el centro con ...e5.',
        'Buscar cambios favorables de piezas menores para ganar aire.',
        'Evitar quedar asfixiadas en el flanco de dama.',
      ],
      transicionMedioJuego:
        'Clara ventaja posicional blanca (+0.77 Stockfish 19) gracias al espacio y la presión constante sobre el ala de dama.',
    },
    verifiedMoves: V['lo-vs-slav-bf5'].plies,
  },
  {
    id: 'lo-vs-qb6',
    repertoireId: 'london',
    name: 'Contra Dama Activa',
    shortName: 'Contra Dama Activa',
    eco: 'D02',
    character: 'Técnico y profiláctico',
    difficulty: 'Intermedio',
    difficultyOrder: 6,
    previewPly: 12,
    color: 'w',
    tagline: 'Neutraliza el molesto ataque sobre b2 con la respuesta precisa Db3',
    plans: {
      resumenPosicion:
        'Sin damas sobre el tablero, las Blancas tienen un centro sólido y sano frente a una mayoría negra en el flanco de dama con peones doblados en la columna b y columna a abierta para la torre negra.',
      estructuraPeones:
        'Peones blancos compactos (c3-d4-e4) listos para ganar espacio central; las Negras tienen mayoría en el ala de dama (c4-b5-b6) y columna a abierta.',
      planesBlancas: [
        'Ganar espacio en el centro con e5 o exd5 para activar los alfiles y restringir los caballos negros.',
        'Disputar la columna a abierta con a3 y Tfe1/Tae1 para que la torre negra no domine sola.',
        'Frenar la avalancha negra ...b5-b4 controlando la casilla b4 con piezas y peones.',
      ],
      planesNegras: [
        'Empujar su mayoría en el flanco de dama con ...b4 para crear un peón pasado o debilidades en c3 y b2.',
        'Mantener la presión por la columna a abierta con las torres y el alfil de c8.',
        'Bloquear el centro blanco con ...dxe4 o ...Cd7 antes de que e5 gane demasiado espacio.',
      ],
      transicionMedioJuego:
        'Final técnico equilibrado donde chocan el juego central blanco contra la expansión negra en el flanco de dama.',
    },
    verifiedMoves: V['lo-vs-qb6'].plies,
  },
  {
    id: 'lo-modern-nh5',
    repertoireId: 'london',
    name: 'Londres Moderno',
    shortName: 'Londres Moderno',
    eco: 'D02',
    character: 'Estructural moderno',
    difficulty: 'Intermedio',
    difficultyOrder: 7,
    previewPly: 15,
    color: 'w',
    tagline: 'Acepta ...cxd4 exd4 y aprovecha la columna e abierta y el caballo desplazado en h5',
    plans: {
      resumenPosicion:
        'Cuando las Negras cambian ...cxd4 y saltan ...Ch5 para cazar tu alfil de f4, las Blancas conservan tranquilamente su pieza retirándola a e3 y aprovechan la columna e abierta y la posición lateral del caballo negro en h5.',
      estructuraPeones:
        'Estructura Carlsbad clásica (c3-d4 vs d5-e6) con columna e abierta para las Blancas y columna c para las Negras.',
      planesBlancas: [
        'Instalar una pieza fuerte en e5 y ocupar la columna e con Te1.',
        'Castigar la posición excéntrica del caballo negro en h5 con juego activo en el centro.',
        'Coordinar Ad3, Dc2 y presión sobre el flanco de rey.',
      ],
      planesNegras: [
        'Reciclar el caballo de h5 hacia f4 o f6 y lanzar el ataque de minorías ...b5-b4.',
        'Presionar la columna c y neutralizar el punto e5.',
        'Conseguir contrajuego rápido en el flanco de dama.',
      ],
      transicionMedioJuego:
        'Medio juego clásico de estructura Carlsbad con ligera iniciativa blanca (+0.29 Stockfish 19).',
    },
    verifiedMoves: V['lo-modern-nh5'].plies,
  },
  {
    id: 'lo-vs-kid',
    repertoireId: 'london',
    name: 'Contra India de Rey',
    shortName: 'Contra India de Rey',
    eco: 'D02',
    character: 'Agresivo y moderno',
    difficulty: 'Avanzado',
    difficultyOrder: 8,
    previewPly: 12,
    color: 'w',
    tagline: 'Lanza el moderno 3.Cc3 + 5.h4! contra ...g6 para atacar ambos flancos',
    plans: {
      resumenPosicion:
        'Contra la Defensa India de Rey (...Cf6, ...g6, ...Ag7), las Blancas despliegan el enfoque moderno más temido: Cc3, Af4 y h4-h5 para abrir líneas contra el fianchetto negro, combinándolo con el salto táctico Cb5 sobre c7.',
      estructuraPeones:
        'Flanco de rey negro tensionado por h4 mientras las Blancas amenazan dominar c7 y el centro.',
      planesBlancas: [
        'Avanzar h5 para resquebrajar el enroque en fianchetto y cambiar el alfil de g7 con Ah6.',
        'Mantener presión táctica sobre c7 y d5 con Cb5 y piezas menores.',
        'Enrocar largo si la posición se abre para doblar torres en la columna h.',
      ],
      planesNegras: [
        'Contragolpear el centro con ...c5 y ...e5 para castigar la expansión blanca.',
        'Expulsar al caballo de b5 y sostener c7 con ...Ca6.',
        'Detener el avance h5 con ...h5 o actividad directa en el centro.',
      ],
      transicionMedioJuego:
        'Posición aguda con ventaja blanca (+0.63 Stockfish 19) y ataque directo sobre el ala de rey.',
    },
    verifiedMoves: V['lo-vs-kid'].plies,
  },
  {
    id: 'lo-jobava',
    repertoireId: 'london',
    name: 'Londres Jobava',
    shortName: 'Londres Jobava',
    eco: 'D01',
    character: 'Dinámico y súper-agresivo',
    difficulty: 'Avanzado',
    difficultyOrder: 9,
    previewPly: 12,
    color: 'w',
    tagline: 'Combina 2.Cc3 y 3.Af4 con la explosiva expansión 5.g4-g5 en el ala de rey',
    plans: {
      resumenPosicion:
        'El Londres Jobava (popularizado por Baadur Jobava y Hans Niemann) abandona la calma del Londres clásico: sacas el caballo por c3 amenazando Cb5 y, si las Negras frenan con ...a6, lanzas una tormenta en el flanco de rey con g4-g5 y h4.',
      estructuraPeones:
        'Fuerte expansión blanca en el ala de rey (g5-h4) frente al centro negro d5-c5-e6.',
      planesBlancas: [
        'Lanzar h4, Df3 y O-O-O generando un ataque feroz sobre el flanco de rey.',
        'Aprovechar el espacio ganado por g5 para incomodar la coordinación negra.',
        'Mantener el centro estable con e3 y d4 mientras atacas en el flanco.',
      ],
      planesNegras: [
        'Atacar inmediatamente el centro y flanco de dama con ...c5, ...Cc6 y ...b5.',
        'Explotar las casillas debilitadas detrás del avance g4-g5.',
        'Encontrar un hogar seguro para el rey (a menudo en el centro o ala de dama).',
      ],
      transicionMedioJuego:
        'Lucha electrizante de ataque con iniciativa blanca (+0.48 Stockfish 19).',
    },
    verifiedMoves: V['lo-jobava'].plies,
  },
  {
    id: 'lo-vs-benoni',
    repertoireId: 'london',
    name: 'Contra Estructura Benoni',
    shortName: 'Contra Benoni',
    eco: 'A45',
    character: 'Táctico y agudo',
    difficulty: 'Élite',
    difficultyOrder: 10,
    previewPly: 13,
    color: 'w',
    tagline: 'Entrega el peón envenenado de b2 para tomar un centro masivo e4-f4-d5',
    plans: {
      resumenPosicion:
        'Si las Negras desafían con 2...c5 y 3...Db6 tras 3.d5, las Blancas sacrifican fríamente el peón de b2 con 4.Cc3! Dxb2 5.Ad2: la dama negra pierde tiempos valiosos mientras las Blancas construyen un rodillo central con e4, f4 y Cf3.',
      estructuraPeones:
        'Enorme centro móvil blanco d5-e4-f4 compensando con creces el peón lateral de b2.',
      planesBlancas: [
        'Lanzar e5 para desbordar el centro aprovechando la enorme ventaja de desarrollo.',
        'Acosar a la dama negra con Tb1 y Ca4/Cb5 ganando aún más tiempos.',
        'Atacar al rey negro antes de que logre poner a salvo sus piezas.',
      ],
      planesNegras: [
        'Retirar la dama a salvo y desarrollar urgentemente ...g6, ...Ag7 y ...O-O.',
        'Frenar la avalancha central e5 bloqueando las casillas oscuras.',
        'Sobrevivir al ataque inicial para aprovechar el peón extra en el final.',
      ],
      transicionMedioJuego:
        'Compensación aplastante para las Blancas (+0.89 Stockfish 19) con ataque imparable en el centro.',
    },
    verifiedMoves: V['lo-vs-benoni'].plies,
  },
];

export const LONDON_REPERTOIRE: OpeningRepertoire = {
  id: 'london',
  name: 'Sistema Londres',
  ecoRange: 'D00–D02',
  color: 'w',
  sectionLabel: 'SISTEMA LONDRES · 10 VARIANTES',
  tagline: 'Esquema universal sólido, planes claros y armas modernas como Jobava y h4',
  overview:
    'El Sistema Londres (1.d4 y 2.Af4) es el arma más fiable para jugadores de club y Grandes Maestros que buscan estructuras limpias, planes memorables y opciones tanto sólidas como agresivas contra cualquier defensa negra.',
  lines: LONDON_BLUEPRINTS.map(hydrateOpeningLine),
};
