import type { FundamentalChapter } from '../../types/fundamentals';

/**
 * Curso Completo de Estructuras de Peones — Capítulos 1 al 3 (6 Secciones · 24 Lecciones):
 * Cap. 1 (Básico):     Conceptos clave: cómo hablan los peones
 *   - Sec. 1: Islas de peones, doblados y aislados
 *   - Sec. 2: Peones retrasados, huecos y pasados
 * Cap. 2 (Básico):     Cadenas de peones y rupturas
 *   - Sec. 3: Cadenas de peones: punta, base y dirección
 *   - Sec. 4: Rupturas de peones y mantener la tensión
 * Cap. 3 (Intermedio): Centros típicos de las aperturas
 *   - Sec. 5: El Peón de Dama Aislado (IQP)
 *   - Sec. 6: Peones colgantes y centro móvil
 *
 * Lenguaje claro para aficionados y jugadores de club: cada concepto se explica sin dar por sabida
 * ninguna jerga, con flechas, casillas resaltadas, secuencias animadas demoMoves y errores típicos.
 * TODOS los FEN, demoMoves, flechas, casillas, commonMistakes y jugadas UCI están verificados por chess.js.
 */
export const PAWN_CHAPTERS_1_TO_3: FundamentalChapter[] = [
  // =========================================================================
  // CAPÍTULO 1 — CONCEPTOS CLAVE: CÓMO HABLAN LOS PEONES
  // =========================================================================
  {
    number: 1,
    title: 'Conceptos clave: cómo hablan los peones',
    levelLabel: 'Básico',
    accentColor: '#D97706',
    bannerGradient: 'from-[#B45309] to-[#F59E0B]',
    sections: [
      // ---------------------------------------------------------------------
      // SECCIÓN 1 — Islas de peones, doblados y aislados
      // ---------------------------------------------------------------------
      {
        id: 'pawn-sec-1-islands-weak',
        number: 1,
        chapterNumber: 1,
        title: 'Islas de peones, doblados y aislados',
        summary:
          'Comprende por qué los peones nunca pueden retroceder, cómo contar islas de peones y de qué manera atacar o provocar peones aislados y doblados.',
        lessons: [
          {
            id: 'pawn-1-1-theory',
            sectionId: 'pawn-sec-1-islands-weak',
            kind: 'theory',
            title: 'Teoría 1: Peones que no retroceden e islas de peones',
            subtitle: 'La regla más importante de los peones y cómo leer las debilidades a simple vista',
            theorySteps: [
              {
                fen: 'r2q1rk1/pp3p1p/2n5/4p1p1/4P3/2PP4/PP2NPPP/R2Q1RK1 w - - 0 1',
                orientation: 'w',
                headline: 'Los peones nunca dan marcha atrás',
                explanation:
                  'Un caballo o una torre pueden volver atrás si se equivocan, pero un peón jamás puede retroceder. Aquí las negras empujaron sus peones hasta e5 y g5; al hacerlo, abandonaron para siempre la casilla f5. Ningún peón negro podrá volver a vigilar f5 en toda la partida, convirtiéndola en un sillón de lujo para tu caballo.',
                tip: 'Antes de empujar un peón, pregúntate siempre: «¿qué casillas dejo de defender para siempre si lo muevo?».',
                arrows: [
                  { from: 'e2', to: 'g3', brush: 'green' },
                  { from: 'g3', to: 'f5', brush: 'green' },
                ],
                highlightSquares: [
                  { square: 'f5', brush: 'green' },
                  { square: 'e5', brush: 'red' },
                  { square: 'g5', brush: 'red' },
                ],
                demoMoves: [
                  {
                    uci: 'e2g3',
                    caption:
                      'Cg3 prepara el salto directo a la casilla f5, que quedó sin vigilancia de peones negros.',
                    arrows: [{ from: 'g3', to: 'f5', brush: 'green' }],
                    highlightSquares: [
                      { square: 'g3', brush: 'blue' },
                      { square: 'f5', brush: 'green' },
                    ],
                  },
                  {
                    uci: 'f7f6',
                    caption:
                      'Las negras sostienen e5, pero ya no existe ningún peón negro capaz de expulsar a un caballo de f5.',
                    arrows: [{ from: 'f7', to: 'f6', brush: 'yellow' }],
                    highlightSquares: [{ square: 'f5', brush: 'red' }],
                  },
                  {
                    uci: 'g3f5',
                    caption:
                      '¡Cf5! El caballo se instala en pleno campo enemigo: ningún peón podrá echarlo jamás.',
                    arrows: [
                      { from: 'f5', to: 'g7', brush: 'green' },
                      { from: 'f5', to: 'h6', brush: 'green' },
                      { from: 'f5', to: 'd6', brush: 'blue' },
                    ],
                    highlightSquares: [{ square: 'f5', brush: 'green' }],
                  },
                ],
              },
              {
                fen: 'r5k1/p5pp/2p1p3/8/8/8/PPP2PPP/3R2K1 w - - 0 1',
                orientation: 'w',
                headline: '¿Qué es una «isla de peones»?',
                explanation:
                  'Una «isla de peones» es un grupo de peones del mismo color en columnas vecinas, separado de otros grupos por al menos una columna vacía. Mira el tablero: las blancas tienen solo 2 islas compactas (a2-b2-c2 y f2-g2-h2) que se defienden solas; las negras tienen 4 islas rotas (a7, c6, e6 y g7-h7). Cuantas más islas tengas, más peones indefensos tendrás que cuidar con tus piezas.',
                tip: 'Menos islas de peones = estructura más sana. En los finales, tener menos islas suele valer casi como medio peón de ventaja.',
                arrows: [
                  { from: 'd1', to: 'd6', brush: 'green' },
                  { from: 'd6', to: 'c6', brush: 'red' },
                  { from: 'd6', to: 'e6', brush: 'red' },
                ],
                highlightSquares: [
                  { square: 'a7', brush: 'red' },
                  { square: 'c6', brush: 'red' },
                  { square: 'e6', brush: 'red' },
                  { square: 'a2', brush: 'green' },
                  { square: 'b2', brush: 'green' },
                  { square: 'c2', brush: 'green' },
                ],
                demoMoves: [
                  {
                    uci: 'd1d6',
                    caption:
                      'Td6 entra por la columna abierta y ataca a la vez dos islas solitarias distintas: c6 y e6.',
                    arrows: [
                      { from: 'd6', to: 'c6', brush: 'red' },
                      { from: 'd6', to: 'e6', brush: 'red' },
                    ],
                    highlightSquares: [
                      { square: 'd6', brush: 'green' },
                      { square: 'c6', brush: 'red' },
                      { square: 'e6', brush: 'red' },
                    ],
                  },
                  {
                    uci: 'a8c8',
                    caption:
                      'La torre negra intenta salvar el peón de c6, pero no puede defender ambas islas al mismo tiempo.',
                    arrows: [{ from: 'c8', to: 'c6', brush: 'yellow' }],
                    highlightSquares: [{ square: 'e6', brush: 'red' }],
                  },
                  {
                    uci: 'd6e6',
                    caption:
                      '¡Txe6! Las blancas cobran la isla de e6 sin esfuerzo mientras sus propias dos islas siguen intactas.',
                    arrows: [{ from: 'e6', to: 'c6', brush: 'blue' }],
                    highlightSquares: [
                      { square: 'e6', brush: 'green' },
                      { square: 'c6', brush: 'red' },
                    ],
                  },
                ],
              },
              {
                fen: 'r5k1/pn3ppp/2p5/2p5/8/2P5/PP1B1PPP/2R3K1 w - - 0 1',
                orientation: 'w',
                headline: 'Peones doblados y peones aislados: por qué sufren',
                explanation:
                  'Un «peón doblado» ocurre cuando dos peones del mismo color acaban en la misma columna (como c6 y c5): el de atrás choca con el de delante y no puede defenderlo. Si además no tienen compañeros en las columnas vecinas (b y d), son también «peones aislados»: solo pueden sobrevivir si tus piezas se atan pasivamente a protegerlos.',
                tip: 'Ataca siempre el peón doblado de delante (aquí c5): el peón de detrás le estorba incluso a las torres de su propio bando.',
                arrows: [
                  { from: 'd2', to: 'e3', brush: 'green' },
                  { from: 'e3', to: 'c5', brush: 'red' },
                ],
                highlightSquares: [
                  { square: 'c5', brush: 'red' },
                  { square: 'c6', brush: 'yellow' },
                  { square: 'b7', brush: 'yellow' },
                ],
                demoMoves: [
                  {
                    uci: 'd2e3',
                    caption:
                      'Ae3 ataca el peón doblado delantero de c5. El caballo de b7 queda atado a defenderlo.',
                    arrows: [{ from: 'e3', to: 'c5', brush: 'red' }],
                    highlightSquares: [
                      { square: 'e3', brush: 'green' },
                      { square: 'c5', brush: 'red' },
                    ],
                  },
                  {
                    uci: 'a8e8',
                    caption:
                      'Las negras activan su torre por la columna e; su propio peón de c6 les tapa la columna c.',
                    arrows: [{ from: 'e8', to: 'e1', brush: 'yellow' }],
                    highlightSquares: [{ square: 'c6', brush: 'yellow' }],
                  },
                  {
                    uci: 'c1d1',
                    caption:
                      'Td1 domina la columna abierta mientras las negras cargan con sus peones doblados y aislados como un lastre.',
                    arrows: [{ from: 'd1', to: 'd8', brush: 'blue' }],
                    highlightSquares: [
                      { square: 'd1', brush: 'green' },
                      { square: 'c5', brush: 'red' },
                    ],
                  },
                ],
              },
            ],
          },
          {
            id: 'pawn-1-1-practice',
            sectionId: 'pawn-sec-1-islands-weak',
            kind: 'practice',
            title: 'Práctica 1: Ataca peones aislados y doblados',
            subtitle: 'Detecta el objetivo indefenso y presiona con tus piezas activas',
            exercises: [
              {
                id: 'pawn-ex-1-1-a',
                fen: '3r2k1/ppb2ppp/5n2/3p4/8/2N5/PPP2PPP/2BR2K1 w - - 0 1',
                orientation: 'w',
                prompt:
                  'Las negras tienen un peón aislado en d5 defendido por su caballo de f6 y su torre de d8. ¡Clava al caballo defensor para ganar ese peón!',
                steps: [
                  {
                    acceptedUcis: ['c1g5'],
                    opponentReplyUci: 'd8d6',
                    praise:
                      '¡Exacto! Ag5 clava el caballo de f6 contra la torre de d8 y aumenta la presión sobre el peón aislado de d5.',
                    commonMistakes: {
                      c3d5: 'Todavía no puedes capturar en d5: tanto el caballo de f6 como la torre de d8 lo defienden.',
                      c1e3: 'Ae3 ataca d5 indirectamente, pero deja libre al caballo defensor de f6; la clavada en g5 es mucho más fuerte.',
                    },
                    whyNotHint:
                      'Busca cómo inmovilizar o eliminar al caballo de f6 que sostiene el peón aislado de d5.',
                    hintArrow: { from: 'c1', to: 'g5', brush: 'green' },
                    highlightSquares: [
                      { square: 'd5', brush: 'red' },
                      { square: 'f6', brush: 'yellow' },
                    ],
                  },
                  {
                    acceptedUcis: ['g5f6'],
                    opponentReplyUci: 'd6f6',
                    praise:
                      '¡Muy bien! Eliminas al caballo defensor: aunque las negras recapturen en f6, ahora el peón aislado de d5 queda con un solo defensor.',
                    commonMistakes: {
                      c3d5: 'Todavía hay dos defensores (Cf6 y Td6) protegiendo d5. Elimina primero al caballo en f6.',
                      g5h4: 'Retirar el alfil regala un tiempo y permite a las negras sostener d5 cómodamente.',
                    },
                    whyNotHint:
                      'Cambia el alfil por el caballo de f6 para quitar un defensor clave del peón de d5.',
                    hintArrow: { from: 'g5', to: 'f6', brush: 'green' },
                    highlightSquares: [
                      { square: 'f6', brush: 'red' },
                      { square: 'd5', brush: 'red' },
                    ],
                  },
                  {
                    acceptedUcis: ['c3d5'],
                    praise:
                      '¡Golpe cobrado! Cxd5 gana el peón aislado y además ataca a la torre negra de f6 con iniciativa.',
                    commonMistakes: {
                      d1d5: 'Con Txd5 también capturas el peón, pero Cxd5 gana un tiempo vital atacando además la torre de f6.',
                      c3b5: 'Te alejas de d5 cuando el peón aislado ya estaba listo para caer gratis.',
                    },
                    whyNotHint:
                      'Captura el peón aislado de d5 con la pieza que además amenace a la torre negra de f6.',
                    hintArrow: { from: 'c3', to: 'd5', brush: 'green' },
                    highlightSquares: [
                      { square: 'd5', brush: 'green' },
                      { square: 'f6', brush: 'red' },
                    ],
                  },
                ],
              },
              {
                id: 'pawn-ex-1-1-b',
                fen: '3r2k1/p4ppp/2p5/2p5/8/1P2P3/P4PPP/2B1R1K1 w - - 0 1',
                orientation: 'w',
                prompt:
                  'Las negras tienen peones doblados y aislados en c6 y c5. Encuentra la jugada de alfil que ataca directamente el peón delantero de c5.',
                steps: [
                  {
                    acceptedUcis: ['c1a3'],
                    praise:
                      '¡Perfecto! Aa3 apunta de lleno al peón doblado delantero de c5, que ningún peón negro puede defender y ni siquiera la torre de d8 puede proteger cómodamente.',
                    commonMistakes: {
                      b3b4: 'Empujar b4 permite ...cxb4, regalando un peón y además desdoblando la estructura negra.',
                      e3e4: 'Empujar e4 no presiona la debilidad de las negras en la columna c.',
                    },
                    whyNotHint:
                      'Lleva tu alfil a una diagonal desde la que ataque directamente el peón doblado de c5.',
                    hintArrow: { from: 'c1', to: 'a3', brush: 'green' },
                    highlightSquares: [
                      { square: 'a3', brush: 'green' },
                      { square: 'c5', brush: 'red' },
                    ],
                  },
                ],
              },
              {
                id: 'pawn-ex-1-1-c',
                fen: 'r5k1/p4ppp/2p5/8/8/5P2/PPP3PP/3R2K1 w - - 0 1',
                orientation: 'w',
                prompt:
                  'Las negras tienen tres islas de peones con dos peones aislados (a7 y c6). ¡Ataca primero el peón aislado de c6 y castiga su defensa pasiva!',
                steps: [
                  {
                    acceptedUcis: ['d1d6'],
                    opponentReplyUci: 'a8c8',
                    praise:
                      '¡Exacto! Td6 entra en la sexta fila atacando el peón aislado de c6 y obliga a la torre negra a quedarse encerrada defendiéndolo en c8.',
                    commonMistakes: {
                      d1d7: 'Td7 ataca a7, pero permite a las negras activar su torre en la columna b o e con contrajuego; primero ata su torre con Td6.',
                      g1f2: 'Antes de mover el rey, activa tu torre en sexta fila para atar las piezas negras a su debilidad de c6.',
                    },
                    whyNotHint:
                      'Lleva tu torre a la sexta fila para atacar directamente el peón aislado de c6.',
                    hintArrow: { from: 'd1', to: 'd6', brush: 'green' },
                    highlightSquares: [
                      { square: 'd6', brush: 'green' },
                      { square: 'c6', brush: 'red' },
                    ],
                  },
                  {
                    acceptedUcis: ['d6d7'],
                    praise:
                      '¡Golpe doble sobre sus islas! Ahora que la torre negra quedó atada a c6, Td7 invade la séptima fila y ataca la otra isla solitaria de a7.',
                    commonMistakes: {
                      d6d4: 'Retroceder a d4 suelta toda la presión que acababas de construir.',
                      c2c4: 'No hace falta empujar peones todavía: invade la séptima fila con Td7 para atacar la segunda isla negra.',
                    },
                    whyNotHint:
                      'Ahora que la torre negra está atada a c6, sube tu torre a la séptima fila para atacar el peón aislado de a7.',
                    hintArrow: { from: 'd6', to: 'd7', brush: 'green' },
                    highlightSquares: [
                      { square: 'd7', brush: 'green' },
                      { square: 'a7', brush: 'red' },
                    ],
                  },
                ],
              },
            ],
          },
          {
            id: 'pawn-1-1-theory-2',
            sectionId: 'pawn-sec-1-islands-weak',
            kind: 'theory',
            title: 'Teoría 2: Cómo dañar la estructura rival',
            subtitle: 'Cuándo cambiar piezas para doblar peones, cómo fijarlos y cuándo NO son malos',
            theorySteps: [
              {
                fen: 'r1bqk2r/pppp1ppp/2n2n2/1B2p3/4P3/5N2/PPPP1PPP/RNBQ1RK1 w kq - 0 1',
                orientation: 'w',
                headline: 'Cambiar una pieza para estropear los peones rivales',
                explanation:
                  'A veces vale la pena entregar un buen alfil por un caballo si a cambio destrozas la estructura rival para el resto de la partida. Con Axc6, las blancas obligan a las negras a doblar sus peones en la columna c (si recapturan con dxc6 pierden el peón de e5 o desprotegen el centro; si recapturan con bxc6, a7 queda aislado).',
                tip: 'No cambies piezas «porque sí»: hazlo cuando el rival tenga que recapturar creando peones doblados o rompiendo la protección de su rey.',
                arrows: [
                  { from: 'b5', to: 'c6', brush: 'green' },
                  { from: 'b7', to: 'c6', brush: 'red' },
                ],
                highlightSquares: [
                  { square: 'c6', brush: 'yellow' },
                  { square: 'a7', brush: 'red' },
                ],
                demoMoves: [
                  {
                    uci: 'b5c6',
                    caption:
                      'Axc6 crea un dilema inmediato: si las negras recapturan con peón, aceptan peones doblados en la columna c.',
                    arrows: [
                      { from: 'd7', to: 'c6', brush: 'yellow' },
                      { from: 'b7', to: 'c6', brush: 'yellow' },
                    ],
                    highlightSquares: [{ square: 'c6', brush: 'green' }],
                  },
                  {
                    uci: 'b7c6',
                    caption:
                      'Tras bxc6, las negras ya tienen un peón aislado en a7 y dos peones doblados en c7 y c6.',
                    arrows: [{ from: 'b7', to: 'c6', brush: 'red' }],
                    highlightSquares: [
                      { square: 'a7', brush: 'red' },
                      { square: 'c6', brush: 'red' },
                      { square: 'c7', brush: 'red' },
                    ],
                  },
                  {
                    uci: 'd2d4',
                    caption:
                      'd4 aprovecha que las blancas tienen mejor estructura para abrir el centro con ventaja clara.',
                    arrows: [{ from: 'd4', to: 'e5', brush: 'green' }],
                    highlightSquares: [{ square: 'd4', brush: 'green' }],
                  },
                ],
              },
              {
                fen: 'r2q1rk1/p3bppp/2p2n2/2p5/4P3/2N2N2/PPP2PPP/R1BQ1RK1 w - - 0 1',
                orientation: 'w',
                headline: 'Fijar el peón doblado para que no se desdoble',
                explanation:
                  'Cuando el rival tiene peones doblados en c6 y c5, su mayor sueño es cambiar el peón delantero para curar su estructura. ¡No se lo permitas! Colocando tus peones o piezas para bloquearlos (por ejemplo jugando b3 y Aa3, o bloqueando con Ca4), congelas esa debilidad para atacarla durante toda la partida.',
                tip: 'Fijar una debilidad significa impedir que avance o se cambie. ¡Debilidad fijada es debilidad condenada!',
                arrows: [
                  { from: 'b2', to: 'b3', brush: 'green' },
                  { from: 'c1', to: 'a3', brush: 'blue' },
                  { from: 'c3', to: 'a4', brush: 'blue' },
                ],
                highlightSquares: [
                  { square: 'c5', brush: 'red' },
                  { square: 'c6', brush: 'yellow' },
                  { square: 'a3', brush: 'green' },
                ],
                demoMoves: [
                  {
                    uci: 'b2b3',
                    caption:
                      'b3 prepara Aa3 para apuntar al peón doblado de c5 y además impide que el peón negro avance a c4.',
                    arrows: [
                      { from: 'c1', to: 'a3', brush: 'green' },
                      { from: 'b3', to: 'c4', brush: 'blue' },
                    ],
                    highlightSquares: [
                      { square: 'b3', brush: 'green' },
                      { square: 'c4', brush: 'blue' },
                    ],
                  },
                  {
                    uci: 'f8e8',
                    caption:
                      'Las negras desarrollan la torre, pero siguen sin poder librarse de su débil peón en c5.',
                    arrows: [{ from: 'e8', to: 'e4', brush: 'yellow' }],
                    highlightSquares: [{ square: 'c5', brush: 'red' }],
                  },
                  {
                    uci: 'c1a3',
                    caption:
                      '¡Aa3! Ahora el peón doblado de c5 está fijado y atacado, y pronto Ca4 añadirá una segunda amenaza.',
                    arrows: [
                      { from: 'a3', to: 'c5', brush: 'red' },
                      { from: 'c3', to: 'a4', brush: 'blue' },
                    ],
                    highlightSquares: [
                      { square: 'a3', brush: 'green' },
                      { square: 'c5', brush: 'red' },
                    ],
                  },
                ],
              },
              {
                fen: 'r2q1rk1/pp2bppp/2n1bn2/3p4/3P4/2NB1N2/PP3PPP/R1BQR1K1 w - - 0 1',
                orientation: 'w',
                headline: 'Peones doblados que NO son malos',
                explanation:
                  '¡Ojo con los mitos! Un peón doblado NO siempre es una tragedia. Si al recapturar un peón doblado acercas un peón al centro (controlando casillas clave como d4 o e5) o abres una columna para tu torre, ese cambio puede favorecerte. En este ejemplo, las blancas aceptan doblar en la columna e o f si a cambio abren una autopista para su torre.',
                tip: 'Un peón doblado cerca del centro que abre una columna para tu torre suele ser una ventaja, no una debilidad.',
                arrows: [
                  { from: 'c1', to: 'f4', brush: 'green' },
                  { from: 'e1', to: 'e6', brush: 'blue' },
                ],
                highlightSquares: [
                  { square: 'e6', brush: 'yellow' },
                  { square: 'd5', brush: 'blue' },
                  { square: 'f4', brush: 'green' },
                ],
              },
            ],
          },
          {
            id: 'pawn-1-1-challenge',
            sectionId: 'pawn-sec-1-islands-weak',
            kind: 'challenge',
            title: 'Desafío: Fija y cobra debilidades de peones',
            subtitle: 'Destroza la estructura rival y aprovecha de inmediato las debilidades creadas',
            exercises: [
              {
                id: 'pawn-ex-1-1-d',
                fen: 'r1b2rk1/ppq2ppp/2nbpn2/6B1/3P4/2NB1N2/PPP1QPPP/R4RK1 w - - 0 1',
                orientation: 'w',
                prompt:
                  'Las negras no tienen alfil en e7 ni dama defendiendo f6. ¡Destroza el escudo de peones de su rey y aprovecha de inmediato el hueco creado!',
                steps: [
                  {
                    acceptedUcis: ['g5f6'],
                    opponentReplyUci: 'g7f6',
                    praise:
                      '¡Excelente cambio estructural! Axf6 obliga a las negras a recapturar con el peón de g7, creando peones doblados y aislados en f7-f6 y dejando a su rey expuesto.',
                    commonMistakes: {
                      g5h4: 'Retirar el alfil desperdicia la ocasión de destrozar el enroque enemigo.',
                      c3e4: 'Si juegas Ce4 primero, las negras pueden defender o cambiar en e4 sin doblar los peones de su rey.',
                    },
                    whyNotHint:
                      'Captura el caballo de f6 con tu alfil para forzar ...gxf6 y romper la estructura del enroque negro.',
                    hintArrow: { from: 'g5', to: 'f6', brush: 'green' },
                    highlightSquares: [
                      { square: 'f6', brush: 'red' },
                      { square: 'g7', brush: 'yellow' },
                    ],
                  },
                  {
                    acceptedUcis: ['e2e4'],
                    praise:
                      '¡Golpe inmediato! De4 se alinea con tu alfil de d3 amenazando Dxh7# y obligando a las negras a debilitar todavía más su enroque con ...f5.',
                    commonMistakes: {
                      c3e4: 'Ce4 es buena, pero De4 amenaza mate directo en h7 y castiga en el acto el escudo roto.',
                      a1d1: 'No juegues lento en el flanco de dama cuando el rey negro acaba de quedarse sin protección.',
                    },
                    whyNotHint:
                      'Coloca tu dama en la diagonal b1-h7 junto a tu alfil de d3 para amenazar mate en h7.',
                    hintArrow: { from: 'e2', to: 'e4', brush: 'green' },
                    highlightSquares: [
                      { square: 'e4', brush: 'green' },
                      { square: 'h7', brush: 'red' },
                    ],
                  },
                ],
              },
              {
                id: 'pawn-ex-1-1-e',
                fen: 'r2q1rk1/p1pb1ppp/2n2n2/1Bp1p3/4P3/2P2N2/PP1P1PPP/R1BQ1RK1 w - - 0 1',
                orientation: 'w',
                prompt:
                  'Las negras dejaron su caballo de c6 sin defensa de peón en b7 (o si retoman de alfil, dejan e5 suelto). Dobla o castiga su estructura y ataca el centro.',
                steps: [
                  {
                    acceptedUcis: ['b5c6'],
                    opponentReplyUci: 'd7c6',
                    praise:
                      '¡Bien visto! Axc6 atrae al alfil negro lejos de la defensa de e5 y te permite golpear el centro de inmediato.',
                    commonMistakes: {
                      b5a4: 'Retroceder con el alfil desperdicia la oportunidad táctica sobre e5.',
                      d2d4: 'Antes de abrir el centro, elimina al caballo de c6 que controla d4 y defiende e5.',
                    },
                    whyNotHint:
                      'Captura el caballo de c6 para desviar la defensa del peón central de e5.',
                    hintArrow: { from: 'b5', to: 'c6', brush: 'green' },
                    highlightSquares: [
                      { square: 'c6', brush: 'red' },
                      { square: 'e5', brush: 'red' },
                    ],
                  },
                  {
                    acceptedUcis: ['f3e5'],
                    praise:
                      '¡Golpe preciso! Cxe5 gana el peón central, ataca el alfil de c6 y amenaza doblar los peones negros en la columna c si se descuidan.',
                    commonMistakes: {
                      d2d3: 'Es demasiado pasiva: ¡el peón de e5 estaba completamente indefenso!',
                      f1e1: 'No hace falta preparar nada: puedes capturar e5 de inmediato atacando el alfil de c6.',
                    },
                    whyNotHint:
                      'El peón de e5 quedó sin defensor tras ...Axc6. ¡Cóbralo con tu caballo!',
                    hintArrow: { from: 'f3', to: 'e5', brush: 'green' },
                    highlightSquares: [
                      { square: 'e5', brush: 'green' },
                      { square: 'c6', brush: 'red' },
                    ],
                  },
                ],
              },
              {
                id: 'pawn-ex-1-1-f',
                fen: '2r3k1/5ppp/8/p2p4/8/7P/PP3PP1/3R2K1 w - - 0 1',
                orientation: 'w',
                prompt:
                  'En este final, las negras tienen tres islas rotas (a5, d5 y g7-h7) y dos peones aislados. ¡Cobra el peón central y neutraliza su contrajuego sin soltar la otra isla!',
                steps: [
                  {
                    acceptedUcis: ['d1d5'],
                    opponentReplyUci: 'c8c2',
                    praise:
                      '¡Impecable! Txd5 captura el peón aislado central y ataca la otra isla solitaria de a5. Las negras buscan contrajuego en b2.',
                    commonMistakes: {
                      d1d4: 'Td4 se detiene a mitad de camino cuando el peón aislado de d5 ya era completamente gratis.',
                      g1f1: 'Antes de mover el rey, cobra el peón aislado indefenso de d5.',
                    },
                    whyNotHint:
                      'Tu torre ya está en la columna del peón aislado d5 y nadie lo defiende.',
                    hintArrow: { from: 'd1', to: 'd5', brush: 'green' },
                    highlightSquares: [
                      { square: 'd5', brush: 'green' },
                      { square: 'a5', brush: 'red' },
                    ],
                  },
                  {
                    acceptedUcis: ['d5b5'],
                    praise:
                      '¡Jugada doble maestra! Tb5 defiende tu peón de b2 desde arriba y AL MISMO TIEMPO sigue atacando la isla solitaria de a5, consolidando tu ventaja decisiva.',
                    commonMistakes: {
                      d5a5: 'Si capturas en a5 enseguida, las negras toman ...Txb2 y activan su torre contra tu flanco de dama.',
                      b2b3: 'b3 regala el peón de a2 (...Txa2); con Tb5 defiendes b2 y mantienes amenazado a5.',
                    },
                    whyNotHint:
                      'Busca la casilla en la quinta fila desde donde tu torre defiende b2 y mantiene atacado el peón aislado de a5.',
                    hintArrow: { from: 'd5', to: 'b5', brush: 'green' },
                    highlightSquares: [
                      { square: 'b5', brush: 'green' },
                      { square: 'a5', brush: 'red' },
                    ],
                  },
                ],
              },
            ],
          },
        ],
      },

      // ---------------------------------------------------------------------
      // SECCIÓN 2 — Peones retrasados, huecos y pasados
      // ---------------------------------------------------------------------
      {
        id: 'pawn-sec-2-backward-passed',
        number: 2,
        chapterNumber: 1,
        title: 'Peones retrasados, huecos y pasados',
        summary:
          'Aprende a detectar peones retrasados en columnas semiabiertas, conquistar puestos avanzados eternos y crear o frenar peones pasados.',
        lessons: [
          {
            id: 'pawn-1-2-theory',
            sectionId: 'pawn-sec-2-backward-passed',
            kind: 'theory',
            title: 'Teoría 1: El peón retrasado y el hueco delante',
            subtitle: 'Cómo reconocer un peón atrapado y el «puesto avanzado» que nace justo enfrente',
            theorySteps: [
              {
                fen: 'r2q1rk1/pp2bppp/3p4/4p3/2P1P3/2N5/PP3PPP/R2Q1RK1 w - - 0 1',
                orientation: 'w',
                headline: '¿Qué es un peón retrasado?',
                explanation:
                  'Un «peón retrasado» es un peón que se quedó atrás respecto a sus vecinos (aquí d6, porque el peón de e ya avanzó a e5 y el peón c desapareció). Ningún otro peón puede proteger a d6 y, si las negras intentan avanzar ...d5, los peones blancos de c4 y e4 lo capturan. Además, está expuesto en una columna semiabierta donde tus torres lo miran de frente.',
                tip: 'Fíjate en la pareja inseparable: detrás está el peón retrasado (d6) y justo delante nace una casilla débil o «hueco» (d5).',
                arrows: [
                  { from: 'c4', to: 'd5', brush: 'blue' },
                  { from: 'e4', to: 'd5', brush: 'blue' },
                  { from: 'd1', to: 'd6', brush: 'red' },
                ],
                highlightSquares: [
                  { square: 'd6', brush: 'red' },
                  { square: 'd5', brush: 'green' },
                ],
                demoMoves: [
                  {
                    uci: 'c3d5',
                    caption:
                      '¡Cd5! El caballo ocupa el hueco delante del peón retrasado de d6, donde ningún peón negro puede atacarlo.',
                    arrows: [
                      { from: 'd5', to: 'e7', brush: 'green' },
                      { from: 'd5', to: 'b6', brush: 'blue' },
                      { from: 'd5', to: 'f6', brush: 'blue' },
                    ],
                    highlightSquares: [
                      { square: 'd5', brush: 'green' },
                      { square: 'd6', brush: 'red' },
                    ],
                  },
                  {
                    uci: 'a8c8',
                    caption:
                      'Las negras intentan presionar c4, pero no tienen forma sencilla de desalojar al monstruoso caballo de d5.',
                    arrows: [{ from: 'c8', to: 'c4', brush: 'yellow' }],
                    highlightSquares: [{ square: 'c4', brush: 'yellow' }],
                  },
                  {
                    uci: 'b2b3',
                    caption:
                      'b3 deja c4 blindado como una roca. El caballo de d5 y la presión futura sobre d6 dan ventaja permanente.',
                    arrows: [{ from: 'b3', to: 'c4', brush: 'green' }],
                    highlightSquares: [
                      { square: 'd5', brush: 'green' },
                      { square: 'd6', brush: 'red' },
                    ],
                  },
                ],
              },
              {
                fen: '3r2k1/pp3ppp/2np4/4p3/4P3/2N5/PPP2PPP/3R2K1 w - - 0 1',
                orientation: 'w',
                headline: 'El «puesto avanzado» (hueco): la casa eterna del caballo',
                explanation:
                  'Llamamos «hueco» o «puesto avanzado» a una casilla en campo enemigo que NINGÚN peón rival puede volver a atacar jamás. En esta posición, d5 es un puesto avanzado perfecto para el caballo blanco porque los peones negros de c y e ya no pueden controlarla. Cuando tu caballo aterriza allí, vale casi tanto como una torre.',
                tip: 'Un caballo en un puesto avanzado de quinta o sexta fila, apoyado por un peón y sin piezas rivales que lo cambien, domina todo el tablero.',
                arrows: [
                  { from: 'c3', to: 'd5', brush: 'green' },
                  { from: 'd1', to: 'd6', brush: 'red' },
                ],
                highlightSquares: [
                  { square: 'd5', brush: 'green' },
                  { square: 'd6', brush: 'red' },
                ],
                demoMoves: [
                  {
                    uci: 'c3d5',
                    caption:
                      'Cd5 salta al hueco eterno: bloquea d6 para siempre e impide que la torre negra se mueva libremente.',
                    arrows: [{ from: 'd5', to: 'e7', brush: 'green' }],
                    highlightSquares: [{ square: 'd5', brush: 'green' }],
                  },
                  {
                    uci: 'g8f8',
                    caption:
                      'El rey negro se acerca al centro para intentar ayudar a defender d6.',
                    arrows: [{ from: 'f8', to: 'e7', brush: 'yellow' }],
                    highlightSquares: [{ square: 'f8', brush: 'yellow' }],
                  },
                  {
                    uci: 'c2c3',
                    caption:
                      'c3 quita al caballo negro las casillas d4 y b4: tu caballo de d5 reina mientras el rival queda sin casillas.',
                    arrows: [
                      { from: 'c3', to: 'd4', brush: 'blue' },
                      { from: 'c3', to: 'b4', brush: 'blue' },
                    ],
                    highlightSquares: [
                      { square: 'd5', brush: 'green' },
                      { square: 'c6', brush: 'red' },
                    ],
                  },
                ],
              },
              {
                fen: 'r2q1rk1/pp2bppp/3p4/4p3/4P3/2N2B2/PPP2PPP/R2Q1RK1 w - - 0 1',
                orientation: 'w',
                headline: 'Cómo se fabrican los huecos: cuidado con avanzar demasiado',
                explanation:
                  'Cada vez que empujas un peón central (como ...e5 sin tener ya peón en c7), dejas huérfanas las casillas de al lado. Por eso los maestros lo piensan dos veces antes de crear un peón retrasado en d6: solo se acepta si consigues actividad rápida con tus piezas para compensar el hueco de d5.',
                tip: 'Si ves que el rival empuja un peón y deja una casilla sin defensa de peones, márcala mentalmente como destino prioritario para tus caballos.',
                arrows: [
                  { from: 'c3', to: 'd5', brush: 'green' },
                  { from: 'f3', to: 'g4', brush: 'blue' },
                ],
                highlightSquares: [
                  { square: 'd5', brush: 'green' },
                  { square: 'd6', brush: 'red' },
                  { square: 'e5', brush: 'yellow' },
                ],
              },
            ],
          },
          {
            id: 'pawn-1-2-practice',
            sectionId: 'pawn-sec-2-backward-passed',
            kind: 'practice',
            title: 'Práctica 1: Ocupa huecos y frena peones',
            subtitle: 'Instala tus caballos en puestos avanzados y ata al rival a sus peones retrasados',
            exercises: [
              {
                id: 'pawn-ex-1-2-a',
                fen: 'r4rk1/pp2bppp/3p4/4p3/2P1P3/1PN5/P4PPP/R4RK1 w - - 0 1',
                orientation: 'w',
                prompt:
                  'Las negras tienen un peón retrasado en d6 y ningún peón que controle d5. ¡Salta ahora mismo con tu caballo al puesto avanzado eterno!',
                steps: [
                  {
                    acceptedUcis: ['c3d5'],
                    praise:
                      '¡Brillante! Cd5 ocupa el hueco eterno justo delante del peón retrasado de d6 y ataca además al alfil negro de e7.',
                    commonMistakes: {
                      c3b5: 'Cb5 deja libre d5 y permite a las negras jugar ...a6 expulsando tu caballo.',
                      a1d1: 'Td1 presiona d6, pero instalar primero el caballo en d5 bloquea el peón y gana un tiempo atacando Ae7.',
                    },
                    whyNotHint:
                      'Busca la casilla central delante del peón retrasado d6 que ningún peón negro puede atacar.',
                    hintArrow: { from: 'c3', to: 'd5', brush: 'green' },
                    highlightSquares: [
                      { square: 'd5', brush: 'green' },
                      { square: 'd6', brush: 'red' },
                    ],
                  },
                ],
              },
              {
                id: 'pawn-ex-1-2-b',
                fen: 'r2q1rk1/pp2bppp/2np1n2/4p1B1/4P3/2N5/PPP2PPP/R2Q1RK1 w - - 0 1',
                orientation: 'w',
                prompt:
                  'Quieres conquistar el hueco de d5, pero el caballo negro de f6 todavía lo vigila. ¡Elimina al vigilante y luego ocupa la casilla!',
                steps: [
                  {
                    acceptedUcis: ['g5f6'],
                    opponentReplyUci: 'e7f6',
                    praise:
                      '¡Exacto! Axf6 elimina al caballo que defendía d5. Ahora el alfil de f6 ya no puede controlar la casilla clara d5.',
                    commonMistakes: {
                      c3d5: 'Si saltas ya a d5, las negras simplemente capturan con ...Cxd5 y desaparece tu puesto avanzado.',
                      g5e3: 'Retirar el alfil deja intacto al defensor negro de d5.',
                    },
                    whyNotHint:
                      'Cambia tu alfil por el caballo de f6 para quitar al defensor clave del hueco en d5.',
                    hintArrow: { from: 'g5', to: 'f6', brush: 'green' },
                    highlightSquares: [
                      { square: 'f6', brush: 'red' },
                      { square: 'd5', brush: 'green' },
                    ],
                  },
                  {
                    acceptedUcis: ['c3d5'],
                    praise:
                      '¡Domino absoluto! Ahora Cd5 entra con toda tranquilidad en el hueco eterno, muy superior al alfil negro atrapado en casillas oscuras.',
                    commonMistakes: {
                      d1d2: 'No pierdas el momento: ocupa el hueco de d5 antes de que las negras organicen defensas.',
                      c3b5: 'El puesto avanzado inexpugnable está en d5, no en b5.',
                    },
                    whyNotHint:
                      'Ahora que nadie vigila d5, instala allí tu caballo.',
                    hintArrow: { from: 'c3', to: 'd5', brush: 'green' },
                    highlightSquares: [{ square: 'd5', brush: 'green' }],
                  },
                ],
              },
              {
                id: 'pawn-ex-1-2-c',
                fen: '2r3k1/pp3ppp/2p5/3p4/3P4/1P3N2/P4PPP/2R3K1 w - - 0 1',
                orientation: 'w',
                prompt:
                  'Las negras tienen un peón retrasado en c6 en la columna semiabierta c. Evita que se liberen con ...c5 y dobla o intensifica la presión sobre c6.',
                steps: [
                  {
                    acceptedUcis: ['f3e5'],
                    opponentReplyUci: 'f7f6',
                    praise:
                      '¡Muy buena jugada! Ce5 frena en seco el avance liberador ...c5 (que atacaría el caballo) y además apunta directamente al peón retrasado de c6.',
                    commonMistakes: {
                      c1c5: 'Tc5 bloquea temporalmente c6, pero es mucho mejor controlar c5 y atacar c6 con el caballo desde e5.',
                      g1f1: 'Si mueves el rey con calma, las negras aprovechan para jugar ...c5 y librarse de su debilidad.',
                    },
                    whyNotHint:
                      'Coloca tu caballo en una casilla central desde la que impida ...c5 y ataque directamente c6.',
                    hintArrow: { from: 'f3', to: 'e5', brush: 'green' },
                    highlightSquares: [
                      { square: 'e5', brush: 'green' },
                      { square: 'c6', brush: 'red' },
                    ],
                  },
                  {
                    acceptedUcis: ['e5d3'],
                    praise:
                      '¡Plan maestro! Cd3 esquiva el ataque de f6 y se dirige directo hacia c5 o b4 para bloquear el peón retrasado de c6 para siempre.',
                    commonMistakes: {
                      e5f3: 'Volver a f3 cede el control del flanco de dama y permite ...c5 con alivio.',
                      e5g4: 'Desde g4 el caballo queda desconectado de la casilla clave c5.',
                    },
                    whyNotHint:
                      'Retira el caballo a una casilla desde la que pueda saltar inmediatamente al hueco de c5.',
                    hintArrow: { from: 'e5', to: 'd3', brush: 'green' },
                    highlightSquares: [
                      { square: 'd3', brush: 'green' },
                      { square: 'c5', brush: 'blue' },
                    ],
                  },
                ],
              },
            ],
          },
          {
            id: 'pawn-1-2-theory-2',
            sectionId: 'pawn-sec-2-backward-passed',
            kind: 'theory',
            title: 'Teoría 2: Crear y bloquear un peón pasado',
            subtitle: 'Cómo fabricar un peón imparable con tu mayoría y cómo frenar el del rival',
            theorySteps: [
              {
                fen: '4r1k1/5ppp/8/3P4/8/8/5PPP/3R2K1 w - - 0 1',
                orientation: 'w',
                headline: '¿Qué es un peón pasado y por qué decide partidas?',
                explanation:
                  'Un «peón pasado» es un peón al que ya no le queda NINGÚN peón enemigo ni en su propia columna ni en las dos columnas vecinas. Aquí el peón blanco de d5 tiene vía libre hasta d8. Como nadie puede frenarlo con peones, las negras se ven obligadas a atar su torre o su rey a vigilarlo constantemente.',
                tip: 'Un peón pasado es un «criminal peligroso»: si es tuyo, empújalo con apoyo de tus torres detrás; si es del rival, bloquéalo cuanto antes.',
                arrows: [
                  { from: 'd5', to: 'd8', brush: 'green' },
                  { from: 'd1', to: 'd5', brush: 'blue' },
                ],
                highlightSquares: [
                  { square: 'd5', brush: 'green' },
                  { square: 'd8', brush: 'yellow' },
                ],
                demoMoves: [
                  {
                    uci: 'd5d6',
                    caption:
                      'd6 avanza el peón pasado protegido por la torre desde atrás: ya está a solo dos pasos de coronar.',
                    arrows: [{ from: 'd6', to: 'd8', brush: 'green' }],
                    highlightSquares: [{ square: 'd6', brush: 'green' }],
                  },
                  {
                    uci: 'e8d8',
                    caption:
                      'La torre negra queda completamente paralizada delante del peón para evitar que corone.',
                    arrows: [{ from: 'd8', to: 'd6', brush: 'yellow' }],
                    highlightSquares: [{ square: 'd8', brush: 'red' }],
                  },
                  {
                    uci: 'g1f1',
                    caption:
                      'Mientras la torre negra hace de niñera pasiva en d8, el rey blanco camina libremente hacia el centro para apoyar d7.',
                    arrows: [{ from: 'f1', to: 'e2', brush: 'blue' }],
                    highlightSquares: [{ square: 'f1', brush: 'green' }],
                  },
                ],
              },
              {
                fen: '3r2k1/pp3ppp/8/3p4/8/5N2/PP3PPP/3R2K1 w - - 0 1',
                orientation: 'w',
                headline: 'El mejor bloqueador del mundo: el caballo',
                explanation:
                  'Cuando el rival tiene un peón pasado (aquí d5), ¿qué pieza conviene plantar justo delante (en d4)? ¡El caballo! Una torre delante del peón queda pasiva y un alfil se choca con él, pero el caballo en d4 frena al peón negro y AL MISMO TIEMPO irradia control sobre 8 casillas alrededor.',
                tip: 'Regla de Nimzowitsch: bloquea el peón pasado enemigo con un caballo en la casilla inmediatamente anterior.',
                arrows: [
                  { from: 'f3', to: 'd4', brush: 'green' },
                  { from: 'd1', to: 'd5', brush: 'blue' },
                ],
                highlightSquares: [
                  { square: 'd4', brush: 'green' },
                  { square: 'd5', brush: 'red' },
                ],
                demoMoves: [
                  {
                    uci: 'f3d4',
                    caption:
                      '¡Cd4! El caballo congela el peón pasado negro en d5 y desde ahí controla b5, c6, e6 y f5.',
                    arrows: [
                      { from: 'd4', to: 'c6', brush: 'blue' },
                      { from: 'd4', to: 'e6', brush: 'blue' },
                      { from: 'd4', to: 'f5', brush: 'blue' },
                    ],
                    highlightSquares: [
                      { square: 'd4', brush: 'green' },
                      { square: 'd5', brush: 'red' },
                    ],
                  },
                  {
                    uci: 'g8f8',
                    caption:
                      'Las negras acercan el rey para sostener el peón bloqueado, pero el peón de d5 ya no puede dar un solo paso.',
                    arrows: [{ from: 'f8', to: 'e7', brush: 'yellow' }],
                    highlightSquares: [{ square: 'f8', brush: 'yellow' }],
                  },
                  {
                    uci: 'g1f1',
                    caption:
                      'Con el peón pasado totalmente bloqueado, el rey blanco avanza tranquilo hacia e2-d3 para rodearlo.',
                    arrows: [{ from: 'f1', to: 'e2', brush: 'green' }],
                    highlightSquares: [{ square: 'd4', brush: 'green' }],
                  },
                ],
              },
              {
                fen: '6k1/pp3ppp/8/8/1PP5/8/P4PPP/6K1 w - - 0 1',
                orientation: 'w',
                headline: 'Crear un peón pasado con tu mayoría de peones',
                explanation:
                  'Tener una «mayoría de peones» significa tener más peones que el rival en un flanco (aquí 3 contra 2 en el flanco de dama: a2-b4-c4 contra a7-b7). ¿Qué peón debes empujar primero? Regla de oro: avanza primero el «peón candidato», el que NO tiene un peón enemigo enfrente (aquí c4).',
                tip: 'Con mayoría de peones, empuja primero el peón que tiene camino libre enfrente (el candidato) apoyado por sus vecinos.',
                arrows: [
                  { from: 'c4', to: 'c5', brush: 'green' },
                  { from: 'b4', to: 'b5', brush: 'blue' },
                ],
                highlightSquares: [
                  { square: 'c4', brush: 'green' },
                  { square: 'a7', brush: 'yellow' },
                  { square: 'b7', brush: 'yellow' },
                ],
                demoMoves: [
                  {
                    uci: 'c4c5',
                    caption:
                      'c5 avanza primero el peón candidato: ya amenaza ganar más espacio y preparar b5 para crear un pasado.',
                    arrows: [{ from: 'b4', to: 'b5', brush: 'blue' }],
                    highlightSquares: [{ square: 'c5', brush: 'green' }],
                  },
                  {
                    uci: 'g8f8',
                    caption:
                      'El rey negro corre hacia el flanco de dama intentando frenar la avalancha.',
                    arrows: [{ from: 'f8', to: 'e7', brush: 'yellow' }],
                    highlightSquares: [{ square: 'f8', brush: 'yellow' }],
                  },
                  {
                    uci: 'b4b5',
                    caption:
                      'b5 apoya c6: la mayoría de 3 contra 2 ya está a un paso de fabricar un peón pasado ganador.',
                    arrows: [{ from: 'c5', to: 'c6', brush: 'green' }],
                    highlightSquares: [
                      { square: 'b5', brush: 'green' },
                      { square: 'c5', brush: 'green' },
                    ],
                  },
                ],
              },
            ],
          },
          {
            id: 'pawn-1-2-challenge',
            sectionId: 'pawn-sec-2-backward-passed',
            kind: 'challenge',
            title: 'Desafío: Puestos avanzados y peones pasados',
            subtitle: 'Bloquea peones pasados, fabrica los tuyos con tu mayoría y domina huecos eternos',
            exercises: [
              {
                id: 'pawn-ex-1-2-d',
                fen: '3r2k1/pp3ppp/2b5/3p4/8/5N2/PP3PPP/R5K1 w - - 0 1',
                orientation: 'w',
                prompt:
                  'Las negras tienen un peón pasado aislado en d5. ¡Bloquéalo de inmediato con el mejor bloqueador y luego toma la columna abierta!',
                steps: [
                  {
                    acceptedUcis: ['f3d4'],
                    opponentReplyUci: 'd8c8',
                    praise:
                      '¡Bloqueo perfecto! Cd4 congela el peón pasado negro en d5 y además presiona el alfil de c6.',
                    commonMistakes: {
                      a1d1: 'Si pones la torre primero, las negras pueden avanzar ...d4 ganando espacio y activando su alfil de c6.',
                      f3e5: 'Ce5 ataca el alfil, pero permite ...d4 dejando que el peón pasado avance peligrosamente.',
                    },
                    whyNotHint:
                      'Planta tu caballo justo delante del peón pasado negro de d5 para congelarlo.',
                    hintArrow: { from: 'f3', to: 'd4', brush: 'green' },
                    highlightSquares: [
                      { square: 'd4', brush: 'green' },
                      { square: 'd5', brush: 'red' },
                    ],
                  },
                  {
                    acceptedUcis: ['a1c1'],
                    praise:
                      '¡Dominio total! Tc1 toma la columna abierta c, clava el alfil de c6 contra la torre de c8 y deja el peón pasado negro completamente paralizado.',
                    commonMistakes: {
                      d4c6: 'Cambiar el caballo bloqueador permite ...bxc6 y le quita el bloqueo al peón de d5 (ahora apoyado por c6).',
                      a1d1: 'Td1 defiende, pero Tc1 crea una clavada inmediata y muy molesta sobre el alfil de c6.',
                    },
                    whyNotHint:
                      'Coloca tu torre en la columna abierta c para clavar el alfil negro contra su propia torre.',
                    hintArrow: { from: 'a1', to: 'c1', brush: 'green' },
                    highlightSquares: [
                      { square: 'c1', brush: 'green' },
                      { square: 'c6', brush: 'red' },
                    ],
                  },
                ],
              },
              {
                id: 'pawn-ex-1-2-e',
                fen: '5k2/p4ppp/1p6/8/1PP5/5K2/P4PPP/8 w - - 0 1',
                orientation: 'w',
                prompt:
                  'Tienes una mayoría de 3 contra 2 en el flanco de dama (a2-b4-c4 frente a a7-b6). ¡Empuja el peón candidato para crear un peón pasado ganador!',
                steps: [
                  {
                    acceptedUcis: ['c4c5'],
                    opponentReplyUci: 'b6c5',
                    praise:
                      '¡Perfecto! c5 es el peón candidato (sin peón rival enfrente) y fuerza a las negras a entregarte un peón pasado.',
                    commonMistakes: {
                      b4b5: 'Si empujas b5 primero, las negras pueden mantener bloqueada la estructura o frenar tu mayoría con calma.',
                      f3e4: 'Antes de mover el rey, activa tu mayoría en el flanco de dama creando el peón pasado.',
                    },
                    whyNotHint:
                      'Avanza el peón que no tiene ningún peón negro directamente en su columna.',
                    hintArrow: { from: 'c4', to: 'c5', brush: 'green' },
                    highlightSquares: [
                      { square: 'c4', brush: 'green' },
                      { square: 'c5', brush: 'blue' },
                    ],
                  },
                  {
                    acceptedUcis: ['b4c5'],
                    praise:
                      '¡Peón pasado creado! Tras bxc5, el peón de c5 ya no tiene ningún peón negro que lo detenga y obligará al rey enemigo a correr hacia la banda.',
                    commonMistakes: {
                      f3e4: 'No dejes vivo el peón de c5: recaptura de inmediato para consolidar tu peón pasado.',
                      a2a3: 'Pierdes un peón entero si no recapturas en c5.',
                    },
                    whyNotHint:
                      'Recaptura en c5 con tu peón b para quedarte con un peón pasado limpio.',
                    hintArrow: { from: 'b4', to: 'c5', brush: 'green' },
                    highlightSquares: [
                      { square: 'c5', brush: 'green' },
                      { square: 'c8', brush: 'yellow' },
                    ],
                  },
                ],
              },
              {
                id: 'pawn-ex-1-2-f',
                fen: '3r2k1/pp2bppp/3p4/4p3/4P3/2N5/PPP2PPP/R5K1 w - - 0 1',
                orientation: 'w',
                prompt:
                  'Las negras tienen un peón retrasado en d6. Instala tu caballo en el hueco eterno de d5, apunta con tu torre a d6 y blinda tu flanco de dama.',
                steps: [
                  {
                    acceptedUcis: ['c3d5'],
                    opponentReplyUci: 'e7f8',
                    praise:
                      '¡Excelente! Cd5 toma posesión del hueco eterno, bloquea el peón retrasado de d6 y obliga al alfil negro a retirarse pasivamente.',
                    commonMistakes: {
                      a1d1: 'Td1 presiona d6, pero instalar primero el caballo en d5 gana un tiempo atacando el alfil de e7.',
                      g1f1: 'Antes de mover el rey, conquista de inmediato el puesto avanzado de d5.',
                    },
                    whyNotHint:
                      'Salta con tu caballo de c3 al hueco eterno situado delante del peón retrasado de d6.',
                    hintArrow: { from: 'c3', to: 'd5', brush: 'green' },
                    highlightSquares: [
                      { square: 'd5', brush: 'green' },
                      { square: 'd6', brush: 'red' },
                    ],
                  },
                  {
                    acceptedUcis: ['a1d1'],
                    opponentReplyUci: 'd8c8',
                    praise:
                      '¡Presión por la columna semiabierta! Td1 apunta directamente al peón retrasado de d6 y paraliza la posición negra.',
                    commonMistakes: {
                      d5c7: 'Cc7 abandona el puesto avanzado central de d5 y deja respirar a las negras.',
                      g1f1: 'Coloca primero tu torre en la columna semiabierta d mirando al peón retrasado de d6.',
                    },
                    whyNotHint:
                      'Lleva tu torre a la columna d para presionar el peón retrasado negro de d6.',
                    hintArrow: { from: 'a1', to: 'd1', brush: 'green' },
                    highlightSquares: [
                      { square: 'd1', brush: 'green' },
                      { square: 'd6', brush: 'red' },
                    ],
                  },
                  {
                    acceptedUcis: ['c2c3'],
                    praise:
                      '¡Profilaxis perfecta! c3 defiende sólidamente el peón de c2 atacado por la torre negra y mantiene intactas todas tus ventajas en d5 y d6.',
                    commonMistakes: {
                      d1d2: 'Td2 defiende c2 de forma pasiva; es mucho mejor protegerlo con el peón en c3 dejando tu torre libre.',
                      d5e3: 'No abandones tu maravilloso puesto avanzado en d5 cuando un simple c3 soluciona todo.',
                    },
                    whyNotHint:
                      'La torre negra acaba de atacar c2. Defiéndelo con un movimiento de peón sin soltar la columna d.',
                    hintArrow: { from: 'c2', to: 'c3', brush: 'green' },
                    highlightSquares: [
                      { square: 'c3', brush: 'green' },
                      { square: 'd6', brush: 'red' },
                    ],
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
  // CAPÍTULO 2 — CADENAS DE PEONES Y RUPTURAS
  // =========================================================================
  {
    number: 2,
    title: 'Cadenas de peones y rupturas',
    levelLabel: 'Básico',
    accentColor: '#16A34A',
    bannerGradient: 'from-[#15803D] to-[#22C55E]',
    sections: [
      // ---------------------------------------------------------------------
      // SECCIÓN 3 — Cadenas de peones: punta, base y dirección
      // ---------------------------------------------------------------------
      {
        id: 'pawn-sec-3-chains-base',
        number: 3,
        chapterNumber: 2,
        title: 'Cadenas de peones: punta, base y dirección',
        summary:
          'Aprende a leer hacia dónde señala tu cadena de peones, por qué hay que golpear la base rival y cómo liberar un alfil encerrado.',
        lessons: [
          {
            id: 'pawn-2-3-theory',
            sectionId: 'pawn-sec-3-chains-base',
            kind: 'theory',
            title: 'Teoría 1: Anatomía de una cadena de peones',
            subtitle: 'Punta, base, dirección del ataque y el problema del «alfil malo»',
            theorySteps: [
              {
                fen: 'rnbqk2r/ppp2ppp/4pn2/3pP3/3P4/2P5/PP3PPP/RNBQKBNR w KQkq - 0 1',
                orientation: 'w',
                headline: 'Punta, base y la flecha que te dice dónde atacar',
                explanation:
                  'Una «cadena de peones» es una diagonal de peones que se protegen uno a otro, como c3-d4-e5 para las blancas y f7-e6-d5 para las negras. El peón más adelantado (e5) es la «punta» y el más atrasado (c3 o d4) es la «base». Truco visual: ¡tu cadena funciona como una gran flecha! La cadena blanca d4-e5 señala al flanco de rey; la cadena negra e6-d5 señala al flanco de dama.',
                tip: 'Mira hacia dónde apunta tu cadena central: ese es el lado del tablero donde tienes más espacio y debes lanzar tu ataque.',
                arrows: [
                  { from: 'c3', to: 'e5', brush: 'green' },
                  { from: 'e5', to: 'h8', brush: 'green' },
                  { from: 'f7', to: 'd5', brush: 'red' },
                  { from: 'd5', to: 'a2', brush: 'red' },
                ],
                highlightSquares: [
                  { square: 'e5', brush: 'green' },
                  { square: 'c3', brush: 'yellow' },
                  { square: 'd5', brush: 'red' },
                  { square: 'e6', brush: 'yellow' },
                ],
              },
              {
                fen: 'rnbqk2r/ppp2ppp/4p3/3pP3/3P4/2P2N2/PP3PPP/RNBQKB1R b KQkq - 0 1',
                orientation: 'b',
                headline: 'Regla de Nimzowitsch: ¡ataca la BASE, no la punta!',
                explanation:
                  'Para derribar un muro de peones no conviene chocar contra la punta (e5), porque está muy bien defendida desde atrás. En lugar de eso, golpea la base (d4) con ...c5! Si cae d4, el peón de e5 se queda colgado en el aire sin nadie que lo sostenga.',
                tip: 'Atacar la base de la cadena enemiga (...c5 contra d4-e5) desarma toda la estructura rival de un solo golpe.',
                arrows: [
                  { from: 'c7', to: 'c5', brush: 'green' },
                  { from: 'c5', to: 'd4', brush: 'red' },
                  { from: 'b8', to: 'c6', brush: 'blue' },
                ],
                highlightSquares: [
                  { square: 'd4', brush: 'red' },
                  { square: 'c5', brush: 'green' },
                  { square: 'e5', brush: 'yellow' },
                ],
                demoMoves: [
                  {
                    uci: 'c7c5',
                    caption:
                      '¡...c5! Golpe inmediato contra la base d4 de la cadena blanca.',
                    arrows: [{ from: 'c5', to: 'd4', brush: 'red' }],
                    highlightSquares: [
                      { square: 'c5', brush: 'green' },
                      { square: 'd4', brush: 'red' },
                    ],
                  },
                  {
                    uci: 'f1e2',
                    caption:
                      'Las blancas desarrollan su alfil preparando el enroque.',
                    arrows: [{ from: 'e1', to: 'g1', brush: 'yellow' }],
                    highlightSquares: [{ square: 'e2', brush: 'yellow' }],
                  },
                  {
                    uci: 'b8c6',
                    caption:
                      '¡...Cc6 añade otro atacante sobre d4! Muy pronto ...Db6 presionará todavía más la base blanca.',
                    arrows: [
                      { from: 'c6', to: 'd4', brush: 'red' },
                      { from: 'd8', to: 'b6', brush: 'blue' },
                    ],
                    highlightSquares: [
                      { square: 'c6', brush: 'green' },
                      { square: 'd4', brush: 'red' },
                    ],
                  },
                ],
              },
              {
                fen: 'r1bq1rk1/pp2nppp/2n1p3/2ppP3/3P4/2PB1N2/PP3PPP/R1BQ1RK1 b - - 0 1',
                orientation: 'b',
                headline: 'El «alfil malo» atrapado detrás de tu propia cadena',
                explanation:
                  'Mira el alfil negro de c8: sus propios peones centrales (d5 y e6) están en casillas claras, exactamente el mismo color por el que se mueve ese alfil. Resultado: choca contra sus propios peones como si estuviera en una cárcel. Llamamos a eso «alfil malo». Una solución clásica es cambiarlo por el alfil bueno del rival jugando ...b6 y ...Aa6.',
                tip: 'Si tus peones centrales bloquean a uno de tus alfiles, busca cambiarlo por el alfil rival de ese color o abrirle paso con una ruptura.',
                arrows: [
                  { from: 'b7', to: 'b6', brush: 'green' },
                  { from: 'c8', to: 'a6', brush: 'green' },
                  { from: 'a6', to: 'd3', brush: 'blue' },
                ],
                highlightSquares: [
                  { square: 'c8', brush: 'red' },
                  { square: 'd5', brush: 'yellow' },
                  { square: 'e6', brush: 'yellow' },
                  { square: 'd3', brush: 'blue' },
                ],
                demoMoves: [
                  {
                    uci: 'b7b6',
                    caption:
                      '...b6 abre la diagonal a6-f1 para liberar al alfil encerrado de c8.',
                    arrows: [{ from: 'c8', to: 'a6', brush: 'green' }],
                    highlightSquares: [
                      { square: 'b6', brush: 'green' },
                      { square: 'a6', brush: 'blue' },
                    ],
                  },
                  {
                    uci: 'f1e1',
                    caption:
                      'Las blancas centralizan su torre apoyando el peón de e5.',
                    arrows: [{ from: 'e1', to: 'e5', brush: 'yellow' }],
                    highlightSquares: [{ square: 'e1', brush: 'yellow' }],
                  },
                  {
                    uci: 'c8a6',
                    caption:
                      '¡...Aa6! Ofreces cambiar tu alfil malo encerrado por el peligrosísimo alfil blanco de d3.',
                    arrows: [{ from: 'a6', to: 'd3', brush: 'green' }],
                    highlightSquares: [
                      { square: 'a6', brush: 'green' },
                      { square: 'd3', brush: 'red' },
                    ],
                  },
                ],
              },
            ],
          },
          {
            id: 'pawn-2-3-practice',
            sectionId: 'pawn-sec-3-chains-base',
            kind: 'practice',
            title: 'Práctica 1: Ataca la base de la cadena',
            subtitle: 'Golpea el cimiento de las cadenas enemigas y libera tus piezas encerradas',
            exercises: [
              {
                id: 'pawn-ex-2-3-a',
                fen: 'rnbqkbnr/ppp2ppp/4p3/3pP3/3P4/5N2/PPP2PPP/RNBQKB1R b KQkq - 1 4',
                orientation: 'b',
                prompt:
                  'Las blancas han construido la cadena d4-e5. ¡Aplica la regla de Nimzowitsch y golpea la base de inmediato!',
                steps: [
                  {
                    acceptedUcis: ['c7c5'],
                    praise:
                      '¡En el clavo! ...c5 ataca directamente la base d4 de la cadena blanca y lucha por el centro desde el primer momento.',
                    commonMistakes: {
                      f7f6: 'Golpear la punta e5 tan pronto debilita tu rey y deja a las negras con huecos en e6; primero ataca la base d4 con ...c5.',
                      b8c6: 'Si sacas el caballo antes de jugar ...c5, bloqueas tu propio peón c y te quedas sin tu principal ruptura contra d4.',
                    },
                    whyNotHint:
                      'Ataca la base d4 de la cadena blanca con un peón antes de bloquear la columna c.',
                    hintArrow: { from: 'c7', to: 'c5', brush: 'green' },
                    highlightSquares: [
                      { square: 'c5', brush: 'green' },
                      { square: 'd4', brush: 'red' },
                    ],
                  },
                ],
              },
              {
                id: 'pawn-ex-2-3-b',
                fen: 'r1bq1rk1/pp2nppp/3p4/2pPp3/2P1P3/2N2N2/PP2BPPP/R1BQ1RK1 w - - 0 1',
                orientation: 'w',
                prompt:
                  'Tu cadena c4-d5 apunta hacia el flanco de dama y la base negra está en c5/d6. ¡Prepara y lanza la ruptura lateral b4 para minar la cadena negra!',
                steps: [
                  {
                    acceptedUcis: ['a2a3'],
                    opponentReplyUci: 'a7a5',
                    praise:
                      '¡Correcto! a3 prepara el golpe b2-b4 contra el peón de c5 en el lado hacia donde apunta tu cadena.',
                    commonMistakes: {
                      f3e5: 'Cxe5 regala el caballo gratis porque d6 defiende e5.',
                      b2b4: 'Sin apoyo de a3, ...cxb4 simplemente gana un peón porque tu peón a2 no defiende b4.',
                    },
                    whyNotHint:
                      'Prepara el avance b4 defendiendo primero esa casilla con el peón de la columna a.',
                    hintArrow: { from: 'a2', to: 'a3', brush: 'green' },
                    highlightSquares: [
                      { square: 'a3', brush: 'green' },
                      { square: 'b4', brush: 'blue' },
                    ],
                  },
                  {
                    acceptedUcis: ['a1b1'],
                    praise:
                      '¡Plan perfecto! Como las negras jugaron ...a5 para frenar b4, Tb1 vuelve a respaldar b4 con la torre detrás de la columna que se abrirá.',
                    commonMistakes: {
                      b2b4: 'Tras ...a5, las negras atacan b4 dos veces (a5 y c5) y tú solo defiendes con a3; refuerza b4 primero con Tb1.',
                      a3a4: 'a4 cierra el flanco de dama para siempre y entierra tu propia ventaja de espacio en ese sector.',
                    },
                    whyNotHint:
                      'Coloca tu torre detrás del peón b para insistir en la ruptura b4 aunque las negras hayan jugado ...a5.',
                    hintArrow: { from: 'a1', to: 'b1', brush: 'green' },
                    highlightSquares: [
                      { square: 'b1', brush: 'green' },
                      { square: 'b4', brush: 'blue' },
                    ],
                  },
                ],
              },
              {
                id: 'pawn-ex-2-3-c',
                fen: 'r1bq1rk1/pp2nppp/2n1p3/3pP3/3P4/2PB1N2/PP1N1PPP/R1BQ1RK1 b - - 0 1',
                orientation: 'b',
                prompt:
                  'Tu alfil de c8 es un «alfil malo» atrapado tras tus propios peones en d5 y e6. ¡Ábrele paso por el flanco de dama para cambiarlo por el peligroso alfil blanco de d3!',
                steps: [
                  {
                    acceptedUcis: ['b7b6'],
                    opponentReplyUci: 'f1e1',
                    praise:
                      '¡Exacto! ...b6 despeja la diagonal a6-f1 para que tu alfil malo salga de su cárcel.',
                    commonMistakes: {
                      c8d7: 'En d7 el alfil sigue encerrado detrás de tus peones de d5 y e6 sin futuro claro.',
                      f7f5: 'Empujar ...f5 de inmediato permite exf6 al paso debilitando tu peón de e6.',
                    },
                    whyNotHint:
                      'Avanza tu peón de b una casilla para preparar la salida del alfil de c8 hacia a6.',
                    hintArrow: { from: 'b7', to: 'b6', brush: 'green' },
                    highlightSquares: [
                      { square: 'b6', brush: 'green' },
                      { square: 'a6', brush: 'blue' },
                    ],
                  },
                  {
                    acceptedUcis: ['c8a6'],
                    praise:
                      '¡Excelente! ...Aa6 ofrece cambiar tu alfil malo (bloqueado por d5-e6) por el potente alfil blanco de d3 que apunta a tu rey.',
                    commonMistakes: {
                      c8b7: 'En b7 el alfil sigue chocando directamente contra tu propio peón de d5.',
                      a7a5: 'No pierdas un tiempo en la banda: ofrece ya el cambio de alfiles en a6.',
                    },
                    whyNotHint:
                      'Coloca tu alfil de c8 en a6 para proponer el cambio por el alfil blanco de d3.',
                    hintArrow: { from: 'c8', to: 'a6', brush: 'green' },
                    highlightSquares: [
                      { square: 'a6', brush: 'green' },
                      { square: 'd3', brush: 'red' },
                    ],
                  },
                ],
              },
            ],
          },
          {
            id: 'pawn-2-3-theory-2',
            sectionId: 'pawn-sec-3-chains-base',
            kind: 'theory',
            title: 'Teoría 2: Atacar donde apunta tu cadena',
            subtitle: 'Aprovecha el espacio en tu flanco fuerte y defiende bien tu base',
            theorySteps: [
              {
                fen: 'r1bq1rk1/pp2bppp/2n1p3/2ppP3/3P4/2PB3N/PP3PPP/R1BQ1RK1 w - - 0 1',
                orientation: 'w',
                headline: 'Cuando tu cadena apunta al rey rival: ¡al ataque!',
                explanation:
                  'La cadena blanca d4-e5 actúa como una cuña que parte el tablero en dos: el peón de e5 expulsa al mejor defensor del enroque negro (el caballo de f6) y te regala espacio en el flanco de rey. Mientras las negras luchan en el flanco de dama, tú trasladas tus piezas (Ad3, Dg4, Ah6) directamente contra el rey enemigo.',
                tip: 'Cuando tu peón de e5 quita la casilla f6 al caballo rival, el enroque negro suele quedarse muy solo para defender h7 y g7.',
                arrows: [
                  { from: 'd4', to: 'e5', brush: 'green' },
                  { from: 'd3', to: 'h7', brush: 'red' },
                  { from: 'd1', to: 'g4', brush: 'blue' },
                ],
                highlightSquares: [
                  { square: 'e5', brush: 'green' },
                  { square: 'h7', brush: 'red' },
                  { square: 'g7', brush: 'red' },
                ],
                demoMoves: [
                  {
                    uci: 'd1g4',
                    caption:
                      'Dg4 sale hacia el flanco que señala tu cadena: ya amenaza Ah6 clavando g7 y preparando mate.',
                    arrows: [
                      { from: 'g4', to: 'g7', brush: 'red' },
                      { from: 'c1', to: 'h6', brush: 'green' },
                    ],
                    highlightSquares: [
                      { square: 'g4', brush: 'green' },
                      { square: 'g7', brush: 'red' },
                    ],
                  },
                  {
                    uci: 'g7g6',
                    caption:
                      'Las negras bloquean la columna g, pero al empujar g6 debilitan gravemente las casillas oscuras alrededor de su rey.',
                    arrows: [{ from: 'g7', to: 'g6', brush: 'yellow' }],
                    highlightSquares: [
                      { square: 'f6', brush: 'red' },
                      { square: 'h6', brush: 'red' },
                    ],
                  },
                  {
                    uci: 'c1h6',
                    caption:
                      '¡Ah6! El alfil invade el hueco oscuro que dejó ...g6, ataca la torre de f8 y teje una red de ataque.',
                    arrows: [{ from: 'h6', to: 'f8', brush: 'red' }],
                    highlightSquares: [
                      { square: 'h6', brush: 'green' },
                      { square: 'f8', brush: 'red' },
                    ],
                  },
                ],
              },
              {
                fen: 'rnbqk2r/pp3ppp/4pn2/2ppP3/3P4/5N2/PPP2PPP/RNBQKB1R w KQkq - 0 1',
                orientation: 'w',
                headline: 'Cómo defender tu base: sosténla con un peón',
                explanation:
                  'Cuando el rival golpea tu base d4 con ...c5, el error típico del aficionado es capturar dxc5 (entregando el centro y regalando desarrollo al alfil negro). La respuesta sana es sostener la base con c3: así, si las negras capturan ...cxd4, tú retomas cxd4 y tu cadena d4-e5 sigue intacta y firme.',
                tip: 'Si atacan la base de tu cadena, defiéndela con otro peón (c3) para poder recapturar de peón y mantener tu flecha central viva.',
                arrows: [
                  { from: 'c2', to: 'c3', brush: 'green' },
                  { from: 'c3', to: 'd4', brush: 'blue' },
                ],
                highlightSquares: [
                  { square: 'c3', brush: 'green' },
                  { square: 'd4', brush: 'blue' },
                ],
                demoMoves: [
                  {
                    uci: 'c2c3',
                    caption:
                      'c3 refuerza la base d4: ahora tu cadena tiene un cimiento sólido.',
                    arrows: [{ from: 'c3', to: 'd4', brush: 'green' }],
                    highlightSquares: [{ square: 'c3', brush: 'green' }],
                  },
                  {
                    uci: 'c5d4',
                    caption:
                      'Las negras intentan eliminar la base cambiando en d4.',
                    arrows: [{ from: 'c5', to: 'd4', brush: 'yellow' }],
                    highlightSquares: [{ square: 'd4', brush: 'yellow' }],
                  },
                  {
                    uci: 'c3d4',
                    caption:
                      '¡cxd4! La base d4 reaparece como nueva y tu cadena d4-e5 sigue dominando el centro.',
                    arrows: [{ from: 'd4', to: 'e5', brush: 'green' }],
                    highlightSquares: [
                      { square: 'd4', brush: 'green' },
                      { square: 'e5', brush: 'green' },
                    ],
                  },
                ],
              },
              {
                fen: 'r2q1rk1/pp2bppp/2n1p3/2ppP3/3P4/2P2N2/PP1NBPPP/R1BQ1RK1 b - - 0 1',
                orientation: 'b',
                headline: 'Plan B: golpear la punta cuando la base es una roca',
                explanation:
                  '¿Y si el rival ha reforzado tanto su base d4 (con c3 y Cf3) que no consigues derribarla? Entonces existe un segundo golpe temático: atacar la PUNTA (e5) con ...f6! Así abres la columna f para tu torre enrocada y desmontas el puesto de avanzada blanco desde arriba.',
                tip: 'Contra la cadena d4-e5, recuerda el doble martillo negro: primero ...c5 contra la base y, tras enrocar, ...f6 contra la punta.',
                arrows: [
                  { from: 'f7', to: 'f6', brush: 'green' },
                  { from: 'f6', to: 'e5', brush: 'red' },
                  { from: 'f8', to: 'f6', brush: 'blue' },
                ],
                highlightSquares: [
                  { square: 'f6', brush: 'green' },
                  { square: 'e5', brush: 'red' },
                ],
                demoMoves: [
                  {
                    uci: 'f7f6',
                    caption:
                      '¡...f6! Las negras atacan la punta e5 para abrir la columna f a su torre.',
                    arrows: [{ from: 'f6', to: 'e5', brush: 'red' }],
                    highlightSquares: [
                      { square: 'f6', brush: 'green' },
                      { square: 'e5', brush: 'red' },
                    ],
                  },
                  {
                    uci: 'e5f6',
                    caption:
                      'Las blancas aceptan el cambio en f6.',
                    arrows: [{ from: 'e5', to: 'f6', brush: 'yellow' }],
                    highlightSquares: [{ square: 'f6', brush: 'yellow' }],
                  },
                  {
                    uci: 'f8f6',
                    caption:
                      '¡...Txf6! La punta blanca desapareció y la torre negra cobra vida inmediata por la columna f abierta.',
                    arrows: [{ from: 'f6', to: 'f2', brush: 'blue' }],
                    highlightSquares: [{ square: 'f6', brush: 'green' }],
                  },
                ],
              },
            ],
          },
          {
            id: 'pawn-2-3-challenge',
            sectionId: 'pawn-sec-3-chains-base',
            kind: 'challenge',
            title: 'Desafío: Demolición de cadenas',
            subtitle: 'Combina presión sobre la base, ataque en el flanco fuerte y rupturas sobre la punta',
            exercises: [
              {
                id: 'pawn-ex-2-3-d',
                fen: 'rnbqk2r/ppp1bppp/4p3/3pP3/3P4/2P2N2/PP3PPP/RNBQ1RK1 b kq - 0 1',
                orientation: 'b',
                prompt:
                  'Las blancas tienen la cadena c3-d4-e5. Golpea primero la base con tu peón y luego añade una pieza más presionando d4.',
                steps: [
                  {
                    acceptedUcis: ['c7c5'],
                    opponentReplyUci: 'b1d2',
                    praise:
                      '¡Golpe a la base! ...c5 ataca de frente el cimiento d4 de la cadena blanca.',
                    commonMistakes: {
                      b8c6: 'Si sacas el caballo antes de jugar ...c5, te tapas tu propia ruptura contra la base d4.',
                      f7f6: 'Antes de tocar el flanco de rey sin haber enrocado, golpea la base d4 con ...c5.',
                    },
                    whyNotHint:
                      'Empuja tu peón c para atacar directamente la base d4 de la cadena blanca.',
                    hintArrow: { from: 'c7', to: 'c5', brush: 'green' },
                    highlightSquares: [
                      { square: 'c5', brush: 'green' },
                      { square: 'd4', brush: 'red' },
                    ],
                  },
                  {
                    acceptedUcis: ['b8c6'],
                    praise:
                      '¡Presión máxima sobre la base! ...Cc6 añade un segundo atacante sobre d4 y deja listo ...Db6 para seguir golpeando el centro blanco.',
                    commonMistakes: {
                      c5c4: 'Cerrar el centro con ...c4 quita toda presión sobre d4 y regala manos libres a las blancas.',
                      c5d4: 'Cambiar tan pronto regala el centro tras cxd4; mantén la tensión y suma piezas contra d4.',
                    },
                    whyNotHint:
                      'Desarrolla tu caballo de b8 a la casilla desde la que ataca la base blanca de d4.',
                    hintArrow: { from: 'b8', to: 'c6', brush: 'green' },
                    highlightSquares: [
                      { square: 'c6', brush: 'green' },
                      { square: 'd4', brush: 'red' },
                    ],
                  },
                ],
              },
              {
                id: 'pawn-ex-2-3-e',
                fen: 'r2q1rk1/pp2bppp/2n1p3/2ppP3/3P4/2PB4/PP1N1PPP/R1BQR1K1 w - - 0 1',
                orientation: 'w',
                prompt:
                  'Tu cadena d4-e5 señala directamente al rey negro, que no tiene caballo en f6. ¡Lanza la dama al ataque y castiga su respuesta debilitadora!',
                steps: [
                  {
                    acceptedUcis: ['d1h5'],
                    opponentReplyUci: 'g7g6',
                    praise:
                      '¡Ataque directo! Dh5 amenaza mate inmediato en h7 y obliga a las negras a empujar ...g6 debilitando todas las casillas oscuras.',
                    commonMistakes: {
                      d4c5: 'Cambiar en c5 regala desarrollo al alfil negro y distrae tu ataque del rey rival.',
                      a2a3: 'No pierdas tiempos en el flanco de dama cuando tu cadena señala directo al rey negro.',
                    },
                    whyNotHint:
                      'Lleva tu dama a la quinta fila del flanco de rey para amenazar mate en h7.',
                    hintArrow: { from: 'd1', to: 'h5', brush: 'green' },
                    highlightSquares: [
                      { square: 'h5', brush: 'green' },
                      { square: 'h7', brush: 'red' },
                    ],
                  },
                  {
                    acceptedUcis: ['h5h6'],
                    praise:
                      '¡Invasión mortal! Dh6 entra por los huecos oscuros creados por ...g6 y prepara Ag5-Af6 con amenaza imparable de mate en g7.',
                    commonMistakes: {
                      h5g4: 'Retroceder a g4 deja respirar a las negras; entra en las casillas oscuras con Dh6.',
                      d3g6: 'Axg6 pierde el alfil tras ...fxg6 porque tu dama también queda atacada.',
                    },
                    whyNotHint:
                      'Aprovecha el hueco oscuro en h6 que dejó ...g6 para meter tu dama junto al rey negro.',
                    hintArrow: { from: 'h5', to: 'h6', brush: 'green' },
                    highlightSquares: [
                      { square: 'h6', brush: 'green' },
                      { square: 'g7', brush: 'red' },
                    ],
                  },
                ],
              },
              {
                id: 'pawn-ex-2-3-f',
                fen: 'r1bq1rk1/pp3ppp/2n1p3/2ppP3/3P4/2P2N2/PP1NBPPP/R2Q1RK1 b - - 0 1',
                orientation: 'b',
                prompt:
                  'Las blancas han blindado su base d4. ¡Cambia de objetivo y dinamita la punta e5 con el avance de ruptura temático!',
                steps: [
                  {
                    acceptedUcis: ['f7f6'],
                    opponentReplyUci: 'e5f6',
                    praise:
                      '¡Golpe certero! ...f6 ataca la punta de la cadena blanca para abrir la columna f y activar todas tus piezas.',
                    commonMistakes: {
                      c5c4: 'Cerrar el centro con ...c4 alivia toda presión sobre d4 y regala manos libres a las blancas contra tu rey.',
                      g8h8: 'Una jugada pasiva de espera deja a las blancas preparar su ataque con calma.',
                    },
                    whyNotHint:
                      'Usa tu peón f para golpear la punta e5 de la cadena blanca.',
                    hintArrow: { from: 'f7', to: 'f6', brush: 'green' },
                    highlightSquares: [
                      { square: 'f6', brush: 'green' },
                      { square: 'e5', brush: 'red' },
                    ],
                  },
                  {
                    acceptedUcis: ['f8f6', 'd8f6'],
                    praise:
                      '¡Excelente recaptura! La punta e5 desapareció y tus piezas mayores ya dominan la columna f recién abierta.',
                    commonMistakes: {
                      g7f6: 'Recapturar con ...gxf6 destroza el escudo de peones de tu propio rey sin necesidad.',
                      c5d4: 'Antes de tocar d4, recupera la pieza/peón en f6 activando tu torre o dama.',
                    },
                    whyNotHint:
                      'Recaptura en f6 con una pieza mayor para no arruinar el escudo de tu rey.',
                    hintArrow: { from: 'f8', to: 'f6', brush: 'green' },
                    highlightSquares: [{ square: 'f6', brush: 'green' }],
                  },
                ],
              },
            ],
          },
        ],
      },

      // ---------------------------------------------------------------------
      // SECCIÓN 4 — Rupturas de peones y mantener la tensión
      // ---------------------------------------------------------------------
      {
        id: 'pawn-sec-4-breaks-tension',
        number: 4,
        chapterNumber: 2,
        title: 'Rupturas de peones y mantener la tensión',
        summary:
          'Domina cuándo abrir posiciones cerradas con rupturas preparadas y por qué mantener la tensión suele ser mucho mejor que cambiar enseguida.',
        lessons: [
          {
            id: 'pawn-2-4-theory',
            sectionId: 'pawn-sec-4-breaks-tension',
            kind: 'theory',
            title: 'Teoría 1: ¿Qué es una ruptura de peones?',
            subtitle: 'Abrir columnas y diagonales en el momento exacto (incluso en finales)',
            theorySteps: [
              {
                fen: 'r1bq1rk1/pp2bppp/2n1pn2/3p4/3PP3/2N2N2/PP3PPP/R1BQKB1R w KQ - 0 1',
                orientation: 'w',
                headline: 'La ruptura: la llave que despierta a tus piezas',
                explanation:
                  'Una «ruptura de peones» es empujar un peón para chocar contra la muralla rival y abrir columnas o diagonales. Sin rupturas, tus torres y alfiles se quedan encerrados detrás de los peones. Aquí el avance e4-e5 o exd5 cambia el mapa del tablero: con e5 las blancas ganan espacio y desalojan al caballo de f6.',
                tip: 'Si tus piezas están desarrolladas y no encuentran por dónde entrar, busca qué avance de peón abre una columna o una diagonal.',
                arrows: [
                  { from: 'e4', to: 'e5', brush: 'green' },
                  { from: 'e5', to: 'f6', brush: 'red' },
                ],
                highlightSquares: [
                  { square: 'e4', brush: 'green' },
                  { square: 'f6', brush: 'red' },
                ],
                demoMoves: [
                  {
                    uci: 'e4e5',
                    caption:
                      'e5 empuja el caballo negro de f6, gana espacio y fija el centro para atacar en el flanco de rey.',
                    arrows: [{ from: 'e5', to: 'f6', brush: 'red' }],
                    highlightSquares: [
                      { square: 'e5', brush: 'green' },
                      { square: 'f6', brush: 'red' },
                    ],
                  },
                  {
                    uci: 'f6d7',
                    caption:
                      'El caballo negro retrocede y estorba temporalmente a su propio alfil de c8.',
                    arrows: [{ from: 'f6', to: 'd7', brush: 'yellow' }],
                    highlightSquares: [{ square: 'd7', brush: 'yellow' }],
                  },
                  {
                    uci: 'f1d3',
                    caption:
                      'Ad3 apunta directamente al enroque negro: las piezas blancas disfrutan de diagonales limpias.',
                    arrows: [{ from: 'd3', to: 'h7', brush: 'green' }],
                    highlightSquares: [{ square: 'd3', brush: 'green' }],
                  },
                ],
              },
              {
                fen: 'r2q1rk1/pp2bppp/2p1pn2/3p4/3P4/2PBPN2/PP1B1PPP/R2Q1RK1 w - - 0 1',
                orientation: 'w',
                headline: 'Prepara la ruptura antes de empujar',
                explanation:
                  'Muchos jugadores empujan un peón de ruptura sin colocar primero sus torres detrás. ¡Error! Si planeas abrir la columna c con c3-c4, lleva primero tu torre a c1 para que, en cuanto se abra la columna, tu torre ya sea la dueña absoluta de la autopista.',
                tip: 'Orden de oro: 1) Coloca tus piezas detrás de la columna que se abrirá. 2) Ejecuta la ruptura de peón.',
                arrows: [
                  { from: 'a1', to: 'c1', brush: 'green' },
                  { from: 'c3', to: 'c4', brush: 'blue' },
                ],
                highlightSquares: [
                  { square: 'c1', brush: 'green' },
                  { square: 'c4', brush: 'blue' },
                ],
                demoMoves: [
                  {
                    uci: 'a1c1',
                    caption:
                      'Tc1 coloca la torre justo detrás de la columna c antes de abrirla.',
                    arrows: [{ from: 'c1', to: 'c6', brush: 'blue' }],
                    highlightSquares: [{ square: 'c1', brush: 'green' }],
                  },
                  {
                    uci: 'a7a6',
                    caption:
                      'Las negras hacen una jugada profiláctica esperando tus intenciones.',
                    arrows: [{ from: 'a7', to: 'a6', brush: 'yellow' }],
                    highlightSquares: [{ square: 'a6', brush: 'yellow' }],
                  },
                  {
                    uci: 'c3c4',
                    caption:
                      '¡Ahora sí, c4! La ruptura central choca contra d5 con tu torre ya lista en c1 para aprovechar la apertura de la columna.',
                    arrows: [
                      { from: 'c4', to: 'd5', brush: 'red' },
                      { from: 'c1', to: 'c6', brush: 'green' },
                    ],
                    highlightSquares: [{ square: 'c4', brush: 'green' }],
                  },
                ],
              },
              {
                fen: '6k1/ppp5/8/PPP5/8/8/8/6K1 w - - 0 1',
                orientation: 'w',
                headline: 'Ruptura táctica en finales: sacrificar para coronar',
                explanation:
                  'Las rupturas también deciden finales de peones puros. Aquí hay 3 peones blancos frente a 3 peones negros totalmente bloqueados. Parece empate... ¡pero sacrificando el peón central con b6! las blancas rompen la barrera y coronan de forma imparable.',
                tip: 'Con 3 peones en quinta frente a 3 peones en séptima, recuerda siempre la fórmula mágica: ¡empuja primero el peón del medio (b6)!',
                arrows: [
                  { from: 'b5', to: 'b6', brush: 'green' },
                  { from: 'a5', to: 'a6', brush: 'blue' },
                  { from: 'c5', to: 'c6', brush: 'blue' },
                ],
                highlightSquares: [
                  { square: 'b6', brush: 'green' },
                  { square: 'a7', brush: 'red' },
                  { square: 'c7', brush: 'red' },
                ],
                demoMoves: [
                  {
                    uci: 'b5b6',
                    caption:
                      '¡b6! El sacrificio de ruptura: si las negras capturan con a7, avanza el peón c; si capturan con c7, avanza el peón a.',
                    arrows: [
                      { from: 'a7', to: 'b6', brush: 'yellow' },
                      { from: 'c7', to: 'b6', brush: 'yellow' },
                    ],
                    highlightSquares: [{ square: 'b6', brush: 'green' }],
                  },
                  {
                    uci: 'c7b6',
                    caption:
                      'Las negras capturan con el peón de c7...',
                    arrows: [{ from: 'c7', to: 'b6', brush: 'yellow' }],
                    highlightSquares: [{ square: 'b6', brush: 'yellow' }],
                  },
                  {
                    uci: 'a5a6',
                    caption:
                      '¡a6! Segundo sacrificio en el extremo opuesto: tras ...bxa6, el peón de c5 correrá libre hasta c8.',
                    arrows: [{ from: 'a6', to: 'b7', brush: 'green' }],
                    highlightSquares: [
                      { square: 'a6', brush: 'green' },
                      { square: 'c5', brush: 'blue' },
                    ],
                  },
                  {
                    uci: 'b7a6',
                    caption:
                      'Las negras están obligadas a capturar en a6 para evitar axb7.',
                    arrows: [{ from: 'b7', to: 'a6', brush: 'yellow' }],
                    highlightSquares: [{ square: 'a6', brush: 'yellow' }],
                  },
                  {
                    uci: 'c5c6',
                    caption:
                      '¡c6! El peón blanco pasa sin obstáculos hacia c8 y gana la partida.',
                    arrows: [{ from: 'c6', to: 'c8', brush: 'green' }],
                    highlightSquares: [{ square: 'c6', brush: 'green' }],
                  },
                ],
              },
            ],
          },
          {
            id: 'pawn-2-4-practice',
            sectionId: 'pawn-sec-4-breaks-tension',
            kind: 'practice',
            title: 'Práctica 1: Encuentra la ruptura ganadora',
            subtitle: 'Abre columnas para tus torres y ejecuta sacrificios de ruptura',
            exercises: [
              {
                id: 'pawn-ex-2-4-a',
                fen: 'r1bq1rk1/pp1nbppp/2p1p3/3pP3/3P1P2/2NB4/PP4PP/R1BQ1RK1 w - - 0 1',
                orientation: 'w',
                prompt:
                  'Tu torre de f1 está lista detrás del peón f y tu cadena d4-e5 apunta al rey negro. ¡Lanza la ruptura temática que abre la columna f!',
                steps: [
                  {
                    acceptedUcis: ['f4f5'],
                    praise:
                      '¡Ruptura explosiva! f5 choca contra e6 respaldado por Ad3 y Tf1, abriendo la columna f directamente hacia el enroque negro.',
                    commonMistakes: {
                      c1e3: 'Desarrollar está bien, pero dejas pasar la ruptura f5 justo cuando tus piezas ya apuntan al flanco de rey.',
                      g2g4: 'Empujar g4 deja débil a tu propio rey sin atacar de inmediato el peón clave de e6.',
                    },
                    whyNotHint:
                      'Empuja tu peón f para golpear e6 y abrir la columna de tu torre hacia el rey negro.',
                    hintArrow: { from: 'f4', to: 'f5', brush: 'green' },
                    highlightSquares: [
                      { square: 'f5', brush: 'green' },
                      { square: 'e6', brush: 'red' },
                    ],
                  },
                ],
              },
              {
                id: 'pawn-ex-2-4-b',
                fen: 'r2q1rk1/pp2bppp/2p2n2/3p4/3P4/2PBPN2/PP3PPP/R2Q1RK1 w - - 0 1',
                orientation: 'w',
                prompt:
                  'Tu plan es golpear el centro negro con la ruptura c4. Pero primero coloca tu torre detrás de esa columna o apoya con ... ¡prepáralo bien!',
                steps: [
                  {
                    acceptedUcis: ['c3c4'],
                    opponentReplyUci: 'd5c4',
                    praise:
                      '¡Muy bien! c4 rompe la estructura simétrica y lucha por espacio central.',
                    commonMistakes: {
                      b2b3: 'Jugar b3 antes de c4 no hace falta y retrasa tu ruptura central.',
                      f3e5: 'Ce5 es jugable, pero aquí el golpe de ruptura en el centro es c4.',
                    },
                    whyNotHint:
                      'Empuja tu peón c para desafiar el peón central negro de d5.',
                    hintArrow: { from: 'c3', to: 'c4', brush: 'green' },
                    highlightSquares: [
                      { square: 'c4', brush: 'green' },
                      { square: 'd5', brush: 'red' },
                    ],
                  },
                  {
                    acceptedUcis: ['d3c4'],
                    praise:
                      '¡Perfecto! Axc4 recupera el peón desarrollando el alfil a una diagonal activa y dejando a las blancas con un centro más libre.',
                    commonMistakes: {
                      d1c2: 'No dejes vivo el peón de c4 cuando puedes retomarlo de inmediato con el alfil.',
                      d1a4: 'Recupera primero el peón con el alfil en c4.',
                    },
                    whyNotHint:
                      'Recaptura el peón en c4 con tu alfil para mantener una diagonal activa.',
                    hintArrow: { from: 'd3', to: 'c4', brush: 'green' },
                    highlightSquares: [{ square: 'c4', brush: 'green' }],
                  },
                ],
              },
              {
                id: 'pawn-ex-2-4-c',
                fen: '1k6/5ppp/8/5PPP/8/8/8/1K6 w - - 0 1',
                orientation: 'w',
                prompt:
                  'Final de peones 3 contra 3 en el flanco de rey, con los reyes lejos. ¡Aplica la ruptura ganadora para fabricar un peón pasado imparable!',
                steps: [
                  {
                    acceptedUcis: ['g5g6'],
                    opponentReplyUci: 'f7g6',
                    praise:
                      '¡Magistral! g6 es el sacrificio del peón central que obliga a las negras a abrir un hueco decisivo.',
                    commonMistakes: {
                      f5f6: 'Si juegas f6 primero, tras ...g6 las negras cierran todo y frenan tu avance.',
                      h5h6: 'Si juegas h6 primero, tras ...g6 el flanco de rey queda bloqueado.',
                    },
                    whyNotHint:
                      'En la ruptura 3 contra 3, sacrifica siempre primero el peón del MEDIO.',
                    hintArrow: { from: 'g5', to: 'g6', brush: 'green' },
                    highlightSquares: [{ square: 'g6', brush: 'green' }],
                  },
                  {
                    acceptedUcis: ['h5h6'],
                    opponentReplyUci: 'g7h6',
                    praise:
                      '¡Brillante! Como capturaron con f7, sacrificas el peón del lado opuesto (h6) para despejar el camino al peón de f5.',
                    commonMistakes: {
                      f5g6: 'Si recapturas fxg6, tras ...h6 las negras bloquean todos tus peones y salvan tablas.',
                      f5f6: 'Con f6 las negras toman ...gxf6 y no pasa ningún peón.',
                    },
                    whyNotHint:
                      'Como tomaron con el peón f, lanza ahora el peón del extremo opuesto (h) para abrir paso al peón de f5.',
                    hintArrow: { from: 'h5', to: 'h6', brush: 'green' },
                    highlightSquares: [
                      { square: 'h6', brush: 'green' },
                      { square: 'f5', brush: 'blue' },
                    ],
                  },
                  {
                    acceptedUcis: ['f5f6'],
                    praise:
                      '¡Imparable! f6 corona en dos jugadas y el rey negro en b8 está demasiado lejos para alcanzarlo.',
                    commonMistakes: {
                      b1c2: 'No pierdas un tiempo con el rey: empuja ya tu peón pasado de f5.',
                      f5g6: 'fxg6 todavía choca contra h6/h7? Aquí f6 pasa directo y más rápido hacia f8.',
                    },
                    whyNotHint:
                      'Avanza el peón que acaba de quedar libre hacia la casilla de coronación.',
                    hintArrow: { from: 'f5', to: 'f6', brush: 'green' },
                    highlightSquares: [
                      { square: 'f6', brush: 'green' },
                      { square: 'f8', brush: 'yellow' },
                    ],
                  },
                ],
              },
            ],
          },
          {
            id: 'pawn-2-4-theory-2',
            sectionId: 'pawn-sec-4-breaks-tension',
            kind: 'theory',
            title: 'Teoría 2: El arte de mantener la tensión',
            subtitle: 'Por qué capturar por nervios suele ayudar al rival y cuándo sí conviene cambiar',
            theorySteps: [
              {
                fen: 'rnbqkb1r/ppp2ppp/4pn2/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR w KQkq - 0 1',
                orientation: 'w',
                headline: '«Tomar suele ser un error»: mantén la tensión',
                explanation:
                  'Cuando dos peones se amenazan en diagonal (c4 contra d5), decimos que hay «tensión». El impulso típico del aficionado es capturar cxd5 al instante «para no complicarse». ¡Error! Si tomas sin motivo, tras ...exd5 liberas el alfil negro encerrado de c8. Mucho mejor es mantener la tensión y sacar otra pieza (Cf3 o Ag5).',
                tip: 'Antes de cambiar peones en tensión, pregúntate: «¿al capturar le estoy resolviendo un problema a alguna pieza rival?».',
                arrows: [
                  { from: 'g1', to: 'f3', brush: 'green' },
                  { from: 'c1', to: 'g5', brush: 'blue' },
                  { from: 'c4', to: 'd5', brush: 'red' },
                ],
                highlightSquares: [
                  { square: 'c4', brush: 'yellow' },
                  { square: 'd5', brush: 'yellow' },
                  { square: 'c8', brush: 'red' },
                ],
                demoMoves: [
                  {
                    uci: 'g1f3',
                    caption:
                      'Cf3 desarrolla una pieza y mantiene intacta la tensión entre c4 y d5: el alfil negro de c8 sigue encerrado.',
                    arrows: [{ from: 'f3', to: 'e5', brush: 'blue' }],
                    highlightSquares: [
                      { square: 'f3', brush: 'green' },
                      { square: 'c8', brush: 'red' },
                    ],
                  },
                  {
                    uci: 'f8e7',
                    caption:
                      'Las negras se preparan para enrocar sin atreverse todavía a ceder el centro.',
                    arrows: [{ from: 'e8', to: 'g8', brush: 'yellow' }],
                    highlightSquares: [{ square: 'e7', brush: 'yellow' }],
                  },
                  {
                    uci: 'c1g5',
                    caption:
                      'Ag5 sigue desarrollando con presión sobre d5 (clavando al caballo defensor f6) sin haber liberado la tensión.',
                    arrows: [{ from: 'g5', to: 'f6', brush: 'green' }],
                    highlightSquares: [{ square: 'g5', brush: 'green' }],
                  },
                ],
              },
              {
                fen: 'r2q1rk1/pp2bppp/2n1pn2/3p4/2PP4/2N2N2/PP2BPPP/R1BQ1RK1 w - - 0 1',
                orientation: 'w',
                headline: '¿Cuándo SÍ conviene liberar la tensión?',
                explanation:
                  'No se trata de no cambiar nunca, sino de cambiar CON UN OBJETIVO. Aquí, si las negras acaban de sacar el caballo a c6 bloqueando su peón c, capturar cxd5 seguido de abrir líneas o fijar un peón aislado puede ser muy útil. Cambia cuando: 1) dañas la estructura rival, 2) ganas un tiempo táctico o 3) evitas que el rival cierre el centro con ventaja.',
                tip: 'Libera la tensión solo cuando el cambio te dé una ganancia concreta (estructura, desarrollo o ataque).',
                arrows: [
                  { from: 'c4', to: 'd5', brush: 'green' },
                  { from: 'e6', to: 'd5', brush: 'yellow' },
                ],
                highlightSquares: [
                  { square: 'd5', brush: 'red' },
                  { square: 'c4', brush: 'green' },
                ],
                demoMoves: [
                  {
                    uci: 'c4d5',
                    caption:
                      'cxd5 obliga a decidir: si ...exd5, las negras quedan con un peón aislado en d5.',
                    arrows: [{ from: 'e6', to: 'd5', brush: 'yellow' }],
                    highlightSquares: [{ square: 'd5', brush: 'green' }],
                  },
                  {
                    uci: 'e6d5',
                    caption:
                      'Tras ...exd5, el peón negro de d5 queda aislado (sin compañeros en c ni en e).',
                    arrows: [{ from: 'e6', to: 'd5', brush: 'red' }],
                    highlightSquares: [{ square: 'd5', brush: 'red' }],
                  },
                  {
                    uci: 'c1f4',
                    caption:
                      'Af4 se desarrolla controlando casillas clave y mirando hacia c7 y d6 mientras d5 es un objetivo fijo.',
                    arrows: [{ from: 'f4', to: 'c7', brush: 'blue' }],
                    highlightSquares: [{ square: 'f4', brush: 'green' }],
                  },
                ],
              },
              {
                fen: 'rnbqkb1r/ppp2ppp/4pn2/8/2pP4/2N2N2/PP2PPPP/R1BQKB1R w KQkq - 0 1',
                orientation: 'w',
                headline: 'Castigar al rival que suelta la tensión demasiado pronto',
                explanation:
                  'En este ejemplo, las negras se pusieron nerviosas y capturaron ...dxc4 demasiado pronto. ¿Cuál es el premio para las blancas? Al ceder el centro, las negras te permiten jugar e4 (ocupando todo el centro) o Axc4 desarrollando tu alfil en un solo turno.',
                tip: 'Cuando tu rival rompa la tensión sin motivo, aprovecha el regalo para ocupar el centro (e4) o desarrollar gratis al recapturar.',
                lastMove: ['d5', 'c4'],
                arrows: [
                  { from: 'e2', to: 'e4', brush: 'green' },
                  { from: 'f1', to: 'c4', brush: 'blue' },
                ],
                highlightSquares: [
                  { square: 'e4', brush: 'green' },
                  { square: 'd4', brush: 'green' },
                  { square: 'c4', brush: 'yellow' },
                ],
                demoMoves: [
                  {
                    uci: 'e2e4',
                    caption:
                      '¡e4! Aprovechas que el peón negro de d5 desapareció para adueñarte de todo el centro y abrir paso al alfil de f1.',
                    arrows: [
                      { from: 'e4', to: 'd5', brush: 'blue' },
                      { from: 'f1', to: 'c4', brush: 'green' },
                    ],
                    highlightSquares: [
                      { square: 'e4', brush: 'green' },
                      { square: 'd4', brush: 'green' },
                    ],
                  },
                  {
                    uci: 'f8b4',
                    caption:
                      'Las negras intentan contraatacar clavando el caballo de c3.',
                    arrows: [{ from: 'b4', to: 'c3', brush: 'yellow' }],
                    highlightSquares: [{ square: 'b4', brush: 'yellow' }],
                  },
                  {
                    uci: 'f1c4',
                    caption:
                      'Axc4 recupera el peón desarrollando otra pieza y preparando el enroque con un centro dominante.',
                    arrows: [{ from: 'c4', to: 'f7', brush: 'green' }],
                    highlightSquares: [{ square: 'c4', brush: 'green' }],
                  },
                ],
              },
            ],
          },
          {
            id: 'pawn-2-4-challenge',
            sectionId: 'pawn-sec-4-breaks-tension',
            kind: 'challenge',
            title: 'Desafío: Tensión y rupturas con precisión',
            subtitle: 'Aguanta la tensión sin ceder, castiga cambios prematuros y rompe contra el rey en el centro',
            exercises: [
              {
                id: 'pawn-ex-2-4-d',
                fen: 'rnbq1rk1/ppp1bppp/4pn2/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R w KQ - 0 1',
                orientation: 'w',
                prompt:
                  'Hay tensión entre c4 y d5. No la rompas por nervios: desarrolla con presión y castiga a las negras cuando cedan primero.',
                steps: [
                  {
                    acceptedUcis: ['c1g5'],
                    opponentReplyUci: 'd5c4',
                    praise:
                      '¡Magnífico! Mantienes la tensión con Ag5, desarrollando una pieza y clavando al defensor de d5. Las negras pierden la paciencia y toman en c4.',
                    commonMistakes: {
                      c4d5: 'Capturar en d5 ahora permite ...exd5 y le abre la diagonal gratis al alfil negro encerrado en c8.',
                      c4c5: 'Cerrar con c5 quita toda la presión sobre el centro negro y les permite preparar ...b6 con comodidad.',
                    },
                    whyNotHint:
                      'Evita tocar c4 todavía: desarrolla tu alfil de casillas oscuras clavando al caballo de f6.',
                    hintArrow: { from: 'c1', to: 'g5', brush: 'green' },
                    highlightSquares: [
                      { square: 'g5', brush: 'green' },
                      { square: 'f6', brush: 'red' },
                    ],
                  },
                  {
                    acceptedUcis: ['e2e4', 'e2e3'],
                    praise:
                      '¡Excelente castigo! Abres la diagonal a tu alfil de f1 para recapturar en c4 en un solo tiempo y dominar el centro.',
                    commonMistakes: {
                      d1a4: 'Da4+ recupera c4, pero expone la dama; abrir paso al alfil con e3 o e4 es mucho más armónico.',
                      g5f6: 'No cambies el alfil sin motivo: abre primero tu alfil de f1 para recuperar c4 con desarrollo.',
                    },
                    whyNotHint:
                      'Empuja tu peón e para liberar el alfil de f1 y recuperar c4 con desarrollo.',
                    hintArrow: { from: 'e2', to: 'e4', brush: 'green' },
                    highlightSquares: [
                      { square: 'e4', brush: 'green' },
                      { square: 'c4', brush: 'yellow' },
                    ],
                  },
                ],
              },
              {
                id: 'pawn-ex-2-4-e',
                fen: 'r1bqk2r/pp2bppp/2np1n2/4p3/3PP3/2N2N2/PP2BPPP/R1BQR1K1 w kq - 0 1',
                orientation: 'w',
                prompt:
                  'El rey negro sigue sin enrocar en e8 y tu torre ya está en la columna e. ¡Abre el centro con una ruptura oportuna!',
                steps: [
                  {
                    acceptedUcis: ['d4e5'],
                    opponentReplyUci: 'd6e5',
                    praise:
                      '¡Buen golpe! dxe5 abre la columna d y obliga a las negras a elegir cómo recapturar con el rey todavía en el centro.',
                    commonMistakes: {
                      d4d5: 'Cerrar el centro con d5 regala tiempo al rey negro para enrocar sin peligro.',
                      h2h3: 'Una jugada lenta permite a las negras jugar ...O-O y ponerse a salvo.',
                    },
                    whyNotHint:
                      'Con tu ventaja de desarrollo y el rey rival en e8, abre líneas centrales capturando en e5.',
                    hintArrow: { from: 'd4', to: 'e5', brush: 'green' },
                    highlightSquares: [
                      { square: 'e5', brush: 'green' },
                      { square: 'e8', brush: 'red' },
                    ],
                  },
                  {
                    acceptedUcis: ['d1d8'],
                    praise:
                      '¡Exacto! Dxd8+ obliga a las negras a perder el derecho a enrocar (si retoman de rey) o a descoordinar sus piezas, aprovechando la columna d recién abierta.',
                    commonMistakes: {
                      f3e5: 'Cxe5 pierde una pieza porque el caballo de c6 defiende e5.',
                      c1e3: 'Antes de desarrollar, aprovecha la columna d abierta cambiando damas para descolocar al rey o las piezas negras.',
                    },
                    whyNotHint:
                      'Aprovecha la columna d recién abierta para entrar hasta d8 con jaque.',
                    hintArrow: { from: 'd1', to: 'd8', brush: 'green' },
                    highlightSquares: [
                      { square: 'd8', brush: 'green' },
                      { square: 'e8', brush: 'red' },
                    ],
                  },
                ],
              },
              {
                id: 'pawn-ex-2-4-f',
                fen: 'r2q1rk1/pp2bppp/2p2n2/3p4/1P1P4/2N1PN2/P4PPP/R1BQ1RK1 w - - 0 1',
                orientation: 'w',
                prompt:
                  'Tienes la estructura del ataque de minorías: dos peones (a2-b4) frente a tres (a7-b7-c6). ¡Lanza b5 para provocar una debilidad en c6!',
                steps: [
                  {
                    acceptedUcis: ['b4b5'],
                    opponentReplyUci: 'c6b5',
                    praise:
                      '¡Ruptura perfecta! b5 choca contra la base c6 y deja a las negras sin forma limpia de mantener unida su estructura.',
                    commonMistakes: {
                      a2a3: 'No necesitas preparar nada: b5 ya estaba bien apoyada y golpea c6 al instante.',
                      c1d2: 'Desarrollar está bien, pero b5 lanza de inmediato el ataque de minorías.',
                    },
                    whyNotHint:
                      'Avanza tu peón b para chocar directamente contra el peón negro de c6.',
                    hintArrow: { from: 'b4', to: 'b5', brush: 'green' },
                    highlightSquares: [
                      { square: 'b5', brush: 'green' },
                      { square: 'c6', brush: 'red' },
                    ],
                  },
                  {
                    acceptedUcis: ['c3b5'],
                    praise:
                      '¡Objetivo cumplido! Cxb5 recupera el peón y mira lo que dejaste en campo negro: ¡un peón aislado en d5 que será objetivo el resto de la partida!',
                    commonMistakes: {
                      d1b3: 'Recupera primero el peón en b5 con tu caballo.',
                      a2a4: 'No regales un peón: retoma en b5 con el caballo.',
                    },
                    whyNotHint:
                      'Recaptura en b5 con tu caballo para mantener igualdad material y explotar el nuevo peón aislado en d5.',
                    hintArrow: { from: 'c3', to: 'b5', brush: 'green' },
                    highlightSquares: [
                      { square: 'b5', brush: 'green' },
                      { square: 'd5', brush: 'red' },
                    ],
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
  // CAPÍTULO 3 — CENTROS TÍPICOS DE LAS APERTURAS
  // =========================================================================
  {
    number: 3,
    title: 'Centros típicos de las aperturas',
    levelLabel: 'Intermedio',
    accentColor: '#2563EB',
    bannerGradient: 'from-[#1D4ED8] to-[#3B82F6]',
    sections: [
      // ---------------------------------------------------------------------
      // SECCIÓN 5 — El Peón de Dama Aislado (IQP)
      // ---------------------------------------------------------------------
      {
        id: 'pawn-sec-5-iqp',
        number: 5,
        chapterNumber: 3,
        title: 'El Peón de Dama Aislado (IQP)',
        summary:
          'Domina la estructura más famosa del ajedrez de club: cómo atacar con el peón aislado en d4 y cómo bloquearlo y vencerlo desde el otro bando.',
        lessons: [
          {
            id: 'pawn-3-5-theory',
            sectionId: 'pawn-sec-5-iqp',
            kind: 'theory',
            title: 'Teoría 1: Qué es el IQP y cómo atacar con él',
            subtitle: 'Espacio, puestos avanzados en e5 y la ruptura liberadora d4-d5',
            theorySteps: [
              {
                fen: 'r1bq1rk1/pp2bppp/2n1pn2/8/3P4/2NB1N2/PP3PPP/R1BQR1K1 w - - 0 1',
                orientation: 'w',
                headline: 'Anatomía del Peón de Dama Aislado (IQP)',
                explanation:
                  'El «IQP» (siglas en inglés de Isolated Queen’s Pawn) es un peón central solitario en d4 sin compañeros en las columnas c ni e. Es un arma de doble filo: por un lado, d4 es vulnerable en el final y d5 es un hueco para el rival; por otro, d4 te da espacio, apoya un puesto avanzado soñado en e5 y abre las columnas c y e para tus torres.',
                tip: 'Con el IQP no defiendas pasivamente: ¡juega rápido, mantén piezas en el tablero y usa e5 y las columnas abiertas para atacar!',
                arrows: [
                  { from: 'd4', to: 'e5', brush: 'green' },
                  { from: 'd4', to: 'c5', brush: 'green' },
                  { from: 'e1', to: 'e8', brush: 'blue' },
                ],
                highlightSquares: [
                  { square: 'd4', brush: 'yellow' },
                  { square: 'e5', brush: 'green' },
                  { square: 'd5', brush: 'red' },
                ],
                demoMoves: [
                  {
                    uci: 'f3e5',
                    caption:
                      '¡Ce5! El caballo salta al puesto avanzado sostenido por el IQP de d4.',
                    arrows: [{ from: 'e5', to: 'c6', brush: 'green' }],
                    highlightSquares: [
                      { square: 'e5', brush: 'green' },
                      { square: 'd4', brush: 'blue' },
                    ],
                  },
                  {
                    uci: 'c6b4',
                    caption:
                      'Las negras intentan cambiar el peligroso alfil blanco de d3.',
                    arrows: [{ from: 'b4', to: 'd3', brush: 'yellow' }],
                    highlightSquares: [{ square: 'b4', brush: 'yellow' }],
                  },
                  {
                    uci: 'd3b1',
                    caption:
                      '¡Ab1! Regla de oro del IQP: conserva tu alfil de casillas claras en la diagonal b1-h7 para preparar Dd3 y atacar el enroque.',
                    arrows: [
                      { from: 'b1', to: 'h7', brush: 'green' },
                      { from: 'd1', to: 'd3', brush: 'blue' },
                    ],
                    highlightSquares: [{ square: 'b1', brush: 'green' }],
                  },
                ],
              },
              {
                fen: 'r2q1rk1/pp2bppp/2n1pn2/8/3P4/2N2N2/PP3PPP/RBBQR1K1 w - - 0 1',
                orientation: 'w',
                headline: 'El ataque clásico del IQP: batería Dama + Alfil contra h7',
                explanation:
                  'Como el propietario del IQP sufriría en un final sin piezas, su gran plan en el medio juego es atacar al rey rival. La formación estrella consiste en alinear el alfil en b1 (o c2) y la dama en d3 apuntando directamente a h7, combinándolo con Ce5 y Ag5.',
                tip: 'Con un IQP en d4, evita cambios de piezas menores: cada pieza que permanece en el tablero multiplica tu ataque.',
                arrows: [
                  { from: 'd1', to: 'd3', brush: 'green' },
                  { from: 'd3', to: 'h7', brush: 'red' },
                  { from: 'b1', to: 'h7', brush: 'red' },
                ],
                highlightSquares: [
                  { square: 'd3', brush: 'green' },
                  { square: 'h7', brush: 'red' },
                ],
                demoMoves: [
                  {
                    uci: 'd1d3',
                    caption:
                      'Dd3 forma la temible batería sobre h7 junto con el alfil de b1.',
                    arrows: [{ from: 'd3', to: 'h7', brush: 'red' }],
                    highlightSquares: [
                      { square: 'd3', brush: 'green' },
                      { square: 'h7', brush: 'red' },
                    ],
                  },
                  {
                    uci: 'g7g6',
                    caption:
                      'Las negras bloquean la diagonal de h7, pero debilitan las casillas oscuras alrededor de su rey.',
                    arrows: [{ from: 'g7', to: 'g6', brush: 'yellow' }],
                    highlightSquares: [
                      { square: 'h6', brush: 'red' },
                      { square: 'f6', brush: 'red' },
                    ],
                  },
                  {
                    uci: 'c1h6',
                    caption:
                      '¡Ah6! El alfil entra inmediatamente por los huecos creados, atacando la torre de f8.',
                    arrows: [{ from: 'h6', to: 'f8', brush: 'red' }],
                    highlightSquares: [{ square: 'h6', brush: 'green' }],
                  },
                ],
              },
              {
                fen: 'r2q1rk1/pp2bppp/1bn1pn2/8/3P4/2NB1N2/PP3PPP/R1BQR1K1 w - - 0 1',
                orientation: 'w',
                headline: 'La ruptura liberadora d4-d5!',
                explanation:
                  'El gran sueño táctico del jugador con IQP es avanzar d4-d5 en el momento oportuno. Al hacerlo, el peón «débil» desaparece del tablero y a cambio se abren todas las columnas y diagonales para tus torres, alfiles y dama.',
                tip: 'Calcula siempre si d4-d5 es posible: si consigues liquidar el IQP abriendo el tablero, tu debilidad desaparece y tu iniciativa explota.',
                arrows: [
                  { from: 'd4', to: 'd5', brush: 'green' },
                  { from: 'e1', to: 'e6', brush: 'blue' },
                ],
                highlightSquares: [
                  { square: 'd5', brush: 'green' },
                  { square: 'd4', brush: 'yellow' },
                ],
                demoMoves: [
                  {
                    uci: 'd4d5',
                    caption:
                      '¡d5! La ruptura liberadora: obliga a las negras a abrir la columna e y la gran diagonal.',
                    arrows: [{ from: 'd5', to: 'e6', brush: 'red' }],
                    highlightSquares: [{ square: 'd5', brush: 'green' }],
                  },
                  {
                    uci: 'e6d5',
                    caption:
                      'Tras ...exd5, la debilidad blanca desapareció y ahora son las negras quienes tienen un peón aislado en d5.',
                    arrows: [{ from: 'e6', to: 'd5', brush: 'yellow' }],
                    highlightSquares: [{ square: 'd5', brush: 'red' }],
                  },
                  {
                    uci: 'c1g5',
                    caption:
                      'Ag5 clava al defensor de d5 y activa todas las piezas blancas sobre el nuevo peón aislado negro.',
                    arrows: [{ from: 'g5', to: 'f6', brush: 'green' }],
                    highlightSquares: [
                      { square: 'g5', brush: 'green' },
                      { square: 'd5', brush: 'red' },
                    ],
                  },
                ],
              },
            ],
          },
          {
            id: 'pawn-3-5-practice',
            sectionId: 'pawn-sec-5-iqp',
            kind: 'practice',
            title: 'Práctica 1: Ataca con el Peón de Dama Aislado',
            subtitle: 'Aprovecha el puesto de e5, la batería sobre h7 y el golpe liberador d4-d5',
            exercises: [
              {
                id: 'pawn-ex-3-5-a',
                fen: 'r1bq1rk1/pp2bppp/2n1pn2/8/3P4/2NB1N2/PP3PPP/R1BQ1RK1 w - - 0 1',
                orientation: 'w',
                prompt:
                  'Tienes el Peón de Dama Aislado en d4. Coloca tu torre en la columna abierta e o salta al puesto avanzado central: aquí, ¡planta primero el caballo en el puesto avanzado que defiende tu peón d4!',
                steps: [
                  {
                    acceptedUcis: ['f3e5'],
                    praise:
                      '¡Perfecto! Ce5 ocupa el puesto avanzado clave sostenido por d4, presiona c6 y activa tu juego en el flanco de rey.',
                    commonMistakes: {
                      c3e4: 'Ce4 busca cambiar piezas menores, lo cual favorece a las negras contra el IQP.',
                      d4d5: 'Aquí d5 pierde un peón directamente porque las negras controlan d5 tres veces (...exd5, ...Cxd5, ...Cxd5).',
                    },
                    whyNotHint:
                      'Usa el apoyo de tu peón de d4 para plantar un caballo en la quinta fila.',
                    hintArrow: { from: 'f3', to: 'e5', brush: 'green' },
                    highlightSquares: [
                      { square: 'e5', brush: 'green' },
                      { square: 'd4', brush: 'blue' },
                    ],
                  },
                ],
              },
              {
                id: 'pawn-ex-3-5-b',
                fen: 'r2q1rk1/pb2bppp/1pn1pn2/8/3P4/2N2N2/PPB2PPP/R1BQR1K1 w - - 0 1',
                orientation: 'w',
                prompt:
                  'Con el IQP en d4, monta la clásica batería de ataque contra h7 y castiga el debilitamiento negro.',
                steps: [
                  {
                    acceptedUcis: ['d1d3'],
                    opponentReplyUci: 'g7g6',
                    praise:
                      '¡Exacto! Dd3 se coordina con Ac2 amenazando Cg5-Dxh7 o Ag5-Axf6, forzando a las negras a debilitar su enroque con ...g6.',
                    commonMistakes: {
                      c1e3: 'Ae3 es pasiva y renuncia a la iniciativa típica del IQP.',
                      d4d5: 'Antes de romper en d5, coordina tu batería de ataque Dd3+Ac2.',
                    },
                    whyNotHint:
                      'Alinea tu dama con el alfil de c2 apuntando directamente hacia el punto h7.',
                    hintArrow: { from: 'd1', to: 'd3', brush: 'green' },
                    highlightSquares: [
                      { square: 'd3', brush: 'green' },
                      { square: 'h7', brush: 'red' },
                    ],
                  },
                  {
                    acceptedUcis: ['c1h6'],
                    praise:
                      '¡Invasión inmediata! Ah6 ocupa el hueco oscuro recién creado por ...g6, ataca la torre de f8 y mantiene a las negras a la defensiva.',
                    commonMistakes: {
                      c1g5: 'Ag5 no aprovecha el debilitamiento inmediato de h6 ni gana un tiempo sobre la torre de f8.',
                      d3e3: 'Retroceder la dama entrega toda la iniciativa que acabas de ganar.',
                    },
                    whyNotHint:
                      'Mete tu alfil de casillas oscuras en el hueco que acaba de dejar ...g6 atacando la torre negra.',
                    hintArrow: { from: 'c1', to: 'h6', brush: 'green' },
                    highlightSquares: [
                      { square: 'h6', brush: 'green' },
                      { square: 'f8', brush: 'red' },
                    ],
                  },
                ],
              },
              {
                id: 'pawn-ex-3-5-c',
                fen: 'r2q1rk1/pb1nbppp/1p2pn2/8/3P4/2NB1N2/PP3PPP/R1BQR1K1 w - - 0 1',
                orientation: 'w',
                prompt:
                  'Las negras dejaron su caballo en d7 en vez de c6, sin controlar d5. ¡Aprovecha el momento exacto para ejecutar la ruptura liberadora d4-d5 y castigar la captura!',
                steps: [
                  {
                    acceptedUcis: ['d4d5'],
                    opponentReplyUci: 'f6d5',
                    praise:
                      '¡Ruptura oportuna! d5 liquida tu peón aislado y abre todas las líneas para tus piezas activas.',
                    commonMistakes: {
                      c1e3: 'Si juegas lento, las negras podrán bloquear d5 definitivamente con ...Cd5.',
                      a2a3: 'No pierdas un tiempo en la banda cuando la ruptura central d5 está lista.',
                    },
                    whyNotHint:
                      'Aprovecha que las negras controlan mal d5 para avanzar tu IQP ahora mismo.',
                    hintArrow: { from: 'd4', to: 'd5', brush: 'green' },
                    highlightSquares: [{ square: 'd5', brush: 'green' }],
                  },
                  {
                    acceptedUcis: ['c3d5'],
                    praise:
                      '¡Limpio y activo! Tras Cxd5 (y ...exd5), el peón aislado pasa a ser problema de las negras mientras tus alfiles y torres dominan el tablero.',
                    commonMistakes: {
                      d3c2: 'No regales el peón de d5 sin cambiar en d5 primero.',
                      c1d2: 'Si no capturas el caballo en d5, las negras se quedan con un peón limpio de más.',
                    },
                    whyNotHint:
                      'Recaptura el caballo negro en d5 para mantener la igualdad material y pasarles el peón aislado.',
                    hintArrow: { from: 'c3', to: 'd5', brush: 'green' },
                    highlightSquares: [{ square: 'd5', brush: 'green' }],
                  },
                ],
              },
            ],
          },
          {
            id: 'pawn-3-5-theory-2',
            sectionId: 'pawn-sec-5-iqp',
            kind: 'theory',
            title: 'Teoría 2: Cómo derrotar al IQP (bloqueo y cambios)',
            subtitle: 'La receta clásica contra el peón aislado: bloquea d5, cambia piezas y cobra en el final',
            theorySteps: [
              {
                fen: 'r1bq1rk1/p3bppp/1pn1pn2/8/3P4/2NB1N2/PP3PPP/R1BQR1K1 b - - 0 1',
                orientation: 'b',
                headline: 'Paso 1 contra el IQP: bloquea la casilla d5',
                explanation:
                  'Ahora nos ponemos del lado de las negras frente al IQP blanco de d4. Tu prioridad número uno es impedir d4-d5 para siempre. ¿Cómo? Plantando un caballo en el hueco eterno de d5 (o controlándolo con ...Cb4-d5 y ...Af6). En cuanto d4 queda congelado, deja de ser un arma y se convierte en una carga.',
                tip: 'Contra un IQP en d4, la casilla d5 es tuya para siempre: colócale un caballo delante para paralizar el plan blanco.',
                arrows: [
                  { from: 'c6', to: 'b4', brush: 'green' },
                  { from: 'b4', to: 'd5', brush: 'blue' },
                  { from: 'f6', to: 'd5', brush: 'yellow' },
                ],
                highlightSquares: [
                  { square: 'd5', brush: 'green' },
                  { square: 'd4', brush: 'red' },
                ],
                demoMoves: [
                  {
                    uci: 'c6b4',
                    caption:
                      '...Cb4 cumple dos metas a la vez: persigue al peligroso alfil blanco de d3 y prepara aterrizar en el hueco d5.',
                    arrows: [
                      { from: 'b4', to: 'd3', brush: 'red' },
                      { from: 'b4', to: 'd5', brush: 'green' },
                    ],
                    highlightSquares: [
                      { square: 'b4', brush: 'green' },
                      { square: 'd5', brush: 'blue' },
                    ],
                  },
                  {
                    uci: 'd3b1',
                    caption:
                      'Las blancas salvan su alfil en la diagonal b1-h7.',
                    arrows: [{ from: 'b1', to: 'h7', brush: 'yellow' }],
                    highlightSquares: [{ square: 'b1', brush: 'yellow' }],
                  },
                  {
                    uci: 'b4d5',
                    caption:
                      '¡...Cd5! Bloqueo perfecto: el peón blanco de d4 ya no puede avanzar y tus piezas quedan cómodas.',
                    arrows: [{ from: 'd5', to: 'c3', brush: 'blue' }],
                    highlightSquares: [
                      { square: 'd5', brush: 'green' },
                      { square: 'd4', brush: 'red' },
                    ],
                  },
                ],
              },
              {
                fen: 'r1bq1rk1/pp2bppp/4p3/3n4/3P4/2NB1N2/PP3PPP/R1BQR1K1 b - - 0 1',
                orientation: 'b',
                headline: 'Paso 2 contra el IQP: cambia piezas para enfriar el ataque',
                explanation:
                  'Cada par de piezas menores que cambias contra el IQP acerca la partida a un final donde el peón solitario de d4 se cae a pedazos. Aquí cambiar caballos en c3 (o cambiar el alfil activo blanco) elimina atacantes y deja el peón de d4 mucho más fácil de rodear.',
                tip: 'Regla anti-IQP: cuantas menos piezas queden en el tablero, más débil se vuelve el peón aislado rival.',
                arrows: [
                  { from: 'd5', to: 'c3', brush: 'green' },
                  { from: 'e7', to: 'f6', brush: 'blue' },
                ],
                highlightSquares: [
                  { square: 'd4', brush: 'red' },
                  { square: 'c3', brush: 'yellow' },
                ],
                demoMoves: [
                  {
                    uci: 'e7f6',
                    caption:
                      '...Af6 activa el alfil por la gran diagonal y apunta directamente al peón aislado de d4.',
                    arrows: [{ from: 'f6', to: 'd4', brush: 'red' }],
                    highlightSquares: [
                      { square: 'f6', brush: 'green' },
                      { square: 'd4', brush: 'red' },
                    ],
                  },
                  {
                    uci: 'c3e4',
                    caption:
                      'Las blancas intentan esquivar cambios y atacar el alfil de f6.',
                    arrows: [{ from: 'e4', to: 'f6', brush: 'yellow' }],
                    highlightSquares: [{ square: 'e4', brush: 'yellow' }],
                  },
                  {
                    uci: 'b7b6',
                    caption:
                      '...b6 prepara ...Ab7 para cambiar más piezas y seguir presionando la columna d.',
                    arrows: [{ from: 'c8', to: 'b7', brush: 'green' }],
                    highlightSquares: [{ square: 'b7', brush: 'blue' }],
                  },
                ],
              },
              {
                fen: '3r2k1/pp3ppp/4pb2/8/3P4/5N2/PP3PPP/3R2K1 b - - 0 1',
                orientation: 'b',
                headline: 'Paso 3 contra el IQP: cobrar el peón en el final',
                explanation:
                  'Cuando las damas desaparecen, la fuerza de ataque del IQP se esfuma y solo queda su debilidad. Las negras acumulan atacantes sobre d4 (torre en d8, alfil en f6 y el propio rey caminando hacia d5) hasta que las blancas no pueden defenderlo más.',
                tip: 'En el final contra el IQP, trae tu rey hacia la casilla de bloqueo d5 mientras tus piezas atacan d4.',
                arrows: [
                  { from: 'd8', to: 'd4', brush: 'red' },
                  { from: 'f6', to: 'd4', brush: 'red' },
                  { from: 'g8', to: 'f8', brush: 'green' },
                ],
                highlightSquares: [
                  { square: 'd4', brush: 'red' },
                  { square: 'd5', brush: 'green' },
                ],
                demoMoves: [
                  {
                    uci: 'g8f8',
                    caption:
                      '...Rf8 activa el rey rumbo a e7 y d5: las blancas están totalmente atadas a defender d4.',
                    arrows: [{ from: 'f8', to: 'e7', brush: 'green' }],
                    highlightSquares: [{ square: 'f8', brush: 'green' }],
                  },
                  {
                    uci: 'g1f1',
                    caption:
                      'El rey blanco intenta acercarse también para ayudar a sostener d4.',
                    arrows: [{ from: 'f1', to: 'e2', brush: 'yellow' }],
                    highlightSquares: [{ square: 'f1', brush: 'yellow' }],
                  },
                  {
                    uci: 'f8e7',
                    caption:
                      '...Re7 sigue mejorando al rey: la torre y el alfil ya tienen d4 bajo fuego constante.',
                    arrows: [{ from: 'e7', to: 'd6', brush: 'blue' }],
                    highlightSquares: [{ square: 'e7', brush: 'green' }],
                  },
                ],
              },
            ],
          },
          {
            id: 'pawn-3-5-challenge',
            sectionId: 'pawn-sec-5-iqp',
            kind: 'challenge',
            title: 'Desafío: Domina ambos bandos del IQP',
            subtitle: 'Aplica el bloqueo con negras y la ruptura central con blancas en situaciones reales',
            exercises: [
              {
                id: 'pawn-ex-3-5-d',
                fen: 'r2q1rk1/pb2bppp/1pn1pn2/8/3P4/2NB1N2/PP3PPP/R1BQ1RK1 b - - 0 1',
                orientation: 'b',
                prompt:
                  'Juegas con negras frente al IQP blanco en d4. Bloquea la casilla d5 y comienza a presionar el peón aislado.',
                steps: [
                  {
                    acceptedUcis: ['c6b4'],
                    opponentReplyUci: 'd3b1',
                    praise:
                      '¡Jugada de libro! ...Cb4 expulsa al peligroso alfil blanco de d3 y abre la ruta hacia el puesto de bloqueo d5.',
                    commonMistakes: {
                      e6e5: 'Empujar ...e5 libera al blanco y deja tus propios peones rotos; mejor bloquea d5 con piezas.',
                      h7h6: 'Jugar lento permite a las blancas montar Dd3 y atacar tu rey.',
                    },
                    whyNotHint:
                      'Dirige tu caballo de c6 hacia b4 para hostigar el alfil de d3 y aterrizar en d5.',
                    hintArrow: { from: 'c6', to: 'b4', brush: 'green' },
                    highlightSquares: [
                      { square: 'b4', brush: 'green' },
                      { square: 'd5', brush: 'blue' },
                    ],
                  },
                  {
                    acceptedUcis: ['b4d5'],
                    praise:
                      '¡Bloqueo de manual! ...Cd5 congela el peón de d4 para siempre e impide la ruptura blanca d4-d5.',
                    commonMistakes: {
                      b4c6: 'Volver a c6 regala dos tiempos a las blancas.',
                      f6d5: 'También bloquea d5, pero llevar el caballo de b4 a d5 deja al caballo de f6 protegiendo tu enroque.',
                    },
                    whyNotHint:
                      'Instala tu caballo de b4 en el hueco eterno delante del peón aislado blanco.',
                    hintArrow: { from: 'b4', to: 'd5', brush: 'green' },
                    highlightSquares: [
                      { square: 'd5', brush: 'green' },
                      { square: 'd4', brush: 'red' },
                    ],
                  },
                ],
              },
              {
                id: 'pawn-ex-3-5-e',
                fen: 'r1bq1rk1/pp1nbppp/4pn2/6B1/3P4/2NB1N2/PP2QPPP/3RR1K1 w - - 0 1',
                orientation: 'w',
                prompt:
                  'Tienes el caballo negro de f6 clavado por Ag5 y tu torre ya está en d1. ¡Ejecuta la ruptura liberadora d4-d5 y recaptura con iniciativa!',
                steps: [
                  {
                    acceptedUcis: ['d4d5'],
                    opponentReplyUci: 'e6d5',
                    praise:
                      '¡Ruptura brillante! d5 disuelve tu peón aislado aprovechando la clavada sobre f6 y la torre de d1.',
                    commonMistakes: {
                      g5f6: 'Cambiar primero en f6 alivia la presión y regala la iniciativa; golpea el centro de inmediato con d5.',
                      d3c2: 'Retirar el alfil sin motivo desperdicia el momento exacto para romper en el centro.',
                    },
                    whyNotHint:
                      'Avanza tu peón aislado de d4 a d5 aprovechando la clavada sobre f6 y tu torre en d1.',
                    hintArrow: { from: 'd4', to: 'd5', brush: 'green' },
                    highlightSquares: [{ square: 'd5', brush: 'green' }],
                  },
                  {
                    acceptedUcis: ['c3d5'],
                    praise:
                      '¡Exacto! Cxd5 presiona dos veces sobre e7 aprovechando la clavada y la columna d abierta: si ...Cxd5, las blancas ganan material con Axh7+ o Axe7.',
                    commonMistakes: {
                      d3h7: 'Axh7+ antes de recapturar en d5 no remata todavía; Cxd5 mantiene una presión táctica demoledora sobre e7.',
                      g5f6: 'No cambies tu buen alfil todavía: captura en d5 con tu caballo sumando presión sobre e7.',
                    },
                    whyNotHint:
                      'Captura el peón de d5 con tu caballo, aumentando la presión sobre el alfil de e7.',
                    hintArrow: { from: 'c3', to: 'd5', brush: 'green' },
                    highlightSquares: [
                      { square: 'd5', brush: 'green' },
                      { square: 'e7', brush: 'red' },
                    ],
                  },
                ],
              },
              {
                id: 'pawn-ex-3-5-f',
                fen: '3r2k1/pp3ppp/2n1pb2/8/3P4/5N2/PP2BPPP/3R2K1 b - - 0 1',
                orientation: 'b',
                prompt:
                  'Estamos en el final contra el IQP blanco de d4. ¡Aumenta los atacantes sobre d4 hasta ganar el peón aislado!',
                steps: [
                  {
                    acceptedUcis: ['c6d4'],
                    opponentReplyUci: 'f3d4',
                    praise:
                      '¡Cálculo exacto! Las negras tenían tres atacantes sobre d4 (Cc6, Af6 y Td8) y las blancas solo dos defensores (Cf3 y Td1). ¡...Cxd4 cobra el peón!',
                    commonMistakes: {
                      g8f8: 'No hace falta preparar más: ya tienes tres atacantes sobre d4 frente a solo dos defensores.',
                      d8d4: 'Tomar primero de torre simplifica torres demasiado pronto; empezar con ...Cxd4 conserva tu torre activa y gana el peón con total control.',
                    },
                    whyNotHint:
                      'Cuenta atacantes y defensores en d4: puedes capturar ya empezando con tu caballo.',
                    hintArrow: { from: 'c6', to: 'd4', brush: 'green' },
                    highlightSquares: [{ square: 'd4', brush: 'green' }],
                  },
                  {
                    acceptedUcis: ['f6d4', 'd8d4'],
                    praise:
                      '¡Peón aislado cobrado! Te quedas con un peón limpio de ventaja en un final completamente ganado.',
                    commonMistakes: {
                      g8f8: 'No dejes vivo el caballo de d4: recaptura de inmediato para consolidar tu peón extra.',
                      f6e5: 'Recaptura directamente en d4 para quedar con peón de más.',
                    },
                    whyNotHint:
                      'Recaptura en d4 con tu torre o tu alfil para consolidar el peón ganado.',
                    hintArrow: { from: 'f6', to: 'd4', brush: 'green' },
                    highlightSquares: [{ square: 'd4', brush: 'green' }],
                  },
                ],
              },
            ],
          },
        ],
      },

      // ---------------------------------------------------------------------
      // SECCIÓN 6 — Peones colgantes y centro móvil
      // ---------------------------------------------------------------------
      {
        id: 'pawn-sec-6-hanging-pawns',
        number: 6,
        chapterNumber: 3,
        title: 'Peones colgantes y centro móvil',
        summary:
          'Aprende cuándo dos peones centrales sin apoyo lateral (c4+d4 o d4+e4) son una apisonadora y cómo provocar que se debiliten.',
        lessons: [
          {
            id: 'pawn-3-6-theory',
            sectionId: 'pawn-sec-6-hanging-pawns',
            kind: 'theory',
            title: 'Teoría 1: Qué son los peones colgantes (c4 + d4)',
            subtitle: 'La muralla móvil de dos peones vecinos y el peligro de avanzar uno sin apoyo',
            theorySteps: [
              {
                fen: 'r2q1rk1/pp2bppp/1bn1pn2/8/2PP4/2N2N2/PP2BPPP/R1BQR1K1 w - - 0 1',
                orientation: 'w',
                headline: 'Dos peones juntos... pero sin vecinos en b ni en e',
                explanation:
                  'Llamamos «peones colgantes» a dos peones vecinos en columnas semiabiertas (aquí c4 y d4) que no tienen peones compañeros en las columnas b ni e. Mientras se mantengan lado a lado en la cuarta fila, son una muralla muy fuerte porque controlan cuatro casillas centrales seguidas (b5, c5, d5 y e5).',
                tip: 'Con peones colgantes, coloca tus torres detrás de ellos (c1 y d1) y manténlos juntos hasta que avanzar uno te dé una ventaja clara.',
                arrows: [
                  { from: 'c4', to: 'b5', brush: 'green' },
                  { from: 'c4', to: 'd5', brush: 'green' },
                  { from: 'd4', to: 'c5', brush: 'green' },
                  { from: 'd4', to: 'e5', brush: 'green' },
                ],
                highlightSquares: [
                  { square: 'c4', brush: 'blue' },
                  { square: 'd4', brush: 'blue' },
                  { square: 'b5', brush: 'green' },
                  { square: 'c5', brush: 'green' },
                  { square: 'd5', brush: 'green' },
                  { square: 'e5', brush: 'green' },
                ],
                demoMoves: [
                  {
                    uci: 'c1e3',
                    caption:
                      'Ae3 refuerza el centro colgante (defendiendo d4 y c4) y prepara llevar las torres detrás de ambos peones.',
                    arrows: [
                      { from: 'e3', to: 'd4', brush: 'blue' },
                      { from: 'a1', to: 'c1', brush: 'green' },
                    ],
                    highlightSquares: [{ square: 'e3', brush: 'green' }],
                  },
                  {
                    uci: 'a8c8',
                    caption:
                      'Las negras colocan su torre frente al peón colgante de c4 para empezar a presionarlo.',
                    arrows: [{ from: 'c8', to: 'c4', brush: 'yellow' }],
                    highlightSquares: [{ square: 'c8', brush: 'yellow' }],
                  },
                  {
                    uci: 'a1c1',
                    caption:
                      'Tc1 respalda c4 y deja el centro colgante firme y listo para avanzar en el momento preciso.',
                    arrows: [{ from: 'c1', to: 'c4', brush: 'green' }],
                    highlightSquares: [{ square: 'c1', brush: 'green' }],
                  },
                ],
              },
              {
                fen: 'r2q1rk1/pp2bppp/2n1pn2/8/2PP4/2N1BN2/PP2BPPP/R2Q1RK1 w - - 0 1',
                orientation: 'w',
                headline: 'El golpe ganador del centro colgante: d4-d5!',
                explanation:
                  'La mayor arma de los peones colgantes es avanzar d4-d5 en el momento adecuado. Si las negras cambian (...exd5, cxd5), tus dos peones colgantes se transforman en un peligroso peón pasado en d5 (o en un ataque directo por las líneas abiertas).',
                tip: 'Cuando tus piezas estén coordinadas detrás de c4-d4, busca el golpe d4-d5 para crear un peón pasado o abrir el tablero.',
                arrows: [
                  { from: 'd4', to: 'd5', brush: 'green' },
                  { from: 'c4', to: 'd5', brush: 'blue' },
                ],
                highlightSquares: [
                  { square: 'd5', brush: 'green' },
                  { square: 'c6', brush: 'red' },
                ],
                demoMoves: [
                  {
                    uci: 'd4d5',
                    caption:
                      '¡d5! Ataca el caballo de c6 y pone en marcha la apisonadora central.',
                    arrows: [{ from: 'd5', to: 'c6', brush: 'red' }],
                    highlightSquares: [{ square: 'd5', brush: 'green' }],
                  },
                  {
                    uci: 'e6d5',
                    caption:
                      'Las negras cambian en d5 para no ceder demasiado espacio.',
                    arrows: [{ from: 'e6', to: 'd5', brush: 'yellow' }],
                    highlightSquares: [{ square: 'd5', brush: 'yellow' }],
                  },
                  {
                    uci: 'c4d5',
                    caption:
                      '¡cxd5! El caballo de c6 tiene que retirarse y las blancas acaban de crear un fuerte peón pasado en d5.',
                    arrows: [
                      { from: 'd5', to: 'c6', brush: 'red' },
                      { from: 'd5', to: 'd8', brush: 'blue' },
                    ],
                    highlightSquares: [{ square: 'd5', brush: 'green' }],
                  },
                ],
              },
              {
                fen: 'r2q1rk1/pp2bppp/4pn2/2P5/3P4/2N2N2/PP2BPPP/R1BQR1K1 b - - 0 1',
                orientation: 'b',
                headline: 'El peligro de empujar uno solo: ¡nace un hueco gigante!',
                explanation:
                  'Mira lo que ocurre si las blancas empujan c4-c5 demasiado pronto sin conseguir nada a cambio: el peón de c5 deja de defender la casilla d5 y el peón de d4 se queda retrasado y vulnerable. De golpe, las negras ganan un puesto avanzado eterno en d5 para su caballo.',
                tip: 'Nunca avances uno de tus peones colgantes «porque sí»: al romper la pareja, regalas al rival el hueco que queda detrás.',
                arrows: [
                  { from: 'f6', to: 'd5', brush: 'green' },
                  { from: 'd5', to: 'c3', brush: 'blue' },
                ],
                highlightSquares: [
                  { square: 'd5', brush: 'green' },
                  { square: 'd4', brush: 'red' },
                  { square: 'c5', brush: 'yellow' },
                ],
                demoMoves: [
                  {
                    uci: 'f6d5',
                    caption:
                      '¡...Cd5! El caballo negro ocupa de inmediato el hueco eterno que dejaron las blancas al empujar c5.',
                    arrows: [
                      { from: 'd5', to: 'c3', brush: 'blue' },
                      { from: 'd5', to: 'f4', brush: 'blue' },
                    ],
                    highlightSquares: [{ square: 'd5', brush: 'green' }],
                  },
                  {
                    uci: 'c1d2',
                    caption:
                      'Las blancas desarrollan el alfil intentando sostener su posición.',
                    arrows: [{ from: 'd2', to: 'c3', brush: 'yellow' }],
                    highlightSquares: [{ square: 'd2', brush: 'yellow' }],
                  },
                  {
                    uci: 'b7b6',
                    caption:
                      '...b6 golpea ahora el peón avanzado de c5 para desmontar toda la estructura blanca.',
                    arrows: [{ from: 'b6', to: 'c5', brush: 'red' }],
                    highlightSquares: [
                      { square: 'b6', brush: 'green' },
                      { square: 'c5', brush: 'red' },
                    ],
                  },
                ],
              },
            ],
          },
          {
            id: 'pawn-3-6-practice',
            sectionId: 'pawn-sec-6-hanging-pawns',
            kind: 'practice',
            title: 'Práctica 1: Juega con los peones colgantes',
            subtitle: 'Respalda tus peones con las torres y desata el avance central en el momento justo',
            exercises: [
              {
                id: 'pawn-ex-3-6-a',
                fen: 'r2q1rk1/pb2bppp/1pn1pn2/8/2PP4/2N1BN2/PP1QBPPP/R4RK1 w - - 0 1',
                orientation: 'w',
                prompt:
                  'Tus peones colgantes c4 y d4 aún necesitan respaldo antes de avanzar. ¡Coloca una torre detrás de la columna d (o c) para preparar d4-d5!',
                steps: [
                  {
                    acceptedUcis: ['a1d1', 'f1d1', 'a1c1'],
                    praise:
                      '¡Muy bien! Colocar la torre detrás de tus peones colgantes refuerza c4 y d4 y prepara el golpe d4-d5 con todo tu ejército coordinado.',
                    commonMistakes: {
                      c4c5: 'Empujar c5 sin motivo rompe la pareja de peones colgantes y regala a las negras el hueco eterno en d5.',
                      d4d5: 'Avanzar d5 ahora sin las torres detrás permite a las negras presionar cómodamente en la columna d.',
                    },
                    whyNotHint:
                      'Trae una de tus torres al centro (d1 o c1) para respaldar los peones colgantes antes de empujarlos.',
                    hintArrow: { from: 'a1', to: 'd1', brush: 'green' },
                    highlightSquares: [
                      { square: 'd1', brush: 'green' },
                      { square: 'c1', brush: 'green' },
                    ],
                  },
                ],
              },
              {
                id: 'pawn-ex-3-6-b',
                fen: 'r2q1rk1/pp2bppp/2n1pn2/8/2PP4/2N1BN2/PP2BPPP/2RQ1RK1 w - - 0 1',
                orientation: 'w',
                prompt:
                  'Tu torre ya apoya en c1 y todas tus piezas están activas. ¡Desata el avance central para crear un peón pasado ganador!',
                steps: [
                  {
                    acceptedUcis: ['d4d5'],
                    opponentReplyUci: 'e6d5',
                    praise:
                      '¡En el momento exacto! d5 ataca el caballo de c6 y abre el centro a favor de tus piezas mejor coordinadas.',
                    commonMistakes: {
                      c4c5: 'c5 entrega la casilla d5 gratis al caballo negro de f6.',
                      h2h3: 'Una jugada lenta permite a las negras consolidarse con ...Tc8 y atacar c4.',
                    },
                    whyNotHint:
                      'Empuja el peón d para atacar el caballo de c6 y transformar tus colgantes en un peón pasado.',
                    hintArrow: { from: 'd4', to: 'd5', brush: 'green' },
                    highlightSquares: [
                      { square: 'd5', brush: 'green' },
                      { square: 'c6', brush: 'red' },
                    ],
                  },
                  {
                    acceptedUcis: ['c4d5'],
                    praise:
                      '¡Excelente! cxd5 echa al caballo de c6 y te regala un potentísimo peón pasado en d5 respaldado por todas tus piezas.',
                    commonMistakes: {
                      c3d5: 'Cxd5 cambia piezas y simplifica; cxd5 gana tiempo sobre c6 y fabrica un peón pasado.',
                      f3d4: 'No dejes pasar la oportunidad de recapturar de peón ganando tiempo sobre el caballo.',
                    },
                    whyNotHint:
                      'Recaptura en d5 con tu peón c para expulsar al caballo negro y crear un peón pasado.',
                    hintArrow: { from: 'c4', to: 'd5', brush: 'green' },
                    highlightSquares: [{ square: 'd5', brush: 'green' }],
                  },
                ],
              },
              {
                id: 'pawn-ex-3-6-c',
                fen: 'r1bq1rk1/p3bppp/1pn1pn2/8/2PP4/2N2N2/PP2BPPP/R1BQ1RK1 w - - 0 1',
                orientation: 'w',
                prompt:
                  'Primero protege bien tus peones colgantes desarrollando el alfil a e3, y luego prepárate para dominar la columna c.',
                steps: [
                  {
                    acceptedUcis: ['c1e3'],
                    opponentReplyUci: 'c8b7',
                    praise:
                      '¡Sólido y preciso! Ae3 defiende d4 y c4 y mantiene unidos los peones colgantes.',
                    commonMistakes: {
                      c4c5: 'Empujar c5 regala la casilla d5 y deja d4 retrasado.',
                      d4d5: 'Antes de romper en d5, completa tu desarrollo conectando las torres.',
                    },
                    whyNotHint:
                      'Desarrolla tu alfil de casillas oscuras a la casilla central desde donde protege tanto c4 como d4.',
                    hintArrow: { from: 'c1', to: 'e3', brush: 'green' },
                    highlightSquares: [
                      { square: 'e3', brush: 'green' },
                      { square: 'd4', brush: 'blue' },
                    ],
                  },
                  {
                    acceptedUcis: ['a1c1'],
                    praise:
                      '¡Coordinación total! Tc1 respalda el peón de c4 y deja el centro colgante listo para avanzar cuando toque.',
                    commonMistakes: {
                      c4c5: 'Aún no conviene empujar c5 y ceder el puesto avanzado d5.',
                      b2b3: 'No hace falta b3; activar tu torre en c1 es mucho más útil.',
                    },
                    whyNotHint:
                      'Coloca tu torre de a1 detrás de tu peón colgante c4.',
                    hintArrow: { from: 'a1', to: 'c1', brush: 'green' },
                    highlightSquares: [{ square: 'c1', brush: 'green' }],
                  },
                ],
              },
            ],
          },
          {
            id: 'pawn-3-6-theory-2',
            sectionId: 'pawn-sec-6-hanging-pawns',
            kind: 'theory',
            title: 'Teoría 2: Atacar peones colgantes y el centro móvil',
            subtitle: 'Cómo obligar a avanzar un peón colgante y cómo jugar el centro móvil e4 + d4',
            theorySteps: [
              {
                fen: 'r2q1rk1/pp2bppp/4pn2/2pp4/8/1PN1PN2/PB2BPPP/R2Q1RK1 w - - 0 1',
                orientation: 'w',
                headline: 'Cómo derrotar peones colgantes: ¡oblígales a mover uno!',
                explanation:
                  'Ahora son las negras quienes tienen peones colgantes en c5 y d5. Tu misión es atacarlos con tus piezas (Ca4, Tc1, Aa3) hasta forzar al rival a avanzar UNO de los dos. En cuanto empuje ...c4 o ...d4, su muralla se rompe y aparece una casilla débil eterna para tus piezas.',
                tip: 'Contra peones colgantes, presiona el peón c (con Ca4 y Aa3) para obligarlo a avanzar y regalarte la casilla d4.',
                arrows: [
                  { from: 'c3', to: 'a4', brush: 'green' },
                  { from: 'a4', to: 'c5', brush: 'red' },
                  { from: 'a1', to: 'c1', brush: 'blue' },
                ],
                highlightSquares: [
                  { square: 'c5', brush: 'red' },
                  { square: 'd5', brush: 'yellow' },
                  { square: 'd4', brush: 'green' },
                ],
                demoMoves: [
                  {
                    uci: 'c3a4',
                    caption:
                      '¡Ca4! Ataca directamente el peón colgante de c5 y empieza a provocar una concesión.',
                    arrows: [{ from: 'a4', to: 'c5', brush: 'red' }],
                    highlightSquares: [
                      { square: 'a4', brush: 'green' },
                      { square: 'c5', brush: 'red' },
                    ],
                  },
                  {
                    uci: 'c5c4',
                    caption:
                      'Las negras salvan el peón avanzando ...c4, ¡justo lo que querías! Ahora d4 queda libre para siempre.',
                    arrows: [{ from: 'c5', to: 'c4', brush: 'yellow' }],
                    highlightSquares: [
                      { square: 'd4', brush: 'green' },
                      { square: 'd5', brush: 'red' },
                    ],
                  },
                  {
                    uci: 'f3d4',
                    caption:
                      '¡Cd4! El caballo ocupa el puesto avanzado delante del peón retrasado de d5.',
                    arrows: [{ from: 'd4', to: 'c6', brush: 'blue' }],
                    highlightSquares: [
                      { square: 'd4', brush: 'green' },
                      { square: 'd5', brush: 'red' },
                    ],
                  },
                ],
              },
              {
                fen: 'r1bq1rk1/p3bppp/1pn1pn2/8/2PP4/2N2N2/PP2BPPP/R1BQR1K1 b - - 0 1',
                orientation: 'b',
                headline: 'El golpe lateral contra c4-d4: ...Aa6 y ...Ca5',
                explanation:
                  'Con negras frente a los peones colgantes blancos c4-d4 se aplica exactamente el mismo truco en espejo: ...Aa6 y ...Ca5 apuntan directamente contra c4. Así obligas a las blancas a defender pasivamente o a empujar c5 regalándote el puesto avanzado d5.',
                tip: 'Un ataque doble sobre el peón c de los colgantes suele forzar una debilidad estructural permanente.',
                arrows: [
                  { from: 'c8', to: 'a6', brush: 'green' },
                  { from: 'a6', to: 'c4', brush: 'red' },
                  { from: 'c6', to: 'a5', brush: 'blue' },
                ],
                highlightSquares: [
                  { square: 'c4', brush: 'red' },
                  { square: 'd5', brush: 'green' },
                ],
                demoMoves: [
                  {
                    uci: 'c8a6',
                    caption:
                      '...Aa6 ataca de inmediato el peón colgante de c4.',
                    arrows: [{ from: 'a6', to: 'c4', brush: 'red' }],
                    highlightSquares: [
                      { square: 'a6', brush: 'green' },
                      { square: 'c4', brush: 'red' },
                    ],
                  },
                  {
                    uci: 'b2b3',
                    caption:
                      'Las blancas defienden c4 con b3, pero eso debilita ligeramente la gran diagonal y deja el caballo de c3 sin apoyo de peón.',
                    arrows: [{ from: 'b3', to: 'c4', brush: 'yellow' }],
                    highlightSquares: [{ square: 'c3', brush: 'yellow' }],
                  },
                  {
                    uci: 'a8c8',
                    caption:
                      '...Tc8 sigue aumentando la presión sobre la columna c contra los peones colgantes.',
                    arrows: [{ from: 'c8', to: 'c4', brush: 'red' }],
                    highlightSquares: [{ square: 'c8', brush: 'green' }],
                  },
                ],
              },
              {
                fen: 'r1bq1rk1/pp1nbppp/2p1p3/8/3PP3/2NB1N2/PP3PPP/R1BQR1K1 w - - 0 1',
                orientation: 'w',
                headline: 'El centro móvil clásico (d4 + e4)',
                explanation:
                  'Cuando tus dos peones centrales están juntos en d4 y e4 (como en muchas partidas abiertas o Gambitos de Dama), forman un «centro móvil»: barren toda la quinta fila y te dan libertad para empujar e4-e5 (atacando el flanco de rey) o d4-d5 (abriendo el centro) en cuanto tus piezas estén listas.',
                tip: 'Con el centro móvil d4+e4, termina primero el desarrollo y luego empuja el peón que desorganice más a las piezas enemigas.',
                arrows: [
                  { from: 'e4', to: 'e5', brush: 'green' },
                  { from: 'd4', to: 'd5', brush: 'blue' },
                ],
                highlightSquares: [
                  { square: 'd4', brush: 'green' },
                  { square: 'e4', brush: 'green' },
                ],
                demoMoves: [
                  {
                    uci: 'e4e5',
                    caption:
                      'e5 aprovecha el centro móvil para ganar espacio en el flanco de rey y restringir al caballo negro de d7.',
                    arrows: [{ from: 'e5', to: 'f6', brush: 'green' }],
                    highlightSquares: [{ square: 'e5', brush: 'green' }],
                  },
                  {
                    uci: 'c6c5',
                    caption:
                      'Las negras intentan golpear la base d4 con ...c5.',
                    arrows: [{ from: 'c5', to: 'd4', brush: 'yellow' }],
                    highlightSquares: [{ square: 'c5', brush: 'yellow' }],
                  },
                  {
                    uci: 'd4d5',
                    caption:
                      '¡d5! La avalancha del centro móvil abre líneas y amenaza crear un peón pasado peligroso.',
                    arrows: [{ from: 'd5', to: 'e6', brush: 'red' }],
                    highlightSquares: [{ square: 'd5', brush: 'green' }],
                  },
                ],
              },
            ],
          },
          {
            id: 'pawn-3-6-challenge',
            sectionId: 'pawn-sec-6-hanging-pawns',
            kind: 'challenge',
            title: 'Desafío: Batalla por el centro colgante y móvil',
            subtitle: 'Provoca huecos contra peones colgantes y lanza el centro móvil con precisión',
            exercises: [
              {
                id: 'pawn-ex-3-6-d',
                fen: 'r2q1rk1/pp2bppp/4pn2/2pp4/8/2N1PN2/PP2BPPP/R1BQ1RK1 w - - 0 1',
                orientation: 'w',
                prompt:
                  'Las negras tienen peones colgantes en c5 y d5. ¡Ataca c5 para provocar su avance y ocupa inmediatamente el hueco que se abra!',
                steps: [
                  {
                    acceptedUcis: ['c3a4'],
                    opponentReplyUci: 'c5c4',
                    praise:
                      '¡Provocación magistral! Ca4 ataca el peón colgante de c5 y obliga a las negras a avanzar ...c4, rompiendo su escudo central.',
                    commonMistakes: {
                      b2b3: 'b3 prepara Ab2, pero Ca4 ataca de inmediato el peón colgante c5 forzando una concesión.',
                      f3e5: 'Antes de saltar a e5, provoca la debilidad en el centro colgante con Ca4.',
                    },
                    whyNotHint:
                      'Lleva tu caballo de c3 al flanco de dama para atacar directamente el peón colgante de c5.',
                    hintArrow: { from: 'c3', to: 'a4', brush: 'green' },
                    highlightSquares: [
                      { square: 'a4', brush: 'green' },
                      { square: 'c5', brush: 'red' },
                    ],
                  },
                  {
                    acceptedUcis: ['f3d4'],
                    praise:
                      '¡Puesto avanzado conquistado! Cd4 ocupa el hueco eterno delante del peón negro de d5, que ahora quedó aislado de su pareja y retrasado.',
                    commonMistakes: {
                      a4c3: 'Volver con el caballo desperdicia el hueco de oro que acabas de abrir en d4.',
                      b2b3: 'Ocupa primero el puesto avanzado central en d4 con tu caballo de f3.',
                    },
                    whyNotHint:
                      'Al avanzar ...c4, las negras dejaron indefensa la casilla central d4. ¡Salta allí con tu caballo!',
                    hintArrow: { from: 'f3', to: 'd4', brush: 'green' },
                    highlightSquares: [
                      { square: 'd4', brush: 'green' },
                      { square: 'd5', brush: 'red' },
                    ],
                  },
                ],
              },
              {
                id: 'pawn-ex-3-6-e',
                fen: 'r1bq1rk1/p2nbppp/1p2pn2/8/2PP4/2N2N2/PP1QBPPP/R1B2RK1 b - - 0 1',
                orientation: 'b',
                prompt:
                  'Las blancas tienen peones colgantes en c4 y d4. ¡Ataca c4 con tu alfil para obligarles a avanzar c5 y luego ocupa el puesto avanzado resultante!',
                steps: [
                  {
                    acceptedUcis: ['c8a6'],
                    opponentReplyUci: 'c4c5',
                    praise:
                      '¡Exacto! ...Aa6 apunta directamente a c4. Las blancas caen en la provocación y empujan c5, regalando el puesto avanzado de d5.',
                    commonMistakes: {
                      c8b7: 'En b7 el alfil controla d5, pero desde a6 atacas directamente el peón colgante c4.',
                      f8e8: '...Te8 es lenta y no presiona todavía el centro colgante; desarrolla el alfil atacando c4 de inmediato.',
                    },
                    whyNotHint:
                      'Desarrolla tu alfil de c8 a la casilla desde donde ataca de frente al peón colgante c4.',
                    hintArrow: { from: 'c8', to: 'a6', brush: 'green' },
                    highlightSquares: [
                      { square: 'a6', brush: 'green' },
                      { square: 'c4', brush: 'red' },
                    ],
                  },
                  {
                    acceptedUcis: ['f6d5'],
                    praise:
                      '¡Perfecto! ...Cd5 instala tu caballo en el hueco eterno delante del peón blanco de d4, dominando todo el centro.',
                    commonMistakes: {
                      a6e2: 'Cambiar tu buen alfil de a6 no es tan fuerte como ocupar al instante el hueco eterno de d5.',
                      b6c5: 'Capturar en c5 permite dxc5 y activa a las blancas; ocupa d5 primero con tu caballo.',
                    },
                    whyNotHint:
                      'Tras c4-c5, ningún peón blanco defiende ya d5. ¡Planta allí tu caballo!',
                    hintArrow: { from: 'f6', to: 'd5', brush: 'green' },
                    highlightSquares: [
                      { square: 'd5', brush: 'green' },
                      { square: 'd4', brush: 'red' },
                    ],
                  },
                ],
              },
              {
                id: 'pawn-ex-3-6-f',
                fen: 'r1bq1rk1/pp2bppp/2n1pn2/8/3PP3/2NB1N2/PP3PPP/R1BQR1K1 w - - 0 1',
                orientation: 'w',
                prompt:
                  'Tienes el centro móvil clásico d4+e4 frente a un enroque negro pasivo. ¡Empuja el centro para expulsar al caballo defensor y luego abre el tablero!',
                steps: [
                  {
                    acceptedUcis: ['e4e5'],
                    opponentReplyUci: 'f6d5',
                    praise:
                      '¡Avance enérgico! e5 expulsa al caballo negro de f6, el principal guardián del enroque.',
                    commonMistakes: {
                      c1e3: 'Jugar tranquilo desperdicia la fuerza inmediata de tu centro móvil.',
                      d4d5: 'Avanzar d5 ahora permite ...exd5 exd5 Cb4 con contrajuego negro; e5 primero desaloja al defensor del rey.',
                    },
                    whyNotHint:
                      'Empuja el peón e para expulsar al caballo negro de f6 del flanco de rey.',
                    hintArrow: { from: 'e4', to: 'e5', brush: 'green' },
                    highlightSquares: [
                      { square: 'e5', brush: 'green' },
                      { square: 'f6', brush: 'red' },
                    ],
                  },
                  {
                    acceptedUcis: ['c3d5'],
                    opponentReplyUci: 'e6d5',
                    praise:
                      '¡Muy buen criterio! Al cambiar en d5 eliminas el bloqueador negro y dejas el camino despejado hacia h7.',
                    commonMistakes: {
                      d3h7: 'Con el caballo negro todavía vivo en d5 y sin refuerzos, Axh7+ es prematuro; primero despeja el centro o cambia en d5.',
                      a2a3: 'No pierdas tiempos en la banda cuando tu ataque al rey está tomando forma.',
                    },
                    whyNotHint:
                      'Elimina el caballo central negro en d5 para mantener tu iniciativa intacta.',
                    hintArrow: { from: 'c3', to: 'd5', brush: 'green' },
                    highlightSquares: [{ square: 'd5', brush: 'green' }],
                  },
                  {
                    acceptedUcis: ['d1c2'],
                    praise:
                      '¡Batería letal! Dc2 forma una amenaza directa sobre h7 junto al alfil de d3, obligando a las negras a debilitar su enroque.',
                    commonMistakes: {
                      d3h7: 'Axh7+ solo da un peón a cambio de ceder el alfil atacante; Dc2 prepara la amenaza con mucha más fuerza.',
                      c1e3: 'Ae3 no crea una amenaza inmediata sobre h7; coordina tu dama con el alfil de d3.',
                    },
                    whyNotHint:
                      'Coloca tu dama detrás del alfil de d3 para formar la batería ganadora sobre h7.',
                    hintArrow: { from: 'd1', to: 'c2', brush: 'green' },
                    highlightSquares: [
                      { square: 'c2', brush: 'green' },
                      { square: 'h7', brush: 'red' },
                    ],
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
