import verifiedData from './verified53.json';
import { hydrateOpeningLine, type CompactLineBlueprint } from '../../engine/moveNarrator';
import type { OpeningRepertoire } from '../../types/chess';

const V = verifiedData as Record<string, { opening: string; plies: Array<{ san: string; evalCp: number }> }>;

const FRENCH_BLUEPRINTS: CompactLineBlueprint[] = [
  {
    id: 'fr-exchange',
    repertoireId: 'french',
    name: 'Variante del Cambio (3.exd5)',
    shortName: 'Variante del Cambio',
    eco: 'C01',
    character: 'Simétrica limpia e igualada',
    difficulty: 'Base',
    difficultyOrder: 1,
    previewPly: 10,
    color: 'b',
    tagline: 'Iguala sin esfuerzo tras 3...exd5 desarrollando rápido ...Ad6, ...Ce7 y ...Af5',
    plans: {
      resumenPosicion:
        'Al cambiar en d5, las Blancas liberan inmediatamente el alfil de c8 negro —el único problema habitual de la Francesa—. Las Negras desarrollan con total comodidad ...Ad6, ...Ce7, ...O-O y ...Af5 buscando juego activo.',
      estructuraPeones:
        'Estructura simétrica abierta en la columna e sin debilidades para ninguno de los bandos.',
      planesBlancas: [
        'Disputar la columna e abierta y buscar pequeñas asimetrías con c4 o enroques opuestos.',
        'Mantener el control de e5 evitando que las Negras cambien el alfil de casillas claras fácilmente.',
        'Presionar ligeramente en el centro aprovechando la jugada de salida.',
      ],
      planesNegras: [
        'Cambiar el buen alfil blanco de d3 con ...Af5 y completar el desarrollo limpio.',
        'Disputar la columna e con ...Te8 y evitar cualquier pasividad.',
        'Si buscan desequilibrio para ganar, preparar ...c6/...c5 o un ataque en el flanco de rey.',
      ],
      transicionMedioJuego:
        'Igualdad absoluta (0.06 Stockfish 19) con todas las piezas negras libres y activas.',
    },
    verifiedMoves: V['fr-exchange'].plies,
  },
  {
    id: 'fr-kia',
    repertoireId: 'french',
    name: 'Contra Ataque Indio de Rey (2.d3)',
    shortName: 'Contra Indio de Rey (2.d3)',
    eco: 'C00',
    character: 'Estratégica en flancos opuestos',
    difficulty: 'Base',
    difficultyOrder: 2,
    previewPly: 12,
    color: 'b',
    tagline: 'Toma el centro con ...d5 y ...c5 y contraataca en el flanco de dama',
    plans: {
      resumenPosicion:
        'Contra 2.d3 (esquema Ataque Indio de Rey), las Blancas renuncian a la lucha central inmediata para montar un ataque en el ala de rey con g3, Ag2 y e5. Las Negras toman el espacio central con ...d5, ...c5, ...Cc6 y ...Cf6.',
      estructuraPeones:
        'Fuerte presencia negra en el centro (d5-c5-e6) frente al esquema flexible blanco d3-e4-g3.',
      planesBlancas: [
        'Avanzar e5, h4 y Cf1-h2-g4 lanzando un ataque directo contra el enroque corto negro.',
        'Apoyar la expansión en el ala de rey con Te1 y piezas menores.',
        'Frenar la expansión negra en el flanco de dama.',
      ],
      planesNegras: [
        'Expandirse rápidamente en el flanco de dama con ...b5, ...a5 y ...b4.',
        'Mantener el centro sólido y abrir columnas sobre el ala de dama antes de que el ataque blanco cristalice.',
        'Controlar la casilla e5 y preparar ...dxe4 si las Blancas retrasan e5.',
      ],
      transicionMedioJuego:
        'Lucha clásica de ataque en alas opuestas donde la ventaja espacial central negra da excelente contrajuego.',
    },
    verifiedMoves: V['fr-kia'].plies,
  },
  {
    id: 'fr-rubinstein',
    repertoireId: 'french',
    name: 'Variante Rubinstein (3...dxe4)',
    shortName: 'Variante Rubinstein',
    eco: 'C10',
    character: 'Sólida y libre de riesgos',
    difficulty: 'Base',
    difficultyOrder: 3,
    previewPly: 12,
    color: 'b',
    tagline: 'Simplifica el centro con 3...dxe4, cambia un par de caballos y golpea con ...c5',
    plans: {
      resumenPosicion:
        'La Variante Rubinstein es la opción más sólida y práctica contra 3.Cc3 o 3.Cd2: eliminas la tensión central de inmediato, desarrollas ...Cd7, ...Cgf6 y ...Ae7, y liberas tu alfil de c8 con la ruptura limpia ...c5.',
      estructuraPeones:
        'Estructura blanca con peón en d4 frente a la sólida posición negra e6-c5; si las Blancas cambian dxc5, las Negras recuperan con comodidad y desarrollo fluido.',
      planesBlancas: [
        'Aprovechar su ligera ventaja espacial con Ad3, De2 y O-O o O-O-O.',
        'Evitar demasiados cambios para mantener presión sobre el flanco de rey.',
        'Mantener el control de e5 y la diagonal b1-h7.',
      ],
      planesNegras: [
        'Ejecutar la ruptura temática ...c5 para liquidar el peón d4 y abrir la diagonal del alfil de c8.',
        'Completar el desarrollo con ...Ae7, ...O-O y ...b6/...Ab7.',
        'Aprovechar la estructura completamente sana en el medio juego y final.',
      ],
      transicionMedioJuego:
        'Posición rock-solid y equilibrada (+0.19 Stockfish 19) ideal para jugadores posicionales.',
    },
    verifiedMoves: V['fr-rubinstein'].plies,
  },
  {
    id: 'fr-advance',
    repertoireId: 'french',
    name: 'Variante del Avance (3.e5 c5)',
    shortName: 'Variante del Avance (3.e5)',
    eco: 'C02',
    character: 'Clásica lucha contra la cadena d4-e5',
    difficulty: 'Intermedio',
    difficultyOrder: 4,
    previewPly: 14,
    color: 'b',
    tagline: 'Demuele la base blanca d4 con ...c5, ...Cc6, ...Db6 y la maniobra ...Ch6-f5',
    plans: {
      resumenPosicion:
        'La batalla más icónica de la Defensa Francesa: las Blancas cierran con 3.e5 para ganar espacio, y las Negras desatan de inmediato la presión máxima sobre el punto crítico d4 con 3...c5!, ...Cc6, ...Db6 y ...Ch6-f5.',
      estructuraPeones:
        'Cadena clásica blanca c3-d4-e5 contra la cadena negra d5-e6; todo gira en torno a la supervivencia del peón blanco en d4.',
      planesBlancas: [
        'Sostener d4 con c3, Cf3 y Ae2/Ad3 mientras aprovechan el espacio de e5 en el ala de rey.',
        'Expansión en el ala de dama con a3 y b4 para aliviar la presión sobre d4 y ganar espacio.',
        'Buscar un ataque sobre el rey negro una vez consolidado el centro.',
      ],
      planesNegras: [
        'Acumular todas las piezas sobre d4 (...c5, ...Cc6, ...Db6, ...Ch6-f5).',
        'Cambiar el alfil malo de c8 mediante ...Ad7-b5 si las Blancas lo permiten.',
        'Si d4 queda bien protegido, golpear la punta de la cadena con la ruptura secundaria ...f6!',
      ],
      transicionMedioJuego:
        'Igualdad completa (-0.01 Stockfish 19) con intensa presión táctica sobre d4 y excelente contrajuego negro.',
    },
    verifiedMoves: V['fr-advance'].plies,
  },
  {
    id: 'fr-tarrasch-c5',
    repertoireId: 'french',
    name: 'Variante Tarrasch — Abierta (3.Cd2 c5)',
    shortName: 'Tarrasch · 3...c5 abierta',
    eco: 'C07',
    character: 'Dinámica con peón aislado (IQP)',
    difficulty: 'Intermedio',
    difficultyOrder: 5,
    previewPly: 14,
    color: 'b',
    tagline: 'Rompe el centro de inmediato con 3...c5 aceptando un IQP muy activo para tus piezas',
    plans: {
      resumenPosicion:
        'Contra la popular 3.Cd2 (Tarrasch), 3...c5! es la respuesta más enérgica: las Negras abren el juego desde la jugada 3, aceptan un peón de dama aislado en d5 tras los cambios y consiguen desarrollo rapidísimo y juego de piezas muy libre.',
      estructuraPeones:
        'Peón de dama aislado negro (IQP) en d5 o posición simétrica abierta con columnas c y e activas.',
      planesBlancas: [
        'Bloquear la casilla d4 delante del peón aislado negro y simplificar hacia un final favorable.',
        'Ganar tiempos sobre la dama negra centralizada con Cgf3, Ac4 y Cb3.',
        'Controlar la casilla d4 con piezas menores.',
      ],
      planesNegras: [
        'Aprovechar la libertad absoluta de todas las piezas (incluido el alfil de c8) sin restricciones.',
        'Desarrollar con rapidez ...Cf6, ...Cc6, ...Ae7 y ...O-O buscando iniciativa en el centro.',
        'Evitar simplificaciones pasivas y mantener tensión dinámica.',
      ],
      transicionMedioJuego:
        'Posición abierta y cómoda (+0.15 Stockfish 19) donde el alfil de c8 negro no sufre ningún problema.',
    },
    verifiedMoves: V['fr-tarrasch-c5'].plies,
  },
  {
    id: 'fr-tarrasch-nf6',
    repertoireId: 'french',
    name: 'Variante Tarrasch — Cerrada (3.Cd2 Cf6)',
    shortName: 'Tarrasch · 3...Cf6 cerrada',
    eco: 'C05',
    character: 'Estratégica con doble ruptura ...c5 y ...f6',
    difficulty: 'Intermedio',
    difficultyOrder: 6,
    previewPly: 16,
    color: 'b',
    tagline: 'Provoca 4.e5 y golpea ambos extremos de la cadena blanca con ...c5 y ...f6!',
    plans: {
      resumenPosicion:
        'La línea clásica cerrada de la Tarrasch: 3...Cf6 fuerza a las Blancas a definir el centro con 4.e5 Cfd7, tras lo cual las Negras atacan la base con ...c5 y luego destruyen el centro blanco con la ruptura temática ...f6!',
      estructuraPeones:
        'Cadena blanca c3-d4-e5 bajo doble asedio por ...c5 (base) y ...f6 (punta).',
      planesBlancas: [
        'Mantener el centro sólido con c3, Ad3, Ce2 y Cf3 defendiendo d4 y e5.',
        'Reemplazar cualquier peón en e5 con piezas activas y atacar el flanco de rey.',
        'Aprovechar la ligera debilidad de e6 tras ...f6.',
      ],
      planesNegras: [
        'Ejecutar las dos rupturas obligatorias de la Francesa: ...c5 y ...f6.',
        'Presionar d4 con ...Cc6 y ...Db6 mientras activan la torre en la columna f tras ...fxe5.',
        'Buscar contrajuego dinámico en el centro y flanco de dama.',
      ],
      transicionMedioJuego:
        'Rica batalla estructural típica de la Francesa con contrajuego muy activo para las Negras.',
    },
    verifiedMoves: V['fr-tarrasch-nf6'].plies,
  },
  {
    id: 'fr-burn',
    repertoireId: 'french',
    name: 'Variante Burn (4.Ag5 dxe4)',
    shortName: 'Variante Burn (4...dxe4)',
    eco: 'C11',
    character: 'Práctica y sólida',
    difficulty: 'Intermedio',
    difficultyOrder: 7,
    previewPly: 14,
    color: 'b',
    tagline: 'Simplifica con 4...dxe4 y ...Ae7 eliminando la presión táctica de 4.Ag5',
    plans: {
      resumenPosicion:
        'La Variante Burn es el arma pragmática preferida por muchos GMs contra 4.Ag5: en lugar de permitir complicaciones caóticas, simplificas en e4 y cambias el alfil clavador en f6, obteniendo una estructura limpia lista para ...c5.',
      estructuraPeones:
        'Posición sana y compacta donde las Negras preparan ...c5 o ...e5 para liberar totalmente su alfil de c8.',
      planesBlancas: [
        'Aprovechar la ligera ventaja de espacio con Ad3, O-O-O y ataque en el flanco de rey.',
        'Presionar sobre el punto c5 y evitar que las Negras igualen sin lucha.',
        'Coordinar Dd2, Cf3 y las torres en las columnas centrales.',
      ],
      planesNegras: [
        'Completar el desarrollo con ...O-O, ...Cd7 y romper de inmediato con ...c5 o ...b6/...Ab7.',
        'Neutralizar la actividad blanca aprovechando su fuerte alfil de f6 en la gran diagonal.',
        'Alcanzar un medio juego cómodo sin debilidades.',
      ],
      transicionMedioJuego:
        'Posición segura y bien estructurada donde la ruptura ...c5 da pleno contrajuego.',
    },
    verifiedMoves: V['fr-burn'].plies,
  },
  {
    id: 'fr-classical-steinitz',
    repertoireId: 'french',
    name: 'Variante Clásica — Steinitz (4.e5)',
    shortName: 'Clásica · Steinitz (4.e5)',
    eco: 'C11',
    character: 'Posicional intensa',
    difficulty: 'Avanzado',
    difficultyOrder: 8,
    previewPly: 14,
    color: 'b',
    tagline: 'Enfrenta el rodillo blanco 4.e5 + 5.f4 golpeando el centro con ...c5 y ...f6',
    plans: {
      resumenPosicion:
        'La Variante Steinitz (3.Cc3 Cf6 4.e5 Cfd7 5.f4) es la forma más ambiciosa de cerrar el centro con Blancas: buscan aplastar el flanco de rey con f4-f5. Las Negras responden golpeando inmediatamente d4 con ...c5, ...Cc6 y contragolpe en el flanco de dama.',
      estructuraPeones:
        'Centro cerrado con gran ventaja de espacio blanca (d4-e5-f4) frente a la sólida presión negra sobre d4 con ...c5.',
      planesBlancas: [
        'Sostener d4 con Cf3, Ae3 y Dd2 para lanzar el ataque decisivo f5 o g4.',
        'Mantener al alfil negro de c8 encerrado todo el tiempo posible.',
        'Enrocar largo si la posición lo permite para presionar el flanco de rey.',
      ],
      planesNegras: [
        'Atacar d4 con ...c5, ...Cc6 y ...Db6 antes de que las Blancas consoliden f5.',
        'Frenar la avalancha blanca en el ala de rey con ...f6 o ...f5 bien calculados.',
        'Buscar contrajuego veloz en el flanco de dama con ...a6 y ...b5.',
      ],
      transicionMedioJuego:
        'Batalla estratégica profunda donde la precisión en el contrajuego del flanco de dama mantiene vivas todas las opciones negras.',
    },
    verifiedMoves: V['fr-classical-steinitz'].plies,
  },
  {
    id: 'fr-maccutcheon',
    repertoireId: 'french',
    name: 'Variante MacCutcheon (4...Ab4)',
    shortName: 'Variante MacCutcheon',
    eco: 'C12',
    character: 'Táctica y contragolpeadora',
    difficulty: 'Avanzado',
    difficultyOrder: 9,
    previewPly: 16,
    color: 'b',
    tagline: 'Contraataca 4.Ag5 con la clavada inmediata 4...Ab4! y el salto ...Ce4',
    plans: {
      resumenPosicion:
        'La Variante MacCutcheon (4.Ag5 Ab4!) rehúye la defensa pasiva: contraataca de inmediato al caballo de c3, fuerza 5.e5 h6 6.Ad2 Axc3 7.bxc3 Ce4 y se lanza a un medio juego tremendamente agudo y desequilibrado.',
      estructuraPeones:
        'Peones blancos doblados en c2/c3 y ataque blanco sobre g7 frente al potente caballo negro en e4 y sólido contrajuego con ...c5.',
      planesBlancas: [
        'Atacar el flanco de rey debilitado con Dg4, h4-h5 y Ad3.',
        'Aprovechar su pareja de alfiles abriendo la posición.',
        'Castigar el retraso del enroque negro si las Negras se descuidan.',
      ],
      planesNegras: [
        'Frenar el ataque blanco en el ala de rey con ...g6, ...Rf8 o ...Cxd2.',
        'Aprovechar los peones doblados blancos en c2/c3 atacando el ala de dama con ...c5 y ...Da5.',
        'Consolidar el flanco de rey para disfrutar de superioridad estructural en el final.',
      ],
      transicionMedioJuego:
        'Posición aguda, original y completamente equilibrada (+0.24 Stockfish 19).',
    },
    verifiedMoves: V['fr-maccutcheon'].plies,
  },
  {
    id: 'fr-winawer-main',
    repertoireId: 'french',
    name: 'Variante Winawer — Línea Principal (7.Dg4)',
    shortName: 'Winawer · Principal (7.Dg4)',
    eco: 'C18',
    character: 'Aguda de élite histórica',
    difficulty: 'Élite',
    difficultyOrder: 10,
    previewPly: 18,
    color: 'b',
    tagline: 'Acepta el caos de 7.Dg4 con ...O-O y ...Cg6 atacando la estructura blanca en c4/c3',
    plans: {
      resumenPosicion:
        'La Variante Winawer (3.Cc3 Ab4 4.e5 c5 5.a3 Axc3+ 6.bxc3 Ce7 7.Dg4) es el choque más célebre y feroz de la Defensa Francesa. Las Negras doblan los peones blancos del ala de dama a cambio de ceder su alfil de casillas negras y defienden su flanco de rey con ...O-O y ...Cg6 mientras atacan el centro blanco.',
      estructuraPeones:
        'Peones doblados blancos en c2/c3 y pareja de alfiles contra la estructura sana negra y fuerte presión sobre d4 y c4.',
      planesBlancas: [
        'Atacar el flanco de rey debilitado (sin alfil de casillas negras) con Dh5, Cf3 y h4-h5.',
        'Mantener activa la pareja de alfiles (especialmente Ad3 y el alfil de c1 por a3 o g5).',
        'Abrir el ala de rey antes de que las Negras consoliden su defensa.',
      ],
      planesNegras: [
        'Proteger g7/h7 con la maniobra clásica ...Ce7-g6 y frenar el ataque con ...f5 o ...f6.',
        'Explotar los peones doblados blancos en el ala de dama con ...Da5, ...c4 y ...Aa4.',
        'Si sobreviven al ataque en el ala de rey, el final suele ser claramente favorable a las Negras.',
      ],
      transicionMedioJuego:
        'Una de las posiciones más ricas y teóricas de todo el ajedrez (+0.40 Stockfish 19).',
    },
    verifiedMoves: V['fr-winawer-main'].plies,
  },
];

export const FRENCH_REPERTOIRE: OpeningRepertoire = {
  id: 'french',
  name: 'Defensa Francesa',
  ecoRange: 'C00–C19',
  color: 'b',
  sectionLabel: 'DEFENSA FRANCESA · 10 VARIANTES',
  tagline: 'Estructura rocosa y contragolpe feroz ...c5 / ...f6 contra el centro de 1.e4',
  overview:
    'La Defensa Francesa (1.e4 e6 2.d4 d5) es un pilar histórico del ajedrez de combate. Combina máxima solidez estructural con contraataques directos sobre la base del centro blanco mediante ...c5 y ...f6.',
  lines: FRENCH_BLUEPRINTS.map(hydrateOpeningLine),
};
