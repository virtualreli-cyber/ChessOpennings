import verifiedData from './verified53.json';
import { hydrateOpeningLine, type CompactLineBlueprint } from '../../engine/moveNarrator';
import type { OpeningRepertoire } from '../../types/chess';

const V = verifiedData as Record<string, { opening: string; plies: Array<{ san: string; evalCp: number }> }>;

const SICILIAN_BLUEPRINTS: CompactLineBlueprint[] = [
  {
    id: 'si-alapin',
    repertoireId: 'sicilian',
    name: 'Contra Siciliana Alapin (2.c3)',
    shortName: 'Contra Alapin (2.c3)',
    eco: 'B22',
    character: 'Dinámica y contraatacante',
    difficulty: 'Base',
    difficultyOrder: 1,
    previewPly: 10,
    color: 'b',
    tagline: 'Responde a 2.c3 con el enérgico 2...Cf6! 3.e5 Cd5 golpeando el centro blanco',
    plans: {
      resumenPosicion:
        'La Alapin (2.c3) busca construir un centro clásico e4-d4 sin entrar en la Siciliana Abierta. Con 2...Cf6! 3.e5 Cd5, las Negras provocan al centro blanco, cambian en d4 y dinamitan el peón avanzado de e5 con ...d6.',
      estructuraPeones:
        'Centro abierto tras ...cxd4 y ...d6 dxe5: las Negras consiguen piezas ágiles, fácil desarrollo y cero debilidades.',
      planesBlancas: [
        'Usar el centro d4-e5 para ganar espacio y presionar con Ac4 y O-O.',
        'Mantener piezas activas antes de que las Negras liquiden la tensión central.',
        'Atacar el flanco de rey si las Negras retrasan su enroque.',
      ],
      planesNegras: [
        'Atacar inmediatamente d4 y e5 con ...Cc6, ...d6 y ...Ag4/Af5.',
        'Aprovechar la casilla de bloqueo en d5 y la presión sobre el peón aislado blanco de d4.',
        'Enrocar corto rápidamente y dominar la columna d.',
      ],
      transicionMedioJuego:
        'Igualdad completa (0.01 Stockfish 19) con juego fresco y activo para las Negras.',
    },
    verifiedMoves: V['si-alapin'].plies,
  },
  {
    id: 'si-closed',
    repertoireId: 'sicilian',
    name: 'Contra Siciliana Cerrada (2.Cc3)',
    shortName: 'Contra Cerrada (2.Cc3)',
    eco: 'B23',
    character: 'Posicional con expansión en flanco de dama',
    difficulty: 'Base',
    difficultyOrder: 2,
    previewPly: 12,
    color: 'b',
    tagline: 'Fianchetta el alfil en g7 y lanza una avalancha en el flanco de dama con ...Tb8 y ...b5',
    plans: {
      resumenPosicion:
        'En la Siciliana Cerrada las Blancas renuncian a d4 temprano para buscar un ataque lento en el flanco de rey con f4. Las Negras adoptan el esquema sólido ...Cc6, ...g6, ...Ag7, ...d6, ...e6 y ...Cge7 dominando la casilla clave d4.',
      estructuraPeones:
        'Triángulo de peones negros c5-d6-e6 con fianchetto en g7 apuntando de lleno al flanco de dama blanco.',
      planesBlancas: [
        'Lanzar f4-f5 y atacar el enroque negro en el flanco de rey.',
        'Abrir la columna f o cambiar el fuerte alfil negro de g7 con Ah6.',
        'Evitar quedar pasivas en el flanco de dama.',
      ],
      planesNegras: [
        'Dominar la casilla d4 con el alfil de g7 y los caballos en c6 y e7.',
        'Expandirse en el flanco de dama con ...Tb8, ...b5 y ...b4 para desalojar al caballo de c3.',
        'Frenar f5 con ...f5 si conviene, o contragolpear en el centro con ...d5.',
      ],
      transicionMedioJuego:
        'Las Negras logran un esquema súper cómodo e incluso ligera iniciativa (-0.51 Stockfish 19).',
    },
    verifiedMoves: V['si-closed'].plies,
  },
  {
    id: 'si-rossolimo',
    repertoireId: 'sicilian',
    name: 'Contra Ataque Rossolimo (3.Ab5)',
    shortName: 'Contra Rossolimo (3.Ab5)',
    eco: 'B30',
    character: 'Estratégica moderna',
    difficulty: 'Base',
    difficultyOrder: 3,
    previewPly: 14,
    color: 'b',
    tagline: 'Combina 3...g6 y ...Ag7 con la ruptura ...e5 asegurando igualdad dinámica',
    plans: {
      resumenPosicion:
        'El Ataque Rossolimo (3.Ab5) es una de las armas favoritas de la élite contra 2...Cc6. La respuesta moderna con 3...g6, ...Ag7, ...Cf6 y ...e5 evita debilidades, protege el rey rápidamente y lucha con energía por el control de d4.',
      estructuraPeones:
        'Estructura tipo Botvinnik/Siciliana cerrada donde el alfil de g7 y los peones c5-e5 controlan férreamente la casilla central d4.',
      planesBlancas: [
        'Preparar c3 y d4 para abrir el centro y castigar la casilla d5.',
        'Conservar o cambiar el alfil de b5 en el momento oportuno.',
        'Maniobrar piezas hacia el flanco de rey.',
      ],
      planesNegras: [
        'Frenar el plan blanco c3-d4 controlando d4 y preparando ...d6 y ...Ae6.',
        'Activar las piezas en ambos flancos con ...a6, ...Tb8 y ...b5 o ...f5.',
        'Conservar la pareja de alfiles si las Blancas capturan en c6.',
      ],
      transicionMedioJuego:
        'Equilibrio impecable (0.04 Stockfish 19) con una posición flexible y libre de problemas.',
    },
    verifiedMoves: V['si-rossolimo'].plies,
  },
  {
    id: 'si-kan',
    repertoireId: 'sicilian',
    name: 'Variante Kan / Paulsen (4...a6)',
    shortName: 'Variante Kan (4...a6)',
    eco: 'B42',
    character: 'Flexible y tipo erizo',
    difficulty: 'Intermedio',
    difficultyOrder: 4,
    previewPly: 12,
    color: 'b',
    tagline: 'Controla b5 con ...a6, activa el alfil a c5-a7 y prepara contragolpe ...d5 o ...b5',
    plans: {
      resumenPosicion:
        'La Variante Kan (2...e6 y 4...a6) es el camaleón de la Defensa Siciliana: mantiene máxima flexibilidad estructural, evita saltos molestos a b5 y permite activar al alfil de f8 en la diagonal a7-g1.',
      estructuraPeones:
        'Estructura limpia y resistente con ...a6-e6-d6 y columna c semiabierta para las piezas mayores negras.',
      planesBlancas: [
        'Aprovechar su ventaja espacial central (e4 y c4) buscando un ataque rápido antes de que las Negras se liberen.',
        'Presionar la diagonal b1-h7 o restringir la ruptura ...d5.',
        'Completar el desarrollo armónico con Ae3, De2 y f4.',
      ],
      planesNegras: [
        'Desarrollar activamente ...Ac5-a7, ...Cc6, ...Cf6 y ...Dc7 con total armonía.',
        'Preparar las rupturas liberadoras ...b5 o ...d5 en el momento preciso.',
        'Explotar la columna c semiabierta y las casillas oscuras.',
      ],
      transicionMedioJuego:
        'Igualdad perfecta (-0.01 Stockfish 19) con juego rico y maniobrero para las Negras.',
    },
    verifiedMoves: V['si-kan'].plies,
  },
  {
    id: 'si-taimanov',
    repertoireId: 'sicilian',
    name: 'Variante Taimanov (4...Cc6 y 5...Dc7)',
    shortName: 'Variante Taimanov',
    eco: 'B48',
    character: 'Sólida y contragolpeadora',
    difficulty: 'Intermedio',
    difficultyOrder: 5,
    previewPly: 14,
    color: 'b',
    tagline: 'Coordina ...Cc6, ...Dc7, ...a6 y ...Ab4 contra el enroque largo blanco',
    plans: {
      resumenPosicion:
        'La Taimanov es una de las Sicilianas más fiables y respetadas: la dama en c7 controla e5 y c5, protege el caballo de c6 y prepara una rápida ofensiva en el flanco de dama con ...Ab4, ...b5 y ...Tc8.',
      estructuraPeones:
        'Esquema sólido a6-e6 con presión constante en la columna c y diagonal a8-h1.',
      planesBlancas: [
        'Enrocar largo (O-O-O) y lanzar g4-h4 o f4 sobre el flanco de rey.',
        'Aprovechar la ventaja de espacio central y la diagonal a1-h8.',
        'Evitar que las Negras cambien piezas clave en el centro.',
      ],
      planesNegras: [
        'Clavar en c3 con ...Ab4 y presionar e4 y el enroque largo blanco.',
        'Lanzar ...b5 y ...Tb8/...Tc8 abriendo líneas sobre el rey de c1.',
        'Ejecutar la ruptura liberadora ...d5 en cuanto las Blancas descuiden el centro.',
      ],
      transicionMedioJuego:
        'Batalla dinámica de enroques opuestos donde el contrajuego negro en la columna c es rapidísimo.',
    },
    verifiedMoves: V['si-taimanov'].plies,
  },
  {
    id: 'si-najdorf-be2',
    repertoireId: 'sicilian',
    name: 'Variante Najdorf — Posicional (6.Ae2)',
    shortName: 'Najdorf · 6.Ae2',
    eco: 'B92',
    character: 'Clásica lucha por d5',
    difficulty: 'Intermedio',
    difficultyOrder: 6,
    previewPly: 14,
    color: 'b',
    tagline: 'Enfrenta 6.Ae2 con el clásico 6...e5!, luchando activamente por la casilla d5',
    plans: {
      resumenPosicion:
        'Contra la clásica 6.Ae2 en la Siciliana Najdorf, las Negras responden con la jugada estrella 6...e5!: aceptan un pequeño hueco en d5 a cambio de expulsar al caballo blanco a b3, ganar espacio central y obtener un desarrollo comodísimo.',
      estructuraPeones:
        'Estructura Boleslavsky (peón retrasado en d6 y casilla d5) compensada por actividad de piezas, control de e5 y la ruptura eventual ...d5!',
      planesBlancas: [
        'Dominar la casilla d5 con piezas menores y presionar el peón retrasado de d6.',
        'Expandirse en el flanco de rey con f4 o g4 tras enrocar.',
        'Impedir que las Negras realicen cómodamente la ruptura liberadora ...d5.',
      ],
      planesNegras: [
        'Desarrollar ...Ae7, ...O-O, ...Ae6 y ...Cbd7 controlando firmemente d5.',
        'Generar contrajuego en el ala de dama con ...b5 y ...Tc8.',
        'Ejecutar la ruptura liberadora ...d5! cuando el tablero esté listo, igualando o tomando ventaja.',
      ],
      transicionMedioJuego:
        'Medio juego clásico de alta escuela con pleno equilibrio dinámico (+0.21 Stockfish 19).',
    },
    verifiedMoves: V['si-najdorf-be2'].plies,
  },
  {
    id: 'si-classical-rauzer',
    repertoireId: 'sicilian',
    name: 'Siciliana Clásica — Ataque Richter-Rauzer (6.Ag5)',
    shortName: 'Clásica · Richter-Rauzer',
    eco: 'B66',
    character: 'Táctica y desequilibrada',
    difficulty: 'Avanzado',
    difficultyOrder: 7,
    previewPly: 16,
    color: 'b',
    tagline: 'Combate 6.Ag5 y O-O-O con ...e6, ...a6, ...Ad7 y contrajuego en la columna c',
    plans: {
      resumenPosicion:
        'El Richter-Rauzer (6.Ag5) es la prueba más severa contra la Siciliana Clásica: las Blancas enrocan largo buscando atacar en el centro y flanco de rey. Las Negras responden con ...e6, ...a6 y ...Ad7 preparando rápido contraataque con ...b5 y ...Tc8.',
      estructuraPeones:
        'Estructura asimétrica con peón negro en e6/d6 (sólido escudo) y ataque lateral en el flanco de dama.',
      planesBlancas: [
        'Lanzar f4 y atacar el centro con e5 o el flanco de rey con g4.',
        'Provocar debilidades doblando peones en f6 si conviene.',
        'Mantener al rey seguro en b1 mientras presionan la columna d.',
      ],
      planesNegras: [
        'Presionar la columna c con ...Tc8 y avanzar ...b5-b4 sobre el caballo de c3.',
        'Usar el caballo en e5 o c4 tras los cambios centrales.',
        'Elegir el momento exacto del enroque (corto o mantener el rey seguro según el ataque rival).',
      ],
      transicionMedioJuego:
        'Combate apasionante de enroques opuestos con amplios recursos tácticos para ambos bandos.',
    },
    verifiedMoves: V['si-classical-rauzer'].plies,
  },
  {
    id: 'si-najdorf-english',
    repertoireId: 'sicilian',
    name: 'Variante Najdorf — Ataque Inglés (6.Ae3)',
    shortName: 'Najdorf · Ataque Inglés',
    eco: 'B90',
    character: 'Súper-teoría de élite moderna',
    difficulty: 'Avanzado',
    difficultyOrder: 8,
    previewPly: 16,
    color: 'b',
    tagline: 'Enfrenta la prueba más popular contra la Najdorf (Ae3-f3-Dd2) con 6...e5 y ...Ae6',
    plans: {
      resumenPosicion:
        'El Ataque Inglés (6.Ae3 e5 7.Cb3 Ae6 8.f3) es el duelo rey del ajedrez moderno: las Blancas preparan Dd2, O-O-O y g4-h4, mientras las Negras responden con ...Ae7, ...O-O, ...Cbd7, ...b5 y la ruptura central ...d5.',
      estructuraPeones:
        'Estructura Boleslavsky con peones en d6 y e5; las Negras buscan ...b5-b4 y ...d5 antes de que la tormenta blanca g4-g5 llegue a su rey.',
      planesBlancas: [
        'Enrocar largo (O-O-O) y lanzar la avalancha de peones g4-h4-g5 contra el enroque negro.',
        'Controlar la casilla d5 con Cc3 y evitar la ruptura ...d5.',
        'Sacrificar en d5 o f5 si las piezas negras quedan descoordinadas.',
      ],
      planesNegras: [
        'Lanzar contrajuego fulminante en el flanco de dama (...b5, ...Cb6-c4, ...Tc8).',
        'Golpear el centro con ...d5! ante cualquier ataque lento de flanco.',
        'Cambiar el peligroso alfil blanco de casillas oscuras o controlar c4.',
      ],
      transicionMedioJuego:
        'Equilibrio de élite absoluta (+0.07 Stockfish 19) en la batalla más vibrante de todo el ajedrez.',
    },
    verifiedMoves: V['si-najdorf-english'].plies,
  },
  {
    id: 'si-sveshnikov',
    repertoireId: 'sicilian',
    name: 'Variante Sveshnikov (5...e5)',
    shortName: 'Variante Sveshnikov',
    eco: 'B33',
    character: 'Hiperdinámica (arma de Carlsen)',
    difficulty: 'Avanzado',
    difficultyOrder: 9,
    previewPly: 16,
    color: 'b',
    tagline: 'Arma del Campeonato Mundial: cede d5 para obtener pareja de alfiles y ruptura ...f5!',
    plans: {
      resumenPosicion:
        'La Siciliana Sveshnikov (5...e5! 6.Cdb5 d6 7.Ag5 a6 8.Ca3 b5) revolucionó el ajedrez moderno y fue el arma estrella de Magnus Carlsen. Las Negras aceptan un agujero en d5 a cambio de actividad arrolladora, la pareja de alfiles y la demoledora ruptura ...f5.',
      estructuraPeones:
        'Agujero en d5 y peón retrasado en d6 compensados por enorme espacio en el ala de dama (a6-b5) y la ruptura dinámica ...f5.',
      planesBlancas: [
        'Mantener un bloqueo férreo en la casilla d5 con caballo o alfil y presionar c7/d6.',
        'Reciclar el caballo desplazado de a3 hacia c2-e3 o c4.',
        'Atacar la cadena negra en el flanco de dama con c3/a4.',
      ],
      planesNegras: [
        'Cambiar el caballo blanco de d5 o neutralizarlo con ...Ae7, ...Ag5 y ...Ce7.',
        'Ejecutar la ruptura temática ...f5! abriendo la columna f y activando ambos alfiles.',
        'Aprovechar que el caballo blanco de a3 suele quedar fuera de juego.',
      ],
      transicionMedioJuego:
        'Lucha estratégica y táctica inolvidable en pleno equilibrio dinámico (+0.23 Stockfish 19).',
    },
    verifiedMoves: V['si-sveshnikov'].plies,
  },
  {
    id: 'si-dragon-yugoslav',
    repertoireId: 'sicilian',
    name: 'Variante del Dragón — Ataque Yugoslavo (9.Ac4)',
    shortName: 'Dragón · Ataque Yugoslavo',
    eco: 'B76',
    character: 'Táctica extrema de enroques opuestos',
    difficulty: 'Élite',
    difficultyOrder: 10,
    previewPly: 20,
    color: 'b',
    tagline: 'Desata el alfil Dragón en g7 y el sacrificio temático ...Txc3 contra el enroque largo',
    plans: {
      resumenPosicion:
        'El Ataque Yugoslavo contra el Dragón es sinónimo de fuego puro: las Blancas juegan Ae3, f3, Dd2, Ac4 y O-O-O para lanzar h4-h5 y Ah6, mientras las Negras activan el temible alfil de g7, ...Tc8, ...Ce5-c4 y el famoso sacrificio de calidad ...Txc3!',
      estructuraPeones:
        'Enroques opuestos totales: carrera de velocidad entre h4-h5 blanco y la batería negra Ag7 + Tc8 + Cc4 sobre c3/a2.',
      planesBlancas: [
        'Cambiar el vital alfil del Dragón en g7 con Ah6 y abrir la columna h con h4-h5.',
        'Dar mate por la columna h aprovechando la batería Dd2 + Th1.',
        'Mantener a salvo el rey en b1 evitando sacrificios letales en c3.',
      ],
      planesNegras: [
        'Colocar la torre en c8 y saltar con ...Ce5-c4 para presionar c3 y b2.',
        'Sacrificar calidad en c3 (...Txc3) cuando destruya la cobertura del rey blanco.',
        'Golpear el centro con ...d5 para desviar el ataque de la columna h.',
      ],
      transicionMedioJuego:
        'Carrera táctica a vida o muerte donde cada tiempo decide y el cálculo preciso reina.',
    },
    verifiedMoves: V['si-dragon-yugoslav'].plies,
  },
];

export const SICILIAN_REPERTOIRE: OpeningRepertoire = {
  id: 'sicilian',
  name: 'Defensa Siciliana',
  ecoRange: 'B20–B99',
  color: 'b',
  sectionLabel: 'DEFENSA SICILIANA · 10 VARIANTES',
  tagline: 'La defensa más combativa contra 1.e4: desde Alapin hasta Najdorf, Sveshnikov y Dragón',
  overview:
    'La Defensa Siciliana (1.e4 c5) rompe la simetría desde la primera jugada para luchar por la victoria con Negras. Crea posiciones asimétricas llenas de contrajuego en la columna c y es el sistema más jugado en el ajedrez de élite.',
  lines: SICILIAN_BLUEPRINTS.map(hydrateOpeningLine),
};
