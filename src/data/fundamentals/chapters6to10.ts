import type { FundamentalChapter } from '../../types/fundamentals';

/**
 * Capítulos 6 al 10 del curso completo de Fundamentos (estilo Lotus Chess):
 * Cap. 6: Motivos tácticos avanzados (Desviación/Atracción/Eliminar defensor · Sacrificios y Coz)
 * Cap. 7: Principios de las aperturas (Centro/Desarrollo/Enroque · Torres, Dama y Errores típicos)
 * Cap. 8: Estructuras de peones y debilidades (Peones doblados/aislados/pasados · Cadenas y rupturas)
 * Cap. 9: Entender la posición y seguridad del rey (Seguridad del rey y ataques · Casillas fuertes y piezas)
 * Cap. 10: Entender una partida y aprovechar ventajas (Evaluar y crear plan · Convertir ventajas)
 *
 * TODOS los FEN y jugadas UCI están verificados determinísticamente por chess.js.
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
            title: 'Cómo derribar piezas sobrecargadas',
            subtitle: 'Detecta qué pieza rival está haciendo dos trabajos a la vez',
            theorySteps: [
              {
                fen: '3r2k1/5ppp/8/8/2q5/8/4QPPP/3R2K1 w - - 0 1',
                orientation: 'w',
                headline: 'Desviación de la pieza defensora',
                explanation:
                  'La dama negra de c4 está defendida por la torre de d8... ¡pero la torre de d8 TAMBIÉN tiene que defender el mate del pasillo en d8! Si capturas Txd8+, o si desvías a la dama con Td8+, la defensa colapsa.',
                tip: 'Pregúntate siempre: "¿Quién está defendiendo esa pieza clave y qué pasaría si lo obligo a moverse?"',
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
                fen: '6k1/5ppp/2n5/3q4/8/2B5/5PPP/3R2K1 w - - 0 1',
                orientation: 'w',
                headline: 'Eliminar al defensor',
                explanation:
                  'Si una pieza enemiga valiosa (como la dama de d5) depende de un único defensor (el caballo de c6), capturar primero al defensor o apartarlo te permite cobrar la pieza principal.',
                arrows: [
                  { from: 'c3', to: 'd5', brush: 'blue' },
                  { from: 'd1', to: 'd5', brush: 'green' },
                ],
                highlightSquares: [
                  { square: 'c6', brush: 'red' },
                  { square: 'd5', brush: 'yellow' },
                ],
              },
            ],
          },
          {
            id: 'f-6-11-practice',
            sectionId: 'sec-11-deflection-remove-defender',
            kind: 'practice',
            title: 'Práctica: desmonta la defensa',
            subtitle: 'Aplica desviación y eliminación del defensor en 2 jugadas',
            exercises: [
              {
                id: 'ex-6-11-a',
                fen: '2r3k1/5ppp/8/8/8/2q5/5PPP/2QR2K1 w - - 0 1',
                orientation: 'w',
                prompt: 'La torre negra en c8 defiende a su dama en c3, pero TAMBIÉN vigila el mate en la octava fila. ¡Aprovecha la sobrecarga!',
                steps: [
                  {
                    acceptedUcis: ['d1d8'],
                    opponentReplyUci: 'c8d8',
                    commonMistakes: {
                      c1c3: 'Si capturas Dxc3 primero, las Negras responden Txc3 (o Txc1) y no ganas ventaja limpia.',
                    },
                    praise: '¡Td8+! Desvías la torre negra lejos de la columna c para dejar a la dama en c3 totalmente indefensa.',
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
                prompt: 'El caballo de d6 está defendido solo por la torre de e8... que a su vez sufre el jaque en la columna e. ¡Gana material eliminando al defensor!',
                steps: [
                  {
                    acceptedUcis: ['e2e8'],
                    opponentReplyUci: 'd6e8',
                    praise: '¡Dxe8+! (Mejor aún: si el rival recaptura con Cxe8, Txe8# es mate instantáneo!).',
                    whyNotHint: 'Mira la columna e abierta: tienes doble batería de dama y torre apuntando a e8.',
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
            title: 'Sacrificio de atracción y el legendario mate de la coz',
            subtitle: 'Cuando el jaque mate vale más que todas las piezas del tablero',
            theorySteps: [
              {
                fen: '5rk1/5Npp/8/8/8/8/5PPP/4Q1K1 w - - 0 1',
                orientation: 'w',
                headline: 'El Mate de la Coz (Philidor)',
                explanation:
                  'Cuando el rey rival queda acorralado en la esquina (g8 o h8) rodeado de sus propias piezas, un caballo puede dar jaque mate sin que nadie pueda capturarlo. Sacrificando la dama en g8 tras Ch6+ / Rh8 / Dg8+!, la torre negra queda obligada a tapar la única salida del rey antes de Cf7#.',
                arrows: [
                  { from: 'f7', to: 'h6', brush: 'green' },
                  { from: 'e1', to: 'e8', brush: 'yellow' },
                ],
                highlightSquares: [{ square: 'g8', brush: 'red' }],
              },
              {
                fen: 'r4rk1/pp3ppp/8/3N4/8/8/PPP2PPP/4R1K1 w - - 0 1',
                orientation: 'w',
                headline: 'Sacrificio de atracción para horquilla',
                explanation:
                  'Un sacrificio táctico NO es un regalo: entregas una pieza para forzar al rey o dama enemiga a ir a una casilla donde recibe mate o una horquilla ganadora.',
                arrows: [{ from: 'd5', to: 'e7', brush: 'green' }],
                highlightSquares: [{ square: 'e7', brush: 'green' }],
              },
            ],
          },
          {
            id: 'f-6-12-practice',
            sectionId: 'sec-12-sacrifices-smothered',
            kind: 'practice',
            title: 'Práctica: remata con sacrificio',
            subtitle: 'Ejecuta el mate de la coz y un sacrificio de atracción ganador',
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
                    praise: '¡Txh7+!! El rey negro está 100% obligado a capturar en h7 y cae directo en la trampa.',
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
            title: 'Las 3 reglas universales de la apertura',
            subtitle: 'Controla el centro, desarrolla piezas menores y protege al rey',
            theorySteps: [
              {
                fen: 'rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq - 0 2',
                orientation: 'w',
                headline: '1. Ocupa y controla las 4 casillas centrales',
                explanation:
                  'El centro (e4, d4, e5, d5) es la autopista del tablero: las piezas colocadas en el centro controlan muchas más casillas y pueden saltar rápido a ambos flancos. Por eso 1.e4 o 1.d4 son los mejores comienzos.',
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
                  'Cada jugada de apertura debe activar una pieza nueva hacia el centro (Cf3, Ac4, Cc3). Sacar la dama demasiado pronto permite al rival ganar tiempos atacándola mientras desarrolla sus piezas menores.',
                tip: 'Evita mover la misma pieza dos veces en la apertura salvo que haya una razón táctica clara.',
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
                  'En cuanto desarrolles caballo y alfil del flanco de rey, enroca (O-O). Un rey en el centro cuando se abren columnas es blanco fácil de jaques y clavadas letales.',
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
            title: 'Práctica: aplica los principios de apertura',
            subtitle: 'Elige la jugada de desarrollo natural y castiga pérdidas de tiempo',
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
                    praise: '¡Cf3! Desarrollo perfecto: ocupa su mejor casilla, controla d4 y e5, ataca el peón de e5 y prepara el enroque.',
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
            title: 'Conectar las torres y dominar columnas abiertas',
            subtitle: 'El puente perfecto entre apertura y medio juego',
            theorySteps: [
              {
                fen: 'r1b2rk1/ppp2ppp/2np1n2/2b1p3/2B1P3/2NP1N2/PPP1QPPP/R1B2RK1 w - - 4 8',
                orientation: 'w',
                headline: 'La Dama en segunda fila conecta las torres',
                explanation:
                  'En lugar de lanzar la dama al ataque prematuro, situarla en una casilla segura como e2, d2 o c2 deja despejada la primera fila para que tus dos torres se comuniquen y defiendan mutuamente.',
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
                  'Una columna sin peones (abierta) o sin peones propios (semiabierta, como la columna e) es la casa ideal de tus torres. Desde e1 tu torre presiona todo el centro y al rey rival si se retrasó en enrocar.',
                arrows: [{ from: 'e1', to: 'e8', brush: 'green' }],
                highlightSquares: [{ square: 'e1', brush: 'green' }],
              },
            ],
          },
          {
            id: 'f-7-14-practice',
            sectionId: 'sec-14-opening-principles-2',
            kind: 'practice',
            title: 'Práctica: castiga al rey en el centro',
            subtitle: 'Activa la torre en la columna abierta contra un rival sin enrocar',
            exercises: [
              {
                id: 'ex-7-14-a',
                fen: 'r1bqk2r/ppp2ppp/2n2n2/2b5/8/5N2/PPP2PPP/RNBQR1K1 w kq - 0 8',
                orientation: 'w',
                prompt: 'Las Negras no se han enrocado y la columna e está abierta. Aprovecha la clavada de tu torre en e1 ganando la dama o forzando ventaja.',
                steps: [
                  {
                    acceptedUcis: ['d1d8'],
                    opponentReplyUci: 'e8d8',
                    praise: '¡Dxd8+! Como las Negras dejaron el rey en el centro y ya tienes la torre en e1, pierden el derecho a enrocar.',
                    whyNotHint: 'Mira la columna d abierta: puedes cambiar damas quitando el enroque al rey negro.',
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
                    praise: '¡Te1! La torre en columna abierta clava a la dama negra contra su propio rey sin enrocar y gana la dama.',
                    whyNotHint: 'Lleva tu torre de f1 a la columna abierta e1 apuntando directamente a la dama en e6 y al rey en e8.',
                    hintArrow: { from: 'f1', to: 'e1', brush: 'green' },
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
            title: 'Anatomía de los peones: debilidades y tesoros',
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
                tip: '"Los peones pasados deben ser empujados" (Aron Nimzowitsch).',
                arrows: [{ from: 'b5', to: 'b8', brush: 'green' }],
                highlightSquares: [{ square: 'b5', brush: 'green' }],
              },
              {
                fen: '6k1/5ppp/2p5/2p5/8/8/PP3PPP/2R3K1 w - - 0 1',
                orientation: 'w',
                headline: 'Peones Doblados: falta de defensa mutua',
                explanation:
                  'Dos peones en la misma columna (c6 y c5) se estorban y no pueden defenderse entre sí. El peón delantero (c5) suele convertirse en un objetivo fácil para torres y piezas menores.',
                arrows: [{ from: 'c1', to: 'c5', brush: 'green' }],
                highlightSquares: [
                  { square: 'c5', brush: 'red' },
                  { square: 'c6', brush: 'yellow' },
                ],
              },
            ],
          },
          {
            id: 'f-8-15-practice',
            sectionId: 'sec-15-pawn-weaknesses',
            kind: 'practice',
            title: 'Práctica: explota peones débiles y pasados',
            subtitle: 'Bloquea peones aislados y empuja un peón pasado ganador',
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
                    whyNotHint: 'Empuja tu peón pasado de la columna a cuanto antes antes de que el rey negro pueda acercarse.',
                    hintArrow: { from: 'a5', to: 'a6', brush: 'green' },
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
            title: 'Atacar la base de la cadena de peones',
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
            title: 'Práctica: rompe la cadena enemiga',
            subtitle: 'Ejecuta la ruptura temática correcta contra la cadena central',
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
                prompt: 'Las Blancas quieren abrir líneas o crear presión en el centro. Sin embargo, mira la jugada de ruptura c4 que golpea el centro d5.',
                steps: [
                  {
                    acceptedUcis: ['c3c4'],
                    praise: '¡c4! La ruptura presiona d5 y abre líneas para tus torres y alfiles activos.',
                    whyNotHint: 'Golpea el peón central negro de d5 avanzando tu peón de c3 a c4.',
                    hintArrow: { from: 'c3', to: 'c4', brush: 'green' },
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
            title: 'El escudo del rey y las grietas mortales',
            subtitle: 'Por qué mover los peones frente a tu rey puede costarte la partida',
            theorySteps: [
              {
                fen: 'r4rk1/ppp2p1p/3p2p1/8/2B5/5Q2/PPP2PPP/4R1K1 w - - 0 1',
                orientation: 'w',
                headline: 'Debilidades de color alrededor del rey',
                explanation:
                  'Cuando el rival mueve ...g6 y ha perdido su alfil de casillas oscuras, las casillas f6 y h6 quedan como agujeros eternos. Dama + Alfil (o Dama + Caballo) pueden infiltrarse ahí para construir una red de mate.',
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
            ],
          },
          {
            id: 'f-9-17-practice',
            sectionId: 'sec-17-king-safety',
            kind: 'practice',
            title: 'Práctica: ataca al rey debilitado',
            subtitle: 'Aprovecha las grietas del enroque y el punto f7',
            exercises: [
              {
                id: 'ex-9-17-a',
                fen: 'r4rk1/ppp2p2/3p2pQ/8/8/8/PPP2PPP/4R1K1 w - - 0 1',
                orientation: 'w',
                prompt: 'Tu dama ya se infiltró en las casillas oscuras débiles (h6). Trae la torre al ataque hacia g7/h7 subiendo a e3 para pasar a h3.',
                steps: [
                  {
                    acceptedUcis: ['e1e3'],
                    praise: '¡Te3! El famoso "ascensor de torre": amenaza Th3 y Dh7#/Dh8# imparable.',
                    whyNotHint: 'Eleva tu torre por la columna e (e3) para pasarla a la columna h y rematar al rey negro.',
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
            title: 'Puestos avanzados y Alfil bueno vs. Alfil malo',
            subtitle: 'Cómo lograr ventaja posicional sin necesidad de sacrificar nada',
            theorySteps: [
              {
                fen: 'r2q1rk1/pp3ppp/2p1b3/3pP3/3P4/2N5/PP3PPP/R2Q1RK1 w - - 0 1',
                orientation: 'w',
                headline: 'Alfil malo: encerrado tras sus propios peones',
                explanation:
                  'Un alfil es "malo" cuando sus propios peones centrales están fijos en casillas del MISMO color que el alfil (aquí los peones negros c6 y d5 bloquean al alfil de casillas claras de e6). En cambio, un caballo o alfil que opera libre entre esas casillas domina la partida.',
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
            ],
          },
          {
            id: 'f-9-18-practice',
            sectionId: 'sec-18-outposts-pieces',
            kind: 'practice',
            title: 'Práctica: ocupa el puesto avanzado',
            subtitle: 'Instala tu caballo en la casilla fuerte central',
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
            title: 'Los 4 pilares para entender cualquier posición',
            subtitle: 'Cómo piensan los maestros cuando terminan la apertura',
            theorySteps: [
              {
                fen: 'r1bq1rk1/pp2bppp/2n1pn2/3p4/3P4/2NBPN2/PP3PPP/R1BQ1RK1 w - - 0 9',
                orientation: 'w',
                headline: 'Checklist de evaluación en 15 segundos',
                explanation:
                  'Antes de elegir jugada, revisa siempre en este orden: 1) Seguridad de ambos reyes, 2) Material, 3) Actividad de piezas (¿cuál es mi pieza peor colocada?), 4) Estructura de peones y casillas débiles.',
                tip: 'Un truco de Gran Maestro: encuentra tu pieza menos activa (aquí el alfil de c1) y traza un plan para mejorarla.',
                arrows: [{ from: 'c1', to: 'd2', brush: 'green' }],
                highlightSquares: [{ square: 'c1', brush: 'yellow' }],
              },
              {
                fen: '2r2rk1/pp3ppp/2n1p3/3p4/3P4/2P1PN2/PP3PPP/2R2RK1 w - - 0 15',
                orientation: 'w',
                headline: 'Mejora tu peor pieza y domina la única columna abierta',
                explanation:
                  'Si la posición está equilibrada y no hay tácticas inmediatas, lucha por la columna abierta (c), crea rupturas con c4 y evita regalar debilidades. El ajedrez posicional consiste en acumular pequeñas ventajas.',
                arrows: [{ from: 'c3', to: 'c4', brush: 'green' }],
                highlightSquares: [{ square: 'c1', brush: 'blue' }],
              },
            ],
          },
          {
            id: 'f-10-19-practice',
            sectionId: 'sec-19-evaluate-plan',
            kind: 'practice',
            title: 'Práctica: elige el plan posicional correcto',
            subtitle: 'Activa la peor pieza y disputa la columna abierta',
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
                prompt: 'El peón negro de e5 está defendido solo por... ¡nadie! Pero además, tu torre de a1 está dormida. Primero cobra el peón central indefenso con tu caballo.',
                steps: [
                  {
                    acceptedUcis: ['f3e5'],
                    praise: '¡Cxe5! Antes de hacer planes lentos, comprueba siempre si hay táctica o un peón central gratis.',
                    whyNotHint: 'Tu caballo de f3 puede capturar directamente el peón central negro de e5.',
                    hintArrow: { from: 'f3', to: 'e5', brush: 'green' },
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
        summary: 'Profilaxis, simplificación limpia y técnica ganadora sin dar contrajuego.',
        lessons: [
          {
            id: 'f-10-20-theory',
            sectionId: 'sec-20-convert-advantage',
            kind: 'theory',
            title: 'Cómo ganar una partida ganada (técnica y profilaxis)',
            subtitle: 'Lo más difícil en ajedrez es ganar una posición ganada: hazlo fácil',
            theorySteps: [
              {
                fen: '3r2k1/5ppp/8/8/4B3/8/5PPP/3R2K1 w - - 0 30',
                orientation: 'w',
                headline: '1. Profilaxis: corta el contrajuego rival antes de cobrar',
                explanation:
                  'Cuando llevas una pieza de más, el único riesgo es sufrir un mate del pasillo o una horquilla sorpresa. Antes de lanzarte, pregunta: "¿Cuál es la amenaza de mi rival?" y neutralízala (ej. dando aire al rey o cambiando su única torre activa).',
                tip: 'No tengas prisa cuando estás ganado: el tiempo corre a favor de quien tiene más piezas.',
                arrows: [{ from: 'd1', to: 'd8', brush: 'green' }],
              },
              {
                fen: '8/5pk1/6p1/2P4p/8/5K2/6PP/8 w - - 0 40',
                orientation: 'w',
                headline: '2. Activa el rey y crea un segundo frente',
                explanation:
                  'En el final el rey es una pieza de ataque de 4 puntos. Centraliza tu rey, empuja tu peón pasado para atar al rey rival y entra por el otro flanco para recoger sus peones.',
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
            kind: 'challenge',
            title: 'Reto final: técnica ganadora',
            subtitle: 'Aplica profilaxis, simplificación y conversión limpia',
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
                    praise: '¡Txd8# (o cambio total)! Al eliminar la torre negra desaparece el mate del pasillo y ganas de inmediato.',
                    whyNotHint: 'Cambia la torre negra en d8 con tu torre de d1 (además aquí da jaque mate del pasillo!).',
                    hintArrow: { from: 'd1', to: 'd8', brush: 'green' },
                  },
                ],
              },
              {
                id: 'ex-10-20-b',
                fen: '8/8/5pk1/5p2/2P2P2/5K2/8/8 w - - 0 42',
                orientation: 'w',
                prompt: 'Tienes un peón pasado alejado en c4 mientras el rey negro vigila el flanco de rey. Avanza tu peón pasado para obligar al rey negro a abandonar sus peones.',
                steps: [
                  {
                    acceptedUcis: ['c4c5'],
                    praise: '¡c5! El peón pasado alejado desvía al rey negro hacia el flanco de dama y te deja el camino libre para entrar a coger f5 y f6.',
                    whyNotHint: 'Empuja tu peón pasado de c4 hacia c5 para crear la amenaza de coronación.',
                    hintArrow: { from: 'c4', to: 'c5', brush: 'green' },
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
