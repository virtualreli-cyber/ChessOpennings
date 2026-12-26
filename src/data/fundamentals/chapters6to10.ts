import type { FundamentalChapter } from '../../types/fundamentals';

/**
 * Capítulos 6 al 10 del curso completo y extendido de Fundamentos (estilo Lotus Chess):
 * Cap. 6: Motivos tácticos avanzados (Sec. 11: Desviación/Atracción/Eliminar defensor · Sec. 12: Sacrificios y Coz)
 * Cap. 7: Principios de las aperturas (Sec. 13: Centro/Desarrollo/Enroque · Sec. 14: Torres, Dama y Errores típicos)
 * Cap. 8: Estructuras de peones y debilidades (Sec. 15: Peones doblados/aislados/retrasados/pasados · Sec. 16: Cadenas y rupturas)
 * Cap. 9: Entender la posición y seguridad del rey (Sec. 17: Seguridad del rey y ataques · Sec. 18: Casillas fuertes y actividad)
 * Cap. 10: Entender una partida y aprovechar ventajas (Sec. 19: Evaluar y crear plan · Sec. 20: Convertir ventajas)
 *
 * Cada sección contiene 4 partes progresivas:
 * Teoría 1 -> Práctica 1 -> Teoría 2 -> Desafío.
 * TODOS los FEN, flechas, casillas y jugadas UCI están verificados determinísticamente por chess.js.
 */
