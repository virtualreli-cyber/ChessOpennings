import { hydrateOpeningLine, type CompactLineBlueprint } from '../../engine/moveNarrator';
import type { OpeningRepertoire } from '../../types/chess';

// ============================================================================
// BLANCAS · 1. APERTURA BIRD (A02–A03)
// ============================================================================

const BIRD_BLUEPRINTS: CompactLineBlueprint[] = [
  {
    id: 'bird-from-main',
    repertoireId: 'bird',
    name: 'Gambito From Principal',
    shortName: 'Gambito From Principal',
    eco: 'A02',
    character: 'Defensa precisa del rey y conversión del peón extra',
    difficulty: 'Base',
    difficultyOrder: 1,
    previewPly: 8,
    color: 'w',
    tagline: 'Acepta el gambito, tapona la diagonal e1-h4 con Cf3-g3-Ch4 y consolida el peón de ventaja',
    plans: {
      resumenPosicion:
        'Las Negras han sacrificado un peón con 1...e5 y 2...d6 para abrir la diagonal e1-h4 antes de que el rey blanco encuentre refugio. Con la secuencia exacta Cf3, g3, Ch4, d4 y Dd3, las Blancas neutralizan las amenazas directas de mate, devuelven calma al flanco de rey y empiezan a imponer su peón extra y su centro.',
      estructuraPeones:
        'Las Blancas conservan un peón de ventaja con centro sano en d4 y c3, aunque su enroque corto queda comprometido por g3 y la columna h semiabierta para las Negras.',
      planesBlancas: [
        'Sostener d4 con c3 y preparar De3, Ad2 y Cc3 para completar el desarrollo sin abrir líneas innecesarias.',
        'Buscar el cambio de damas, ya que sin ellas la compensación táctica negra desaparece y el peón de más decide.',
        'Evitar el enroque corto mientras exista presión por la columna h y valorar el enroque largo o mantener el rey seguro en el centro.',
      ],
      planesNegras: [
        'Completar el desarrollo con ...Af5, ...De7 y ...O-O-O manteniendo las damas sobre el tablero.',
        'Presionar h2 por la columna h y buscar rupturas dinámicas como ...f5 o ...e4 para abrir el centro.',
        'Impedir que las Blancas consoliden con e4 y simplifiquen hacia un final técnico desfavorable.',
      ],
      transicionMedioJuego:
        'Con la diagonal h4-e1 bajo control y la dama en d3 sosteniendo g3, las Blancas pasan de la supervivencia táctica a la consolidación metódica del peón extra.',
    },
    verifiedMoves: [
      { san: 'f4', evalCp: -10 },
      { san: 'e5', evalCp: 45 },
      { san: 'fxe5', evalCp: 50 },
      { san: 'd6', evalCp: 55 },
      { san: 'exd6', evalCp: 52 },
      { san: 'Bxd6', evalCp: 55 },
      { san: 'Nf3', evalCp: 58 },
      { san: 'g5', evalCp: 62 },
      { san: 'g3', evalCp: 60 },
      { san: 'g4', evalCp: 65 },
      { san: 'Nh4', evalCp: 68 },
      { san: 'Ne7', evalCp: 70 },
      { san: 'd4', evalCp: 74 },
      { san: 'Ng6', evalCp: 72 },
      { san: 'Nxg6', evalCp: 75 },
      { san: 'hxg6', evalCp: 74 },
      { san: 'Qd3', evalCp: 78 },
      { san: 'Nc6', evalCp: 72 },
    ],
    overrides: {
      0: {
        narracion:
          '1.f4 inaugura la Apertura Bird: una Defensa Holandesa con colores cambiados y un tiempo extra. Controla e5 desde el primer movimiento, aunque debilita la diagonal e1-h4.',
        sentido: 'Dominar la casilla clave e5 y orientar la lucha hacia estructuras asimétricas en el flanco de rey.',
        amenaza: 'Preparar Cf3 y el control duradero del puesto avanzado de e5.',
        intencion: 'Conducir la partida hacia planes conocidos de ataque o fianchetto en el flanco de rey.',
      },
      6: {
        narracion:
          '4.Cf3 es la jugada vital contra el Gambito From: controla h4 de inmediato y frena cualquier entrada de dama por la diagonal debilitada.',
        sentido: 'Desarrollar el caballo de rey bloqueando el punto crítico h4.',
        amenaza: 'Consolidar el peón de ventaja con d4 y desarrollo armónico.',
        intencion: 'Cerrar el paso a la dama negra antes de ocupar el centro.',
      },
      10: {
        narracion:
          '6.Ch4 es el recurso defensivo firma de la Bird: aunque el caballo va al borde, vuelve a tapar la diagonal e1-h4 y desactiva el mate.',
        sentido: 'Mantener sellada la diagonal crítica tras la expulsión ...g4.',
        amenaza: 'Tomar el centro con d4 conservando el peón extra.',
        intencion: 'Obligar a las Negras a gastar tiempos en desalojar el caballo con ...Ce7-g6.',
      },
    },
  },
  {
    id: 'bird-from-lasker',
    repertoireId: 'bird',
    name: 'Variante Lasker contra el From',
    shortName: 'Variante Lasker',
    eco: 'A02',
    character: 'Centro clásico amplio y desarrollo sin sobresaltos',
    difficulty: 'Base',
    difficultyOrder: 2,
    previewPly: 6,
    color: 'w',
    tagline: 'Devuelve el peón con 3.Cf3 y 4.e4 para levantar un gran centro d4-e4 sin riesgos de mate',
    plans: {
      resumenPosicion:
        'En lugar de aceptar la segunda captura y entrar en las complicaciones tácticas de 3.exd6, las Blancas devuelven el peón con 3.Cf3 y ocupan el centro con 4.e4, c3 y d4. El resultado es una estructura abierta y clásica donde el desarrollo fluye con naturalidad y el rey blanco queda a salvo.',
      estructuraPeones:
        'Las Blancas disfrutan de un sólido centro móvil con peones en d4 y e4 frente a un centro negro despejado, lo que otorga espacio y casillas activas para los caballos.',
      planesBlancas: [
        'Completar el enroque corto tras Ae2 y sostener la ventaja de espacio con d4-e4.',
        'Valorar el avance e5 en el momento oportuno para desalojar el caballo de f6 y ganar terreno.',
        'Activar el alfil de c1 por e3 o g5 y conectar las torres hacia las columnas centrales.',
      ],
      planesNegras: [
        'Sostener la presión sobre d4 y f2 con el alfil en b6 y el caballo de c6.',
        'Preparar contragolpes centrales con ...Te8 y ...f6 o ...c5 para minar la cadena blanca.',
        'Aprovechar la casilla d5 si las Blancas avanzan e5 demasiado pronto.',
      ],
      transicionMedioJuego:
        'Las Blancas consiguen una posición abierta de libro con desarrollo rápido, seguridad real y total ausencia de celadas mortales en la diagonal e1-h4.',
    },
    verifiedMoves: [
      { san: 'f4', evalCp: -10 },
      { san: 'e5', evalCp: 45 },
      { san: 'fxe5', evalCp: 50 },
      { san: 'd6', evalCp: 55 },
      { san: 'Nf3', evalCp: 22 },
      { san: 'dxe5', evalCp: 25 },
      { san: 'e4', evalCp: 28 },
      { san: 'Bc5', evalCp: 26 },
      { san: 'c3', evalCp: 24 },
      { san: 'Nf6', evalCp: 28 },
      { san: 'd4', evalCp: 32 },
      { san: 'exd4', evalCp: 30 },
      { san: 'cxd4', evalCp: 34 },
      { san: 'Bb6', evalCp: 30 },
      { san: 'Nc3', evalCp: 34 },
      { san: 'O-O', evalCp: 32 },
      { san: 'Be2', evalCp: 30 },
      { san: 'Nc6', evalCp: 28 },
    ],
    overrides: {
      4: {
        narracion:
          '3.Cf3 (Variante Lasker) rehúsa la segunda captura en d6: bloquea h4 de inmediato y prepara construir un centro clásico con e4 y d4.',
        sentido: 'Cambiar la pelea táctica por una ventaja sana de desarrollo y espacio central.',
        amenaza: 'Responder a 3...dxe5 con 4.e4 tomando la iniciativa en el centro.',
        intencion: 'Esquivar por completo las líneas forzadas del Gambito From.',
      },
      6: {
        narracion:
          '4.e4 planta el peón central con total comodidad, abre la diagonal del alfil de f1 y sienta las bases para el golpe c3-d4.',
        sentido: 'Reclamar espacio central una vez asegurada la casilla h4.',
        amenaza: 'Ganar tiempos sobre el alfil de c5 mediante c3 y d4.',
        intencion: 'Dominar las casillas centrales y enrocar con rapidez.',
      },
      10: {
        narracion:
          '6.d4 golpea el centro y al alfil de c5 a la vez, consolidando la pareja central d4-e4 tras el cambio en d4.',
        sentido: 'Desplegar el centro completo gracias al sostén previo de c3.',
        amenaza: 'Conservar un centro móvil y lanzar e5 si las Negras no reaccionan.',
        intencion: 'Asegurar ventaja de espacio y líneas abiertas para todas las piezas.',
      },
    },
  },
  {
    id: 'bird-classical',
    repertoireId: 'bird',
    name: 'Bird Clásica con Puesto Central',
    shortName: 'Clásica con Puesto Central',
    eco: 'A03',
    character: 'Fianchetto de dama y control duradero de e5',
    difficulty: 'Base',
    difficultyOrder: 3,
    previewPly: 8,
    color: 'w',
    tagline: 'Combina el alfil en b2 con el puesto avanzado en e5 para presionar el flanco de rey negro',
    plans: {
      resumenPosicion:
        'Contra 1...d5 y el fianchetto negro con ...g6, las Blancas adoptan el esquema clásico de la Bird: e3, b3, Ab2 y Ae2. Una vez enrocado el rey, el caballo salta a e5 sostenido por f4 y el alfil de b2, formando una batería muy molesta sobre el enroque rival.',
      estructuraPeones:
        'Estructura flexible y sana sin compromisos en d4: los peones en f4, e3 y b3 dejan libre la diagonal a1-h8 y permiten responder con d3 o c4 según la reacción negra.',
      planesBlancas: [
        'Mantener el puesto avanzado en e5 con el caballo y reforzarlo con Af3, d3 y Cd2.',
        'Elegir el momento adecuado para maniobrar con la dama hacia el flanco de rey o romper en el centro.',
        'Aprovechar la diagonal abierta del alfil de b2 si las Negras cambian en e5 y abren líneas.',
      ],
      planesNegras: [
        'Disputar el control de e5 mediante ...Dc7, ...Tad8 y la eventual preparación de ...d4 o ...e5.',
        'Cambiar el caballo de e5 solo cuando no deje un peón pasado peligroso o una diagonal letal para Ab2.',
        'Expandirse en el flanco de dama con ...b5 o presionar d3 por la columna d.',
      ],
      transicionMedioJuego:
        'El caballo instalado en e5 y la pareja de alfiles apuntando hacia el flanco de dama y el centro brindan a las Blancas un medio juego rico en maniobras y ataques.',
    },
    verifiedMoves: [
      { san: 'f4', evalCp: -10 },
      { san: 'd5', evalCp: -5 },
      { san: 'Nf3', evalCp: 0 },
      { san: 'Nf6', evalCp: 0 },
      { san: 'e3', evalCp: 2 },
      { san: 'g6', evalCp: 4 },
      { san: 'b3', evalCp: 4 },
      { san: 'Bg7', evalCp: 5 },
      { san: 'Bb2', evalCp: 6 },
      { san: 'O-O', evalCp: 6 },
      { san: 'Be2', evalCp: 5 },
      { san: 'c5', evalCp: 4 },
      { san: 'O-O', evalCp: 4 },
      { san: 'Nc6', evalCp: 5 },
      { san: 'Ne5', evalCp: 8 },
      { san: 'Qc7', evalCp: 6 },
      { san: 'Bf3', evalCp: 10 },
      { san: 'Bd7', evalCp: 8 },
    ],
    overrides: {
      6: {
        narracion:
          '4.b3 prepara el fianchetto del alfil de dama a b2, la pieza estrella de la Bird Clásica para vigilar e5 y la gran diagonal a1-h8.',
        sentido: 'Activar el alfil de c1 por el flanco sin obstruir el centro.',
        amenaza: 'Formar junto con f4 y Cf3 una tenaza sobre la casilla e5.',
        intencion: 'Neutralizar el fianchetto enemigo en g7 en la misma gran diagonal.',
      },
      14: {
        narracion:
          '8.Ce5 ocupa por fin el puesto avanzado para el que se jugó 1.f4: ataca c6, restringe al negro y libera la diagonal del alfil de e2.',
        sentido: 'Plantar el caballo en el corazón del tablero apoyado por f4 y Ab2.',
        amenaza: 'Cambiar en c6 dañando la estructura o trasladar la dama hacia el flanco de rey.',
        intencion: 'Dictar el ritmo del medio juego desde e5.',
      },
      16: {
        narracion:
          '9.Af3 refuerza el control de d5 y e4, presiona al caballo de c6 y prepara d3 seguido de Cd2 para completar la armonía blanca.',
        sentido: 'Optimizar el alfil de casillas claras sobre la diagonal larga.',
        amenaza: 'Aumentar la presión sobre d5 y el flanco de dama negro.',
        intencion: 'Consolidar e5 y dejar listas las torres para la lucha central.',
      },
    },
  },
  {
    id: 'bird-stonewall',
    repertoireId: 'bird',
    name: 'Muralla Stonewall',
    shortName: 'Muralla Stonewall',
    eco: 'A03',
    character: 'Ataque directo al enroque desde estructura cerrada',
    difficulty: 'Intermedio',
    difficultyOrder: 4,
    previewPly: 10,
    color: 'w',
    tagline: 'Levanta el muro c3-d4-e3-f4, clava el caballo en e5 y traslada la dama a h4',
    plans: {
      resumenPosicion:
        'Contra la respuesta sólida con ...d5 y ...e6, las Blancas construyen la célebre muralla Stonewall (c3, d4, e3, f4). El peón de f4 y el de d4 cementan la casilla e5 para el caballo, mientras el alfil de d3 apunta a h7 y la dama prepara el salto clásico De1-Dh4 hacia el enroque negro.',
      estructuraPeones:
        'Cadena firme de peones en casillas oscuras (c3-d4-e3-f4) que blinda el centro y concede el puesto de e5, a cambio de ceder la casilla e4 y dejar al alfil de c1 momentáneamente encerrado.',
      planesBlancas: [
        'Completar la maniobra de ataque con De1-Dh4, Tf3-Th3 o g4 una vez bien sostenido e5.',
        'Mantener el caballo en e5 respaldado por Cd2 para recapturar con pieza o abrir la columna f con fxe5.',
        'Evitar la ruptura prematura e4 antes de tener todas las piezas coordinadas detrás del centro.',
      ],
      planesNegras: [
        'Explotar el agujero de e4 instalando un caballo propio y cambiar el peligroso alfil blanco de d3 con ...Aa6.',
        'Contragolpear en el flanco de dama con ...cxd4, ...Ab7 y ...Tac8.',
        'Defender el flanco de rey con ...Ce7-f5 o ...f5 frenando la avalancha blanca.',
      ],
      transicionMedioJuego:
        'El plan blanco es cristalino: sostener el muro central y lanzar una ofensiva coordinada de piezas pesadas y caballos sobre el enroque enemigo.',
    },
    verifiedMoves: [
      { san: 'f4', evalCp: -10 },
      { san: 'd5', evalCp: -5 },
      { san: 'Nf3', evalCp: 0 },
      { san: 'Nf6', evalCp: 0 },
      { san: 'e3', evalCp: 2 },
      { san: 'e6', evalCp: 4 },
      { san: 'd4', evalCp: 0 },
      { san: 'c5', evalCp: -2 },
      { san: 'c3', evalCp: 0 },
      { san: 'Nc6', evalCp: -2 },
      { san: 'Bd3', evalCp: 2 },
      { san: 'Bd6', evalCp: 0 },
      { san: 'O-O', evalCp: 0 },
      { san: 'O-O', evalCp: 2 },
      { san: 'Ne5', evalCp: 5 },
      { san: 'Qc7', evalCp: 2 },
      { san: 'Nd2', evalCp: 5 },
      { san: 'b6', evalCp: 4 },
    ],
    overrides: {
      6: {
        narracion:
          '4.d4 inicia la construcción de la Muralla Stonewall: fija el control absoluto sobre e5 y cierra el centro para preparar el ataque al flanco de rey.',
        sentido: 'Consolidar la casilla e5 con el respaldo combinado de los peones d4 y f4.',
        amenaza: 'Instalar un caballo inamovible en e5 y desplegar Ad3 apuntando a h7.',
        intencion: 'Transformar la partida en un ataque temático de piezas sobre el enroque negro.',
      },
      10: {
        narracion:
          '6.Ad3 coloca el alfil de casillas claras apuntando directamente al enroque corto negro (h7) y vigilando la casilla crítica e4.',
        sentido: 'Situar el mejor alfil blanco en la diagonal de ataque antes de enrocar.',
        amenaza: 'Sumar presión sobre h7 cuando el caballo salte a e5 y la dama pase a h4.',
        intencion: 'Construir la batería de ataque clásica de la Stonewall.',
      },
      14: {
        narracion:
          '8.Ce5 ancla el caballo en su trono central: domina c6, f7 y g4, y abre paso a la maniobra Cd2 y De1-Dh4.',
        sentido: 'Tomar el puesto avanzado clave una vez el rey blanco ya está enrocado.',
        amenaza: 'Trasladar la dama a h4 y la torre vía f3 hacia el flanco de rey.',
        intencion: 'Impedir la liberación cómoda del centro negro y preparar la ofensiva.',
      },
    },
  },
  {
    id: 'bird-leningrad',
    repertoireId: 'bird',
    name: 'Fianchetto Leningrado',
    shortName: 'Fianchetto Leningrado',
    eco: 'A03',
    character: 'Holandesa Leningrado con tiempo extra y ruptura e4',
    difficulty: 'Intermedio',
    difficultyOrder: 5,
    previewPly: 8,
    color: 'w',
    tagline: 'Fianchetta el alfil en g2 y prepara la ruptura central e4 con De1 y piezas flexibles',
    plans: {
      resumenPosicion:
        'Inspirado en la Holandesa Leningrado pero jugado con blancas y un tiempo de más, este sistema une 1.f4 con g3, Ag2, d3 y De1. El objetivo central es preparar la ruptura e4 para desatar la energía del alfil de g2 y ganar iniciativa en el centro y el flanco de rey.',
      estructuraPeones:
        'Fianchetto de rey sólido junto al peón avanzado en f4; tras c3 y el cambio en d4, las Blancas preparan Ca3-c2 y e4 para desafiar el espacio central negro.',
      planesBlancas: [
        'Completar la maniobra Ad2, Ca3 y e4 para activar el alfil de g2 y abrir líneas sobre el centro.',
        'Evitar concesiones en las casillas claras del enroque conservando el alfil de g2.',
        'Presionar sobre el peón de d4 negro con las piezas menores y la columna c abierta.',
      ],
      planesNegras: [
        'Aprovechar la ventaja espacial en el centro con ...Cd5, ...e5 y presión sobre e3.',
        'Activar las piezas pesadas por las columnas c y e buscando frenar la expansión blanca.',
        'Debilitar la diagonal del alfil de g2 manteniendo firme la cuña en d4.',
      ],
      transicionMedioJuego:
        'La batalla se vuelve muy dinámica: las Blancas buscan desbloquear su alfil de g2 con e4 mientras las Negras defienden su puesto central en d4.',
    },
    verifiedMoves: [
      { san: 'f4', evalCp: -10 },
      { san: 'd5', evalCp: -5 },
      { san: 'Nf3', evalCp: 0 },
      { san: 'g6', evalCp: 4 },
      { san: 'g3', evalCp: 2 },
      { san: 'Bg7', evalCp: 4 },
      { san: 'Bg2', evalCp: 4 },
      { san: 'Nf6', evalCp: 5 },
      { san: 'O-O', evalCp: 5 },
      { san: 'O-O', evalCp: 5 },
      { san: 'd3', evalCp: 4 },
      { san: 'c5', evalCp: 2 },
      { san: 'c3', evalCp: 0 },
      { san: 'Nc6', evalCp: -2 },
      { san: 'Qe1', evalCp: 0 },
      { san: 'd4', evalCp: -5 },
      { san: 'cxd4', evalCp: 0 },
      { san: 'cxd4', evalCp: -2 },
    ],
    overrides: {
      4: {
        narracion:
          '3.g3 anuncia el sistema Leningrado: en vez de levantar la muralla d4-e3, las Blancas fianchettan el alfil de rey para jugar con d3 y e4.',
        sentido: 'Preparar el fianchetto en g2 y dar flexibilidad dinámica a la estructura central.',
        amenaza: 'Apoyar la futura ruptura e4 desde la gran diagonal h1-a8.',
        intencion: 'Conseguir un medio juego fluido sin dejar al alfil de c1 encerrado.',
      },
      10: {
        narracion:
          '6.d3 frena ...d4 prematuro, abre la diagonal del alfil de c1 y prepara el dispositivo temático De1-e4.',
        sentido: 'Sostener la casilla e4 con el peón de d antes de lanzar la ruptura.',
        amenaza: 'Reagrupar con De1 y romper el centro en el momento favorable.',
        intencion: 'Mantener sólida la estructura mientras se prepara la expansión central.',
      },
      14: {
        narracion:
          '8.De1 es la jugada característica del Leningrado: libera el camino hacia h4 y respalda directamente la ruptura e4.',
        sentido: 'Conectar la dama con la columna e y el flanco de rey.',
        amenaza: 'Ejecutar 9.e4 tomando espacio central y abriendo líneas.',
        intencion: 'Forzar a las Negras a definirse en el centro antes de perder iniciativa.',
      },
    },
  },
  {
    id: 'bird-vs-c5',
    repertoireId: 'bird',
    name: 'Bird contra Siciliana Invertida',
    shortName: 'Contra la Siciliana Invertida',
    eco: 'A02',
    character: 'Centro sólido d4 y salto oportuno a e5',
    difficulty: 'Avanzado',
    difficultyOrder: 6,
    previewPly: 8,
    color: 'w',
    tagline: 'Transforma 1...c5 en una estructura sólida con d4, c3 y puesto avanzado en e5',
    plans: {
      resumenPosicion:
        'Ante la respuesta ambiciosa 1...c5, las Blancas evitan concesiones innecesarias y construyen una estructura muy firme con Cf3, e3 y d4. Tras el cambio en d4, las Blancas retoman con exd4 —abriendo la columna e y la diagonal del alfil de c1— y aprovechan la casilla e5 con todas sus piezas.',
      estructuraPeones:
        'Estructura semiabierta limpia con peones en c3, d4 y f4: el peón de d4 queda bien sostenido y la columna e semiabierta potencia el salto del caballo a e5.',
      planesBlancas: [
        'Completar el desarrollo con Cd2, Ad2 o Ae3 y doblar torres por la columna e.',
        'Sostener el control sobre e5 y preparar ataques en el flanco de rey aprovechando el espacio ganado por f4.',
        'Vigilar la ruptura ...f6 o ...c5 manteniendo las piezas activas.',
      ],
      planesNegras: [
        'Disputar la columna e con ...Te8 y presionar el puesto de e5 mediante ...Ce4 o ...f6.',
        'Buscar contrajuego en el flanco de dama con ...Tc8, ...b5 y ...Ca5.',
        'Simplificar piezas menores para aliviar la presión sobre el enroque.',
      ],
      transicionMedioJuego:
        'Con la columna e abierta y el alfil negro de casillas claras cambiado por el de e2, las Blancas disfrutan de una posición armoniosa con iniciativa duradera.',
    },
    verifiedMoves: [
      { san: 'f4', evalCp: -10 },
      { san: 'c5', evalCp: -5 },
      { san: 'Nf3', evalCp: 0 },
      { san: 'Nc6', evalCp: 0 },
      { san: 'e3', evalCp: 2 },
      { san: 'Nf6', evalCp: 2 },
      { san: 'd4', evalCp: 0 },
      { san: 'cxd4', evalCp: 2 },
      { san: 'exd4', evalCp: 5 },
      { san: 'd5', evalCp: 4 },
      { san: 'c3', evalCp: 4 },
      { san: 'Bg4', evalCp: 6 },
      { san: 'Be2', evalCp: 6 },
      { san: 'e6', evalCp: 8 },
      { san: 'O-O', evalCp: 8 },
      { san: 'Bd6', evalCp: 8 },
      { san: 'Ne5', evalCp: 12 },
      { san: 'Bxe2', evalCp: 10 },
    ],
    overrides: {
      1: {
        narracion:
          '1...c5 combate 1.f4 desde el flanco de dama controlando d4 y buscando entrar en esquemas de Siciliana o Inglesa invertida.',
        sentido: 'Luchar por el centro sin entregar el control de e5 gratuitamente.',
        amenaza: 'Ganar espacio en el ala de dama y dificultar la construcción Stonewall.',
        intencion: 'Conducir la partida a una estructura más abierta donde el peón de f4 quede expuesto.',
      },
      8: {
        narracion:
          '5.exd4 abre la columna e y libera por fin al alfil de c1, evitando el problema clásico del alfil encerrado en la Stonewall.',
        sentido: 'Recapturar hacia el centro abriendo líneas para las torres y el alfil de dama.',
        amenaza: 'Consolidar d4 con c3 y tomar la casilla e5 con el caballo.',
        intencion: 'Disfrutar de un desarrollo libre y armonioso en ambos flancos.',
      },
      16: {
        narracion:
          '9.Ce5 salta al puesto avanzado central, desafía la clavada de g4 y gana espacio decisivo en el campo negro.',
        sentido: 'Aprovechar el respaldo de f4 y la columna e para centralizar el caballo.',
        amenaza: 'Cambiar el alfil activo de g4 y quedar con piezas muy bien coordinadas.',
        intencion: 'Fijar el dominio central antes de lanzar planes sobre el flanco de rey.',
      },
    },
  },
];

