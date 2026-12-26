import type { FundamentalChapter } from '../../types/fundamentals';

/**
 * Capítulos 6 al 10 del curso completo y extendido de Fundamentos (estilo Lotus Chess — Nivel Club/Maestro):
 * Cap. 6: Motivos tácticos avanzados (Sec. 11: Desviación/Atracción/Interferencia/Despeje · Sec. 12: Sacrificios y Coz)
 * Cap. 7: Principios de las aperturas (Sec. 13: Centro/Desarrollo/Enroque · Sec. 14: Torres, Dama, Gambitos y Transición)
 * Cap. 8: Estructuras de peones y debilidades (Sec. 15: Peones aislados/retrasados/doblados/pasados · Sec. 16: Cadenas y rupturas)
 * Cap. 9: Posición y seguridad del rey (Sec. 17: Seguridad del rey y ataques · Sec. 18: Puestos avanzados, alfiles y actividad)
 * Cap. 10: Entender una partida y aprovechar ventajas (Sec. 19: Evaluar, profilaxis y dos debilidades · Sec. 20: Convertir ventajas)
 *
 * Cada sección contiene 4 partes progresivas:
 * Teoría 1 -> Práctica 1 -> Teoría 2 -> Desafío.
 * Incluye secuencias animadas paso a paso (`demoMoves`) y desafíos multi-jugada verificados determinísticamente por chess.js.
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
        summary: 'Desmonta la defensa enemiga sobrecargando, desviando, interfiriendo o despejando líneas.',
        lessons: [
          {
            id: 'f-6-11-theory',
            sectionId: 'sec-11-deflection-remove-defender',
            kind: 'theory',
            title: 'Teoría 1: Piezas sobrecargadas, desviación y atracción',
            subtitle: 'Detecta qué pieza rival está haciendo dos trabajos a la vez y demuele su sostén',
            theorySteps: [
              {
                fen: '2r3k1/5ppp/8/8/2r5/8/2Q2PPP/3R2K1 w - - 0 1',
                orientation: 'w',
                headline: 'Desviación de la pieza sobrecargada',
                explanation:
                  'La torre negra de c8 cumple dos tareas imposibles al mismo tiempo: defiende a su torre hermana en c4 y vigila el mate del pasillo en d8. Si sacrificas tu dama en c4, obligas a la torre de c8 a elegir qué deber abandonar.',
                tip: 'Pregúntate siempre: «¿Qué pieza rival sostiene dos funciones a la vez y cómo puedo arrancarla de su puesto?»',
                arrows: [
                  { from: 'c2', to: 'c4', brush: 'green' },
                  { from: 'd1', to: 'd8', brush: 'yellow' },
                ],
                highlightSquares: [
                  { square: 'c8', brush: 'red' },
                  { square: 'c4', brush: 'yellow' },
                  { square: 'd8', brush: 'green' },
                ],
                demoMoves: [
                  {
                    uci: 'c2c4',
                    caption: '¡1.Dxc4!! Sacrificio de desviación: amenazas Dxc8+ y atraes la torre de c8 lejos de la octava fila.',
                    arrows: [{ from: 'c4', to: 'c8', brush: 'yellow' }],
                    highlightSquares: [{ square: 'c4', brush: 'green' }],
                  },
                  {
                    uci: 'c8c4',
                    caption: 'Si las Negras aceptan la dama con 1...Txc4, abandonan la vigilancia crítica de la casilla d8.',
                    arrows: [{ from: 'd1', to: 'd8', brush: 'green' }],
                    highlightSquares: [{ square: 'd8', brush: 'red' }],
                  },
                  {
                    uci: 'd1d8',
                    caption: '¡2.Td8# Jaque mate! La torre negra sobrecargada no pudo defender c4 y el pasillo a la vez.',
                    highlightSquares: [
                      { square: 'd8', brush: 'green' },
                      { square: 'g8', brush: 'red' },
                    ],
                  },
                ],
              },
              {
                fen: 'r4rk1/pp3ppp/2n5/1B2b3/8/8/PP2QPPP/R4RK1 w - - 0 1',
                orientation: 'w',
                headline: 'Eliminar al defensor',
                explanation:
                  'El alfil negro de e5 está atacado por nuestra dama de e2 y defendido únicamente por el caballo de c6. En lugar de precipitar Dxe5??, elimina primero al defensor con Axc6 para cobrar después el alfil sin resistencia.',
                tip: 'Cuenta defensores antes de calcular: si solo hay un defensor, comprueba si puedes capturarlo primero.',
                arrows: [
                  { from: 'b5', to: 'c6', brush: 'green' },
                  { from: 'e2', to: 'e5', brush: 'yellow' },
                ],
                highlightSquares: [
                  { square: 'c6', brush: 'red' },
                  { square: 'e5', brush: 'yellow' },
                ],
                demoMoves: [
                  {
                    uci: 'b5c6',
                    caption: '¡1.Axc6! Eliminas al único guardián del alfil negro de e5.',
                    arrows: [{ from: 'e2', to: 'e5', brush: 'green' }],
                    highlightSquares: [{ square: 'c6', brush: 'green' }],
                  },
                  {
                    uci: 'b7c6',
                    caption: 'Las Negras recapturan el alfil en c6, pero su alfil de e5 ha quedado completamente en el aire.',
                    highlightSquares: [{ square: 'e5', brush: 'red' }],
                  },
                  {
                    uci: 'e2e5',
                    caption: '¡2.Dxe5! Pieza limpia de ventaja conseguida gracias a la técnica de eliminar al defensor.',
                    highlightSquares: [{ square: 'e5', brush: 'green' }],
                  },
                ],
              },
              {
                fen: '5rk1/5ppp/3q4/8/7N/8/5P1P/6RK w - - 0 1',
                orientation: 'w',
                headline: 'Atracción: forzar al rey a una casilla letal',
                explanation:
                  'Mientras la desviación aparta a una pieza de una buena casilla, la atracción la obliga mediante un sacrificio con jaque a entrar en una casilla fatal donde cae en una horquilla, clavada o red de mate.',
                tip: 'Desviación = sacar de una casilla buena. Atracción = meter a la fuerza en una casilla mala.',
                arrows: [
                  { from: 'g1', to: 'g7', brush: 'green' },
                  { from: 'h4', to: 'f5', brush: 'blue' },
                ],
                highlightSquares: [
                  { square: 'g7', brush: 'red' },
                  { square: 'd6', brush: 'yellow' },
                ],
                demoMoves: [
                  {
                    uci: 'g1g7',
                    caption: '¡1.Txg7+!! Sacrificio de atracción que arrastra al rey negro hacia la casilla de horquilla g7.',
                    arrows: [{ from: 'h4', to: 'f5', brush: 'blue' }],
                    highlightSquares: [{ square: 'g7', brush: 'green' }],
                  },
                  {
                    uci: 'g8g7',
                    caption: 'Las Negras capturan en g7 (si ...Rh8 igualmente llega Cf5 atacando la dama y el rey).',
                    highlightSquares: [
                      { square: 'g7', brush: 'red' },
                      { square: 'd6', brush: 'red' },
                    ],
                  },
                  {
                    uci: 'h4f5',
                    caption: '¡2.Cf5+! Horquilla de caballo demoledora sobre el Rey en g7 y la Dama en d6.',
                    arrows: [
                      { from: 'f5', to: 'g7', brush: 'green' },
                      { from: 'f5', to: 'd6', brush: 'green' },
                    ],
                    highlightSquares: [{ square: 'f5', brush: 'green' }],
                  },
                  {
                    uci: 'g7g8',
                    caption: 'El rey negro se aparta del jaque sin poder salvar a su dama.',
                    arrows: [{ from: 'f5', to: 'd6', brush: 'green' }],
                  },
                  {
                    uci: 'f5d6',
                    caption: '¡3.Cxd6! Ganas la dama y un peón por la torre: el triunfo es inmediato.',
                    highlightSquares: [{ square: 'd6', brush: 'green' }],
                  },
                ],
              },
            ],
          },
          {
            id: 'f-6-11-practice',
            sectionId: 'sec-11-deflection-remove-defender',
            kind: 'practice',
            title: 'Práctica 1: Desmonta la defensa',
            subtitle: 'Aplica desviación y eliminación del defensor en 2 jugadas exactas',
            exercises: [
              {
                id: 'ex-6-11-a',
                fen: '6k1/pp1q1ppp/8/3p1r2/3P4/5Q2/PP3PPP/4R1K1 w - - 0 1',
                orientation: 'w',
                prompt: 'La dama negra en d7 defiende a su torre en f5 y TAMBIÉN vigila el mate del pasillo en e8. ¡Aprovecha la sobrecarga en 2 jugadas!',
                steps: [
                  {
                    acceptedUcis: ['f3f5'],
                    opponentReplyUci: 'd7f5',
                    commonMistakes: {
                      e1e8: '¡Cuidado con el orden! Tras 1.Te8+ Dxe8 ya no puedes capturar en f5 porque 2.Dxf5?? recibe 2...De1# jaque mate en tu primera fila.',
                      f3e3: 'De3 prepara Te8+ pero no es forzada y permite a las Negras crear aire con ...h6 o ...Rf8.',
                      e1e7: 'Te7 parece activa, pero tras 1...Dxe7 tu dama en f3 no puede tomar f5 sin permitir 2...De1#.',
                    },
                    praise: '¡Dxf5!! Sacrificas la dama para desviar a la dama negra de la defensa de e8.',
                    whyNotHint: 'Captura la torre negra de f5 con tu dama para obligar a la dama de d7 a abandonar el control de e8.',
                    hintArrow: { from: 'f3', to: 'f5', brush: 'green' },
                  },
                  {
                    acceptedUcis: ['e1e8'],
                    praise: '¡Te8# Jaque mate! Desviación impecable de la dama sobrecargada.',
                    whyNotHint: 'Ahora remata en la octava fila con tu torre de e1.',
                    hintArrow: { from: 'e1', to: 'e8', brush: 'green' },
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
                      c4d5: 'Ad5 no es forzada y permite a las Negras cambiar torres o crear escape con ...h6.',
                      c4f7: 'Axf7+ parece activa, pero tras Rxf7 las Negras defienden e8 y te quedas sin mate inmediato.',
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
                fen: '3r2k1/ppp1qppp/4p3/8/3B2b1/5N2/PPQ2PPP/R3R1K1 b - - 0 1',
                orientation: 'b',
                prompt: 'El alfil blanco en d4 está defendido únicamente por el caballo de f3. ¡Elimina al defensor en 2 jugadas para ganar una pieza limpia!',
                steps: [
                  {
                    acceptedUcis: ['g4f3'],
                    opponentReplyUci: 'g2f3',
                    commonMistakes: {
                      d8d4: 'Si capturas ...Txd4 directamente, el caballo de f3 recaptura Cxd4 y pierdes la calidad. Elimina antes al defensor.',
                      c7c6: 'c6 es demasiado lenta y permite a las Blancas defender d4 con Tad1 o Ce5.',
                    },
                    praise: '¡...Axf3! Eliminas el único sostén del alfil de d4 y destrozas el enroque blanco.',
                    whyNotHint: 'Captura primero al caballo defensor de f3 con tu alfil de g4.',
                    hintArrow: { from: 'g4', to: 'f3', brush: 'green' },
                  },
                  {
                    acceptedUcis: ['d8d4'],
                    praise: '¡...Txd4! Has ganado un alfil limpio eliminando a su único defensor.',
                    whyNotHint: 'Ahora captura el alfil blanco indefenso en d4 con tu torre.',
                    hintArrow: { from: 'd8', to: 'd4', brush: 'green' },
                  },
                ],
              },
            ],
          },
          {
            id: 'f-6-11-theory-2',
            sectionId: 'sec-11-deflection-remove-defender',
            kind: 'theory',
            title: 'Teoría 2: Jugada intermedia, interferencia y despeje de línea',
            subtitle: 'Tres armas avanzadas de cálculo que transforman posiciones complejas en mates forzados',
            theorySteps: [
              {
                fen: '3r2k1/5ppp/2q5/8/8/8/5PPP/2QR2K1 w - - 0 1',
                orientation: 'w',
                headline: 'La Jugada Intermedia (Zwischenzug)',
                explanation:
                  'Parece que puedes cambiar damas con Dxc6... ¡pero Dxc6?? permite Txd1# mate! Antes de hacer una captura rutinaria, revisa siempre si dispones de un jaque intermedio: aquí Txd8+ decide la partida al instante.',
                tip: 'Antes de recapturar en piloto automático, busca siempre jaques y amenazas de mate.',
                arrows: [
                  { from: 'd1', to: 'd8', brush: 'green' },
                  { from: 'c1', to: 'c6', brush: 'red' },
                ],
                highlightSquares: [{ square: 'd8', brush: 'green' }],
                demoMoves: [
                  {
                    uci: 'd1d8',
                    caption: '¡1.Txd8+! Jugada intermedia mortal: en vez de caer en Dxc6?? Txd1#, golpeas primero con jaque.',
                    arrows: [{ from: 'c6', to: 'e8', brush: 'yellow' }],
                    highlightSquares: [{ square: 'd8', brush: 'green' }],
                  },
                  {
                    uci: 'c6e8',
                    caption: 'La dama negra está 100% forzada a retroceder a e8 para cubrir el jaque.',
                    arrows: [{ from: 'd8', to: 'e8', brush: 'green' }],
                  },
                  {
                    uci: 'd8e8',
                    caption: '¡2.Txe8# Jaque mate! Una sola jugada intermedia convirtió la trampa rival en mate forzado.',
                    highlightSquares: [
                      { square: 'e8', brush: 'green' },
                      { square: 'g8', brush: 'red' },
                    ],
                  },
                ],
              },
              {
                fen: '6k1/r5pp/Nb2P3/4B3/6Q1/8/5PPP/3R3K w - - 0 1',
                orientation: 'w',
                headline: 'Interferencia (tema Novotny): cortar dos líneas a la vez',
                explanation:
                  'Las Blancas amenazan dos mates: Td8# (defendido por el alfil de b6) y Dxg7# (defendido por la torre de a7). Al colocar un caballo justo en la casilla de intersección c7, cortas AMBAS defensas simultáneamente.',
                tip: 'Si dos defensores rivales cruzan sus líneas en una casilla vacía, colocar una pieza en ese cruce colapsa toda su defensa.',
                arrows: [
                  { from: 'a6', to: 'c7', brush: 'green' },
                  { from: 'a7', to: 'g7', brush: 'red' },
                  { from: 'b6', to: 'd8', brush: 'red' },
                ],
                highlightSquares: [{ square: 'c7', brush: 'yellow' }],
                demoMoves: [
                  {
                    uci: 'a6c7',
                    caption: '¡1.Cc7!! Interferencia pura: si ...Axc7 se corta la 7.ª fila y sigue Dxg7#; si ...Txc7 se corta la diagonal y llega Td8#.',
                    arrows: [
                      { from: 'd1', to: 'd8', brush: 'blue' },
                      { from: 'g4', to: 'g7', brush: 'blue' },
                    ],
                    highlightSquares: [{ square: 'c7', brush: 'green' }],
                  },
                  {
                    uci: 'a7c7',
                    caption: 'Las Negras capturan con 1...Txc7 para seguir defendiendo g7, pero su propia torre bloquea al alfil de b6.',
                    arrows: [{ from: 'd1', to: 'd8', brush: 'green' }],
                    highlightSquares: [{ square: 'c7', brush: 'red' }],
                  },
                  {
                    uci: 'd1d8',
                    caption: '¡2.Td8# Jaque mate! (Y si 1...Axc7 habría sido 2.Dxg7#). La interferencia dejó a las Negras sin defensa.',
                    highlightSquares: [
                      { square: 'd8', brush: 'green' },
                      { square: 'g8', brush: 'red' },
                    ],
                  },
                ],
              },
              {
                fen: 'r4rk1/ppp2ppp/8/8/4N3/3Q4/PPB2PPP/6K1 w - - 0 1',
                orientation: 'w',
                headline: 'Despeje de línea con ganancia de tiempo',
                explanation:
                  'A veces una de TUS PROPIAS piezas bloquea la diagonal o columna ganadora. Aquí tu caballo de e4 estorba el paso de la batería Dd3 + Ac2 hacia h7. Sacrifícalo con jaque (Cf6+!!) para despejar la diagonal al instante.',
                tip: 'Cuando una pieza propia te estorbe una línea de mate, busca si puede apartarse dando jaque o amenazando algo imparable.',
                arrows: [
                  { from: 'e4', to: 'f6', brush: 'green' },
                  { from: 'd3', to: 'h7', brush: 'yellow' },
                ],
                highlightSquares: [
                  { square: 'e4', brush: 'blue' },
                  { square: 'h7', brush: 'red' },
                ],
                demoMoves: [
                  {
                    uci: 'e4f6',
                    caption: '¡1.Cf6+!! Sacrificio de despeje: el caballo sale de e4 dando jaque y abre de golpe la diagonal c2-h7.',
                    arrows: [{ from: 'd3', to: 'h7', brush: 'green' }],
                    highlightSquares: [{ square: 'f6', brush: 'green' }],
                  },
                  {
                    uci: 'g7f6',
                    caption: 'Las Negras capturan el caballo (si ...Rh8 igualmente llega 2.Dxh7#), pero la batería ya tiene vía libre.',
                    arrows: [{ from: 'd3', to: 'h7', brush: 'green' }],
                  },
                  {
                    uci: 'd3h7',
                    caption: '¡2.Dxh7# Jaque mate! El despeje de diagonal con jaque no dio ningún respiro al rival.',
                    highlightSquares: [
                      { square: 'h7', brush: 'green' },
                      { square: 'g8', brush: 'red' },
                    ],
                  },
                ],
              },
            ],
          },
          {
            id: 'f-6-11-challenge',
            sectionId: 'sec-11-deflection-remove-defender',
            kind: 'challenge',
            title: 'Desafío: Jugada intermedia, atracción, interferencia y despeje',
            subtitle: 'Resuelve 4 combinaciones de nivel maestro en 2 y 3 jugadas',
            exercises: [
              {
                id: 'ex-6-11-ch1',
                fen: '4r1k1/pp3pp1/3q3p/8/3Q4/8/PP3PPP/3R2K1 b - - 0 1',
                orientation: 'b',
                prompt: '¡No cambies damas todavía en d4! Encuentra la jugada intermedia (Zwischenzug) en 2 pasos que desvía al defensor y gana la dama blanca.',
                steps: [
                  {
                    acceptedUcis: ['e8e1'],
                    opponentReplyUci: 'd1e1',
                    commonMistakes: {
                      d6d4: 'Si cambias damas directamente con ...Dxd4, las Blancas recapturan 2.Txd4 y pierdes la oportunidad de ganar la dama rival.',
                      d6e6: 'Retirar la dama a e6 deja escapar el jaque intermedio que sobrecarga a la torre blanca de d1.',
                    },
                    praise: '¡...Te1+!! Jugada intermedia mortal: obligas a la torre de d1 a capturar en e1 y abandonar a su dama.',
                    whyNotHint: 'Antes de tocar la dama en d4, da jaque en la primera fila con tu torre de e8.',
                    hintArrow: { from: 'e8', to: 'e1', brush: 'green' },
                  },
                  {
                    acceptedUcis: ['d6d4'],
                    praise: '¡...Dxd4! Ganaste la dama limpia gracias a la jugada intermedia (y tu rey tiene aire en h6).',
                    whyNotHint: 'Ahora sí: captura la dama blanca indefensa en d4 con tu dama.',
                    hintArrow: { from: 'd6', to: 'd4', brush: 'green' },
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
                      d3h7: 'Axh7+ permite Cxh7 defendiendo todo y te quedas sin pieza.',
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
                fen: 'rkn5/ppp3pp/4q3/8/N7/8/P2Q1PPP/1R4K1 w - - 0 1',
                orientation: 'w',
                prompt: '¡Sacrificio de atracción completo! Atrae al rey negro hacia b7, da la horquilla de caballo y cobra la dama negra en 3 jugadas.',
                steps: [
                  {
                    acceptedUcis: ['b1b7'],
                    opponentReplyUci: 'b8b7',
                    commonMistakes: {
                      a4c5: 'Cc5 ahora es prematuro: el rey sigue en b8 y tras ...Dd6 o ...Dc6 las Negras salvan su dama sin sufrir la horquilla.',
                    },
                    praise: '¡Txb7+!! Atraes forzosamente al rey negro a b7, justo en la casilla de horquilla con su dama de e6.',
                    whyNotHint: 'Sacrifica tu torre en b7 con jaque para obligar a ...Rxb7.',
                    hintArrow: { from: 'b1', to: 'b7', brush: 'green' },
                  },
                  {
                    acceptedUcis: ['a4c5'],
                    opponentReplyUci: 'b7b8',
                    commonMistakes: {
                      d2d4: 'Dd4 no aprovecha la posición del rey en b7: da ahora el ataque doble inmediato con tu caballo.',
                    },
                    praise: '¡Cc5+!! Horquilla letal de caballo al Rey en b7 y a la Dama en e6.',
                    whyNotHint: 'Salta con tu caballo de a4 a c5 dando jaque al rey de b7 y atacando la dama de e6.',
                    hintArrow: { from: 'a4', to: 'c5', brush: 'green' },
                  },
                  {
                    acceptedUcis: ['c5e6'],
                    praise: '¡Cxe6! Combinación de atracción completada: ganas la dama por la torre.',
                    whyNotHint: 'Cobra ahora la dama negra en e6 con tu caballo.',
                    hintArrow: { from: 'c5', to: 'e6', brush: 'green' },
                  },
                ],
              },
              {
                id: 'ex-6-11-ch4',
                fen: '3r3k/pp3ppp/q4P2/6N1/8/6Q1/PPP3PP/4R1K1 w - - 0 1',
                orientation: 'w',
                prompt: '¡Despeje de línea! Tu propio caballo en g5 bloquea la columna g entre tu dama y g7. Apártalo con jaque forzado para dar mate en 2.',
                steps: [
                  {
                    acceptedUcis: ['g5f7'],
                    opponentReplyUci: 'h8g8',
                    commonMistakes: {
                      g5e4: 'Ce4 despeja la columna sin jaque y las Negras responden ...gxf6 destruyendo tu ataque de mate.',
                      f6g7: 'fxg7+ permite ...Rg8 y el peón de g7 bloquea tu propia dama impidiendo el mate inmediato.',
                    },
                    praise: '¡Cxf7+!! Despeje de columna con jaque forzado: las Negras no tienen tiempo para jugar ...gxf6.',
                    whyNotHint: 'Salta con tu caballo de g5 capturando en f7 con jaque para despejar la columna g.',
                    hintArrow: { from: 'g5', to: 'f7', brush: 'green' },
                  },
                  {
                    acceptedUcis: ['g3g7'],
                    praise: '¡Dxg7# Jaque mate! Despeje de columna ejecutado con precisión quirúrgica.',
                    whyNotHint: 'Remata capturando el peón de g7 con tu dama apoyada por el peón de f6.',
                    hintArrow: { from: 'g3', to: 'g7', brush: 'green' },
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
        summary: 'Aprende a entregar material calculado para construir redes de mate clásicas de Gran Maestro.',
        lessons: [
          {
            id: 'f-6-12-theory',
            sectionId: 'sec-12-sacrifices-smothered',
            kind: 'theory',
            title: 'Teoría 1: Mate de la coz, sacrificio griego y Mate de Anastasia',
            subtitle: 'Los tres patrones de sacrificio más icónicos de la historia del ajedrez',
            theorySteps: [
              {
                fen: '5rk1/5Npp/8/8/2Q5/8/5PPP/6K1 w - - 0 1',
                orientation: 'w',
                headline: 'El Mate de la Coz completo (Legado de Philidor)',
                explanation:
                  'Cuando tu dama y tu caballo coordinan sobre un rey encerrado en la esquina, un doble jaque prepara el legendario sacrificio de dama en g8: la torre rival queda obligada a asfixiar a su propio rey antes del remate Cf7#.',
                tip: 'Recuerda el mecanismo completo: doble jaque Ch6+ -> Rh8 -> Dg8+!! -> Txg8 -> Cf7#.',
                arrows: [
                  { from: 'f7', to: 'h6', brush: 'green' },
                  { from: 'c4', to: 'g8', brush: 'yellow' },
                ],
                highlightSquares: [
                  { square: 'g8', brush: 'red' },
                  { square: 'f7', brush: 'green' },
                ],
                demoMoves: [
                  {
                    uci: 'f7h6',
                    caption: '¡1.Ch6+! Doble jaque descubierto de caballo y dama: el rey negro está obligado a moverse a la esquina.',
                    arrows: [
                      { from: 'h6', to: 'g8', brush: 'green' },
                      { from: 'c4', to: 'g8', brush: 'green' },
                    ],
                    highlightSquares: [{ square: 'h6', brush: 'green' }],
                  },
                  {
                    uci: 'g8h8',
                    caption: '1...Rh8 es la única jugada legal (f7 está controlada por la dama blanca).',
                    arrows: [{ from: 'c4', to: 'g8', brush: 'green' }],
                    highlightSquares: [{ square: 'h8', brush: 'red' }],
                  },
                  {
                    uci: 'c4g8',
                    caption: '¡2.Dg8+!! El sacrificio de dama más famoso del ajedrez: el rey no puede comer porque el caballo de h6 defiende g8.',
                    arrows: [{ from: 'h6', to: 'g8', brush: 'blue' }],
                    highlightSquares: [{ square: 'g8', brush: 'green' }],
                  },
                  {
                    uci: 'f8g8',
                    caption: 'La torre negra está forzada a capturar en g8, encerrando por completo a su propio rey.',
                    arrows: [{ from: 'h6', to: 'f7', brush: 'green' }],
                    highlightSquares: [{ square: 'g8', brush: 'red' }],
                  },
                  {
                    uci: 'h6f7',
                    caption: '¡3.Cf7# Mate de la coz! El rey negro queda ahogado entre su torre y sus peones.',
                    highlightSquares: [
                      { square: 'f7', brush: 'green' },
                      { square: 'h8', brush: 'red' },
                    ],
                  },
                ],
              },
              {
                fen: 'r1bq1rk1/ppp2ppp/2n1p3/3pP3/3P4/3B1N2/PPP2PPP/R1BQ1RK1 w - - 0 9',
                orientation: 'w',
                headline: 'El Sacrificio Griego completo (Axh7+!)',
                explanation:
                  'Cuando el rival enroca corto SIN un caballo defensor en f6 y tú controlas e5 con un peón, el clásico sacrificio Axh7+ desnuda al rey negro y lanza una tormenta imparable con Cg5+ y Dh5.',
                tip: 'Requisitos del sacrificio griego: peón en e5, alfil en d3, caballo listo para g5 y dama libre hacia h5.',
                arrows: [
                  { from: 'd3', to: 'h7', brush: 'green' },
                  { from: 'f3', to: 'g5', brush: 'blue' },
                  { from: 'd1', to: 'h5', brush: 'yellow' },
                ],
                highlightSquares: [
                  { square: 'h7', brush: 'red' },
                  { square: 'e5', brush: 'green' },
                ],
                demoMoves: [
                  {
                    uci: 'd3h7',
                    caption: '¡1.Axh7+!! Demueles el escudo del enroque aprovechando la ausencia del caballo defensor en f6.',
                    highlightSquares: [{ square: 'h7', brush: 'green' }],
                  },
                  {
                    uci: 'g8h7',
                    caption: 'El rey negro captura el alfil y sale al descubierto en la columna h.',
                    arrows: [{ from: 'f3', to: 'g5', brush: 'green' }],
                    highlightSquares: [{ square: 'h7', brush: 'red' }],
                  },
                  {
                    uci: 'f3g5',
                    caption: '¡2.Cg5+! Jaque con ganancia de tiempo que despeja la diagonal d1-h5 para la dama blanca.',
                    arrows: [{ from: 'd1', to: 'h5', brush: 'yellow' }],
                    highlightSquares: [{ square: 'g5', brush: 'green' }],
                  },
                  {
                    uci: 'h7g8',
                    caption: 'El rey se retira a g8 intentando sobrevivir (si ...Rg6 sigue Dg4 y h4-h5 con mate rápido).',
                    arrows: [{ from: 'd1', to: 'h5', brush: 'green' }],
                  },
                  {
                    uci: 'd1h5',
                    caption: '¡3.Dh5! Amenaza Dh7# imparable: las Negras solo pueden retrasar el mate entregando su dama.',
                    arrows: [{ from: 'h5', to: 'h7', brush: 'green' }],
                    highlightSquares: [
                      { square: 'h5', brush: 'green' },
                      { square: 'h7', brush: 'red' },
                    ],
                  },
                ],
              },
              {
                fen: '5r1k/4Nppp/8/7Q/8/3R4/5PPP/6K1 w - - 0 1',
                orientation: 'w',
                headline: 'El Mate de Anastasia completo',
                explanation:
                  'Con el caballo en e7 cortando las casillas de escape g8 y g6 del rey negro en h8, sacrificar la dama en h7 abre la columna h para el remate fulminante con la torre.',
                tip: 'Caballo en e7 + columna h abierta para la torre = jaula mortal sobre el rey en la banda.',
                arrows: [
                  { from: 'h5', to: 'h7', brush: 'green' },
                  { from: 'd3', to: 'h3', brush: 'yellow' },
                ],
                highlightSquares: [
                  { square: 'g8', brush: 'blue' },
                  { square: 'g6', brush: 'blue' },
                ],
                demoMoves: [
                  {
                    uci: 'h5h7',
                    caption: '¡1.Dxh7+!! Sacrificio de dama espectacular para despejar la columna h.',
                    highlightSquares: [{ square: 'h7', brush: 'green' }],
                  },
                  {
                    uci: 'h8h7',
                    caption: 'El rey negro está completamente obligado a capturar en h7.',
                    arrows: [{ from: 'd3', to: 'h3', brush: 'green' }],
                    highlightSquares: [{ square: 'h7', brush: 'red' }],
                  },
                  {
                    uci: 'd3h3',
                    caption: '¡2.Th3# Mate de Anastasia! El caballo en e7 niega g8 y g6 y la torre cierra la columna h.',
                    highlightSquares: [
                      { square: 'h3', brush: 'green' },
                      { square: 'e7', brush: 'blue' },
                    ],
                  },
                ],
              },
            ],
          },
          {
            id: 'f-6-12-practice',
            sectionId: 'sec-12-sacrifices-smothered',
            kind: 'practice',
            title: 'Práctica 1: Remata con sacrificio clásico',
            subtitle: 'Ejecuta paso a paso el mate de la coz, la atracción y el sacrificio griego',
            exercises: [
              {
                id: 'ex-6-12-a',
                fen: 'r4rk1/pp3ppp/1q6/8/Q7/8/PP3nPP/R4RK1 b - - 0 1',
                orientation: 'b',
                prompt: '¡Mate de la coz completo con Negras en 3 jugadas! Inicia el doble jaque, sacrifica tu dama en g1 y asfixia al rey blanco.',
                steps: [
                  {
                    acceptedUcis: ['f2h3'],
                    opponentReplyUci: 'g1h1',
                    commonMistakes: {
                      f2d3: 'Cd3+ da jaque descubierto, pero desde d3 tu caballo NO defenderá g1 para sacrificar la dama.',
                      f2g4: 'Cg4+ da jaque descubierto, pero tras Rh1 tu caballo en g4 no apoya ...Dg1+ y pierdes el mate de la coz.',
                    },
                    praise: '¡...Ch3+! Doble jaque imparable que empuja al rey blanco a la esquina h1.',
                    whyNotHint: 'Salta con el caballo de f2 a h3 dando doble jaque de caballo y dama.',
                    hintArrow: { from: 'f2', to: 'h3', brush: 'green' },
                  },
                  {
                    acceptedUcis: ['b6g1'],
                    opponentReplyUci: 'f1g1',
                    commonMistakes: {
                      h3f2: 'Cf2+ sin sacrificar antes la dama permite que la torre blanca de f1 capture tu caballo (Txf2).',
                    },
                    praise: '¡...Dg1+!! Sacrificio inmortal: el rey no puede capturar por el caballo en h3 y la torre debe encerrarlo.',
                    whyNotHint: 'Sacrifica tu dama en g1 (defendida por tu caballo de h3) para forzar Txg1.',
                    hintArrow: { from: 'b6', to: 'g1', brush: 'green' },
                  },
                  {
                    acceptedUcis: ['h3f2'],
                    praise: '¡...Cf2# Mate de la coz! Dominas el patrón de Philidor con ambos colores.',
                    whyNotHint: 'Salta con tu caballo de h3 a f2 para dar jaque mate de la coz.',
                    hintArrow: { from: 'h3', to: 'f2', brush: 'green' },
                  },
                ],
              },
              {
                id: 'ex-6-12-b',
                fen: '6rk/3q1p1p/6p1/8/4N3/7R/5PPP/6K1 w - - 0 1',
                orientation: 'w',
                prompt: '¡Sacrificio de atracción + horquilla triple! Entrega la torre en h7, da el ataque triple de caballo y cobra la dama negra en 3 jugadas.',
                steps: [
                  {
                    acceptedUcis: ['h3h7'],
                    opponentReplyUci: 'h8h7',
                    commonMistakes: {
                      e4f6: '¡Peligro mortal! 1.Cf6?? NO da jaque al rey en h8 y permite 1...Dd1# ¡jaque mate en tu primera fila! Empieza con jaque forzado (Txh7+!).',
                    },
                    praise: '¡Txh7+!! El rey negro está 100% obligado a capturar en h7 y cae directo en la horquilla.',
                    whyNotHint: 'Sacrifica tu torre capturando el peón de h7 con jaque para forzar Rxh7.',
                    hintArrow: { from: 'h3', to: 'h7', brush: 'green' },
                  },
                  {
                    acceptedUcis: ['e4f6'],
                    opponentReplyUci: 'h7g7',
                    praise: '¡Cf6+!! Horquilla triple de caballo a Rey (h7), Dama (d7) y Torre (g8).',
                    whyNotHint: 'Salta con tu caballo de e4 a f6 dando jaque al rey de h7 y atacando la dama de d7.',
                    hintArrow: { from: 'e4', to: 'f6', brush: 'green' },
                  },
                  {
                    acceptedUcis: ['f6d7'],
                    praise: '¡Cxd7! Combinación completada con ganancia limpia de dama.',
                    whyNotHint: 'Cobra ahora la dama negra en d7 con tu caballo.',
                    hintArrow: { from: 'f6', to: 'd7', brush: 'green' },
                  },
                ],
              },
              {
                id: 'ex-6-12-c',
                fen: 'r1bq1rk1/pp3ppp/2nb1n2/1B1p4/3Pp3/2N1P3/PPP2PPP/R1BQ1RK1 b - - 0 10',
                orientation: 'b',
                prompt: 'Las Blancas enrocaron sin caballo en f3 y tu peón en e4 corta sus defensores. ¡Ejecuta el Sacrificio Griego con Negras en 3 jugadas!',
                steps: [
                  {
                    acceptedUcis: ['d6h2'],
                    opponentReplyUci: 'g1h2',
                    commonMistakes: {
                      f6g4: 'Cg4+ directo sin abrir antes el enroque permite h3 o Rg1 frenando tu ataque.',
                      c8g4: 'Ag4 ataca la dama pero da tiempo a las Blancas a jugar Ae2 o f3 consolidando su enroque.',
                    },
                    praise: '¡...Axh2+!! Demueles el escudo del enroque blanco y atraes al rey fuera de su refugio.',
                    whyNotHint: 'Sacrifica tu alfil de d6 capturando el peón de h2 con jaque.',
                    hintArrow: { from: 'd6', to: 'h2', brush: 'green' },
                  },
                  {
                    acceptedUcis: ['f6g4'],
                    opponentReplyUci: 'h2g1',
                    praise: '¡...Cg4+! El rey retrocede a g1 y tu alfil de c8 respalda el salto abriendo paso a tu dama.',
                    whyNotHint: 'Salta con tu caballo de f6 a g4 dando jaque y despejando el camino de tu dama hacia h4.',
                    hintArrow: { from: 'f6', to: 'g4', brush: 'green' },
                  },
                  {
                    acceptedUcis: ['d8h4'],
                    praise: '¡...Dh4! Amenaza ...Dh2# imparable: has ejecutado el Sacrificio Griego completo con Negras.',
                    whyNotHint: 'Lleva tu dama de d8 a h4 amenazando mate inmediato en h2.',
                    hintArrow: { from: 'd8', to: 'h4', brush: 'green' },
                  },
                ],
              },
            ],
          },
          {
            id: 'f-6-12-theory-2',
            sectionId: 'sec-12-sacrifices-smothered',
            kind: 'theory',
            title: 'Teoría 2: Doble sacrificio de alfil y sacrificios calculados',
            subtitle: 'Cómo demoler enroques intactos con el patrón Lasker-Bauer y verificar sacrificios',
            theorySteps: [
              {
                fen: 'r2q1rk1/pb3ppp/1p2p3/2p5/5P2/1P1BP3/PB4PP/R2Q1RK1 w - - 0 1',
                orientation: 'w',
                headline: 'El Doble Sacrificio de Alfil (Lasker – Bauer, 1889)',
                explanation:
                  'Cuando tus dos alfiles apuntan sin obstáculos sobre h7 y g7 y el rival carece de caballo en f6, puedes sacrificar AMBOS alfiles seguidos para destruir por completo la fortaleza del rey enemigo y rematar con Dama y Torre.',
                tip: 'Patrón Lasker-Bauer: Axh7+ Rxh7 Dh5+ Rg8 Axg7!! Rxg7 Dg4+ seguido de Tf3-h3.',
                arrows: [
                  { from: 'd3', to: 'h7', brush: 'green' },
                  { from: 'b2', to: 'g7', brush: 'yellow' },
                ],
                highlightSquares: [
                  { square: 'h7', brush: 'red' },
                  { square: 'g7', brush: 'red' },
                ],
                demoMoves: [
                  {
                    uci: 'd3h7',
                    caption: '¡1.Axh7+!! Primer sacrificio de alfil para arrancar el escudo del enroque.',
                    highlightSquares: [{ square: 'h7', brush: 'green' }],
                  },
                  {
                    uci: 'g8h7',
                    caption: 'El rey negro acepta el primer alfil quedando expuesto en h7.',
                    arrows: [{ from: 'd1', to: 'h5', brush: 'green' }],
                  },
                  {
                    uci: 'd1h5',
                    caption: '¡2.Dh5+! La dama entra con jaque forzando al rey a volver a g8.',
                    highlightSquares: [{ square: 'h5', brush: 'green' }],
                  },
                  {
                    uci: 'h7g8',
                    caption: 'Única jugada legal del rey negro: ahora el peón de g7 queda sin defensa suficiente.',
                    arrows: [{ from: 'b2', to: 'g7', brush: 'green' }],
                  },
                  {
                    uci: 'b2g7',
                    caption: '¡3.Axg7!! Segundo sacrificio de alfil: si ...Rxg7 sigue Dg4+ y Tf3-h3 con ataque de mate imparable.',
                    arrows: [{ from: 'f1', to: 'f3', brush: 'blue' }],
                    highlightSquares: [{ square: 'g7', brush: 'green' }],
                  },
                ],
              },
              {
                fen: '3r1rk1/5ppp/8/8/8/8/3Q1PPP/3RR1K1 w - - 0 1',
                orientation: 'w',
                headline: 'Sacrificio de dama por mate en la octava fila',
                explanation:
                  'Un sacrificio táctico es 100% seguro cuando todas las respuestas del rival son forzadas (capturas obligadas o jaques). Aquí Dxd8 sobrecarga a la torre de f8 y abre paso a Txd8#.',
                arrows: [
                  { from: 'd2', to: 'd8', brush: 'green' },
                  { from: 'd1', to: 'd8', brush: 'yellow' },
                ],
                demoMoves: [
                  {
                    uci: 'd2d8',
                    caption: '¡1.Dxd8! Sacrificio de dama totalmente calculado: obliga a la torre de f8 a abandonar su defensa.',
                    highlightSquares: [{ square: 'd8', brush: 'green' }],
                  },
                  {
                    uci: 'f8d8',
                    caption: 'Si 1...Txd8, la torre negra desaparece de f8 y tu torre de e1 controla e8.',
                    arrows: [{ from: 'd1', to: 'd8', brush: 'green' }],
                  },
                  {
                    uci: 'd1d8',
                    caption: '¡2.Txd8# Jaque mate! Respaldada por la torre en e1, la invasión en octava decide.',
                    highlightSquares: [
                      { square: 'd8', brush: 'green' },
                      { square: 'g8', brush: 'red' },
                    ],
                  },
                ],
              },
              {
                fen: 'r1bq1rk1/pppp1ppp/2n2n2/2b1p3/2B1P3/3P1N2/PPP2PPP/RNBQ1RK1 w - - 2 6',
                orientation: 'w',
                headline: 'Cuándo NO sacrificar: la regla de los atacantes',
                explanation:
                  'Nunca sacrifiques una pieza por intuición si tienes menos atacantes que defensores rivales alrededor de su rey (por ejemplo Axf7+?? contra un enroque defendido por Cf6 y Tf8). Un sacrificio sin jugadas forzadas ni piezas listas para sumarse suele regalarse gratis.',
                tip: 'Calcula siempre la mejor defensa del rival antes de soltar tu pieza.',
                highlightSquares: [
                  { square: 'f6', brush: 'blue' },
                  { square: 'f7', brush: 'yellow' },
                ],
              },
            ],
          },
          {
            id: 'f-6-12-challenge',
            sectionId: 'sec-12-sacrifices-smothered',
            kind: 'challenge',
            title: 'Desafío: Combinaciones de sacrificio de nivel maestro',
            subtitle: 'Ejecuta Anastasia, el pasillo, la ganancia de calidad y el Doble Sacrificio de Alfil',
            exercises: [
              {
                id: 'ex-6-12-ch1',
                fen: 'k1r2r2/pppN2pp/8/8/Q7/4R3/5PPP/6K1 w - - 0 1',
                orientation: 'w',
                prompt: '¡Mate de Anastasia en el flanco de dama! Tu caballo en d7 corta las salidas b8 y b6 del rey negro. Sacrifica tu dama y da mate en 2 jugadas.',
                steps: [
                  {
                    acceptedUcis: ['a4a7'],
                    opponentReplyUci: 'a8a7',
                    commonMistakes: {
                      e3a3: 'Ta3 directo permite ...a6 y pierdes el mate forzado.',
                      d7b6: 'Cb6+ permite ...cxb6 eliminando al caballo clave que cerraba la jaula.',
                    },
                    praise: '¡Dxa7+!! Sacrificio brillante de dama: el rey negro queda obligado a capturar en a7.',
                    whyNotHint: 'Sacrifica tu dama capturando el peón de a7 con jaque.',
                    hintArrow: { from: 'a4', to: 'a7', brush: 'green' },
                  },
                  {
                    acceptedUcis: ['e3a3'],
                    praise: '¡Ta3# Mate de Anastasia en la columna a! El caballo en d7 y la torre forman una jaula perfecta.',
                    whyNotHint: 'Lleva tu torre de e3 a a3 para dar jaque mate por la columna abierta.',
                    hintArrow: { from: 'e3', to: 'a3', brush: 'green' },
                  },
                ],
              },
              {
                id: 'ex-6-12-ch2',
                fen: '2rr2k1/1Q3ppp/8/8/2q5/8/5PPP/2R2RK1 b - - 0 1',
                orientation: 'b',
                prompt: 'Aprovecha la debilidad de la primera fila blanca sacrificando tu dama en c1 para rematar en 2 jugadas.',
                steps: [
                  {
                    acceptedUcis: ['c4c1'],
                    opponentReplyUci: 'f1c1',
                    commonMistakes: {
                      c4f1: 'Dxf1+ permite Txf1 y la torre blanca de c1 sigue defendiendo la primera fila.',
                      d8d1: 'Td1 no fuerza nada porque las Blancas capturan Txd1 manteniendo sus dos torres.',
                    },
                    praise: '¡...Dxc1! Obligas a la torre de f1 a abandonar su puesto dejando la primera fila indefensa.',
                    whyNotHint: 'Captura la torre blanca de c1 con tu dama para desviar a la torre de f1.',
                    hintArrow: { from: 'c4', to: 'c1', brush: 'green' },
                  },
                  {
                    acceptedUcis: ['c8c1'],
                    praise: '¡...Txc1# Jaque mate! Sacrificio de dama por mate del pasillo impecable.',
                    whyNotHint: 'Recaptura en c1 con tu torre de c8 para dar jaque mate.',
                    hintArrow: { from: 'c8', to: 'c1', brush: 'green' },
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
                      c3c7: 'Dc7 salva la dama pero deja escapar a la torre negra de f8.',
                    },
                    praise: '¡Dxf6! Eliminas primero la dama rival y destrozas su estructura de peones.',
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
              {
                id: 'ex-6-12-ch4',
                fen: 'r2q1rk1/pb1n2pp/1p1bp3/2p2p2/2P5/1P2P3/PBPNBPPP/R2Q1RK1 b - - 0 1',
                orientation: 'b',
                prompt: '¡Patrón Lasker-Bauer con Negras! Tus dos alfiles apuntan al enroque blanco sin caballo en f3. Ejecuta el Doble Sacrificio de Alfil en 3 jugadas.',
                steps: [
                  {
                    acceptedUcis: ['d6h2'],
                    opponentReplyUci: 'g1h2',
                    commonMistakes: {
                      b7g2: 'Si entregas primero ...Axg2 sin abrir h2, tras Rxg2 Dg5+ las Blancas tienen más recursos defensivos.',
                      d8h4: 'Dh4 directo sin ...Axh2+ permite f4 cerrando la diagonal b8-h2 y defendiendo todo.',
                    },
                    praise: '¡...Axh2+!! Primer sacrificio de alfil que expone al rey blanco.',
                    whyNotHint: 'Inicia el doble sacrificio capturando en h2 con tu alfil de d6.',
                    hintArrow: { from: 'd6', to: 'h2', brush: 'green' },
                  },
                  {
                    acceptedUcis: ['d8h4'],
                    opponentReplyUci: 'h2g1',
                    praise: '¡...Dh4+! Obligas al rey blanco a retroceder a g1 preparando el segundo golpe.',
                    whyNotHint: 'Da jaque con tu dama desde h4 para devolver al rey blanco a g1.',
                    hintArrow: { from: 'd8', to: 'h4', brush: 'green' },
                  },
                  {
                    acceptedUcis: ['b7g2'],
                    praise: '¡...Axg2!! Doble Sacrificio de Alfil completado: tras Rxg2 sigue ...Dg5+ y ...Tf6-h6 ganando en el acto.',
                    whyNotHint: 'Remata el patrón Lasker-Bauer sacrificando tu segundo alfil en g2.',
                    hintArrow: { from: 'b7', to: 'g2', brush: 'green' },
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
        summary: 'Las 3 reglas de oro para salir siempre con iniciativa y castigar salidas prematuras de dama.',
        lessons: [
          {
            id: 'f-7-13-theory',
            sectionId: 'sec-13-opening-principles-1',
            kind: 'theory',
            title: 'Teoría 1: Las 3 reglas universales de la apertura',
            subtitle: 'Controla el centro, desarrolla piezas menores con armonía y protege al rey',
            theorySteps: [
              {
                fen: 'rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq - 0 2',
                orientation: 'w',
                headline: '1. Ocupa el centro y desarrolla con armonía',
                explanation:
                  'El centro (e4, d4, e5, d5) es la autopista del tablero: las piezas centrales controlan más casillas y llegan rápido a ambos flancos. Observa cómo en 4 jugadas naturales se cumplen los 3 principios: centro, desarrollo y enroque.',
                tip: 'Cada jugada de apertura debería activar una pieza nueva hacia el centro o asegurar al rey.',
                highlightSquares: [
                  { square: 'e4', brush: 'green' },
                  { square: 'd4', brush: 'green' },
                  { square: 'e5', brush: 'yellow' },
                  { square: 'd5', brush: 'yellow' },
                ],
                demoMoves: [
                  {
                    uci: 'g1f3',
                    caption: '2.Cf3: desarrolla un caballo hacia el centro atacando inmediatamente el peón de e5.',
                    arrows: [{ from: 'f3', to: 'e5', brush: 'green' }],
                    highlightSquares: [{ square: 'f3', brush: 'green' }],
                  },
                  {
                    uci: 'b8c6',
                    caption: '2...Cc6: las Negras defienden e5 desarrollando a su vez una pieza menor.',
                    arrows: [{ from: 'c6', to: 'e5', brush: 'blue' }],
                  },
                  {
                    uci: 'f1c4',
                    caption: '3.Ac4: el alfil domina la gran diagonal apuntando a f7 y despeja la fila para enrocar.',
                    arrows: [{ from: 'c4', to: 'f7', brush: 'yellow' }],
                    highlightSquares: [{ square: 'c4', brush: 'green' }],
                  },
                  {
                    uci: 'f8c5',
                    caption: '3...Ac5: desarrollo simétrico activo apuntando al centro y a f2.',
                  },
                  {
                    uci: 'e1g1',
                    caption: '4.O-O: rey resguardado y torre de f1 activada en tiempo récord.',
                    highlightSquares: [
                      { square: 'g1', brush: 'green' },
                      { square: 'f1', brush: 'blue' },
                    ],
                  },
                ],
              },
              {
                fen: 'r1bqkbnr/pppp1ppp/2n5/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R b KQkq - 3 3',
                orientation: 'w',
                headline: '2. Desarrolla caballos y alfiles antes que la dama',
                explanation:
                  'Sacar la dama demasiado pronto permite al rival ganar tiempos atacándola mientras saca sus piezas menores. Prioriza caballos y alfiles y evita mover la misma pieza dos veces sin una razón táctica clara.',
                tip: 'Regla práctica: saca primero caballos, luego alfiles, enroca y después conecta tus torres.',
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
                  'Un rey atrapado en el centro cuando se abren las columnas centrales es blanco fácil de jaques y clavadas letales. En cuanto despejes el flanco de rey, enroca para proteger al rey y activar la torre de la esquina.',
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
            subtitle: 'Elige el desarrollo natural, enroca a tiempo y frena salidas tempranas de dama',
            exercises: [
              {
                id: 'ex-7-13-a',
                fen: 'rnbqkbnr/pp2pppp/3p4/8/3NP3/8/PPP2PPP/RNBQKB1R b KQkq - 0 4',
                orientation: 'b',
                prompt: 'En la Defensa Siciliana, las Blancas acaban de recapturar en d4. Desarrolla una pieza menor hacia el centro atacando directamente el peón de e4.',
                steps: [
                  {
                    acceptedUcis: ['g8f6'],
                    commonMistakes: {
                      g8h6: 'Ch6 coloca el caballo en el borde donde apenas controla casillas centrales.',
                      d8c7: 'Dc7 saca la dama antes de desarrollar tus caballos y alfiles.',
                      a7a6: 'a6 es un tiempo de peón lateral cuando puedes desarrollar con ganancia de tiempo atacando e4.',
                    },
                    praise: '¡...Cf6! Desarrollo perfecto: ocupa su mejor casilla central, ataca e4 y prepara el enroque.',
                    whyNotHint: 'Saca tu caballo del flanco de rey hacia el centro (f6) atacando directamente el peón blanco de e4.',
                    hintArrow: { from: 'g8', to: 'f6', brush: 'green' },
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
                      b1c3: 'Cc3 es jugable, pero aquí el principio prioritario es poner a salvo tu rey con O-O.',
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
                prompt: 'Las Blancas intentan el Mate Pastor con 2.Dh5. ¡Defiende e5 desarrollando con calma y luego frena Dxf7# ganando tiempos en 2 jugadas!',
                steps: [
                  {
                    acceptedUcis: ['b8c6'],
                    opponentReplyUci: 'f1c4',
                    commonMistakes: {
                      g7g6: '¡Cuidado! 2...g6?? pierde la torre de h8 tras 3.Dxe5+ jaque doble a Rey y Torre.',
                      d8e7: 'De7 defiende e5 pero encierra a tu propio alfil de f8.',
                    },
                    praise: '¡2...Cc6! Defiendes e5 desarrollando una pieza y preparas ...g6 en la siguiente jugada.',
                    whyNotHint: 'Desarrolla tu caballo del flanco de dama a c6 para defender el peón de e5.',
                    hintArrow: { from: 'b8', to: 'c6', brush: 'green' },
                  },
                  {
                    acceptedUcis: ['g7g6'],
                    commonMistakes: {
                      g8f6: '¡Peligro mortal! 3...Cf6?? permite 4.Dxf7# jaque mate inmediato.',
                    },
                    praise: '¡3...g6! Bloqueas el mate y expulsas la dama blanca ganando un tiempo valioso.',
                    whyNotHint: 'Ahora sí: empuja el peón de g7 a g6 para frenar Dxf7# y atacar a la dama.',
                    hintArrow: { from: 'g7', to: 'g6', brush: 'green' },
                  },
                ],
              },
            ],
          },
          {
            id: 'f-7-13-theory-2',
            sectionId: 'sec-13-opening-principles-1',
            kind: 'theory',
            title: 'Teoría 2: Castigo del Mate Pastor y golpe central en la apertura',
            subtitle: 'Cómo castigar salidas prematuras de dama y abrir el centro contra un rey retrasado',
            theorySteps: [
              {
                fen: 'r1bqkbnr/pppp1ppp/2n5/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR b KQkq - 3 3',
                orientation: 'b',
                headline: 'Castigo completo del Mate Pastor (3...g6 4.Df3 Cf6)',
                explanation:
                  'Contra el Mate Pastor no hay que asustarse ni defender de forma pasiva: cada amenaza blanca sobre f7 se bloquea desarrollando piezas y ganando tiempos gratis sobre la dama mal colocada.',
                tip: 'Una vez bloqueado f7 con ...g6 y ...Cf6, la dama en f3 estorba a su propio caballo de g1 y sufre ante ...Cd4.',
                arrows: [{ from: 'g7', to: 'g6', brush: 'green' }],
                highlightSquares: [{ square: 'f7', brush: 'red' }],
                demoMoves: [
                  {
                    uci: 'g7g6',
                    caption: '¡3...g6! Corta la amenaza Dxf7# y obliga a la dama blanca a gastar otro tiempo moviéndose.',
                    highlightSquares: [{ square: 'g6', brush: 'green' }],
                  },
                  {
                    uci: 'h5f3',
                    caption: 'Las Blancas insisten con 4.Df3 amenazando otra vez Dxf7#, pero bloquean la casilla natural de su caballo.',
                    arrows: [{ from: 'f3', to: 'f7', brush: 'red' }],
                  },
                  {
                    uci: 'g8f6',
                    caption: '¡4...Cf6! Desarrolla el caballo, bloquea la columna f y deja listo ...Cd4 atacando dama y c2.',
                    arrows: [{ from: 'c6', to: 'd4', brush: 'blue' }],
                    highlightSquares: [{ square: 'f6', brush: 'green' }],
                  },
                  {
                    uci: 'g1e2',
                    caption: 'Las Blancas quedan pasivas y desconectadas mientras las Negras enrocan con ventaja clara.',
                    highlightSquares: [{ square: 'e2', brush: 'yellow' }],
                  },
                ],
              },
              {
                fen: 'r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/2P2N2/PP1P1PPP/RNBQK2R w KQkq - 1 5',
                orientation: 'w',
                headline: 'Apertura central contra rey en e8 (d4 exd4 cxd4 Ab4+)',
                explanation:
                  'En la Apertura Italiana clásica, preparar c3 y golpear con d4 busca construir un centro ideal e4-d4 ganando tiempos sobre el alfil de c5 y abriendo columnas centrales antes de que el rival enroque.',
                tip: 'Regla de oro de Steinitz: «Contra un ataque de flanco o un rey sin enrocar, golpea en el centro».',
                arrows: [{ from: 'd2', to: 'd4', brush: 'green' }],
                highlightSquares: [{ square: 'e8', brush: 'red' }],
                demoMoves: [
                  {
                    uci: 'd2d4',
                    caption: '¡5.d4! Golpe central temático: gana espacio, ataca el alfil de c5 y abre líneas hacia e8.',
                    arrows: [{ from: 'd4', to: 'c5', brush: 'green' }],
                    highlightSquares: [{ square: 'd4', brush: 'green' }],
                  },
                  {
                    uci: 'e5d4',
                    caption: 'Las Negras capturan para no ceder el centro sin lucha.',
                    arrows: [{ from: 'c3', to: 'd4', brush: 'green' }],
                  },
                  {
                    uci: 'c3d4',
                    caption: '¡6.cxd4! Centro clásico de peones e4-d4 atacando otra vez al alfil de c5 con ganancia de tiempo.',
                    highlightSquares: [
                      { square: 'd4', brush: 'green' },
                      { square: 'e4', brush: 'green' },
                    ],
                  },
                  {
                    uci: 'c5b4',
                    caption: '6...Ab4+: contraataque táctico obligatorio de las Negras para salvar el alfil con jaque y evitar el derrumbe.',
                    highlightSquares: [{ square: 'b4', brush: 'yellow' }],
                  },
                ],
              },
              {
                fen: 'rnbqk2r/ppp2ppp/3p1n2/2b1p3/2B1P3/2NP1N2/PPP2PPP/R1BQ1RK1 b kq - 0 6',
                orientation: 'w',
                headline: 'No muevas peones de flanco sin necesidad',
                explanation:
                  'Jugar demasiados movimientos de peón (a3, h3, a6, h6) antes de sacar tus piezas menores regala tiempos valiosos de iniciativa. Saca primero tus caballos y alfiles, enroca y solo entonces ajusta tus peones laterales.',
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
            title: 'Desafío: Castiga errores clásicos de apertura',
            subtitle: 'Refuta el Mate Pastor, castiga la Defensa Damiano y conquista el centro',
            exercises: [
              {
                id: 'ex-7-13-ch1',
                fen: 'rnb1k1nr/pppp1ppp/8/2b1p3/2B1P2q/2N5/PPPP1PPP/R1BQK1NR w KQkq - 4 4',
                orientation: 'w',
                prompt: 'Las Negras intentan el Mate Pastor con 3...Dh4 amenazando ...Dxf2#. ¡Refútalo completo en 3 jugadas frenando el mate y contraatacando sobre la dama!',
                steps: [
                  {
                    acceptedUcis: ['g2g3'],
                    opponentReplyUci: 'h4f6',
                    commonMistakes: {
                      g1f3: '¡Error mortal! 4.Cf3?? permite 4...Dxf2# jaque mate inmediato.',
                      d1e2: 'De2 frena el mate pero es pasiva y no castiga a la dama negra mal situada.',
                    },
                    praise: '¡4.g3! Bloqueas el mate y obligas a la dama negra a perder otro tiempo.',
                    whyNotHint: 'Ataca a la dama negra en h4 con tu peón de g2 para cerrar la amenaza sobre f2.',
                    hintArrow: { from: 'g2', to: 'g3', brush: 'green' },
                  },
                  {
                    acceptedUcis: ['g1f3'],
                    opponentReplyUci: 'd7d6',
                    praise: '¡5.Cf3! Bloqueas la columna f y desarrollas con total solidez.',
                    whyNotHint: 'Desarrolla tu caballo de g1 a f3 tapando el ataque de ...Df6 sobre f2.',
                    hintArrow: { from: 'g1', to: 'f3', brush: 'green' },
                  },
                  {
                    acceptedUcis: ['c3d5'],
                    commonMistakes: {
                      d2d3: 'd3 es sólida, pero 6.Cd5! aprovecha tácticamente la mala casilla de la dama atacando Df6 y c7 a la vez.',
                    },
                    praise: '¡6.Cd5! Castigo magistral: atacas a la dama negra y amenazas Cxc7+ horquilla a Rey y Torre.',
                    whyNotHint: 'Salta con tu caballo de c3 a d5 atacando la dama de f6 y amenazando la horquilla en c7.',
                    hintArrow: { from: 'c3', to: 'd5', brush: 'green' },
                  },
                ],
              },
              {
                id: 'ex-7-13-ch2',
                fen: 'rnbqkbnr/pppp2pp/5p2/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 0 3',
                orientation: 'w',
                prompt: '¡Castigo de la Defensa Damiano (2...f6??)! Las Negras debilitaron la diagonal e8-h5. Ejecuta la refutación táctica clásica en 3 jugadas.',
                steps: [
                  {
                    acceptedUcis: ['f3e5'],
                    opponentReplyUci: 'f6e5',
                    commonMistakes: {
                      f1c4: 'Ac4 desarrolla, pero deja escapar el golpe ganador 3.Cxe5!! que castiga de inmediato la debilidad de f6.',
                      d2d4: 'd4 es sólida, pero 3.Cxe5!! gana material decisivo al instante.',
                    },
                    praise: '¡3.Cxe5!! Sacrificio temático que castiga 2...f6?? aprovechando que la diagonal e8-h5 quedó abierta.',
                    whyNotHint: 'Sacrifica tu caballo capturando el peón central negro en e5.',
                    hintArrow: { from: 'f3', to: 'e5', brush: 'green' },
                  },
                  {
                    acceptedUcis: ['d1h5'],
                    opponentReplyUci: 'g7g6',
                    praise: '¡4.Dh5+! Si el rey se mueve a e7 llega Dxe5+ con mate rápido; con ...g6 cae la torre de h8.',
                    whyNotHint: 'Lanza tu dama a h5 dando jaque al rey negro por la diagonal debilitada.',
                    hintArrow: { from: 'd1', to: 'h5', brush: 'green' },
                  },
                  {
                    acceptedUcis: ['h5e5'],
                    praise: '¡5.Dxe5+! Jaque doble al Rey en e8 y a la Torre en h8: has refutado la Defensa Damiano como un maestro.',
                    whyNotHint: 'Captura el peón de e5 con tu dama dando jaque y atacando la torre de h8 a la vez.',
                    hintArrow: { from: 'h5', to: 'e5', brush: 'green' },
                  },
                ],
              },
              {
                id: 'ex-7-13-ch3',
                fen: 'r1bqk1nr/pppp1ppp/2n5/2b1p3/2B1P3/5N2/PPPP1PPP/RNBQ1RK1 b kq - 5 4',
                orientation: 'b',
                prompt: 'Las Blancas ya enrocaron. Desarrolla tu última pieza menor del flanco de rey atacando e4 y completa tu propio enroque en 2 jugadas.',
                steps: [
                  {
                    acceptedUcis: ['g8f6'],
                    opponentReplyUci: 'd2d3',
                    commonMistakes: {
                      d7d6: 'd6 es sólida pero pasiva: desarrollar primero el caballo a f6 ataca e4 y prepara el enroque inmediato.',
                    },
                    praise: '¡4...Cf6! Contraatacas e4, ocupas el centro y despejas tu flanco de rey.',
                    whyNotHint: 'Saca tu caballo de g8 a su casilla natural f6 atacando el peón blanco de e4.',
                    hintArrow: { from: 'g8', to: 'f6', brush: 'green' },
                  },
                  {
                    acceptedUcis: ['e8g8'],
                    praise: '¡5...O-O! Rey seguro y desarrollo totalmente equilibrado.',
                    whyNotHint: 'Pon tu rey a salvo enrocando en corto (e8-g8).',
                    hintArrow: { from: 'e8', to: 'g8', brush: 'green' },
                  },
                ],
              },
              {
                id: 'ex-7-13-ch4',
                fen: 'r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/2P2N2/PP1P1PPP/RNBQ1RK1 w kq - 2 6',
                orientation: 'w',
                prompt: 'Ya estás enrocado y tienes c3 preparado mientras el rey negro sigue en e8. ¡Conquista el centro clásico en 2 jugadas!',
                steps: [
                  {
                    acceptedUcis: ['d2d4'],
                    opponentReplyUci: 'e5d4',
                    commonMistakes: {
                      d2d3: 'd3 es demasiado tímida cuando tienes c3 listo y el rey negro aún no enrocó.',
                      f1e1: 'Te1 es útil, pero permite ...O-O antes de golpear el centro con d4.',
                    },
                    praise: '¡d4! Golpeas el centro ganando tiempo sobre el alfil de c5.',
                    whyNotHint: 'Avanza tu peón de d2 hasta d4 apoyado por c3.',
                    hintArrow: { from: 'd2', to: 'd4', brush: 'green' },
                  },
                  {
                    acceptedUcis: ['c3d4'],
                    praise: '¡cxd4! Centro ideal de peones e4-d4 y fuerte iniciativa contra el rey negro.',
                    whyNotHint: 'Recaptura en d4 con tu peón de c3 para consolidar tu centro e4-d4.',
                    hintArrow: { from: 'c3', to: 'd4', brush: 'green' },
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
        summary: 'Conecta tus torres, aprovecha columnas abiertas y entiende el sacrificio de peón por iniciativa.',
        lessons: [
          {
            id: 'f-7-14-theory',
            sectionId: 'sec-14-opening-principles-2',
            kind: 'theory',
            title: 'Teoría 1: Conectar torres y dominar columnas abiertas',
            subtitle: 'El puente estratégico entre apertura y medio juego',
            theorySteps: [
              {
                fen: 'r1b2rk1/ppp2ppp/2np1n2/2b1p3/2B1P3/2NP1N2/PPP1QPPP/R1B2RK1 w - - 4 8',
                orientation: 'w',
                headline: 'La Dama en segunda fila conecta las torres',
                explanation:
                  'En lugar de lanzar la dama a aventuras solitarias, situarla en e2, d2 o c2 despeja la primera fila para que tus dos torres se comuniquen y entren en las columnas abiertas centrales.',
                arrows: [
                  { from: 'c1', to: 'e3', brush: 'green' },
                  { from: 'a1', to: 'd1', brush: 'blue' },
                ],
                highlightSquares: [{ square: 'e2', brush: 'blue' }],
                demoMoves: [
                  {
                    uci: 'c1e3',
                    caption: '8.Ae3: sale la última pieza menor, disputa la diagonal del alfil negro y conecta ambas torres.',
                    highlightSquares: [{ square: 'e3', brush: 'green' }],
                  },
                  {
                    uci: 'c5e3',
                    caption: 'Si las Negras cambian alfiles en e3, te regalan la columna f abierta.',
                    arrows: [{ from: 'f2', to: 'e3', brush: 'green' }],
                  },
                  {
                    uci: 'f2e3',
                    caption: '9.fxe3: refuerzas la casilla central d4 y activas al instante la torre de f1.',
                    arrows: [{ from: 'f1', to: 'f7', brush: 'blue' }],
                    highlightSquares: [{ square: 'f1', brush: 'green' }],
                  },
                  {
                    uci: 'c8e6',
                    caption: 'Las Blancas quedan con torres conectadas, columna f semiabierta y centro sólido.',
                  },
                ],
              },
              {
                fen: 'r1b1k2r/ppp2ppp/2n1qn2/2b5/8/2N2N2/PPP2PPP/R1BQ1RK1 w kq - 2 9',
                orientation: 'w',
                headline: 'Torres a columnas abiertas: castigo a un rey en e8',
                explanation:
                  'Una columna abierta (sin peones) es la casa natural de tus torres. Cuando ya enrocaste y tu rival dejó al rey en e8 detrás de su dama, llevar la torre a e1 decide la partida de inmediato.',
                arrows: [{ from: 'f1', to: 'e1', brush: 'green' }],
                highlightSquares: [
                  { square: 'e6', brush: 'red' },
                  { square: 'e8', brush: 'red' },
                ],
                demoMoves: [
                  {
                    uci: 'f1e1',
                    caption: '¡9.Te1! La torre ocupa la columna abierta clavando mortalmente a la dama negra contra su rey.',
                    arrows: [{ from: 'e1', to: 'e8', brush: 'green' }],
                    highlightSquares: [{ square: 'e1', brush: 'green' }],
                  },
                  {
                    uci: 'e8g8',
                    caption: 'Las Negras intentan salvar al rey enrocando tarde, pero la dama en e6 sigue atrapada.',
                    arrows: [{ from: 'e1', to: 'e6', brush: 'green' }],
                  },
                  {
                    uci: 'e1e6',
                    caption: '¡10.Txe6! Ganas la dama negra por la torre gracias a enrocar primero.',
                    highlightSquares: [{ square: 'e6', brush: 'green' }],
                  },
                  {
                    uci: 'f7e6',
                    caption: 'El retraso en el enroque costó la dama y la partida.',
                  },
                ],
              },
              {
                fen: 'r1bqk2r/ppp2ppp/2n2n2/2b1p3/2B1P3/2P2N2/PP1P1PPP/RNBQ1RK1 w kq - 1 6',
                orientation: 'w',
                headline: 'Abre el centro cuando el rival deja su rey en e8',
                explanation:
                  'Si ya estás enrocado y tu rival aún tiene el rey en el centro, busca abrir columnas centrales (con d4 o e5) para que tus torres en e1 o d1 ataquen directamente al rey enemigo antes de que pueda escapar.',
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
            subtitle: 'Activa la torre en la columna abierta y completa el desarrollo con precisión',
            exercises: [
              {
                id: 'ex-7-14-a',
                fen: 'r1bqk2r/ppp2ppp/2n2n2/2b5/8/5N2/PPP2PPP/RNBQR1K1 w kq - 0 8',
                orientation: 'w',
                prompt: 'Las Negras no se han enrocado y las columnas centrales están abiertas. Cambia damas privándoles del enroque y luego desarrolla activamente en 2 jugadas.',
                steps: [
                  {
                    acceptedUcis: ['d1d8'],
                    opponentReplyUci: 'e8d8',
                    commonMistakes: {
                      b1c3: 'Cc3 desarrolla, pero permite a las Negras enrocar (O-O) y poner su rey a salvo.',
                    },
                    praise: '¡Dxd8+! Obligas al rey negro a moverse perdiendo para siempre el derecho a enrocar.',
                    whyNotHint: 'Mira la columna d abierta: captura la dama en d8 para quitarle el enroque al rey negro.',
                    hintArrow: { from: 'd1', to: 'd8', brush: 'green' },
                  },
                  {
                    acceptedUcis: ['b1c3', 'c1g5', 'c1f4', 'c1e3'],
                    praise: '¡Excelente desarrollo! Tus piezas salen rápido mientras el rey negro quedó atrapado en el centro.',
                    whyNotHint: 'Desarrolla una pieza menor del flanco de dama (Cc3, Ag5, Af4 o Ae3) aprovechando tu ventaja de actividad.',
                    hintArrow: { from: 'c1', to: 'g5', brush: 'green' },
                  },
                ],
              },
              {
                id: 'ex-7-14-b',
                fen: 'r1bq1rk1/ppp2ppp/2np1n2/8/1bB5/2N1QN2/PPP2PPP/R1B1K2R b KQ - 2 9',
                orientation: 'b',
                prompt: 'La dama blanca salió demasiado pronto a e3 delante de su propio rey sin enrocar en e1. ¡Clávala por la columna abierta y cóbrala en 2 jugadas!',
                steps: [
                  {
                    acceptedUcis: ['f8e8'],
                    opponentReplyUci: 'e1g1',
                    commonMistakes: {
                      c8g4: 'Ag4 desarrolla, pero deja escapar la clavada inmediata y ganadora con ...Te8!.',
                      f6g4: 'Cg4 ataca la dama pero permite De2 escapando limpiamente de la clavada.',
                    },
                    praise: '¡...Te8! La torre en columna abierta clava a la dama blanca contra su propio rey en e1.',
                    whyNotHint: 'Lleva tu torre de f8 a la columna abierta e8 apuntando directamente a la dama blanca en e3.',
                    hintArrow: { from: 'f8', to: 'e8', brush: 'green' },
                  },
                  {
                    acceptedUcis: ['e8e3'],
                    praise: '¡...Txe3! Ganas la dama blanca por la torre gracias a dominar la columna abierta.',
                    whyNotHint: 'Captura la dama blanca atrapada en e3 con tu torre.',
                    hintArrow: { from: 'e8', to: 'e3', brush: 'green' },
                  },
                ],
              },
              {
                id: 'ex-7-14-c',
                fen: 'r1bq1rk1/pp2bppp/2n1pn2/3p4/2PP1B2/2N1PN2/PP2BPPP/R2Q1RK1 w - - 4 9',
                orientation: 'w',
                prompt: 'Ya sacaste tus 4 piezas menores y enrocaste. Solo falta mover tu dama a la segunda fila (Dc2 o Dd2) para conectar definitivamente tus dos torres.',
                steps: [
                  {
                    acceptedUcis: ['d1c2', 'd1d2'],
                    commonMistakes: {
                      a2a3: 'a3 es un movimiento lento de peón lateral cuando puedes conectar tus torres al instante con la dama.',
                      h2h3: 'h3 retrasa la conexión de tus torres; activa primero tu dama a c2 o d2.',
                    },
                    praise: '¡Desarrollo completado! Tu dama entra en segunda fila y tus dos torres quedan perfectamente conectadas.',
                    whyNotHint: 'Lleva tu dama de d1 a c2 o d2 para despejar la primera fila y conectar tus torres.',
                    hintArrow: { from: 'd1', to: 'c2', brush: 'green' },
                  },
                ],
              },
            ],
          },
          {
            id: 'f-7-14-theory-2',
            sectionId: 'sec-14-opening-principles-2',
            kind: 'theory',
            title: 'Teoría 2: Sacrificio de peón por iniciativa y transición al medio juego',
            subtitle: 'Cuándo merece la pena entregar un peón por tiempos de desarrollo y columnas abiertas',
            theorySteps: [
              {
                fen: 'r1bqk1nr/pppp1ppp/2n5/2b5/2BpP3/5N2/PPP2PPP/RNBQK2R w KQkq - 2 5',
                orientation: 'w',
                headline: 'Sacrificio de peón por iniciativa y columna abierta (Gambito)',
                explanation:
                  'En aperturas abiertas (como el Gambito Escocés o el Gambito Evans), sacrificar 1 peón con c3 permite acelerar el desarrollo en 2 o 3 tiempos, abrir columnas centrales y enrocar antes de que el rival organice su defensa.',
                tip: 'Un peón sacrificado en apertura se compensa de sobra si te da 3 tiempos de ventaja en desarrollo y líneas abiertas contra un rey en e8.',
                arrows: [
                  { from: 'c2', to: 'c3', brush: 'green' },
                  { from: 'b1', to: 'c3', brush: 'blue' },
                ],
                highlightSquares: [{ square: 'c3', brush: 'green' }],
                demoMoves: [
                  {
                    uci: 'c2c3',
                    caption: '¡5.c3! Ofreces un peón para despejar c3 para el caballo y abrir las columnas centrales.',
                    highlightSquares: [{ square: 'c3', brush: 'green' }],
                  },
                  {
                    uci: 'd4c3',
                    caption: 'Las Negras son avaras y capturan 5...dxc3, perdiendo otro tiempo vital sin sacar piezas.',
                    arrows: [{ from: 'b1', to: 'c3', brush: 'green' }],
                  },
                  {
                    uci: 'b1c3',
                    caption: '6.Cxc3: ahora tienes tres piezas activas apuntando al centro y el enroque listo.',
                    highlightSquares: [
                      { square: 'c3', brush: 'green' },
                      { square: 'c4', brush: 'green' },
                      { square: 'f3', brush: 'green' },
                    ],
                  },
                  {
                    uci: 'd7d6',
                    caption: 'Las Negras intentan abrir paso a su alfil, pero aún les faltan varias jugadas para enrocar.',
                    arrows: [{ from: 'e1', to: 'g1', brush: 'green' }],
                  },
                  {
                    uci: 'e1g1',
                    caption: '¡7.O-O! Iniciativa abrumadora: las torres blancas entrarán por e1 y d1 contra un rey atrasado.',
                    highlightSquares: [{ square: 'g1', brush: 'green' }],
                  },
                ],
              },
              {
                fen: 'r1b1k2r/ppp2ppp/2n2n2/2b5/4P3/2N2N2/PPP2PPP/R1BQR1K1 w kq - 0 9',
                orientation: 'w',
                headline: 'Avanzar peones centrales para desalojar defensores',
                explanation:
                  'Cuando tus torres ya apuntan al centro y el rey rival sigue en e8, un empuje dinámico como e5 desaloja al caballo defensor de f6, descoordina al rival y abre la columna e.',
                arrows: [{ from: 'e4', to: 'e5', brush: 'green' }],
                demoMoves: [
                  {
                    uci: 'e4e5',
                    caption: '¡e5! Golpe central con ganancia de tiempo que expulsa al caballo negro de su mejor casilla.',
                    highlightSquares: [{ square: 'e5', brush: 'green' }],
                  },
                  {
                    uci: 'f6g4',
                    caption: 'El caballo salta a g4 buscando contrajuego sobre f2, dejando indefenso el centro.',
                    arrows: [{ from: 'c3', to: 'e4', brush: 'green' }],
                  },
                  {
                    uci: 'c3e4',
                    caption: '¡Ce4! Defiende indirectamente f2, ataca el alfil de c5 y domina el tablero.',
                    arrows: [{ from: 'e4', to: 'c5', brush: 'yellow' }],
                    highlightSquares: [{ square: 'e4', brush: 'green' }],
                  },
                  {
                    uci: 'c5b6',
                    caption: 'Las Negras se repliegan mientras las Blancas disfrutan de clara ventaja de espacio e iniciativa.',
                  },
                ],
              },
              {
                fen: 'r1bq1rk1/pp2bppp/2n1pn2/2pp4/3P4/2NBPN2/PPP2PPP/R1BQ1RK1 w - - 4 7',
                orientation: 'w',
                headline: 'La apertura termina cuando tus torres están conectadas',
                explanation:
                  'Puedes dar por terminada la apertura en cuanto cumples los 4 hitos: centro disputado, piezas menores fuera, rey enrocado y torres conectadas. A partir de ahí comienza la estrategia de medio juego.',
                tip: 'Antes de lanzar un ataque en el flanco, comprueba que todas tus piezas —incluidas ambas torres— participan en el juego.',
              },
            ],
          },
          {
            id: 'f-7-14-challenge',
            sectionId: 'sec-14-opening-principles-2',
            kind: 'challenge',
            title: 'Desafío: Transición perfecta y castigo a la avaricia',
            subtitle: 'Abre el centro, centraliza piezas y castiga la captura de peones envenenados',
            exercises: [
              {
                id: 'ex-7-14-ch1',
                fen: 'r1bqk2r/pp2bpp1/2n1pn1p/1B1p4/3P4/2P1PN2/PP1N1PPP/R1BQR1K1 w kq - 0 9',
                orientation: 'w',
                prompt: 'Ya estás enrocado con Te1 frente al rey negro sin enrocar en e8. ¡Abre el centro con e4 y centraliza tu pieza en 2 jugadas!',
                steps: [
                  {
                    acceptedUcis: ['e3e4'],
                    opponentReplyUci: 'd5e4',
                    commonMistakes: {
                      b5c6: 'Axc6+ regala tu buen alfil de casillas claras sin abrir líneas hacia el rey negro en e8.',
                      b2b3: 'b3 es demasiado lenta cuando el rey negro sigue atrapado en el centro.',
                    },
                    praise: '¡e4! Golpeas el centro abriendo la columna e contra el rey negro en e8.',
                    whyNotHint: 'Empuja tu peón de e3 a e4 respaldado por tu caballo de d2 y tu torre de e1.',
                    hintArrow: { from: 'e3', to: 'e4', brush: 'green' },
                  },
                  {
                    acceptedUcis: ['d2e4'],
                    praise: '¡Cxe4! Piezas centralizadas y columnas centrales abiertas contra el rey negro.',
                    whyNotHint: 'Recaptura en e4 con tu caballo de d2.',
                    hintArrow: { from: 'd2', to: 'e4', brush: 'green' },
                  },
                ],
              },
              {
                id: 'ex-7-14-ch2',
                fen: 'r1bqk2r/ppp1bppp/2np1n2/8/2BPP3/2N2N2/PPP2PPP/R1BQR1K1 w kq - 0 8',
                orientation: 'w',
                prompt: 'Tienes centro ideal d4-e4 y Te1 frente al rey negro en e8. ¡Avanza tus peones centrales para desalojar ambos caballos negros en 2 jugadas!',
                steps: [
                  {
                    acceptedUcis: ['d4d5'],
                    opponentReplyUci: 'c6b8',
                    commonMistakes: {
                      c1e3: 'Ae3 desarrolla, pero permite ...O-O y pierdes el impulso explosivo del avance central d5.',
                      c1g5: 'Ag5 también permite ...O-O antes de que desalojes los caballos negros.',
                    },
                    praise: '¡d5! Expulsas al caballo de c6 con enorme ganancia de espacio y tiempo.',
                    whyNotHint: 'Empuja tu peón central de d4 a d5 atacando al caballo negro de c6.',
                    hintArrow: { from: 'd4', to: 'd5', brush: 'green' },
                  },
                  {
                    acceptedUcis: ['e4e5'],
                    commonMistakes: {
                      c1e3: 'Ae3 da tiempo a las Negras a enrocar; continúa el asalto central con e5!.',
                    },
                    praise: '¡e5! Desalojas también al caballo de f6 y rompes el centro contra el rey en e8.',
                    whyNotHint: 'Empuja ahora tu peón de e4 a e5 atacando al caballo de f6.',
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
                    commonMistakes: {
                      h2h3: 'h3 no es mala, pero antes de jugadas de peón conviene activar tu torre dormida de a1.',
                    },
                    praise: '¡Excelente coordinación! Todas tus piezas están activas y listas para el medio juego.',
                    whyNotHint: 'Centraliza tu torre de a1 llevándola a d1 o e1.',
                    hintArrow: { from: 'a1', to: 'e1', brush: 'green' },
                  },
                ],
              },
              {
                id: 'ex-7-14-ch4',
                fen: 'r1bqk1nr/pppp1ppp/2n5/2b5/2B1P3/2p2N2/PP3PPP/RNBQK2R w KQkq - 0 6',
                orientation: 'w',
                prompt: '¡Trampa clásica del Gambito Escocés! Las Negras fueron avaras capturando 5...dxc3?. Castiga al rey negro en e8 con el golpe táctico en 3 jugadas.',
                steps: [
                  {
                    acceptedUcis: ['c4f7'],
                    opponentReplyUci: 'e8f7',
                    commonMistakes: {
                      b1c3: 'Cxc3 es perfectamente jugable, pero aquí tienes un castigo táctico inmediato con 6.Axf7+!! que desnuda al rey negro.',
                    },
                    praise: '¡6.Axf7+!! Sacrificio temático que atrae al rey negro y prepara un ataque doble de dama.',
                    whyNotHint: 'Sacrifica tu alfil de c4 capturando el punto débil f7 con jaque.',
                    hintArrow: { from: 'c4', to: 'f7', brush: 'green' },
                  },
                  {
                    acceptedUcis: ['d1d5'],
                    opponentReplyUci: 'f7f8',
                    praise: '¡7.Dd5+! Jaque doble al Rey en f7 y al Alfil indefenso en c5.',
                    whyNotHint: 'Lleva tu dama de d1 a d5 dando jaque al rey de f7 y atacando el alfil de c5.',
                    hintArrow: { from: 'd1', to: 'd5', brush: 'green' },
                  },
                  {
                    acceptedUcis: ['d5c5'],
                    praise: '¡8.Dxc5+! Recuperas el alfil con jaque, privas de enroque al rey negro y dominas la partida.',
                    whyNotHint: 'Captura el alfil negro de c5 con tu dama dando jaque.',
                    hintArrow: { from: 'd5', to: 'c5', brush: 'green' },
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
        summary: 'Lee el esqueleto de peones para ejecutar rupturas dinámicas, bloqueos y carreras de peones pasados.',
        lessons: [
          {
            id: 'f-8-15-theory',
            sectionId: 'sec-15-pawn-weaknesses',
            kind: 'theory',
            title: 'Teoría 1: Peón Dama Aislado, bloqueo y agujero del peón retrasado',
            subtitle: 'Los peones no retroceden: cada estructura dicta planes opuestos para ambos bandos',
            theorySteps: [
              {
                fen: 'r4rk1/pp1nbppp/1q2pn2/6B1/3P4/2NB1N2/PP3PPP/R2QR1K1 w - - 0 12',
                orientation: 'w',
                headline: 'Ruptura del Peón Dama Aislado (d4-d5 abriendo líneas)',
                explanation:
                  'Un Peón Dama Aislado (d4) puede ser débil en el final, pero en el medio juego te da espacio, columnas abiertas y el golpe temático d4-d5! para abrir de golpe el centro sobre las piezas rivales mal coordinadas.',
                tip: 'Con Peón Dama Aislado: evita cambios masivos, activa tus piezas y busca la ruptura liberadora d4-d5.',
                arrows: [
                  { from: 'd4', to: 'd5', brush: 'green' },
                  { from: 'e1', to: 'e7', brush: 'yellow' },
                ],
                highlightSquares: [
                  { square: 'd4', brush: 'green' },
                  { square: 'e7', brush: 'red' },
                ],
                demoMoves: [
                  {
                    uci: 'd4d5',
                    caption: '¡d5! La ruptura clásica del Peón Dama Aislado: abre el centro y explota la columna e.',
                    arrows: [{ from: 'e1', to: 'e7', brush: 'yellow' }],
                    highlightSquares: [{ square: 'd5', brush: 'green' }],
                  },
                  {
                    uci: 'e6d5',
                    caption: 'Si las Negras aceptan con ...exd5, la columna e se abre por completo dejando expuesto al alfil de e7.',
                    arrows: [{ from: 'e1', to: 'e7', brush: 'green' }],
                    highlightSquares: [{ square: 'e7', brush: 'red' }],
                  },
                  {
                    uci: 'e1e7',
                    caption: '¡Txe7! La ruptura d4-d5 transformó tu peón aislado en una ganancia táctica inmediata.',
                    highlightSquares: [{ square: 'e7', brush: 'green' }],
                  },
                ],
              },
              {
                fen: '3r2k1/pp3ppp/4n3/3p4/8/5N2/PP3PPP/3R2K1 w - - 0 1',
                orientation: 'w',
                headline: 'Cómo luchar CONTRA un Peón Aislado: el bloqueo',
                explanation:
                  'Si es tu rival quien tiene el peón aislado (d5), tu plan es exactamente el opuesto: ocupa la casilla fija delante de él (d4) con un caballo para impedir ...d4, cambia piezas y ataca el peón en el final.',
                tip: 'Contra un peón aislado: bloquea la casilla delante de él, cambia damas y atácalo en el final.',
                arrows: [
                  { from: 'f3', to: 'd4', brush: 'green' },
                  { from: 'd1', to: 'd5', brush: 'yellow' },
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
                fen: '2rr2k1/pp3ppp/3p4/4p3/4P3/2N5/PP3PPP/2RR2K1 w - - 0 1',
                orientation: 'w',
                headline: 'El Peón Retrasado y su agujero eterno delante',
                explanation:
                  'El peón negro de d6 quedó detrás de sus vecinos y no puede avanzar con seguridad. Más importante aún: la casilla d5 delante de él es un puesto avanzado eterno desde donde tu caballo asfixia toda la posición.',
                arrows: [{ from: 'c3', to: 'd5', brush: 'green' }],
                highlightSquares: [
                  { square: 'd6', brush: 'red' },
                  { square: 'd5', brush: 'green' },
                ],
                demoMoves: [
                  {
                    uci: 'c3d5',
                    caption: '¡Cd5! Ocupas el agujero eterno delante del peón retrasado d6 y amenazas Ce7+ doble.',
                    arrows: [{ from: 'd5', to: 'e7', brush: 'yellow' }],
                    highlightSquares: [{ square: 'd5', brush: 'green' }],
                  },
                  {
                    uci: 'g8f8',
                    caption: 'El rey negro se ve obligado a defender e7 pasivamente.',
                    arrows: [{ from: 'c1', to: 'c8', brush: 'green' }],
                  },
                  {
                    uci: 'c1c8',
                    caption: 'Txc8: simplificas torres manteniendo un caballo monstruoso en d5 contra un peón crónico en d6.',
                    highlightSquares: [{ square: 'd6', brush: 'red' }],
                  },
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
                prompt: 'El peón negro de d5 está aislado y sin defensa. Captúralo ganando material limpio sin dejar mate en tu primera fila.',
                steps: [
                  {
                    acceptedUcis: ['c3d5'],
                    commonMistakes: {
                      d1d5: '¡Peligro mortal! Si mueves la torre de d1, abandonas la primera fila y Te1# es jaque mate.',
                    },
                    praise: '¡Cxd5! Capturas el peón aislado central manteniendo tu torre vigilando la primera fila.',
                    whyNotHint: 'Captura el peón aislado de d5 con el caballo, manteniendo tu torre protegiendo e1.',
                    hintArrow: { from: 'c3', to: 'd5', brush: 'green' },
                  },
                ],
              },
              {
                id: 'ex-8-15-b',
                fen: '8/5pk1/6p1/P6p/8/8/5PPP/6K1 w - - 0 1',
                orientation: 'w',
                prompt: 'Tienes un peón pasado alejado en a5 mientras el rey negro está lejos. ¡Empújalo sin dudar en 2 pasos hacia la coronación!',
                steps: [
                  {
                    acceptedUcis: ['a5a6'],
                    opponentReplyUci: 'g7f6',
                    commonMistakes: {
                      g1f1: 'Mover el rey pierde un tiempo vital y permite al rey negro entrar en el cuadrado del peón de a5.',
                    },
                    praise: '¡a6! Tu peón pasado ya está fuera del cuadrado del rey negro.',
                    whyNotHint: 'Empuja tu peón pasado de la columna a antes de que el rey negro pueda acercarse.',
                    hintArrow: { from: 'a5', to: 'a6', brush: 'green' },
                  },
                  {
                    acceptedUcis: ['a6a7'],
                    praise: '¡a7! Coronación imparable en a8 en la siguiente jugada.',
                    whyNotHint: 'Sigue empujando tu peón pasado hasta a7.',
                    hintArrow: { from: 'a6', to: 'a7', brush: 'green' },
                  },
                ],
              },
              {
                id: 'ex-8-15-c',
                fen: '3r2k1/pp3ppp/5n2/8/3P4/4B3/PP3PPP/3R2K1 b - - 0 22',
                orientation: 'b',
                prompt: 'El peón blanco en d4 está aislado y bien defendido por ahora. Instala tu caballo en la casilla ideal de bloqueo justo delante de él.',
                steps: [
                  {
                    acceptedUcis: ['f6d5'],
                    commonMistakes: {
                      f6e4: 'Ce4 parece activa, pero permite d5! y las Blancas se liberan de su peón aislado.',
                      f6g4: 'Cg4 ataca el alfil de e3, pero cede el control de d5 permitiendo a las Blancas empujar d5!.',
                    },
                    praise: '¡...Cd5! Bloqueas el peón aislado blanco en su casilla fija e impides para siempre d5.',
                    whyNotHint: 'Lleva tu caballo de f6 a la casilla de bloqueo d5 justo delante del peón aislado blanco.',
                    hintArrow: { from: 'f6', to: 'd5', brush: 'green' },
                  },
                ],
              },
            ],
          },
          {
            id: 'f-8-15-theory-2',
            sectionId: 'sec-15-pawn-weaknesses',
            kind: 'theory',
            title: 'Teoría 2: Ruptura de 3 contra 3 y ataque a peones doblados',
            subtitle: 'Cómo fabricar un peón pasado imparable y cómo rodear peones doblados',
            theorySteps: [
              {
                fen: '8/ppp3k1/8/PPP5/8/8/6K1/8 w - - 0 1',
                orientation: 'w',
                headline: 'La ruptura de 3 contra 3 completa (b6 cxb6 a6 bxa6 c6)',
                explanation:
                  'Cuando tres peones propios en quinta fila enfrentan a tres peones en séptima, el sacrificio temático del peón central (b6!!) fuerza matemáticamente un peón pasado imparable que corona antes de que el rey rival llegue.',
                tip: 'Memoriza esta regla de oro: primero empuja el peón del MEDIO (b6); después sacrifica el del lado donde NO capturaron.',
                arrows: [
                  { from: 'b5', to: 'b6', brush: 'green' },
                  { from: 'a5', to: 'a6', brush: 'yellow' },
                ],
                demoMoves: [
                  {
                    uci: 'b5b6',
                    caption: '¡1.b6!! Sacrificas primero el peón central para desarticular la barrera negra.',
                    highlightSquares: [{ square: 'b6', brush: 'green' }],
                  },
                  {
                    uci: 'c7b6',
                    caption: 'Si las Negras capturan 1...cxb6 (si ...axb6 responderías 2.c6!! por simetría)...',
                    arrows: [{ from: 'a5', to: 'a6', brush: 'green' }],
                  },
                  {
                    uci: 'a5a6',
                    caption: '¡2.a6!! Segundo sacrificio: si no capturan, axb7 corona directo.',
                    highlightSquares: [{ square: 'a6', brush: 'green' }],
                  },
                  {
                    uci: 'b7a6',
                    caption: 'Las Negras están forzadas a capturar en a6, dejando la columna c totalmente libre.',
                    arrows: [{ from: 'c5', to: 'c8', brush: 'green' }],
                  },
                  {
                    uci: 'c5c6',
                    caption: '¡3.c6! El peón de c corre sin obstáculos hasta c8; el rey negro de g7 llega demasiado tarde.',
                    highlightSquares: [{ square: 'c6', brush: 'green' }],
                  },
                ],
              },
              {
                fen: '2r3k1/5ppp/2p5/2p5/8/2N5/PP3PPP/2R3K1 w - - 0 1',
                orientation: 'w',
                headline: 'Fijar y cobrar peones doblados',
                explanation:
                  'Dos peones en la misma columna (c6 y c5) no pueden defenderse entre sí. Nunca te precipites a dejar que el rival los desdoble: rodéalos sumando atacantes (Ca4 + Tc1) hasta cobrar el peón delantero.',
                arrows: [
                  { from: 'c3', to: 'a4', brush: 'green' },
                  { from: 'c1', to: 'c5', brush: 'yellow' },
                ],
                highlightSquares: [
                  { square: 'c5', brush: 'red' },
                  { square: 'c6', brush: 'yellow' },
                ],
                demoMoves: [
                  {
                    uci: 'c3a4',
                    caption: '¡Ca4! Sumas un segundo atacante sobre el peón doblado delantero de c5.',
                    arrows: [
                      { from: 'a4', to: 'c5', brush: 'green' },
                      { from: 'c1', to: 'c5', brush: 'green' },
                    ],
                    highlightSquares: [{ square: 'a4', brush: 'green' }],
                  },
                  {
                    uci: 'c5c4',
                    caption: 'Si el peón intenta huir avanzando a c4, se aleja todavía más de sus defensores.',
                    arrows: [{ from: 'c1', to: 'c4', brush: 'green' }],
                  },
                  {
                    uci: 'c1c4',
                    caption: '¡Txc4! Cobras el primer peón doblado limpio y el peón de c6 sigue siendo otra debilidad aislada.',
                    highlightSquares: [
                      { square: 'c4', brush: 'green' },
                      { square: 'c6', brush: 'red' },
                    ],
                  },
                ],
              },
              {
                fen: '8/5pk1/6p1/pp5p/8/P7/1P3PPP/6K1 w - - 0 1',
                orientation: 'w',
                headline: 'Peón pasado alejado: el señuelo perfecto',
                explanation:
                  'Un peón pasado alejado (en las columnas a o b) obliga al rey enemigo a viajar lejos del centro para detenerlo. Mientras el rey rival está atado en la banda, tu propio rey arrasa los peones del otro flanco.',
                tip: 'En finales de reyes y peones, un peón pasado alejado vale casi como una pieza extra.',
              },
            ],
          },
          {
            id: 'f-8-15-challenge',
            sectionId: 'sec-15-pawn-weaknesses',
            kind: 'challenge',
            title: 'Desafío: Maestría en estructuras de peones',
            subtitle: 'Domina agujeros, la ruptura completa de 3 contra 3, peones doblados y el golpe d4-d5',
            exercises: [
              {
                id: 'ex-8-15-ch1',
                fen: '2rr2k1/pp3ppp/2n5/4p3/4P3/3P4/PP2BPPP/2RR2K1 b - - 0 18',
                orientation: 'b',
                prompt: 'El peón blanco en d3 es un peón retrasado. ¡Ocupa inmediatamente el agujero eterno delante de él con tu caballo!',
                steps: [
                  {
                    acceptedUcis: ['c6d4'],
                    commonMistakes: {
                      c6b4: 'Cb4 ataca a2, pero cede el agujero central d4 y permite a las Blancas liberarse con d4!.',
                      d8d6: 'Td6 es demasiado lenta y deja tiempo a las Blancas para consolidar o empujar d4.',
                    },
                    praise: '¡...Cd4! Tu caballo se instala para siempre delante del peón retrasado d3 y ataca además al alfil de e2.',
                    whyNotHint: 'Salta con tu caballo de c6 a la casilla fuerte d4, justo delante del peón retrasado d3.',
                    hintArrow: { from: 'c6', to: 'd4', brush: 'green' },
                  },
                ],
              },
              {
                id: 'ex-8-15-ch2',
                fen: '8/1k3ppp/8/5PPP/8/8/1K6/8 w - - 0 1',
                orientation: 'w',
                prompt: '¡Ruptura táctica de 3 contra 3 en el flanco de rey! Ejecuta los 3 pasos exactos para fabricar un peón pasado imparable.',
                steps: [
                  {
                    acceptedUcis: ['g5g6'],
                    opponentReplyUci: 'f7g6',
                    commonMistakes: {
                      f5f6: 'f6 directo permite ...g6 cerrando el flanco y pierdes la ruptura ganadora.',
                      h5h6: 'h6 directo permite ...g6 bloqueando tus tres peones.',
                    },
                    praise: '¡1.g6!! El sacrificio del peón central desarticula la barrera negra.',
                    whyNotHint: 'Empuja primero el peón del medio (g5 a g6) para forzar una captura.',
                    hintArrow: { from: 'g5', to: 'g6', brush: 'green' },
                  },
                  {
                    acceptedUcis: ['h5h6'],
                    opponentReplyUci: 'g7h6',
                    commonMistakes: {
                      f5g6: 'fxg6?? regala la ventaja: tras ...hxg6 el flanco queda bloqueado sin peón pasado.',
                      f5f6: 'f6?? ahora permite ...gxf6 y no queda ningún peón libre.',
                    },
                    praise: '¡2.h6!! Segundo sacrificio en el lado donde NO capturaron para despejar la columna f.',
                    whyNotHint: 'Sacrifica ahora el peón de h5 avanzando a h6 para obligar ...gxh6.',
                    hintArrow: { from: 'h5', to: 'h6', brush: 'green' },
                  },
                  {
                    acceptedUcis: ['f5f6'],
                    praise: '¡3.f6! Obra maestra de finales: el peón de f corona mientras el rey negro en b7 llega tarde.',
                    whyNotHint: 'Lanza tu peón libre de f5 hacia f6 rumbo a la coronación.',
                    hintArrow: { from: 'f5', to: 'f6', brush: 'green' },
                  },
                ],
              },
              {
                id: 'ex-8-15-ch3',
                fen: '1r4k1/5ppp/1p6/1p6/8/8/P3NPPP/1R4K1 w - - 0 24',
                orientation: 'w',
                prompt: 'Las Negras tienen peones doblados y débiles en b6 y b5. Suma un segundo atacante sobre b5 con tu caballo y luego cóbralo en 2 jugadas.',
                steps: [
                  {
                    acceptedUcis: ['e2d4', 'e2c3'],
                    opponentReplyUci: 'b5b4',
                    commonMistakes: {
                      b1b5: 'Txb5?? regala tu torre porque la torre negra de b8 defiende b5.',
                      e2g3: 'Cg3 aleja tu caballo del objetivo principal: rodear los peones doblados en la columna b.',
                    },
                    praise: '¡Gran maniobra! Fijas y sumas un segundo atacante sobre el peón doblado delantero de b5.',
                    whyNotHint: 'Lleva tu caballo de e2 a d4 (o c3) para sumar un segundo ataque sobre b5.',
                    hintArrow: { from: 'e2', to: 'd4', brush: 'green' },
                  },
                  {
                    acceptedUcis: ['b1b4'],
                    praise: '¡Txb4! Cobras el peón doblado limpiamente y el peón de b6 sigue siendo otra debilidad aislada.',
                    whyNotHint: 'Captura el peón negro indefenso de b4 con tu torre.',
                    hintArrow: { from: 'b1', to: 'b4', brush: 'green' },
                  },
                ],
              },
              {
                id: 'ex-8-15-ch4',
                fen: 'r3r1k1/pp3ppp/2nq1n2/3p4/6b1/1P2PN2/PBQNBPPP/R4RK1 b - - 0 13',
                orientation: 'b',
                prompt: 'Tienes Peón Dama Aislado en d5 y tu torre de e8 apunta al alfil blanco indefenso en e2. ¡Ejecuta la ruptura liberadora y cobra material en 2 jugadas!',
                steps: [
                  {
                    acceptedUcis: ['d5d4'],
                    opponentReplyUci: 'e3d4',
                    commonMistakes: {
                      a8c8: 'Tac8 es lenta y permite a las Blancas jugar Tfe1 defendiendo su alfil de e2.',
                      g4f3: 'Axf3 entrega tu pareja de alfiles y permite Cxf3 consolidando la posición blanca.',
                    },
                    praise: '¡...d4! La ruptura típica del Peón Dama Aislado abre de golpe la columna e y amenaza ...d3.',
                    whyNotHint: 'Empuja tu peón aislado de d5 a d4 para abrir la columna e sobre el alfil blanco de e2.',
                    hintArrow: { from: 'd5', to: 'd4', brush: 'green' },
                  },
                  {
                    acceptedUcis: ['e8e2'],
                    praise: '¡...Txe2! Has transformado el dinamismo de tu peón aislado en un alfil limpio de ventaja.',
                    whyNotHint: 'Captura el alfil blanco indefenso en e2 con tu torre de e8.',
                    hintArrow: { from: 'e8', to: 'e2', brush: 'green' },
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
        summary: 'Ataca la base de cadenas cerradas, domina la India de Rey y ejecuta el ataque de minorías.',
        lessons: [
          {
            id: 'f-8-16-theory',
            sectionId: 'sec-16-pawn-chains',
            kind: 'theory',
            title: 'Teoría 1: Atacar la base de la cadena y plan de India de Rey',
            subtitle: 'El secreto estratégico detrás de la Francesa, Caro-Kann y Defensa India de Rey',
            theorySteps: [
              {
                fen: 'rnbqkbnr/ppp2ppp/4p3/3pP3/3P4/8/PPP2PPP/RNBQKBNR b KQkq - 0 3',
                orientation: 'b',
                headline: 'La regla de Nimzowitsch: ataca la BASE de la cadena',
                explanation:
                  'En la cadena blanca d4-e5, el peón de e5 está muy firme porque d4 lo sostiene, pero d4 es la BASE vulnerable. En la Defensa Francesa, las Negras golpean la base con ...c5, ...Cc6 y ...Db6 hasta derrumbar todo el centro blanco.',
                tip: 'Mira siempre hacia dónde apunta tu cadena de peones: ataca en el flanco hacia el que señala tu punta de flecha.',
                arrows: [
                  { from: 'c7', to: 'c5', brush: 'green' },
                  { from: 'd4', to: 'e5', brush: 'yellow' },
                ],
                highlightSquares: [{ square: 'd4', brush: 'red' }],
                demoMoves: [
                  {
                    uci: 'c7c5',
                    caption: '¡3...c5! Golpeas de inmediato la base d4 de la cadena blanca.',
                    arrows: [{ from: 'c5', to: 'd4', brush: 'green' }],
                    highlightSquares: [{ square: 'c5', brush: 'green' }],
                  },
                  {
                    uci: 'c2c3',
                    caption: 'Las Blancas refuerzan su base d4 con c3.',
                  },
                  {
                    uci: 'b8c6',
                    caption: '¡4...Cc6! Desarrollas sumando un segundo atacante directo sobre d4.',
                    arrows: [{ from: 'c6', to: 'd4', brush: 'green' }],
                    highlightSquares: [{ square: 'c6', brush: 'green' }],
                  },
                  {
                    uci: 'g1f3',
                    caption: 'Las Blancas añaden otra pieza defensora sobre d4.',
                  },
                  {
                    uci: 'd8b6',
                    caption: '¡5...Db6! Triple presión clásica de la Francesa sobre la base d4 y el peón b2.',
                    arrows: [
                      { from: 'b6', to: 'd4', brush: 'green' },
                      { from: 'b6', to: 'b2', brush: 'yellow' },
                    ],
                    highlightSquares: [{ square: 'b6', brush: 'green' }],
                  },
                ],
              },
              {
                fen: 'r1bq1rk1/pp2npbp/2np2p1/2pPp3/2P1P3/2N1BN2/PP2BPPP/R2Q1RK1 b - - 0 10',
                orientation: 'b',
                headline: 'Plan completo de India de Rey (...f5 exf5 gxf5)',
                explanation:
                  'Con el centro cerrado, la cadena negra d6-e5 apunta al flanco de rey mientras la blanca c4-d5 apunta al flanco de dama. Las Negras lanzan el golpe ...f5 contra la base e4 para desatar una avalancha de peones hacia el rey blanco.',
                arrows: [
                  { from: 'f7', to: 'f5', brush: 'green' },
                  { from: 'e5', to: 'f4', brush: 'yellow' },
                ],
                highlightSquares: [{ square: 'e4', brush: 'red' }],
                demoMoves: [
                  {
                    uci: 'f7f5',
                    caption: '¡...f5! Ruptura emblemática de la India de Rey golpeando la base blanca e4.',
                    highlightSquares: [{ square: 'f5', brush: 'green' }],
                  },
                  {
                    uci: 'e4f5',
                    caption: 'Si las Blancas ceden la tensión con exf5, activan la avalancha negra.',
                    arrows: [{ from: 'g6', to: 'f5', brush: 'green' }],
                  },
                  {
                    uci: 'g6f5',
                    caption: '¡...gxf5! Los peones f5-e5 forman una apisonadora móvil y se abre la columna g hacia g2.',
                    arrows: [{ from: 'f5', to: 'f4', brush: 'yellow' }],
                    highlightSquares: [
                      { square: 'f5', brush: 'green' },
                      { square: 'e5', brush: 'green' },
                    ],
                  },
                  {
                    uci: 'f3g5',
                    caption: 'Las Blancas buscan contrajuego intentando presionar e6.',
                  },
                  {
                    uci: 'f5f4',
                    caption: '¡...f4! Ganas espacio atacando al alfil de e3 y lanzas el ataque decisivo sobre el enroque.',
                    arrows: [{ from: 'f4', to: 'e3', brush: 'green' }],
                    highlightSquares: [{ square: 'f4', brush: 'green' }],
                  },
                ],
              },
              {
                fen: 'r1bq1rk1/pp2ppbp/2np1np1/2p5/3PP3/2N2N2/PP2BPPP/R1BQ1RK1 w - - 0 8',
                orientation: 'w',
                headline: 'Ruptura central para ganar espacio y abrir líneas',
                explanation:
                  'Cuando tienes ventaja de desarrollo o piezas mejor coordinadas, una ruptura de peón oportuna (como d5 ganando tiempo sobre Cc6) te otorga espacio masivo y restringe a todas las piezas rivales.',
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
                fen: 'rnbqkbnr/ppp2ppp/8/3p4/3Pp3/4P3/PPPN1PPP/RNBQKB1R w KQkq - 0 5',
                orientation: 'w',
                prompt: 'Las Negras fijaron la cadena d5-e4 (base en d5). Aplica la regla de Nimzowitsch: golpea la base d5 y añade un segundo atacante en 2 jugadas.',
                steps: [
                  {
                    acceptedUcis: ['c2c4'],
                    opponentReplyUci: 'c7c6',
                    commonMistakes: {
                      f2f3: 'f3 ataca la punta e4 demasiado pronto y debilita tu propio enroque antes de minar la base d5.',
                      f1e2: 'Ae2 es demasiado pasiva y permite a las Negras consolidar d5 sin presión.',
                    },
                    praise: '¡c4! Golpeas de inmediato la base d5 de la cadena negra.',
                    whyNotHint: 'Ataca el peón negro de d5 avanzando tu peón de c2 a c4.',
                    hintArrow: { from: 'c2', to: 'c4', brush: 'green' },
                  },
                  {
                    acceptedUcis: ['b1c3'],
                    praise: '¡Cc3! Sumas un segundo atacante sobre la base d5 mientras desarrollas con armonía.',
                    whyNotHint: 'Desarrolla tu caballo de b1 a c3 añadiendo presión directa sobre d5.',
                    hintArrow: { from: 'b1', to: 'c3', brush: 'green' },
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
                    commonMistakes: {
                      c1g5: 'Ag5 es natural, pero c4 es la ruptura estructural que presiona inmediatamente el centro negro.',
                    },
                    praise: '¡c4! La ruptura presiona d5 y abre líneas para tus torres y alfiles activos.',
                    whyNotHint: 'Golpea el peón central negro de d5 avanzando tu peón de c3 a c4.',
                    hintArrow: { from: 'c3', to: 'c4', brush: 'green' },
                  },
                ],
              },
              {
                id: 'ex-8-16-c',
                fen: 'r1bqnrk1/pppn2bp/3p2p1/3Pp3/1PP1P3/2N1B3/P3BPPP/R2QNRK1 w - - 0 13',
                orientation: 'w',
                prompt: 'El centro está cerrado (India de Rey) y tu cadena apunta al flanco de dama. ¡Lanza la ruptura temática c5 contra la base d6 y consolida tu avalancha en 2 jugadas!',
                steps: [
                  {
                    acceptedUcis: ['c4c5'],
                    opponentReplyUci: 'd6c5',
                    commonMistakes: {
                      f2f4: 'f4 abre el flanco de rey donde las Negras tienen su alfil de g7 y su ataque natural.',
                      a2a3: 'a3 es demasiado lenta cuando ya tienes b4 apoyando la ruptura ganadora c5!.',
                    },
                    praise: '¡c5! Golpeas la base d6 de la cadena negra iniciando el ataque clásico blanco en la India de Rey.',
                    whyNotHint: 'Avanza tu peón de c4 a c5 para romper el flanco de dama negro.',
                    hintArrow: { from: 'c4', to: 'c5', brush: 'green' },
                  },
                  {
                    acceptedUcis: ['b4c5'],
                    praise: '¡bxc5! Construyes una apisonadora central c5-d5 y abres la columna b para tus torres.',
                    whyNotHint: 'Recaptura en c5 con tu peón de b4 para mantener la cadena móvil c5-d5.',
                    hintArrow: { from: 'b4', to: 'c5', brush: 'green' },
                  },
                ],
              },
            ],
          },
          {
            id: 'f-8-16-theory-2',
            sectionId: 'sec-16-pawn-chains',
            kind: 'theory',
            title: 'Teoría 2: El ataque de minorías en Carlsbad y expansión de flanco',
            subtitle: 'Cómo crear debilidades crónicas en el flanco de dama y cuándo abrir líneas',
            theorySteps: [
              {
                fen: 'r2q1rk1/pp3ppp/2p1pn2/3p4/PP1P4/2PBPN2/5PPP/R2Q1RK1 w - - 0 12',
                orientation: 'w',
                headline: 'Ataque de minorías en Carlsbad paso a paso (b4-b5 cxb5 axb5)',
                explanation:
                  'Con solo 2 peones contra 3 en el flanco de dama (a4-b4 contra a7-b7-c6), empujar b4-b5 provoca debilidades permanentes: si las Negras no capturan, bxc6 deja un peón aislado o retrasado; si juegan ...cxb5, axb5 abre la columna a para tu torre.',
                tip: 'Dos peones atacando a tres bien apoyados destruyen la estructura mayoritaria del rival.',
                arrows: [
                  { from: 'b4', to: 'b5', brush: 'green' },
                  { from: 'a4', to: 'b5', brush: 'yellow' },
                ],
                highlightSquares: [{ square: 'c6', brush: 'red' }],
                demoMoves: [
                  {
                    uci: 'b4b5',
                    caption: '¡b5! El golpe estrella del Ataque de Minorías choca directamente contra c6.',
                    highlightSquares: [{ square: 'b5', brush: 'green' }],
                  },
                  {
                    uci: 'c6b5',
                    caption: 'Las Negras capturan ...cxb5 para evitar quedarse con peón retrasado en c6 tras bxc6.',
                    arrows: [{ from: 'a4', to: 'b5', brush: 'green' }],
                  },
                  {
                    uci: 'a4b5',
                    caption: '¡axb5! La torre blanca de a1 se activa gratis en la columna a abierta y b7/a7 quedan vulnerables.',
                    arrows: [{ from: 'a1', to: 'a7', brush: 'blue' }],
                    highlightSquares: [
                      { square: 'a1', brush: 'green' },
                      { square: 'a7', brush: 'red' },
                    ],
                  },
                  {
                    uci: 'd8c7',
                    caption: 'Las Blancas disfrutan ahora de presión crónica sobre a7 y las casillas claras del flanco de dama.',
                  },
                ],
              },
              {
                fen: 'r2q1rk1/pp2bppp/2n1p3/2ppP3/3P4/2P5/PP1NBPPP/R1BQ1RK1 w - - 0 9',
                orientation: 'w',
                headline: 'Ruptura de expansión f4-f5 en cadenas cerradas',
                explanation:
                  'Con el peón blanco en e5 apuntando al flanco de rey, apoyar el avance f4 refuerza e5 y prepara la ruptura f5 para abrir la columna f hacia el enroque negro mientras sostienes el centro d4.',
                arrows: [{ from: 'f2', to: 'f4', brush: 'green' }],
                demoMoves: [
                  {
                    uci: 'f2f4',
                    caption: '¡f4! Sostiene e5 con firmeza y prepara la expansión f5 hacia el rey negro.',
                    highlightSquares: [{ square: 'f4', brush: 'green' }],
                  },
                  {
                    uci: 'c5d4',
                    caption: 'Las Negras buscan contrajuego inmediato golpeando la base blanca en d4.',
                    arrows: [{ from: 'c3', to: 'd4', brush: 'green' }],
                  },
                  {
                    uci: 'c3d4',
                    caption: 'cxd4: mantienes tu cadena intacta y ahora tus piezas (Cf3-g4/Ad3) se lanzan al ataque.',
                    highlightSquares: [{ square: 'd4', brush: 'green' }],
                  },
                  {
                    uci: 'd8b6',
                    caption: 'Lucha clásica de planes opuestos: las Negras presionan d4 y tú preparas Cf3 y f5.',
                  },
                ],
              },
              {
                fen: 'rn1qkbnr/pp3ppp/2p1p3/3pPb2/3P4/2P2N2/PP3PPP/RNBQKB1R b KQkq - 1 5',
                orientation: 'b',
                headline: 'Cuándo esperar un tiempo antes de romper (Caro-Kann)',
                explanation:
                  'En la Caro-Kann del Avance, las Negras sacan primero el alfil a f5 y juegan ...e6 ANTES de golpear con ...c5, asegurándose de que su alfil de casillas claras nunca quede encerrado tras sus propios peones.',
                arrows: [{ from: 'c6', to: 'c5', brush: 'green' }],
                highlightSquares: [{ square: 'f5', brush: 'green' }],
              },
            ],
          },
          {
            id: 'f-8-16-challenge',
            sectionId: 'sec-16-pawn-chains',
            kind: 'challenge',
            title: 'Desafío: Planes de ruptura de Gran Maestro',
            subtitle: 'Ejecuta el ataque de minorías, la expansión f4, la Caro-Kann y el golpe d5',
            exercises: [
              {
                id: 'ex-8-16-ch1',
                fen: 'r4rk1/ppqnbppp/2p1pn2/3p2B1/PP1P4/2PBPN2/2Q2PPP/1R3RK1 w - - 2 14',
                orientation: 'w',
                prompt: 'Estructura de Carlsbad con tu torre ya en b1: lanza el ataque de minorías b5 y, si las Negras no capturan, destroza su estructura en c6 en 2 jugadas.',
                steps: [
                  {
                    acceptedUcis: ['b4b5'],
                    opponentReplyUci: 'f8c8',
                    commonMistakes: {
                      a4a5: 'a5 cierra el flanco sin atacar c6 y frena tu propio ataque de minorías.',
                      c3c4: 'c4 cambia de plan y cede estabilidad en d4 en vez de atacar c6 con b5.',
                    },
                    praise: '¡b5! Golpe estrella del ataque de minorías directamente contra el sostén c6.',
                    whyNotHint: 'Empuja tu peón de b4 a b5 chocando directamente contra el peón negro de c6.',
                    hintArrow: { from: 'b4', to: 'b5', brush: 'green' },
                  },
                  {
                    acceptedUcis: ['b5c6'],
                    praise: '¡bxc6! Abres la columna b para tu torre y dejas al flanco de dama negro lleno de debilidades crónicas.',
                    whyNotHint: 'Captura el peón negro de c6 con tu peón de b5 atacando a la dama de c7.',
                    hintArrow: { from: 'b5', to: 'c6', brush: 'green' },
                  },
                ],
              },
              {
                id: 'ex-8-16-ch2',
                fen: 'r4rk1/pp1qnpbp/2np2p1/2p1p3/4P3/2NPB1P1/PPP1NPBP/R2Q1RK1 w - - 2 11',
                orientation: 'w',
                prompt: 'En la Siciliana Cerrada tu cadena d3-e4 apunta al flanco de rey. ¡Ejecuta la expansión completa f4-f5 ganando espacio decisivo en 2 jugadas!',
                steps: [
                  {
                    acceptedUcis: ['f2f4'],
                    opponentReplyUci: 'c6d4',
                    commonMistakes: {
                      d3d4: 'd4?? regala un peón central gratis ante ...cxd4.',
                      f2f3: 'f3 es demasiado pasiva cuando puedes lanzar la expansión agresiva f4!.',
                    },
                    praise: '¡f4! Abres paso al ataque de peones sobre el enroque negro.',
                    whyNotHint: 'Avanza tu peón de f2 dos casillas hasta f4.',
                    hintArrow: { from: 'f2', to: 'f4', brush: 'green' },
                  },
                  {
                    acceptedUcis: ['f4f5'],
                    commonMistakes: {
                      f4e5: 'fxe5 cede la tensión y activa las piezas negras tras ...dxe5 en lugar de encerrarlas con f5!.',
                    },
                    praise: '¡f5! Expansión imparable: amenazas f6 destruyendo el fianchetto negro.',
                    whyNotHint: 'Sigue ganando espacio avanzando tu peón de f4 a f5.',
                    hintArrow: { from: 'f4', to: 'f5', brush: 'green' },
                  },
                ],
              },
              {
                id: 'ex-8-16-ch3',
                fen: 'rnbqkbnr/pp2pppp/2p5/3pP3/3P4/8/PPP2PPP/RNBQKBNR b KQkq - 0 3',
                orientation: 'b',
                prompt: 'Caro-Kann del Avance: antes de cerrar la cadena con ...e6 y romper con ...c5, saca tu alfil de casillas claras fuera de la cadena y consolida en 2 jugadas.',
                steps: [
                  {
                    acceptedUcis: ['c8f5'],
                    opponentReplyUci: 'g1f3',
                    commonMistakes: {
                      e7e6: '¡No encierres tu alfil! Si juegas ...e6 antes de sacar tu alfil de c8, queda atrapado detrás de tus propios peones.',
                      f7f6: 'f6 debilita tu enroque prematuramente antes de desarrollar tu alfil de casillas claras.',
                    },
                    praise: '¡3...Af5! Regla de oro de la Caro-Kann: el alfil sale activo fuera de la cadena.',
                    whyNotHint: 'Desarrolla primero tu alfil de c8 hasta f5 antes de mover el peón de e7.',
                    hintArrow: { from: 'c8', to: 'f5', brush: 'green' },
                  },
                  {
                    acceptedUcis: ['e7e6'],
                    praise: '¡4...e6! Estructura sólida como una roca con el alfil libre en f5, lista para golpear con ...c5.',
                    whyNotHint: 'Ahora que el alfil ya está fuera, consolida el centro con ...e6.',
                    hintArrow: { from: 'e7', to: 'e6', brush: 'green' },
                  },
                ],
              },
              {
                id: 'ex-8-16-ch4',
                fen: 'r1bq1rk1/pp2bppp/2n2n2/2ppp3/2P1P3/2NP1N2/PP2BPPP/R1BQ1RK1 b - - 0 8',
                orientation: 'b',
                prompt: 'Las Blancas dejaron sin definir la tensión central. ¡Gana espacio decisivo empujando un peón central con ganancia de tiempo sobre su caballo!',
                steps: [
                  {
                    acceptedUcis: ['d5d4'],
                    commonMistakes: {
                      d5e4: 'dxe4 cede la tensión central y entrega la casilla fuerte d5 tras dxe4.',
                      d5c4: 'dxc4 abre la columna d para las Blancas y abandona tu fuerte centro de peones.',
                    },
                    praise: '¡...d4! Desalojas al caballo blanco de c3, ganas espacio masivo y restringes al rival.',
                    whyNotHint: 'Avanza tu peón central de d5 a d4 atacando al caballo blanco de c3.',
                    hintArrow: { from: 'd5', to: 'd4', brush: 'green' },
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
  // CAPÍTULO 9 — POSICIÓN Y SEGURIDAD DEL REY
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
        summary: 'Demuele enroques debilitados con el ascensor de torre, ganchos de peón y destrucción de fianchettos.',
        lessons: [
          {
            id: 'f-9-17-theory',
            sectionId: 'sec-17-king-safety',
            kind: 'theory',
            title: 'Teoría 1: Ascensor de torre, ganchos y debilidades del enroque',
            subtitle: 'Cómo castigar cada grieta alrededor del rey enemigo paso a paso',
            theorySteps: [
              {
                fen: 'r4rk1/ppp2p2/6pQ/3p4/8/8/PPP2PP1/4R1K1 w - - 0 1',
                orientation: 'w',
                headline: 'Ascensor de torre + remate en columna h (Te3 ... Th3 ... Dh7#)',
                explanation:
                  'Cuando el rival jugó ...g6 sin alfil de casillas oscuras y tu dama ya invadió h6, solo falta una pieza para dar mate: la torre. El «ascensor de torre» sube por la tercera fila (Te3-h3) para construir un mate imparable.',
                tip: 'Una torre en columna abierta que pasa por la 3.ª o 4.ª fila hacia el flanco de rey suele ser decisiva.',
                arrows: [
                  { from: 'e1', to: 'e3', brush: 'green' },
                  { from: 'e3', to: 'h3', brush: 'yellow' },
                ],
                highlightSquares: [
                  { square: 'h6', brush: 'green' },
                  { square: 'h7', brush: 'red' },
                ],
                demoMoves: [
                  {
                    uci: 'e1e3',
                    caption: '¡1.Te3! El «ascensor de torre»: sube a la 3.ª fila evitando d5 para cruzar a la columna h.',
                    arrows: [{ from: 'e3', to: 'h3', brush: 'green' }],
                    highlightSquares: [{ square: 'e3', brush: 'green' }],
                  },
                  {
                    uci: 'a8e8',
                    caption: 'Las Negras intentan contrajuego por la columna e (gracias al aire en h2, ...Te1+ no da mate).',
                    arrows: [{ from: 'e3', to: 'h3', brush: 'green' }],
                  },
                  {
                    uci: 'e3h3',
                    caption: '¡2.Th3! Batería Dama + Torre en la columna h amenazando Dh7# imparable.',
                    arrows: [{ from: 'h6', to: 'h7', brush: 'green' }],
                    highlightSquares: [{ square: 'h3', brush: 'green' }],
                  },
                  {
                    uci: 'e8e5',
                    caption: 'Ninguna jugada negra puede cubrir la casilla h7.',
                    arrows: [{ from: 'h6', to: 'h7', brush: 'green' }],
                  },
                  {
                    uci: 'h6h7',
                    caption: '¡3.Dh7# Jaque mate! El ascensor de torre selló el ataque por la columna h.',
                    highlightSquares: [
                      { square: 'h7', brush: 'green' },
                      { square: 'g8', brush: 'red' },
                    ],
                  },
                ],
              },
              {
                fen: 'r2q1rk1/ppp2p1p/2np2p1/4p3/2B1P2P/2NP4/PPP1QPP1/2KR3R w - - 0 11',
                orientation: 'w',
                headline: 'El gancho de ataque (h4-h5 contra ...g6)',
                explanation:
                  'Un peón adelantado en el enroque enemigo (...g6 o ...h6) sirve de «gancho»: en enroques opuestos, empujar tu peón h hasta h5 obliga a abrir la columna h directamente para tu torre de h1.',
                tip: 'Evita mover innecesariamente los peones de tu propio enroque para no ofrecer un gancho al rival.',
                arrows: [{ from: 'h4', to: 'h5', brush: 'green' }],
                highlightSquares: [{ square: 'g6', brush: 'red' }],
                demoMoves: [
                  {
                    uci: 'h4h5',
                    caption: '¡h5! Chocas contra el gancho negro g6 para desgarrar el escudo del enroque.',
                    highlightSquares: [{ square: 'h5', brush: 'green' }],
                  },
                  {
                    uci: 'g6h5',
                    caption: 'Si las Negras aceptan con ...gxh5, abren de par en par la columna h.',
                    arrows: [{ from: 'h1', to: 'h5', brush: 'green' }],
                  },
                  {
                    uci: 'h1h5',
                    caption: '¡Txh5! La torre entra en combate con ataques inmediatos de Dh5 y Td1-h1.',
                    arrows: [{ from: 'e2', to: 'h5', brush: 'yellow' }],
                    highlightSquares: [{ square: 'h5', brush: 'green' }],
                  },
                  {
                    uci: 'g8g7',
                    caption: 'El rey negro queda completamente desnudo frente a todas las piezas pesadas blancas.',
                  },
                ],
              },
              {
                fen: 'r2q1rk1/ppp2ppp/2n5/8/2B5/5Q2/PPP2PPP/R4RK1 w - - 0 1',
                orientation: 'w',
                headline: 'El punto f7 / f2: el talón de Aquiles',
                explanation:
                  'Al comienzo de la partida, f7 (y f2) solo está defendido por el rey. Apuntar múltiples piezas (alfil en c4 + dama en f3) hacia f7 crea amenazas constantes de mate o sacrificios ganadores.',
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
            title: 'Práctica 1: Ataca al rey debilitado',
            subtitle: 'Ejecuta el ascensor de torre, remata en f7 y abre la columna h con el gancho h5',
            exercises: [
              {
                id: 'ex-9-17-a',
                fen: 'r4rk1/ppp2p2/6pQ/3p4/8/8/PPP2PP1/4R1K1 w - - 0 1',
                orientation: 'w',
                prompt: 'Tu dama ya domina las casillas oscuras en h6. ¡Ejecuta el ascensor de torre completo y da jaque mate en 3 jugadas!',
                steps: [
                  {
                    acceptedUcis: ['e1e3'],
                    opponentReplyUci: 'a8e8',
                    commonMistakes: {
                      e1e4: '¡Cuidado! El peón negro de d5 vigila e4: Te4?? regala la torre ante ...dxe4.',
                      e1e8: 'Txe8 Txe8 te cambia la única pieza atacante que necesitabas para dar mate.',
                    },
                    praise: '¡Te3! Subes la torre a la tercera fila evitando el peón de d5.',
                    whyNotHint: 'Eleva tu torre de e1 a e3 para pasarla luego a la columna h.',
                    hintArrow: { from: 'e1', to: 'e3', brush: 'green' },
                  },
                  {
                    acceptedUcis: ['e3h3'],
                    opponentReplyUci: 'e8e5',
                    praise: '¡Th3! Batería imparable en la columna h.',
                    whyNotHint: 'Traslada tu torre de e3 a h3 amenazando mate en h7.',
                    hintArrow: { from: 'e3', to: 'h3', brush: 'green' },
                  },
                  {
                    acceptedUcis: ['h6h7'],
                    praise: '¡Dh7# Jaque mate! Ascensor de torre completado con maestría.',
                    whyNotHint: 'Remata con tu dama en h7 apoyada por la torre de h3.',
                    hintArrow: { from: 'h6', to: 'h7', brush: 'green' },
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
                    praise: '¡Dxf7# Jaque mate! El punto f7 solo estaba protegido por el rey.',
                    whyNotHint: 'Captura el peón de f7 con la dama (apoyada por el alfil de c4) para dar mate en 1.',
                    hintArrow: { from: 'f3', to: 'f7', brush: 'green' },
                  },
                ],
              },
              {
                id: 'ex-9-17-c',
                fen: 'r2q1rk1/ppp2p1p/2np2p1/4p3/2B1P2P/2NP4/PPP1QPP1/2KR3R w - - 0 11',
                orientation: 'w',
                prompt: 'Tienes enroques opuestos y las Negras crearon un gancho con ...g6. ¡Abre la columna h y activa tu torre en 2 jugadas!',
                steps: [
                  {
                    acceptedUcis: ['h4h5'],
                    opponentReplyUci: 'g6h5',
                    commonMistakes: {
                      g2g4: 'g4 es demasiado lenta: h5 golpea directamente el peón de g6 abriendo la columna h al instante.',
                    },
                    praise: '¡h5! Desgarras el escudo del enroque negro.',
                    whyNotHint: 'Empuja tu peón de h4 a h5 chocando contra el peón negro de g6.',
                    hintArrow: { from: 'h4', to: 'h5', brush: 'green' },
                  },
                  {
                    acceptedUcis: ['h1h5'],
                    praise: '¡Txh5! La columna h se ha abierto de par en par contra el rey negro.',
                    whyNotHint: 'Recaptura en h5 con tu torre para lanzar el ataque decisivo.',
                    hintArrow: { from: 'h1', to: 'h5', brush: 'green' },
                  },
                ],
              },
            ],
          },
          {
            id: 'f-9-17-theory-2',
            sectionId: 'sec-17-king-safety',
            kind: 'theory',
            title: 'Teoría 2: Demolición del fianchetto y defensa profiláctica',
            subtitle: 'Elimina al alfil guardián del rey, despeja diagonales letales y defiende con sangre fría',
            theorySteps: [
              {
                fen: 'r2q1rk1/ppp1ppbp/2np1np1/8/3PP3/2N1BP2/PPPQ2PP/2KR1B1R w - - 0 9',
                orientation: 'w',
                headline: 'Demolición del fianchetto (Ah6 Axh6 Dxh6)',
                explanation:
                  'En estructuras con fianchetto (...g6 y ...Ag7), el alfil de g7 sostiene todas las casillas oscuras del enroque. Plantear la batería Dd2 + Ae3 y jugar Ah6 elimina ese guardián insustituible y prepara el asalto h4-h5.',
                tip: 'Sin el alfil del fianchetto, las casillas f6, g7 y h6 quedan como agujeros eternos.',
                arrows: [{ from: 'e3', to: 'h6', brush: 'green' }],
                highlightSquares: [{ square: 'g7', brush: 'red' }],
                demoMoves: [
                  {
                    uci: 'e3h6',
                    caption: '¡Ah6! Propones el cambio obligatorio del gran defensor del fianchetto negro.',
                    highlightSquares: [{ square: 'h6', brush: 'green' }],
                  },
                  {
                    uci: 'g7h6',
                    caption: 'Las Negras capturan en h6, entregando para siempre el control de sus casillas oscuras.',
                    arrows: [{ from: 'd2', to: 'h6', brush: 'green' }],
                  },
                  {
                    uci: 'd2h6',
                    caption: '¡Dxh6! Tu dama se instala dentro del enroque enemigo vigilando f8 y g7.',
                    highlightSquares: [{ square: 'h6', brush: 'green' }],
                  },
                  {
                    uci: 'e7e5',
                    caption: 'Las Negras buscan contrajuego en el centro, pero su flanco de rey ya está herido de muerte.',
                    arrows: [{ from: 'h2', to: 'h4', brush: 'green' }],
                  },
                  {
                    uci: 'h2h4',
                    caption: '¡h4! Ahora h4-h5 abrirá la columna h hacia la dama en h6 para el golpe final.',
                    highlightSquares: [{ square: 'h4', brush: 'green' }],
                  },
                ],
              },
              {
                fen: '3r1rk1/ppp2p1p/5Qp1/4r3/8/2B5/PPP2PPP/4R1K1 w - - 0 1',
                orientation: 'w',
                headline: 'Eliminar bloqueadores de la gran diagonal',
                explanation:
                  'Cuando tu dama y tu alfil apuntan a g7 y solo una pieza enemiga interrumpe la gran diagonal (Te5), debes capturar con la pieza correcta: Txe5?? dejaría tu torre bloqueando al alfil y permitiría ...Td1+!, mientras Axe5! despeja el camino para Dg7# imparable.',
                arrows: [
                  { from: 'c3', to: 'e5', brush: 'green' },
                  { from: 'e5', to: 'g7', brush: 'yellow' },
                ],
                demoMoves: [
                  {
                    uci: 'c3e5',
                    caption: '¡1.Axe5! Eliminas al bloqueador manteniendo tu torre vigilando la 1.ª fila y apuntando directamente a g7.',
                    arrows: [{ from: 'e5', to: 'g7', brush: 'green' }],
                    highlightSquares: [{ square: 'e5', brush: 'green' }],
                  },
                  {
                    uci: 'f8e8',
                    caption: 'Las Negras no tienen defensa alguna contra la batería Ae5 + Df6 sobre g7.',
                    arrows: [{ from: 'f6', to: 'g7', brush: 'green' }],
                  },
                  {
                    uci: 'f6g7',
                    caption: '¡2.Dg7# Jaque mate! La gran diagonal despejada sentenció la partida.',
                    highlightSquares: [
                      { square: 'g7', brush: 'green' },
                      { square: 'g8', brush: 'red' },
                    ],
                  },
                ],
              },
              {
                fen: 'r4rk1/ppp2ppp/2n5/8/8/2B3Q1/PPP2PPP/4R1K1 b - - 0 1',
                orientation: 'b',
                headline: 'Defensa serena: bloquear la diagonal letal',
                explanation:
                  'Cuando el rival amenaza mate directo (Dxg7#), mantén la calma: busca la jugada defensiva que corta la amenaza con el menor daño posible (aquí ...g6 o ...f6 frena el mate al instante sin regalar material).',
                arrows: [{ from: 'g7', to: 'g6', brush: 'green' }],
                highlightSquares: [{ square: 'g7', brush: 'red' }],
              },
            ],
          },
          {
            id: 'f-9-17-challenge',
            sectionId: 'sec-17-king-safety',
            kind: 'challenge',
            title: 'Desafío: Ataque y defensa alrededor del rey',
            subtitle: 'Demuele fianchettos, defiende amenazas de mate y remata por las casillas oscuras',
            exercises: [
              {
                id: 'ex-9-17-ch1',
                fen: 'r2q1rk1/ppp1ppbp/2np1np1/8/3PP3/2N1BP2/PPPQ2PP/2KR1B1R w - - 0 9',
                orientation: 'w',
                prompt: 'Enroques opuestos contra un fianchetto. ¡Demuele el alfil defensor de g7 e instala tu dama en h6 en 2 jugadas!',
                steps: [
                  {
                    acceptedUcis: ['e3h6'],
                    opponentReplyUci: 'g7h6',
                    commonMistakes: {
                      h2h4: 'h4 es útil, pero jugar antes Ah6 elimina al defensor clave del fianchetto antes de que el rival pueda evitarlo.',
                      e3g5: 'Ag5 clava al caballo, pero deja vivo al alfil de g7 que sostiene todo el enroque.',
                    },
                    praise: '¡Ah6! Propones el cambio decisivo del alfil de g7.',
                    whyNotHint: 'Lleva tu alfil de e3 a h6 (apoyado por tu dama de d2) para cambiar el alfil negro de g7.',
                    hintArrow: { from: 'e3', to: 'h6', brush: 'green' },
                  },
                  {
                    acceptedUcis: ['d2h6'],
                    praise: '¡Dxh6! Tu dama domina las casillas oscuras del rey negro preparando h4-h5.',
                    whyNotHint: 'Recaptura en h6 con tu dama.',
                    hintArrow: { from: 'd2', to: 'h6', brush: 'green' },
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
                      c6d4: 'Cd4 parece activa, pero ignora la amenaza mortal y permite Dxg7# inmediato.',
                      f8e8: 'Tfe8 disputa la columna e, pero olvida el mate en 1: Dxg7#.',
                    },
                    praise: '¡Defensa exacta! Cortas la gran diagonal y neutralizas el mate en g7 manteniendo igualdad material.',
                    whyNotHint: 'Cierra la gran diagonal a1-h8 avanzando el peón de g7 (o f7) para frenar Dxg7#.',
                    hintArrow: { from: 'g7', to: 'g6', brush: 'green' },
                  },
                ],
              },
              {
                id: 'ex-9-17-ch3',
                fen: '3r1rk1/ppp2p1p/5Qp1/4r3/8/2B5/PPP2PPP/4R1K1 w - - 0 1',
                orientation: 'w',
                prompt: 'La torre negra en e5 bloquea la gran diagonal hacia g7. ¡Captúrala con la pieza exacta sin descuidar tu primera fila y da mate en 2 jugadas!',
                steps: [
                  {
                    acceptedUcis: ['c3e5'],
                    opponentReplyUci: 'f8e8',
                    commonMistakes: {
                      e1e5: '¡Cuidado! 1.Txe5?? abandona la primera fila permitiendo 1...Td1+ 2.Te1 Txe1+ 3.Axe1 y además tu torre bloqueaba al alfil de c3.',
                    },
                    praise: '¡Axe5! Mantienes tu torre protegiendo la primera fila y apuntas directamente a g7 con mate imparable.',
                    whyNotHint: 'Captura la torre negra de e5 con tu alfil de c3 para dejar tu torre en e1 y amenazar Dg7#.',
                    hintArrow: { from: 'c3', to: 'e5', brush: 'green' },
                  },
                  {
                    acceptedUcis: ['f6g7'],
                    praise: '¡Dg7# Jaque mate! La batería Dama + Alfil en la gran diagonal demolió el enroque negro.',
                    whyNotHint: 'Remata con Dg7# aprovechando el apoyo de tu alfil de e5.',
                    hintArrow: { from: 'f6', to: 'g7', brush: 'green' },
                  },
                ],
              },
              {
                id: 'ex-9-17-ch4',
                fen: 'r4rk1/ppp2p1p/3p2p1/8/8/2B2Q2/PPP2PPP/4R1K1 w - - 0 1',
                orientation: 'w',
                prompt: 'Las Negras jugaron ...g6 sin alfil de casillas oscuras dejando un agujero mortal en f6. ¡Infíltrate y da jaque mate forzado en 2 jugadas!',
                steps: [
                  {
                    acceptedUcis: ['f3f6'],
                    opponentReplyUci: 'a8e8',
                    commonMistakes: {
                      f3h3: 'Dh3 apunta a h7, pero permite ...h5 frenando el ataque; Df6! crea un mate imparable en g7 y h8.',
                      e1e8: 'Txe8 Txe8 no fuerza mate; primero mete tu dama en el agujero de f6.',
                    },
                    praise: '¡Df6! La dama ocupa el agujero de casillas oscuras y las Negras no tienen ninguna defensa contra Dg7# o Dh8#.',
                    whyNotHint: 'Infiltra tu dama en la casilla oscura débil f6 (apoyada por el alfil de c3).',
                    hintArrow: { from: 'f3', to: 'f6', brush: 'green' },
                  },
                  {
                    acceptedUcis: ['f6g7', 'f6h8'],
                    praise: '¡Jaque mate! Las debilidades de casillas oscuras alrededor del rey fueron fatales.',
                    whyNotHint: 'Remata en g7 (o h8) con tu dama respaldada por el alfil de c3.',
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
        summary: 'Instala caballos en puestos avanzados eternos, domina la séptima fila y cambia alfiles malos.',
        lessons: [
          {
            id: 'f-9-18-theory',
            sectionId: 'sec-18-outposts-pieces',
            kind: 'theory',
            title: 'Teoría 1: Puestos avanzados, Alfil malo y Séptima fila',
            subtitle: 'Cómo lograr ventaja posicional aplastante sin necesidad de sacrificar nada',
            theorySteps: [
              {
                fen: 'r2q1rk1/pp3ppp/2p1b3/3pP3/3P4/2N5/PP3PPP/R2Q1RK1 w - - 0 1',
                orientation: 'w',
                headline: 'Alfil malo: encerrado tras sus propios peones',
                explanation:
                  'Un alfil es «malo» cuando sus propios peones centrales están fijos en casillas del MISMO color que el alfil (aquí c6 y d5 bloquean al alfil de casillas claras de e6). En cambio, las piezas que operan entre esas casillas dominan la partida.',
                tip: 'Coloca tus peones en casillas de color OPUESTO a tu alfil para darle diagonales libres.',
                highlightSquares: [
                  { square: 'e6', brush: 'red' },
                  { square: 'd5', brush: 'yellow' },
                  { square: 'c6', brush: 'yellow' },
                ],
              },
              {
                fen: 'r4rk1/pp3ppp/3pb3/4p3/4P3/2N5/PP3PPP/R3R1K1 w - - 0 1',
                orientation: 'w',
                headline: 'El Puesto Avanzado eterno (Outpost)',
                explanation:
                  'Una casilla en campo rival (d5) que ningún peón enemigo puede atacar jamás y está apoyada por tu peón e4 es un puesto avanzado. Un caballo instalado ahí paraliza al rival; y si el rival lo cambia, obtienes un poderoso peón pasado.',
                arrows: [
                  { from: 'c3', to: 'd5', brush: 'green' },
                  { from: 'e4', to: 'd5', brush: 'blue' },
                ],
                highlightSquares: [{ square: 'd5', brush: 'green' }],
                demoMoves: [
                  {
                    uci: 'c3d5',
                    caption: '¡Cd5! El caballo aterriza en el agujero central donde ningún peón negro podrá echarlo.',
                    highlightSquares: [{ square: 'd5', brush: 'green' }],
                  },
                  {
                    uci: 'e6d5',
                    caption: 'Si las Negras entregan su alfil con ...Axd5 para eliminar al monstruo...',
                    arrows: [{ from: 'e4', to: 'd5', brush: 'green' }],
                  },
                  {
                    uci: 'e4d5',
                    caption: '¡exd5! Ahora tienes un peón pasado central protegido y abres la columna e para tu torre.',
                    arrows: [{ from: 'e1', to: 'e8', brush: 'blue' }],
                    highlightSquares: [{ square: 'd5', brush: 'green' }],
                  },
                  {
                    uci: 'a8c8',
                    caption: 'La transformación de puesto avanzado en peón pasado te deja con clara ventaja estratégica.',
                  },
                ],
              },
              {
                fen: '1r4k1/pp3ppp/8/8/8/8/PP3PPP/3R2K1 w - - 0 1',
                orientation: 'w',
                headline: 'Dominación en séptima fila paso a paso',
                explanation:
                  'Una torre en la séptima fila (o segunda si juegas con Negras) corta al rey enemigo en la última fila y ataca de costado toda la cadena de peones rivales, obligando a las piezas enemigas a la defensa pasiva.',
                arrows: [
                  { from: 'd1', to: 'd7', brush: 'green' },
                  { from: 'd7', to: 'b7', brush: 'yellow' },
                ],
                highlightSquares: [{ square: 'd7', brush: 'green' }],
                demoMoves: [
                  {
                    uci: 'd1d7',
                    caption: '¡Td7! Invades la séptima fila, cortas al rey negro en la octava y apuntas a b7 y f7.',
                    arrows: [{ from: 'd7', to: 'b7', brush: 'yellow' }],
                    highlightSquares: [{ square: 'd7', brush: 'green' }],
                  },
                  {
                    uci: 'g8f8',
                    caption: 'El rey negro intenta acercarse al centro para intentar expulsar tu torre.',
                  },
                  {
                    uci: 'd7c7',
                    caption: '¡Tc7! Mantienes al rey cortado y atas a la torre negra a la defensa pasiva de b7.',
                    highlightSquares: [{ square: 'c7', brush: 'green' }],
                  },
                  {
                    uci: 'f8e8',
                    caption: 'Las Negras apenas pueden moverse sin perder peones.',
                    arrows: [{ from: 'g1', to: 'f1', brush: 'green' }],
                  },
                  {
                    uci: 'g1f1',
                    caption: '¡Rf1! Con tu rival paralizado por la torre en séptima, tu rey marcha libre hacia el centro.',
                    highlightSquares: [{ square: 'f1', brush: 'green' }],
                  },
                ],
              },
            ],
          },
          {
            id: 'f-9-18-practice',
            sectionId: 'sec-18-outposts-pieces',
            kind: 'practice',
            title: 'Práctica 1: Ocupa casillas fuertes y cambia tu alfil malo',
            subtitle: 'Instala caballos eternos, invade la séptima y mejora tus piezas menores',
            exercises: [
              {
                id: 'ex-9-18-a',
                fen: 'r4rk1/pp3ppp/3pb3/4p3/4P3/2N5/PP3PPP/R3R1K1 w - - 0 1',
                orientation: 'w',
                prompt: 'Las Negras dejaron un puesto avanzado eterno en d5. ¡Instala tu caballo ahí y, si lo cambian, transforma tu ventaja en peón pasado en 2 jugadas!',
                steps: [
                  {
                    acceptedUcis: ['c3d5'],
                    opponentReplyUci: 'e6d5',
                    commonMistakes: {
                      c3b5: 'Cb5 ataca d6, pero permite ...Tfd8 y cedes la casilla central d5.',
                    },
                    praise: '¡Cd5! Ocupas el corazón del tablero y obligas a las Negras a entregar su alfil.',
                    whyNotHint: 'Lleva tu caballo de c3 a la casilla fuerte central d5.',
                    hintArrow: { from: 'c3', to: 'd5', brush: 'green' },
                  },
                  {
                    acceptedUcis: ['e4d5'],
                    praise: '¡exd5! Ahora dominas la columna abierta e y cuentas con un fuerte peón pasado.',
                    whyNotHint: 'Recaptura en d5 con tu peón de e4.',
                    hintArrow: { from: 'e4', to: 'd5', brush: 'green' },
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
                    commonMistakes: {
                      d1d8: 'Td8+ regala tu torre porque la torre negra de b8 captura Txd8!',
                    },
                    praise: '¡Td7! Tu torre en séptima ata al rey negro a la octava fila y apunta a todos sus peones.',
                    whyNotHint: 'Lleva tu torre de d1 hasta la séptima fila (d7).',
                    hintArrow: { from: 'd1', to: 'd7', brush: 'green' },
                  },
                ],
              },
              {
                id: 'ex-9-18-c',
                fen: 'r2q1rk1/pp3ppp/2pbpn2/3p4/3P4/1PP1PN2/P4PPP/RNBQ1RK1 w - - 0 11',
                orientation: 'w',
                prompt: 'Tu alfil de c1 choca contra tus peones c3 y e3 (alfil malo), mientras el alfil negro de d6 es muy activo. ¡Cámbialo y recaptura activando tu caballo en 2 jugadas!',
                steps: [
                  {
                    acceptedUcis: ['c1a3'],
                    opponentReplyUci: 'd6a3',
                    commonMistakes: {
                      c1b2: 'Ab2 deja tu alfil chocando igualmente contra tus propios peones c3-d4.',
                    },
                    praise: '¡Aa3! Excelente estrategia: cambias tu alfil malo por el mejor alfil del rival.',
                    whyNotHint: 'Lleva tu alfil de c1 a a3 ofreciendo el cambio directo contra el alfil negro de d6.',
                    hintArrow: { from: 'c1', to: 'a3', brush: 'green' },
                  },
                  {
                    acceptedUcis: ['b1a3'],
                    praise: '¡Cxa3! Eliminaste tu peor pieza y desarrollaste tu caballo de b1 con un solo plan.',
                    whyNotHint: 'Recaptura en a3 con tu caballo de b1.',
                    hintArrow: { from: 'b1', to: 'a3', brush: 'green' },
                  },
                ],
              },
            ],
          },
          {
            id: 'f-9-18-theory-2',
            sectionId: 'sec-18-outposts-pieces',
            kind: 'theory',
            title: 'Teoría 2: Maniobras de 2 saltos, cambio de alfil malo y pareja de alfiles',
            subtitle: 'Cómo planear rutas de caballo y potenciar tus piezas menores según la estructura',
            theorySteps: [
              {
                fen: 'r4rk1/pp3ppp/2p1pb2/3p4/3P4/2N1P3/PP3PPP/R2R2K1 w - - 0 16',
                orientation: 'w',
                headline: 'Maniobra de puesto avanzado de 2 saltos (Ca4 ... Cc5)',
                explanation:
                  'A veces el puesto avanzado soñado (c5) está a dos saltos de distancia. No temas pasar un turno con el caballo en el borde (Ca4) cuando su destino final es un puesto avanzado dominante que ningún peón podrá expulsar.',
                arrows: [
                  { from: 'c3', to: 'a4', brush: 'green' },
                  { from: 'a4', to: 'c5', brush: 'yellow' },
                ],
                highlightSquares: [{ square: 'c5', brush: 'green' }],
                demoMoves: [
                  {
                    uci: 'c3a4',
                    caption: '¡1.Ca4! El caballo inicia su ruta de dos saltos rumbo al puesto avanzado c5.',
                    arrows: [{ from: 'a4', to: 'c5', brush: 'green' }],
                    highlightSquares: [{ square: 'a4', brush: 'green' }],
                  },
                  {
                    uci: 'f8d8',
                    caption: 'Las Negras centralizan una torre sin poder evitar la llegada del caballo.',
                    arrows: [{ from: 'a4', to: 'c5', brush: 'green' }],
                  },
                  {
                    uci: 'a4c5',
                    caption: '¡2.Cc5! Aterrizaje perfecto: el caballo ataca b7, presiona e6 y paraliza el flanco de dama negro.',
                    arrows: [
                      { from: 'c5', to: 'b7', brush: 'green' },
                      { from: 'c5', to: 'e6', brush: 'yellow' },
                    ],
                    highlightSquares: [{ square: 'c5', brush: 'green' }],
                  },
                  {
                    uci: 'a8b8',
                    caption: 'Las Negras quedan atadas defendiendo b7 mientras tu caballo domina todo el tablero.',
                  },
                ],
              },
              {
                fen: 'r2q1rk1/pp3ppp/2pbpn2/3p4/3P4/1PP1PN2/P4PPP/RNBQ1RK1 w - - 0 11',
                orientation: 'w',
                headline: 'Cambiar tu alfil malo por el alfil bueno rival (Aa3 Axa3 Cxa3)',
                explanation:
                  'Una de las maniobras posicionales más clásicas en aperturas cerradas: en lugar de sufrir toda la partida con un alfil encerrado en c1, ofreces cambiarlo en a3 por el activo alfil enemigo de d6.',
                arrows: [{ from: 'c1', to: 'a3', brush: 'green' }],
                highlightSquares: [
                  { square: 'c1', brush: 'red' },
                  { square: 'd6', brush: 'yellow' },
                ],
                demoMoves: [
                  {
                    uci: 'c1a3',
                    caption: '¡Aa3! Ofreces el cambio directo de tu alfil pasivo por la mejor pieza menor negra.',
                    highlightSquares: [{ square: 'a3', brush: 'green' }],
                  },
                  {
                    uci: 'd6a3',
                    caption: 'Las Negras aceptan el cambio en a3.',
                    arrows: [{ from: 'b1', to: 'a3', brush: 'green' }],
                  },
                  {
                    uci: 'b1a3',
                    caption: '¡Cxa3! Te libraste de tu peor pieza y desarrollaste el caballo de b1 de una sola vez.',
                    highlightSquares: [{ square: 'a3', brush: 'green' }],
                  },
                ],
              },
              {
                fen: 'r4rk1/pp2nppp/2p1p3/3p4/3P4/2P1P3/PP1BBPPP/R4RK1 w - - 0 16',
                orientation: 'w',
                headline: 'La pareja de alfiles: abre el tablero con rupturas',
                explanation:
                  'Cuando posees los dos alfiles frente a caballo + alfil o dos caballos, ambos se complementan cubriendo casillas claras y oscuras. Tu plan estratégico es abrir diagonales con rupturas de peón (como c4 o e4).',
                tip: 'Si tienes pareja de alfiles, abre la posición; si juegas contra ella, mantén el centro cerrado.',
                arrows: [{ from: 'c3', to: 'c4', brush: 'green' }],
              },
            ],
          },
          {
            id: 'f-9-18-challenge',
            sectionId: 'sec-18-outposts-pieces',
            kind: 'challenge',
            title: 'Desafío: Dominio posicional y actividad de piezas',
            subtitle: 'Infiltra la séptima, ocupa e5, completa la ruta Ca4-Cc5 y abre líneas a tu pareja de alfiles',
            exercises: [
              {
                id: 'ex-9-18-ch1',
                fen: '4r1k1/pp3ppp/8/3p4/3P4/1P2P3/P4PPP/2R3K1 w - - 0 22',
                orientation: 'w',
                prompt: 'Tu torre domina la columna abierta c. ¡Invade la séptima fila atacando b7 y luego castiga la debilidad de d5 en 2 jugadas!',
                steps: [
                  {
                    acceptedUcis: ['c1c7'],
                    opponentReplyUci: 'e8b8',
                    commonMistakes: {
                      c1c5: 'Tc5 ataca d5, pero permite ...Td8 defendiendo fácilmente; Tc7! invade la séptima atando a la torre negra.',
                    },
                    praise: '¡Tc7! Obligas a la torre negra a replegarse pasivamente a b8 para defender b7.',
                    whyNotHint: 'Lleva tu torre de c1 hasta c7 para atacar b7 desde la séptima fila.',
                    hintArrow: { from: 'c1', to: 'c7', brush: 'green' },
                  },
                  {
                    acceptedUcis: ['c7d7'],
                    praise: '¡Td7! Ahora atacas el peón indefenso de d5 manteniendo a tu rival atado en la octava fila.',
                    whyNotHint: 'Desplaza tu torre en séptima a d7 para atacar el peón aislado de d5.',
                    hintArrow: { from: 'c7', to: 'd7', brush: 'green' },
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
                    commonMistakes: {
                      f3d2: 'Cd2 retrocede pasivamente cuando puedes dominar el tablero desde e5.',
                      d1d2: 'Td2 es demasiado lenta: ocupa primero el puesto avanzado central e5.',
                    },
                    praise: '¡Ce5! Puesto avanzado central que domina c6, d7, f7 y g6 al mismo tiempo.',
                    whyNotHint: 'Salta con tu caballo de f3 a la casilla fuerte central e5.',
                    hintArrow: { from: 'f3', to: 'e5', brush: 'green' },
                  },
                ],
              },
              {
                id: 'ex-9-18-ch3',
                fen: 'r4rk1/pp3ppp/2p1pb2/3p4/3P4/2N1P3/PP3PPP/R2R2K1 w - - 0 16',
                orientation: 'w',
                prompt: '¡Maniobra de puesto avanzado de 2 saltos! Lleva tu caballo desde c3 hasta el puesto avanzado dominante de c5 en 2 jugadas.',
                steps: [
                  {
                    acceptedUcis: ['c3a4'],
                    opponentReplyUci: 'f8d8',
                    commonMistakes: {
                      c3b5: 'Cb5 regala el caballo al peón negro de c6 (...cxb5).',
                      c3e2: 'Ce2 aleja el caballo del flanco de dama donde está el verdadero agujero c5.',
                    },
                    praise: '¡Ca4! Primer salto de la maniobra rumbo al puesto avanzado c5.',
                    whyNotHint: 'Lleva tu caballo de c3 a a4 con destino al puesto avanzado c5.',
                    hintArrow: { from: 'c3', to: 'a4', brush: 'green' },
                  },
                  {
                    acceptedUcis: ['a4c5'],
                    praise: '¡Cc5! Puesto avanzado inexpugnable atacando b7 y dominando todo el flanco de dama.',
                    whyNotHint: 'Completa la maniobra saltando con el caballo de a4 a c5.',
                    hintArrow: { from: 'a4', to: 'c5', brush: 'green' },
                  },
                ],
              },
              {
                id: 'ex-9-18-ch4',
                fen: 'r4rk1/pp2nppp/2p1p3/3p4/3P4/2P1P3/PP1BBPPP/R4RK1 w - - 0 16',
                orientation: 'w',
                prompt: 'Tienes la pareja de alfiles contra caballo y alfil. ¡Abre la posición con la ruptura temática c4 y activa tu alfil en 2 jugadas!',
                steps: [
                  {
                    acceptedUcis: ['c3c4'],
                    opponentReplyUci: 'd5c4',
                    commonMistakes: {
                      e2d3: 'Ad3 es pasiva si el centro sigue cerrado: con pareja de alfiles debes abrir diagonales con c4!',
                    },
                    praise: '¡c4! Abres el centro para que tu pareja de alfiles cobre vida plena.',
                    whyNotHint: 'Empuja tu peón de c3 a c4 para abrir diagonales a tus dos alfiles.',
                    hintArrow: { from: 'c3', to: 'c4', brush: 'green' },
                  },
                  {
                    acceptedUcis: ['e2c4'],
                    praise: '¡Axc4! Tus dos alfiles barren ahora ambas diagonales con clara ventaja posicional.',
                    whyNotHint: 'Recaptura en c4 con tu alfil de e2 activándolo en la gran diagonal a2-g8.',
                    hintArrow: { from: 'e2', to: 'c4', brush: 'green' },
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
        summary: 'Aplica el checklist del maestro: mejora tu peor pieza, dobla torres, haz profilaxis y crea dos debilidades.',
        lessons: [
          {
            id: 'f-10-19-theory',
            sectionId: 'sec-19-evaluate-plan',
            kind: 'theory',
            title: 'Teoría 1: Los 4 pilares para evaluar y trazar un plan',
            subtitle: 'Cómo piensan los maestros cuando terminan la apertura',
            theorySteps: [
              {
                fen: 'r2q1rk1/pp2bppp/2n1pn2/3p4/3P4/2PBPN2/PP3PPP/RNBQ1RK1 w - - 0 9',
                orientation: 'w',
                headline: 'Checklist de evaluación y mejorar tu peor pieza',
                explanation:
                  'Antes de mover revisa en orden: 1) Seguridad de ambos reyes, 2) Material, 3) Actividad de piezas (¿cuál es mi pieza peor colocada?), 4) Estructura de peones. Aquí activar el caballo dormido de b1 prepara de inmediato la ruptura central e4.',
                tip: 'Truco de Gran Maestro: localiza tu pieza menos activa y construye tu plan alrededor de mejorarla.',
                arrows: [
                  { from: 'b1', to: 'd2', brush: 'green' },
                  { from: 'e3', to: 'e4', brush: 'yellow' },
                ],
                highlightSquares: [{ square: 'b1', brush: 'yellow' }],
                demoMoves: [
                  {
                    uci: 'b1d2',
                    caption: '¡Cbd2! Mejoras tu peor pieza acercándola al centro para apoyar la ruptura e4.',
                    highlightSquares: [{ square: 'd2', brush: 'green' }],
                  },
                  {
                    uci: 'd8c7',
                    caption: 'Las Negras conectan sus torres y vigilan la casilla e5.',
                    arrows: [{ from: 'e3', to: 'e4', brush: 'green' }],
                  },
                  {
                    uci: 'e3e4',
                    caption: '¡e4! Con todas tus piezas coordinadas ejecutas la ruptura central temática.',
                    highlightSquares: [{ square: 'e4', brush: 'green' }],
                  },
                  {
                    uci: 'd5e4',
                    caption: 'Tras 10...dxe4 11.Cxe4, tus piezas dominan el centro y el alfil de c1 se activa al instante.',
                  },
                ],
              },
              {
                fen: '2r2rk1/pp3ppp/4p3/3p4/3P4/4PN2/PPR2PPP/5RK1 w - - 0 18',
                orientation: 'w',
                headline: 'Doblar torres para conquistar la columna abierta',
                explanation:
                  'Una torre sola en una columna abierta se neutraliza fácil, pero doblar ambas torres (Tc2 + Tf1-c1) crea una presión abrumadora que garantiza el dominio de la columna y la futura invasión en séptima.',
                arrows: [{ from: 'f1', to: 'c1', brush: 'green' }],
                highlightSquares: [{ square: 'c1', brush: 'green' }],
                demoMoves: [
                  {
                    uci: 'f1c1',
                    caption: '¡Tfc1! Doblas torres en la única columna abierta para abrumar a la torre negra de c8.',
                    arrows: [{ from: 'c1', to: 'c8', brush: 'green' }],
                    highlightSquares: [{ square: 'c1', brush: 'green' }],
                  },
                  {
                    uci: 'c8c2',
                    caption: 'Las Negras intentan aliviar la presión cambiando un par de torres.',
                    arrows: [{ from: 'c1', to: 'c2', brush: 'green' }],
                  },
                  {
                    uci: 'c1c2',
                    caption: '¡Txc2! Mantienes el control absoluto de la columna c y amenazas invadir con Tc7.',
                    arrows: [{ from: 'c2', to: 'c7', brush: 'yellow' }],
                    highlightSquares: [{ square: 'c2', brush: 'green' }],
                  },
                  {
                    uci: 'f8b8',
                    caption: 'Las Negras quedan reducidas a una defensa pasiva de b7.',
                  },
                ],
              },
              {
                fen: '2r2rk1/pp3ppp/4p3/3p4/3P4/4PN2/PP3PPP/R4RK1 w - - 0 20',
                orientation: 'w',
                headline: 'Nunca cedas gratis la única columna abierta',
                explanation:
                  'Si existe una única columna abierta en el tablero (aquí la columna c) y la domina el rival, tu prioridad estratégica es disputarla (Tac1) apoyado por tu otra torre para evitar que el oponente invada tu séptima fila.',
                arrows: [{ from: 'a1', to: 'c1', brush: 'green' }],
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
                fen: '2r2rk1/pp3ppp/4p3/3p4/3P4/4PN2/PP3PPP/R4RK1 w - - 0 20',
                orientation: 'w',
                prompt: 'La columna c es la única columna abierta y la domina la torre negra de c8. ¡Dispútala apoyado por tu otra torre y toma su control en 2 jugadas!',
                steps: [
                  {
                    acceptedUcis: ['a1c1'],
                    opponentReplyUci: 'c8c1',
                    commonMistakes: {
                      f1c1: 'Tfc1 también disputa, pero Tac1 activa tu torre pasiva de a1 manteniendo la de f1 defendiendo c1.',
                    },
                    praise: '¡Tac1! Disputas la única columna abierta con total seguridad.',
                    whyNotHint: 'Lleva tu torre de a1 a la columna abierta c1 para oponerte a la torre negra de c8.',
                    hintArrow: { from: 'a1', to: 'c1', brush: 'green' },
                  },
                  {
                    acceptedUcis: ['f1c1'],
                    praise: '¡Txc1! Ahora TÚ dominas la única columna abierta y amenazas Tc7.',
                    whyNotHint: 'Recaptura en c1 con tu torre de f1.',
                    hintArrow: { from: 'f1', to: 'c1', brush: 'green' },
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
                    commonMistakes: {
                      a1d1: 'Tad1 es buena jugada posicional, pero deja escapar el peón central gratis en e5.',
                    },
                    praise: '¡Cxe5! Combina siempre evaluación estratégica con chequeo táctico.',
                    whyNotHint: 'Tu caballo de f3 puede capturar directamente el peón central negro indefenso de e5.',
                    hintArrow: { from: 'f3', to: 'e5', brush: 'green' },
                  },
                ],
              },
              {
                id: 'ex-10-19-c',
                fen: 'r2q1rk1/pp2bppp/2n1pn2/3p4/3P4/2PBPN2/PP3PPP/RNBQ1RK1 w - - 0 9',
                orientation: 'w',
                prompt: 'Aplica la regla de mejorar tu peor pieza (Cb1) y ejecuta después la ruptura central temática en 2 jugadas.',
                steps: [
                  {
                    acceptedUcis: ['b1d2'],
                    opponentReplyUci: 'd8c7',
                    commonMistakes: {
                      e3e4: 'Si empujas e4 antes de sacar Cb1, tras ...dxe4 pierdes un peón central.',
                    },
                    praise: '¡Cbd2! Mejoras tu pieza menos activa preparando e4.',
                    whyNotHint: 'Desarrolla tu caballo de b1 a d2 para apoyar el avance e4.',
                    hintArrow: { from: 'b1', to: 'd2', brush: 'green' },
                  },
                  {
                    acceptedUcis: ['e3e4'],
                    praise: '¡e4! Ruptura central ejecutada con total coordinación de piezas.',
                    whyNotHint: 'Ahora que d2 sostiene e4, empuja tu peón de e3 a e4.',
                    hintArrow: { from: 'e3', to: 'e4', brush: 'green' },
                  },
                ],
              },
            ],
          },
          {
            id: 'f-10-19-theory-2',
            sectionId: 'sec-19-evaluate-plan',
            kind: 'theory',
            title: 'Teoría 2: Centralización del rey, dos debilidades y profilaxis',
            subtitle: 'Las herramientas de Karpov y Carlsen para estirar y quebrar defensas sólidas',
            theorySteps: [
              {
                fen: '6k1/pp3ppp/4p3/3p4/3P4/4P3/PP3PPP/6K1 w - - 0 32',
                orientation: 'w',
                headline: 'Activar al Rey en cuanto caen las damas',
                explanation:
                  'Al entrar al final, el rey deja de ser una pieza frágil y pasa a ser un guerrero de 4 puntos. Centralizar tu rey antes que el rival (Rf1-e2-d3) suele marcar la diferencia entre ganar o empatar.',
                arrows: [
                  { from: 'g1', to: 'f1', brush: 'green' },
                  { from: 'f1', to: 'e2', brush: 'yellow' },
                ],
                demoMoves: [
                  {
                    uci: 'g1f1',
                    caption: '¡Rf1! Primer paso decidido hacia el centro al desaparecer las damas.',
                    highlightSquares: [{ square: 'f1', brush: 'green' }],
                  },
                  {
                    uci: 'g8f8',
                    caption: 'El rey negro también busca el centro.',
                    arrows: [{ from: 'f1', to: 'e2', brush: 'green' }],
                  },
                  {
                    uci: 'f1e2',
                    caption: '¡Re2! Ganas espacio central acercándote a los peones clave.',
                    highlightSquares: [{ square: 'e2', brush: 'green' }],
                  },
                  {
                    uci: 'f8e7',
                    caption: 'Carrera por las casillas centrales.',
                    arrows: [{ from: 'e2', to: 'd3', brush: 'green' }],
                  },
                  {
                    uci: 'e2d3',
                    caption: '¡Rd3! Rey idealmente centralizado controlando c4, e4 y todo el final.',
                    highlightSquares: [{ square: 'd3', brush: 'green' }],
                  },
                ],
              },
              {
                fen: '8/6pp/3k4/P7/4K1PP/8/8/8 w - - 0 40',
                orientation: 'w',
                headline: 'El principio de las dos debilidades paso a paso',
                explanation:
                  'Un buen defensor suele sostener una sola debilidad. Para quebrar una defensa, usa una debilidad en un flanco como señuelo (el peón pasado a5) para apartar al rey rival y luego invade el segundo frente en el extremo opuesto.',
                tip: 'Estira al rival entre dos extremos del tablero hasta que no pueda llegar a ambos a la vez.',
                arrows: [
                  { from: 'a5', to: 'a6', brush: 'green' },
                  { from: 'e4', to: 'e5', brush: 'yellow' },
                ],
                highlightSquares: [
                  { square: 'a5', brush: 'green' },
                  { square: 'g7', brush: 'red' },
                ],
                demoMoves: [
                  {
                    uci: 'a5a6',
                    caption: '¡1.a6! Primera debilidad: obligas al rey negro a abandonar el centro para detener el peón.',
                    highlightSquares: [{ square: 'a6', brush: 'green' }],
                  },
                  {
                    uci: 'd6c6',
                    caption: 'El rey negro está forzado a viajar al flanco de dama para frenar a7-a8.',
                    arrows: [{ from: 'e4', to: 'e5', brush: 'green' }],
                  },
                  {
                    uci: 'e4e5',
                    caption: '¡2.Re5! Mientras el rey rival está atado en la columna c, tu rey invade el flanco de rey.',
                    highlightSquares: [{ square: 'e5', brush: 'green' }],
                  },
                  {
                    uci: 'c6b6',
                    caption: 'El rey negro se acerca a cobrar el señuelo a6, pero queda a años luz de sus peones g7-h7.',
                    arrows: [{ from: 'e5', to: 'e6', brush: 'green' }],
                  },
                  {
                    uci: 'e5e6',
                    caption: '¡3.Re6! Tu rey arrasa los peones del segundo frente y corona fácilmente en el flanco de rey.',
                    arrows: [{ from: 'e6', to: 'f7', brush: 'yellow' }],
                    highlightSquares: [{ square: 'e6', brush: 'green' }],
                  },
                ],
              },
              {
                fen: 'r1bq1rk1/ppp2ppp/2np1n2/2b1p3/2B1P3/2NP1N2/PPP2PPP/R1BQ1RK1 w - - 2 7',
                orientation: 'w',
                headline: 'Profilaxis: pregúntate «¿Qué quiere hacer mi rival?»',
                explanation:
                  'Antes de ejecutar tu plan, mira qué molesta idea prepara tu oponente (como ...Ag4 clavando tu caballo de f3) y prevéngala con una jugada útil como h3 o Ae3.',
                tip: 'Una gran jugada profiláctica frena el plan rival mientras mejora tu propia posición.',
                arrows: [{ from: 'h2', to: 'h3', brush: 'green' }],
              },
            ],
          },
          {
            id: 'f-10-19-challenge',
            sectionId: 'sec-19-evaluate-plan',
            kind: 'challenge',
            title: 'Desafío: Pensamiento estratégico completo',
            subtitle: 'Dobla torres, aplica profilaxis, centraliza al rey y ejecuta las dos debilidades',
            exercises: [
              {
                id: 'ex-10-19-ch1',
                fen: '2r2rk1/pp3ppp/4p3/3p4/3P4/4PN2/PPR2PPP/5RK1 w - - 0 18',
                orientation: 'w',
                prompt: 'Tu torre de c2 presiona la única columna abierta. ¡Dobla torres y asegura el control absoluto de la columna en 2 jugadas!',
                steps: [
                  {
                    acceptedUcis: ['f1c1'],
                    opponentReplyUci: 'c8c2',
                    commonMistakes: {
                      c2c8: 'Txc8 Txc8 cede el dominio de la columna abierta a la torre negra restante.',
                    },
                    praise: '¡Tfc1! Torres dobladas en la única columna abierta.',
                    whyNotHint: 'Lleva tu torre de f1 a c1 para doblar torres en la columna abierta c.',
                    hintArrow: { from: 'f1', to: 'c1', brush: 'green' },
                  },
                  {
                    acceptedUcis: ['c1c2'],
                    praise: '¡Txc2! Columna c bajo tu control total con amenaza inmediata de Tc7.',
                    whyNotHint: 'Recaptura en c2 con tu torre de c1.',
                    hintArrow: { from: 'c1', to: 'c2', brush: 'green' },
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
                    commonMistakes: {
                      c3a4: 'Ca4 busca el alfil de c5 pero permite ...Ab6 y además desatiende ...Ag4.',
                    },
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
                prompt: 'Ya no quedan piezas pesadas en el tablero: ¡centraliza tu rey decididamente en 2 jugadas!',
                steps: [
                  {
                    acceptedUcis: ['g1f1'],
                    opponentReplyUci: 'g8f8',
                    commonMistakes: {
                      h2h3: 'h3 pierde un tiempo valioso en un final de reyes donde cada paso hacia el centro decide.',
                    },
                    praise: '¡Rf1! Primer paso clave para centralizar tu rey.',
                    whyNotHint: 'Mueve tu rey de g1 hacia el centro (f1).',
                    hintArrow: { from: 'g1', to: 'f1', brush: 'green' },
                  },
                  {
                    acceptedUcis: ['f1e2'],
                    praise: '¡Re2! Tu rey avanza con determinación rumbo a d3 para dominar el final.',
                    whyNotHint: 'Sigue avanzando tu rey hacia el centro (e2).',
                    hintArrow: { from: 'f1', to: 'e2', brush: 'green' },
                  },
                ],
              },
              {
                id: 'ex-10-19-ch4',
                fen: '8/8/3k2p1/P6p/4KP1P/6P1/8/8 w - - 0 40',
                orientation: 'w',
                prompt: '¡Principio de las dos debilidades en acción! Usa tu peón pasado alejado como señuelo e invade el flanco de rey negro en 3 jugadas exactas.',
                steps: [
                  {
                    acceptedUcis: ['a5a6'],
                    opponentReplyUci: 'd6c6',
                    commonMistakes: {
                      e4d4: 'Rd4 mantiene al rey negro bien situado en el centro; empuja primero a6! para forzarlo a abandonar el flanco de rey.',
                      f4f5: 'f5?? regala un peón ante ...gxf5 y pierdes la fuerza de tus dos debilidades.',
                    },
                    praise: '¡a6! Obligas al rey negro a abandonar el centro hacia el flanco de dama.',
                    whyNotHint: 'Empuja primero tu peón pasado de a5 a a6 para alejar al rey negro.',
                    hintArrow: { from: 'a5', to: 'a6', brush: 'green' },
                  },
                  {
                    acceptedUcis: ['e4e5'],
                    opponentReplyUci: 'c6b6',
                    praise: '¡Re5! Mientras el rey negro va tras el señuelo a6, tu rey irrumpe en el flanco de rey.',
                    whyNotHint: 'Avanza tu rey a e5 aprovechando que el rey negro se apartó hacia la columna c.',
                    hintArrow: { from: 'e4', to: 'e5', brush: 'green' },
                  },
                  {
                    acceptedUcis: ['e5f6'],
                    praise: '¡Rf6! Atacas directamente g6: el principio de las dos debilidades quiebra la defensa negra por completo.',
                    whyNotHint: 'Infiltra tu rey en f6 atacando el peón negro de g6.',
                    hintArrow: { from: 'e5', to: 'f6', brush: 'green' },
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
        summary: 'Profilaxis, simplificación forzada, oposición en 6.ª, Regla de Tarrasch y técnica sin ahogado.',
        lessons: [
          {
            id: 'f-10-20-theory',
            sectionId: 'sec-20-convert-advantage',
            kind: 'theory',
            title: 'Teoría 1: Profilaxis y simplificación táctica ganadora',
            subtitle: 'Lo más difícil en ajedrez es ganar una posición ganada: hazlo fácil y sin sustos',
            theorySteps: [
              {
                fen: '3rk3/5ppp/8/8/8/5B2/5PPP/3R2K1 w - - 0 30',
                orientation: 'w',
                headline: '1. Profilaxis: elimina la última pieza activa del rival',
                explanation:
                  'Cuando llevas un alfil limpio de ventaja, el único peligro es sufrir un mate del pasillo (por ejemplo Ae4?? Td1#). Antes de cobrar peones, elimina la última torre rival con Txd8+ y entra en un final 100% libre de sustos.',
                tip: 'No tengas prisa cuando estás ganado: el tiempo corre a favor de quien tiene más material.',
                arrows: [{ from: 'd1', to: 'd8', brush: 'green' }],
                highlightSquares: [{ square: 'd8', brush: 'red' }],
                demoMoves: [
                  {
                    uci: 'd1d8',
                    caption: '¡Txd8+! Eliminas la única torre enemiga y con ella todo riesgo de mate del pasillo.',
                    highlightSquares: [{ square: 'd8', brush: 'green' }],
                  },
                  {
                    uci: 'e8d8',
                    caption: 'Las Negras están forzadas a recapturar en d8.',
                    arrows: [{ from: 'g1', to: 'f1', brush: 'green' }],
                  },
                  {
                    uci: 'g1f1',
                    caption: '¡Rf1! Sin torres en el tablero desaparece el contrajuego y centralizas el rey para ganar fácil.',
                    highlightSquares: [{ square: 'f1', brush: 'green' }],
                  },
                ],
              },
              {
                fen: '4k3/pp3ppp/8/8/2q5/2N5/PPQ2PPP/4K3 w - - 0 35',
                orientation: 'w',
                headline: '2. Simplificación táctica forzada (De4+ Dxe4 Cxe4)',
                explanation:
                  'Cuando tienes ventaja de material, cambiar piezas (sobre todo las damas) reduce el contrajuego rival a cero. Busca jaques o clavadas que FUERCEN el cambio de damas hacia un final trivialmente ganado.',
                arrows: [{ from: 'c2', to: 'e4', brush: 'green' }],
                highlightSquares: [{ square: 'c4', brush: 'yellow' }],
                demoMoves: [
                  {
                    uci: 'c2e4',
                    caption: '¡1.De4+! Jaque al rey negro y ataque simultáneo a la dama de c4: fuerzas el cambio.',
                    arrows: [
                      { from: 'e4', to: 'e8', brush: 'green' },
                      { from: 'e4', to: 'c4', brush: 'green' },
                    ],
                    highlightSquares: [{ square: 'e4', brush: 'green' }],
                  },
                  {
                    uci: 'c4e4',
                    caption: 'Las Negras no tienen otra opción que cambiar damas en e4.',
                    arrows: [{ from: 'c3', to: 'e4', brush: 'green' }],
                  },
                  {
                    uci: 'c3e4',
                    caption: '¡2.Cxe4! Final con un caballo limpio de ventaja y cero contrajuego para el rival.',
                    highlightSquares: [{ square: 'e4', brush: 'green' }],
                  },
                ],
              },
              {
                fen: '8/5pk1/6p1/2P4p/8/5K2/6PP/8 w - - 0 40',
                orientation: 'w',
                headline: '3. Cambia piezas, conserva peones y empuja tu pasado',
                explanation:
                  'Con ventaja de material cambia piezas pero conserva tus peones para poder coronar. Un peón pasado alejado obliga al rey enemigo a correr tras él mientras tu rey recoge el resto del tablero.',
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
            subtitle: 'Elimina el contrajuego rival, empuja el pasado y liquida hacia un final ganado',
            exercises: [
              {
                id: 'ex-10-20-a',
                fen: '3rk3/5ppp/8/8/8/5B2/5PPP/3R2K1 w - - 0 30',
                orientation: 'w',
                prompt: 'Llevas un alfil limpio de ventaja, pero tu primera fila es vulnerable. ¡Elimina la torre rival y empieza a centralizar tu rey en 2 jugadas!',
                steps: [
                  {
                    acceptedUcis: ['d1d8'],
                    opponentReplyUci: 'e8d8',
                    commonMistakes: {
                      f3e4: '¡Peligro mortal! Si apartas el alfil descuidando la primera fila, 1...Td1# te da jaque mate.',
                      f3c6: 'Ac6+ da jaque pero mantiene vivas las torres; tras ...Re7 sigues exponiendo tu primera fila. Cambiar torres con Txd8+ liquida todo contrajuego al instante.',
                    },
                    praise: '¡Txd8+! Eliminas el único foco de contrajuego rival.',
                    whyNotHint: 'Cambia la torre negra en d8 con jaque para eliminar cualquier riesgo de mate del pasillo.',
                    hintArrow: { from: 'd1', to: 'd8', brush: 'green' },
                  },
                  {
                    acceptedUcis: ['g1f1'],
                    praise: '¡Rf1! Rey hacia el centro con un alfil limpio de ventaja: victoria técnica garantizada.',
                    whyNotHint: 'Mueve tu rey de g1 a f1 para activarlo hacia el centro del tablero.',
                    hintArrow: { from: 'g1', to: 'f1', brush: 'green' },
                  },
                ],
              },
              {
                id: 'ex-10-20-b',
                fen: '8/8/5pk1/5p2/2P2P2/5K2/8/8 w - - 0 42',
                orientation: 'w',
                prompt: 'Tienes un peón pasado alejado en c4 mientras el rey negro vigila el flanco de rey. ¡Avánzalo 2 pasos para desviar al rey enemigo!',
                steps: [
                  {
                    acceptedUcis: ['c4c5'],
                    opponentReplyUci: 'g6f7',
                    commonMistakes: {
                      f3e3: 'Re3 es pasiva: empuja primero el peón pasado de c4 para obligar al rey negro a abandonar f5.',
                    },
                    praise: '¡c5! El peón pasado alejado obliga al rey negro a correr hacia el flanco de dama.',
                    whyNotHint: 'Empuja tu peón pasado de c4 hacia c5 para crear la amenaza de coronación.',
                    hintArrow: { from: 'c4', to: 'c5', brush: 'green' },
                  },
                  {
                    acceptedUcis: ['c5c6'],
                    praise: '¡c6! El rey negro queda atrapado persiguiendo el peón y tu rey recogerá los peones del flanco de rey.',
                    whyNotHint: 'Sigue empujando tu peón pasado hasta c6.',
                    hintArrow: { from: 'c5', to: 'c6', brush: 'green' },
                  },
                ],
              },
              {
                id: 'ex-10-20-c',
                fen: '4k3/pp3ppp/8/8/2q5/2N5/PPQ2PPP/4K3 w - - 0 35',
                orientation: 'w',
                prompt: 'Llevas un caballo limpio de ventaja. Fuerza el cambio inmediato de damas con un jaque doble y recaptura en 2 jugadas.',
                steps: [
                  {
                    acceptedUcis: ['c2e4'],
                    opponentReplyUci: 'c4e4',
                    commonMistakes: {
                      c2e2: 'De2+ también ofrece el cambio, pero De4+ centraliza además tu caballo al recapturar en e4.',
                    },
                    praise: '¡De4+! Jaque y ataque directo a la dama de c4: fuerzas el cambio de damas.',
                    whyNotHint: 'Lleva tu dama de c2 a e4 dando jaque al rey de e8 y atacando la dama negra de c4.',
                    hintArrow: { from: 'c2', to: 'e4', brush: 'green' },
                  },
                  {
                    acceptedUcis: ['c3e4'],
                    praise: '¡Cxe4! Sin damas en el tablero y con un caballo de ventaja, la conversión es trivial.',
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
            title: 'Teoría 2: Oposición en 6.ª, Regla de Tarrasch y evitar el ahogado',
            subtitle: 'Las 3 técnicas finales imprescindibles para convertir cualquier ventaja en victoria',
            theorySteps: [
              {
                fen: '4k3/8/8/3K4/4P3/8/8/8 w - - 0 50',
                orientation: 'w',
                headline: 'Técnica de oposición en 6.ª fila jugada a jugada',
                explanation:
                  'En finales de Rey y Peón contra Rey, empujar el peón demasiado pronto (e5??) regala la oposición a ...Re7 y permite tablas. Llevar primero tu Rey a la 6.ª fila delante del peón garantiza matemáticamente la coronación.',
                tip: 'Regla de oro de finales de peones: primero el Rey abre paso hasta la 6.ª fila; el peón camina detrás.',
                arrows: [{ from: 'd5', to: 'e6', brush: 'green' }],
                highlightSquares: [{ square: 'e6', brush: 'green' }],
                demoMoves: [
                  {
                    uci: 'd5e6',
                    caption: '¡1.Re6! Tu rey conquista la 6.ª fila delante del peón: pase lo que pase, coronarás.',
                    highlightSquares: [{ square: 'e6', brush: 'green' }],
                  },
                  {
                    uci: 'e8f8',
                    caption: '1...Rf8: el rey negro intenta estorbar desde el costado.',
                    arrows: [{ from: 'e4', to: 'e5', brush: 'green' }],
                  },
                  {
                    uci: 'e4e5',
                    caption: '¡2.e5! Ahora sí avanzas el peón porque tu rey ya domina la 6.ª fila.',
                    highlightSquares: [{ square: 'e5', brush: 'green' }],
                  },
                  {
                    uci: 'f8e8',
                    caption: '2...Re8: las Negras vuelven frente al peón intentando mantener la barrera.',
                    arrows: [{ from: 'e6', to: 'f6', brush: 'green' }],
                  },
                  {
                    uci: 'e6f6',
                    caption: '¡3.Rf6! Te apartas hacia el costado preparando el avance decisivo sin dar oposición.',
                    highlightSquares: [{ square: 'f6', brush: 'green' }],
                  },
                  {
                    uci: 'e8f8',
                    caption: '3...Rf8: aunque las Negras tomen oposición en f8, el peón aún tiene un tiempo de reserva.',
                    arrows: [{ from: 'e5', to: 'e6', brush: 'green' }],
                  },
                  {
                    uci: 'e5e6',
                    caption: '¡4.e6! Tras 4...Re8 5.e7 Rd7 6.Rf7 el peón corona imparable en e8.',
                    arrows: [{ from: 'e6', to: 'e8', brush: 'yellow' }],
                    highlightSquares: [{ square: 'e6', brush: 'green' }],
                  },
                ],
              },
              {
                fen: '2r5/5pk1/8/8/P7/8/5K2/4R3 w - - 0 40',
                orientation: 'w',
                headline: 'Regla de Tarrasch paso a paso: torre DETRÁS del peón pasado',
                explanation:
                  'En finales de torres, coloca siempre tu torre DETRÁS del peón pasado (propio o rival): a medida que el peón avanza hacia la coronación, tu torre gana movilidad mientras la torre rival queda pasiva y atada.',
                tip: 'Una torre delante de un peón pasado se asfixia; detrás de él se vuelve cada jugada más poderosa.',
                arrows: [{ from: 'e1', to: 'a1', brush: 'green' }],
                highlightSquares: [{ square: 'a1', brush: 'green' }],
                demoMoves: [
                  {
                    uci: 'e1a1',
                    caption: '¡1.Ta1! Aplicas la Regla de Tarrasch situando tu torre detrás del peón pasado de a4.',
                    arrows: [{ from: 'a1', to: 'a8', brush: 'green' }],
                    highlightSquares: [{ square: 'a1', brush: 'green' }],
                  },
                  {
                    uci: 'c8a8',
                    caption: 'La torre negra intenta frenarlo desde delante, quedando pasiva en la columna a.',
                    arrows: [{ from: 'a4', to: 'a5', brush: 'green' }],
                  },
                  {
                    uci: 'a4a5',
                    caption: '¡2.a5! Cada paso de tu peón le da todavía más casillas activas a tu torre de a1.',
                    highlightSquares: [{ square: 'a5', brush: 'green' }],
                  },
                  {
                    uci: 'a8a6',
                    caption: 'La torre negra queda completamente atada bloqueando el peón.',
                    arrows: [{ from: 'f2', to: 'e3', brush: 'green' }],
                  },
                  {
                    uci: 'f2e3',
                    caption: '¡3.Re3! Mientras el rival está paralizado en a6, tu rey marcha tranquilo al centro para decidir.',
                    highlightSquares: [{ square: 'e3', brush: 'green' }],
                  },
                ],
              },
              {
                fen: 'k7/8/1K6/8/8/8/8/2Q5 w - - 0 60',
                orientation: 'w',
                headline: 'Último filtro de seguridad: evita el ahogado',
                explanation:
                  'Cuando estás a punto de dar mate con gran ventaja material, revisa siempre que tu jugada dé jaque o deje al rey rival al menos una casilla legal: aquí Dc7?? ahoga al rey en a8 (tablas), mientras Dc8# gana en el acto.',
                arrows: [
                  { from: 'c1', to: 'c8', brush: 'green' },
                  { from: 'c1', to: 'c7', brush: 'red' },
                ],
                highlightSquares: [
                  { square: 'c8', brush: 'green' },
                  { square: 'c7', brush: 'red' },
                ],
              },
            ],
          },
          {
            id: 'f-10-20-challenge',
            sectionId: 'sec-20-convert-advantage',
            kind: 'challenge',
            title: 'Desafío Final: Técnica de Maestro',
            subtitle: 'Domina la oposición en 6.ª, Tarrasch, liquidación táctica y el mate sin ahogado',
            exercises: [
              {
                id: 'ex-10-20-ch1',
                fen: '4k3/8/8/3K4/4P3/8/8/8 w - - 0 50',
                orientation: 'w',
                prompt: 'Final clásico de Rey y Peón contra Rey. Ejecuta los 3 primeros pasos de la técnica de 6.ª fila que garantizan la coronación.',
                steps: [
                  {
                    acceptedUcis: ['d5e6'],
                    opponentReplyUci: 'e8f8',
                    commonMistakes: {
                      e4e5: '¡Error teórico! Avanzar e5?? permite 1...Re7 tomando la oposición y las Negras salvan tablas.',
                      d5d6: 'Rd6 también gana, pero Re6 ocupa directamente la casilla clave delante del peón con máxima precisión.',
                    },
                    praise: '¡1.Re6! Ocupas la sexta fila delante de tu peón.',
                    whyNotHint: 'Avanza tu Rey delante del peón hasta la sexta fila (e6) antes de empujar e4.',
                    hintArrow: { from: 'd5', to: 'e6', brush: 'green' },
                  },
                  {
                    acceptedUcis: ['e4e5'],
                    opponentReplyUci: 'f8e8',
                    commonMistakes: {
                      e6d7: 'Rd7 permite ...Rf7 y complicas innecesariamente; con el rey ya en 6.ª, empuja e5!',
                    },
                    praise: '¡2.e5! El peón avanza escoltado por tu rey en sexta fila.',
                    whyNotHint: 'Empuja ahora tu peón de e4 a e5.',
                    hintArrow: { from: 'e4', to: 'e5', brush: 'green' },
                  },
                  {
                    acceptedUcis: ['e6f6', 'e6d6'],
                    praise: '¡Excelente técnica! Tras ...Rf8 sigue e6 y coronación imparable en e8.',
                    whyNotHint: 'Aparta tu rey un paso lateral en sexta fila (Rf6 o Rd6) preparando e6.',
                    hintArrow: { from: 'e6', to: 'f6', brush: 'green' },
                  },
                ],
              },
              {
                id: 'ex-10-20-ch2',
                fen: '2r5/5pk1/8/8/P7/8/5K2/4R3 w - - 0 40',
                orientation: 'w',
                prompt: 'Final de torres con peón pasado en a4. ¡Aplica la Regla de Tarrasch y pon en marcha tu peón en 2 jugadas!',
                steps: [
                  {
                    acceptedUcis: ['e1a1'],
                    opponentReplyUci: 'c8a8',
                    commonMistakes: {
                      a4a5: 'Si empujas a5 antes de llevar la torre detrás, las Negras responden ...Tc5 o ...Ta8 frenando tu actividad.',
                      e1e7: 'Te7 descuida tu gran baza (el peón pasado) permitiendo ...Tc4 ganando el peón de a4.',
                    },
                    praise: '¡Ta1! Torre detrás del peón pasado según la Regla de Tarrasch.',
                    whyNotHint: 'Coloca tu torre detrás de tu peón pasado en la columna a (a1).',
                    hintArrow: { from: 'e1', to: 'a1', brush: 'green' },
                  },
                  {
                    acceptedUcis: ['a4a5'],
                    praise: '¡a5! Tu peón avanza libre mientras la torre negra queda atada en la columna a.',
                    whyNotHint: 'Empuja tu peón pasado de a4 a a5 respaldado por tu torre de a1.',
                    hintArrow: { from: 'a4', to: 'a5', brush: 'green' },
                  },
                ],
              },
              {
                id: 'ex-10-20-ch3',
                fen: '5k2/pp3ppp/8/3q4/3B4/8/PP1Q1PPP/6K1 w - - 0 32',
                orientation: 'w',
                prompt: 'Tienes un alfil limpio de más y la dama negra está alineada en la columna d. ¡Liquida la partida con un golpe táctico a la descubierta en 2 jugadas!',
                steps: [
                  {
                    acceptedUcis: ['d4g7'],
                    opponentReplyUci: 'f8g7',
                    commonMistakes: {
                      d4c3: 'Ac3 protege el alfil pero desperdicia el jaque a la descubierta Axg7+ que gana la dama negra al instante.',
                      d2b4: 'Db4+ da jaque, pero Axg7+! decide la partida en el acto.',
                    },
                    praise: '¡Axg7+!! Ataque a la descubierta con jaque que deja la dama negra de d5 indefensa.',
                    whyNotHint: 'Aparta tu alfil de d4 dando jaque (Axg7+) para descubrir el ataque de tu dama sobre d5.',
                    hintArrow: { from: 'd4', to: 'g7', brush: 'green' },
                  },
                  {
                    acceptedUcis: ['d2d5'],
                    praise: '¡Dxd5! Conversión limpia y definitiva: la partida queda sentenciada.',
                    whyNotHint: 'Captura la dama negra indefensa en d5 con tu dama.',
                    hintArrow: { from: 'd2', to: 'd5', brush: 'green' },
                  },
                ],
              },
              {
                id: 'ex-10-20-ch4',
                fen: 'k7/8/1K6/8/8/8/8/2Q5 w - - 0 60',
                orientation: 'w',
                prompt: '¡Último golpe del curso! Da jaque mate limpio en 1 jugada sin caer en la trampa del ahogado.',
                steps: [
                  {
                    acceptedUcis: ['c1c8'],
                    commonMistakes: {
                      c1c7: '¡Ahogado! Dc7 deja al rey negro en a8 sin jaque y sin jugadas legales (tablas).',
                      c1a1: 'Da1+ da jaque, pero permite ...Rb8 retrasando el mate cuando ya tienes mate en 1 en c8.',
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