export const FUNDAMENTALS_CHAPTERS_6_TO_10: FundamentalChapter[] = [
  // =========================================================================
  // CAPÍTULO 6 — MOTIVOS TÁCTICOS AVANZADOS
  // =========================================================================
  {
    number: 6,
    title: 'Motivos tácticos avanzados',
    levelLabel: 'Intermedio',
    accentColor: '#7C3AED',
    bannerGradient: 'from-[#6D28D9] to-[#8B5CF6]',
    sections: [
      {
        id: 'sec-11-deflection-remove-defender',
        number: 11,
        chapterNumber: 6,
        title: 'Desviación, atracción y eliminar al defensor',
        summary: 'Desmonta la defensa enemiga sobrecargando o eliminando a la pieza que sostiene todo.',
        lessons: [
          {
            id: 'f-6-11-theory',
            sectionId: 'sec-11-deflection-remove-defender',
            kind: 'theory',
            title: 'Teoría 1: Piezas sobrecargadas y desviación',
            subtitle: 'Detecta qué pieza rival está haciendo dos trabajos a la vez',
            theorySteps: [
              {
                fen: '3r2k1/5ppp/8/8/2q5/8/4QPPP/3R2K1 w - - 0 1',
                orientation: 'w',
                headline: 'Desviación de la pieza defensora',
                explanation:
                  'La dama negra de c4 está defendida por la torre de d8... ¡pero la torre de d8 TAMBIÉN tiene que evitar el mate del pasillo en d8! Si desvías a una pieza sobrecargada con un jaque o una amenaza mayor, deja sin protección su otro objetivo.',
                tip: 'Pregúntate siempre: «¿Quién defiende esa pieza y qué pasaría si lo obligo a moverse?»',
                arrows: [
                  { from: 'd1', to: 'd8', brush: 'green' },
                  { from: 'e2', to: 'c4', brush: 'yellow' },
                ],
                highlightSquares: [
                  { square: 'd8', brush: 'red' },
                  { square: 'c4', brush: 'yellow' },
                ],
              },
              {
                fen: 'r4rk1/pp3ppp/2n5/1B2b3/8/8/PP2QPPP/R4RK1 w - - 0 1',
                orientation: 'w',
                headline: 'Eliminar al defensor',
                explanation:
                  'El alfil negro de e5 está atacado por nuestra dama de e2 y defendido únicamente por el caballo de c6. Al capturar primero al defensor con Axc6, las Negras no pueden salvar el alfil de e5 tras bxc6 Dxe5.',
                arrows: [
                  { from: 'b5', to: 'c6', brush: 'green' },
                  { from: 'e2', to: 'e5', brush: 'yellow' },
                ],
                highlightSquares: [
                  { square: 'c6', brush: 'red' },
                  { square: 'e5', brush: 'yellow' },
                ],
              },
              {
                fen: '5rk1/5ppp/3q4/8/7N/8/5P1P/6RK w - - 0 1',
                orientation: 'w',
                headline: 'Atracción: forzar al rey a una mala casilla',
                explanation:
                  'Mientras la desviación aparta a una pieza de una casilla buena, la atracción la obliga (mediante un sacrificio con jaque, como Txg7+) a colocarse en una casilla letal donde cae en una horquilla, clavada o red de mate.',
                tip: 'Desviación = sacar de una casilla buena. Atracción = meter en una casilla mala.',
                arrows: [
                  { from: 'g1', to: 'g7', brush: 'green' },
                  { from: 'h4', to: 'f5', brush: 'blue' },
                ],
                highlightSquares: [{ square: 'g7', brush: 'red' }],
              },
            ],
          },
          {
            id: 'f-6-11-practice',
            sectionId: 'sec-11-deflection-remove-defender',
            kind: 'practice',
            title: 'Práctica 1: Desmonta la defensa',
            subtitle: 'Aplica desviación y eliminación del defensor en 2 jugadas',
            exercises: [
              {
                id: 'ex-6-11-a',
                fen: '2r3k1/5ppp/8/8/8/2q5/5PPP/2QR2K1 w - - 0 1',
                orientation: 'w',
                prompt: 'La torre negra en c8 defiende a su dama en c3, pero TAMBIÉN vigila el mate en la octava fila. ¡Aprovecha la sobrecarga en 2 jugadas!',
                steps: [
                  {
                    acceptedUcis: ['d1d8'],
                    opponentReplyUci: 'c8d8',
                    commonMistakes: {
                      c1c3: 'Si capturas Dxc3 primero, las Negras responden Txc3 (o Txc1) y pierdes la ventaja decisiva.',
                    },
                    praise: '¡Td8+! Desvías la torre negra lejos de la columna c dejando la dama de c3 totalmente indefensa.',
                    whyNotHint: 'Da jaque en la octava fila con tu torre de d1 para obligar a la torre negra de c8 a abandonar la defensa de c3.',
                    hintArrow: { from: 'd1', to: 'd8', brush: 'green' },
                  },
                  {
                    acceptedUcis: ['c1c3'],
                    praise: '¡Dxc3! Desviación perfecta: has ganado la dama negra por una torre.',
                    whyNotHint: 'Ahora captura la dama negra indefensa en c3 con tu dama.',
                    hintArrow: { from: 'c1', to: 'c3', brush: 'green' },
                  },
                ],
              },
              {
                id: 'ex-6-11-b',
                fen: '4r1k1/5ppp/3n4/8/2B5/8/4QPPP/4R1K1 w - - 0 1',
                orientation: 'w',
                prompt: 'El caballo de d6 defiende a la torre de e8... que a su vez sostiene toda la octava fila. ¡Remata eliminando al defensor en 2 jugadas!',
                steps: [
                  {
                    acceptedUcis: ['e2e8'],
                    opponentReplyUci: 'd6e8',
                    commonMistakes: {
                      c4d5: 'Ad5 no es forzada y deja escapar el mate inmediato en la columna e.',
                    },
                    praise: '¡Dxe8+! Sacrificas la dama para obligar al caballo a entrar en e8 y quedar clavado sin salida.',
                    whyNotHint: 'Mira la columna e abierta: tienes batería de dama y torre apuntando a e8.',
                    hintArrow: { from: 'e2', to: 'e8', brush: 'green' },
                  },
                  {
                    acceptedUcis: ['e1e8'],
                    praise: '¡Txe8# Jaque mate! Eliminaste al defensor del pasillo y remataste.',
                    whyNotHint: 'Captura el caballo en e8 con tu torre para dar jaque mate.',
                    hintArrow: { from: 'e1', to: 'e8', brush: 'green' },
                  },
                ],
              },
              {
                id: 'ex-6-11-c',
                fen: 'r4rk1/pp3ppp/2n5/1B2b3/8/8/PP2QPPP/R4RK1 w - - 0 1',
                orientation: 'w',
                prompt: 'El alfil negro en e5 está defendido únicamente por el caballo de c6. ¡Elimina al defensor en 2 jugadas para ganar una pieza limpia!',
                steps: [
                  {
                    acceptedUcis: ['b5c6'],
                    opponentReplyUci: 'b7c6',
                    commonMistakes: {
                      e2e5: 'Si capturas Dxe5 directamente, el caballo de c6 captura tu dama (Cxe5). Elimina antes al defensor.',
                    },
                    praise: '¡Axc6! Eliminas el único sostén del alfil de e5 y obligas al peón de b7 a recapturar.',
                    whyNotHint: 'Captura primero al caballo defensor de c6 con tu alfil de b5.',
                    hintArrow: { from: 'b5', to: 'c6', brush: 'green' },
                  },
                  {
                    acceptedUcis: ['e2e5'],
                    praise: '¡Dxe5! Has ganado un alfil limpio gracias a eliminar al defensor.',
                    whyNotHint: 'Ahora captura el alfil negro indefenso en e5 con tu dama.',
                    hintArrow: { from: 'e2', to: 'e5', brush: 'green' },
                  },
                ],
              },
            ],
          },
          {
            id: 'f-6-11-theory-2',
            sectionId: 'sec-11-deflection-remove-defender',
            kind: 'theory',
            title: 'Teoría 2: Jugada intermedia y eliminación del defensor del rey',
            subtitle: 'Intercala jaques sorpresa y desmonta las piezas clave del enroque',
            theorySteps: [
              {
                fen: '3r2k1/5ppp/2q5/8/8/8/5PPP/2QR2K1 w - - 0 1',
                orientation: 'w',
                headline: 'La Jugada Intermedia (Zwischenzug)',
                explanation:
                  'Parece que puedes cambiar damas con Dxc6... ¡pero Dxc6?? permite Txd1# mate! Antes de hacer una captura obvia, comprueba si tienes un jaque intermedio: aquí Txd8+ obliga a tapar con De8 y Txe8# da mate.',
                tip: 'Antes de recapturar en piloto automático, busca siempre jaques y amenazas de mate.',
                arrows: [{ from: 'd1', to: 'd8', brush: 'green' }],
                highlightSquares: [{ square: 'd8', brush: 'green' }],
              },
              {
                fen: 'r4rk1/ppp2ppp/5n2/6BQ/8/3B4/PPP2PPP/4R1K1 w - - 0 1',
                orientation: 'w',
                headline: 'Eliminar al defensor del punto de mate (Cf6)',
                explanation:
                  'El caballo en f6 es el gran guardián de h7. Mientras viva, no hay Dxh7#. Pero si eliminas ese caballo con Axf6, la defensa de h7 desaparece de golpe y tras gxf6 llega Dxh7# imparable.',
                arrows: [
                  { from: 'g5', to: 'f6', brush: 'green' },
                  { from: 'h5', to: 'h7', brush: 'yellow' },
                ],
                highlightSquares: [
                  { square: 'f6', brush: 'red' },
                  { square: 'h7', brush: 'green' },
                ],
              },
              {
                fen: '3r2k1/5ppp/8/2b5/8/4B3/5PPP/3RQ1K1 w - - 0 1',
                orientation: 'w',
                headline: 'Checklist táctico contra piezas defendidas',
                explanation:
                  'Cuando una pieza rival está defendida exactamente una vez, tienes 3 herramientas tácticas: 1) Eliminar al defensor, 2) Desviar al defensor hacia otra amenaza, o 3) Clavar al defensor para que no pueda recapturar.',
                arrows: [{ from: 'e3', to: 'c5', brush: 'blue' }],
              },
            ],
          },
          {
            id: 'f-6-11-challenge',
            sectionId: 'sec-11-deflection-remove-defender',
            kind: 'challenge',
            title: 'Desafío: Sobrecarga, atracción y jugada intermedia',
            subtitle: 'Resuelve 3 combinaciones exactas en 2 jugadas',
            exercises: [
              {
                id: 'ex-6-11-ch1',
                fen: '3r2k1/5ppp/2q5/8/8/8/5PPP/2QR2K1 w - - 0 1',
                orientation: 'w',
                prompt: '¡Cuidado con la trampa en c6! Encuentra la jugada intermedia ganadora en 2 pasos que da jaque mate.',
                steps: [
                  {
                    acceptedUcis: ['d1d8'],
                    opponentReplyUci: 'c6e8',
                    commonMistakes: {
                      c1c6: '¡Caíste en la trampa! Tras Dxc6?? las Negras juegan Txd1# ¡jaque mate en tu primera fila!',
                    },
                    praise: '¡Txd8+! Jugada intermedia mortal: obligas a la dama negra a volver a e8 para tapar el jaque.',
                    whyNotHint: 'No captures la dama en c6 todavía: captura antes la torre de d8 con jaque.',
                    hintArrow: { from: 'd1', to: 'd8', brush: 'green' },
                  },
                  {
                    acceptedUcis: ['d8e8'],
                    praise: '¡Txe8# Jaque mate! Salvaste tu primera fila y remataste con la jugada intermedia.',
                    whyNotHint: 'Captura la dama negra en e8 con tu torre para dar mate.',
                    hintArrow: { from: 'd8', to: 'e8', brush: 'green' },
                  },
                ],
              },
              {
                id: 'ex-6-11-ch2',
                fen: 'r4rk1/ppp2ppp/5n2/6BQ/8/3B4/PPP2PPP/4R1K1 w - - 0 1',
                orientation: 'w',
                prompt: 'El caballo negro en f6 es el único defensor del mate en h7. ¡Elimínalo y remata en 2 jugadas!',
                steps: [
                  {
                    acceptedUcis: ['g5f6'],
                    opponentReplyUci: 'g7f6',
                    commonMistakes: {
                      h5h7: 'Dxh7+ ahora pierde tu dama porque el caballo de f6 captura Cxh7.',
                    },
                    praise: '¡Axf6! Eliminaste al único guardián de h7 y destrozaste el escudo del rey negro.',
                    whyNotHint: 'Captura el caballo defensor de f6 con tu alfil de g5.',
                    hintArrow: { from: 'g5', to: 'f6', brush: 'green' },
                  },
                  {
                    acceptedUcis: ['h5h7'],
                    praise: '¡Dxh7# Jaque mate! Sin el caballo en f6, la batería Dama + Alfil es imparable.',
                    whyNotHint: 'Captura el peón de h7 con tu dama (apoyada por el alfil de d3) para dar mate.',
                    hintArrow: { from: 'h5', to: 'h7', brush: 'green' },
                  },
                ],
              },
              {
                id: 'ex-6-11-ch3',
                fen: '5rk1/5ppp/3q4/8/7N/8/5P1P/6RK w - - 0 1',
                orientation: 'w',
                prompt: '¡Sacrificio de atracción! Atrae al rey negro a g7 para rematar con un ataque doble de caballo a Rey y Dama.',
                steps: [
                  {
                    acceptedUcis: ['g1g7'],
                    opponentReplyUci: 'g8g7',
                    commonMistakes: {
                      h4f5: 'Cf5+ ahora es prematuro porque el rey sigue en g8 y el peón de g7 no ha atraído al rey a la casilla de horquilla.',
                    },
                    praise: '¡Txg7+!! Atraes al rey negro hacia la casilla g7 donde quedará en horquilla con su dama de d6.',
                    whyNotHint: 'Sacrifica tu torre en g7 con jaque para forzar Rxg7.',
                    hintArrow: { from: 'g1', to: 'g7', brush: 'green' },
                  },
                  {
                    acceptedUcis: ['h4f5'],
                    praise: '¡Cf5+!! Horquilla letal de caballo al Rey en g7 y la Dama en d6.',
                    whyNotHint: 'Salta con el caballo de h4 a f5 dando jaque al rey de g7 y atacando a la dama de d6.',
                    hintArrow: { from: 'h4', to: 'f5', brush: 'green' },
                  },
                ],
              },
            ],
          },
        ],
      },
      {
        id: 'sec-12-sacrifices-smothered',
        number: 12,
        chapterNumber: 6,
        title: 'Sacrificios tácticos y mate de la coz',
        summary: 'Aprende a entregar material temporalmente para dar jaque mate o ganar decisivamente.',
        lessons: [
          {
            id: 'f-6-12-theory',
            sectionId: 'sec-12-sacrifices-smothered',
            kind: 'theory',
            title: 'Teoría 1: Mate de la coz y sacrificio griego',
            subtitle: 'Cuando el jaque mate vale más que todas las piezas del tablero',
            theorySteps: [
              {
                fen: '5r1k/6pp/7N/8/2Q5/8/5PPP/6K1 w - - 0 1',
                orientation: 'w',
                headline: 'El Mate de la Coz (Legado de Philidor)',
                explanation:
                  'Cuando el rey rival queda en la esquina rodeado de sus propios peones, sacrificar la dama en g8 (Dg8+!!, defendida por el caballo de h6) obliga a la torre a tapar g8 (Txg8), dejando al rey asfixiado ante Cf7#.',
                arrows: [
                  { from: 'c4', to: 'g8', brush: 'green' },
                  { from: 'h6', to: 'f7', brush: 'yellow' },
                ],
                highlightSquares: [{ square: 'g8', brush: 'red' }],
              },
              {
                fen: 'r1bq1rk1/ppp2ppp/2n1p3/3pP3/3P4/3B1N2/PPP2PPP/R1BQ1RK1 w - - 0 9',
                orientation: 'w',
                headline: 'El Sacrificio Griego (Axh7+!)',
                explanation:
                  'Cuando el rival enroca corto SIN un caballo defensor en f6 y tú dominas e5 con un peón, el clásico sacrificio Axh7+ Rxh7 Cg5+ seguido de Dh5 lanza un ataque devastador sobre el rey desnudo.',
                tip: 'Requisitos del sacrificio griego: peón en e5, alfil en d3, caballo listo para saltar a g5 y dama lista para entrar en h5.',
                arrows: [
                  { from: 'd3', to: 'h7', brush: 'green' },
                  { from: 'f3', to: 'g5', brush: 'blue' },
                ],
                highlightSquares: [{ square: 'h7', brush: 'red' }],
              },
              {
                fen: '5r1k/4Nppp/8/7Q/8/3R4/5PPP/6K1 w - - 0 1',
                orientation: 'w',
                headline: 'El Mate de Anastasia',
                explanation:
                  'Con el caballo en e7 cortando las casillas de escape g8 y g6 del rey negro en h8, un sacrificio de dama en h7 (Dxh7+!! Rxh7) abre la columna h para el mate inmediato Th3#.',
                arrows: [
                  { from: 'h5', to: 'h7', brush: 'green' },
                  { from: 'd3', to: 'h3', brush: 'yellow' },
                ],
                highlightSquares: [
                  { square: 'g8', brush: 'blue' },
                  { square: 'g6', brush: 'blue' },
                ],
              },
            ],
          },
          {
            id: 'f-6-12-practice',
            sectionId: 'sec-12-sacrifices-smothered',
            kind: 'practice',
            title: 'Práctica 1: Remata con sacrificio',
            subtitle: 'Ejecuta el mate de la coz, la atracción y el sacrificio griego',
            exercises: [
              {
                id: 'ex-6-12-a',
                fen: '5r1k/6pp/7N/8/2Q5/8/5PPP/6K1 w - - 0 1',
                orientation: 'w',
                prompt: '¡El rey negro está en h8! Sacrifica tu dama en g8 para obligar a la torre negra a encerrar a su propio rey y dar mate de la coz.',
                steps: [
                  {
                    acceptedUcis: ['c4g8'],
                    opponentReplyUci: 'f8g8',
                    commonMistakes: {
                      h6f7: 'Cf7+ sin sacrificar primero la dama permite que la torre de f8 simplemente capture tu caballo (Txf7).',
                    },
                    praise: '¡Dg8+!! Sacrificio de dama legendario: el rey no puede capturar porque el caballo de h6 defiende g8, así que la torre debe tapar g8.',
                    whyNotHint: 'Lleva tu dama a g8 (defendida por tu caballo de h6) para forzar Txg8.',
                    hintArrow: { from: 'c4', to: 'g8', brush: 'green' },
                  },
                  {
                    acceptedUcis: ['h6f7'],
                    praise: '¡Cf7# Mate de la coz! El rey negro queda asfixiado por su propia torre y peones.',
                    whyNotHint: 'Salta con tu caballo de h6 a f7 para dar jaque mate de la coz.',
                    hintArrow: { from: 'h6', to: 'f7', brush: 'green' },
                  },
                ],
              },
              {
                id: 'ex-6-12-b',
                fen: '6rk/3q1p1p/6p1/8/4N3/7R/5PPP/6K1 w - - 0 1',
                orientation: 'w',
                prompt: '¡Sacrificio de atracción! Entrega tu torre en h7 para atraer al rey negro a una casilla donde sufrirá un ataque triple de caballo.',
                steps: [
                  {
                    acceptedUcis: ['h3h7'],
                    opponentReplyUci: 'h8h7',
                    praise: '¡Txh7+!! El rey negro está 100% obligado a capturar en h7 y cae directo en la horquilla.',
                    whyNotHint: 'Sacrifica tu torre capturando el peón de h7 con jaque para forzar Rxh7.',
                    hintArrow: { from: 'h3', to: 'h7', brush: 'green' },
                  },
                  {
                    acceptedUcis: ['e4f6'],
                    praise: '¡Cf6+!! Horquilla triple de caballo a Rey (h7), Dama (d7) y Torre (g8). ¡Combinación magistral!',
                    whyNotHint: 'Salta con tu caballo de e4 a f6 dando jaque al rey de h7 y atacando a la dama de d7 a la vez.',
                    hintArrow: { from: 'e4', to: 'f6', brush: 'green' },
                  },
                ],
              },
              {
                id: 'ex-6-12-c',
                fen: 'r1bq1rk1/ppp2ppp/2n1p3/3pP3/3P4/3B1N2/PPP2PPP/R1BQ1RK1 w - - 0 9',
                orientation: 'w',
                prompt: 'Las Negras no tienen caballo en f6 y tu peón en e5 corta sus defensores. ¡Inicia el Sacrificio Griego en 2 jugadas!',
                steps: [
                  {
                    acceptedUcis: ['d3h7'],
                    opponentReplyUci: 'g8h7',
                    commonMistakes: {
                      f3g5: 'Cg5+ directo sin abrir primero el enroque permite ...h6 expulsando tu caballo.',
                    },
                    praise: '¡Axh7+!! Demueles el escudo del enroque y atraes al rey negro fuera de su refugio.',
                    whyNotHint: 'Sacrifica tu alfil de d3 capturando el peón de h7 con jaque.',
                    hintArrow: { from: 'd3', to: 'h7', brush: 'green' },
                  },
                  {
                    acceptedUcis: ['f3g5'],
                    praise: '¡Cg5+! Ahora la dama blanca entra por h5 con ataque ganador sobre el rey expuesto.',
                    whyNotHint: 'Salta con tu caballo de f3 a g5 dando jaque y despejando el camino de tu dama a h5.',
                    hintArrow: { from: 'f3', to: 'g5', brush: 'green' },
                  },
                ],
              },
            ],
          },
          {
            id: 'f-6-12-theory-2',
            sectionId: 'sec-12-sacrifices-smothered',
            kind: 'theory',
            title: 'Teoría 2: Sacrificios calculados vs. sacrificios dudosos',
            subtitle: 'Cómo verificar si un sacrificio realmente funciona antes de entregar la pieza',
            theorySteps: [
              {
                fen: '3r1rk1/5ppp/8/8/8/8/3Q1PPP/3RR1K1 w - - 0 1',
                orientation: 'w',
                headline: 'Sacrificio de dama por mate en la octava fila',
                explanation:
                  'Un sacrificio táctico es 100% seguro cuando todas las respuestas del rival son forzadas (jaques o capturas obligadas). Aquí Dxd8 Txd8 Txd8# no deja ninguna escapatoria.',
                arrows: [
                  { from: 'd2', to: 'd8', brush: 'green' },
                  { from: 'd1', to: 'd8', brush: 'yellow' },
                ],
              },
              {
                fen: '5rk1/5ppp/4Nq2/8/8/2Q5/5PPP/4R1K1 w - - 0 1',
                orientation: 'w',
                headline: 'Simplificación táctica para ganar calidad',
                explanation:
                  'No todos los sacrificios buscan jaque mate: a veces un cambio forzado como Dxf6 gxf6 Cxf8 gana una calidad limpia (torre de 5 puntos por caballo de 3) y te deja un final totalmente ganado.',
                arrows: [
                  { from: 'c3', to: 'f6', brush: 'green' },
                  { from: 'e6', to: 'f8', brush: 'yellow' },
                ],
              },
              {
                fen: 'r1bq1rk1/pppp1ppp/2n2n2/2b1p3/2B1P3/3P1N2/PPP2PPP/RNBQ1RK1 w - - 2 6',
                orientation: 'w',
                headline: 'Cuándo NO sacrificar: la regla de los atacantes',
                explanation:
                  'Nunca sacrifiques una pieza por intuición si tienes menos atacantes que defensores rivales alrededor de su rey. Un sacrificio sin jugadas forzadas ni piezas listas para sumarse suele regalarse gratis.',
                tip: 'Calcula siempre la mejor defensa del rival antes de soltar tu pieza.',
              },
            ],
          },
          {
            id: 'f-6-12-challenge',
            sectionId: 'sec-12-sacrifices-smothered',
            kind: 'challenge',
            title: 'Desafío: Combinaciones de sacrificio en 2 jugadas',
            subtitle: 'Ejecuta el Mate de Anastasia, el sacrificio de pasillo y la ganancia de calidad',
            exercises: [
              {
                id: 'ex-6-12-ch1',
                fen: '5r1k/4Nppp/8/7Q/8/3R4/5PPP/6K1 w - - 0 1',
                orientation: 'w',
                prompt: '¡Mate de Anastasia! Tu caballo en e7 corta las salidas g8 y g6 del rey negro. Sacrifica tu dama y da mate en 2 jugadas.',
                steps: [
                  {
                    acceptedUcis: ['h5h7'],
                    opponentReplyUci: 'h8h7',
                    commonMistakes: {
                      d3h3: 'Th3 directo permite ...h6 y tu dama ya no puede rematar con mate forzado.',
                    },
                    praise: '¡Dxh7+!! Sacrificio de dama brillante: el rey negro está obligado a capturar en h7.',
                    whyNotHint: 'Sacrifica tu dama capturando el peón de h7 con jaque.',
                    hintArrow: { from: 'h5', to: 'h7', brush: 'green' },
                  },
                  {
                    acceptedUcis: ['d3h3'],
                    praise: '¡Th3# Mate de Anastasia! El caballo en e7 y la torre en la columna h forman una jaula perfecta.',
                    whyNotHint: 'Lleva tu torre de d3 a h3 para dar jaque mate.',
                    hintArrow: { from: 'd3', to: 'h3', brush: 'green' },
                  },
                ],
              },
              {
                id: 'ex-6-12-ch2',
                fen: '3r1rk1/5ppp/8/8/8/8/3Q1PPP/3RR1K1 w - - 0 1',
                orientation: 'w',
                prompt: 'Aprovecha la debilidad de la octava fila negra sacrificando tu dama en d8 para rematar en 2 jugadas.',
                steps: [
                  {
                    acceptedUcis: ['d2d8'],
                    opponentReplyUci: 'f8d8',
                    commonMistakes: {
                      e1e8: 'Te8+ pierde la torre porque las Negras simplemente capturan Txe8 y siguen defendiendo d8.',
                    },
                    praise: '¡Dxd8! Obligas a la torre de f8 a abandonar su puesto dejando la octava fila sin defensores.',
                    whyNotHint: 'Captura la torre negra de d8 con tu dama.',
                    hintArrow: { from: 'd2', to: 'd8', brush: 'green' },
                  },
                  {
                    acceptedUcis: ['d1d8'],
                    praise: '¡Txd8# Jaque mate! Tu torre de d8 da mate respaldada por la torre de e1.',
                    whyNotHint: 'Recaptura en d8 con tu torre de d1 para dar jaque mate.',
                    hintArrow: { from: 'd1', to: 'd8', brush: 'green' },
                  },
                ],
              },
              {
                id: 'ex-6-12-ch3',
                fen: '5rk1/5ppp/4Nq2/8/8/2Q5/5PPP/4R1K1 w - - 0 1',
                orientation: 'w',
                prompt: 'Tu caballo en e6 ataca la torre de f8 y tu dama apunta a la dama negra de f6. Encuentra la secuencia exacta en 2 jugadas que gana la calidad.',
                steps: [
                  {
                    acceptedUcis: ['c3f6'],
                    opponentReplyUci: 'g7f6',
                    commonMistakes: {
                      e6f8: 'Si juegas Cxf8 primero, las Negras responden Dxc3 atacando tu torre de e1 y ganando material.',
                    },
                    praise: '¡Dxf6! Eliminas primero la dama rival (que además defendía g7) y destrozas su estructura.',
                    whyNotHint: 'Cambia primero las damas en f6 antes de cobrar la torre de f8.',
                    hintArrow: { from: 'c3', to: 'f6', brush: 'green' },
                  },
                  {
                    acceptedUcis: ['e6f8'],
                    praise: '¡Cxf8! Has ganado la calidad (Torre por Caballo) y arruinado los peones del rey negro.',
                    whyNotHint: 'Ahora captura la torre negra en f8 con tu caballo de e6.',
                    hintArrow: { from: 'e6', to: 'f8', brush: 'green' },
                  },
                ],
              },
            ],
          },
        ],
      },
    ],
  },

  // =========================================================================
  // CAPÍTULO 7 — PRINCIPIOS DE LAS APERTURAS
  // =========================================================================
  {
    number: 7,
    title: 'Principios de las aperturas',
    levelLabel: 'Intermedio',
    accentColor: '#D97706',
    bannerGradient: 'from-[#C26404] to-[#F59E0B]',
    sections: [
      {
        id: 'sec-13-opening-principles-1',
        number: 13,
        chapterNumber: 7,
        title: 'Centro, desarrollo y enroque',
        summary: 'Las 3 reglas de oro para salir siempre bien de cualquier apertura sin memorizar.',
        lessons: [
          {
            id: 'f-7-13-theory',
            sectionId: 'sec-13-opening-principles-1',
            kind: 'theory',
            title: 'Teoría 1: Las 3 reglas universales de la apertura',
            subtitle: 'Controla el centro, desarrolla piezas menores y protege al rey',
            theorySteps: [
              {
                fen: 'rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq - 0 2',
                orientation: 'w',
                headline: '1. Ocupa y controla las 4 casillas centrales',
                explanation:
                  'El centro (e4, d4, e5, d5) es la autopista del tablero: las piezas colocadas en el centro controlan muchas más casillas y pueden acudir rápido a ambos flancos. Por eso 1.e4 o 1.d4 son los mejores comienzos.',
                highlightSquares: [
                  { square: 'e4', brush: 'green' },
                  { square: 'd4', brush: 'green' },
                  { square: 'e5', brush: 'yellow' },
                  { square: 'd5', brush: 'yellow' },
                ],
              },
              {
                fen: 'r1bqkbnr/pppp1ppp/2n5/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R b KQkq - 3 3',
                orientation: 'w',
                headline: '2. Desarrolla caballos y alfiles antes que la dama',
                explanation:
                  'Cada jugada de apertura debe activar una pieza nueva hacia el centro (Cf3, Ac4, Cc3). Sacar la dama demasiado pronto permite al rival ganar tiempos atacándola mientras saca sus piezas menores.',
                tip: 'Evita mover la misma pieza dos veces en la apertura salvo que exista una razón táctica clara.',
                arrows: [
                  { from: 'g1', to: 'f3', brush: 'green' },
                  { from: 'f1', to: 'c4', brush: 'green' },
                  { from: 'e1', to: 'g1', brush: 'blue' },
                ],
              },
              {
                fen: 'r1bq1rk1/pppp1ppp/2n2n2/2b1p3/2B1P3/2NP1N2/PPP2PPP/R1BQ1RK1 w - - 2 6',
                orientation: 'w',
                headline: '3. Enroca temprano y conecta tus torres',
                explanation:
                  'En cuanto desarrolles caballo y alfil del flanco de rey, enroca (O-O). Un rey atrapado en el centro cuando se abren columnas es blanco fácil de jaques y clavadas letales.',
                highlightSquares: [
                  { square: 'g1', brush: 'green' },
                  { square: 'f1', brush: 'blue' },
                ],
              },
            ],
          },
          {
            id: 'f-7-13-practice',
            sectionId: 'sec-13-opening-principles-1',
            kind: 'practice',
            title: 'Práctica 1: Aplica los principios de apertura',
            subtitle: 'Elige el desarrollo natural y defiende contra salidas prematuras de dama',
            exercises: [
              {
                id: 'ex-7-13-a',
                fen: 'rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq - 0 2',
                orientation: 'w',
                prompt: 'Las Negras jugaron 1...e5. Desarrolla una pieza hacia el centro atacando directamente el peón de e5.',
                steps: [
                  {
                    acceptedUcis: ['g1f3'],
                    commonMistakes: {
                      d1h5: 'Dh5 saca la dama demasiado pronto: tras Cc6 y Cf6 el rival ganará tiempos atacando tu dama.',
                      d1f3: 'Df3 bloquea la casilla natural f3 de tu propio caballo.',
                      g1h3: 'Ch3 coloca el caballo en el borde donde apenas controla casillas centrales.',
                    },
                    praise: '¡Cf3! Desarrollo perfecto: ocupa su mejor casilla, controla d4 y e5, ataca e5 y prepara el enroque.',
                    whyNotHint: 'Saca tu caballo del flanco de rey hacia el centro (f3) atacando el peón enemigo de e5.',
                    hintArrow: { from: 'g1', to: 'f3', brush: 'green' },
                  },
                ],
              },
              {
                id: 'ex-7-13-b',
                fen: 'r1bqk1nr/pppp1ppp/2n5/2b1p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 4 4',
                orientation: 'w',
                prompt: 'Tu flanco de rey ya está despejado. Aplica el tercer principio de apertura poniendo tu rey a salvo.',
                steps: [
                  {
                    acceptedUcis: ['e1g1'],
                    commonMistakes: {
                      c4f7: 'Axf7+ parece tentador, pero tras Rxf7 pierdes un alfil (3) por un peón (1) sin ataque real.',
                    },
                    praise: '¡O-O! Rey seguro, torre de f1 activada y ventaja limpia de desarrollo.',
                    whyNotHint: 'Enroca en corto (e1-g1) para resguardar al rey y preparar la entrada de la torre.',
                    hintArrow: { from: 'e1', to: 'g1', brush: 'green' },
                  },
                ],
              },
              {
                id: 'ex-7-13-c',
                fen: 'rnbqkbnr/pppp1ppp/8/4p2Q/4P3/8/PPPP1PPP/RNB1KBNR b KQkq - 1 2',
                orientation: 'b',
                prompt: 'Las Blancas sacaron su dama prematuramente con 2.Dh5 amenazando e5. ¡Defiende e5 desarrollando una pieza sin debilitar tu rey!',
                steps: [
                  {
                    acceptedUcis: ['b8c6'],
                    commonMistakes: {
                      g7g6: '¡Cuidado! 2...g6?? pierde la torre de h8 tras 3.Dxe5+ jaque doble a Rey y Torre.',
                      d8e7: 'De7 defiende e5 pero encierra a tu propio alfil de f8.',
                    },
                    praise: '¡...Cc6! Defiendes el peón de e5 desarrollando un caballo hacia el centro y preparando ...g6 y ...Cf6 ganando tiempos sobre la dama.',
                    whyNotHint: 'Desarrolla tu caballo del flanco de dama a c6 para defender el peón de e5.',
                    hintArrow: { from: 'b8', to: 'c6', brush: 'green' },
                  },
                ],
              },
            ],
          },
          {
            id: 'f-7-13-theory-2',
            sectionId: 'sec-13-opening-principles-1',
            kind: 'theory',
            title: 'Teoría 2: El valor del tiempo y contraataque central',
            subtitle: 'Por qué cada tiempo perdido en apertura cuesta la iniciativa',
            theorySteps: [
              {
                fen: 'r1bqkbnr/pppp1ppp/2n5/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR b KQkq - 3 3',
                orientation: 'b',
                headline: 'Neutralizar el Mate Pastor ganando tiempos',
                explanation:
                  'Contra 3.Ac4 amenazando Dxf7#, las Negras juegan con calma 3...g6! (cortando la amenaza y atacando la dama). Tras 4.Df3 sigue 4...Cf6!, completando desarrollo con tiempos gratis sobre la dama blanca.',
                arrows: [{ from: 'g7', to: 'g6', brush: 'green' }],
                highlightSquares: [{ square: 'f7', brush: 'red' }],
              },
              {
                fen: 'r1bqk1nr/pppp1ppp/2n5/2b1p3/2B1P3/2P2N2/PP1P1PPP/RNBQK2R b KQkq - 0 4',
                orientation: 'w',
                headline: 'Un ataque de flanco se responde en el centro',
                explanation:
                  'Cuando el rival ataca por un flanco sin haber enrocado ni completado desarrollo, la mejor respuesta estratégica suele ser abrir el centro (con d4 o d5) donde su rey quedará expuesto.',
                tip: 'Regla de oro de Steinitz: «Contra un ataque de flanco, golpea en el centro».',
                arrows: [{ from: 'd2', to: 'd4', brush: 'green' }],
              },
              {
                fen: 'rnbqk2r/ppp2ppp/3p1n2/2b1p3/2B1P3/2NP1N2/PPP2PPP/R1BQ1RK1 b kq - 0 6',
                orientation: 'w',
                headline: 'No muevas peones de flanco sin necesidad',
                explanation:
                  'Jugar demasiados movimientos de peón (a3, h3, a6, h6) antes de desarrollar tus piezas menores regala tiempos valiosos de iniciativa. Saca primero tus caballos y alfiles y enroca.',
                highlightSquares: [
                  { square: 'c3', brush: 'green' },
                  { square: 'f3', brush: 'green' },
                  { square: 'c4', brush: 'green' },
                ],
              },
            ],
          },
          {
            id: 'f-7-13-challenge',
            sectionId: 'sec-13-opening-principles-1',
            kind: 'challenge',
            title: 'Desafío: Castiga errores de apertura',
            subtitle: 'Defiende el Mate Pastor, cobra peones mal defendidos y toma la iniciativa',
            exercises: [
              {
                id: 'ex-7-13-ch1',
                fen: 'r1bqkbnr/pppp1ppp/2n5/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR b KQkq - 3 3',
                orientation: 'b',
                prompt: 'Las Blancas amenazan el Mate Pastor (Dxf7#). Encuentra la jugada precisa en 2 pasos que frena el mate y desarrolla con ganancia de tiempo.',
                steps: [
                  {
                    acceptedUcis: ['g7g6'],
                    opponentReplyUci: 'h5f3',
                    commonMistakes: {
                      g8f6: '¡Error mortal! 3...Cf6?? permite 4.Dxf7# jaque mate inmediato.',
                    },
                    praise: '¡...g6! Bloqueas el ataque sobre f7 y obligas a la dama blanca a perder otro tiempo retirándose a f3.',
                    whyNotHint: 'Ataca a la dama blanca en h5 con tu peón de g7 para cerrar la amenaza sobre f7.',
                    hintArrow: { from: 'g7', to: 'g6', brush: 'green' },
                  },
                  {
                    acceptedUcis: ['g8f6'],
                    praise: '¡...Cf6! Bloqueas la columna f, defiendes f7 con el caballo y consigues una posición excelente con desarrollo rápido.',
                    whyNotHint: 'Ahora sí: desarrolla tu caballo de g8 a f6 tapando el ataque de Df3 sobre f7.',
                    hintArrow: { from: 'g8', to: 'f6', brush: 'green' },
                  },
                ],
              },
              {
                id: 'ex-7-13-ch2',
                fen: 'rnbqkbnr/ppp2ppp/8/3pp3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 0 3',
                orientation: 'w',
                prompt: 'Las Negras ignoraron la amenaza sobre e5 jugando 2...d5?. ¡Cobra el peón central limpio aprovechando tu ventaja de desarrollo!',
                steps: [
                  {
                    acceptedUcis: ['f3e5', 'e4d5'],
                    commonMistakes: {
                      f1b5: 'Ab5+ desarrolla, pero tras ...c6 las Negras defienden todo y pierdes la oportunidad de ganar el peón central.',
                    },
                    praise: '¡Bien visto! Castigas inmediatamente el descuido central de las Negras tomando el control de la partida.',
                    whyNotHint: 'Captura el peón central negro en e5 con tu caballo (o exd5) para castigar 2...d5?.',
                    hintArrow: { from: 'f3', to: 'e5', brush: 'green' },
                  },
                ],
              },
              {
                id: 'ex-7-13-ch3',
                fen: 'r1bqk1nr/pppp1ppp/2n5/2b1p3/2B1P3/5N2/PPPP1PPP/RNBQ1RK1 b kq - 5 4',
                orientation: 'b',
                prompt: 'Las Blancas ya enrocaron. Desarrolla tu última pieza menor del flanco de rey atacando e4 y preparando tu propio enroque.',
                steps: [
                  {
                    acceptedUcis: ['g8f6'],
                    commonMistakes: {
                      d7d6: 'd6 es sólida pero pasiva: desarrollar primero el caballo a f6 ataca e4 y prepara el enroque inmediato.',
                    },
                    praise: '¡...Cf6! Contraatacas e4, ocupas el centro y dejas listo tu enroque corto en la próxima jugada.',
                    whyNotHint: 'Saca tu caballo de g8 a su casilla natural f6 atacando el peón blanco de e4.',
                    hintArrow: { from: 'g8', to: 'f6', brush: 'green' },
                  },
                ],
              },
            ],
          },
        ],
      },
      {
        id: 'sec-14-opening-principles-2',
        number: 14,
        chapterNumber: 7,
        title: 'Colocar torres, dama y completar desarrollo',
        summary: 'Dónde situar las piezas pesadas al terminar la apertura para conectar tus torres.',
        lessons: [
          {
            id: 'f-7-14-theory',
            sectionId: 'sec-14-opening-principles-2',
            kind: 'theory',
            title: 'Teoría 1: Conectar torres y dominar columnas abiertas',
            subtitle: 'El puente perfecto entre apertura y medio juego',
            theorySteps: [
              {
                fen: 'r1b2rk1/ppp2ppp/2np1n2/2b1p3/2B1P3/2NP1N2/PPP1QPPP/R1B2RK1 w - - 4 8',
                orientation: 'w',
                headline: 'La Dama en segunda fila conecta las torres',
                explanation:
                  'En lugar de lanzar la dama a aventuras solitarias, situarla en e2, d2 o c2 despeja la primera fila para que tus dos torres se comuniquen, se defiendan mutuamente y acudan rápido al centro.',
                arrows: [
                  { from: 'a1', to: 'd1', brush: 'green' },
                  { from: 'f1', to: 'e1', brush: 'green' },
                ],
                highlightSquares: [{ square: 'e2', brush: 'blue' }],
              },
              {
                fen: 'r2q1rk1/ppp2ppp/2np1n2/2b5/4P3/2NP1N2/PPP2PPP/R1BQR1K1 w - - 0 9',
                orientation: 'w',
                headline: 'Torres a columnas abiertas o semiabiertas',
                explanation:
                  'Una columna sin peones (abierta) o sin peones propios (semiabierta, como la columna e) es la casa natural de tus torres. Desde e1 tu torre presiona todo el centro y castiga cualquier retraso en el enroque.',
                arrows: [{ from: 'e1', to: 'e8', brush: 'green' }],
                highlightSquares: [{ square: 'e1', brush: 'green' }],
              },
              {
                fen: 'r1bqk2r/ppp2ppp/2n2n2/2b1p3/2B1P3/2P2N2/PP1P1PPP/RNBQ1RK1 w kq - 1 6',
                orientation: 'w',
                headline: 'Abre el centro cuando el rival deja su rey en e8',
                explanation:
                  'Si ya estás enrocado y tu rival aún tiene el rey en el centro, busca abrir columnas centrales (con d4 o e5) para que tu torre en e1 o d1 ataque directamente al rey enemigo antes de que pueda escapar.',
                arrows: [{ from: 'd2', to: 'd4', brush: 'green' }],
                highlightSquares: [{ square: 'e8', brush: 'red' }],
              },
            ],
          },
          {
            id: 'f-7-14-practice',
            sectionId: 'sec-14-opening-principles-2',
            kind: 'practice',
            title: 'Práctica 1: Castiga al rey en el centro',
            subtitle: 'Activa la torre en la columna abierta y completa el desarrollo',
            exercises: [
              {
                id: 'ex-7-14-a',
                fen: 'r1bqk2r/ppp2ppp/2n2n2/2b5/8/5N2/PPP2PPP/RNBQR1K1 w kq - 0 8',
                orientation: 'w',
                prompt: 'Las Negras no se han enrocado y las columnas centrales están abiertas. Cambia damas quitándoles el derecho a enrocar.',
                steps: [
                  {
                    acceptedUcis: ['d1d8'],
                    opponentReplyUci: 'e8d8',
                    praise: '¡Dxd8+! Obligas al rey negro a moverse perdiendo el enroque mientras tus piezas salen mucho más rápido.',
                    whyNotHint: 'Mira la columna d abierta: captura la dama en d8 para privar de enroque al rey negro.',
                    hintArrow: { from: 'd1', to: 'd8', brush: 'green' },
                  },
                ],
              },
              {
                id: 'ex-7-14-b',
                fen: 'r1b1k2r/ppp2ppp/2n1qn2/2b5/8/2N2N2/PPP2PPP/R1BQ1RK1 w kq - 2 9',
                orientation: 'w',
                prompt: 'La dama negra salió demasiado pronto a e6 delante de su propio rey sin enrocar en e8. ¡Clávala llevando tu torre a la columna abierta!',
                steps: [
                  {
                    acceptedUcis: ['f1e1'],
                    praise: '¡Te1! La torre en columna abierta clava a la dama negra contra su propio rey y la gana irremediablemente.',
                    whyNotHint: 'Lleva tu torre de f1 a la columna abierta e1 apuntando directamente a la dama en e6 y al rey en e8.',
                    hintArrow: { from: 'f1', to: 'e1', brush: 'green' },
                  },
                ],
              },
              {
                id: 'ex-7-14-c',
                fen: 'r1b2rk1/ppp2ppp/2np1n2/2b1p3/2B1P3/2NP1N2/PPP1QPPP/R1B2RK1 w - - 4 8',
                orientation: 'w',
                prompt: 'Solo falta desarrollar tu última pieza menor (el alfil de c1) para conectar definitivamente tus dos torres. ¡Actívalo hacia el centro o clavando!',
                steps: [
                  {
                    acceptedUcis: ['c1e3', 'c1g5'],
                    praise: '¡Desarrollo completado! Tu alfil entra en juego y tus dos torres quedan totalmente conectadas en la primera fila.',
                    whyNotHint: 'Saca tu alfil de c1 a e3 (disputando la diagonal) o a g5 (clavando al caballo de f6).',
                    hintArrow: { from: 'c1', to: 'e3', brush: 'green' },
                  },
                ],
              },
            ],
          },
          {
            id: 'f-7-14-theory-2',
            sectionId: 'sec-14-opening-principles-2',
            kind: 'theory',
            title: 'Teoría 2: Trampas al terminar la apertura',
            subtitle: 'Evita la avaricia de peones y coordina todas tus piezas antes de atacar',
            theorySteps: [
              {
                fen: 'r1b1k2r/ppp2ppp/2n2n2/2b5/4P3/2N2N2/PPP2PPP/R1BQR1K1 w kq - 0 9',
                orientation: 'w',
                headline: 'Avanzar peones centrales para abrir líneas al rey sin enrocar',
                explanation:
                  'Cuando tus torres ya apuntan al centro y el rey rival sigue en e8, un golpe dinámico como e5 ataca el caballo defensor de f6, descoordina al rival y abre la columna e.',
                arrows: [{ from: 'e4', to: 'e5', brush: 'green' }],
              },
              {
                fen: 'r2q1rk1/ppp2ppp/2npbn2/2b1p3/2B1P3/2NP1N2/PPPBQPPP/R4RK1 w - - 4 8',
                orientation: 'w',
                headline: '¿Qué torre va a cada columna?',
                explanation:
                  'Al completar el desarrollo, decide qué torre conviene mover primero: normalmente la torre que ya tiene una columna semiabierta o la que necesita salir del rincón (Ta1-e1 o Ta1-d1) para que ambas trabajen juntas.',
                arrows: [
                  { from: 'a1', to: 'e1', brush: 'green' },
                  { from: 'a1', to: 'd1', brush: 'blue' },
                ],
              },
              {
                fen: 'r1bq1rk1/pp2bppp/2n1pn2/2pp4/3P4/2NBPN2/PPP2PPP/R1BQ1RK1 w - - 4 7',
                orientation: 'w',
                headline: 'La apertura termina cuando tus torres están conectadas',
                explanation:
                  'Puedes considerar terminada la fase de apertura en cuanto cumples los 4 hitos: centro disputado, piezas menores fuera, rey enrocado y torres conectadas. A partir de ahí comienza el plan de medio juego.',
              },
            ],
          },
          {
            id: 'f-7-14-challenge',
            sectionId: 'sec-14-opening-principles-2',
            kind: 'challenge',
            title: 'Desafío: Transición perfecta al medio juego',
            subtitle: 'Abre el centro contra un rey retrasado y coordina tus torres',
            exercises: [
              {
                id: 'ex-7-14-ch1',
                fen: 'r1bqk2r/ppp2ppp/2n2n2/2b1p3/2B1P3/2P2N2/PP1P1PPP/RNBQ1RK1 w kq - 1 6',
                orientation: 'w',
                prompt: 'Ya estás enrocado y el rey negro sigue en e8. ¡Golpea inmediatamente el centro con tu peón de d2 para abrir líneas!',
                steps: [
                  {
                    acceptedUcis: ['d2d4'],
                    commonMistakes: {
                      d2d3: 'd3 es demasiado tímida cuando tienes c3 preparado y el rey negro sigue atrapado en el centro.',
                    },
                    praise: '¡d4! Golpeas el centro con ganancia de tiempo sobre el alfil de c5 y abres columnas contra el rey negro.',
                    whyNotHint: 'Avanza tu peón de d2 dos pasos hasta d4 apoyado por tu peón de c3.',
                    hintArrow: { from: 'd2', to: 'd4', brush: 'green' },
                  },
                ],
              },
              {
                id: 'ex-7-14-ch2',
                fen: 'r1b1k2r/ppp2ppp/2n2n2/2b5/4P3/2N2N2/PPP2PPP/R1BQR1K1 w kq - 0 9',
                orientation: 'w',
                prompt: 'Tu torre ya controla la columna e frente al rey negro sin enrocar. ¡Avanza tu peón de e4 para echar al caballo de f6 y abrir el centro!',
                steps: [
                  {
                    acceptedUcis: ['e4e5'],
                    praise: '¡e5! Desalojas al defensor f6 con iniciativa explosiva frente al rey enemigo en el centro.',
                    whyNotHint: 'Empuja tu peón de e4 a e5 atacando al caballo negro de f6.',
                    hintArrow: { from: 'e4', to: 'e5', brush: 'green' },
                  },
                ],
              },
              {
                id: 'ex-7-14-ch3',
                fen: 'r2q1rk1/ppp2ppp/2npbn2/2b1p3/2B1P3/2NP1N2/PPPBQPPP/R4RK1 w - - 4 8',
                orientation: 'w',
                prompt: 'Tus piezas menores ya están desarrolladas y el rey está enrocado. Trae tu torre dormida de a1 hacia el centro para completar tu coordinación.',
                steps: [
                  {
                    acceptedUcis: ['a1e1', 'a1d1'],
                    praise: '¡Excelente coordinación! Todas tus piezas están activas y listas para el medio juego.',
                    whyNotHint: 'Centraliza tu torre de a1 llevándola a d1 o e1.',
                    hintArrow: { from: 'a1', to: 'e1', brush: 'green' },
                  },
                ],
              },
            ],
          },
        ],
      },
    ],
  },

  // =========================================================================
  // CAPÍTULO 8 — ESTRUCTURAS DE PEONES Y DEBILIDADES
  // =========================================================================
  {
    number: 8,
    title: 'Estructuras de peones y debilidades',
    levelLabel: 'Avanzado',
    accentColor: '#0D9488',
    bannerGradient: 'from-[#0F766E] to-[#14B8A6]',
    sections: [
      {
        id: 'sec-15-pawn-weaknesses',
        number: 15,
        chapterNumber: 8,
        title: 'Peones doblados, aislados, retrasados y pasados',
        summary: 'Aprende a leer el esqueleto de peones para saber dónde atacar y qué casillas ocupar.',
        lessons: [
          {
            id: 'f-8-15-theory',
            sectionId: 'sec-15-pawn-weaknesses',
            kind: 'theory',
            title: 'Teoría 1: Anatomía de los peones débiles y pasados',
            subtitle: 'Los peones no retroceden: cada avance crea fortalezas o debilidades eternas',
            theorySteps: [
              {
                fen: '6k1/pp3ppp/8/3p4/8/2N5/PP3PPP/3R2K1 w - - 0 1',
                orientation: 'w',
                headline: 'El Peón Aislado y su casilla de bloqueo',
                explanation:
                  'Un peón aislado (d5) no tiene peones aliados en las columnas vecinas (c ni e), por lo que solo puede ser defendido por piezas. La casilla justo delante (d4) es una casilla eterna ideal para bloquearlo con un caballo.',
                tip: 'Contra un peón aislado: bloquea la casilla delante de él con un caballo, cambia piezas y atácalo en el final.',
                arrows: [
                  { from: 'c3', to: 'd5', brush: 'green' },
                  { from: 'd1', to: 'd5', brush: 'green' },
                ],
                highlightSquares: [
                  { square: 'd5', brush: 'red' },
                  { square: 'd4', brush: 'blue' },
                ],
              },
              {
                fen: '6k1/p4ppp/8/1P6/8/8/5PPP/6K1 w - - 0 1',
                orientation: 'w',
                headline: 'El Peón Pasado: un criminal que debe ser detenido',
                explanation:
                  'Un peón pasado (b5) no tiene peones rivales delante ni en columnas adyacentes que puedan frenarlo. Como amenaza coronar, ata a las piezas enemigas y suele decidir los finales.',
                tip: '«Los peones pasados deben ser empujados» (Aron Nimzowitsch).',
                arrows: [{ from: 'b5', to: 'b8', brush: 'green' }],
                highlightSquares: [{ square: 'b5', brush: 'green' }],
              },
              {
                fen: '6k1/5ppp/2p5/2p5/8/8/PP3PPP/2R3K1 w - - 0 1',
                orientation: 'w',
                headline: 'Peones Doblados: falta de defensa mutua',
                explanation:
                  'Dos peones en la misma columna (c6 y c5) se estorban y no pueden defenderse entre sí. El peón delantero (c5) suele convertirse en un objetivo fácil para torres y caballos.',
                arrows: [{ from: 'c1', to: 'c5', brush: 'green' }],
                highlightSquares: [
                  { square: 'c5', brush: 'red' },
                  { square: 'c6', brush: 'yellow' },
                ],
              },
              {
                fen: '2rr2k1/pp3ppp/3p4/4p3/4P3/2N5/PP3PPP/2RR2K1 w - - 0 1',
                orientation: 'w',
                headline: 'El Peón Retrasado y su agujero delante',
                explanation:
                  'El peón negro de d6 quedó detrás de sus vecinos y ya no puede avanzar con seguridad porque d5 está controlada por las Blancas. Además, la casilla d5 delante de él es un puesto avanzado eterno para nuestro caballo.',
                arrows: [{ from: 'c3', to: 'd5', brush: 'green' }],
                highlightSquares: [
                  { square: 'd6', brush: 'red' },
                  { square: 'd5', brush: 'green' },
                ],
              },
            ],
          },
          {
            id: 'f-8-15-practice',
            sectionId: 'sec-15-pawn-weaknesses',
            kind: 'practice',
            title: 'Práctica 1: Explota peones débiles y pasados',
            subtitle: 'Captura o bloquea peones aislados y empuja un peón pasado ganador',
            exercises: [
              {
                id: 'ex-8-15-a',
                fen: '4r1k1/pp3ppp/8/3p4/8/2N5/PP3PPP/3R2K1 w - - 0 1',
                orientation: 'w',
                prompt: 'El peón negro de d5 está aislado y sin defensa. Captúralo ganando material limpio (asegurándote de no dejar mate en e1).',
                steps: [
                  {
                    acceptedUcis: ['c3d5'],
                    commonMistakes: {
                      d1d5: '¡Peligro mortal! Si mueves la torre de d1, abandonas la primera fila y Te1# es jaque mate.',
                    },
                    praise: '¡Cxd5! Capturas el peón aislado central manteniendo tu torre en d1 para vigilar la primera fila.',
                    whyNotHint: 'Captura el peón aislado de d5 con el caballo, manteniendo tu torre protegiendo la primera fila contra Te1#.',
                    hintArrow: { from: 'c3', to: 'd5', brush: 'green' },
                  },
                ],
              },
              {
                id: 'ex-8-15-b',
                fen: '8/5pk1/6p1/P6p/8/8/5PPP/6K1 w - - 0 1',
                orientation: 'w',
                prompt: 'Tienes un peón pasado alejado en a5 mientras el rey negro está lejos en el flanco de rey. ¡Empújalo ya!',
                steps: [
                  {
                    acceptedUcis: ['a5a6'],
                    praise: '¡a6! El peón pasado corre imparable hacia a8 fuera del cuadrado del rey negro.',
                    whyNotHint: 'Empuja tu peón pasado de la columna a antes de que el rey negro pueda acercarse.',
                    hintArrow: { from: 'a5', to: 'a6', brush: 'green' },
                  },
                ],
              },
              {
                id: 'ex-8-15-c',
                fen: '3r2k1/pp3ppp/4n3/3p4/8/5N2/PP3PPP/3R2K1 w - - 0 1',
                orientation: 'w',
                prompt: 'El peón negro en d5 está aislado y bien defendido por ahora. Instala tu caballo en la casilla ideal de bloqueo justo delante de él.',
                steps: [
                  {
                    acceptedUcis: ['f3d4'],
                    praise: '¡Cd4! Bloqueas el peón aislado en su casilla fija e impides que las Negras puedan liberarse con ...d4.',
                    whyNotHint: 'Lleva tu caballo de f3 a la casilla de bloqueo d4 justo delante del peón aislado.',
                    hintArrow: { from: 'f3', to: 'd4', brush: 'green' },
                  },
                ],
              },
            ],
          },
          {
            id: 'f-8-15-theory-2',
            sectionId: 'sec-15-pawn-weaknesses',
            kind: 'theory',
            title: 'Teoría 2: Rupturas para crear peón pasado y mayorías',
            subtitle: 'Cómo fabricar un peón pasado ganador cuando todavía no existe',
            theorySteps: [
              {
                fen: '8/ppp3k1/8/PPP5/8/8/6K1/8 w - - 0 1',
                orientation: 'w',
                headline: 'La ruptura de 3 contra 3 para crear un peón pasado',
                explanation:
                  'Cuando tres peones propios en quinta fila enfrentan a tres peones en séptima (a5-b5-c5 contra a7-b7-c7), el sacrificio temático 1.b6!! fuerza un peón pasado imparable: tras 1...cxb6 sigue 2.a6!! y tras 1...axb6 sigue 2.c6!!.',
                arrows: [
                  { from: 'b5', to: 'b6', brush: 'green' },
                  { from: 'a5', to: 'a6', brush: 'yellow' },
                ],
              },
              {
                fen: '8/5pk1/6p1/pp5p/8/P7/1P3PPP/6K1 w - - 0 1',
                orientation: 'w',
                headline: 'Peón pasado alejado: el señuelo perfecto',
                explanation:
                  'Un peón pasado alejado (en la columna a o b) obliga al rey enemigo a viajar lejos del centro para detenerlo. Mientras el rey rival está ocupado frenándolo, tu propio rey arrasa los peones del otro flanco.',
              },
              {
                fen: '2r3k1/5ppp/2p5/2p5/8/2N5/PP3PPP/2R3K1 w - - 0 1',
                orientation: 'w',
                headline: 'Fijar y rodear peones doblados',
                explanation:
                  'Contra peones doblados (como c6-c5), no te precipites a cambiarlos ni permitas que el rival los desdoble: rodéalos con piezas (Ca4, Tc1) para cobrar el peón delantero.',
                arrows: [{ from: 'c3', to: 'a4', brush: 'green' }],
              },
            ],
          },
          {
            id: 'f-8-15-challenge',
            sectionId: 'sec-15-pawn-weaknesses',
            kind: 'challenge',
            title: 'Desafío: Maestría en estructuras de peones',
            subtitle: 'Domina agujeros, rupturas de 3 contra 3 y ataques a peones doblados',
            exercises: [
              {
                id: 'ex-8-15-ch1',
                fen: '2rr2k1/pp3ppp/3p4/4p3/4P3/2N5/PP3PPP/2RR2K1 w - - 0 1',
                orientation: 'w',
                prompt: 'El peón negro en d6 es un peón retrasado. ¡Ocupa inmediatamente el agujero eterno delante de él con tu caballo!',
                steps: [
                  {
                    acceptedUcis: ['c3d5'],
                    praise: '¡Cd5! Tu caballo se instala para siempre delante del peón retrasado d6 y además amenaza Ce7+ doble.',
                    whyNotHint: 'Salta con tu caballo de c3 a la casilla fuerte d5, justo delante del peón retrasado d6.',
                    hintArrow: { from: 'c3', to: 'd5', brush: 'green' },
                  },
                ],
              },
              {
                id: 'ex-8-15-ch2',
                fen: '8/ppp3k1/8/PPP5/8/8/6K1/8 w - - 0 1',
                orientation: 'w',
                prompt: '¡Ruptura táctica de peones en 2 jugadas! Sacrifica el peón central para crear un peón pasado imparable que corona.',
                steps: [
                  {
                    acceptedUcis: ['b5b6'],
                    opponentReplyUci: 'c7b6',
                    commonMistakes: {
                      a5a6: 'a6 directo permite ...b6 cerrando el flanco y pierdes la ruptura ganadora.',
                      c5c6: 'c6 directo permite ...b6 bloqueando tus peones.',
                    },
                    praise: '¡b6!! El sacrificio central rompe la barrera negra y deja un camino libre hacia la coronación.',
                    whyNotHint: 'Empuja primero el peón del medio (b5 a b6) para forzar una captura que despeja el paso.',
                    hintArrow: { from: 'b5', to: 'b6', brush: 'green' },
                  },
                  {
                    acceptedUcis: ['a5a6'],
                    praise: '¡a6!! Tras ...bxa6 llega c6 y el peón de c corona imparable (y si no capturan, axb7 corona igual). ¡Obra maestra de finales!',
                    whyNotHint: 'Sacrifica ahora el peón de a5 avanzando a a6 para despejar la carrera del peón de c5.',
                    hintArrow: { from: 'a5', to: 'a6', brush: 'green' },
                  },
                ],
              },
              {
                id: 'ex-8-15-ch3',
                fen: '2r3k1/5ppp/2p5/2p5/8/2N5/PP3PPP/2R3K1 w - - 0 1',
                orientation: 'w',
                prompt: 'Las Negras tienen peones doblados y débiles en c6 y c5. Suma un segundo atacante sobre el peón delantero de c5.',
                steps: [
                  {
                    acceptedUcis: ['c3a4'],
                    praise: '¡Ca4! Ahora atacas el peón doblado de c5 con tu caballo y tu torre a la vez para cobrarlo.',
                    whyNotHint: 'Lleva tu caballo de c3 a a4 para sumar un segundo ataque sobre el peón débil de c5.',
                    hintArrow: { from: 'c3', to: 'a4', brush: 'green' },
                  },
                ],
              },
            ],
          },
        ],
      },
      {
        id: 'sec-16-pawn-chains',
        number: 16,
        chapterNumber: 8,
        title: 'Cadenas de peones y rupturas',
        summary: 'Cómo atacar la base de una cadena cerrada y abrir columnas en el momento exacto.',
        lessons: [
          {
            id: 'f-8-16-theory',
            sectionId: 'sec-16-pawn-chains',
            kind: 'theory',
            title: 'Teoría 1: Atacar la base de la cadena de peones',
            subtitle: 'El secreto estratégico detrás de la Francesa, Caro-Kann y Defensa India de Rey',
            theorySteps: [
              {
                fen: 'rnbqkbnr/pp3ppp/4p3/2ppP3/3P4/2P5/PP3PPP/RNBQKBNR b KQkq - 0 4',
                orientation: 'b',
                headline: 'La regla de Nimzowitsch: ataca la BASE',
                explanation:
                  'En la cadena blanca c3-d4-e5, el peón de e5 está muy bien defendido por d4, pero d4 es el sostén principal. Con ...c5 (y luego ...Cc6, ...Db6) las Negras minan la base d4 para derrumbar toda la cadena blanca.',
                tip: 'Mira siempre hacia dónde apunta tu cadena de peones: ataca en el flanco hacia el que señala tu punta de flecha.',
                arrows: [
                  { from: 'c5', to: 'd4', brush: 'green' },
                  { from: 'd4', to: 'e5', brush: 'yellow' },
                ],
                highlightSquares: [
                  { square: 'd4', brush: 'red' },
                  { square: 'c5', brush: 'green' },
                ],
              },
              {
                fen: 'r1bq1rk1/pp2npbp/2np2p1/2pPp3/2P1P3/2N1BN2/PP2BPPP/R2Q1RK1 b - - 0 10',
                orientation: 'b',
                headline: 'Cadenas opuestas: el golpe ...f5 en la India de Rey',
                explanation:
                  'Aquí la cadena negra d6-e5 apunta al flanco de rey, mientras la cadena blanca c4-d5 apunta al flanco de dama. Por eso el plan clásico negro es atacar la base e4 con la ruptura ...f5.',
                arrows: [
                  { from: 'f7', to: 'f5', brush: 'green' },
                  { from: 'e5', to: 'f4', brush: 'yellow' },
                ],
              },
              {
                fen: 'r1bq1rk1/pp2ppbp/2np1np1/2p5/3PP3/2N2N2/PP2BPPP/R1BQ1RK1 w - - 0 8',
                orientation: 'w',
                headline: 'Ruptura central para abrir líneas a tus piezas',
                explanation:
                  'Cuando tienes ventaja de desarrollo o piezas mejor colocadas, necesitas una ruptura de peón (como d5 o e5) para abrir columnas y diagonales y transformar tu ventaja posicional en ataque real.',
                arrows: [{ from: 'd4', to: 'd5', brush: 'green' }],
              },
            ],
          },
          {
            id: 'f-8-16-practice',
            sectionId: 'sec-16-pawn-chains',
            kind: 'practice',
            title: 'Práctica 1: Rompe la cadena enemiga',
            subtitle: 'Ejecuta las rupturas temáticas clásicas en Francesa, Peón de Dama e India de Rey',
            exercises: [
              {
                id: 'ex-8-16-a',
                fen: 'rnbqkbnr/ppp2ppp/4p3/3pP3/3P4/8/PPP2PPP/RNBQKBNR b KQkq - 0 3',
                orientation: 'b',
                prompt: 'Las Blancas acaban de fijar la cadena d4-e5 en la Defensa Francesa. Ejecuta la ruptura temática contra la base d4.',
                steps: [
                  {
                    acceptedUcis: ['c7c5'],
                    praise: '¡...c5! Golpeas inmediatamente la base d4 de la cadena blanca y abres camino a tu dama y caballo.',
                    whyNotHint: 'Ataca el peón blanco de d4 con tu peón del flanco de dama (...c5).',
                    hintArrow: { from: 'c7', to: 'c5', brush: 'green' },
                  },
                ],
              },
              {
                id: 'ex-8-16-b',
                fen: 'r1bq1rk1/ppp2ppp/2n2n2/3p4/3P4/2PB1N2/PP3PPP/R1BQR1K1 w - - 0 10',
                orientation: 'w',
                prompt: 'Tus piezas están listas para abrir el juego. Ejecuta la ruptura central c4 que golpea el sostén negro de d5.',
                steps: [
                  {
                    acceptedUcis: ['c3c4'],
                    praise: '¡c4! La ruptura presiona d5 y abre líneas para tus torres y alfiles activos.',
                    whyNotHint: 'Golpea el peón central negro de d5 avanzando tu peón de c3 a c4.',
                    hintArrow: { from: 'c3', to: 'c4', brush: 'green' },
                  },
                ],
              },
              {
                id: 'ex-8-16-c',
                fen: 'r1bq1rk1/pp2npbp/2np2p1/2pPp3/2P1P3/2N1BN2/PP2BPPP/R2Q1RK1 b - - 0 10',
                orientation: 'b',
                prompt: 'El centro está cerrado (c4-d5-e4 contra c5-d6-e5). ¡Lanza la ruptura temática de la India de Rey contra la base e4!',
                steps: [
                  {
                    acceptedUcis: ['f7f5'],
                    praise: '¡...f5! Golpeas la base de la cadena blanca en el flanco de rey iniciando el famoso ataque negro de la India de Rey.',
                    whyNotHint: 'Avanza tu peón de f7 dos casillas (...f5) para atacar el peón blanco de e4.',
                    hintArrow: { from: 'f7', to: 'f5', brush: 'green' },
                  },
                ],
              },
            ],
          },
          {
            id: 'f-8-16-theory-2',
            sectionId: 'sec-16-pawn-chains',
            kind: 'theory',
            title: 'Teoría 2: El ataque de minorías y rupturas preparadas',
            subtitle: 'Cómo crear debilidades permanentes en el flanco de dama enemigo',
            theorySteps: [
              {
                fen: 'r2q1rk1/pp3ppp/2p1pn2/3p4/1P1P4/2PBPN2/P4PPP/R2Q1RK1 w - - 0 12',
                orientation: 'w',
                headline: 'El Ataque de Minorías (estructura Carlsbad)',
                explanation:
                  'Cuando tienes 2 peones contra 3 en el flanco de dama (a2-b4 contra a7-b7-c6), empujar b4-b5 choca contra c6. Tras bxc6, las Negras quedan con un peón aislado o retrasado muy vulnerable para el resto de la partida.',
                arrows: [{ from: 'b4', to: 'b5', brush: 'green' }],
                highlightSquares: [{ square: 'c6', brush: 'red' }],
              },
              {
                fen: 'r2q1rk1/pp2bppp/2n1p3/2ppP3/3P4/2P5/PP1NBPPP/R1BQ1RK1 w - - 0 9',
                orientation: 'w',
                headline: 'Ruptura de expansión f4-f5 en cadenas cerradas',
                explanation:
                  'Con el peón blanco en e5 apuntando al flanco de rey, apoyar el avance f4 prepara f5 para abrir la columna f a tu torre y desmantelar el escudo del rey negro.',
                arrows: [{ from: 'f2', to: 'f4', brush: 'green' }],
              },
              {
                fen: 'r1bqkbnr/pp3ppp/2p1p3/3pPb2/3P4/2P2N2/PP3PPP/RNBQKB1R b KQkq - 1 5',
                orientation: 'b',
                headline: 'Cuándo esperar un tiempo antes de romper',
                explanation:
                  'En la Caro-Kann del Avance, las Negras sacan primero el alfil a f5 y juegan ...e6 ANTES de golpear con ...c5, asegurándose de que el alfil nunca quede encerrado tras sus propios peones.',
                arrows: [{ from: 'c6', to: 'c5', brush: 'green' }],
              },
            ],
          },
          {
            id: 'f-8-16-challenge',
            sectionId: 'sec-16-pawn-chains',
            kind: 'challenge',
            title: 'Desafío: Planes de ruptura de Gran Maestro',
            subtitle: 'Ejecuta el ataque de minorías, la expansión f4 y la ruptura Caro-Kann',
            exercises: [
              {
                id: 'ex-8-16-ch1',
                fen: 'r2q1rk1/pp3ppp/2p1pn2/3p4/1P1P4/2PBPN2/P4PPP/R2Q1RK1 w - - 0 12',
                orientation: 'w',
                prompt: 'Estructura clásica de Carlsbad: ejecuta el golpe clave del ataque de minorías para debilitar c6.',
                steps: [
                  {
                    acceptedUcis: ['b4b5'],
                    praise: '¡b5! Desatas el clásico ataque de minorías para provocar una debilidad crónica en la columna c.',
                    whyNotHint: 'Empuja tu peón de b4 a b5 chocando directamente contra el peón negro de c6.',
                    hintArrow: { from: 'b4', to: 'b5', brush: 'green' },
                  },
                ],
              },
              {
                id: 'ex-8-16-ch2',
                fen: 'r2q1rk1/pp2bppp/2n1p3/2ppP3/3P4/2P5/PP1NBPPP/R1BQ1RK1 w - - 0 9',
                orientation: 'w',
                prompt: 'Tu cadena de peones d4-e5 apunta al flanco de rey. Lanza el avance temático que refuerza e5 y prepara la ruptura f5.',
                steps: [
                  {
                    acceptedUcis: ['f2f4'],
                    praise: '¡f4! Sostienes firmemente e5 y preparas el ataque de peones sobre el enroque negro.',
                    whyNotHint: 'Avanza tu peón de f2 dos casillas hasta f4.',
                    hintArrow: { from: 'f2', to: 'f4', brush: 'green' },
                  },
                ],
              },
              {
                id: 'ex-8-16-ch3',
                fen: 'r1bqkbnr/pp3ppp/2p1p3/3pPb2/3P4/2P2N2/PP3PPP/RNBQKB1R b KQkq - 1 5',
                orientation: 'b',
                prompt: 'Tu alfil ya salió fuera de la cadena (f5) y e6 está firme. ¡Ahora sí, golpea la base blanca d4 con la ruptura temática!',
                steps: [
                  {
                    acceptedUcis: ['c6c5'],
                    praise: '¡...c5! Momento perfecto: atacas la base d4 de la cadena blanca con todas tus piezas listas para activarse.',
                    whyNotHint: 'Avanza tu peón de c6 a c5 atacando el peón central blanco de d4.',
                    hintArrow: { from: 'c6', to: 'c5', brush: 'green' },
                  },
                ],
              },
            ],
          },
        ],
      },
    ],
  },

  // =========================================================================
  // CAPÍTULO 9 — ENTENDER LA POSICIÓN Y SEGURIDAD DEL REY
  // =========================================================================
  {
    number: 9,
    title: 'Posición y seguridad del rey',
    levelLabel: 'Avanzado',
    accentColor: '#E11D48',
    bannerGradient: 'from-[#BE123C] to-[#F43F5E]',
    sections: [
      {
        id: 'sec-17-king-safety',
        number: 17,
        chapterNumber: 9,
        title: 'Seguridad del rey y ataques al enroque',
        summary: 'Protege el escudo de peones de tu rey y aprende a demoler enroques debilitados.',
        lessons: [
          {
            id: 'f-9-17-theory',
            sectionId: 'sec-17-king-safety',
            kind: 'theory',
            title: 'Teoría 1: El escudo del rey y las grietas mortales',
            subtitle: 'Por qué mover los peones frente a tu rey puede costarte la partida',
            theorySteps: [
              {
                fen: 'r4rk1/ppp2p1p/3p2p1/8/2B5/5Q2/PPP2PPP/4R1K1 w - - 0 1',
                orientation: 'w',
                headline: 'Debilidades de color alrededor del rey',
                explanation:
                  'Cuando el rival mueve ...g6 y ha perdido su alfil de casillas oscuras, las casillas f6 y h6 quedan como agujeros eternos. Dama + Alfil (o Dama + Torre) pueden infiltrarse ahí para construir una red de mate.',
                tip: 'Evita mover innecesariamente los 3 peones (f-g-h) que protegen a tu rey enrocado.',
                arrows: [{ from: 'f3', to: 'f6', brush: 'green' }],
                highlightSquares: [
                  { square: 'f6', brush: 'red' },
                  { square: 'h6', brush: 'red' },
                ],
              },
              {
                fen: 'r2q1rk1/ppp2ppp/2n5/8/2B5/5Q2/PPP2PPP/R4RK1 w - - 0 1',
                orientation: 'w',
                headline: 'El punto f7 / f2: el talón de Aquiles',
                explanation:
                  'Al comienzo de la partida, f7 (y f2) solo está defendido por el rey. Apuntar múltiples piezas (alfil en c4 + dama en f3) hacia f7 crea amenazas inmediatas de mate o ganancia de material.',
                arrows: [
                  { from: 'c4', to: 'f7', brush: 'green' },
                  { from: 'f3', to: 'f7', brush: 'green' },
                ],
                highlightSquares: [{ square: 'f7', brush: 'red' }],
              },
              {
                fen: 'r2q1rk1/ppp2p1p/2np2p1/4p3/2B1P2P/2NP4/PPP2PP1/R2Q1RK1 w - - 0 11',
                orientation: 'w',
                headline: 'El gancho de ataque (h4-h5 contra ...g6)',
                explanation:
                  'Un peón avanzado en el enroque rival (como ...g6 o ...h6) sirve de «gancho»: al empujar tu peón h hasta h5, obligas a abrir la columna h para tu torre directamente contra el rey enemigo.',
                arrows: [{ from: 'h4', to: 'h5', brush: 'green' }],
                highlightSquares: [{ square: 'g6', brush: 'red' }],
              },
            ],
          },
          {
            id: 'f-9-17-practice',
            sectionId: 'sec-17-king-safety',
            kind: 'practice',
            title: 'Práctica 1: Ataca al rey debilitado',
            subtitle: 'Aprovecha las grietas del enroque, el gancho h5 y el punto f7',
            exercises: [
              {
                id: 'ex-9-17-a',
                fen: 'r4rk1/ppp2p2/3p2pQ/8/8/8/PPP2PPP/4R1K1 w - - 0 1',
                orientation: 'w',
                prompt: 'Tu dama ya se infiltró en las casillas oscuras débiles (h6). Trae la torre al ataque mediante el «ascensor de torre» por la tercera fila.',
                steps: [
                  {
                    acceptedUcis: ['e1e3'],
                    praise: '¡Te3! El famoso «ascensor de torre»: amenaza Th3 y Dh7#/Dh8# imparable.',
                    whyNotHint: 'Eleva tu torre por la columna e (e3) para pasarla luego a la columna h y rematar al rey negro.',
                    hintArrow: { from: 'e1', to: 'e3', brush: 'green' },
                  },
                ],
              },
              {
                id: 'ex-9-17-b',
                fen: 'r1bqkbnr/1ppp1ppp/p1n5/4p3/2B1P3/5Q2/PPPP1PPP/RNB1K1NR w KQkq - 0 4',
                orientation: 'w',
                prompt: 'Las Negras ignoraron la debilidad del punto f7 jugando 3...a6??. ¡Castígalo con jaque mate inmediato sobre f7!',
                steps: [
                  {
                    acceptedUcis: ['f3f7'],
                    commonMistakes: {
                      c4f7: 'Axf7+ da jaque, pero el rey negro escapa a e7. Con la Dama en f7 apoyada por tu alfil es mate directo.',
                    },
                    praise: '¡Dxf7# Jaque mate! El punto f7 solo estaba protegido por el rey y tu batería Dama + Alfil remata al instante.',
                    whyNotHint: 'Captura el peón de f7 con la dama (apoyada por el alfil de c4) para dar mate en 1.',
                    hintArrow: { from: 'f3', to: 'f7', brush: 'green' },
                  },
                ],
              },
              {
                id: 'ex-9-17-c',
                fen: 'r2q1rk1/ppp2p1p/2np2p1/4p3/2B1P2P/2NP4/PPP2PP1/R2Q1RK1 w - - 0 11',
                orientation: 'w',
                prompt: 'Las Negras debilitaron su enroque con ...g6. ¡Lanza el golpe h5 usando ese peón como gancho para abrir la columna h!',
                steps: [
                  {
                    acceptedUcis: ['h4h5'],
                    praise: '¡h5! Desgarras el escudo del enroque negro abriendo la columna h para tu ataque.',
                    whyNotHint: 'Empuja tu peón de h4 a h5 chocando contra el peón negro de g6.',
                    hintArrow: { from: 'h4', to: 'h5', brush: 'green' },
                  },
                ],
              },
            ],
          },
          {
            id: 'f-9-17-theory-2',
            sectionId: 'sec-17-king-safety',
            kind: 'theory',
            title: 'Teoría 2: Demoler el fianchetto y defensa profiláctica',
            subtitle: 'Cómo cambiar al alfil defensor del rey y cómo salvar tu propio enroque',
            theorySteps: [
              {
                fen: 'r2q1rk1/ppp1ppbp/2np1np1/8/3PP3/2N1BP2/PPPQ2PP/2KR1B1R w - - 0 9',
                orientation: 'w',
                headline: 'La maniobra Dd2 + Ah6 contra el fianchetto',
                explanation:
                  'En estructuras con fianchetto (...g6 y ...Ag7), el alfil de g7 es la pieza que sostiene todas las casillas oscuras del rey. Al plantear la batería Dd2-Ae3 y jugar Ah6, obligas a cambiar ese defensor insustituible.',
                arrows: [{ from: 'e3', to: 'h6', brush: 'green' }],
                highlightSquares: [{ square: 'g7', brush: 'red' }],
              },
              {
                fen: 'r4rk1/ppp2ppp/2n5/8/8/2B3Q1/PPP2PPP/4R1K1 b - - 0 1',
                orientation: 'b',
                headline: 'Defensa serena: bloquear la diagonal letal',
                explanation:
                  'Cuando el rival amenaza mate directo (Dxg7#), mantén la calma: busca la jugada defensiva que cierra la amenaza con el mínimo daño estructural (aquí ...g6 frena el mate al instante sin perder material).',
                arrows: [{ from: 'g7', to: 'g6', brush: 'green' }],
              },
              {
                fen: '5rk1/ppp2p1p/5Qp1/4r3/8/2B1R3/PPP2PPP/6K1 w - - 0 1',
                orientation: 'w',
                headline: 'Eliminar bloqueadores de la gran diagonal',
                explanation:
                  'Cuando tu dama y tu alfil apuntan a g7 y solo una pieza rival interrumpe la gran diagonal (aquí Te5), capturar al bloqueador con una torre (Txe5) desata una doble amenaza de mate imparable.',
                arrows: [
                  { from: 'e3', to: 'e5', brush: 'green' },
                  { from: 'c3', to: 'g7', brush: 'yellow' },
                ],
              },
            ],
          },
          {
            id: 'f-9-17-challenge',
            sectionId: 'sec-17-king-safety',
            kind: 'challenge',
            title: 'Desafío: Ataque y defensa alrededor del rey',
            subtitle: 'Demuele fianchettos, defiende amenazas de mate y remata por la gran diagonal',
            exercises: [
              {
                id: 'ex-9-17-ch1',
                fen: 'r2q1rk1/ppp1ppbp/2np1np1/8/3PP3/2N1BP2/PPPQ2PP/2KR1B1R w - - 0 9',
                orientation: 'w',
                prompt: 'Tienes enroques opuestos y la batería Dd2-Ae3 lista. ¡Propón el cambio del alfil defensor del fianchetto negro!',
                steps: [
                  {
                    acceptedUcis: ['e3h6'],
                    praise: '¡Ah6! Eliminas el alfil de g7 dejando al rey negro indefenso en las casillas oscuras.',
                    whyNotHint: 'Lleva tu alfil de e3 a h6 (apoyado por tu dama de d2) para cambiar el alfil negro de g7.',
                    hintArrow: { from: 'e3', to: 'h6', brush: 'green' },
                  },
                ],
              },
              {
                id: 'ex-9-17-ch2',
                fen: 'r4rk1/ppp2ppp/2n5/8/8/2B3Q1/PPP2PPP/4R1K1 b - - 0 1',
                orientation: 'b',
                prompt: 'Las Blancas amenazan Dxg7# en 1 jugada con su batería Dama + Alfil. ¡Defiende el mate de forma limpia!',
                steps: [
                  {
                    acceptedUcis: ['g7g6', 'f7f6'],
                    commonMistakes: {
                      c6d4: 'Cd4 parece activo, pero ignora la amenaza mortal y permite Dxg7# inmediato.',
                    },
                    praise: '¡Defensa exacta! Cortas la gran diagonal y neutralizas el mate en g7 manteniendo igualdad material.',
                    whyNotHint: 'Cierra la gran diagonal a1-h8 avanzando el peón de g7 (o f7) para frenar Dxg7#.',
                    hintArrow: { from: 'g7', to: 'g6', brush: 'green' },
                  },
                ],
              },
              {
                id: 'ex-9-17-ch3',
                fen: '5rk1/ppp2p1p/5Qp1/4r3/8/2B1R3/PPP2PPP/6K1 w - - 0 1',
                orientation: 'w',
                prompt: 'La torre negra en e5 bloquea la diagonal letal de tu alfil hacia g7. ¡Elimínala y da jaque mate en 2 jugadas!',
                steps: [
                  {
                    acceptedUcis: ['e3e5'],
                    opponentReplyUci: 'f8e8',
                    commonMistakes: {
                      c3e5: 'Axe5 también gana, pero capturar con la torre (Txe5) mantiene tu alfil en la gran diagonal amenazando Dg7# al instante.',
                    },
                    praise: '¡Txe5! Despejas la gran diagonal y amenazas Dg7# y Te8# al mismo tiempo.',
                    whyNotHint: 'Captura la torre negra de e5 con tu torre de e3 para mantener vivo tu alfil en c3.',
                    hintArrow: { from: 'e3', to: 'e5', brush: 'green' },
                  },
                  {
                    acceptedUcis: ['f6g7', 'e5e8'],
                    praise: '¡Jaque mate! La coordinación entre la gran diagonal y la octava fila destruyó el enroque negro.',
                    whyNotHint: 'Remata con Dg7# (o Txe8#) aprovechando el apoyo de tu alfil de c3.',
                    hintArrow: { from: 'f6', to: 'g7', brush: 'green' },
                  },
                ],
              },
            ],
          },
        ],
      },
      {
        id: 'sec-18-outposts-pieces',
        number: 18,
        chapterNumber: 9,
        title: 'Casillas fuertes, puestos avanzados y actividad',
        summary: 'Instala caballos en puestos avanzados eternos y distingue un alfil bueno de uno malo.',
        lessons: [
          {
            id: 'f-9-18-theory',
            sectionId: 'sec-18-outposts-pieces',
            kind: 'theory',
            title: 'Teoría 1: Puestos avanzados y Alfil bueno vs. malo',
            subtitle: 'Cómo lograr ventaja posicional sin necesidad de sacrificar nada',
            theorySteps: [
              {
                fen: 'r2q1rk1/pp3ppp/2p1b3/3pP3/3P4/2N5/PP3PPP/R2Q1RK1 w - - 0 1',
                orientation: 'w',
                headline: 'Alfil malo: encerrado tras sus propios peones',
                explanation:
                  'Un alfil es «malo» cuando sus propios peones centrales están fijos en casillas del MISMO color que el alfil (aquí c6 y d5 bloquean al alfil de casillas claras de e6). En cambio, las piezas que operan entre esas casillas dominan la partida.',
                highlightSquares: [
                  { square: 'e6', brush: 'red' },
                  { square: 'd5', brush: 'yellow' },
                  { square: 'c6', brush: 'yellow' },
                ],
              },
              {
                fen: 'r2q1rk1/pp2bppp/2p5/3pN3/3P4/8/PP3PPP/R2Q1RK1 w - - 0 1',
                orientation: 'w',
                headline: 'El Puesto Avanzado (Outpost)',
                explanation:
                  'Una casilla en campo rival (como e5 o d5) que NO puede ser atacada por ningún peón enemigo y está apoyada por un peón propio se llama puesto avanzado. Un caballo instalado ahí vale tanto como una torre.',
                arrows: [
                  { from: 'd4', to: 'e5', brush: 'blue' },
                  { from: 'e5', to: 'f7', brush: 'green' },
                  { from: 'e5', to: 'c6', brush: 'green' },
                ],
                highlightSquares: [{ square: 'e5', brush: 'green' }],
              },
              {
                fen: '1r4k1/pp3ppp/8/8/8/8/PP3PPP/3R2K1 w - - 0 1',
                orientation: 'w',
                headline: 'La Séptima Fila: el paraíso de las torres',
                explanation:
                  'Una torre en la séptima fila (o segunda si juegas con Negras) corta al rey rival en la última fila y ataca de costado toda la cadena de peones enemigos. A menudo compensa incluso un peón de menos.',
                arrows: [
                  { from: 'd1', to: 'd7', brush: 'green' },
                  { from: 'd7', to: 'b7', brush: 'yellow' },
                ],
                highlightSquares: [{ square: 'd7', brush: 'green' }],
              },
            ],
          },
          {
            id: 'f-9-18-practice',
            sectionId: 'sec-18-outposts-pieces',
            kind: 'practice',
            title: 'Práctica 1: Ocupa casillas fuertes y séptima fila',
            subtitle: 'Instala caballos eternos, invade la séptima y cambia tu alfil malo',
            exercises: [
              {
                id: 'ex-9-18-a',
                fen: 'r4rk1/pp3ppp/3pb3/4p3/4P3/2N5/PP3PPP/R3R1K1 w - - 0 1',
                orientation: 'w',
                prompt: 'Las Negras ya no tienen peón c y su peón e está en e5, dejando un puesto avanzado eterno en d5. ¡Instala tu caballo ahí!',
                steps: [
                  {
                    acceptedUcis: ['c3d5'],
                    praise: '¡Cd5! Un caballo eterno en el corazón del tablero que ningún peón negro podrá expulsar nunca.',
                    whyNotHint: 'Lleva tu caballo de c3 a la casilla fuerte central d5.',
                    hintArrow: { from: 'c3', to: 'd5', brush: 'green' },
                  },
                ],
              },
              {
                id: 'ex-9-18-b',
                fen: '1r4k1/pp3ppp/8/8/8/8/PP3PPP/3R2K1 w - - 0 1',
                orientation: 'w',
                prompt: 'La columna d está completamente abierta. ¡Invade la séptima fila con tu torre para cortar al rey negro y presionar sus peones!',
                steps: [
                  {
                    acceptedUcis: ['d1d7'],
                    praise: '¡Td7! Tu torre en séptima ata al rey negro a la octava fila y apunta a todos sus peones.',
                    whyNotHint: 'Lleva tu torre de d1 hasta la séptima fila (d7).',
                    hintArrow: { from: 'd1', to: 'd7', brush: 'green' },
                  },
                ],
              },
              {
                id: 'ex-9-18-c',
                fen: 'r2q1rk1/pp3ppp/2pbpn2/3p4/3P4/1PP1PN2/P4PPP/R1BQ1RK1 w - - 0 11',
                orientation: 'w',
                prompt: 'Tu alfil de c1 choca contra tus peones c3 y e3 (alfil malo), mientras el alfil negro de d6 es muy activo. ¡Propón cambiarlos por la diagonal a3-f8!',
                steps: [
                  {
                    acceptedUcis: ['c1a3'],
                    praise: '¡Aa3! Excelente estrategia: cambias tu alfil malo por el mejor alfil del rival.',
                    whyNotHint: 'Lleva tu alfil de c1 a a3 ofreciendo el cambio directo contra el alfil negro de d6.',
                    hintArrow: { from: 'c1', to: 'a3', brush: 'green' },
                  },
                ],
              },
            ],
          },
          {
            id: 'f-9-18-theory-2',
            sectionId: 'sec-18-outposts-pieces',
            kind: 'theory',
            title: 'Teoría 2: Maniobras hacia puestos avanzados y pareja de alfiles',
            subtitle: 'Cómo planear rutas de caballo de 2 jugadas y aprovechar posiciones abiertas',
            theorySteps: [
              {
                fen: 'r4rk1/pp2bppp/2p1p3/3p4/3P4/2N1P3/PP3PPP/R2R2K1 w - - 0 16',
                orientation: 'w',
                headline: 'Rutas de caballo (Ca4-c5)',
                explanation:
                  'A veces un puesto avanzado (como c5) está a dos saltos de distancia. No temas llevar el caballo al borde (Ca4) durante un turno si su destino final es un puesto avanzado dominante en c5.',
                arrows: [
                  { from: 'c3', to: 'a4', brush: 'green' },
                  { from: 'a4', to: 'c5', brush: 'yellow' },
                ],
              },
              {
                fen: '3r2k1/pp2bppp/2p1p3/3p4/3P4/2P1PN2/PP3PPP/3R2K1 w - - 0 18',
                orientation: 'w',
                headline: 'El puesto avanzado apoyado en e5',
                explanation:
                  'En estructuras de Peón de Dama (d4 contra d5), la casilla e5 sostenida por d4 es un trampolín formidable para el caballo de f3, controlando todo el centro y el flanco de rey.',
                arrows: [{ from: 'f3', to: 'e5', brush: 'green' }],
              },
              {
                fen: 'r4rk1/pp3ppp/2p5/8/8/2B2B2/PP3PPP/R4RK1 w - - 0 18',
                orientation: 'w',
                headline: 'La fuerza de la pareja de alfiles en tablero abierto',
                explanation:
                  'Cuando el centro está abierto y hay juego en ambos flancos, dos alfiles juntos se complementan (uno cubre casillas claras y el otro oscuras) superando claramente a dos caballos o a alfil + caballo.',
                tip: 'Si tienes pareja de alfiles, abre la posición con rupturas de peón; si juegas contra ella, mantén el centro cerrado.',
              },
            ],
          },
          {
            id: 'f-9-18-challenge',
            sectionId: 'sec-18-outposts-pieces',
            kind: 'challenge',
            title: 'Desafío: Dominio posicional y actividad',
            subtitle: 'Infiltra la séptima, ocupa e5 y traza la ruta hacia c5',
            exercises: [
              {
                id: 'ex-9-18-ch1',
                fen: '4r1k1/pp3ppp/8/3p4/3P4/1P2P3/P4PPP/2R3K1 w - - 0 22',
                orientation: 'w',
                prompt: 'Tu torre domina la columna abierta c. ¡Infiltrate en la séptima fila atacando de inmediato el peón de b7!',
                steps: [
                  {
                    acceptedUcis: ['c1c7'],
                    praise: '¡Tc7! Torre en séptima fila atacando b7 y atando completamente a las piezas negras.',
                    whyNotHint: 'Lleva tu torre de c1 hasta c7 para atacar el flanco de dama negro desde la séptima fila.',
                    hintArrow: { from: 'c1', to: 'c7', brush: 'green' },
                  },
                ],
              },
              {
                id: 'ex-9-18-ch2',
                fen: '3r2k1/pp2bppp/2p1p3/3p4/3P4/2P1PN2/PP3PPP/3R2K1 w - - 0 18',
                orientation: 'w',
                prompt: 'Tu peón de d4 respalda una casilla central excelente que ningún peón negro controla ahora mismo. ¡Instala tu caballo ahí!',
                steps: [
                  {
                    acceptedUcis: ['f3e5'],
                    praise: '¡Ce5! Puesto avanzado central que domina c6, d7, f7 y g6 al mismo tiempo.',
                    whyNotHint: 'Salta con tu caballo de f3 a la casilla fuerte central e5.',
                    hintArrow: { from: 'f3', to: 'e5', brush: 'green' },
                  },
                ],
              },
              {
                id: 'ex-9-18-ch3',
                fen: 'r4rk1/pp2bppp/2p1p3/3p4/3P4/2N1P3/PP3PPP/R2R2K1 w - - 0 16',
                orientation: 'w',
                prompt: 'Quieres instalar tu caballo en la casilla fuerte c5 en 2 jugadas. ¡Inicia la maniobra posicional desde c3!',
                steps: [
                  {
                    acceptedUcis: ['c3a4'],
                    praise: '¡Ca4! Una gran maniobra posicional: el próximo salto será Cc5 dominando b7 y e6.',
                    whyNotHint: 'Lleva tu caballo de c3 a a4 con destino al puesto avanzado c5.',
                    hintArrow: { from: 'c3', to: 'a4', brush: 'green' },
                  },
                ],
              },
            ],
          },
        ],
      },
    ],
  },

  // =========================================================================
  // CAPÍTULO 10 — ENTENDER UNA PARTIDA Y APROVECHAR VENTAJAS
  // =========================================================================
  {
    number: 10,
    title: 'Entender una partida y aprovechar ventajas',
    levelLabel: 'Maestría',
    accentColor: '#4F46E5',
    bannerGradient: 'from-[#4338CA] to-[#6366F1]',
    sections: [
      {
        id: 'sec-19-evaluate-plan',
        number: 19,
        chapterNumber: 10,
        title: 'Evaluar la posición y crear un plan',
        summary: 'Checklist de 4 preguntas para entender cualquier posición y decidir tu plan.',
        lessons: [
          {
            id: 'f-10-19-theory',
            sectionId: 'sec-19-evaluate-plan',
            kind: 'theory',
            title: 'Teoría 1: Los 4 pilares para entender cualquier posición',
            subtitle: 'Cómo piensan los maestros cuando terminan la apertura',
            theorySteps: [
              {
                fen: 'r1bq1rk1/pp2bppp/2n1pn2/3p4/3P4/2NBPN2/PP3PPP/R1BQ1RK1 w - - 0 9',
                orientation: 'w',
                headline: 'Checklist de evaluación en 15 segundos',
                explanation:
                  'Antes de elegir jugada, revisa siempre en este orden: 1) Seguridad de ambos reyes, 2) Material, 3) Actividad de piezas (¿cuál es mi pieza peor colocada?), 4) Estructura de peones y casillas débiles.',
                tip: 'Truco de Gran Maestro: localiza tu pieza menos activa (aquí el alfil de c1) y traza un plan para mejorarla.',
                arrows: [{ from: 'c1', to: 'd2', brush: 'green' }],
                highlightSquares: [{ square: 'c1', brush: 'yellow' }],
              },
              {
                fen: '2r2rk1/pp3ppp/2n1p3/3p4/3P4/2P1PN2/PP3PPP/2R2RK1 w - - 0 15',
                orientation: 'w',
                headline: 'Disputa la única columna abierta',
                explanation:
                  'Si la posición está equilibrada y no hay tácticas inmediatas, lucha por la columna abierta (c), prepara rupturas y evita regalar debilidades. El ajedrez posicional consiste en acumular pequeñas mejoras.',
                arrows: [{ from: 'c3', to: 'c4', brush: 'green' }],
                highlightSquares: [{ square: 'c1', brush: 'blue' }],
              },
              {
                fen: '2r2rk1/pp3ppp/4p3/3p4/3P4/4PN2/PPR2PPP/5RK1 w - - 0 18',
                orientation: 'w',
                headline: 'Doblar torres para conquistar la columna',
                explanation:
                  'Una torre sola en una columna abierta puede ser disputada fácilmente, pero doblar ambas torres (Tc2 + Tf1-c1) crea una presión abrumadora que fuerza la invasión en séptima u octava fila.',
                arrows: [{ from: 'f1', to: 'c1', brush: 'green' }],
              },
            ],
          },
          {
            id: 'f-10-19-practice',
            sectionId: 'sec-19-evaluate-plan',
            kind: 'practice',
            title: 'Práctica 1: Elige el plan posicional correcto',
            subtitle: 'Disputa la columna abierta, revisa tácticas y mejora tu peor pieza',
            exercises: [
              {
                id: 'ex-10-19-a',
                fen: '2r3k1/pp3ppp/4p3/3p4/3P4/4PN2/PP3PPP/R5K1 w - - 0 20',
                orientation: 'w',
                prompt: 'La columna c es la única columna abierta y ahora mismo la domina la torre negra de c8. ¡Disputa la columna con tu torre!',
                steps: [
                  {
                    acceptedUcis: ['a1c1'],
                    praise: '¡Tc1! Nunca cedas sin luchar la única columna abierta: si cambian torres tu rey entra rápido al centro, y si se apartan tomas la columna.',
                    whyNotHint: 'Lleva tu torre de a1 a la columna abierta c1 para oponerte a la torre negra de c8.',
                    hintArrow: { from: 'a1', to: 'c1', brush: 'green' },
                  },
                ],
              },
              {
                id: 'ex-10-19-b',
                fen: 'r4rk1/pp3ppp/2p1b3/4p3/4P3/5N2/PP3PPP/R3R1K1 w - - 0 16',
                orientation: 'w',
                prompt: 'Antes de trazar planes lentos, revisa siempre si el rival dejó algo sin defensa. ¡Cobra el peón central gratis!',
                steps: [
                  {
                    acceptedUcis: ['f3e5'],
                    praise: '¡Cxe5! Siempre combina evaluación estratégica con chequeo táctico: un peón central gratis es una ventaja decisiva.',
                    whyNotHint: 'Tu caballo de f3 puede capturar directamente el peón central negro indefenso de e5.',
                    hintArrow: { from: 'f3', to: 'e5', brush: 'green' },
                  },
                ],
              },
              {
                id: 'ex-10-19-c',
                fen: 'r2q1rk1/pp2bppp/2n1pn2/3p4/3P4/2PBPN2/PP3PPP/RNBQ1RK1 w - - 0 9',
                orientation: 'w',
                prompt: 'Aplica la regla de mejorar tu peor pieza: activa tu caballo dormido de b1 hacia el centro para apoyar e4.',
                steps: [
                  {
                    acceptedUcis: ['b1d2'],
                    praise: '¡Cbd2! Mejoras tu pieza menos activa y preparas la ruptura temática e4.',
                    whyNotHint: 'Desarrolla tu caballo de b1 a d2 para completar el desarrollo y preparar e4.',
                    hintArrow: { from: 'b1', to: 'd2', brush: 'green' },
                  },
                ],
              },
            ],
          },
          {
            id: 'f-10-19-theory-2',
            sectionId: 'sec-19-evaluate-plan',
            kind: 'theory',
            title: 'Teoría 2: Profilaxis y el principio de las dos debilidades',
            subtitle: 'Piensa primero en los planes del rival y estira su defensa en dos frentes',
            theorySteps: [
              {
                fen: 'r1bq1rk1/ppp2ppp/2np1n2/2b1p3/2B1P3/2NP1N2/PPP2PPP/R1BQ1RK1 w - - 2 7',
                orientation: 'w',
                headline: 'Profilaxis: pregúntate «¿Qué quiere hacer mi rival?»',
                explanation:
                  'El gran secreto de Karpov y Carlsen es la profilaxis: antes de ejecutar tu plan, mira qué molesta idea prepara el rival (como ...Ag4 clavando tu caballo de f3) y prevéngala con una jugada útil como h3 o Ae3.',
                tip: 'Una buena jugada profiláctica frena el plan enemigo mientras mejora tu propia posición.',
                arrows: [{ from: 'h2', to: 'h3', brush: 'green' }],
              },
              {
                fen: '6k1/pp3ppp/4p3/3p4/3P4/4P3/PP3PPP/6K1 w - - 0 32',
                orientation: 'w',
                headline: 'Activar al Rey en cuanto caen las damas',
                explanation:
                  'En cuanto se cambian las damas, el rey deja de ser una pieza frágil y pasa a ser un guerrero de 4 puntos. Centralizar el rey antes que el rival (Rf1-e2-d3) suele decidir el final.',
                arrows: [
                  { from: 'g1', to: 'f1', brush: 'green' },
                  { from: 'f1', to: 'e2', brush: 'yellow' },
                ],
              },
              {
                fen: '6k1/pp3pp1/7p/8/1P6/6P1/P4P1P/6K1 w - - 0 35',
                orientation: 'w',
                headline: 'El principio de las dos debilidades',
                explanation:
                  'Un buen defensor suele aguantar una sola debilidad. Para romper una defensa sólida, fija una debilidad en un flanco y luego abre un segundo frente en el otro extremo del tablero hasta que el rival no pueda llegar a ambos.',
              },
            ],
          },
          {
            id: 'f-10-19-challenge',
            sectionId: 'sec-19-evaluate-plan',
            kind: 'challenge',
            title: 'Desafío: Pensamiento estratégico completo',
            subtitle: 'Dobla torres, aplica profilaxis y centraliza el rey al entrar al final',
            exercises: [
              {
                id: 'ex-10-19-ch1',
                fen: '2r2rk1/pp3ppp/4p3/3p4/3P4/4PN2/PPR2PPP/5RK1 w - - 0 18',
                orientation: 'w',
                prompt: 'Tu torre de c2 ya presiona la columna abierta c. ¡Completa el plan trayendo la segunda torre para doblarlas!',
                steps: [
                  {
                    acceptedUcis: ['f1c1'],
                    praise: '¡Tfc1! Torres dobladas en la única columna abierta: ahora dominas la columna con fuerza decisiva.',
                    whyNotHint: 'Lleva tu torre de f1 a c1 para doblar torres en la columna abierta c.',
                    hintArrow: { from: 'f1', to: 'c1', brush: 'green' },
                  },
                ],
              },
              {
                id: 'ex-10-19-ch2',
                fen: 'r1bq1rk1/ppp2ppp/2np1n2/2b1p3/2B1P3/2NP1N2/PPP2PPP/R1BQ1RK1 w - - 2 7',
                orientation: 'w',
                prompt: 'Las Negras planean ...Ag4 clavando tu caballo de f3 o dominar la diagonal a7-g1. Haz una jugada profiláctica sólida (h3 o Ae3).',
                steps: [
                  {
                    acceptedUcis: ['h2h3', 'c1e3'],
                    praise: '¡Gran profilaxis! Neutralizas las amenazas activas del rival manteniendo tu ventaja cómoda.',
                    whyNotHint: 'Juega h3 (evitando ...Ag4) o Ae3 (disputando el alfil activo de c5).',
                    hintArrow: { from: 'h2', to: 'h3', brush: 'green' },
                  },
                ],
              },
              {
                id: 'ex-10-19-ch3',
                fen: '6k1/pp3ppp/4p3/3p4/3P4/4P3/PP3PPP/6K1 w - - 0 32',
                orientation: 'w',
                prompt: 'Ya no quedan piezas pesadas en el tablero: ¡empieza a llevar tu rey al centro cuanto antes!',
                steps: [
                  {
                    acceptedUcis: ['g1f1'],
                    praise: '¡Rf1! Primer paso clave para centralizar tu rey hacia e2-d3 antes de que lo haga el rey negro.',
                    whyNotHint: 'Mueve tu rey de g1 hacia el centro (f1).',
                    hintArrow: { from: 'g1', to: 'f1', brush: 'green' },
                  },
                ],
              },
            ],
          },
        ],
      },
      {
        id: 'sec-20-convert-advantage',
        number: 20,
        chapterNumber: 10,
        title: 'Aprovechar ventajas y convertir la partida',
        summary: 'Profilaxis, simplificación limpia, oposición y técnica ganadora sin dar contrajuego.',
        lessons: [
          {
            id: 'f-10-20-theory',
            sectionId: 'sec-20-convert-advantage',
            kind: 'theory',
            title: 'Teoría 1: Cómo ganar una partida ganada',
            subtitle: 'Lo más difícil en ajedrez es ganar una posición ganada: hazlo fácil',
            theorySteps: [
              {
                fen: '3r2k1/5ppp/8/8/4B3/8/5PPP/3R2K1 w - - 0 30',
                orientation: 'w',
                headline: '1. Profilaxis: corta el contrajuego rival antes de cobrar',
                explanation:
                  'Cuando llevas una pieza de más, el único riesgo es sufrir un mate del pasillo o una horquilla sorpresa. Antes de lanzarte, pregunta: «¿Cuál es la amenaza de mi rival?» y neutralízala cambiando su última torre activa.',
                tip: 'No tengas prisa cuando estás ganado: el tiempo corre a favor de quien tiene más material.',
                arrows: [{ from: 'd1', to: 'd8', brush: 'green' }],
              },
              {
                fen: '4k3/pp3ppp/8/8/2q5/2N5/PPQ2PPP/4K3 w - - 0 35',
                orientation: 'w',
                headline: '2. Cambia piezas (especialmente damas), conserva peones',
                explanation:
                  'Cuando tienes ventaja de material, cada cambio de piezas reduce el contrajuego rival y acerca el triunfo. Aquí De4+ fuerza el cambio de damas y te deja un final con un caballo limpio de más.',
                arrows: [{ from: 'c2', to: 'e4', brush: 'green' }],
              },
              {
                fen: '8/5pk1/6p1/2P4p/8/5K2/6PP/8 w - - 0 40',
                orientation: 'w',
                headline: '3. Empuja tu peón pasado para atar al rey enemigo',
                explanation:
                  'Un peón pasado alejado obliga al rey enemigo a correr tras él, despejando el camino para que tu rey recoja los peones del otro flanco.',
                arrows: [
                  { from: 'c5', to: 'c6', brush: 'green' },
                  { from: 'f3', to: 'e4', brush: 'blue' },
                ],
              },
            ],
          },
          {
            id: 'f-10-20-practice',
            sectionId: 'sec-20-convert-advantage',
            kind: 'practice',
            title: 'Práctica 1: Simplificación y profilaxis ganadora',
            subtitle: 'Corta el contrajuego rival, cambia damas y empuja el peón pasado',
            exercises: [
              {
                id: 'ex-10-20-a',
                fen: '3r2k1/5ppp/8/8/4B3/8/5PPP/3R2K1 w - - 0 30',
                orientation: 'w',
                prompt: 'Tienes un alfil limpio de ventaja, pero tu rey en g1 está encerrado tras f2-g2-h2. ¡Elimina TODO contrajuego negro cambiando la única torre rival!',
                steps: [
                  {
                    acceptedUcis: ['d1d8'],
                    commonMistakes: {
                      e4c6: 'Si mueves el alfil sin cuidar la primera fila, ¡Td1# te da jaque mate inmediato!',
                    },
                    praise: '¡Txd8# Jaque mate! Al eliminar la torre negra desaparece el mate del pasillo y rematas en el acto.',
                    whyNotHint: 'Captura la torre negra en d8 con tu torre de d1 (además aquí da jaque mate del pasillo).',
                    hintArrow: { from: 'd1', to: 'd8', brush: 'green' },
                  },
                ],
              },
              {
                id: 'ex-10-20-b',
                fen: '8/8/5pk1/5p2/2P2P2/5K2/8/8 w - - 0 42',
                orientation: 'w',
                prompt: 'Tienes un peón pasado alejado en c4 mientras el rey negro vigila el flanco de rey. Avanza tu peón pasado para desviar al rey enemigo.',
                steps: [
                  {
                    acceptedUcis: ['c4c5'],
                    praise: '¡c5! El peón pasado alejado desvía al rey negro hacia el flanco de dama y te deja libre el camino hacia f5 y f6.',
                    whyNotHint: 'Empuja tu peón pasado de c4 hacia c5 para crear la amenaza de coronación.',
                    hintArrow: { from: 'c4', to: 'c5', brush: 'green' },
                  },
                ],
              },
              {
                id: 'ex-10-20-c',
                fen: '4k3/pp3ppp/8/8/2q5/2N5/PPQ2PPP/4K3 w - - 0 35',
                orientation: 'w',
                prompt: 'Llevas un caballo limpio de ventaja. Fuerza el cambio inmediato de damas con un jaque doble para liquidar hacia un final trivial.',
                steps: [
                  {
                    acceptedUcis: ['c2e4'],
                    opponentReplyUci: 'c4e4',
                    praise: '¡De4+! Jaque y ataque directo a la dama de c4: fuerzas el cambio de damas.',
                    whyNotHint: 'Lleva tu dama de c2 a e4 dando jaque al rey de e8 y atacando la dama negra de c4.',
                    hintArrow: { from: 'c2', to: 'e4', brush: 'green' },
                  },
                  {
                    acceptedUcis: ['c3e4'],
                    praise: '¡Cxe4! Sin damas en el tablero y con un caballo limpio de ventaja, la victoria es cuestión de técnica sencilla.',
                    whyNotHint: 'Recaptura la dama negra en e4 con tu caballo.',
                    hintArrow: { from: 'c3', to: 'e4', brush: 'green' },
                  },
                ],
              },
            ],
          },
          {
            id: 'f-10-20-theory-2',
            sectionId: 'sec-20-convert-advantage',
            kind: 'theory',
            title: 'Teoría 2: Oposición, Regla de Tarrasch y evitar el ahogado',
            subtitle: 'Las 3 técnicas finales imprescindibles para convertir cualquier ventaja',
            theorySteps: [
              {
                fen: '4k3/8/8/3K4/4P3/8/8/8 w - - 0 50',
                orientation: 'w',
                headline: 'El Rey SIEMPRE delante del peón (Oposición en 6.ª)',
                explanation:
                  'En finales de Rey y Peón contra Rey, si avanzas el peón demasiado pronto (e5??), el rival toma la oposición con ...Re7 y hace tablas. En cambio, llevar tu Rey a la sexta fila (Re6!) garantiza la coronación con 100% de seguridad.',
                tip: 'Primero avanza el Rey para abrir paso; el peón camina detrás.',
                arrows: [{ from: 'd5', to: 'e6', brush: 'green' }],
                highlightSquares: [{ square: 'e6', brush: 'green' }],
              },
              {
                fen: '2r5/5pk1/8/8/P7/8/5K2/4R3 w - - 0 40',
                orientation: 'w',
                headline: 'Regla de Tarrasch: la torre DETRÁS del peón pasado',
                explanation:
                  'En finales de torres, coloca siempre tu torre DETRÁS del peón pasado (propio o rival): a medida que tu peón avanza hacia a8, tu torre gana más y más movilidad sin estorbarle el paso.',
                arrows: [{ from: 'e1', to: 'a1', brush: 'green' }],
              },
              {
                fen: 'k7/8/1K6/8/8/8/8/2Q5 w - - 0 60',
                orientation: 'w',
                headline: 'Último filtro de seguridad: evita el ahogado',
                explanation:
                  'Cuando estás a punto de dar mate con gran ventaja material, revisa siempre que tu jugada dé jaque o deje al rey rival al menos una casilla legal: aquí Dc7?? ahoga al rey en a8 y regala medio punto, mientras Dc8# gana al instante.',
                arrows: [
                  { from: 'c1', to: 'c8', brush: 'green' },
                  { from: 'c1', to: 'c7', brush: 'red' },
                ],
              },
            ],
          },
          {
            id: 'f-10-20-challenge',
            sectionId: 'sec-20-convert-advantage',
            kind: 'challenge',
            title: 'Desafío Final: Técnica de Maestro',
            subtitle: 'Domina la sexta fila, la regla de Tarrasch y remata sin ahogar',
            exercises: [
              {
                id: 'ex-10-20-ch1',
                fen: '4k3/8/8/3K4/4P3/8/8/8 w - - 0 50',
                orientation: 'w',
                prompt: 'Final clásico de Rey y Peón contra Rey. Encuentra la ÚNICA jugada que asegura matemáticamente la coronación del peón.',
                steps: [
                  {
                    acceptedUcis: ['d5e6'],
                    commonMistakes: {
                      e4e5: '¡Error teórico! Avanzar e5?? permite 1...Re7 tomando la oposición y las Negras salvan tablas.',
                    },
                    praise: '¡Re6! Ocupas la sexta fila delante de tu peón: coronarás sin importar qué responda el rey negro.',
                    whyNotHint: 'Avanza tu Rey delante del peón hasta la sexta fila (e6) antes de empujar e4.',
                    hintArrow: { from: 'd5', to: 'e6', brush: 'green' },
                  },
                ],
              },
              {
                id: 'ex-10-20-ch2',
                fen: '2r5/5pk1/8/8/P7/8/5K2/4R3 w - - 0 40',
                orientation: 'w',
                prompt: 'Tienes un peón pasado en a4 en un final de torres. Aplica la Regla de Tarrasch colocando tu torre en la mejor casilla posible.',
                steps: [
                  {
                    acceptedUcis: ['e1a1'],
                    praise: '¡Ta1! Torre detrás del peón pasado: ahora puedes empujarlo con total libertad hacia a8.',
                    whyNotHint: 'Coloca tu torre detrás de tu peón pasado en la columna a (a1).',
                    hintArrow: { from: 'e1', to: 'a1', brush: 'green' },
                  },
                ],
              },
              {
                id: 'ex-10-20-ch3',
                fen: 'k7/8/1K6/8/8/8/8/2Q5 w - - 0 60',
                orientation: 'w',
                prompt: '¡Último golpe del curso! Da jaque mate limpio en 1 jugada sin caer en la trampa del ahogado.',
                steps: [
                  {
                    acceptedUcis: ['c1c8'],
                    commonMistakes: {
                      c1c7: '¡Ahogado! Dc7 deja al rey negro en a8 sin jaque y sin jugadas legales (tablas).',
                    },
                    praise: '¡Dc8# Jaque mate! ¡Enhorabuena, has completado los 10 Capítulos del Curso Completo de Fundamentos!',
                    whyNotHint: 'Lleva tu dama a la octava fila (c8) dando jaque mate sin ahogar al rey.',
                    hintArrow: { from: 'c1', to: 'c8', brush: 'green' },
                  },
                ],
              },
            ],
          },
        ],
      },
    ],
  },
];