// ============================================================================
// BLANCAS · 2. SISTEMA COLLE (D04–D05)
// ============================================================================

const COLLE_BLUEPRINTS: CompactLineBlueprint[] = [
  {
    id: 'colle-koltanowski',
    repertoireId: 'colle',
    name: 'Colle-Koltanowski Principal',
    shortName: 'Colle-Koltanowski Principal',
    eco: 'D05',
    character: 'Pirámide sólida y ruptura explosiva e4 hacia h7',
    difficulty: 'Base',
    difficultyOrder: 1,
    previewPly: 10,
    color: 'w',
    tagline: 'Completa la pirámide c3-d4-e3, captura dxc5 ganando un tiempo y rompe con e4',
    plans: {
      resumenPosicion:
        'Esta es la línea insignia popularizada por George Koltanowski. Las Blancas construyen pacientemente la pirámide c3-d4-e3 con Ad3, Cf3, Cbd2 y O-O; luego capturan dxc5 para alejar al alfil negro de la defensa de h7 y lanzan la ruptura liberadora 9.e4 con todas sus piezas detrás.',
      estructuraPeones:
        'La pirámide inicial se transforma voluntariamente en un centro abierto tras dxc5 y e4, destapando la diagonal del alfil de c1 y la batería del alfil de d3 hacia el enroque negro.',
      planesBlancas: [
        'Apoyar e4 con De2 y recapturar con el caballo de d2 si las Negras cambian ...dxe4.',
        'Activar el alfil de c1 por g5 o e3 y generar amenazas sobre h7 con Cg5 y Dh5.',
        'Empujar e5 solo cuando desaloje al caballo de f6 sin dejar huecos explotables en el centro.',
      ],
      planesNegras: [
        'Sostener la tensión central con ...Dc7 y preparar la salida del alfil de c8 por d7.',
        'Cambiar piezas menores en e4 para reducir el potencial ofensivo blanco sobre h7.',
        'Evitar debilitar el enroque con ...f5 o ...f6 innecesarios y luchar por la columna d.',
      ],
      transicionMedioJuego:
        'Con 9.e4 ejecutado en el momento exacto, el esquema modesto del Colle despierta de golpe y convierte la energía acumulada en una iniciativa muy peligrosa sobre el rey negro.',
    },
    verifiedMoves: [
      { san: 'd4', evalCp: 22 },
      { san: 'Nf6', evalCp: 22 },
      { san: 'Nf3', evalCp: 18 },
      { san: 'e6', evalCp: 18 },
      { san: 'e3', evalCp: 12 },
      { san: 'd5', evalCp: 12 },
      { san: 'Bd3', evalCp: 10 },
      { san: 'c5', evalCp: 8 },
      { san: 'c3', evalCp: 8 },
      { san: 'Nc6', evalCp: 8 },
      { san: 'Nbd2', evalCp: 10 },
      { san: 'Bd6', evalCp: 10 },
      { san: 'O-O', evalCp: 10 },
      { san: 'O-O', evalCp: 12 },
      { san: 'dxc5', evalCp: 14 },
      { san: 'Bxc5', evalCp: 14 },
      { san: 'e4', evalCp: 18 },
      { san: 'Qc7', evalCp: 15 },
    ],
    overrides: {
      6: {
        narracion:
          '4.Ad3 es la jugada firma del Sistema Colle: apunta directamente al punto h7 del futuro enroque negro y prepara el respaldo exacto para la ruptura e4.',
        sentido: 'Instalar el alfil de casillas claras en su diagonal ofensiva natural.',
        amenaza: 'Abrir la diagonal d3-h7 en cuanto se ejecute la ruptura central e4.',
        intencion: 'Coordinar Ad3 con Cf3 y Cbd2 antes de abrir el centro.',
      },
      14: {
        narracion:
          '8.dxc5 es el orden fino moderno: obliga al alfil negro a recapturar en c5, alejándolo de la defensa de h7 justo antes de romper con e4.',
        sentido: 'Resolver la tensión en el flanco de dama para ganar un tiempo útil.',
        amenaza: 'Jugar 9.e4 abriendo líneas con ventaja de coordinación.',
        intencion: 'Preparar e4 con el alfil negro desviado hacia la diagonal a7-g1.',
      },
      16: {
        narracion:
          '9.e4 corona toda la preparación del Colle: ataca d5, destapa la diagonal del alfil de c1 y amenaza tanto e5 como la apertura total contra h7.',
        sentido: 'Ejecutar la ruptura temática con el rey enrocado y el caballo de d2 listo para recapturar.',
        amenaza: 'Ganar espacio con e5 o abrir la diagonal d3-h7 tras ...dxe4 Cxe4.',
        intencion: 'Tomar la iniciativa en el centro y en el flanco de rey.',
      },
    },
  },
  {
    id: 'colle-zukertort',
    repertoireId: 'colle',
    name: 'Sistema Colle-Zukertort',
    shortName: 'Sistema Colle-Zukertort',
    eco: 'D05',
    character: 'Batería de alfiles b2-d3 y asalto al rey desde e5',
    difficulty: 'Base',
    difficultyOrder: 2,
    previewPly: 10,
    color: 'w',
    tagline: 'Libera el alfil encerrado con b3-Ab2, instala Ce5 y lanza un ataque demoledor con f4',
    plans: {
      resumenPosicion:
        'En el Colle-Zukertort, las Blancas eligen 5.b3 en vez de 5.c3 para resolver de raíz el problema del alfil de c1. Con Ab2 y Ad3 apuntando ambos al enroque negro, el caballo salta a e5 apoyado por f4 y el ataque sobre g7 y h7 se vuelve explosivo.',
      estructuraPeones:
        'Estructura sin c3 que deja el centro más abierto pero maximiza la fuerza de los dos alfiles en b2 y d3 junto al apoyo f4 sobre el caballo de e5.',
      planesBlancas: [
        'Sostener el caballo de e5 con f4 y trasladar la dama a f3 o h5 y la torre vía f3 hacia g3/h3.',
        'Mantener abierta la gran diagonal a1-h8 para el alfil de b2 mirando hacia g7.',
        'Evitar concesiones en la columna c colocando bien las piezas menores antes de lanzar el asalto.',
      ],
      planesNegras: [
        'Frenar la diagonal de b2 y disputar el centro con ...Tac8, ...cxd4 y ...Aa3 cambiando alfiles.',
        'Presionar por la columna c y evitar quedar pasivos ante la avalancha f4-Tf3-Dh5.',
        'Valorar el cambio en e5 solo si no permite que el peón de f4 abra la columna o cree un peón pasado.',
      ],
      transicionMedioJuego:
        'Los dos alfiles blancos apuntando como cañones al flanco de rey negro y el caballo cementado en e5 crean uno de los ataques más temidos a nivel de club.',
    },
    verifiedMoves: [
      { san: 'd4', evalCp: 22 },
      { san: 'Nf6', evalCp: 22 },
      { san: 'Nf3', evalCp: 18 },
      { san: 'e6', evalCp: 18 },
      { san: 'e3', evalCp: 12 },
      { san: 'd5', evalCp: 12 },
      { san: 'Bd3', evalCp: 10 },
      { san: 'c5', evalCp: 8 },
      { san: 'b3', evalCp: 12 },
      { san: 'Nc6', evalCp: 12 },
      { san: 'O-O', evalCp: 12 },
      { san: 'Bd6', evalCp: 12 },
      { san: 'Bb2', evalCp: 15 },
      { san: 'O-O', evalCp: 16 },
      { san: 'Nbd2', evalCp: 18 },
      { san: 'Qe7', evalCp: 16 },
      { san: 'Ne5', evalCp: 22 },
      { san: 'Bd7', evalCp: 18 },
    ],
    overrides: {
      8: {
        narracion:
          '5.b3 define el Colle-Zukertort: en vez de cerrar con c3, las Blancas preparan el fianchetto Ab2 para convertir al alfil de dama en una pieza atacante.',
        sentido: 'Resolver de inmediato la pasividad del alfil de c1 abriendo la gran diagonal.',
        amenaza: 'Formar la pareja atacante Ab2 + Ad3 apuntando al enroque corto negro.',
        intencion: 'Cambiar la ruptura lenta e4 por el puesto en e5 y el asalto directo al rey.',
      },
      12: {
        narracion:
          '7.Ab2 coloca el alfil sobre la gran diagonal a1-h8, mirando directamente a e5 y g7 y creando una sinergia temible con Ad3.',
        sentido: 'Completar el fianchetto ofensivo del flanco de dama.',
        amenaza: 'Apoyar el salto Ce5 y los sacrificios temáticos sobre el enroque.',
        intencion: 'Dominar las diagonales centrales y del flanco de rey.',
      },
      16: {
        narracion:
          '9.Ce5 planta el caballo en la casilla central clave, despejando el camino para f4 y amenazando coordinar Df3 y Tf3-h3.',
        sentido: 'Ocupar el puesto avanzado bajo la protección del alfil de b2.',
        amenaza: 'Afianzar el caballo con f4 y lanzar el ataque decisivo sobre g7 y h7.',
        intencion: 'Inmovilizar la defensa negra y ganar espacio decisivo en el ala de rey.',
      },
    },
  },
  {
    id: 'colle-vs-slav',
    repertoireId: 'colle',
    name: 'Colle contra Estructura Eslava',
    shortName: 'Contra Estructura Eslava',
    eco: 'D05',
    character: 'Lucha por la ruptura central e4 frente a ...e5',
    difficulty: 'Base',
    difficultyOrder: 3,
    previewPly: 8,
    color: 'w',
    tagline: 'Anticipa la réplica negra ...e5 con Dc2 y aprovecha la actividad central tras los cambios',
    plans: {
      resumenPosicion:
        'Cuando las Negras eligen el muro sólido 4...c6 en lugar de ...c5, buscan contener d4 y golpear primero con ...e5. Las Blancas colocan la dama en c2 para vigilar e4 y h7, aceptan la simplificación central tras 8...e5 y se quedan con una posición limpia donde su ruptura e4 les da un juego muy cómodo.',
      estructuraPeones:
        'Centro despejado tras los cambios en e5: las Blancas preparan e4 para abrir líneas y activar ambos alfiles sin debilidades estructurales.',
      planesBlancas: [
        'Cambiar caballos en e5 y preparar la ruptura e4 para liberar el alfil de c1.',
        'Colocar las torres en d1 y e1 presionando el centro una vez despejada la tensión.',
        'Aprovechar la ligera ventaja de actividad si las Negras quedan con el alfil de c8 algo retrasado.',
      ],
      planesNegras: [
        'Simplificar piezas en e5 para neutralizar cualquier ataque sobre h7.',
        'Completar el desarrollo del alfil de c8 por e6 o g4 y disputar las columnas centrales.',
        'Mantener firme el centro evitando que el peón blanco de e4 genere un ataque directo.',
      ],
      transicionMedioJuego:
        'Las piezas menores se intercambian con fluidez, conduciendo a un medio juego clásico y equilibrado donde la buena coordinación de las torres y la diagonal del alfil de c1 marcan la diferencia.',
    },
    verifiedMoves: [
      { san: 'd4', evalCp: 22 },
      { san: 'Nf6', evalCp: 22 },
      { san: 'Nf3', evalCp: 18 },
      { san: 'e6', evalCp: 18 },
      { san: 'e3', evalCp: 12 },
      { san: 'd5', evalCp: 12 },
      { san: 'Bd3', evalCp: 10 },
      { san: 'c6', evalCp: 15 },
      { san: 'c3', evalCp: 12 },
      { san: 'Bd6', evalCp: 14 },
      { san: 'Nbd2', evalCp: 15 },
      { san: 'Nbd7', evalCp: 16 },
      { san: 'O-O', evalCp: 15 },
      { san: 'O-O', evalCp: 16 },
      { san: 'Qc2', evalCp: 14 },
      { san: 'e5', evalCp: 12 },
      { san: 'dxe5', evalCp: 14 },
      { san: 'Nxe5', evalCp: 12 },
    ],
    overrides: {
      7: {
        narracion:
          '4...c6 plantea la estructura Eslava: refuerza d5 en bloque y anuncia la idea de contragolpear con ...Cbd7 y ...e5.',
        sentido: 'Blindar d5 y preparar una ruptura central propia antes de que el blanco juegue e4.',
        amenaza: 'Ejecutar ...e5 abriendo el juego y liberando el alfil de c8.',
        intencion: 'Neutralizar la batería blanca sobre h7 mediante actividad central.',
      },
      14: {
        narracion:
          '8.Dc2 conecta la dama con el alfil de d3 mirando a h7 y refuerza el control de e4 justo cuando las Negras preparan ...e5.',
        sentido: 'Apoyar la casilla clave e4 y formar una batería hacia el flanco de rey.',
        amenaza: 'Ejecutar e4 con superioridad si las Negras no rompen ahora.',
        intencion: 'Responder a ...e5 con cambios limpios y preparar la propia ruptura e4.',
      },
      16: {
        narracion:
          '9.dxe5 resuelve la tensión central y evita quedar ahogado tras ...e4; luego las Blancas simplifican en e5 y abren su alfil de c1 con e4.',
        sentido: 'Impedir el avance molesto ...e4 abriendo líneas para todas las piezas.',
        amenaza: 'Jugar Cxe5 seguido de e4 con juego activo y pareja de alfiles libre.',
        intencion: 'Mantener una estructura limpia y un desarrollo sin atascos.',
      },
    },
  },
  {
    id: 'colle-vs-bg4',
    repertoireId: 'colle',
    name: 'Colle contra Clavada Temprana',
    shortName: 'Contra Clavada Temprana',
    eco: 'D04',
    character: 'Manejo exacto de la clavada y ruptura central clásica',
    difficulty: 'Intermedio',
    difficultyOrder: 4,
    previewPly: 8,
    color: 'w',
    tagline: 'Pregunta de inmediato al alfil con h3, conserva la pirámide y golpea con dxc5 y e4',
    plans: {
      resumenPosicion:
        'Para resolver el problema de su alfil de c8 antes de jugar ...e6, las Negras lo sacan pronto a g4 clavando el caballo de f3. Las Blancas reaccionan con naturalidad mediante h3, completan la pirámide c3-Ad3-Cbd2-O-O y ejecutan el plan clásico dxc5 y e4, aprovechando que el alfil negro de h5 queda lejos del flanco de dama.',
      estructuraPeones:
        'Pirámide blanca intacta lista para transformarse mediante e4, con el detalle positivo de que h3 ya crea un aire útil para el rey enrocado.',
      planesBlancas: [
        'Lanzar e4 en la jugada siguiente abriendo el centro y activando el alfil de c1.',
        'Valorar g4 solo si el centro está cerrado o si gana una ventaja táctica concreta; por norma, priorizar e4.',
        'Presionar b7 y el flanco de dama aprovechando que el alfil negro salió a h5.',
      ],
      planesNegras: [
        'Mantener la clavada en h5 y disputar el centro cuando llegue e4 con ...dxe4 y ...Dc7.',
        'Completar el enroque corto y llevar las torres a las columnas abiertas.',
        'Cuidar la diagonal d3-h7 una vez el alfil se retiró a c5.',
      ],
      transicionMedioJuego:
        'Tras 9.dxc5 Axc5, las Blancas tienen la pista despejada para 10.e4, entrando en una versión muy favorable del Colle-Koltanowski donde ya cuentan con la casilla de escape h2.',
    },
    verifiedMoves: [
      { san: 'd4', evalCp: 22 },
      { san: 'Nf6', evalCp: 22 },
      { san: 'Nf3', evalCp: 18 },
      { san: 'd5', evalCp: 18 },
      { san: 'e3', evalCp: 12 },
      { san: 'Bg4', evalCp: 16 },
      { san: 'h3', evalCp: 18 },
      { san: 'Bh5', evalCp: 18 },
      { san: 'c3', evalCp: 14 },
      { san: 'e6', evalCp: 14 },
      { san: 'Bd3', evalCp: 14 },
      { san: 'c5', evalCp: 12 },
      { san: 'Nbd2', evalCp: 14 },
      { san: 'Nc6', evalCp: 14 },
      { san: 'O-O', evalCp: 15 },
      { san: 'Bd6', evalCp: 16 },
      { san: 'dxc5', evalCp: 18 },
      { san: 'Bxc5', evalCp: 18 },
    ],
    overrides: {
      5: {
        narracion:
          '3...Ag4 es la forma más directa de evitar el alfil encerrado: las Negras sacan su alfil de dama fuera de la cadena antes de cerrar con ...e6.',
        sentido: 'Activar el alfil de c8 clavando el caballo de f3 que sostiene e4.',
        amenaza: 'Incomodar la coordinación blanca y dificultar la ruptura temática e4.',
        intencion: 'Evitar la pasividad del alfil de dama típica del Colle clásico.',
      },
      6: {
        narracion:
          '4.h3 obliga al alfil a definirse de inmediato: si cambia en f3 cede la pareja de alfiles, y si retrocede a h5 queda alejado del flanco de dama.',
        sentido: 'Interrogar al alfil clavador y ganar un aire útil para el enroque.',
        amenaza: 'Reclamar la pareja de alfiles o dejar al alfil negro fuera de juego en h5.',
        intencion: 'Continuar con la pirámide del Colle sin ceder control central.',
      },
      16: {
        narracion:
          '9.dxc5 prepara la ruptura 10.e4 en condiciones ideales: el rey negro aún no ha enrocado y el alfil de c5 deja sin guardia la diagonal hacia h7.',
        sentido: 'Desviar el alfil negro a c5 justo antes de abrir el centro con e4.',
        amenaza: 'Ejecutar 10.e4 con fuerte iniciativa sobre el centro y el flanco de rey.',
        intencion: 'Cosechar la ventaja de desarrollo acumulada mientras el rey negro sigue en e8.',
      },
    },
  },
  {
    id: 'colle-vs-fianchetto',
    repertoireId: 'colle',
    name: 'Colle contra Fianchetto de Rey',
    shortName: 'Contra Fianchetto de Rey',
    eco: 'D04',
    character: 'Paciencia estructural y centro fluido con e4',
    difficulty: 'Intermedio',
    difficultyOrder: 5,
    previewPly: 8,
    color: 'w',
    tagline: 'Adapta la pirámide contra el fianchetto negro y toma espacio central con e4',
    plans: {
      resumenPosicion:
        'Contra la defensa India de Rey con 2...g6 y 3...Ag7, el ataque directo a h7 pierde pegada porque el fianchetto negro blinda la diagonal. Las Blancas se adaptan con paciencia: completan c3, Cbd2 y O-O, cambian cuando llega ...e5 y ocupan el centro con 9.e4 para lograr una posición clásica y muy cómoda.',
      estructuraPeones:
        'Estructura simétrica abierta en la columna d tras dxe5 dxe5 y e4: las Blancas disponen de un desarrollo libre, sin debilidades y con casillas activas en e3 y d5.',
      planesBlancas: [
        'Retirar el alfil a c2 si es atacado por ...Cc5, conservando su presencia en la diagonal b1-h7.',
        'Desarrollar con Te1, Cf1-e3 o De2 y controlar las casillas críticas d5 y f5.',
        'Cambiar piezas activas del rival sin conceder puestos avanzados en d3 o f4.',
      ],
      planesNegras: [
        'Usar la casilla c5 para el caballo y buscar presión sobre e4 y d3.',
        'Clavar el caballo de f3 con ...Ag4 o activar la dama por e7 y las torres en d8.',
        'Impedir que el caballo blanco ocupe d5 de forma permanente.',
      ],
      transicionMedioJuego:
        'Sin la presencia de un peón en d5, el Colle se convierte en un juego estratégico de piezas menores donde la mejor coordinación y el dominio de d5 inclinan la balanza.',
    },
    verifiedMoves: [
      { san: 'd4', evalCp: 22 },
      { san: 'Nf6', evalCp: 22 },
      { san: 'Nf3', evalCp: 18 },
      { san: 'g6', evalCp: 20 },
      { san: 'e3', evalCp: 12 },
      { san: 'Bg7', evalCp: 14 },
      { san: 'Bd3', evalCp: 12 },
      { san: 'O-O', evalCp: 14 },
      { san: 'O-O', evalCp: 14 },
      { san: 'd6', evalCp: 16 },
      { san: 'c3', evalCp: 14 },
      { san: 'Nbd7', evalCp: 15 },
      { san: 'Nbd2', evalCp: 15 },
      { san: 'e5', evalCp: 14 },
      { san: 'dxe5', evalCp: 16 },
      { san: 'dxe5', evalCp: 16 },
      { san: 'e4', evalCp: 18 },
      { san: 'Nc5', evalCp: 14 },
    ],
    overrides: {
      3: {
        narracion:
          '2...g6 desvía el Colle de sus ataques directos sobre h7: el alfil fianchettado en g7 protegerá el enroque negro y obligará a las Blancas a jugar con más flexibilidad.',
        sentido: 'Adoptar un esquema tipo India de Rey para neutralizar la diagonal d3-h7.',
        amenaza: 'Golpear el centro con ...e5 o ...c5 una vez completado el enroque.',
        intencion: 'Llevar la lucha hacia un medio juego estratégico sin objetivos en h7.',
      },
      14: {
        narracion:
          '8.dxe5 acepta simplificar la tensión central antes de que ...e4 gane espacio, preparando el avance limpio 9.e4.',
        sentido: 'Desactivar la amenaza ...e4 y fijar una estructura central clara.',
        amenaza: 'Ocupar e4 en la jugada siguiente liberando el alfil de c1.',
        intencion: 'Conseguir un centro abierto y casillas estables para las piezas menores.',
      },
      16: {
        narracion:
          '9.e4 ocupa el centro, abre la diagonal del alfil de c1 y frena cualquier expansión negra con ...e4, dejando lista la retirada Ac2 si viene ...Cc5.',
        sentido: 'Completar la transformación central del Colle con plena solidez.',
        amenaza: 'Reorganizar con Ac2, De2 y Te1 dominando d5 y las columnas centrales.',
        intencion: 'Consolidar la ventaja de espacio y mantener todas las piezas armonizadas.',
      },
    },
  },
  {
    id: 'colle-vs-c4-lock',
    repertoireId: 'colle',
    name: 'Colle contra el Cierre de Flanco',
    shortName: 'Contra el Cierre de Flanco',
    eco: 'D05',
    character: 'Ruptura lateral b3 y contraataque central e4',
    difficulty: 'Avanzado',
    difficultyOrder: 6,
    previewPly: 10,
    color: 'w',
    tagline: 'Retira el alfil a c2, desmonta la cuña negra con b3 y recupera la ruptura e4',
    plans: {
      resumenPosicion:
        'El avance 5...c4 es el antídoto más práctico contra el Colle: echa al alfil de d3 y pretende ahogar el flanco de dama blanco. La receta correcta es serena y precisa: retirar el alfil a c2 —nunca a e2 pasivamente—, completar Cbd2 y O-O, y golpear la cuña con 9.b3 para abrir la columna a y liberar el centro con e4.',
      estructuraPeones:
        'Tras el cierre ...c4 y el golpe liberador b3 cxb3 axb3, las Blancas recuperan espacio, abren la columna a para la torre y preparan el plan tradicional e4.',
      planesBlancas: [
        'Recapturar axb3 activando la torre de a1 y preparar de inmediato la ruptura central e4.',
        'Mantener el alfil en c2 mirando hacia h7 y vigilando e4.',
        'Evitar que las Negras consoliden ...b5 sin respuesta golpeando la base c4 a tiempo.',
      ],
      planesNegras: [
        'Buscar actividad con ...Dc7 y ...e5 para no quedar pasivas tras la disolución de su cuña en c4.',
        'Vigilar la debilidad de las casillas claras y la presión blanca sobre la columna a.',
        'Coordinar sus torres en el centro antes de que el blanco despliegue su pareja de alfiles.',
      ],
      transicionMedioJuego:
        'En vez de quedar encerradas por 5...c4, las Blancas abren la columna a con b3 y restauran intacta su amenaza temática e4.',
    },
    verifiedMoves: [
      { san: 'd4', evalCp: 22 },
      { san: 'Nf6', evalCp: 22 },
      { san: 'Nf3', evalCp: 18 },
      { san: 'e6', evalCp: 18 },
      { san: 'e3', evalCp: 12 },
      { san: 'd5', evalCp: 12 },
      { san: 'Bd3', evalCp: 10 },
      { san: 'c5', evalCp: 8 },
      { san: 'c3', evalCp: 8 },
      { san: 'c4', evalCp: 14 },
      { san: 'Bc2', evalCp: 16 },
      { san: 'Nc6', evalCp: 16 },
      { san: 'Nbd2', evalCp: 18 },
      { san: 'Bd6', evalCp: 18 },
      { san: 'O-O', evalCp: 18 },
      { san: 'O-O', evalCp: 20 },
      { san: 'b3', evalCp: 22 },
      { san: 'cxb3', evalCp: 24 },
    ],
    overrides: {
      9: {
        narracion:
          '5...c4 intenta desactivar el Sistema Colle expulsando al alfil de d3 y cerrando el flanco de dama para frenar el desarrollo blanco.',
        sentido: 'Ganar espacio en el ala de dama y molestar al alfil clave del Colle.',
        amenaza: 'Consolidar el cerco con ...b5 si las Blancas juegan de forma pasiva.',
        intencion: 'Encerrar al alfil blanco de c1 y restar pegada a la ruptura e4.',
      },
      10: {
        narracion:
          '6.Ac2 es la única retirada ambiciosa: conserva el alfil en la diagonal b1-h7 apoyando la futura ruptura e4 y el ataque sobre el enroque.',
        sentido: 'Mantener el alfil en la diagonal ofensiva en lugar de esconderlo en e2.',
        amenaza: 'Preparar b3 y e4 manteniendo toda la presión sobre el flanco de rey.',
        intencion: 'No ceder la iniciativa por el cierre lateral del rival.',
      },
      16: {
        narracion:
          '9.b3 golpea la cuña negra en el momento justo: si capturan ...cxb3 se abre la columna a y desaparece el cerco; si sostienen con ...b5, las Blancas responden a4 o e4.',
        sentido: 'Desmontar el cierre en c4 antes de que el negro consolide su flanco de dama.',
        amenaza: 'Abrir líneas para la torre de a1 y ejecutar e4 con total comodidad.',
        intencion: 'Recuperar la libertad de maniobra en ambos flancos.',
      },
    },
  },
];

// ============================================================================
// BLANCAS · 3. APERTURA LARSEN (A01)
// ============================================================================

const LARSEN_BLUEPRINTS: CompactLineBlueprint[] = [
  {
    id: 'larsen-vs-e5-bb5',
    repertoireId: 'larsen',
    name: 'Larsen Clásica con Clavada y Caballo por el Borde',
    shortName: 'Clásica con Clavada',
    eco: 'A01',
    character: 'Presión hipermoderna sobre e5 y maniobra Ca3',
    difficulty: 'Base',
    difficultyOrder: 1,
    previewPly: 10,
    color: 'w',
    tagline: 'Clava el defensor de e5 con Ab5, despliega Ca3 sin tapar a b2 y rodea el centro negro',
    plans: {
      resumenPosicion:
        'Contra la respuesta más frecuente 1...e5, Bent Larsen popularizó un dispositivo elegante y lleno de veneno: Ab2 apunta a e5, e3 prepara futuras rupturas, Ab5 clava al caballo defensor de c6 y Ca3 evita obstruir la gran diagonal del alfil de b2. Las Blancas rodean el centro enemigo antes de romper con f4 o d4.',
      estructuraPeones:
        'Centro blanco elástico con b3-c4-d3-e3 rodeando el peón negro de e5: no hay debilidades y las rupturas f4 o d4 quedan en reserva para el momento óptimo.',
      planesBlancas: [
        'Completar el enroque corto y reubicar el caballo de a3 hacia c2 o c4.',
        'Romper con f4 (tras O-O) o d4 para abrir la gran diagonal al alfil de b2.',
        'Aprovechar la ventaja de tiempo generada por el viaje de ida y vuelta del caballo negro (...Ca5-c6).',
      ],
      planesNegras: [
        'Sostener e5 con ...De7 y ...Te8 evitando que caiga bajo la presión combinada de Ab2 y Cf3.',
        'Buscar contrajuego dinámico con ...e4 o ...b5 antes de que las Blancas consoliden su ruptura.',
        'Mantener activo el alfil de d6 y vigilar la debilidad de la casilla d5.',
      ],
      transicionMedioJuego:
        'Con la diagonal a1-h8 despejada y todas las piezas coordinadas en torno a e5, las Blancas eligen tranquilamente entre el empuje f4 o la ruptura central d4.',
    },
    verifiedMoves: [
      { san: 'b3', evalCp: -12 },
      { san: 'e5', evalCp: -10 },
      { san: 'Bb2', evalCp: -8 },
      { san: 'Nc6', evalCp: -8 },
      { san: 'e3', evalCp: -6 },
      { san: 'Nf6', evalCp: -5 },
      { san: 'Bb5', evalCp: -2 },
      { san: 'Bd6', evalCp: 0 },
      { san: 'Na3', evalCp: 4 },
      { san: 'Na5', evalCp: 6 },
      { san: 'Be2', evalCp: 8 },
      { san: 'c5', evalCp: 8 },
      { san: 'c4', evalCp: 10 },
      { san: 'a6', evalCp: 12 },
      { san: 'd3', evalCp: 12 },
      { san: 'O-O', evalCp: 12 },
      { san: 'Nf3', evalCp: 14 },
      { san: 'Nc6', evalCp: 16 },
    ],
    overrides: {
      0: {
        narracion:
          '1.b3 inaugura la Apertura Nimzo-Larsen: apuesta hipermoderna que cede el centro de peones al inicio para controlar la gran diagonal a1-h8 con el alfil en b2.',
        sentido: 'Abrir la gran diagonal para el alfil de dama y sacar al rival de sus esquemas rutinarios.',
        amenaza: 'Instalar Ab2 presionando de inmediato las casillas centrales e5 y d4.',
        intencion: 'Minar el centro que construyan las Negras desde los flancos.',
      },
      6: {
        narracion:
          '4.Ab5 clava al caballo de c6 —el defensor directo de e5— convirtiendo la presión de Ab2 en una amenaza táctica real.',
        sentido: 'Atacar al guardián del centro negro al estilo de una Española invertida.',
        amenaza: 'Capturar en c6 o forzar concesiones estructurales para defender e5.',
        intencion: 'Obligar a las Negras a colocar piezas de forma menos natural como ...Ad6.',
      },
      8: {
        narracion:
          '5.Ca3 es la maniobra firma de la Larsen: desarrolla el caballo sin tapar la diagonal del alfil de b2 y apunta hacia c4 o c2.',
        sentido: 'Respetar la regla de oro de no bloquear la gran diagonal con Cc3.',
        amenaza: 'Saltar a c4 atacando a la vez el peón de e5 y el alfil de d6.',
        intencion: 'Coordinar las piezas menores para rodear el centro negro.',
      },
    },
  },
  {
    id: 'larsen-vs-e5-c4',
    repertoireId: 'larsen',
    name: 'Larsen Inglesa contra Peón Rey',
    shortName: 'Esquema Inglés',
    eco: 'A01',
    character: 'Estructura de Inglesa y asedio al caballo en d5',
    difficulty: 'Base',
    difficultyOrder: 2,
    previewPly: 8,
    color: 'w',
    tagline: 'Frena ...d5 con 3.c4, cambia en d5 y despliega la batería Dc2-Ab2 de la Inglesa',
    plans: {
      resumenPosicion:
        'En lugar de jugar e3 y Ab5, las Blancas responden a 2...Cc6 con 3.c4, llevando la partida a terrenos muy familiares de la Apertura Inglesa con el alfil ya activado en b2. Cuando el negro rompe con ...d5, cxd5 deja al caballo negro en d5 bajo presión constante mientras las Blancas preparan a3, Dc2, Cf3 y d3.',
      estructuraPeones:
        'Estructura tipo Siciliana con colores cambiados: mayoría blanca en el flanco de dama y centro elástico con e3-d3 listo para golpear con d4 o expandirse con b4.',
      planesBlancas: [
        'Completar el desarrollo con Cbd2, Ae2 y enroque corto manteniendo sólida la casilla e4.',
        'Presionar el centro negro con la batería Ab2-Dc2 y expandir en el ala de dama con b4.',
        'Vigilar el ataque negro en el flanco de rey (...f5-f4) respondiendo a tiempo en el centro.',
      ],
      planesNegras: [
        'Lanzar iniciativa en el flanco de rey mediante ...f5, ...Rh8 y ...Tae8 o ...f4.',
        'Mantener activo el caballo centralizado de d5 y buscar saltos hacia f4.',
        'Impedir que las Blancas abran el flanco de dama con b4 sin oposición.',
      ],
      transicionMedioJuego:
        'La partida entra en una lucha típica de flancos opuestos dentro de la Inglesa: presión posicional blanca en el centro y ala de dama contra el ataque negro con ...f5.',
    },
    verifiedMoves: [
      { san: 'b3', evalCp: -12 },
      { san: 'e5', evalCp: -10 },
      { san: 'Bb2', evalCp: -8 },
      { san: 'Nc6', evalCp: -8 },
      { san: 'c4', evalCp: -4 },
      { san: 'Nf6', evalCp: -2 },
      { san: 'e3', evalCp: 0 },
      { san: 'd5', evalCp: 2 },
      { san: 'cxd5', evalCp: 4 },
      { san: 'Nxd5', evalCp: 4 },
      { san: 'a3', evalCp: 6 },
      { san: 'Bd6', evalCp: 6 },
      { san: 'Qc2', evalCp: 8 },
      { san: 'O-O', evalCp: 8 },
      { san: 'Nf3', evalCp: 8 },
      { san: 'Qe7', evalCp: 8 },
      { san: 'd3', evalCp: 6 },
      { san: 'f5', evalCp: 6 },
    ],
    overrides: {
      4: {
        narracion:
          '3.c4 transforma la Larsen en una Inglesa con el alfil ya desplegado en b2: controla d5 e impide que las Negras monten gratis el dúo e5-d5.',
        sentido: 'Luchar por la casilla d5 desde el flanco de dama.',
        amenaza: 'Cambiar cxd5 si el negro rompe con ...d5, quedándose con mayoría central.',
        intencion: 'Conducir la partida hacia estructuras sanas y bien conocidas de la Inglesa.',
      },
      10: {
        narracion:
          '6.a3 quita la molesta casilla b4 al caballo de d5 y al alfil negro, preparando además una futura expansión con b4.',
        sentido: 'Aplicar profilaxis clásica de la Inglesa antes de desplegar la dama.',
        amenaza: 'Ganar espacio en el ala de dama y desestabilizar la coordinación negra.',
        intencion: 'Garantizar que Dc2 salga sin ser molestada por ...Cdb4.',
      },
      12: {
        narracion:
          '7.Dc2 coloca la dama en su casilla predilecta: apoya e4, vigila h7 y se coordina con el alfil de b2 sobre el centro.',
        sentido: 'Armonizar dama y alfil sobre las casillas centrales clave.',
        amenaza: 'Preparar Cf3, d3 y Cbd2 dejando a las Negras sin objetivos fáciles.',
        intencion: 'Consolidar la posición antes de elegir entre expansión con b4 o ruptura central.',
      },
    },
  },
  {
    id: 'larsen-vs-d5-qia',
    repertoireId: 'larsen',
    name: 'India de Dama Invertida',
    shortName: 'India de Dama Invertida',
    eco: 'A01',
    character: 'Control fino de e5 y esquema clásico sólido',
    difficulty: 'Base',
    difficultyOrder: 3,
    previewPly: 8,
    color: 'w',
    tagline: 'Enfrenta 1...d5 como una India de Dama con tiempo extra y prepara la ruptura central e4',
    plans: {
      resumenPosicion:
        'Ante 1...d5, la Larsen se convierte en una Defensa India de Dama jugada con piezas blancas y un tiempo de ventaja. Con Ab2, e3, Cf3, c4 y Dc2, las Blancas controlan e5 a distancia, completan un desarrollo muy armónico y preparan el golpe central e4 o la presión por la columna c.',
      estructuraPeones:
        'Estructura clásica equilibrada sin debilidades: los peones en b3, c4, d3 y e3 forman un muro elástico que prepara la expansión central e4 cuando todas las piezas estén conectadas.',
      planesBlancas: [
        'Completar el desarrollo con Tfe1, Tad1 y d3 preparando la ruptura temática e4.',
        'Mantener la tensión sobre d5 con c4 sin liberar al alfil negro de b7 innecesariamente.',
        'Aprovechar cualquier cambio ...dxc4 para dominar el centro y el puesto de e4.',
      ],
      planesNegras: [
        'Disputar la gran diagonal con ...Ab7 y preparar ...c5 o ...e5 para igualar el espacio.',
        'Coordinar sus torres en c8 y d8 manteniendo protegido el centro en d5.',
        'Vigilar la batería blanca sobre la columna c y la diagonal b1-h7.',
      ],
      transicionMedioJuego:
        'Una batalla posicional de alta calidad donde el tiempo extra permite a las Blancas elegir el momento exacto de abrir el centro con e4 o cxd5.',
    },
    verifiedMoves: [
      { san: 'b3', evalCp: -12 },
      { san: 'd5', evalCp: -8 },
      { san: 'Bb2', evalCp: -6 },
      { san: 'Nf6', evalCp: -6 },
      { san: 'e3', evalCp: -4 },
      { san: 'e6', evalCp: -4 },
      { san: 'Nf3', evalCp: -2 },
      { san: 'Bd6', evalCp: -2 },
      { san: 'c4', evalCp: 0 },
      { san: 'O-O', evalCp: 0 },
      { san: 'Nc3', evalCp: 2 },
      { san: 'c6', evalCp: 4 },
      { san: 'Qc2', evalCp: 4 },
      { san: 'Nbd7', evalCp: 4 },
      { san: 'Be2', evalCp: 4 },
      { san: 'b6', evalCp: 4 },
      { san: 'O-O', evalCp: 5 },
      { san: 'Bb7', evalCp: 5 },
    ],
    overrides: {
      1: {
        narracion:
          '1...d5 ocupa el centro con el peón de dama, creando una lucha posicional muy parecida a la India de Dama pero con los colores invertidos.',
        sentido: 'Establecer una base central firme y abrir paso a las piezas menores negras.',
        amenaza: 'Montar un centro fuerte con ...c5 o ...e5 si las Blancas juegan con pasividad.',
        intencion: 'Conseguir un desarrollo clásico y sólido frente al fianchetto blanco.',
      },
      8: {
        narracion:
          '5.c4 golpea el centro en el momento exacto: ya con e3 y Cf3 jugados, impide que el negro consolide sin tensión y abre juego en el flanco de dama.',
        sentido: 'Desafiar el peón central de d5 una vez asegurada la coordinación de piezas.',
        amenaza: 'Ganar espacio central y activar la dama por c2 y la torre por c1.',
        intencion: 'Evitar que las Negras igualen gratis con ...c5 o ...e5.',
      },
      12: {
        narracion:
          '7.Dc2 apoya la futura ruptura e4 y controla las casillas claras centrales, preparando un enroque tranquilo y el paso de las torres al centro.',
        sentido: 'Situar la dama en una casilla flexible conectada con e4 y c4.',
        amenaza: 'Preparar Ae2, O-O y d3-e4 para abrir el tablero a favor de sus piezas.',
        intencion: 'Construir un dispositivo armónico sin debilidades estructurales.',
      },
    },
  },
  {
    id: 'larsen-vs-d5-c5',
    repertoireId: 'larsen',
    name: 'Nimzoindia con Colores Cambiados',
    shortName: 'Nimzoindia Invertida',
    eco: 'A01',
    character: 'Clavada estratégica en b5 y control de e5',
    difficulty: 'Intermedio',
    difficultyOrder: 4,
    previewPly: 8,
    color: 'w',
    tagline: 'Responde al dúo ...d5-...c5 con e3 y Ab5, cambiando en c6 para dominar las casillas oscuras',
    plans: {
      resumenPosicion:
        'Cuando las Negras despliegan el ambicioso dúo ...d5 y ...c5, las Blancas evitan la precipitada 3.c4 (que permitiría la molesta cuña ...d4) y juegan 3.e3 seguido de 4.Ab5. El esquema reproduce las ideas clásicas de la Nimzoindia con un tiempo de más: presionar c6, controlar e5 y romper con c4 solo cuando está bien preparado.',
      estructuraPeones:
        'Centro controlado y elástico; tras 9...a6, las Blancas cambian Axc6 —nunca Aa4 donde el alfil queda atrapado— para dejar las casillas centrales bajo dominio de sus caballos y del alfil de b2.',
      planesBlancas: [
        'Cambiar 10.Axc6 Axc6 (jamás 10.Aa4?? por ...b5!) y presionar el centro con Ce5 y De2.',
        'Mantener el caballo de dama en d2 para no obstruir la gran diagonal del alfil de b2.',
        'Preparar la ruptura e4 o el bloqueo de las casillas oscuras en el centro.',
      ],
      planesNegras: [
        'Aprovechar la pareja de alfiles tras ...Axc6 abriendo líneas en el centro con ...dxc4 o ...e5.',
        'Activar la dama por c7 y las torres por d8 y c8 presionando d3.',
        'Evitar quedar con un centro estático donde los caballos blancos dominen e5.',
      ],
      transicionMedioJuego:
        'Tras el cambio limpio en c6, la partida entra en un duelo clásico de estructura y casillas centrales: alfil de b2 y caballos ágiles contra la pareja de alfiles negra.',
    },
    verifiedMoves: [
      { san: 'b3', evalCp: -12 },
      { san: 'd5', evalCp: -8 },
      { san: 'Bb2', evalCp: -6 },
      { san: 'c5', evalCp: -4 },
      { san: 'e3', evalCp: -2 },
      { san: 'Nc6', evalCp: 0 },
      { san: 'Bb5', evalCp: 2 },
      { san: 'Bd7', evalCp: 2 },
      { san: 'Nf3', evalCp: 4 },
      { san: 'Nf6', evalCp: 4 },
      { san: 'O-O', evalCp: 4 },
      { san: 'e6', evalCp: 4 },
      { san: 'd3', evalCp: 4 },
      { san: 'Bd6', evalCp: 4 },
      { san: 'c4', evalCp: 5 },
      { san: 'O-O', evalCp: 5 },
      { san: 'Nbd2', evalCp: 6 },
      { san: 'a6', evalCp: 6 },
    ],
    overrides: {
      4: {
        narracion:
          '3.e3 es el orden preciso frente al dúo ...d5-...c5: prepara la clavada Ab5 y evita que las Negras cierren la gran diagonal con 3.c4 d4!.',
        sentido: 'Consolidar d4 y abrir paso al alfil de rey antes de tocar el peón c.',
        amenaza: 'Jugar 4.Ab5 tras ...Cc6 tomando control inmediato de la casilla e5.',
        intencion: 'Mantener despejada la diagonal del alfil de b2.',
      },
      6: {
        narracion:
          '4.Ab5 plantea una Defensa Nimzoindia con los colores cambiados: clava el caballo de c6 y refuerza el dominio sobre la casilla central e5.',
        sentido: 'Neutralizar la influencia negra en e5 clavando a su principal controlador.',
        amenaza: 'Doblar los peones en c6 si las Negras no protegen la casilla.',
        intencion: 'Conseguir un desarrollo rápido y un juego de piezas ágil en el centro.',
      },
      14: {
        narracion:
          '8.c4 llega ahora en el momento ideal: el rey blanco está enrocado, d3 sostiene el centro y la cuña ...d4 ya no cierra la posición a favor del negro.',
        sentido: 'Golpear el centro negro solo cuando las piezas ya respaldan la ruptura.',
        amenaza: 'Disolver el centro rival y activar el alfil de b2 por la diagonal larga.',
        intencion: 'Combinar presión lateral con la opción de Ce5 o e4.',
      },
    },
  },
  {
    id: 'larsen-vs-kid',
    repertoireId: 'larsen',
    name: 'Doble Fianchetto contra India de Rey',
    shortName: 'Doble Fianchetto',
    eco: 'A01',
    character: 'Doble fianchetto flexible con e4 y Cge2',
    difficulty: 'Intermedio',
    difficultyOrder: 5,
    previewPly: 8,
    color: 'w',
    tagline: 'Contesta a 1...Cf6 y ...g6 ocupando e4 y montando el doble fianchetto Ab2-Ag2',
    plans: {
      resumenPosicion:
        'Cuando las Negras eligen un planteamiento hipermoderno con 1...Cf6 y 2...g6 sin ocupar e5 ni d5, las Blancas aprovechan de inmediato para plantar 3.e4 y desarrollar ambos alfiles en fianchetto (Ab2 y Ag2). El caballo sale por e2 para dejar abierta la diagonal de g2 y reservar la ruptura f4.',
      estructuraPeones:
        'Centro blanco sólido en e4-d3 escoltado por los dos alfiles en fianchetto; a4 frena la expansión negra en el ala de dama (...b5) mientras las Blancas preparan f4 o d4.',
      planesBlancas: [
        'Frenar la expansión negra con a4 y preparar f4 o Cd5 para tomar la iniciativa.',
        'Mantener ambos alfiles activos en b2 y g2 vigilando el centro y el flanco de rey.',
        'Completar el desarrollo con Cbc3 o Cd2 sin obstruir innecesariamente la diagonal a1-h8.',
      ],
      planesNegras: [
        'Preparar la ruptura temática ...b5 en el ala de dama apoyada por ...Tb8 y ...a6.',
        'Controlar la casilla d4 con ...Cc6 y ...Ag7 para dificultar la expansión central blanca.',
        'Activar el caballo hacia d4 o romper con ...e6-...d5 si las Blancas descuidan el centro.',
      ],
      transicionMedioJuego:
        'El doble fianchetto blanco ofrece una estructura armoniosa y flexible: detiene el contrajuego lateral negro con a4 y busca abrir el flanco de rey con f4.',
    },
    verifiedMoves: [
      { san: 'b3', evalCp: -12 },
      { san: 'Nf6', evalCp: -6 },
      { san: 'Bb2', evalCp: -4 },
      { san: 'g6', evalCp: 0 },
      { san: 'e4', evalCp: 6 },
      { san: 'd6', evalCp: 6 },
      { san: 'g3', evalCp: 6 },
      { san: 'Bg7', evalCp: 6 },
      { san: 'Bg2', evalCp: 8 },
      { san: 'O-O', evalCp: 8 },
      { san: 'Ne2', evalCp: 10 },
      { san: 'c5', evalCp: 10 },
      { san: 'O-O', evalCp: 10 },
      { san: 'Nc6', evalCp: 10 },
      { san: 'd3', evalCp: 10 },
      { san: 'Rb8', evalCp: 10 },
      { san: 'a4', evalCp: 12 },
      { san: 'a6', evalCp: 10 },
    ],
    overrides: {
      4: {
        narracion:
          '3.e4 aprovecha que las Negras no han disputado el centro: gana espacio, fija la diagonal del alfil de b2 y promete un ataque cómodo con doble fianchetto.',
        sentido: 'Reclamar el centro de inmediato cuando el rival juega en espejo hipermoderno.',
        amenaza: 'Combinar e4 con g3, Ag2 y f4 logrando gran ventaja espacial.',
        intencion: 'Conducir la partida a una India de Rey invertida con el alfil ya activo en b2.',
      },
      10: {
        narracion:
          '6.Ce2 desarrolla el caballo sin tapar la gran diagonal del alfil de g2 y deja el peón f libre para lanzar f4 en el medio juego.',
        sentido: 'Mantener abierta la diagonal h1-a8 y flexible el flanco de rey.',
        amenaza: 'Preparar f4 o d4 respaldados por ambas torres y el doble fianchetto.',
        intencion: 'Evitar que el caballo de f3 bloquee sus propias piezas.',
      },
      16: {
        narracion:
          '9.a4 frena la avalancha negra ...b5 en el ala de dama, ganando tiempo valioso para completar la colocación blanca.',
        sentido: 'Aplicar profilaxis contra el principal plan de contrajuego negro.',
        amenaza: 'Dejar débil el flanco de dama si el negro insiste en ...b5 sin preparación.',
        intencion: 'Mantener el control en el flanco de dama antes de actuar en el centro.',
      },
    },
  },
  {
    id: 'larsen-vs-c5',
    repertoireId: 'larsen',
    name: 'Larsen Inglesa Simétrica con Fianchetto',
    shortName: 'Inglesa Simétrica',
    eco: 'A01',
    character: 'Doble fianchetto en la Inglesa Simétrica',
    difficulty: 'Avanzado',
    difficultyOrder: 6,
    previewPly: 8,
    color: 'w',
    tagline: 'Une Ab2 con c4 y Ag2 frente a 1...c5 para disputar la expansión en el ala de dama',
    plans: {
      resumenPosicion:
        'Ante 1...c5, las Blancas transponen elegantemente a una Apertura Inglesa Simétrica con doble fianchetto (Ab2 y Ag2). Aunque el caballo sale a c3, el plan blanco gira en torno a frenar ...b5, preparar b4 con a3-Tb1 y elegir el momento oportuno para abrir el centro con d4 o Cd5.',
      estructuraPeones:
        'Simetría parcial en las columnas c y g: la pelea táctica y posicional se concentra en la ruptura de flanco b4 contra ...b5 y en el dominio de las casillas d5 y d4.',
      planesBlancas: [
        'Jugar Tb1 y preparar la expansión b4 para abrir líneas en el flanco de dama.',
        'Valorar el salto Cd5 o la ruptura d4 cuando el negro se distraiga con ...b5.',
        'Aprovechar la ligera ventaja de desarrollo y el alfil ya colocado en b2.',
      ],
      planesNegras: [
        'Ejecutar ...b5 con apoyo de ...Tb8 y ...a6 para ganar espacio en el ala de dama.',
        'Disputar la casilla d4 con ...Cc6 y ...Ag7 manteniendo a raya el centro blanco.',
        'Activar el alfil de c8 por b7 o d7 una vez resuelta la tensión lateral.',
      ],
      transicionMedioJuego:
        'Con ambos reyes enrocados y las torres listas en b1 y b8, la partida se convierte en un pulso técnico por el control de la columna b y la gran diagonal.',
    },
    verifiedMoves: [
      { san: 'b3', evalCp: -12 },
      { san: 'c5', evalCp: -8 },
      { san: 'Bb2', evalCp: -6 },
      { san: 'Nc6', evalCp: -4 },
      { san: 'c4', evalCp: -2 },
      { san: 'Nf6', evalCp: -2 },
      { san: 'g3', evalCp: 0 },
      { san: 'g6', evalCp: 0 },
      { san: 'Bg2', evalCp: 2 },
      { san: 'Bg7', evalCp: 2 },
      { san: 'Nc3', evalCp: 2 },
      { san: 'O-O', evalCp: 2 },
      { san: 'Nf3', evalCp: 4 },
      { san: 'd6', evalCp: 4 },
      { san: 'O-O', evalCp: 4 },
      { san: 'Rb8', evalCp: 4 },
      { san: 'a3', evalCp: 6 },
      { san: 'a6', evalCp: 6 },
    ],
    overrides: {
      4: {
        narracion:
          '3.c4 fija la estructura de Inglesa Simétrica: controla d5 y prepara el doble fianchetto con g3 y Ag2.',
        sentido: 'Igualar el espacio en el flanco de dama y orientar la lucha hacia maniobras conocidas.',
        amenaza: 'Dominar la casilla d5 con Cc3 y Ag2.',
        intencion: 'Conducir la partida a un combate estratégico limpio en ambos flancos.',
      },
      10: {
        narracion:
          '6.Cc3 es aquí completamente natural porque el plan ya no es atacar un peón en e5, sino controlar d5 y apoyar la expansión b4.',
        sentido: 'Reforzar el control de d5 y e4 en la estructura simétrica.',
        amenaza: 'Saltar a d5 en el momento oportuno o preparar d4.',
        intencion: 'Coordinar las piezas menores antes de abrir la columna b.',
      },
      16: {
        narracion:
          '9.a3 prepara Tb1 y b4, adelantándose a la carrera en el flanco de dama frente a la preparación negra ...Tb8 y ...a6.',
        sentido: 'Respaldar el avance temático b4 en el ala de dama.',
        amenaza: 'Ganar espacio lateral y presionar el peón de c5.',
        intencion: 'Tomar la iniciativa en el flanco de dama sin debilitar el centro.',
      },
    },
  },
];

// ============================================================================
// BLANCAS · 4. ATAQUE DE REY INDIO — 1.g3 (A00–A08)
// ============================================================================

const KINGS_INDIAN_ATTACK_BLUEPRINTS: CompactLineBlueprint[] = [
  {
    id: 'kia-vs-french',
    repertoireId: 'kings-indian-attack',
    name: 'Ataque Clásico contra la Francesa',
    shortName: 'Clásico contra la Francesa',
    eco: 'A07',
    character: 'Cuña e5 de Fischer y ataque temático en el flanco de rey',
    difficulty: 'Base',
    difficultyOrder: 1,
    previewPly: 10,
    color: 'w',
    tagline: 'Completa g3-Ag2-Cf3-d3-Cbd2-Te1, cierra con e5 y lanza el ataque de Fischer al rey',
    plans: {
      resumenPosicion:
        'Esta es la obra maestra práctica popularizada por Bobby Fischer. Frente a la estructura francesa ...e6 y ...d5, las Blancas construyen pacientemente toda su formación (Ag2, Cf3, O-O, d3, Cbd2, Te1) antes de romper con e4 y cerrar con 9.e5. Expulsado el caballo defensor de f6, el tablero se parte en dos y las Blancas lanzan Cf1-h4-Cg5 sobre el enroque negro.',
      estructuraPeones:
        'Cadena central cerrada con la cuña blanca en e5 frente a los peones negros d5-e6: el centro bloqueado deja el alfil negro de c8 encerrado y da carta blanca al ataque en el ala de rey.',
      planesBlancas: [
        'Ejecutar la maniobra firma Cf1-h4-Af4 y Cg5/Ch2 para acumular piezas sobre el enroque negro.',
        'Sostener firmemente la cuña e5 y abrir la columna h con h5 cuando el rival avance en el ala de dama.',
        'Trasladar la dama a e2-h5 o g4 para rematar el ataque sobre g7 y h7.',
      ],
      planesNegras: [
        'Acelerar la avalancha en el flanco de dama con ...a5, ...b4 y ...Aa6 buscando contrajuego rápido.',
        'Atacar la base o la punta de la cadena blanca con ...f6 o ...c4 en el momento justo.',
        'Traer el caballo de d7 de vuelta a la defensa vía f8 antes de que el ataque blanco sea imparable.',
      ],
      transicionMedioJuego:
        'Con 9.e5 Cd7 empieza una carrera apasionante en flancos opuestos: avalancha negra en el ala de dama contra ataque directo blanco al rey enrocado.',
    },
    verifiedMoves: [
      { san: 'g3', evalCp: 5 },
      { san: 'e6', evalCp: 8 },
      { san: 'Bg2', evalCp: 8 },
      { san: 'd5', evalCp: 10 },
      { san: 'Nf3', evalCp: 10 },
      { san: 'Nf6', evalCp: 10 },
      { san: 'O-O', evalCp: 10 },
      { san: 'Be7', evalCp: 12 },
      { san: 'd3', evalCp: 12 },
      { san: 'O-O', evalCp: 12 },
      { san: 'Nbd2', evalCp: 14 },
      { san: 'c5', evalCp: 12 },
      { san: 'e4', evalCp: 14 },
      { san: 'Nc6', evalCp: 14 },
      { san: 'Re1', evalCp: 16 },
      { san: 'b5', evalCp: 15 },
      { san: 'e5', evalCp: 18 },
      { san: 'Nd7', evalCp: 18 },
    ],
    overrides: {
      0: {
        narracion:
          '1.g3 inicia el Ataque de Rey Indio por su orden más flexible: construye el fianchetto primero y reserva la elección entre e4, c4 o f4 según lo que plantee el rival.',
        sentido: 'Preparar la fortaleza en g2 y dominar la gran diagonal h1-a8 sin comprometer aún el centro.',
        amenaza: 'Montar una formación universal con Ag2, Cf3, O-O y d3.',
        intencion: 'Conducir la partida a planes claros de medio juego con ventaja de familiaridad.',
      },
      10: {
        narracion:
          '6.Cbd2 es el mecanismo esencial del sistema: apoya la ruptura e4 sin bloquear el peón c y prepara la famosa ruta de ataque Cf1-g3 o Cf1-e3.',
        sentido: 'Colocar el caballo de dama al servicio de la ruptura e4 y del futuro ataque al rey.',
        amenaza: 'Lanzar 7.e4 con todas las piezas menores y la torre detrás.',
        intencion: 'Evitar Cc3 donde el caballo quedaría expuesto a ...d4 o ...b4.',
      },
      16: {
        narracion:
          '9.e5 es el pistoletazo de salida del Ataque de Rey Indio: expulsa al principal defensor del enroque (Cf6) y encierra al alfil negro de c8 tras su propia cadena.',
        sentido: 'Cerrar el centro para obtener libertad total de ataque en el flanco de rey.',
        amenaza: 'Desplegar Cf1, h4, Af4 y Cg5 contra un enroque privado de su caballo en f6.',
        intencion: 'Partir el tablero en dos y llegar primero al rey enemigo.',
      },
    },
  },
  {
    id: 'kia-vs-open-center',
    repertoireId: 'kings-indian-attack',
    name: 'Ruptura Lateral contra Centro Abierto',
    shortName: 'Ruptura contra Centro Abierto',
    eco: 'A00',
    character: 'Golpe c4 y e3 desmantelando el centro grande negro',
    difficulty: 'Base',
    difficultyOrder: 2,
    previewPly: 10,
    color: 'w',
    tagline: 'Enfrenta el dúo negro ...d5-...e5 socavando la cuña con c4 y e3 para desatar al alfil de g2',
    plans: {
      resumenPosicion:
        'Cuando las Negras ocupan todo el centro con 1...d5 y 2...e5, el orden paciente d3, Cf3 y O-O evita cualquier celada temprana y prepara la ruptura 6.c4. Si el negro avanza la cuña ...d4, las Blancas responden de inmediato con 7.e3, disolviendo el centro enemigo y abriendo de par en par la diagonal del alfil de g2.',
      estructuraPeones:
        'Tras 6.c4 d4 7.e3 dxe3 8.Axe3, la estructura se abre a favor del alfil de g2; las Blancas disfrutan de excelente control sobre d5 y e4 con piezas muy activas.',
      planesBlancas: [
        'Activar las piezas mayores por las columnas centrales (Te1, d4 o Cd5) explotando la fuerza de Ag2.',
        'Sostener el control sobre d4 y d5 presionando el peón negro de e5.',
        'Evitar concesiones en d3 mientras se completan las maniobras de ataque central.',
      ],
      planesNegras: [
        'Defender el peón de e5 con ...Te8 y ...Af8 o ...Ag4 buscando actividad táctica.',
        'Impedir que las Blancas ejecuten d4 abriendo aún más líneas para el alfil de g2.',
        'Vigilar la debilidad de las casillas oscuras en el flanco de dama.',
      ],
      transicionMedioJuego:
        'La cuña ...d4 ha sido neutralizada limpiamente y el alfil de g2 barre la gran diagonal, dando a las Blancas un juego fluido y lleno de opciones tácticas.',
    },
    verifiedMoves: [
      { san: 'g3', evalCp: 5 },
      { san: 'd5', evalCp: 6 },
      { san: 'Bg2', evalCp: 6 },
      { san: 'e5', evalCp: 4 },
      { san: 'd3', evalCp: 6 },
      { san: 'Nf6', evalCp: 6 },
      { san: 'Nf3', evalCp: 8 },
      { san: 'Nc6', evalCp: 8 },
      { san: 'O-O', evalCp: 10 },
      { san: 'Be7', evalCp: 10 },
      { san: 'c4', evalCp: 14 },
      { san: 'd4', evalCp: 12 },
      { san: 'e3', evalCp: 16 },
      { san: 'dxe3', evalCp: 18 },
      { san: 'Bxe3', evalCp: 20 },
      { san: 'O-O', evalCp: 18 },
      { san: 'Nc3', evalCp: 22 },
      { san: 'Re8', evalCp: 20 },
    ],
    overrides: {
      10: {
        narracion:
          '6.c4 golpea el centro negro con el rey blanco ya enrocado: obliga a las Negras a decidir entre cambiar en c4 o avanzar ...d4.',
        sentido: 'Minar la base del centro negro desde el flanco en el momento más oportuno.',
        amenaza: 'Abrir la gran diagonal del alfil de g2 con cxd5.',
        intencion: 'Demostrar que el centro grande negro es un objetivo atacable.',
      },
      12: {
        narracion:
          '7.e3 es la respuesta exacta contra la cuña ...d4: no permite que el negro consolide su espacio y abre el tablero para las piezas blancas.',
        sentido: 'Disolver de inmediato la cuña central antes de que asfixie el juego blanco.',
        amenaza: 'Recapturar en e3 o d4 abriendo la columna e y la gran diagonal.',
        intencion: 'Mantener al alfil de g2 como protagonista de la posición.',
      },
      16: {
        narracion:
          '9.Cc3 desarrolla con energía apuntando a d5 y preparando d4 para rematar la apertura del centro con ventaja de actividad.',
        sentido: 'Sumar el caballo de dama a la lucha por las casillas centrales d5 y e4.',
        amenaza: 'Avanzar d4 o saltar a d5 ganando fuerte iniciativa.',
        intencion: 'Aprovechar el desarrollo completo y la actividad de ambos alfiles.',
      },
    },
  },
  {
    id: 'kia-vs-sicilian',
    repertoireId: 'kings-indian-attack',
    name: 'Inglesa con Fianchetto y Expansión',
    shortName: 'Inglesa con Fianchetto',
    eco: 'A00',
    character: 'Tenaza c4-e4 y avalancha lateral con a3-Tb1-b4',
    difficulty: 'Base',
    difficultyOrder: 3,
    previewPly: 8,
    color: 'w',
    tagline: 'Responde a 1...c5 con la tenaza c4-e4, Cge2 y la ruptura temática b4 en el ala de dama',
    plans: {
      resumenPosicion:
        'Contra 1...c5, el fianchetto 1.g3 transpone a la poderosa variante Botvinnik de la Apertura Inglesa. Con peones en c4, d3 y e4 y el caballo desarrollado por e2, las Blancas dominan la casilla d5 con firmeza y preparan la expansión a3-Tb1-b4 para abrir el flanco de dama.',
      estructuraPeones:
        'Sistema Botvinnik (c4-d3-e4): gran control sobre d5 y flexibilidad absoluta para atacar tanto en el ala de dama (b4) como en el de rey (f4).',
      planesBlancas: [
        'Completar el plan a3, Tb1 y b4 ganando espacio y abriendo columnas en el flanco de dama.',
        'Mantener el dominio sobre la casilla clave d5 con Cc3 y el alfil de g2.',
        'Valorar también la ruptura f4 si las Negras concentran demasiadas piezas en el ala de dama.',
      ],
      planesNegras: [
        'Anticipar o responder en el ala de dama con ...Tb8, ...a6 y ...b5 buscando contrajuego.',
        'Controlar la casilla d4 con ...Cc6 y ...Ag7 evitando quedar pasivas en el centro.',
        'Vigilar la debilidad de las casillas claras tras eventuales cambios en b5.',
      ],
      transicionMedioJuego:
        'Una estructura estratégica de primer nivel donde las Blancas alternan la presión lateral de b4 con ideas de ruptura en el flanco de rey.',
    },
    verifiedMoves: [
      { san: 'g3', evalCp: 5 },
      { san: 'c5', evalCp: 6 },
      { san: 'Bg2', evalCp: 8 },
      { san: 'Nc6', evalCp: 8 },
      { san: 'c4', evalCp: 10 },
      { san: 'g6', evalCp: 10 },
      { san: 'Nc3', evalCp: 12 },
      { san: 'Bg7', evalCp: 12 },
      { san: 'd3', evalCp: 12 },
      { san: 'Nf6', evalCp: 12 },
      { san: 'e4', evalCp: 14 },
      { san: 'd6', evalCp: 14 },
      { san: 'Nge2', evalCp: 15 },
      { san: 'O-O', evalCp: 15 },
      { san: 'O-O', evalCp: 15 },
      { san: 'Rb8', evalCp: 15 },
      { san: 'a3', evalCp: 16 },
      { san: 'a6', evalCp: 15 },
    ],
    overrides: {
      10: {
        narracion:
          '6.e4 completa el triángulo Botvinnik (c4-d3-e4): fija un control férreo sobre d5 y abre juego para el caballo por e2.',
        sentido: 'Ganar espacio central y consolidar el dominio de la casilla d5.',
        amenaza: 'Preparar Cge2 seguido de f4 o expansión en el ala de dama con Tb1 y b4.',
        intencion: 'Restringir la actividad negra sin obstruir la diagonal del alfil de g2.',
      },
      12: {
        narracion:
          '7.Cge2 desarrolla el caballo manteniendo despejada la gran diagonal h1-a8 y dejando libre el peón de f2 para una futura ruptura f4.',
        sentido: 'Respetar la armonía del fianchetto de rey y la flexibilidad del ala de rey.',
        amenaza: 'Enrocar y elegir entre b4 o f4 según el despliegue enemigo.',
        intencion: 'Evitar que el caballo bloquee al alfil de g2 o quede clavado en f3.',
      },
      16: {
        narracion:
          '9.a3 anuncia la maniobra Tb1-b4, preparando el choque estratégico en el flanco de dama con la torre respaldando el avance.',
        sentido: 'Construir el apoyo necesario antes de lanzar el peón a b4.',
        amenaza: 'Ganar espacio en el flanco de dama y debilitar la base negra de c5.',
        intencion: 'Llevar la iniciativa en el flanco donde apunta la estructura blanca.',
      },
    },
  },
  {
    id: 'kia-vs-mirror',
    repertoireId: 'kings-indian-attack',
    name: 'Fianchetto Espejo y Ataque de Flanco',
    shortName: 'Fianchetto Espejo',
    eco: 'A00',
    character: 'Siciliana Cerrada simétrica con golpe f4',
    difficulty: 'Intermedio',
    difficultyOrder: 4,
    previewPly: 10,
    color: 'w',
    tagline: 'Rompe la simetría contra 1...g6 lanzando f4 con tiempo extra para abrir la columna f',
    plans: {
      resumenPosicion:
        'Ante la réplica en espejo 1...g6 y 2...Ag7, las Blancas construyen una Siciliana Cerrada muy enérgica con e4, Cc3, d3 y 6.f4. El tiempo extra permite a las Blancas abrir la columna f en condiciones favorables, activar el alfil por e3-f4 y presionar el centro negro tras las simplificaciones.',
      estructuraPeones:
        'Tras 6.f4 f5 y los cambios en f4 y e4, se abre la columna f y la diagonal del alfil de c1, creando una lucha muy viva de piezas en el centro y el ala de rey.',
      planesBlancas: [
        'Recapturar Axf4 ganando un desarrollo muy activo sobre d6 y la columna f.',
        'Sostener el centro tras ...fxe4 dxe4 y activar las torres por f1 y d1.',
        'Aprovechar la ventaja de tiempo para apoderarse de d5 o presionar el peón de d6.',
      ],
      planesNegras: [
        'Mantener el equilibrio con ...f5 y ...fxe4 evitando que el ataque blanco con f5 se cierre en su contra.',
        'Desarrollar con ...Ag4 o ...Ae6 disputando las casillas centrales d4 y e5.',
        'Evitar que el alfil blanco de f4 domine la diagonal h2-b8 sin oposición.',
      ],
      transicionMedioJuego:
        'La ruptura 6.f4 rompe la pasividad del espejo y genera un medio juego abierto donde la iniciativa blanca en el desarrollo y la columna f cobra protagonismo.',
    },
    verifiedMoves: [
      { san: 'g3', evalCp: 5 },
      { san: 'g6', evalCp: 8 },
      { san: 'Bg2', evalCp: 8 },
      { san: 'Bg7', evalCp: 8 },
      { san: 'e4', evalCp: 10 },
      { san: 'e5', evalCp: 10 },
      { san: 'Nc3', evalCp: 10 },
      { san: 'Nc6', evalCp: 10 },
      { san: 'd3', evalCp: 12 },
      { san: 'd6', evalCp: 12 },
      { san: 'f4', evalCp: 14 },
      { san: 'f5', evalCp: 12 },
      { san: 'Nf3', evalCp: 14 },
      { san: 'Nf6', evalCp: 14 },
      { san: 'O-O', evalCp: 14 },
      { san: 'O-O', evalCp: 14 },
      { san: 'Be3', evalCp: 15 },
      { san: 'exf4', evalCp: 16 },
    ],
    overrides: {
      10: {
        narracion:
          '6.f4 rompe la simetría con energía: ahora que Cc3 y d3 sostienen el centro, el avance amenaza abrir la columna f y ganar iniciativa en el ala de rey.',
        sentido: 'Aprovechar el tiempo extra para lanzar el ataque de flanco antes que el rival.',
        amenaza: 'Abrir la columna f o expandir con f5 si las Negras juegan pasivamente.',
        intencion: 'Evitar una partida plana y dictar la tensión en el flanco de rey.',
      },
      12: {
        narracion:
          '7.Cf3 desarrolla con normalidad vigilando e5 y h4, y deja listo el enroque corto para conectar la torre con el peón de f4.',
        sentido: 'Acercar el rey a la seguridad y respaldar la tensión en el centro.',
        amenaza: 'Completar el enroque y activar la torre por la columna f.',
        intencion: 'Mantener todas las piezas coordinadas antes de definir los cambios.',
      },
      16: {
        narracion:
          '9.Ae3 prepara la recaptura activa Axf4 si el negro cambia, manteniendo defendido d4 y completando el desarrollo del flanco de dama.',
        sentido: 'Desarrollar el alfil de c1 conectando las torres y vigilando f4.',
        amenaza: 'Recapturar con pieza en f4 dominando la diagonal hacia d6 y c7.',
        intencion: 'Imponer la mejor coordinación blanca tras la apertura de líneas.',
      },
    },
  },
  {
    id: 'kia-vs-slav',
    repertoireId: 'kings-indian-attack',
    name: 'Contra la Pirámide Eslava',
    shortName: 'Contra Pirámide Eslava',
    eco: 'A07',
    character: 'Ruptura limpia e4 y caza de la pareja de alfiles',
    difficulty: 'Intermedio',
    difficultyOrder: 5,
    previewPly: 10,
    color: 'w',
    tagline: 'Rompe con e4 frente a la pirámide ...c6-...d5 y cobra la pareja de alfiles con h3',
    plans: {
      resumenPosicion:
        'Contra la formación sólida eslava (...d5, ...c6, ...Ag4 y ...e6), las Blancas completan su dispositivo clásico (Ag2, Cf3, O-O, d3, Cbd2) y lanzan 7.e4. Cuando las Negras aceptan en e4 y replican ...e5, las Blancas colocan De2 y preguntan al alfil de g4 con h3 para quedarse con la pareja de alfiles y un juego posicional muy agradable.',
      estructuraPeones:
        'Estructura simétrica limpia con peones en e4 y e5, donde la pareja de alfiles blanca y la columna d abierta ofrecen presión constante sin riesgo.',
      planesBlancas: [
        'Jugar h3 forzando el cambio ...Axf3 Cxf3 para asegurar la pareja de alfiles en posición abierta.',
        'Reubicar el caballo hacia c4 o h4-f5 y activar las torres por d1 y e1.',
        'Presionar la casilla f5 y el flanco de rey aprovechando el alfil de casillas oscuras sin rival.',
      ],
      planesNegras: [
        'Completar el enroque y sostener el centro con ...Te8 y ...Dc7 evitando debilidades.',
        'Buscar puestos estables para los caballos en c5 o e6 frente a la pareja de alfiles.',
        'Evitar abrir aún más la posición mientras los alfiles blancos tengan diagonales libres.',
      ],
      transicionMedioJuego:
        'Las Blancas pasan de la apertura a un medio juego sano y técnico con ventaja duradera de la pareja de alfiles y coordinación impecable.',
    },
    verifiedMoves: [
      { san: 'g3', evalCp: 5 },
      { san: 'd5', evalCp: 6 },
      { san: 'Bg2', evalCp: 6 },
      { san: 'c6', evalCp: 10 },
      { san: 'Nf3', evalCp: 10 },
      { san: 'Nf6', evalCp: 10 },
      { san: 'O-O', evalCp: 10 },
      { san: 'Bg4', evalCp: 12 },
      { san: 'd3', evalCp: 12 },
      { san: 'e6', evalCp: 12 },
      { san: 'Nbd2', evalCp: 14 },
      { san: 'Nbd7', evalCp: 14 },
      { san: 'e4', evalCp: 16 },
      { san: 'dxe4', evalCp: 18 },
      { san: 'dxe4', evalCp: 18 },
      { san: 'e5', evalCp: 16 },
      { san: 'Qe2', evalCp: 18 },
      { san: 'Bc5', evalCp: 18 },
    ],
    overrides: {
      7: {
        narracion:
          '4...Ag4 libera el alfil de c8 antes de cerrar con ...e6, clavando al caballo de f3 para incomodar el despliegue del Ataque de Rey Indio.',
        sentido: 'Sacar el alfil fuera de la cadena de peones eslava.',
        amenaza: 'Mantener presión sobre f3 y frenar la comodidad blanca en el centro.',
        intencion: 'Conseguir un esquema sólido tipo Defensa Eslava.',
      },
      12: {
        narracion:
          '7.e4 llega con toda la formación completada: cuestiona el centro negro y prepara liberar el alfil de c1 y la dama.',
        sentido: 'Ejecutar la ruptura temática una vez enrocado el rey y apoyado e4 con Cbd2.',
        amenaza: 'Ganar espacio central o abrir la posición en favor de los alfiles blancos.',
        intencion: 'Tomar la iniciativa antes de que las Negras completen el enroque.',
      },
      16: {
        narracion:
          '9.De2 desclava el caballo de f3, despeja d1 para la torre y prepara h3 para conquistar la pareja de alfiles.',
        sentido: 'Conectar las torres y preparar la expulsión del alfil de g4.',
        amenaza: 'Jugar h3 obligando a ceder el alfil en f3 o retroceder pasivamente.',
        intencion: 'Consolidar una ventaja posicional limpia de largo alcance.',
      },
    },
  },
  {
    id: 'kia-vs-dutch',
    repertoireId: 'kings-indian-attack',
    name: 'Golpe Central contra la Holandesa',
    shortName: 'Contra la Holandesa',
    eco: 'A00',
    character: 'Ruptura inmediata e4 abriendo el centro',
    difficulty: 'Avanzado',
    difficultyOrder: 6,
    previewPly: 8,
    color: 'w',
    tagline: 'Castiga 1...f5 con el golpe central 4.e4 abriendo diagonales y dominando la casilla d5',
    plans: {
      resumenPosicion:
        'Ante la jugada arriesgada 1...f5, las Blancas responden con un plan directo y enérgico: g3, Ag2, d3 y 4.e4. El golpe central desarma el control negro sobre e4, abre el tablero mientras el rey enemigo sigue en e8 y deja a las Blancas con una gran casilla en d5 y un desarrollo muy armonioso con Cc3 y Cge2.',
      estructuraPeones:
        'Tras 4.e4 fxe4 5.dxe4 e5, las Blancas disponen de un control excelente sobre d5 y f5, con el alfil de g2 libre y el peón de a4 listo para frenar cualquier expansión negra.',
      planesBlancas: [
        'Completar el desarrollo con h3, Ae3 y Dd2, controlando firmemente la casilla d5.',
        'Aprovechar la diagonal debilitada a2-g8 y las casillas claras del campo negro.',
        'Frenar ...b5 con a4 y preparar f4 en el momento favorable para abrir la columna f.',
      ],
      planesNegras: [
        'Sostener d5 con ...c6 y ...Ae6 buscando un desarrollo sólido con ...Cbd7.',
        'Evitar concesiones en las casillas oscuras de su enroque y activar la torre por f8.',
        'Preparar ...d5 solo cuando todas las piezas respalden la ruptura central.',
      ],
      transicionMedioJuego:
        'La ruptura temprana e4 ha neutralizado el espíritu agresivo de la Holandesa, dejando a las Blancas con piezas activas y dominio claro de las casillas centrales.',
    },
    verifiedMoves: [
      { san: 'g3', evalCp: 5 },
      { san: 'f5', evalCp: 22 },
      { san: 'Bg2', evalCp: 24 },
      { san: 'Nf6', evalCp: 22 },
      { san: 'd3', evalCp: 20 },
      { san: 'd6', evalCp: 22 },
      { san: 'e4', evalCp: 28 },
      { san: 'fxe4', evalCp: 30 },
      { san: 'dxe4', evalCp: 30 },
      { san: 'e5', evalCp: 28 },
      { san: 'Nc3', evalCp: 30 },
      { san: 'Be7', evalCp: 28 },
      { san: 'Nge2', evalCp: 30 },
      { san: 'O-O', evalCp: 28 },
      { san: 'O-O', evalCp: 30 },
      { san: 'c6', evalCp: 28 },
      { san: 'a4', evalCp: 32 },
      { san: 'Be6', evalCp: 30 },
    ],
    overrides: {
      1: {
        narracion:
          '1...f5 busca llevar la partida a una Defensa Holandesa combativa, controlando e4 pero debilitando desde la jugada 1 la diagonal e8-h5 y el centro.',
        sentido: 'Luchar por el control de e4 y preparar un ataque en el flanco de rey.',
        amenaza: 'Montar un esquema Leningrado o Clásico si las Blancas juegan con lentitud.',
        intencion: 'Crear una partida asimétrica y dinámica desde el primer turno.',
      },
      6: {
        narracion:
          '4.e4 es el antídoto directo: ataca el peón de f5 y abre el centro antes de que las Negras puedan enrocar y consolidar su estructura.',
        sentido: 'Desafiar inmediatamente la debilidad creada por 1...f5.',
        amenaza: 'Ganar espacio central y abrir líneas para el alfil de g2 y la dama.',
        intencion: 'Castigar el avance prematuro del peón f con actividad central.',
      },
      12: {
        narracion:
          '7.Cge2 desarrolla con criterio posicional: deja libre el peón de f2 para un futuro f4 y mantiene despejada la gran diagonal del alfil de g2.',
        sentido: 'Conectar las piezas menores con total flexibilidad en el flanco de rey.',
        amenaza: 'Enrocar, frenar el ala de dama con a4 y dominar la casilla d5.',
        intencion: 'Conservar un centro elástico y una coordinación superior.',
      },
    },
  },
];

// ============================================================================
// NEGRAS · 5. DEFENSA INDIA DE DAMA (E12–E19)
// ============================================================================

const QUEENS_INDIAN_BLUEPRINTS: CompactLineBlueprint[] = [
  {
    id: 'qid-modern-ba6',
    repertoireId: 'queens-indian',
    name: 'Principal Moderna de Presión Lateral',
    shortName: 'Principal Moderna',
    eco: 'E15',
    character: 'Presión sobre c4 con ...Aa6 y golpe central ...d5',
    difficulty: 'Base',
    difficultyOrder: 1,
    previewPly: 8,
    color: 'b',
    tagline: 'Ataca c4 con 4...Aa6, incomoda al blanco con ...Ab4+ y golpea el centro con ...d5',
    plans: {
      resumenPosicion:
        'La línea principal moderna de la India de Dama es una joya de lógica hipermoderna: frente a 4.g3, las Negras responden 4...Aa6 atacando de inmediato el peón de c4. Tras 5.b3 Ab4+ 6.Ad2 Ae7, las Blancas han gastado tiempos recolocando su alfil de dama y las Negras contraatacan en el centro con ...c6 y ...d5.',
      estructuraPeones:
        'Estructura sumamente sana sin debilidades: los peones en b6-c6-d5-e6 blindan el centro y dejan al alfil de a6 y la torre de c8 listos para presionar c4 y preparar ...c5.',
      planesBlancas: [
        'Sostener el control de e5 y preparar la ruptura central e4 tras Cd2 y O-O.',
        'Evitar que el peón de c4 se convierta en objetivo fácil manteniendo bien coordinadas las piezas mayores.',
        'Aprovechar la ligera ventaja de espacio central si las Negras tardan en jugar ...c5.',
      ],
      planesNegras: [
        'Completar el desarrollo con ...Cxd7, ...O-O y ...Tc8 preparando la ruptura liberadora ...c5.',
        'Mantener la presión constante del alfil de a6 sobre c4 y sobre el flanco de dama blanco.',
        'Simplificar piezas menores para llevar la partida a un final donde la estructura negra brilla.',
      ],
      transicionMedioJuego:
        'Tras 9...Cfd7, las Negras despejan la diagonal de su alfil, enrocan con seguridad y alistan ...Tc8 y ...c5 para igualar con total dinamismo.',
    },
    verifiedMoves: [
      { san: 'd4', evalCp: 22 },
      { san: 'Nf6', evalCp: 22 },
      { san: 'c4', evalCp: 24 },
      { san: 'e6', evalCp: 25 },
      { san: 'Nf3', evalCp: 20 },
      { san: 'b6', evalCp: 24 },
      { san: 'g3', evalCp: 24 },
      { san: 'Ba6', evalCp: 20 },
      { san: 'b3', evalCp: 18 },
      { san: 'Bb4+', evalCp: 18 },
      { san: 'Bd2', evalCp: 18 },
      { san: 'Be7', evalCp: 20 },
      { san: 'Bg2', evalCp: 20 },
      { san: 'c6', evalCp: 20 },
      { san: 'Bc3', evalCp: 18 },
      { san: 'd5', evalCp: 18 },
      { san: 'Ne5', evalCp: 20 },
      { san: 'Nfd7', evalCp: 16 },
    ],
    overrides: {
      5: {
        narracion:
          '3...b6 es la firma de la Defensa India de Dama: prepara activar el alfil de c8 por b7 o a6 para controlar la casilla vital e4 y evitar el centro ideal blanco.',
        sentido: 'Liberar el alfil de dama por el flanco y luchar por el control de e4 con piezas.',
        amenaza: 'Impedir la expansión libre e4 y someter c4 a presión constante.',
        intencion: 'Conseguir una estructura sana y piezas armoniosas sin ceder el centro.',
      },
      7: {
        narracion:
          '4...Aa6 es el golpe moderno: en vez de disputar pasivamente la gran diagonal desde b7, ataca directamente el peón indefenso de c4 obligando a concesiones.',
        sentido: 'Presionar la base c4 antes de que el alfil blanco llegue a g2.',
        amenaza: 'Obligar a defender c4 con b3, Da4 o Cbd2 alterando la coordinación blanca.',
        intencion: 'Sumar pequeñas ventajas posicionales que se acumulan en el medio juego.',
      },
      15: {
        narracion:
          '8...d5 golpea el centro en el momento oportuno, sosteniendo el espacio y preparando la ruptura posterior ...c5 con toda la estructura intacta.',
        sentido: 'Reclamar influencia central respaldada por ...c6.',
        amenaza: 'Presionar c4 con ...dxc4 o preparar ...Tc8 y ...c5.',
        intencion: 'Impedir que las Blancas organicen e4 con comodidad.',
      },
    },
  },
  {
    id: 'qid-classical-bb7',
    repertoireId: 'queens-indian',
    name: 'India de Dama Clásica',
    shortName: 'Clásica por la Gran Diagonal',
    eco: 'E18',
    character: 'Duelo de fianchettos y control férreo de e4 con ...Ce4 y ...f5',
    difficulty: 'Base',
    difficultyOrder: 2,
    previewPly: 10,
    color: 'b',
    tagline: 'Planta el alfil en b7, salta con ...Ce4 y afianza el dominio de e4 con ...f5 y ...Af6',
    plans: {
      resumenPosicion:
        'En la línea clásica 4.g3 Ab7, el alfil negro se enfrenta cara a cara al alfil blanco de g2. Cuando las Blancas juegan 7.Cc3 amenazando e4, las Negras responden con la maniobra precisa 7...Ce4!, cambian en c3 y consolidan el control absoluto de la casilla e4 mediante 9...f5 y ...Af6.',
      estructuraPeones:
        'Estructura tipo Holandesa mejorada para las Negras: los peones en b6-e6-f5 y la batería ...Ab7-...Af6 sujetan la casilla e4 e impiden que las Blancas rompan con facilidad.',
      planesBlancas: [
        'Completar el desarrollo con b3, Ab2 y Tad1 preparando d5 o e4 bien respaldado.',
        'Evitar el cambio prematuro del alfil de g2 si debilita las casillas claras del flanco de rey.',
        'Presionar sobre el punto e6 si las Negras debilitan su centro al avanzar ...f5.',
      ],
      planesNegras: [
        'Colocar el alfil en f6 para presionar c3 y neutralizar la gran diagonal blanca.',
        'Desarrollar con ...d6, ...Cd7 y ...De7 manteniendo bajo llave la casilla e4.',
        'Buscar contrajuego dinámico con ...e5 o presión sobre el peón de c4.',
      ],
      transicionMedioJuego:
        'Con ...Ce4 y ...f5, las Negras cumplen al pie de la letra la regla de oro de la India de Dama: e4 queda bajo control negro y el alfil de b7 domina la diagonal.',
    },
    verifiedMoves: [
      { san: 'd4', evalCp: 22 },
      { san: 'Nf6', evalCp: 22 },
      { san: 'c4', evalCp: 24 },
      { san: 'e6', evalCp: 25 },
      { san: 'Nf3', evalCp: 20 },
      { san: 'b6', evalCp: 24 },
      { san: 'g3', evalCp: 24 },
      { san: 'Bb7', evalCp: 26 },
      { san: 'Bg2', evalCp: 25 },
      { san: 'Be7', evalCp: 24 },
      { san: 'O-O', evalCp: 24 },
      { san: 'O-O', evalCp: 24 },
      { san: 'Nc3', evalCp: 25 },
      { san: 'Ne4', evalCp: 22 },
      { san: 'Qc2', evalCp: 22 },
      { san: 'Nxc3', evalCp: 20 },
      { san: 'Qxc3', evalCp: 20 },
      { san: 'f5', evalCp: 18 },
    ],
    overrides: {
      7: {
        narracion:
          '4...Ab7 desarrolla el alfil por la gran diagonal clásica h1-a8 para vigilar e4 directamente y disputar la influencia central al futuro Ag2.',
        sentido: 'Posicionar la pieza estrella de la defensa mirando al corazón del tablero.',
        amenaza: 'Frenar la expansión blanca e4 mediante la coordinación de Ab7 y Cf6.',
        intencion: 'Mantener un desarrollo rápido y limpio hacia el enroque corto.',
      },
      13: {
        narracion:
          '7...Ce4! es la réplica temática obligada frente a 7.Cc3: corta de raíz la amenaza 8.e4 y busca aliviar espacio cambiando el par de caballos.',
        sentido: 'Impedir la formación del centro ideal blanco tomando la casilla e4.',
        amenaza: 'Simplificar en c3 y consolidar la estructura con ...f5 y ...Af6.',
        intencion: 'Evitar quedar pasivas ante el avance e4.',
      },
      17: {
        narracion:
          '9...f5 refuerza el control de e4, frena cualquier intento de ruptura blanca en el centro y prepara ...Af6 presionando directamente la gran diagonal.',
        sentido: 'Sellar la casilla e4 y ganar espacio útil en el flanco de rey.',
        amenaza: 'Activar ...Af6, ...d6 y ...Cd7 con una coordinación excelente.',
        intencion: 'Convertir el control de casillas claras en una ventaja estratégica estable.',
      },
    },
  },
  {
    id: 'qid-petrosian',
    repertoireId: 'queens-indian',
    name: 'Contra el Sistema Petrosian',
    shortName: 'Sistema Petrosian',
    eco: 'E12',
    character: 'Golpe central inmediato ...d5 frente a la profilaxis a3',
    difficulty: 'Base',
    difficultyOrder: 3,
    previewPly: 8,
    color: 'b',
    tagline: 'Responde a 4.a3 y 5.Cc3 golpeando el centro con 5...d5 para frenar el avance d5-e4 blanco',
    plans: {
      resumenPosicion:
        'Con 4.a3, Tigran Petrosian impide cualquier jaque o clavada en b4 para preparar Cc3 y e4 sin molestias. La respuesta negra más precisa es inmediata: 5...d5! Tras cxd5 Cxd5, el caballo negro centralizado castiga cualquier 7.e4 prematuro (que perdería un peón tras ...Cxc3 bxc3 Axe4), y tras 7.e3 las Negras enrocan y preparan ...c5.',
      estructuraPeones:
        'Estructura sana con un bloque sólido c6-e6; una vez que las Blancas logren jugar e4, las Negras cambian ...Cxc3 y rompen con ...c5, atacando directamente el centro blanco.',
      planesBlancas: [
        'Completar el enroque corto y preparar e4 con seguridad (tras Ad3 y O-O).',
        'Construir un centro fuerte con e4 y aprovechar el espacio tras ...Cxc3 bxc3.',
        'Lanzar iniciativa en el flanco de rey aprovechando los alfiles activos.',
      ],
      planesNegras: [
        'Desarrollar con ...Cd7, cambiar en c3 cuando venga e4 y golpear el centro con ...c5.',
        'Aprovechar la fuerza del alfil de b7 mirando a e4 y las debilidades en c3 y d4.',
        'Mantener piezas activas por la columna c evitando quedar pasivas en defensa.',
      ],
      transicionMedioJuego:
        'El oportuno golpe 5...d5 evita que el blanco construya un rodillo central gratis y garantiza a las Negras una lucha dinámica con ...c5 contra el centro enemigo.',
    },
    verifiedMoves: [
      { san: 'd4', evalCp: 22 },
      { san: 'Nf6', evalCp: 22 },
      { san: 'c4', evalCp: 24 },
      { san: 'e6', evalCp: 25 },
      { san: 'Nf3', evalCp: 20 },
      { san: 'b6', evalCp: 24 },
      { san: 'a3', evalCp: 24 },
      { san: 'Bb7', evalCp: 22 },
      { san: 'Nc3', evalCp: 24 },
      { san: 'd5', evalCp: 18 },
      { san: 'cxd5', evalCp: 18 },
      { san: 'Nxd5', evalCp: 18 },
      { san: 'e3', evalCp: 16 },
      { san: 'Be7', evalCp: 18 },
      { san: 'Bb5+', evalCp: 20 },
      { san: 'c6', evalCp: 18 },
      { san: 'Bd3', evalCp: 18 },
      { san: 'O-O', evalCp: 18 },
    ],
    overrides: {
      6: {
        narracion:
          '4.a3 (Sistema Petrosian) es pura profilaxis: quita la casilla b4 al alfil negro y prepara Cc3 y e4 sin sufrir clavadas.',
        sentido: 'Evitar ...Ab4 antes de desplegar el caballo de dama a c3.',
        amenaza: 'Jugar Cc3, d5 y e4 logrando una gran ventaja de espacio.',
        intencion: 'Tomar el centro con peones aprovechando el tiempo gastado en ...b6.',
      },
      9: {
        narracion:
          '5...d5! es el golpe oportuno obligatorio: impide que las Blancas cierren con d5 y ocupen e4 gratis, abriendo una batalla activa en el centro.',
        sentido: 'Desafiar el centro antes de que el blanco complete su plan expansivo.',
        amenaza: 'Recapturar en d5 con el caballo dominando c3 y vigilando e4.',
        intencion: 'Mantener despejada la diagonal del alfil de b7 sobre e4.',
      },
      11: {
        narracion:
          '6...Cxd5 centraliza el caballo y tiende una celada clásica: ahora 7.e4?? pierde un peón limpio tras 7...Cxc3 8.bxc3 Axe4.',
        sentido: 'Mantener abierta la gran diagonal del alfil de b7 hacia el centro blanco.',
        amenaza: 'Castigar e4 prematuro y preparar ...Ae7, ...O-O y ...c5.',
        intencion: 'Garantizar un juego de piezas dinámico y sin debilidades.',
      },
    },
  },
  {
    id: 'qid-quiet-e3',
    repertoireId: 'queens-indian',
    name: 'Contra el Esquema Tranquilo sin Fianchetto',
    shortName: 'Esquema Tranquilo',
    eco: 'E14',
    character: 'Ruptura clásica ...d5 y ...c5 con desarrollo simétrico',
    difficulty: 'Intermedio',
    difficultyOrder: 4,
    previewPly: 8,
    color: 'b',
    tagline: 'Contesta a 4.e3 con desarrollo clásico, golpe ...d5 y ruptura puntual ...c5',
    plans: {
      resumenPosicion:
        'Cuando las Blancas renuncian al fianchetto de rey y eligen el esquema tranquilo 4.e3 y 5.Ad3, buscan una posición clásica con b3, Ab2 y Cbd2. Las Negras responden sin complicaciones: ...Ab7, ...d5, ...Ae7, ...O-O, ...Cbd7 y la ruptura liberadora 9...c5, logrando una posición completamente igualada y llena de vida.',
      estructuraPeones:
        'Estructura de peones colgantes o aislados en potencia tras ...c5: las Negras ganan columnas abiertas para sus torres y excelentes diagonales para ambos alfiles.',
      planesBlancas: [
        'Mantener la tensión central con Tc1 y De2 esperando el momento óptimo para cxd5 o e4.',
        'Atacar el flanco de rey si las Negras permiten que el caballo blanco se instale en e5.',
        'Presionar los posibles peones colgantes en c5 y d5 si se producen simplificaciones.',
      ],
      planesNegras: [
        'Completar el desarrollo con ...Tc8, ...Dc7 o ...cxd4 igualando plenamente en el centro.',
        'Activar el alfil de b7 sobre la gran diagonal una vez abierta la tensión c5-d4.',
        'Vigilar la casilla e5 y preparar ...Ce4 cuando convenga simplificar.',
      ],
      transicionMedioJuego:
        'Con 9...c5 ya ejecutado y todas las piezas menores desarrolladas, las Negras disfrutan de una igualdad cómoda y múltiples opciones de contrajuego en el centro.',
    },
    verifiedMoves: [
      { san: 'd4', evalCp: 22 },
      { san: 'Nf6', evalCp: 22 },
      { san: 'c4', evalCp: 24 },
      { san: 'e6', evalCp: 25 },
      { san: 'Nf3', evalCp: 20 },
      { san: 'b6', evalCp: 24 },
      { san: 'e3', evalCp: 16 },
      { san: 'Bb7', evalCp: 15 },
      { san: 'Bd3', evalCp: 14 },
      { san: 'd5', evalCp: 12 },
      { san: 'O-O', evalCp: 12 },
      { san: 'Be7', evalCp: 12 },
      { san: 'b3', evalCp: 12 },
      { san: 'O-O', evalCp: 10 },
      { san: 'Bb2', evalCp: 10 },
      { san: 'Nbd7', evalCp: 10 },
      { san: 'Nbd2', evalCp: 10 },
      { san: 'c5', evalCp: 8 },
    ],
    overrides: {
      9: {
        narracion:
          '5...d5 ocupa su parte del centro en cuanto las Blancas eligen el tranquilo 4.e3, dejando lista la estructura sana para preparar ...c5.',
        sentido: 'Establecer una presencia central firme sin bloquear al alfil de b7.',
        amenaza: 'Continuar con ...Ae7, ...O-O, ...Cbd7 y ...c5 con plena igualdad.',
        intencion: 'Neutralizar el alfil de d3 y disputar el centro de igual a igual.',
      },
      15: {
        narracion:
          '8...Cbd7 desarrolla el caballo sin tapar la gran diagonal del alfil de b7 y respalda directamente la inminente ruptura ...c5.',
        sentido: 'Coordinar caballo y alfil respetando la diagonal a8-h1.',
        amenaza: 'Ejecutar ...c5 abriendo líneas para el alfil de b7 y la torre de c8.',
        intencion: 'Completar el desarrollo armónico antes de abrir la tensión.',
      },
      17: {
        narracion:
          '9...c5 completa el plan negro de la apertura: desafía d4, libera el alfil de b7 y prepara ...Tc8 en una posición clásica totalmente equilibrada.',
        sentido: 'Lanzar el contragolpe central típico con todas las piezas desarrolladas.',
        amenaza: 'Activar ...Tc8 y disputar el centro con piezas perfectamente coordinadas.',
        intencion: 'Evitar cualquier pasividad y abrir la gran diagonal a favor de las Negras.',
      },
    },
  },
  {
    id: 'qid-nc3-bg5',
    repertoireId: 'queens-indian',
    name: 'Contra Presión con Clavada de Dama',
    shortName: 'Contra Clavada de Dama',
    eco: 'E12',
    character: 'Ruptura de la clavada con ...h6 y flexibilidad ...d6-...Cbd7',
    difficulty: 'Intermedio',
    difficultyOrder: 5,
    previewPly: 8,
    color: 'b',
    tagline: 'Interroga al alfil de g5 con ...h6, enroca seguro y prepara la ruptura ...c5 o ...e5',
    plans: {
      resumenPosicion:
        'Con 4.Cc3 y 5.Ag5, las Blancas buscan presionar directamente al caballo de f6 y preparar e4. Las Negras responden con la receta más sólida y flexible: 5...h6 empujando el alfil a h4, 6...Ae7 neutralizando la clavada, enroque rápido y el esquema compacto ...d6-...Cbd7 preparando ...c5 o ...e5.',
      estructuraPeones:
        'Estructura tipo Erizo o India de Dama flexible con ...b6-...d6-...e6: sin debilidades estructurales y con dos rupturas preparadas (...c5 y ...e5) para contraatacar.',
      planesBlancas: [
        'Completar el desarrollo con O-O y preparar e4 intentando ganar espacio en el centro.',
        'Mantener la presión en la columna c con Tc1 y vigilar la ruptura liberadora ...c5.',
        'Valorar el avance d5 solo cuando las piezas negras estén descoordinadas.',
      ],
      planesNegras: [
        'Golpear el centro con ...c5 en la jugada 10 o maniobrar con ...Ce4 cambiando piezas.',
        'Aprovechar la seguridad del rey tras ...O-O y la flexibilidad del esquema ...d6-...Cbd7.',
        'Activar el alfil de b7 sobre la gran diagonal en cuanto se abra la tensión central.',
      ],
      transicionMedioJuego:
        'Con el rey a salvo y la clavada neutralizada, las Negras golpean con ...c5 o ...Ce4 y alcanzan un medio juego rico y completamente jugable.',
    },
    verifiedMoves: [
      { san: 'd4', evalCp: 22 },
      { san: 'Nf6', evalCp: 22 },
      { san: 'c4', evalCp: 24 },
      { san: 'e6', evalCp: 25 },
      { san: 'Nf3', evalCp: 20 },
      { san: 'b6', evalCp: 24 },
      { san: 'Nc3', evalCp: 22 },
      { san: 'Bb7', evalCp: 20 },
      { san: 'Bg5', evalCp: 22 },
      { san: 'h6', evalCp: 20 },
      { san: 'Bh4', evalCp: 20 },
      { san: 'Be7', evalCp: 18 },
      { san: 'e3', evalCp: 18 },
      { san: 'O-O', evalCp: 16 },
      { san: 'Rc1', evalCp: 18 },
      { san: 'd6', evalCp: 18 },
      { san: 'Bd3', evalCp: 18 },
      { san: 'Nbd7', evalCp: 16 },
    ],
    overrides: {
      9: {
        narracion:
          '5...h6 pregunta de inmediato al alfil de g5 y crea la opción futura de romper la clavada con ...g5 si alguna vez resulta tácticamente necesario.',
        sentido: 'Forzar al alfil a definirse y ganar espacio útil alrededor del enroque.',
        amenaza: 'Desclavar el caballo con ...Ae7 y preparar ...Ce4 o ...c5.',
        intencion: 'Quitar comodidad a la clavada blanca desde el primer momento.',
      },
      15: {
        narracion:
          '8...d6 adopta un dispositivo elástico que controla e5, sostiene c5 y evita que el caballo de f6 quede sobrecargado.',
        sentido: 'Preparar ...Cbd7 y la ruptura ...c5 o ...e5 con máxima solidez.',
        amenaza: 'Golpear el centro con ...c5 abriendo la diagonal del alfil de b7.',
        intencion: 'Mantener la posición libre de objetivos antes de contraatacar.',
      },
      17: {
        narracion:
          '9...Cbd7 completa el desarrollo de las piezas menores sin tapar al alfil de b7 y deja lista la ruptura inmediata 10...c5.',
        sentido: 'Apoyar tanto ...c5 como ...e5 con todas las piezas menores activas.',
        amenaza: 'Disputar el centro con 10...c5 logrando un juego muy dinámico.',
        intencion: 'Conectar las torres y pasar a la fase activa del medio juego.',
      },
    },
  },
  {
    id: 'qid-bf4',
    repertoireId: 'queens-indian',
    name: 'Contra el Alfil de Dama Activo',
    shortName: 'Contra Alfil en Flanco',
    eco: 'E12',
    character: 'Simplificación central ...d5 y actividad de dama en d5',
    difficulty: 'Avanzado',
    difficultyOrder: 6,
    previewPly: 8,
    color: 'b',
    tagline: 'Enfrenta 4.Af4 con ...Ab7, ...d5 y simplificación en d5 para abrir paso a ...c5',
    plans: {
      resumenPosicion:
        'Al desarrollar 4.Af4, las Blancas sacan el alfil fuera de la cadena antes de jugar e3, evitando la pasividad del esquema tranquilo. Las Negras contestan con energía y precisión: ...Ab7, ...Ae7, ...O-O y el golpe central 7...d5! Tras los cambios en d5, la dama negra se centraliza brevemente en d5 preparando ...c5 con gran actividad.',
      estructuraPeones:
        'Estructura despejada tras cxd5 Cxd5 Cxd5 Dxd5: sin peón blanco en c4, las Negras preparan ...c5 para abrir la gran diagonal a8-h1 y presionar el flanco de dama blanco.',
      planesBlancas: [
        'Enrocar y buscar actividad con Tc1 o e4 ganando tiempo sobre la dama centralizada.',
        'Evitar concesiones en la casilla g2 mientras la dama negra y el alfil de b7 comparten diagonal.',
        'Presionar la columna c si las Negras avanzan ...c5 sin respaldo suficiente.',
      ],
      planesNegras: [
        'Ejecutar ...c5 aprovechando la presión combinada de Dd5 y Ab7 sobre g2 y el centro.',
        'Desarrollar el caballo de dama por c6 o d7 y llevar las torres a c8 y d8.',
        'Cambiar piezas activas si conviene, manteniendo una estructura impecable para el final.',
      ],
      transicionMedioJuego:
        'La centralización temporal 9...Dxd5 prepara 10...c5 con gran fluidez, neutralizando la actividad inicial del alfil blanco de f4.',
    },
    verifiedMoves: [
      { san: 'd4', evalCp: 22 },
      { san: 'Nf6', evalCp: 22 },
      { san: 'c4', evalCp: 24 },
      { san: 'e6', evalCp: 25 },
      { san: 'Nf3', evalCp: 20 },
      { san: 'b6', evalCp: 24 },
      { san: 'Bf4', evalCp: 18 },
      { san: 'Bb7', evalCp: 16 },
      { san: 'e3', evalCp: 16 },
      { san: 'Be7', evalCp: 16 },
      { san: 'Nc3', evalCp: 16 },
      { san: 'O-O', evalCp: 14 },
      { san: 'Bd3', evalCp: 14 },
      { san: 'd5', evalCp: 12 },
      { san: 'cxd5', evalCp: 12 },
      { san: 'Nxd5', evalCp: 12 },
      { san: 'Nxd5', evalCp: 10 },
      { san: 'Qxd5', evalCp: 10 },
    ],
    overrides: {
      6: {
        narracion:
          '4.Af4 desarrolla el alfil de dama a una diagonal activa estilo Londres antes de cerrar con e3, vigilando c7 y e5.',
        sentido: 'Evitar encerrar el alfil de c1 y controlar la casilla e5.',
        amenaza: 'Completar el desarrollo con e3, Ad3 y O-O con buena coordinación.',
        intencion: 'Presionar el centro sin ceder tiempo en fianchettos.',
      },
      13: {
        narracion:
          '7...d5! golpea el centro una vez completado el enroque negro, aprovechando que el alfil blanco de f4 no defiende la diagonal hacia d5.',
        sentido: 'Reclamar espacio central y preparar la simplificación favorable en d5.',
        amenaza: 'Igualar cómodamente con ...c5 o ...Cxd5 tras los cambios.',
        intencion: 'Impedir que las Blancas lancen e4 con ventaja de desarrollo.',
      },
      17: {
        narracion:
          '9...Dxd5 recaptura con la dama formando una batería punzante junto al alfil de b7 sobre g2 y preparando la ruptura liberadora 10...c5.',
        sentido: 'Mantener la máxima actividad de piezas en el centro sin estorbar a ...c5.',
        amenaza: 'Jugar 10...c5 y ...Cc6 logrando igualdad plena y presión sobre la gran diagonal.',
        intencion: 'Explotar que el alfil de f4 dejó desprotegido el flanco de dama blanco.',
      },
    },
  },
];

// ============================================================================
// NEGRAS · 6. DEFENSA MODERNA (B06)
// ============================================================================

const MODERN_BLUEPRINTS: CompactLineBlueprint[] = [
  {
    id: 'mod-tiger-150',
    repertoireId: 'modern',
    name: 'Sistema del Tigre contra el Ataque 150',
    shortName: 'El Tigre contra el Ataque 150',
    eco: 'B06',
    character: 'Contraataque rápido ...a6-...b5-...c5 retrasando el enroque',
    difficulty: 'Base',
    difficultyOrder: 1,
    previewPly: 10,
    color: 'b',
    tagline: 'Retrasa ...Cf6 y el enroque para lanzar ...a6, ...b5, ...Ab7 y ...c5 contra el rey blanco en c1',
    plans: {
      resumenPosicion:
        'Esta es la línea insignia de la Defensa Moderna contemporánea, bautizada como el Sistema del Tigre. Ante el agresivo Ataque 150 (Ae3, Dd2, O-O-O), las Negras NO enrocan corto ni desarrollan el caballo a f6: expanden primero con ...a6, ...b5, ...Ab7, ...Cd7 y ...Tc8, frenan el flanco de rey con ...h5 y golpean la base del centro y al rey enemigo con ...c5.',
      estructuraPeones:
        'Estructura hipermoderna muy elástica: ...g6-...d6-...a6-...b5-...h5 mantiene el rey negro flexible en e8 mientras el alfil de g7 y la ruptura ...c5 bombardean el enroque largo blanco.',
      planesBlancas: [
        'Completar el ataque en el flanco de rey con Cg5, Ae2 y g4 buscando abrir columnas.',
        'Sostener el centro d4-e4 y el punto c2 frente a la presión de ...Tc8 y ...c5.',
        'Evitar que el contraataque ...b4 y ...c5 abra la columna c directamente sobre el rey en c1.',
      ],
      planesNegras: [
        'Ejecutar 10...c5 atacando la base d4 y abriendo la columna c contra el rey blanco.',
        'Conservar el alfil de g7 y frenar h5 con ...h5, dejando al rey negro en e8 o eligiendo su refugio más tarde.',
        'Sumar presión con ...Da5 o ...b4 desalojando al caballo defensor de c3.',
      ],
      transicionMedioJuego:
        'Mientras las Blancas atacan un flanco de rey donde todavía no hay rey, las Negras llegan primero contra un objetivo real en c1 con ...Tc8 y ...c5.',
    },
    verifiedMoves: [
      { san: 'e4', evalCp: 22 },
      { san: 'g6', evalCp: 35 },
      { san: 'd4', evalCp: 35 },
      { san: 'Bg7', evalCp: 35 },
      { san: 'Nc3', evalCp: 36 },
      { san: 'd6', evalCp: 35 },
      { san: 'Be3', evalCp: 34 },
      { san: 'a6', evalCp: 32 },
      { san: 'Qd2', evalCp: 34 },
      { san: 'b5', evalCp: 30 },
      { san: 'O-O-O', evalCp: 28 },
      { san: 'Bb7', evalCp: 26 },
      { san: 'f3', evalCp: 28 },
      { san: 'Nd7', evalCp: 25 },
      { san: 'h4', evalCp: 26 },
      { san: 'h5', evalCp: 24 },
      { san: 'Nh3', evalCp: 24 },
      { san: 'Rc8', evalCp: 22 },
    ],
    overrides: {
      1: {
        narracion:
          '1...g6 inaugura la Defensa Moderna (Robatsch): fianchetta el alfil a g7 primero y retrasa el desarrollo del caballo de rey para esquivar ataques teóricos de la Pirc.',
        sentido: 'Preparar el fianchetto en g7 manteniendo máxima flexibilidad estructural.',
        amenaza: 'Presionar d4 desde la gran diagonal y responder según el despliegue blanco.',
        intencion: 'Invitar al blanco a definir su centro para golpearlo en el momento justo.',
      },
      7: {
        narracion:
          '4...a6 inicia el Sistema del Tigre: sostiene la futura expansión ...b5, vigila b5 y retrasa ...Cf6 para que el ataque blanco con e5 o Ah6 golpee el aire.',
        sentido: 'Preparar el contraataque inmediato en el ala de dama antes de comprometer el rey.',
        amenaza: 'Expandir con ...b5, ...Ab7 y ...c5 justo hacia donde el blanco quiere enrocar.',
        intencion: 'Adelantarse en la carrera de ataques laterales.',
      },
      15: {
        narracion:
          '8...h5 frena en seco la avalancha h4-h5 blanca, manteniendo cerrado el flanco de rey mientras las Negras preparan ...Tc8 y ...c5 sobre c1.',
        sentido: 'Bloquear el ataque blanco en el ala de rey sin haber enrocado todavía.',
        amenaza: 'Abrir la columna c con ...Tc8 y ...c5 contra el rey blanco enrocado largo.',
        intencion: 'Ganar tiempos decisivos en el flanco de dama.',
      },
    },
  },
  {
    id: 'mod-austrian-tiger',
    repertoireId: 'modern',
    name: 'El Tigre contra el Ataque Austriaco',
    shortName: 'Contra el Ataque Austriaco',
    eco: 'B06',
    character: 'Contraataque rápido ...a6-...b5-...c5 contra el trío de peones',
    difficulty: 'Base',
    difficultyOrder: 2,
    previewPly: 10,
    color: 'b',
    tagline: 'Sin caballo en f6 que expulsar, golpea el centro agresivo 4.f4 con ...a6, ...b5, ...Ab7 y ...c5',
    plans: {
      resumenPosicion:
        'Contra el ambicioso Ataque Austriaco (4.f4), la gran ventaja de la Moderna frente a la Pirc queda a la vista: como el caballo negro todavía no está en f6, el avance 8.e5 no gana tiempo sobre ninguna pieza. Las Negras expanden con ...a6, ...b5, ...Ab7 y ...Cd7 y golpean el centro blanco de lleno con 8...c5.',
      estructuraPeones:
        'El gran centro blanco d4-e5-f4 queda bajo fuego cruzado de ...c5, el alfil de b7 y el alfil de g7; si se abre el centro, el rey blanco y las casillas oscuras sufren presión.',
      planesBlancas: [
        'Sostener el centro tras 8...c5 con Ae4 o dxc5 intentando aprovechar su ventaja de espacio.',
        'Lanzar ataque en el flanco de rey con f5 o Cg5 si las Negras descuidan el desarrollo.',
        'Mantener bien defendido el peón de d4 frente a los dos alfiles negros en fianchetto.',
      ],
      planesNegras: [
        'Golpear el centro con 8...c5 abriendo las diagonales de ambos alfiles (b7 y g7).',
        'Desarrollar el caballo de g8 por e7 o h6 hacia f5 o d5 según se definan los peones.',
        'Mantener al rey seguro y explotar las debilidades dejadas por el avance 4.f4.',
      ],
      transicionMedioJuego:
        'El doble fianchetto negro apunta directamente al corazón del centro blanco, convirtiendo el agresivo trío d4-e4-f4 en un objetivo táctico muy vulnerable.',
    },
    verifiedMoves: [
      { san: 'e4', evalCp: 22 },
      { san: 'g6', evalCp: 35 },
      { san: 'd4', evalCp: 35 },
      { san: 'Bg7', evalCp: 35 },
      { san: 'Nc3', evalCp: 36 },
      { san: 'd6', evalCp: 35 },
      { san: 'f4', evalCp: 34 },
      { san: 'a6', evalCp: 32 },
      { san: 'Nf3', evalCp: 32 },
      { san: 'b5', evalCp: 28 },
      { san: 'Bd3', evalCp: 28 },
      { san: 'Bb7', evalCp: 26 },
      { san: 'O-O', evalCp: 26 },
      { san: 'Nd7', evalCp: 24 },
      { san: 'e5', evalCp: 22 },
      { san: 'c5', evalCp: 18 },
    ],
    overrides: {
      6: {
        narracion:
          '4.f4 plantea el Ataque Austriaco: el trío de peones d4-e4-f4 busca aplastar el centro y lanzar una ofensiva directa.',
        sentido: 'Ganar espacio máximo y preparar el empuje e5 o f5.',
        amenaza: 'Abrir líneas contra el rey negro si este se queda pasivo.',
        intencion: 'Castigar la moderación inicial de las Negras con juego agresivo.',
      },
      11: {
        narracion:
          '6...Ab7 completa el doble fianchetto del Tigre: desde b7 el alfil presiona e4 y prepara el golpe demoledor ...c5 contra la base d4.',
        sentido: 'Activar el segundo alfil sobre la gran diagonal apuntando al centro blanco.',
        amenaza: 'Aumentar la presión sobre e4 y d4 tras ...Cd7 y ...c5.',
        intencion: 'Demostrar que el centro grande blanco necesita defensa constante.',
      },
      15: {
        narracion:
          '8...c5! es el contragolpe clave: aprovecha que 8.e5 no expulsó a ningún caballo de f6 para dinamitar la base d4 mientras ambos alfiles negros barren el tablero.',
        sentido: 'Desmantelar el centro blanco justo cuando avanza e5.',
        amenaza: 'Ganar el centro tras ...cxd4 y activar el alfil de g7 sin obstáculos.',
        intencion: 'Transformar la ventaja espacial blanca en debilidades concretas.',
      },
    },
  },
  {
    id: 'mod-averbakh',
    repertoireId: 'modern',
    name: 'Contra la Variante Averbakh',
    shortName: 'Contra Variante Averbakh',
    eco: 'B06',
    character: 'Centro cerrado tipo India de Rey y ruptura ...f5',
    difficulty: 'Intermedio',
    difficultyOrder: 3,
    previewPly: 10,
    color: 'b',
    tagline: 'Provoca el cierre d5 frente a 3.c4 y desata un contragolpe clásico en el flanco de rey con ...f5',
    plans: {
      resumenPosicion:
        'Con 3.c4 las Blancas construyen el gran centro Averbakh (c4-d4-e4). Las Negras responden con la tenaza ...Cc6 y ...e5: al forzar el cierre 6.d5, el alfil de g7 parece encerrado, pero las Negras responden al agresivo avance blanco g4-g5 apartando el caballo a h5 y lanzando la ruptura temática 9...f5! para abrir líneas en el flanco de rey.',
      estructuraPeones:
        'Centro bloqueado d5-e4 contra d6-e5 al estilo de la India de Rey: tras 7.g4 Cf6 8.g5 Ch5, el golpe 9...f5 cuestiona de inmediato la sobreextensión blanca.',
      planesBlancas: [
        'Consolidar el flanco de rey y contraatacar en el flanco de dama con c5 tras completar el desarrollo.',
        'Evitar que ...f4 atrape piezas o abra columnas sobre un rey blanco aún sin enrocar.',
        'Controlar la casilla f4 con Cge2 y Dd2-O-O-O.',
      ],
      planesNegras: [
        'Presionar el flanco de rey sobreextendido con 9...f5, ...f4 o ...fxe4 y el caballo de h5 mirando a f4.',
        'Enrocar corto y aprovechar la columna f y las casillas oscuras debilitadas por g4-g5.',
        'Reubicar el caballo de e7 hacia f5 o c8-b6 según se abra el tablero.',
      ],
      transicionMedioJuego:
        'La agresiva expansión blanca g4-g5 encuentra una réplica inmediata con 9...f5, abriendo una batalla táctica vibrante donde el caballo en h5 y la torre de f8 brillan.',
    },
    verifiedMoves: [
      { san: 'e4', evalCp: 22 },
      { san: 'g6', evalCp: 35 },
      { san: 'd4', evalCp: 35 },
      { san: 'Bg7', evalCp: 35 },
      { san: 'c4', evalCp: 36 },
      { san: 'd6', evalCp: 34 },
      { san: 'Nc3', evalCp: 35 },
      { san: 'Nc6', evalCp: 34 },
      { san: 'Be3', evalCp: 32 },
      { san: 'e5', evalCp: 30 },
      { san: 'd5', evalCp: 30 },
      { san: 'Nce7', evalCp: 28 },
      { san: 'g4', evalCp: 26 },
      { san: 'Nf6', evalCp: 24 },
      { san: 'g5', evalCp: 22 },
      { san: 'Nh5', evalCp: 20 },
      { san: 'Nge2', evalCp: 20 },
      { san: 'f5', evalCp: 16 },
    ],
    overrides: {
      9: {
        narracion:
          '5...e5 golpea el centro en el momento exacto: presiona d4 junto a ...Cc6 y ...Ag7 y obliga a las Blancas a definir la estructura con 6.d5.',
        sentido: 'Fijar el centro para pasar a los planes de contragolpe tipo India de Rey.',
        amenaza: 'Ganar el peón de d4 si las Blancas no cierran o defienden.',
        intencion: 'Preparar el reagrupamiento ...Cce7 y la ruptura ...f5.',
      },
      15: {
        narracion:
          '8...Ch5 esquiva la expulsión g5 ocupando una casilla ideal: desde h5 vigila f4, despeja el avance del peón f y frena el ataque blanco.',
        sentido: 'Recolocar el caballo apuntando a las casillas débiles dejadas por g4-g5.',
        amenaza: 'Lanzar ...f5 de inmediato y saltar a f4 si las Blancas se descuidan.',
        intencion: 'Convertir el empuje agresivo blanco en un búmeran posicional.',
      },
      17: {
        narracion:
          '9...f5! es la ruptura emblemática: golpea la cadena blanca mientras el rey enemigo sigue en e1 y activa de golpe al alfil de g7 y la torre de f8.',
        sentido: 'Castigar la sobreextensión g4-g5 abriendo líneas en el ala de rey.',
        amenaza: 'Avanzar ...f4 o cambiar ...fxe4 logrando fuerte iniciativa táctica.',
        intencion: 'Tomar el mando de la lucha antes de que el blanco coordine su enroque.',
      },
    },
  },
  {
    id: 'mod-classical-nf3',
    repertoireId: 'modern',
    name: 'Contra el Esquema Clásico de Maniobras',
    shortName: 'Contra Esquema Clásico',
    eco: 'B06',
    character: 'Desarrollo flexible ...a6-...b6-...Ce7 y ruptura ...d5',
    difficulty: 'Base',
    difficultyOrder: 4,
    previewPly: 10,
    color: 'b',
    tagline: 'Responde a 4.Cf3 y 5.a4 con el doble fianchetto sólido ...b6-...Ab7, ...Ce7 y el golpe ...d5',
    plans: {
      resumenPosicion:
        'Contra el despliegue clásico 4.Cf3 y la profilaxis 5.a4 (que frena ...b5), las Negras adaptan el guion con elegancia: fianchettan el segundo alfil por ...b6 y ...Ab7, colocan el peón en e6 y el caballo en e7 —sin estorbar al alfil de g7— y enrocan con tranquilidad para golpear el centro con ...d5.',
      estructuraPeones:
        'Doble fianchetto negro con estructura sólida e6-d6 lista para abrirse mediante ...d5; las piezas negras ocupan casillas armónicas sin dar objetivos al ataque blanco.',
      planesBlancas: [
        'Presionar por la columna d con Td1 y Af4 aprovechando el espacio inicial.',
        'Mantener el alfil de c4 activo retirándolo a b3 cuando llegue ...d5.',
        'Evitar concesiones en e4 y buscar actividad central con piezas menores.',
      ],
      planesNegras: [
        'Ejecutar ...d5 en el momento oportuno para liberar el centro y activar ambos alfiles.',
        'Completar el desarrollo con ...Cd7 y ...c5 disputando la iniciativa en el centro.',
        'Mantener la coordinación defensiva de ...Ce7 y ...Ag7 sobre el enroque corto.',
      ],
      transicionMedioJuego:
        'Con ambos alfiles en las grandes diagonales y el rey seguro, las Negras disponen de una posición elástica donde el oportuno ...d5 iguala con comodidad.',
    },
    verifiedMoves: [
      { san: 'e4', evalCp: 22 },
      { san: 'g6', evalCp: 35 },
      { san: 'd4', evalCp: 35 },
      { san: 'Bg7', evalCp: 35 },
      { san: 'Nc3', evalCp: 36 },
      { san: 'd6', evalCp: 35 },
      { san: 'Nf3', evalCp: 32 },
      { san: 'a6', evalCp: 30 },
      { san: 'a4', evalCp: 28 },
      { san: 'b6', evalCp: 28 },
      { san: 'Bc4', evalCp: 26 },
      { san: 'e6', evalCp: 25 },
      { san: 'O-O', evalCp: 24 },
      { san: 'Ne7', evalCp: 22 },
      { san: 'Qe2', evalCp: 22 },
      { san: 'Bb7', evalCp: 20 },
      { san: 'Rd1', evalCp: 22 },
      { san: 'O-O', evalCp: 20 },
    ],
    overrides: {
      9: {
        narracion:
          '5...b6 se adapta con inteligencia a 5.a4: si ...b5 ya está frenado, el alfil de c8 sale igual de fuerte a b7 sin debilitar el ala de dama.',
        sentido: 'Activar el alfil de dama por la gran diagonal con total solidez.',
        amenaza: 'Formar el doble fianchetto presionando d4 y e4 a distancia.',
        intencion: 'Completar el esquema hipopótamo flexible antes de romper con ...d5 o ...c5.',
      },
      11: {
        narracion:
          '6...e6 corta la peligrosa diagonal del alfil blanco de c4 hacia f7 y prepara la salida armónica del caballo por e7.',
        sentido: 'Blindar f7 y abrir paso al desarrollo de las piezas del flanco de rey.',
        amenaza: 'Sostener una futura ruptura central ...d5 con toda seguridad.',
        intencion: 'Neutralizar cualquier táctica temprana sobre f7.',
      },
      13: {
        narracion:
          '7...Ce7 desarrolla el caballo sin bloquear la gran diagonal del alfil de g7 ni ofrecer objetivos a Ag5 o e5.',
        sentido: 'Mantener libre la fuerza de Ag7 y acercar el enroque corto.',
        amenaza: 'Enrocar y romper el centro con ...d5 o ...c5 en condiciones óptimas.',
        intencion: 'Respetar la armonía hipermoderna de la Defensa Moderna.',
      },
    },
  },
  {
    id: 'mod-fianchetto',
    repertoireId: 'modern',
    name: 'Contra el Fianchetto Blanco',
    shortName: 'Contra Fianchetto Blanco',
    eco: 'B06',
    character: 'Expansión cómoda ...a6-...b5 y juego posicional sólido',
    difficulty: 'Intermedio',
    difficultyOrder: 5,
    previewPly: 10,
    color: 'b',
    tagline: 'Aprovecha la calma de 4.g3 para expandir gratis en el ala de dama con ...a6, ...b5 y ...Ab7',
    plans: {
      resumenPosicion:
        'Cuando las Blancas optan por el esquema posicional 4.g3 y 5.Ag2, renuncian al ataque directo sobre el enroque negro. Las Negras lo aprovechan para desplegar con calma su mejor formación del Tigre: ...a6, ...b5, ...Ab7, ...Cd7, ...e6 y ...Ce7, quedando con mucho espacio en el ala de dama y listas para romper con ...c5.',
      estructuraPeones:
        'Estructura sólida y flexible sin debilidades: la expansión ...a6-...b5 gana terreno en el flanco de dama y respalda la ruptura ...c5 contra el centro blanco.',
      planesBlancas: [
        'Completar el desarrollo con Ae3 y Dd2 buscando presionar las casillas oscuras o frenar ...c5.',
        'Mantener el control sobre d5 y valorar el avance f4 o e5 si el negro juega pasivamente.',
        'Activar el alfil de g2 si el centro se despeja tras ...c5.',
      ],
      planesNegras: [
        'Enrocar corto y ejecutar la ruptura temática ...c5 abriendo líneas para los dos alfiles.',
        'Aprovechar el espacio ganado en el ala de dama con ...Tc8 y presión sobre c2.',
        'Conservar el alfil de g7 y coordinar ambos caballos hacia b6 o f5.',
      ],
      transicionMedioJuego:
        'Las Negras consiguen una posición muy cómoda y ambiciosa: el fianchetto blanco no crea amenazas directas y el doble fianchetto negro presiona con fuerza el centro.',
    },
    verifiedMoves: [
      { san: 'e4', evalCp: 22 },
      { san: 'g6', evalCp: 35 },
      { san: 'd4', evalCp: 35 },
      { san: 'Bg7', evalCp: 35 },
      { san: 'Nc3', evalCp: 36 },
      { san: 'd6', evalCp: 35 },
      { san: 'g3', evalCp: 25 },
      { san: 'a6', evalCp: 22 },
      { san: 'Bg2', evalCp: 22 },
      { san: 'b5', evalCp: 20 },
      { san: 'Nge2', evalCp: 20 },
      { san: 'Bb7', evalCp: 18 },
      { san: 'O-O', evalCp: 18 },
      { san: 'Nd7', evalCp: 16 },
      { san: 'a3', evalCp: 16 },
      { san: 'e6', evalCp: 15 },
      { san: 'h3', evalCp: 15 },
      { san: 'Ne7', evalCp: 14 },
    ],
    overrides: {
      6: {
        narracion:
          '4.g3 elige una ruta posicional: fianchetta el alfil de rey para controlar d5 y reforzar el enroque, pero da tiempo a las Negras para expandirse.',
        sentido: 'Adoptar un esquema sólido y estratégico evitando la violencia de enroques opuestos.',
        amenaza: 'Montar una posición firme con Ag2, Cge2 y Ae3.',
        intencion: 'Conservar una ligera ventaja de espacio sin asumir riesgos tácticos.',
      },
      9: {
        narracion:
          '5...b5 aprovecha el ritmo pausado del fianchetto blanco para ganar espacio en el ala de dama y abrir la gran diagonal para el alfil en b7.',
        sentido: 'Expandirse en el flanco de dama con respaldo previo de ...a6.',
        amenaza: 'Instalar ...Ab7 y ...Cd7 preparando la ruptura ...c5.',
        intencion: 'Conseguir contrajuego activo antes de que el blanco consolide el centro.',
      },
      17: {
        narracion:
          '9...Ce7 completa el desarrollo de las piezas menores sin obstruir al alfil de g7, dejando listo el enroque corto y el golpe central ...c5.',
        sentido: 'Coordinar las piezas negras manteniendo abiertas ambas grandes diagonales.',
        amenaza: 'Enrocar y lanzar ...c5 igualando plenamente con excelente actividad.',
        intencion: 'Conservar la flexibilidad y evitar cambios que favorezcan al blanco.',
      },
    },
  },
  {
    id: 'mod-gurgenidze',
    repertoireId: 'modern',
    name: 'Estructura Gurgenidze',
    shortName: 'Estructura Gurgenidze',
    eco: 'B06',
    character: 'Híbrido Caro-Kann y Moderna con ...c6 y ...d5',
    difficulty: 'Avanzado',
    difficultyOrder: 6,
    previewPly: 8,
    color: 'b',
    tagline: 'Sorprende con 3...c6 y 4...d5 para golpear el centro de frente con el alfil ya activo en g7',
    plans: {
      resumenPosicion:
        'La Variante Gurgenidze (3...c6 seguido de 4...d5) fusiona la solidez de la Caro-Kann con el dinamismo de la Moderna. Tras 5.exd5 cxd5, el alfil negro ya está fianchettado en g7 presionando d4, mientras las Negras desarrollan rápidamente con ...Cc6, ...Cf6, ...O-O y la activa 9...Db6 atacando b2 y d4.',
      estructuraPeones:
        'Estructura de peones simétrica con columna c semiabierta para las Negras y columna e semiabierta para las Blancas: el peón de d4 blanco se convierte en objetivo inmediato de ...Cc6, ...Ag7 y ...Db6.',
      planesBlancas: [
        'Defender b2 y d4 con Ca4 o Dd2 buscando compensar con presión sobre la columna e.',
        'Sostener el centro y aprovechar el puesto de e5 para el caballo de f3.',
        'Evitar concesiones en el flanco de dama ante la batería negra ...Db6-...Ag7.',
      ],
      planesNegras: [
        'Presionar los puntos d4 y b2 con 9...Db6 y el alfil de g7 en la gran diagonal.',
        'Activar el alfil de c8 por g4 o f5 y disputar la columna e con ...Te8.',
        'Aprovechar el desarrollo fluido y la falta de debilidades para luchar por la iniciativa.',
      ],
      transicionMedioJuego:
        'Con 9...Db6 las Negras toman la iniciativa táctica inmediata sobre d4 y b2, demostrando la energía escondida tras la sólida orden 3...c6.',
    },
    verifiedMoves: [
      { san: 'e4', evalCp: 22 },
      { san: 'g6', evalCp: 35 },
      { san: 'd4', evalCp: 35 },
      { san: 'Bg7', evalCp: 35 },
      { san: 'Nc3', evalCp: 36 },
      { san: 'c6', evalCp: 34 },
      { san: 'Nf3', evalCp: 30 },
      { san: 'd5', evalCp: 25 },
      { san: 'exd5', evalCp: 24 },
      { san: 'cxd5', evalCp: 24 },
      { san: 'Be2', evalCp: 22 },
      { san: 'Nc6', evalCp: 20 },
      { san: 'O-O', evalCp: 20 },
      { san: 'Nf6', evalCp: 18 },
      { san: 'Re1', evalCp: 18 },
      { san: 'O-O', evalCp: 16 },
      { san: 'Bg5', evalCp: 18 },
      { san: 'Qb6', evalCp: 12 },
    ],
    overrides: {
      5: {
        narracion:
          '3...c6 inaugura la Estructura Gurgenidze: combina la solidez de la Caro-Kann con el fianchetto ya instalado en g7, preparando el golpe inmediato ...d5.',
        sentido: 'Respaldar la ruptura directa 4...d5 contra el centro blanco.',
        amenaza: 'Golpear e4 con ...d5 y presionar d4 con ...Ag7 y ...Cc6.',
        intencion: 'Conseguir un desarrollo rápido y concreto sin ceder espacio permanente.',
      },
      7: {
        narracion:
          '4...d5 desafía el centro de inmediato: obliga a las Blancas a decidir entre cambiar en d5, cerrar con e5 o defender e4.',
        sentido: 'Cuestionar la supremacía central blanca desde la cuarta jugada.',
        amenaza: 'Tras exd5 cxd5, desarrollar ...Cc6 atacando d4 junto al alfil de g7.',
        intencion: 'Abrir líneas donde el alfil de g7 cobre máximo protagonismo.',
      },
      17: {
        narracion:
          '9...Db6! castiga de inmediato la salida 9.Ag5 atacando el peón indefenso de b2 y sumando presión decisiva sobre d4.',
        sentido: 'Aprovechar que el alfil de c1 abandonó la defensa del ala de dama.',
        amenaza: 'Capturar en b2 o forzar a las piezas blancas a retroceder pasivamente.',
        intencion: 'Tomar la iniciativa activa en el centro y el flanco de dama.',
      },
    },
  },
];

// ============================================================================
// EXPORTACIONES DE REPERTORIOS COMPLETOS
// ============================================================================

export const NEW_WHITE_PDF_REPERTOIRES: OpeningRepertoire[] = [
  {
    id: 'bird',
    name: 'Apertura Bird',
    ecoRange: 'A02–A03',
    color: 'w',
    sectionLabel: 'SECCIÓN 14 · ATAQUE DE FLANCO',
    tagline: 'Domina e5 desde la jugada 1 con 1.f4: Holandesa con tiempo extra, Stonewall y receta exacta contra el From',
    overview:
      'La Apertura Bird (1.f4) ofrece una Defensa Holandesa jugada con blancas y un tiempo de más. Combina planes muy claros —puesto avanzado en e5, Muralla Stonewall o Fianchetto Leningrado— con una receta táctica imprescindible para refutar el peligroso Gambito From.',
    lines: BIRD_BLUEPRINTS.map(hydrateOpeningLine),
  },
  {
    id: 'colle',
    name: 'Sistema Colle',
    ecoRange: 'D04–D05',
    color: 'w',
    sectionLabel: 'SECCIÓN 15 · SISTEMA DE ATAQUE',
    tagline: 'Construye la pirámide c3-d4-e3, apunta a h7 con Ad3 y lanza la ruptura e4 o el potente Zukertort',
    overview:
      'Popularizado por Edgard Colle y George Koltanowski, el Sistema Colle (1.d4 Cf6 2.Cf3 e6 3.e3 d5 4.Ad3) es un arma práctica, sólida y agresiva. Permite elegir entre la ruptura central e4 con todas las piezas detrás o el explosivo Colle-Zukertort con b3-Ab2 y Ce5.',
    lines: COLLE_BLUEPRINTS.map(hydrateOpeningLine),
  },
  {
    id: 'larsen',
    name: 'Apertura Larsen',
    ecoRange: 'A01',
    color: 'w',
    sectionLabel: 'SECCIÓN 16 · FIANCHETTO HIPERMODERNO',
    tagline: 'Lanza 1.b3 y 2.Ab2 para adueñarte de la gran diagonal y socavar el centro negro desde el flanco',
    overview:
      'Bautizada por Aaron Nimzowitsch y Bent Larsen, la Apertura Larsen (1.b3) saca al rival de la teoría desde el primer movimiento. El alfil en b2 dicta toda la estrategia: rodea e5 con Ab5 y Ca3, transpone a esquemas favorables de Inglesa o domina el tablero con doble fianchetto.',
    lines: LARSEN_BLUEPRINTS.map(hydrateOpeningLine),
  },
  {
    id: 'kings-indian-attack',
    name: 'Ataque de Rey Indio',
    ecoRange: 'A00–A08',
    color: 'w',
    sectionLabel: 'SECCIÓN 17 · SISTEMA UNIVERSAL',
    tagline: 'El sistema flexible 1.g3 de Bobby Fischer: formación completa primero y ruptura e4, c4 o f4 después',
    overview:
      'El Ataque de Rey Indio por la orden flexible 1.g3 es la Defensa India de Rey jugada con blancas y un tiempo de más. Arma favorita de Bobby Fischer contra la Francesa y la Siciliana, combina una fortaleza sólida en g2 con rupturas precisas (e4-e5, c4 o f4) adaptadas a cada estructura rival.',
    lines: KINGS_INDIAN_ATTACK_BLUEPRINTS.map(hydrateOpeningLine),
  },
];

export const NEW_BLACK_PDF_REPERTOIRES: OpeningRepertoire[] = [
  {
    id: 'queens-indian',
    name: 'Defensa India de Dama',
    ecoRange: 'E12–E19',
    color: 'b',
    sectionLabel: 'SECCIÓN 14 · CONTROL DE CASILLAS CENTRALES',
    tagline: 'Controla e4 con 3...b6, activa tu alfil por a6 o b7 y golpea el centro en el momento exacto',
    overview:
      'La Defensa India de Dama (1.d4 Cf6 2.c4 e6 3.Cf3 b6) es la defensa más serena y fiable contra 1.d4, predilecta de Petrosian, Karpov, Anand y Carlsen. Resuelve de raíz el problema del alfil de c8 sacándolo por el flanco para controlar e4 y presionar la base c4 con una estructura impecable.',
    lines: QUEENS_INDIAN_BLUEPRINTS.map(hydrateOpeningLine),
  },
  {
    id: 'modern',
    name: 'Defensa Moderna',
    ecoRange: 'B06',
    color: 'b',
    sectionLabel: 'SECCIÓN 15 · FLEXIBILIDAD ABSOLUTA',
    tagline: 'Fianchetta en g7 con 1...g6, retrasa ...Cf6 y golpea el centro blanco con el Sistema del Tigre o Gurgenidze',
    overview:
      'La Defensa Moderna (1.e4 g6), también llamada Robatsch, lleva el hipermodernismo a su máxima expresión. Al retrasar el desarrollo del caballo de rey y la casa del monarca, esquiva la artillería teórica contra la Pirc y permite contraataques fulminantes como el Sistema del Tigre (...a6-...b5-...c5) o la estructura Gurgenidze.',
    lines: MODERN_BLUEPRINTS.map(hydrateOpeningLine),
  },
];
