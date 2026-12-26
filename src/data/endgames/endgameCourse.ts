import type {
  FundamentalChapter,
  FundamentalLesson,
  FundamentalSection,
} from '../../types/fundamentals';

/**
 * Curso Completo de Finales de Ajedrez (estilo Lotus Chess · 6 Capítulos · 12 Secciones · 48 Lecciones):
 * Cap. 1 (Básico):     Mates elementales con rey solo (Sec. 1 Dama/Torre · Sec. 2 Dos alfiles y ahogado)
 * Cap. 2 (Básico):     Finales de Reyes y Peones (Sec. 3 Cuadrado y peón alejado · Sec. 4 Casillas clave y oposición)
 * Cap. 3 (Intermedio): Finales de Peones Avanzados (Sec. 5 Oposición distante/triangulación · Sec. 6 Zugzwang y rupturas)
 * Cap. 4 (Intermedio): Finales de Torres (Sec. 7 Tarrasch, rey cortado y 7.ª fila · Sec. 8 Lucena y Philidor)
 * Cap. 5 (Avanzado):   Finales de Piezas Menores (Sec. 9 Alfiles mismo color · Sec. 10 Distinto color y Caballo vs. Alfil)
 * Cap. 6 (Maestría):   Finales de Dama y Conversión Maestra (Sec. 11 Dama vs. peón en 7.ª/perpetuo · Sec. 12 Dos debilidades y fortalezas)
 *
 * Cada sección sigue la progresión de 4 partes: Teoría 1 -> Práctica 1 -> Teoría 2 -> Desafío.
 * TODOS los FEN, demoMoves, flechas, casillas, commonMistakes y jugadas UCI están verificados por chess.js.
 */
export const ENDGAME_CHAPTERS: FundamentalChapter[] = [
  // =========================================================================
  // CAPÍTULO 1 — MATES ELEMENTALES CON REY SOLO
  // =========================================================================
  {
    number: 1,
    title: 'Mates elementales con rey solo',
    levelLabel: 'Básico',
    accentColor: '#2563EB',
    bannerGradient: 'from-[#1D4ED8] to-[#3B82F6]',
    sections: [
      // ---------------------------------------------------------------------
      // SECCIÓN 1 — Mate con Rey y Dama / Torre (técnica de caja)
      // ---------------------------------------------------------------------
      {
        id: 'eg-sec-1-queen-rook-mates',
        number: 1,
        chapterNumber: 1,
        title: 'Mate con Rey y Dama / Torre (técnica de caja)',
        summary:
          'Aprende a encerrar al rey solitario sin dar jaques inútiles y remata con precisión milimétrica usando Dama o Torre.',
        lessons: [
          {
            id: 'eg-1-1-theory',
            sectionId: 'eg-sec-1-queen-rook-mates',
            kind: 'theory',
            title: 'Teoría 1: La técnica de la caja con Dama',
            subtitle: 'Encoge la jaula a salto de caballo y evita el ahogado en la banda',
            theorySteps: [
              {
                fen: '8/8/8/4k3/8/8/2Q5/4K3 w - - 0 1',
                orientation: 'w',
                headline: 'El salto de caballo: encoger la caja sin jaques',
                explanation:
                  'Muchos jugadores persiguen al rey enemigo dando jaques sin sentido y solo consiguen dejarlo escapar por el centro. El método infalible consiste en colocar tu dama a «distancia de salto de caballo» del rey rival y copiar cada movimiento suyo hasta empujarlo a la banda.',
                tip: 'No des jaques con la dama mientras empujas al rey: colócala a salto de caballo y deja que la caja se encoja sola.',
                arrows: [{ from: 'c2', to: 'c4', brush: 'green' }],
                highlightSquares: [
                  { square: 'c4', brush: 'green' },
                  { square: 'e5', brush: 'red' },
                ],
                demoMoves: [
                  {
                    uci: 'c2c4',
                    caption:
                      'Dc4 coloca la dama a salto de caballo de Re5: corta la fila 4 y la columna c, reduciendo al rey negro a la esquina superior derecha.',
                    arrows: [
                      { from: 'c4', to: 'h4', brush: 'blue' },
                      { from: 'c4', to: 'c8', brush: 'blue' },
                    ],
                    highlightSquares: [{ square: 'c4', brush: 'green' }],
                  },
                  {
                    uci: 'e5f5',
                    caption:
                      'El rey negro se desplaza una casilla a la derecha intentando mantenerse lejos del borde.',
                    highlightSquares: [{ square: 'f5', brush: 'yellow' }],
                  },
                  {
                    uci: 'c4d4',
                    caption:
                      '¡Copiamos exactamente su paso! Dd4 sigue a salto de caballo de Rf5 y le roba también la columna d.',
                    arrows: [
                      { from: 'd4', to: 'h4', brush: 'blue' },
                      { from: 'd4', to: 'd8', brush: 'blue' },
                    ],
                    highlightSquares: [{ square: 'd4', brush: 'green' }],
                  },
                  {
                    uci: 'f5e6',
                    caption:
                      'El rey negro retrocede hacia la sexta fila buscando espacio.',
                    highlightSquares: [{ square: 'e6', brush: 'yellow' }],
                  },
                  {
                    uci: 'd4c5',
                    caption:
                      'Dc5 vuelve a copiar el movimiento manteniendo el salto de caballo: la caja ya se limita a las filas 6-8.',
                    arrows: [
                      { from: 'c5', to: 'h5', brush: 'blue' },
                      { from: 'c5', to: 'c8', brush: 'blue' },
                    ],
                    highlightSquares: [{ square: 'c5', brush: 'green' }],
                  },
                ],
              },
              {
                fen: '6k1/8/5Q2/8/8/8/8/4K3 w - - 0 1',
                orientation: 'w',
                headline: 'Detener la dama a tiempo y traer tu rey',
                explanation:
                  'En cuanto el rey rival toque el borde del tablero, ¡DETÉN tu dama! Deja que el rey enemigo oscile entre dos casillas (aquí g8 y h7) mientras tu propio rey camina con calma hasta la sexta fila para apoyar el mate. Así el riesgo de ahogado es exactamente cero.',
                tip: 'Regla de seguridad: una vez que el rey rival está en la banda con 2 casillas libres, no toques la dama hasta que llegue tu rey.',
                arrows: [
                  { from: 'e1', to: 'g4', brush: 'green' },
                  { from: 'g8', to: 'h7', brush: 'yellow' },
                ],
                highlightSquares: [
                  { square: 'f6', brush: 'blue' },
                  { square: 'g8', brush: 'yellow' },
                  { square: 'h7', brush: 'yellow' },
                ],
                demoMoves: [
                  {
                    uci: 'e1f2',
                    caption:
                      'La dama de f6 ya encierra al rey negro entre g8 y h7: empezamos la marcha de nuestro rey sin peligro de ahogado.',
                    arrows: [{ from: 'f2', to: 'g5', brush: 'green' }],
                    highlightSquares: [{ square: 'f2', brush: 'green' }],
                  },
                  {
                    uci: 'g8h7',
                    caption:
                      'El rey negro solo puede oscilar entre g8 y h7: está totalmente atrapado.',
                    highlightSquares: [{ square: 'h7', brush: 'yellow' }],
                  },
                  {
                    uci: 'f2g3',
                    caption:
                      'Seguimos avanzando con el rey blanco paso a paso rumbo a g5-g6.',
                    arrows: [{ from: 'g3', to: 'g6', brush: 'green' }],
                    highlightSquares: [{ square: 'g3', brush: 'green' }],
                  },
                  {
                    uci: 'h7g8',
                    caption: 'El rey negro vuelve a g8 sin poder escapar de la jaula.',
                    highlightSquares: [{ square: 'g8', brush: 'yellow' }],
                  },
                  {
                    uci: 'g3g4',
                    caption:
                      'En dos jugadas más nuestro rey alcanzará g6 o h6 para dar el jaque mate decisivo.',
                    arrows: [{ from: 'g4', to: 'g6', brush: 'green' }],
                    highlightSquares: [{ square: 'g6', brush: 'green' }],
                  },
                ],
              },
              {
                fen: '6k1/4Q3/8/6K1/8/8/8/8 w - - 0 1',
                orientation: 'w',
                headline: 'El remate final: el «beso de la muerte»',
                explanation:
                  'Cuando tu rey alcanza la sexta fila frente al rey enemigo y tu dama corta la séptima fila, el remate es inmediato: acercas tu rey para proteger la casilla g7 (dejando aún libre h8 para no ahogar) y rematas con Dg7# pegada al rey rival.',
                tip: 'Antes de mover tu rey en la sexta fila, comprueba siempre que el rey rival aún tenga al menos una casilla legal.',
                arrows: [
                  { from: 'g5', to: 'g6', brush: 'green' },
                  { from: 'e7', to: 'g7', brush: 'yellow' },
                ],
                highlightSquares: [
                  { square: 'g6', brush: 'green' },
                  { square: 'g7', brush: 'yellow' },
                ],
                demoMoves: [
                  {
                    uci: 'g5g6',
                    caption:
                      'Rg6 domina f7, g7 y h7; la casilla h8 sigue libre, así que no hay ahogado.',
                    arrows: [{ from: 'e7', to: 'g7', brush: 'green' }],
                    highlightSquares: [
                      { square: 'g6', brush: 'green' },
                      { square: 'h8', brush: 'yellow' },
                    ],
                  },
                  {
                    uci: 'g8h8',
                    caption: 'Única casilla legal del rey negro, que entra forzado en la esquina.',
                    highlightSquares: [{ square: 'h8', brush: 'red' }],
                  },
                  {
                    uci: 'e7g7',
                    caption:
                      '¡Dg7# Jaque mate! El «beso de la muerte»: la dama remata cara a cara protegida por su propio rey.',
                    arrows: [{ from: 'g6', to: 'g7', brush: 'blue' }],
                    highlightSquares: [
                      { square: 'g7', brush: 'green' },
                      { square: 'h8', brush: 'red' },
                    ],
                  },
                ],
              },
            ],
          },
          {
            id: 'eg-1-1-practice',
            sectionId: 'eg-sec-1-queen-rook-mates',
            kind: 'practice',
            title: 'Práctica 1: Encoge la caja y remata',
            subtitle: 'Aplica el salto de caballo y remata con Dama y Torre en 2 jugadas',
            exercises: [
              {
                id: 'eg-1-1-p1',
                fen: '8/8/8/3k4/8/8/1Q6/4K3 w - - 0 1',
                orientation: 'w',
                prompt:
                  'Encoge la caja colocando tu dama a distancia de salto de caballo del rey negro en d5 (sin dar jaques inútiles).',
                steps: [
                  {
                    acceptedUcis: ['b2b4', 'b2c3'],
                    commonMistakes: {
                      b2d2: 'Dar jaque en d2 permite que el rey negro escape hacia e4 o c4 en el centro. ¡Usa el salto de caballo sin jaque!',
                      b2b5: 'Db5+ da un jaque inútil y deja que el rey negro se acerque al centro con Rd4.',
                      b2e5: 'De5+ regala la dama directamente al rey negro con Rxe5.',
                    },
                    praise:
                      '¡Exacto! A salto de caballo cortas dos líneas a la vez y el rey negro ya no puede bajar al centro.',
                    whyNotHint:
                      'Busca una casilla a salto de caballo de d5 (como b4 o c3) que encierre al rey negro en la zona superior derecha.',
                    hintArrow: { from: 'b2', to: 'b4', brush: 'green' },
                    highlightSquares: [
                      { square: 'b4', brush: 'green' },
                      { square: 'c3', brush: 'green' },
                    ],
                  },
                ],
              },
              {
                id: 'eg-1-1-p2',
                fen: '8/8/8/8/2K5/8/4Q3/1k6 w - - 0 1',
                orientation: 'w',
                prompt:
                  'Tu dama ya corta la segunda fila y acorrala al rey negro en el borde inferior. Acerca tu rey sin ahogar y da jaque mate en 2 jugadas.',
                steps: [
                  {
                    acceptedUcis: ['c4b3'],
                    opponentReplyUci: 'b1a1',
                    commonMistakes: {
                      e2b2: '¡Cuidado! Todavía no está protegida b2: el rey negro capturaría tu dama con Rxb2.',
                      c4c3: 'Rc3 deja sin protección a2 y b2 tras Ra1 y retrasa el mate; Rb3 cierra a2, b2 y c2 de golpe.',
                      e2d3: 'Mover la dama hacia d3 suelta la segunda fila y permite Ra2 retrasando el mate.',
                    },
                    praise:
                      '¡Rb3! Controlas a2 y b2 y dejas a las Negras solo la esquina a1 sin ahogarlas.',
                    whyNotHint:
                      'Avanza tu rey a la tercera fila justo enfrente del rey negro (Rb3) para preparar el «beso de la muerte» en b2.',
                    hintArrow: { from: 'c4', to: 'b3', brush: 'green' },
                  },
                  {
                    acceptedUcis: ['e2b2', 'e2a2', 'e2e1', 'e2d1', 'e2f1'],
                    commonMistakes: {
                      e2c2: '¡Ahogado! Dc2 quita la única casilla libre (b1) sin dar jaque y regala tablas.',
                      e2d3: '¡Ahogado! Dd3 controla b1 desde la diagonal sin dar jaque y ahoga al rey negro.',
                    },
                    praise:
                      '¡Jaque mate! El rey blanco respaldó el remate final con precisión total.',
                    whyNotHint:
                      'Remata dando jaque mate en la casilla b2 protegida por tu rey (o en la primera fila).',
                    hintArrow: { from: 'e2', to: 'b2', brush: 'green' },
                  },
                ],
              },
              {
                id: 'eg-1-1-p3',
                fen: 'k7/7R/2K5/8/8/8/8/8 w - - 0 1',
                orientation: 'w',
                prompt:
                  'Mate clásico con Rey y Torre en la esquina: evita el ahogado y remata en exactamente 2 jugadas.',
                steps: [
                  {
                    acceptedUcis: ['c6b6'],
                    opponentReplyUci: 'a8b8',
                    commonMistakes: {
                      h7b7: '¡Ahogado! Tb7 encierra al rey negro en a8 sin darle jaque y la partida termina en tablas.',
                      h7h8: 'Th8+ es prematuro: el rey negro escapa hacia a7 porque tu rey en c6 no cubre a7.',
                      c6c7: 'Rc7 permite que el rey negro salga por a7 y se prolongue el final.',
                    },
                    praise:
                      '¡Rb6! Quitas a7 y obligas al rey negro a caminar él solo hacia la oposición en b8.',
                    whyNotHint:
                      'Acerca tu rey a b6 para cubrir a7 y forzar al rey negro a ir a b8 frente a ti.',
                    hintArrow: { from: 'c6', to: 'b6', brush: 'green' },
                  },
                  {
                    acceptedUcis: ['h7h8'],
                    commonMistakes: {
                      h7b7: 'Tb7+ deja escapar al rey hacia c8 en lugar de rematar en la octava fila.',
                    },
                    praise:
                      '¡Th8# Jaque mate! Con los reyes enfrentados en oposición, la torre da el golpe definitivo.',
                    whyNotHint:
                      'Ahora que los dos reyes están enfrentados en la columna b, baja tu torre a la octava fila.',
                    hintArrow: { from: 'h7', to: 'h8', brush: 'green' },
                  },
                ],
              },
            ],
          },
          {
            id: 'eg-1-1-theory-2',
            sectionId: 'eg-sec-1-queen-rook-mates',
            kind: 'theory',
            title: 'Teoría 2: Mate con Rey y Torre (técnica de caja)',
            subtitle: 'Corta filas, usa la jugada de espera y aprovecha la oposición',
            theorySteps: [
              {
                fen: '8/8/8/4k3/8/8/4K3/R7 w - - 0 1',
                orientation: 'w',
                headline: 'Cortar al rey y empujar fila por fila',
                explanation:
                  'A diferencia de la dama, la torre no puede encerrar sola al rey enemigo: necesita a tu rey para quitarle las casillas de escape. Primero cortamos al rey rival con la torre, luego colocamos nuestro rey justo enfrente (oposición) y entonces un solo jaque de torre le obliga a retroceder una fila.',
                tip: 'La fórmula con Torre es siempre: 1) Cortar con la torre, 2) Enfrentar reyes en oposición, 3) Dar jaque para robar una fila.',
                arrows: [{ from: 'a1', to: 'a4', brush: 'green' }],
                highlightSquares: [{ square: 'a4', brush: 'green' }],
                demoMoves: [
                  {
                    uci: 'a1a4',
                    caption:
                      'Ta4 corta al rey negro por la cuarta fila: ya no puede bajar a la mitad inferior del tablero.',
                    arrows: [{ from: 'a4', to: 'h4', brush: 'blue' }],
                    highlightSquares: [{ square: 'a4', brush: 'green' }],
                  },
                  {
                    uci: 'e5d5',
                    caption: 'El rey negro intenta mantenerse activo en el centro.',
                    highlightSquares: [{ square: 'd5', brush: 'yellow' }],
                  },
                  {
                    uci: 'e2e3',
                    caption:
                      'Acercamos el rey blanco hacia la tercera fila buscando enfrentarlo en oposición.',
                    arrows: [{ from: 'e3', to: 'e5', brush: 'yellow' }],
                    highlightSquares: [{ square: 'e3', brush: 'green' }],
                  },
                  {
                    uci: 'd5e5',
                    caption:
                      'El negro vuelve a e5 para frenar nuestro avance... ¡y se coloca él solo en oposición frente a Re3!',
                    arrows: [{ from: 'e3', to: 'e5', brush: 'blue' }],
                  },
                  {
                    uci: 'a4a5',
                    caption:
                      '¡Ta5+! Como Re3 cubre d4, e4 y f4, el rey negro no puede bajar y está obligado a retroceder a la sexta fila.',
                    arrows: [{ from: 'a5', to: 'e5', brush: 'green' }],
                    highlightSquares: [
                      { square: 'd4', brush: 'blue' },
                      { square: 'e4', brush: 'blue' },
                      { square: 'f4', brush: 'blue' },
                    ],
                  },
                ],
              },
              {
                fen: '8/8/3k4/R7/4K3/8/8/8 w - - 0 1',
                orientation: 'w',
                headline: 'La jugada de espera (tiempo) con la torre',
                explanation:
                  '¿Qué pasa si los reyes están en diagonal (Re4 vs. Rd6) y es tu turno? Si juegas Rd4, el negro responderá Re6 y se te escapará de lado. El truco de maestro es hacer una pequeña «jugada de espera» con la torre a lo largo de la misma fila (Tb5) para pasar el turno al rival.',
                tip: 'Una jugada de espera de 1 casilla con la torre en la fila de corte obliga al rey enemigo a ceder o a entrar en la oposición.',
                arrows: [{ from: 'a5', to: 'b5', brush: 'green' }],
                highlightSquares: [
                  { square: 'b5', brush: 'green' },
                  { square: 'e6', brush: 'yellow' },
                ],
                demoMoves: [
                  {
                    uci: 'a5b5',
                    caption:
                      'Tb5 mantiene intacto el muro de la quinta fila y cede el turno a las Negras.',
                    arrows: [{ from: 'b5', to: 'h5', brush: 'blue' }],
                    highlightSquares: [{ square: 'b5', brush: 'green' }],
                  },
                  {
                    uci: 'd6e6',
                    caption:
                      'Si el rey negro entra en e6, queda frente a frente con nuestro rey en e4.',
                    arrows: [{ from: 'e4', to: 'e6', brush: 'yellow' }],
                  },
                  {
                    uci: 'b5b6',
                    caption:
                      '¡Tb6+! Al estar los reyes en oposición, el jaque de torre expulsa al rey negro a la séptima fila.',
                    arrows: [{ from: 'b6', to: 'e6', brush: 'green' }],
                    highlightSquares: [{ square: 'b6', brush: 'green' }],
                  },
                  {
                    uci: 'e6d7',
                    caption:
                      'El rey negro retrocede a la séptima fila: repetimos la misma receta una vez más y llegaremos al mate en la octava.',
                    highlightSquares: [{ square: 'd7', brush: 'red' }],
                  },
                ],
              },
              {
                fen: '7k/R7/5K2/8/8/8/8/8 w - - 0 1',
                orientation: 'w',
                headline: 'El golpe final en la banda',
                explanation:
                  'Una vez que el rey enemigo está confinado en la última fila y tu torre corta la séptima, solo necesitas enfrentar a tu rey frente al suyo. En la esquina el rival ya no tiene más tablero por donde huir hacia el lateral y entra obligado en la red de mate.',
                tip: 'En la octava fila el rey enemigo no puede huir hacia atrás: en cuanto logres oposición directa, la torre da jaque mate.',
                arrows: [
                  { from: 'f6', to: 'g6', brush: 'green' },
                  { from: 'a7', to: 'a8', brush: 'yellow' },
                ],
                highlightSquares: [{ square: 'g6', brush: 'green' }],
                demoMoves: [
                  {
                    uci: 'f6g6',
                    caption:
                      'Rg6 corta la salida por h7 y amenaza mate en a8 sin provocar ahogado.',
                    highlightSquares: [{ square: 'g6', brush: 'green' }],
                  },
                  {
                    uci: 'h8g8',
                    caption: 'Única jugada legal del rey negro: queda enfrentado en oposición.',
                    highlightSquares: [{ square: 'g8', brush: 'red' }],
                  },
                  {
                    uci: 'a7a8',
                    caption:
                      '¡Ta8# Jaque mate! Técnica de caja y oposición ejecutadas a la perfección.',
                    arrows: [{ from: 'a8', to: 'g8', brush: 'green' }],
                    highlightSquares: [{ square: 'a8', brush: 'green' }],
                  },
                ],
              },
            ],
          },
          {
            id: 'eg-1-1-challenge',
            sectionId: 'eg-sec-1-queen-rook-mates',
            kind: 'challenge',
            title: 'Desafío: Precisión con Torre y Dama',
            subtitle: 'Resuelve mates en 2 y 3 jugadas evitando ahogados y contratiempos',
            exercises: [
              {
                id: 'eg-1-1-c1',
                fen: '8/8/8/8/8/2K5/7R/k7 w - - 0 1',
                orientation: 'w',
                prompt:
                  'El rey negro está acorralado en la esquina a1. Evita el ahogado y remata con tu torre en 2 jugadas exactas.',
                steps: [
                  {
                    acceptedUcis: ['c3b3'],
                    opponentReplyUci: 'a1b1',
                    commonMistakes: {
                      h2b2: '¡Ahogado! Tb2 quita todas las casillas al rey de a1 sin dar jaque y empatas una posición ganada.',
                      h2h1: 'Th1+ permite que el rey negro escape hacia a2 porque tu rey aún no cubre esa casilla.',
                      c3c2: 'Rc2 deja escapar al rey hacia a2 y pierdes el mate en dos.',
                    },
                    praise:
                      '¡Rb3! Cubres a2 y obligas al rey negro a colocarse en b1 frente a ti.',
                    whyNotHint:
                      'Mueve tu rey a b3 para controlar a2 y obligar a las Negras a entrar en la oposición en b1.',
                    hintArrow: { from: 'c3', to: 'b3', brush: 'green' },
                  },
                  {
                    acceptedUcis: ['h2h1'],
                    commonMistakes: {
                      h2b2: 'Tb2+ permite que el rey negro se escape por c1.',
                    },
                    praise: '¡Th1# Jaque mate! Precisión absoluta en la primera fila.',
                    whyNotHint:
                      'Remata bajando la torre a la primera fila aprovechando la oposición de los reyes.',
                    hintArrow: { from: 'h2', to: 'h1', brush: 'green' },
                  },
                ],
              },
              {
                id: 'eg-1-1-c2',
                fen: '8/8/2k5/1R6/R7/8/8/4K3 w - - 0 1',
                orientation: 'w',
                prompt:
                  'Mate de la escalera con dos torres, pero ¡cuidado!: el rey negro ataca tu torre de b5. Reorganiza y empuja al rey en 2 jugadas.',
                steps: [
                  {
                    acceptedUcis: ['b5h5', 'b5g5', 'b5f5'],
                    opponentReplyUci: 'c6d6',
                    commonMistakes: {
                      a4a6: '¡Blunder! Si das jaque con Ta6+, el rey negro simplemente captura tu torre indefensa con Rxb5.',
                      b5a5: 'Si llevas la torre a a5, estorbas el avance de tu otra torre de a4 en la misma columna.',
                    },
                    praise:
                      '¡Gran maniobra de escalera! Llevas la torre atacada al extremo opuesto manteniendo intacto el corte en la quinta fila.',
                    whyNotHint:
                      'Retira la torre de b5 lejos del rey negro por la misma quinta fila (h5, g5 o f5) sin tapar la columna a.',
                    hintArrow: { from: 'b5', to: 'h5', brush: 'green' },
                  },
                  {
                    acceptedUcis: ['a4a6'],
                    commonMistakes: {
                      a4d4: 'Td4+ deja escapar al rey negro hacia abajo en lugar de empujarlo hacia la octava fila.',
                    },
                    praise:
                      '¡Ta6+! Ahora sí empujas al rey negro a la séptima fila en total seguridad.',
                    whyNotHint:
                      'Avanza la torre de a4 a la sexta fila para expulsar al rey negro hacia el borde.',
                    hintArrow: { from: 'a4', to: 'a6', brush: 'green' },
                  },
                ],
              },
              {
                id: 'eg-1-1-c3',
                fen: '8/1k6/8/2K5/8/8/3Q4/8 w - - 0 1',
                orientation: 'w',
                prompt:
                  'Empuja al rey negro al borde, encierra la esquina y da jaque mate con Dama y Rey en 3 jugadas exactas.',
                steps: [
                  {
                    acceptedUcis: ['d2d7'],
                    opponentReplyUci: 'b7b8',
                    commonMistakes: {
                      c5b5: 'Acercar el rey sin cortar la séptima fila permite que el rey negro se escape hacia c7 o a7.',
                      d2b4: 'Db4+ permite que el rey negro se mantenga en el centro con Rc7.',
                    },
                    praise:
                      '¡Dd7+! Cortas toda la séptima fila y empujas al rey enemigo a la octava.',
                    whyNotHint:
                      'Da jaque con tu dama en la séptima fila (d7) para arrinconar al rey negro en la banda.',
                    hintArrow: { from: 'd2', to: 'd7', brush: 'green' },
                  },
                  {
                    acceptedUcis: ['c5b6'],
                    opponentReplyUci: 'b8a8',
                    commonMistakes: {
                      d7c7: 'Dc7 permite Ra8 pero aún necesitas acercar tu rey; Rb6 prepara mate en 1 de inmediato.',
                      c5d6: 'Rd6 deja libre a7 para el rey negro y retrasa el mate.',
                    },
                    praise:
                      '¡Rb6! Quitas c7 y a7 dejando al rey negro una única casilla en la esquina a8.',
                    whyNotHint:
                      'Sube tu rey a b6 para respaldar el mate en la siguiente jugada.',
                    hintArrow: { from: 'c5', to: 'b6', brush: 'green' },
                  },
                  {
                    acceptedUcis: ['d7b7', 'd7a7', 'd7c8', 'd7d8', 'd7e8'],
                    commonMistakes: {
                      d7c7: '¡Cuidado con el ahogado! Dc7 controla b8, b7 y a7 sin dar jaque: ¡tablas por ahogado!',
                    },
                    praise:
                      '¡Jaque mate limpio sin caer en la trampa del ahogado!',
                    whyNotHint:
                      'Remata dando jaque mate en b7 (beso de la muerte) o en la octava fila.',
                    hintArrow: { from: 'd7', to: 'b7', brush: 'green' },
                  },
                ],
              },
            ],
          },
        ],
      },

      // ---------------------------------------------------------------------
      // SECCIÓN 2 — Mate con dos alfiles y evitar el ahogado
      // ---------------------------------------------------------------------
      {
        id: 'eg-sec-2-two-bishops-stalemate',
        number: 2,
        chapterNumber: 1,
        title: 'Mate con dos alfiles y evitar el ahogado',
        summary:
          'Construye el muro diagonal con los dos alfiles, domina la regla del alfil equivocado y usa el ahogado como salvavidas.',
        lessons: [
          {
            id: 'eg-1-2-theory',
            sectionId: 'eg-sec-2-two-bishops-stalemate',
            kind: 'theory',
            title: 'Teoría 1: El muro imparable de los dos alfiles',
            subtitle: 'Coordina ambas diagonales para llevar al rey a cualquier esquina',
            theorySteps: [
              {
                fen: '8/8/4k3/8/3BB3/4K3/8/8 w - - 0 1',
                orientation: 'w',
                headline: 'El muro diagonal lado a lado',
                explanation:
                  'Dos alfiles colocados uno junto al otro (Ad4 y Ae4) forman una pared diagonal que ningún rey puede cruzar. Acompañados por su propio rey, avanzan en pareja robando diagonales una a una hasta empujar al rey contrario contra una banda.',
                tip: 'Mantén los alfiles juntos en el centro al inicio: uno corta las casillas claras y el otro las oscuras.',
                arrows: [
                  { from: 'd4', to: 'h8', brush: 'blue' },
                  { from: 'd4', to: 'a7', brush: 'blue' },
                  { from: 'e4', to: 'b7', brush: 'yellow' },
                  { from: 'e4', to: 'h7', brush: 'yellow' },
                ],
                highlightSquares: [
                  { square: 'd4', brush: 'green' },
                  { square: 'e4', brush: 'green' },
                ],
                demoMoves: [
                  {
                    uci: 'e3f4',
                    caption:
                      'El rey avanza detrás de los alfiles para controlar casillas de escape y apoyar el avance del muro.',
                    highlightSquares: [{ square: 'f4', brush: 'green' }],
                  },
                  {
                    uci: 'e6d6',
                    caption: 'El rey negro intenta evitar la banda moviéndose hacia el flanco de dama.',
                  },
                  {
                    uci: 'd4e5',
                    caption:
                      '¡Ae5+! El primer alfil da un paso adelante con jaque expulsando al rey rival.',
                    arrows: [{ from: 'e5', to: 'd6', brush: 'green' }],
                    highlightSquares: [{ square: 'e5', brush: 'green' }],
                  },
                  {
                    uci: 'd6e6',
                    caption: 'El rey negro cede espacio hacia atrás.',
                  },
                  {
                    uci: 'e4f5',
                    caption:
                      '¡Af5+! El segundo alfil se coloca al lado: el muro completo ha subido una fila entera.',
                    arrows: [
                      { from: 'e5', to: 'b8', brush: 'blue' },
                      { from: 'f5', to: 'c8', brush: 'yellow' },
                    ],
                    highlightSquares: [
                      { square: 'e5', brush: 'green' },
                      { square: 'f5', brush: 'green' },
                    ],
                  },
                ],
              },
              {
                fen: '5k2/8/5K2/4BB2/8/8/8/8 w - - 0 1',
                orientation: 'w',
                headline: 'Conducir al rey de la banda hacia la esquina',
                explanation:
                  'Una vez que el rey rival está en la octava fila, el objetivo es elegir una esquina (aquí h8) y cerrar la puerta del lado contrario. Con Ad7 bloqueamos e8 y obligamos al rey negro a deslizarse paso a paso hacia el rincón.',
                tip: 'Para llevar al rey a una esquina, coloca un alfil cerrando el escape hacia el centro y acércate con tu rey a la sexta fila.',
                arrows: [{ from: 'f5', to: 'd7', brush: 'green' }],
                highlightSquares: [
                  { square: 'e8', brush: 'red' },
                  { square: 'h8', brush: 'yellow' },
                ],
                demoMoves: [
                  {
                    uci: 'f5d7',
                    caption:
                      'Ad7 cierra la casilla e8: el rey negro ya no puede huir a la izquierda y solo puede ir hacia h8.',
                    arrows: [{ from: 'd7', to: 'e8', brush: 'blue' }],
                    highlightSquares: [{ square: 'd7', brush: 'green' }],
                  },
                  {
                    uci: 'f8g8',
                    caption: 'Única jugada legal del rey negro.',
                  },
                  {
                    uci: 'f6g6',
                    caption:
                      'Rg6 domina f7, g7 y h7; además despeja la gran diagonal para Ae5, que ahora controla h8.',
                    arrows: [{ from: 'e5', to: 'h8', brush: 'blue' }],
                    highlightSquares: [{ square: 'g6', brush: 'green' }],
                  },
                  {
                    uci: 'g8f8',
                    caption:
                      'Como h8 está controlada por Ae5, el rey negro solo puede volver a f8.',
                  },
                  {
                    uci: 'e5d6',
                    caption:
                      '¡Ad6+! El alfil de casillas oscuras controla f8 y empuja definitivamente al rey hacia g8 y la esquina h8.',
                    arrows: [{ from: 'd6', to: 'f8', brush: 'green' }],
                    highlightSquares: [{ square: 'd6', brush: 'green' }],
                  },
                ],
              },
              {
                fen: '6k1/3B4/3B2K1/8/8/8/8/8 w - - 0 1',
                orientation: 'w',
                headline: 'El remate en la esquina con los dos alfiles',
                explanation:
                  'Con tu rey en g6 (controlando f7, g7 y h7) y ambos alfiles coordinados, el jaque del alfil de casillas claras mete al rey en h8 y el alfil de casillas oscuras remata en la gran diagonal a1-h8.',
                tip: 'En el mate de dos alfiles, un alfil controla la casilla de escape (g8) y el otro da el mate en la esquina (h8).',
                arrows: [
                  { from: 'd7', to: 'e6', brush: 'green' },
                  { from: 'd6', to: 'e5', brush: 'yellow' },
                ],
                highlightSquares: [
                  { square: 'g8', brush: 'yellow' },
                  { square: 'h8', brush: 'red' },
                ],
                demoMoves: [
                  {
                    uci: 'd7e6',
                    caption:
                      '¡Ae6+! Da jaque en casillas claras y obliga al rey negro a entrar en la esquina h8.',
                    arrows: [{ from: 'e6', to: 'g8', brush: 'green' }],
                    highlightSquares: [{ square: 'e6', brush: 'green' }],
                  },
                  {
                    uci: 'g8h8',
                    caption: 'Única casilla legal: el rey entra en el rincón sin salida.',
                    highlightSquares: [{ square: 'h8', brush: 'red' }],
                  },
                  {
                    uci: 'd6e5',
                    caption:
                      '¡Ae5# Jaque mate! El alfil de casillas oscuras cierra la gran diagonal mientras Ae6 vigila g8 y Rg6 cubre g7-h7.',
                    arrows: [{ from: 'e5', to: 'h8', brush: 'green' }],
                    highlightSquares: [
                      { square: 'e5', brush: 'green' },
                      { square: 'h8', brush: 'red' },
                    ],
                  },
                ],
              },
            ],
          },
          {
            id: 'eg-1-2-practice',
            sectionId: 'eg-sec-2-two-bishops-stalemate',
            kind: 'practice',
            title: 'Práctica 1: Remata con la pareja de alfiles',
            subtitle: 'Acorrala y da mate en la esquina coordinando ambos colores',
            exercises: [
              {
                id: 'eg-1-2-p1',
                fen: '1k6/4B3/1K2B3/8/8/8/8/8 w - - 0 1',
                orientation: 'w',
                prompt:
                  'El rey negro ya está cerca de la esquina a8 y tu rey domina b6. Remata con los dos alfiles en 2 jugadas.',
                steps: [
                  {
                    acceptedUcis: ['e7d6'],
                    opponentReplyUci: 'b8a8',
                    commonMistakes: {
                      e6c8: '¡Blunder! Si juegas Ac8, el rey negro simplemente captura tu alfil con Rxc8 y la partida es tablas.',
                      e7c5: 'Ac5 no da jaque y permite que el rey negro se escape hacia c8.',
                      e6d7: 'Ad7 no da jaque y tras Ra8 no tienes mate inmediato en la jugada siguiente.',
                    },
                    praise:
                      '¡Ad6+! Obligas al rey negro a entrar en la esquina a8 mientras Ae6 vigila c8.',
                    whyNotHint:
                      'Da jaque con tu alfil de casillas oscuras (e7) para empujar al rey negro hacia a8.',
                    hintArrow: { from: 'e7', to: 'd6', brush: 'green' },
                  },
                  {
                    acceptedUcis: ['e6d5'],
                    commonMistakes: {
                      d6c7: '¡Ahogado! Ac7 encierra al rey en a8 sin darle jaque y regala tablas.',
                    },
                    praise:
                      '¡Ad5# Jaque mate! Coordinación perfecta entre ambos alfiles y tu rey.',
                    whyNotHint:
                      'Coloca el alfil de casillas claras en la gran diagonal a8-h1 para dar mate en a8.',
                    hintArrow: { from: 'e6', to: 'd5', brush: 'green' },
                  },
                ],
              },
              {
                id: 'eg-1-2-p2',
                fen: '2k5/8/2K5/2BB4/8/8/8/8 w - - 0 1',
                orientation: 'w',
                prompt:
                  'Cierra la salida hacia d8 con un alfil y acompaña con tu rey para empujar al rey negro hacia la esquina a8 (2 jugadas).',
                steps: [
                  {
                    acceptedUcis: ['c5e7'],
                    opponentReplyUci: 'c8b8',
                    commonMistakes: {
                      c5b6: 'Ab6 deja abierta la casilla d8 y el rey negro escapa hacia el centro.',
                      d5e6: 'Ae6+ empuja al rey a b8, pero aún dejas libre d8; cerrar antes d8 con Ae7 es más limpio.',
                    },
                    praise:
                      '¡Ae7! Controlas d8 y obligas al rey negro a retroceder hacia b8.',
                    whyNotHint:
                      'Coloca el alfil de casillas oscuras en una casilla que controle d8 (e7) para cerrar el escape hacia la derecha.',
                    hintArrow: { from: 'c5', to: 'e7', brush: 'green' },
                  },
                  {
                    acceptedUcis: ['c6b6'],
                    commonMistakes: {
                      c6d6: 'Rd6 permite que el rey negro escape por c8 o a7 alejándose del rincón.',
                    },
                    praise:
                      '¡Rb6! Acompañas al rey rival, quitas las salidas de la séptima fila y despejas la diagonal de Ad5.',
                    whyNotHint:
                      'Acerca tu rey a b6 para seguir acorralando al rey negro contra la banda.',
                    hintArrow: { from: 'c6', to: 'b6', brush: 'green' },
                  },
                ],
              },
              {
                id: 'eg-1-2-p3',
                fen: '6k1/4B3/6K1/8/8/3B4/8/8 w - - 0 1',
                orientation: 'w',
                prompt:
                  'El alfil de e7 ya corta f8 y tu rey domina g6. Remata al rey negro en la esquina h8 en 2 jugadas exactas.',
                steps: [
                  {
                    acceptedUcis: ['d3c4'],
                    opponentReplyUci: 'g8h8',
                    commonMistakes: {
                      e7f6: 'Af6+ sin controlar g8 permite que el rey negro escape hacia f8.',
                      d3f5: 'Af5 no da jaque ni remata en 2 jugadas; da jaque en c4 para forzar Rh8.',
                    },
                    praise:
                      '¡Ac4+! Como Ae7 vigila f8 y Rg6 cubre f7-g7-h7, el rey negro entra forzado en h8.',
                    whyNotHint:
                      'Da jaque con el alfil de casillas claras sobre la diagonal a2-g8 para forzar Rh8.',
                    hintArrow: { from: 'd3', to: 'c4', brush: 'green' },
                  },
                  {
                    acceptedUcis: ['e7f6'],
                    commonMistakes: {
                      c4f7: '¡Ahogado! Af7 no da jaque y quita la última casilla de escape al rey de h8.',
                    },
                    praise:
                      '¡Af6# Jaque mate! El alfil de casillas oscuras cierra la gran diagonal a1-h8.',
                    whyNotHint:
                      'Ahora da mate con el alfil de casillas oscuras en la diagonal h8-a1.',
                    hintArrow: { from: 'e7', to: 'f6', brush: 'green' },
                  },
                ],
              },
            ],
          },
          {
            id: 'eg-1-2-theory-2',
            sectionId: 'eg-sec-2-two-bishops-stalemate',
            kind: 'theory',
            title: 'Teoría 2: El ahogado y el alfil del color equivocado',
            subtitle: 'Cómo evitar regalar empates y cómo usar el ahogado para salvarte',
            theorySteps: [
              {
                fen: '7k/8/5K2/8/8/8/5Q2/8 w - - 0 1',
                orientation: 'w',
                headline: 'Evitar el ahogado: deja siempre una casilla de aire',
                explanation:
                  'En esta posición, la jugada instintiva Df7?? parece encerrar aún más al rey negro... ¡pero es AHOGADO instantáneo porque quita g8, g7 y h7 sin dar jaque! La solución es simple: deja que el rey negro tenga una casilla (h7) jugando Dg2 y remata en la jugada siguiente.',
                tip: 'Cuando tengas ventaja abrumadora, tu mayor enemigo no es el rival: es tu propia prisa provocando un ahogado.',
                arrows: [
                  { from: 'f2', to: 'f7', brush: 'red' },
                  { from: 'f2', to: 'g2', brush: 'green' },
                ],
                highlightSquares: [
                  { square: 'f7', brush: 'red' },
                  { square: 'h7', brush: 'yellow' },
                ],
                demoMoves: [
                  {
                    uci: 'f2g2',
                    caption:
                      'Dg2 corta la columna g pero deja libre h7: evitamos el ahogado y preparamos mate imparable.',
                    arrows: [{ from: 'g2', to: 'g7', brush: 'green' }],
                    highlightSquares: [{ square: 'h7', brush: 'yellow' }],
                  },
                  {
                    uci: 'h8h7',
                    caption: 'El rey negro tiene una jugada legal y sale a h7.',
                  },
                  {
                    uci: 'g2g7',
                    caption: '¡Dg7# Jaque mate! Un segundo de pausa evitó el desastre del ahogado.',
                    highlightSquares: [{ square: 'g7', brush: 'green' }],
                  },
                ],
              },
              {
                fen: '7k/8/6KP/8/8/5B2/8/8 w - - 0 1',
                orientation: 'w',
                headline: 'Peón de torre + alfil del color equivocado = TABLAS',
                explanation:
                  'Una de las reglas más importantes de todo el ajedrez: si tienes un peón de torre (columna a o h) y un alfil cuyo color NO coincide con la casilla de coronación (aquí h8 es oscura y Af3 es de casillas claras), basta con que el rey rival llegue a la esquina para empatar por amenaza constante de ahogado.',
                tip: 'Memoriza esta regla: si el rey defensor llega a la esquina de coronación de un peón a/h y tu alfil es del color contrario, es tablas teóricas.',
                arrows: [{ from: 'f3', to: 'e4', brush: 'yellow' }],
                highlightSquares: [
                  { square: 'h8', brush: 'red' },
                  { square: 'f3', brush: 'blue' },
                ],
                demoMoves: [
                  {
                    uci: 'f3e4',
                    caption:
                      'El alfil de casillas claras jamás podrá atacar ni controlar la casilla oscura h8.',
                    highlightSquares: [{ square: 'h8', brush: 'red' }],
                  },
                  {
                    uci: 'h8g8',
                    caption: 'El rey negro se limita a oscilar pacíficamente entre h8 y g8.',
                    highlightSquares: [{ square: 'g8', brush: 'green' }],
                  },
                  {
                    uci: 'h6h7',
                    caption: 'Las Blancas empujan el peón con jaque intentando expulsar al rey.',
                    arrows: [{ from: 'h7', to: 'g8', brush: 'yellow' }],
                  },
                  {
                    uci: 'g8h8',
                    caption:
                      '¡De vuelta a h8! Ahora si el rey blanco se acerca a f7 o el alfil cubre g8, es AHOGADO inmediato. Tablas imposibles de romper.',
                    highlightSquares: [{ square: 'h8', brush: 'green' }],
                  },
                ],
              },
              {
                fen: '7k/5K1p/7P/8/8/8/2q5/5Q2 b - - 0 1',
                orientation: 'b',
                headline: 'El ahogado como salvavidas: sacrificar para empatar',
                explanation:
                  'Cuando estés completamente perdido y tu rey no tenga ninguna casilla legal, busca un sacrificio desesperado de tu última pieza activa. Aquí las Blancas amenazan mate, pero tu rey en h8 y tu peón en h7 están inmóviles: ¡si entregas tu dama con jaque en f5, forzarás el ahogado!',
                tip: 'Nunca te rindas si tu rey está casi sin jugadas: un sacrificio con jaque puede regalarte unas tablas milagrosas por ahogado.',
                arrows: [{ from: 'c2', to: 'f5', brush: 'green' }],
                highlightSquares: [
                  { square: 'h8', brush: 'blue' },
                  { square: 'f5', brush: 'green' },
                ],
                demoMoves: [
                  {
                    uci: 'c2f5',
                    caption:
                      '¡Df5+!! Sacrificio espectacular: da jaque al rey de f7 y ataca a la vez la dama blanca de f1.',
                    arrows: [
                      { from: 'f5', to: 'f7', brush: 'green' },
                      { from: 'f5', to: 'f1', brush: 'yellow' },
                    ],
                    highlightSquares: [{ square: 'f5', brush: 'green' }],
                  },
                  {
                    uci: 'f1f5',
                    caption:
                      'Si el rey blanco huye (Re7/Re8), las Negras capturan Dxf1 y ganan; si capturan Dxf5... ¡AHOGADO! Ni Rh8 ni el peón de h7 pueden moverse.',
                    highlightSquares: [
                      { square: 'h8', brush: 'green' },
                      { square: 'h7', brush: 'blue' },
                    ],
                  },
                ],
              },
            ],
          },
          {
            id: 'eg-1-2-challenge',
            sectionId: 'eg-sec-2-two-bishops-stalemate',
            kind: 'challenge',
            title: 'Desafío: Ahogado, alfil equivocado y dos alfiles',
            subtitle: 'Salva finales perdidos y ejecuta remates precisos con los dos alfiles',
            exercises: [
              {
                id: 'eg-1-2-c1',
                fen: 'k7/p1K5/P7/6q1/8/8/8/2Q5 b - - 0 1',
                orientation: 'b',
                prompt:
                  '¡Peligro de mate! Tu rey en a8 y tu peón en a7 no tienen movimientos legales. Encuentra la única jugada que fuerza tablas por ahogado.',
                steps: [
                  {
                    acceptedUcis: ['g5c5'],
                    commonMistakes: {
                      g5e5: 'De5+ permite que el rey blanco escape a c6 sin perder su dama ni ahogarte.',
                      g5c1: 'Cambiar damas con Dxc1+ permite Rxc1 y tras Rb8 tu rey ya tiene jugadas legales y pierdes el final de peones.',
                      g5d8: 'Dd8+ permite Rxd8 y tu rey queda libre en b8: pierdes inmediatamente.',
                    },
                    praise:
                      '¡Dc5+!! Si las Blancas capturan Dxc5 quedas ahogado; si el rey se aparta, capturas Dxc1 y ganas tú.',
                    whyNotHint:
                      'Da jaque sobre la columna c atacando a la vez la dama blanca de c1 para obligar a capturar.',
                    hintArrow: { from: 'g5', to: 'c5', brush: 'green' },
                  },
                ],
              },
              {
                id: 'eg-1-2-c2',
                fen: '8/5k2/7P/6K1/8/5B2/8/8 b - - 0 1',
                orientation: 'b',
                prompt:
                  'Las Blancas tienen peón de torre h y alfil de casillas claras (color contrario a h8). ¡Corre a la esquina salvadora en 2 jugadas!',
                steps: [
                  {
                    acceptedUcis: ['f7g8'],
                    opponentReplyUci: 'g5g6',
                    commonMistakes: {
                      f7e7: '¡Te alejas de h8! Tras h7 el peón corona porque tu rey queda cortado de la esquina.',
                      f7f8: 'Desde f8, tras Rg6 y h7, el rey blanco te impide el paso a h8 y pierdes la partida.',
                    },
                    praise:
                      '¡Rg8! Vas directo hacia la esquina oscura h8, donde el alfil claro nunca podrá expulsarte.',
                    whyNotHint:
                      'Dirígete sin perder un solo tiempo hacia la casilla de coronación h8.',
                    hintArrow: { from: 'f7', to: 'g8', brush: 'green' },
                  },
                  {
                    acceptedUcis: ['g8h8'],
                    commonMistakes: {
                      g8f8: 'Si abandonas el camino a h8, tras Rh7 pierdes la esquina de tablas.',
                    },
                    praise:
                      '¡Rh8! Fortaleza de ahogado lograda: el alfil de casillas claras no puede sacarte jamás de h8.',
                    whyNotHint:
                      'Entra en la esquina h8 para sellar las tablas teóricas.',
                    hintArrow: { from: 'g8', to: 'h8', brush: 'green' },
                  },
                ],
              },
              {
                id: 'eg-1-2-c3',
                fen: '8/8/8/8/8/1K2B3/4B3/1k6 w - - 0 1',
                orientation: 'w',
                prompt:
                  'Mate con los dos alfiles en la esquina a1: coordina ambos colores y da jaque mate en 2 jugadas exactas.',
                steps: [
                  {
                    acceptedUcis: ['e2d3'],
                    opponentReplyUci: 'b1a1',
                    commonMistakes: {
                      e3d4: 'Si juegas Ad4 primero, abres la casilla c1 y el rey negro se escapa de la esquina.',
                      e2c4: 'Ac4 no da jaque y deja al rey negro tiempo para respirar.',
                    },
                    praise:
                      '¡Ad3+! Como Ae3 controla c1 y Rb3 cubre a2-b2-c2, el rey negro queda forzado en a1.',
                    whyNotHint:
                      'Da jaque con el alfil de casillas claras (e2) para empujar al rey negro al rincón a1.',
                    hintArrow: { from: 'e2', to: 'd3', brush: 'green' },
                  },
                  {
                    acceptedUcis: ['e3d4'],
                    commonMistakes: {
                      d3c2: '¡Ahogado! Ac2 quita b1 sin dar jaque y ahoga al rey en a1.',
                    },
                    praise:
                      '¡Ad4# Jaque mate! Los dos alfiles cierran la esquina a1 con precisión quirúrgica.',
                    whyNotHint:
                      'Remata colocando el alfil de casillas oscuras en la gran diagonal a1-h8.',
                    hintArrow: { from: 'e3', to: 'd4', brush: 'green' },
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
  // CAPÍTULO 2 — FINALES DE REYES Y PEONES (FUNDAMENTOS)
  // =========================================================================
  {
    number: 2,
    title: 'Finales de Reyes y Peones (Fundamentos)',
    levelLabel: 'Básico',
    accentColor: '#16A34A',
    bannerGradient: 'from-[#15803D] to-[#22C55E]',
    sections: [
      // ---------------------------------------------------------------------
      // SECCIÓN 3 — Regla del cuadrado y peón pasado alejado
      // ---------------------------------------------------------------------
      {
        id: 'eg-sec-3-rule-of-square',
        number: 3,
        chapterNumber: 2,
        title: 'Regla del cuadrado y peón pasado alejado',
        summary:
          'Calcula en un segundo si un rey alcanza a un peón y usa el peón pasado alejado como señuelo decisivo.',
        lessons: [
          {
            id: 'eg-2-3-theory',
            sectionId: 'eg-sec-3-rule-of-square',
            kind: 'theory',
            title: 'Teoría 1: La Regla del Cuadrado',
            subtitle: 'Cómo saber al instante si el rey alcanza al peón sin contar jugada a jugada',
            theorySteps: [
              {
                fen: '8/8/8/P3k3/8/8/8/4K3 w - - 0 1',
                orientation: 'w',
                headline: 'Dibujar el cuadrado mental del peón',
                explanation:
                  'Cuenta cuántas casillas le faltan al peón para coronar (de a5 a a8 son 3 pasos) y proyecta esa misma distancia hacia el costado formando un cuadrado (a5-d5-d8-a8). Si el rey enemigo NO puede entrar en ese cuadrado en su turno, ¡el peón corona solo!',
                tip: 'Atajo visual: traza la diagonal desde el peón hasta la octava fila (a5-d8). Todo lo que queda dentro de esa esquina es el cuadrado.',
                arrows: [
                  { from: 'a5', to: 'a8', brush: 'green' },
                  { from: 'a5', to: 'd8', brush: 'blue' },
                  { from: 'd5', to: 'd8', brush: 'blue' },
                ],
                highlightSquares: [
                  { square: 'a5', brush: 'green' },
                  { square: 'd5', brush: 'blue' },
                  { square: 'd8', brush: 'blue' },
                  { square: 'e5', brush: 'red' },
                ],
                demoMoves: [
                  {
                    uci: 'a5a6',
                    caption:
                      '¡a6! Al mover primero las Blancas, el nuevo cuadrado se encoge a a6-c6-c8-a8 y el rey negro de e5 queda fuera.',
                    arrows: [{ from: 'a6', to: 'c8', brush: 'green' }],
                    highlightSquares: [
                      { square: 'a6', brush: 'green' },
                      { square: 'c6', brush: 'blue' },
                    ],
                  },
                  {
                    uci: 'e5d6',
                    caption:
                      'El rey negro corre en diagonal a máxima velocidad, pero llega un paso tarde.',
                    highlightSquares: [{ square: 'd6', brush: 'red' }],
                  },
                  {
                    uci: 'a6a7',
                    caption: 'El cuadrado ya es diminuto (a7-b7-b8-a8).',
                    highlightSquares: [{ square: 'a7', brush: 'green' }],
                  },
                  {
                    uci: 'd6c7',
                    caption: 'El rey negro solo alcanza c7 cuando el peón ya está a un paso.',
                  },
                  {
                    uci: 'a7a8q',
                    caption: '¡Coronación! La regla del cuadrado te ahorró calcular cinco jugadas.',
                    highlightSquares: [{ square: 'a8', brush: 'green' }],
                  },
                ],
              },
              {
                fen: '8/8/8/8/8/6k1/P7/4K3 w - - 0 1',
                orientation: 'w',
                headline: 'La excepción de la segunda fila: el paso doble',
                explanation:
                  'Un peón que aún está en su casilla inicial (fila 2 para Blancas, fila 7 para Negras) puede avanzar DOS casillas en su primer movimiento. Por eso su cuadrado real se mide desde la tercera fila (a3-f3-f8-a8), ¡no desde la segunda!',
                tip: 'Si el peón está en la casilla de salida, cuenta siempre su cuadrado como si ya estuviera una casilla más adelantado.',
                arrows: [
                  { from: 'a2', to: 'a4', brush: 'green' },
                  { from: 'a4', to: 'e8', brush: 'blue' },
                ],
                highlightSquares: [
                  { square: 'a2', brush: 'green' },
                  { square: 'g3', brush: 'red' },
                ],
                demoMoves: [
                  {
                    uci: 'a2a4',
                    caption:
                      '¡a4! El salto doble reduce de golpe el cuadrado a a4-e4-e8-a8; el rey de g3 ya no llega.',
                    arrows: [{ from: 'a4', to: 'e8', brush: 'blue' }],
                    highlightSquares: [{ square: 'a4', brush: 'green' }],
                  },
                  {
                    uci: 'g3f4',
                    caption: 'El rey negro alcanza f4, pero sigue fuera del cuadrado (límite en e4).',
                    highlightSquares: [{ square: 'f4', brush: 'red' }],
                  },
                  {
                    uci: 'a4a5',
                    caption: 'El peón corre libre hacia la octava fila.',
                  },
                  {
                    uci: 'f4e5',
                    caption: 'Siempre a una columna de distancia.',
                  },
                  {
                    uci: 'a5a6',
                    caption: 'Imparable: en dos jugadas más habrá una nueva dama en a8.',
                    highlightSquares: [{ square: 'a8', brush: 'green' }],
                  },
                ],
              },
              {
                fen: '8/8/8/P3k3/8/8/8/4K3 b - - 0 1',
                orientation: 'b',
                headline: 'Un solo tiempo lo cambia todo: entrar en el cuadrado',
                explanation:
                  'Es exactamente la misma posición del primer diagrama, pero ahora ¡te toca mover con Negras! El cuadrado del peón de a5 llega hasta la columna d (a5-d5-d8-a8), así que un paso diagonal a d6 te mete dentro y captura el peón justo a tiempo.',
                tip: 'Al perseguir un peón pasado, muévete siempre en diagonal hacia la casilla de coronación: avanzas fila y columna a la vez.',
                arrows: [{ from: 'e5', to: 'd6', brush: 'green' }],
                highlightSquares: [
                  { square: 'd6', brush: 'green' },
                  { square: 'd5', brush: 'blue' },
                  { square: 'd8', brush: 'blue' },
                ],
                demoMoves: [
                  {
                    uci: 'e5d6',
                    caption: '¡Rd6! Entras dentro del cuadrado a5-d5-d8-a8 por la diagonal.',
                    highlightSquares: [{ square: 'd6', brush: 'green' }],
                  },
                  {
                    uci: 'a5a6',
                    caption: 'El peón blanco intenta escapar.',
                  },
                  {
                    uci: 'd6c7',
                    caption: 'Sigues dentro del nuevo cuadrado a6-c6-c8-a8.',
                    highlightSquares: [{ square: 'c7', brush: 'green' }],
                  },
                  {
                    uci: 'a6a7',
                    caption: 'Último intento blanco antes de coronar.',
                  },
                  {
                    uci: 'c7b7',
                    caption: '¡Alcanzado! Controlas a8 y capturas el peón en el siguiente turno.',
                    highlightSquares: [
                      { square: 'b7', brush: 'green' },
                      { square: 'a8', brush: 'blue' },
                    ],
                  },
                ],
              },
            ],
          },
          {
            id: 'eg-2-3-practice',
            sectionId: 'eg-sec-3-rule-of-square',
            kind: 'practice',
            title: 'Práctica 1: Calcula el cuadrado al vuelo',
            subtitle: 'Decide cuándo correr con el peón y cuándo entrar en el cuadrado',
            exercises: [
              {
                id: 'eg-2-3-p1',
                fen: '8/8/8/6k1/1P6/8/8/4K3 w - - 0 1',
                orientation: 'w',
                prompt:
                  '¿Necesitas acercar tu rey o tu peón corona solo? Aplica la regla del cuadrado y decide en 2 jugadas.',
                steps: [
                  {
                    acceptedUcis: ['b4b5'],
                    opponentReplyUci: 'g5f6',
                    commonMistakes: {
                      e1e2: '¡Error de tiempo! Si mueves el rey, las Negras juegan Rf5 entrando en el cuadrado b4-f4-f8-b8 y atrapan tu peón.',
                      e1d2: 'No necesitas escoltar el peón: cualquier pérdida de tiempo deja que el rey negro entre con Rf5.',
                    },
                    praise:
                      '¡b5! El cuadrado se reduce a b5-e5-e8-b8 y el rey negro de g5 ya nunca podrá entrar.',
                    whyNotHint:
                      'Avanza inmediatamente tu peón de b4 para dejar al rey negro fuera del cuadrado.',
                    hintArrow: { from: 'b4', to: 'b5', brush: 'green' },
                  },
                  {
                    acceptedUcis: ['b5b6'],
                    commonMistakes: {
                      e1d2: 'Si dejas de avanzar el peón, el rey negro entra en e6 y lo alcanza.',
                    },
                    praise:
                      '¡b6! El rey negro queda definitivamente atrás y coronarás en b8 sin oposición.',
                    whyNotHint: 'Sigue empujando el peón hacia la coronación sin dudar.',
                    hintArrow: { from: 'b5', to: 'b6', brush: 'green' },
                  },
                ],
              },
              {
                id: 'eg-2-3-p2',
                fen: '8/8/8/8/7P/2k5/8/4K3 b - - 0 1',
                orientation: 'b',
                prompt:
                  'El peón blanco de h4 amenaza coronar solo. Encuentra la ruta exacta de 3 jugadas para entrar en el cuadrado y detenerlo.',
                steps: [
                  {
                    acceptedUcis: ['c3d4'],
                    opponentReplyUci: 'h4h5',
                    commonMistakes: {
                      c3d3: '¡Fuera del cuadrado! Desde d3 llegarías un turno tarde tras h5-h6-h7-h8=D.',
                      c3c4: 'Mover en línea recta hacia arriba no te acerca a la columna h y el peón corona.',
                    },
                    praise:
                      '¡Rd4! Entras justo en la esquina del cuadrado d4-h4-h8-d8.',
                    whyNotHint:
                      'Muévete en diagonal hacia d4 para entrar dentro del cuadrado del peón de h4.',
                    hintArrow: { from: 'c3', to: 'd4', brush: 'green' },
                  },
                  {
                    acceptedUcis: ['d4e5'],
                    opponentReplyUci: 'h5h6',
                    commonMistakes: {
                      d4e4: 'Re4 te saca del nuevo cuadrado e5-h5-h8-e8 y pierdes la carrera por un tiempo.',
                    },
                    praise:
                      '¡Re5! Sigues pegado al borde exacto del cuadrado del peón.',
                    whyNotHint:
                      'Continúa en diagonal hacia e5 para no quedarte fuera del cuadrado e5-h5-h8-e8.',
                    hintArrow: { from: 'd4', to: 'e5', brush: 'green' },
                  },
                  {
                    acceptedUcis: ['e5f6'],
                    commonMistakes: {
                      e5f5: 'Rf5 queda fuera del cuadrado f6-h6-h8-f8 y el peón corona.',
                    },
                    praise:
                      '¡Rf6! Tras h7 Rg7 atrapas el peón en la última casilla: defensa de precisión total.',
                    whyNotHint:
                      'Un paso diagonal más a f6 para entrar en el cuadrado f6-h6-h8-f8.',
                    hintArrow: { from: 'e5', to: 'f6', brush: 'green' },
                  },
                ],
              },
              {
                id: 'eg-2-3-p3',
                fen: '8/8/8/8/8/k7/6P1/4K3 w - - 0 1',
                orientation: 'w',
                prompt:
                  'Tu peón está en la casilla inicial g2. Usa la excepción del paso doble para dejar al rey negro fuera del cuadrado (2 jugadas).',
                steps: [
                  {
                    acceptedUcis: ['g2g4'],
                    opponentReplyUci: 'a3b4',
                    commonMistakes: {
                      g2g3: '¡Error! Si solo avanzas una casilla a g3, el rey negro alcanza f7 justo a tiempo tras Rb4-c5-d6-e7-f7.',
                      e1d2: 'Perder un tiempo con el rey permite que las Negras entren en el cuadrado con Rb4.',
                    },
                    praise:
                      '¡g4! Aprovechaste el salto doble: el cuadrado es c4-g4-g8-c8 y Rb4 se queda fuera.',
                    whyNotHint:
                      'Aprovecha el doble paso inicial desde g2 hasta g4 para escapar del rey negro.',
                    hintArrow: { from: 'g2', to: 'g4', brush: 'green' },
                  },
                  {
                    acceptedUcis: ['g4g5'],
                    commonMistakes: {
                      e1d2: 'No pierdas el ritmo: si no empujas g5 ahora, el rey negro entra en el cuadrado con Rc5.',
                    },
                    praise:
                      '¡g5! Tu peón marcha sin obstáculos hacia g8.',
                    whyNotHint: 'Continúa avanzando el peón a g5.',
                    hintArrow: { from: 'g4', to: 'g5', brush: 'green' },
                  },
                ],
              },
            ],
          },
          {
            id: 'eg-2-3-theory-2',
            sectionId: 'eg-sec-3-rule-of-square',
            kind: 'theory',
            title: 'Teoría 2: El peón pasado alejado y las mayorías',
            subtitle: 'Usa tu peón como señuelo para desviar al rey enemigo y devorar el otro flanco',
            theorySteps: [
              {
                fen: '8/6p1/4k3/4p3/P7/8/6P1/4K3 w - - 0 1',
                orientation: 'w',
                headline: 'El peón pasado alejado: el señuelo ganador',
                explanation:
                  'Ambos bandos tienen exactamente dos peones, pero el peón blanco de la columna a está mucho más alejado del centro que el de e5. Su misión NO es necesariamente coronar: su misión es arrastrar al rey negro al extremo izquierdo mientras nuestro rey entra a devorar el flanco de rey.',
                tip: 'Cuanto más lejos esté tu peón pasado del resto de peones del tablero, más mortal será como distracción.',
                arrows: [
                  { from: 'a4', to: 'a6', brush: 'green' },
                  { from: 'e1', to: 'e5', brush: 'yellow' },
                ],
                highlightSquares: [
                  { square: 'a4', brush: 'green' },
                  { square: 'e5', brush: 'red' },
                ],
                demoMoves: [
                  {
                    uci: 'a4a5',
                    caption:
                      'a5 obliga al rey negro a abandonar el flanco de rey para entrar en el cuadrado.',
                    arrows: [{ from: 'a5', to: 'a8', brush: 'green' }],
                  },
                  {
                    uci: 'e6d6',
                    caption: 'El rey negro tiene que correr hacia la izquierda.',
                  },
                  {
                    uci: 'a5a6',
                    caption: 'Seguimos arrastrándolo hasta la columna c.',
                    highlightSquares: [{ square: 'a6', brush: 'green' }],
                  },
                  {
                    uci: 'd6c7',
                    caption: 'El rey negro atrapa el peón... pero ha quedado lejísimos de e5 y g7.',
                    highlightSquares: [{ square: 'c7', brush: 'red' }],
                  },
                  {
                    uci: 'e1e2',
                    caption:
                      'Ahora el rey blanco camina libremente hacia e4-e5 y g7 mientras el rey negro pierde tiempos en el flanco de dama.',
                    arrows: [{ from: 'e2', to: 'e5', brush: 'green' }],
                  },
                ],
              },
              {
                fen: '8/8/6p1/1P1k4/P5P1/5K2/8/8 w - - 0 1',
                orientation: 'w',
                headline: 'El peón pasado protegido: una atadura permanente',
                explanation:
                  'Un peón pasado protegido por otro peón (b5 protegido por a4) es todavía más fuerte: ¡no hace falta sacrificarlo! El rey negro queda encadenado a su cuadrado para siempre y, si se atreve a atacar la base a4, el peón de b5 sale disparado a coronar.',
                tip: 'Cuando tengas un peón pasado protegido, olvídate de él y envía a tu rey a recoger los peones del otro flanco.',
                arrows: [
                  { from: 'a4', to: 'b5', brush: 'blue' },
                  { from: 'f3', to: 'g5', brush: 'green' },
                ],
                highlightSquares: [
                  { square: 'b5', brush: 'green' },
                  { square: 'g6', brush: 'yellow' },
                ],
                demoMoves: [
                  {
                    uci: 'f3f4',
                    caption:
                      'El rey blanco invade el flanco de rey con total libertad gracias al peón pasado protegido de b5.',
                    arrows: [{ from: 'f4', to: 'g6', brush: 'green' }],
                  },
                  {
                    uci: 'd5c5',
                    caption: 'El rey negro intenta contragolpear atacando la base a4.',
                  },
                  {
                    uci: 'f4g5',
                    caption: 'Ignoramos a4 y atacamos directamente el peón negro de g6.',
                    highlightSquares: [{ square: 'g6', brush: 'red' }],
                  },
                  {
                    uci: 'c5b4',
                    caption:
                      'Si el rey negro baja a capturar a4, se aleja demasiado de la octava fila...',
                    highlightSquares: [{ square: 'b4', brush: 'red' }],
                  },
                  {
                    uci: 'b5b6',
                    caption:
                      '¡b6! El peón se escapa del cuadrado (b6-d6-d8-b8) y corona antes de que el rey de b4 pueda volver.',
                    arrows: [{ from: 'b6', to: 'b8', brush: 'green' }],
                    highlightSquares: [{ square: 'b6', brush: 'green' }],
                  },
                ],
              },
              {
                fen: '8/5p2/6k1/8/8/5K2/5PP1/8 w - - 0 1',
                orientation: 'w',
                headline: 'Regla de oro de las mayorías: avanza el candidato',
                explanation:
                  'Cuando tengas una mayoría de peones (por ejemplo 2 contra 1: f2-g2 frente a f7), avanza SIEMPRE primero el «peón candidato», es decir, el que no tiene un peón enemigo directamente enfrente (aquí g2). Si avanzaras primero f2-f4, el rival podría frenar toda tu mayoría fácilmente.',
                tip: 'Mayoría de peones = avanza primero el peón sin opositor enfrente (el candidato) para fabricar un peón pasado.',
                arrows: [{ from: 'g2', to: 'g4', brush: 'green' }],
                highlightSquares: [
                  { square: 'g2', brush: 'green' },
                  { square: 'f7', brush: 'red' },
                ],
                demoMoves: [
                  {
                    uci: 'g2g4',
                    caption:
                      '¡g4! Avanzamos el peón candidato (columna g despejada) para ganar espacio y preparar la creación del peón pasado.',
                    highlightSquares: [{ square: 'g4', brush: 'green' }],
                  },
                  {
                    uci: 'g6g5',
                    caption: 'El rey negro intenta frenar la mayoría ocupando g5.',
                  },
                  {
                    uci: 'f3g3',
                    caption: 'Preparamos el apoyo para empujar f2-f4+ con fuerza.',
                  },
                  {
                    uci: 'f7f6',
                    caption: 'Las Negras intentan consolidar.',
                  },
                  {
                    uci: 'f2f4',
                    caption:
                      '¡f4+! Expulsamos al rey negro y nuestra mayoría 2 contra 1 fabricará un peón pasado ganador.',
                    arrows: [{ from: 'f4', to: 'g5', brush: 'green' }],
                    highlightSquares: [{ square: 'f4', brush: 'green' }],
                  },
                ],
              },
            ],
          },
          {
            id: 'eg-2-3-challenge',
            sectionId: 'eg-sec-3-rule-of-square',
            kind: 'challenge',
            title: 'Desafío: Señuelos, mayorías y el estudio de Réti',
            subtitle: 'Aplica carreras de peones, mayorías y la geometría mágica del rey',
            exercises: [
              {
                id: 'eg-2-3-c1',
                fen: '8/8/6p1/P1k4p/7P/5K2/8/8 w - - 0 1',
                orientation: 'w',
                prompt:
                  '¡Cuidado con el orden exacto! Usa tu peón pasado alejado como señuelo para ganar un tiempo vital antes de invadir el flanco de rey (2 jugadas).',
                steps: [
                  {
                    acceptedUcis: ['a5a6'],
                    opponentReplyUci: 'c5b6',
                    commonMistakes: {
                      f3f4: '¡Precipitado! Si vas directo con Rf4, las Negras juegan Rb5, capturan en a5 un tiempo antes y llegan a f8-f7 a tiempo de empatar tu peón h.',
                      f3g3: 'Rg3 regala el peón de a5 sin obligar al rey negro a perder un tiempo extra en b6.',
                    },
                    praise:
                      '¡a6! Obligas al rey negro a ir hasta b6 y a gastar un tiempo adicional capturando lejos del flanco de rey.',
                    whyNotHint:
                      'Empuja primero el peón pasado alejado para arrastrar al rey negro todavía más lejos del flanco de rey.',
                    hintArrow: { from: 'a5', to: 'a6', brush: 'green' },
                  },
                  {
                    acceptedUcis: ['f3f4'],
                    commonMistakes: {
                      a6a7: 'a7 permite Rxa7 y el rey negro se ahorra el tiempo de volver desde b6? ¡Espera! Rf4 ya ataca el flanco de rey mientras Rb6 tiene que perder el turno en a6.',
                    },
                    praise:
                      '¡Rf4! Ahora entrarás en g5-g6-h5 con un tiempo de ventaja decisivo y llegarás a g7 antes de que el negro alcance f8.',
                    whyNotHint:
                      'Ahora que el rey negro está atado a a6, invade el flanco de rey con tu rey (Rf4).',
                    hintArrow: { from: 'f3', to: 'f4', brush: 'green' },
                  },
                ],
              },
              {
                id: 'eg-2-3-c2',
                fen: '8/2p5/1k6/8/8/3K4/1PP5/8 w - - 0 1',
                orientation: 'w',
                prompt:
                  'Tienes mayoría de 2 contra 1 en el flanco de dama. Aplica la regla del peón candidato para activar tu mayoría (2 jugadas).',
                steps: [
                  {
                    acceptedUcis: ['b2b4'],
                    opponentReplyUci: 'b6b5',
                    commonMistakes: {
                      c2c4: '¡Error típico de mayorías! Avanzar el peón bloqueado (c4) permite Rc5 y las Negras paralizan toda tu mayoría.',
                      b2b3: 'Avanzar solo una casilla (b3) cede demasiado espacio al rey negro en c5; aprovecha el salto doble b4.',
                    },
                    praise:
                      '¡b4! Avanzaste el peón candidato (el que no tiene peón rival enfrente) ganando espacio decisivo.',
                    whyNotHint:
                      'Empuja dos casillas el peón candidato de la columna b (el que no tiene peón negro delante).',
                    hintArrow: { from: 'b2', to: 'b4', brush: 'green' },
                  },
                  {
                    acceptedUcis: ['c2c3', 'd3c3'],
                    commonMistakes: {
                      c2c4: '¡Error táctico! Tras c4+ el rey negro captura tu peón de b4 con Rxb4.',
                    },
                    praise:
                      '¡Defensa sólida! Sostienes b4 y dejas lista la mayoría para expulsar al rey negro y crear un peón pasado.',
                    whyNotHint:
                      'Sostén tu peón avanzado de b4 con c3 (o con tu rey en c3) sin regalar b4.',
                    hintArrow: { from: 'c2', to: 'c3', brush: 'green' },
                  },
                ],
              },
              {
                id: 'eg-2-3-c3',
                fen: '7K/8/k1P5/7p/8/8/8/8 w - - 0 1',
                orientation: 'w',
                prompt:
                  'El famoso Estudio de Réti (1921): ¡parece imposible alcanzar al peón de h5! Usa la geometría diagonal del rey para salvar las tablas en 3 jugadas mágicas.',
                steps: [
                  {
                    acceptedUcis: ['h8g7'],
                    opponentReplyUci: 'h5h4',
                    commonMistakes: {
                      h8g8: 'Bajar en línea recta por la columna g o h pierde: jamás alcanzas h5 ni ayudas a tu peón de c6.',
                      c6c7: 'c7 permite Rb7 y pierdes tu peón sin acercarte al peón h negro.',
                    },
                    praise:
                      '¡Rg7! El rey camina en diagonal acercándose A LA VEZ al peón negro de h5 y a su propio peón de c6.',
                    whyNotHint:
                      'Mueve tu rey en diagonal (Rg7) para amenazar dos objetivos al mismo tiempo.',
                    hintArrow: { from: 'h8', to: 'g7', brush: 'green' },
                  },
                  {
                    acceptedUcis: ['g7f6'],
                    opponentReplyUci: 'a6b6',
                    commonMistakes: {
                      g7f7: 'Rf7 se sale de la diagonal mágica: tras h3 no llegas a tiempo a ayudar a c6 ni a frenar h3.',
                    },
                    praise:
                      '¡Rf6! Obligas al rey negro a volver a b6 para frenar Re7-d7 apoyando a c6.',
                    whyNotHint:
                      'Sigue descendiendo por la diagonal principal hacia f6.',
                    hintArrow: { from: 'g7', to: 'f6', brush: 'green' },
                  },
                  {
                    acceptedUcis: ['f6e5'],
                    commonMistakes: {
                      f6g5: 'Rg5 deja caer c6 tras h3 y no alcanzas al peón de h3 a tiempo.',
                    },
                    praise:
                      '¡Re5!! Obra maestra geométrica: si Rxc6 juegas Rf4 y alcanzas h4; si h3 juegas Rd6 y ambos coronan a la vez. ¡Tablas!',
                    whyNotHint:
                      'Da el último paso diagonal hacia e5 amenazando tanto Rd6 como entrar en el cuadrado con Rf4.',
                    hintArrow: { from: 'f6', to: 'e5', brush: 'green' },
                  },
                ],
              },
            ],
          },
        ],
      },

      // ---------------------------------------------------------------------
      // SECCIÓN 4 — Casillas clave, oposición directa y sexta fila
      // ---------------------------------------------------------------------
      {
        id: 'eg-sec-4-key-squares-opposition',
        number: 4,
        chapterNumber: 2,
        title: 'Casillas clave, oposición directa y sexta fila',
        summary:
          'Domina el alfabeto sagrado de los finales de peones: casillas clave, oposición frontal, regla de la sexta fila y peones de torre.',
        lessons: [
          {
            id: 'eg-2-4-theory',
            sectionId: 'eg-sec-4-key-squares-opposition',
            kind: 'theory',
            title: 'Teoría 1: Casillas clave y regla de la sexta fila',
            subtitle: 'Dónde debe estar tu rey para que un solo peón gane la partida',
            theorySteps: [
              {
                fen: '4k3/8/8/4K3/4P3/8/8/8 w - - 0 1',
                orientation: 'w',
                headline: 'Las 3 casillas clave delante del peón',
                explanation:
                  'En los finales de rey y peón, el rey SIEMPRE debe liderar el camino por delante del peón. Para cualquier peón que aún no haya cruzado la quinta fila (como e4), existen 3 «casillas clave» dos filas por delante: d6, e6 y f6. Si tu rey pisa cualquiera de ellas, ¡la victoria está garantizada!',
                tip: 'Peón en fila 2, 3 o 4 -> sus 3 casillas clave están 2 filas delante. Peón en fila 5 -> las 6 casillas de la 6.ª y 7.ª fila enfrente son clave.',
                arrows: [{ from: 'e5', to: 'f6', brush: 'green' }],
                highlightSquares: [
                  { square: 'd6', brush: 'green' },
                  { square: 'e6', brush: 'green' },
                  { square: 'f6', brush: 'green' },
                ],
                demoMoves: [
                  {
                    uci: 'e5f6',
                    caption:
                      '¡Rf6! Alcanzas una casilla clave delante de e4: ya no importa a quién le toque mover, las Blancas ganan.',
                    highlightSquares: [{ square: 'f6', brush: 'green' }],
                  },
                  {
                    uci: 'e8f8',
                    caption: 'El rey negro intenta oponerse en la octava fila.',
                  },
                  {
                    uci: 'e4e5',
                    caption: 'Ahora sí avanza el peón, siempre escoltado por detrás del rey.',
                    arrows: [{ from: 'e4', to: 'e5', brush: 'green' }],
                  },
                  {
                    uci: 'f8e8',
                    caption: 'El negro intenta sujetar la casilla de coronación e8.',
                  },
                  {
                    uci: 'f6e6',
                    caption:
                      'Re6 toma la oposición en sexta fila y prepara la entrada decisiva en d7 o f7.',
                    highlightSquares: [{ square: 'e6', brush: 'green' }],
                  },
                ],
              },
              {
                fen: '4k3/8/4K3/4P3/8/8/8/8 w - - 0 1',
                orientation: 'w',
                headline: 'La Regla de la Sexta Fila: el rey en 6.ª SIEMPRE gana',
                explanation:
                  'Cuando tu rey ya alcanzó la sexta fila delante de tu peón (salvo peones de torre a/h), la oposición deja de importar: ¡GANAS SIEMPRE, incluso aunque te toque mover a ti! Basta con apartar el rey a un lado y empujar el peón a sexta sin dar jaque.',
                tip: 'Rey propio en la 6.ª fila delante de un peón central o de caballo/alfil = victoria forzada al 100%, mueva quien mueva.',
                arrows: [{ from: 'e6', to: 'f6', brush: 'green' }],
                highlightSquares: [
                  { square: 'e6', brush: 'green' },
                  { square: 'f6', brush: 'yellow' },
                ],
                demoMoves: [
                  {
                    uci: 'e6f6',
                    caption:
                      'Rf6 cede la oposición aparente, pero en sexta fila eso ya no importa.',
                    highlightSquares: [{ square: 'f6', brush: 'green' }],
                  },
                  {
                    uci: 'e8f8',
                    caption: 'El rey negro intenta mantenerse frente al rey blanco.',
                  },
                  {
                    uci: 'e5e6',
                    caption:
                      '¡e6! Avanzamos el peón SIN dar jaque (si dieras jaque en 7.ª demasiado pronto, sería tablas).',
                    highlightSquares: [{ square: 'e6', brush: 'green' }],
                  },
                  {
                    uci: 'f8e8',
                    caption: 'El rey negro tiene que retroceder a e8.',
                  },
                  {
                    uci: 'e6e7',
                    caption:
                      '¡e7! Tras Rd7 Rf7, la casilla e8 queda totalmente dominada y el peón corona.',
                    arrows: [{ from: 'f6', to: 'f7', brush: 'green' }],
                    highlightSquares: [{ square: 'e7', brush: 'green' }],
                  },
                ],
              },
              {
                fen: '7k/8/7K/7P/8/8/8/8 w - - 0 1',
                orientation: 'w',
                headline: 'La excepción del peón de torre (columnas a y h)',
                explanation:
                  'La regla de la sexta fila tiene UNA sola excepción: los peones de torre (columnas a y h). Como no existe una columna a la derecha de la h, el rey atacante no tiene espacio para flanquear al defensor. Si el rey enemigo llega frente al peón, es tablas inevitables por ahogado.',
                tip: 'Contra un peón a o h, no te preocupes por la oposición: simplemente corre a la esquina (a8/h8) o encierra al rey rival frente a su propio peón.',
                arrows: [{ from: 'h6', to: 'g6', brush: 'yellow' }],
                highlightSquares: [
                  { square: 'h8', brush: 'blue' },
                  { square: 'h5', brush: 'red' },
                ],
                demoMoves: [
                  {
                    uci: 'h6g6',
                    caption: 'El rey blanco intenta salir de delante de su peón.',
                  },
                  {
                    uci: 'h8g8',
                    caption: 'El rey negro se limita a oscilar entre h8 y g8.',
                  },
                  {
                    uci: 'h5h6',
                    caption: 'Si el blanco avanza el peón hasta h6...',
                  },
                  {
                    uci: 'g8h8',
                    caption:
                      '...el negro vuelve a h8: tras h7, ¡es ahogado instantáneo! El peón de torre jamás puede forzar el paso.',
                    highlightSquares: [{ square: 'h8', brush: 'green' }],
                  },
                ],
              },
            ],
          },
          {
            id: 'eg-2-4-practice',
            sectionId: 'eg-sec-4-key-squares-opposition',
            kind: 'practice',
            title: 'Práctica 1: Conquista las casillas clave',
            subtitle: 'Aplica las casillas clave, la sexta fila y el refugio del peón de torre',
            exercises: [
              {
                id: 'eg-2-4-p1',
                fen: '8/5k2/8/4K3/4P3/8/8/8 w - - 0 1',
                orientation: 'w',
                prompt:
                  '¡No empujes el peón todavía! Conquista la casilla clave disponible y toma el control en 2 jugadas.',
                steps: [
                  {
                    acceptedUcis: ['e5d6'],
                    opponentReplyUci: 'f7e8',
                    commonMistakes: {
                      e5f5: '¡Error de dirección! Rf5 cede el acceso a d6 y permite Re7 manteniendo el bloqueo de las casillas clave.',
                      e5d5: 'Rd5 permite Re7 y el rey negro te bloquea todas las casillas clave (d6, e6, f6).',
                    },
                    praise:
                      '¡Rd6! Pisaste una de las tres casillas clave del peón de e4: ahora la victoria está asegurada.',
                    whyNotHint:
                      'Busca la casilla clave (d6, e6 o f6) que el rey negro de f7 no puede controlar todavía.',
                    hintArrow: { from: 'e5', to: 'd6', brush: 'green' },
                  },
                  {
                    acceptedUcis: ['d6e6'],
                    commonMistakes: {
                      e4e5: 'e5 todavía deja al negro tomar la oposición con Rd8; Re6 ya la toma directo en la sexta fila.',
                    },
                    praise:
                      '¡Re6! Tu rey ya está en la sexta fila delante del peón: victoria forzada por la regla de la sexta fila.',
                    whyNotHint:
                      'Coloca tu rey en e6 tomando la oposición directa delante de tu peón.',
                    hintArrow: { from: 'd6', to: 'e6', brush: 'green' },
                  },
                ],
              },
              {
                id: 'eg-2-4-p2',
                fen: '7k/8/6K1/6P1/8/8/8/8 w - - 0 1',
                orientation: 'w',
                prompt:
                  'Tu rey ya está en la sexta fila delante del peón g5. Completa la técnica ganadora en 3 jugadas sin ahogar al rival.',
                steps: [
                  {
                    acceptedUcis: ['g6f7'],
                    opponentReplyUci: 'h8h7',
                    commonMistakes: {
                      g6f6: 'Rf6 cede terreno innecesario permitiendo Rg8; entra directo en la séptima fila con Rf7 dominando g8.',
                      g6h6: 'Rh6 permite Rg8 y cedes iniciativa innecesariamente.',
                    },
                    praise:
                      '¡Rf7! Dominas directamente la casilla de coronación g8 y expulsas al rey negro.',
                    whyNotHint:
                      'Aprovecha que el rey negro se arrinconó en h8 y entra en f7 para dominar g8.',
                    hintArrow: { from: 'g6', to: 'f7', brush: 'green' },
                  },
                  {
                    acceptedUcis: ['g5g6'],
                    opponentReplyUci: 'h7h8',
                    commonMistakes: {
                      f7f8: 'Rf8 permite Rg6 atacando tu peón de g5.',
                    },
                    praise: '¡g6+! El peón avanza imparable escoltado por tu rey en f7.',
                    whyNotHint: 'Empuja el peón a g6 dando jaque.',
                    hintArrow: { from: 'g5', to: 'g6', brush: 'green' },
                  },
                  {
                    acceptedUcis: ['g6g7'],
                    commonMistakes: {
                      f7f8: 'Rf8? Empuja el peón con jaque (g7+) para coronar en la siguiente jugada.',
                    },
                    praise:
                      '¡g7+! Tras Rh7, coronas g8=D con jaque y victoria inmediata.',
                    whyNotHint: 'Avanza el peón a séptima con jaque para coronar en g8.',
                    hintArrow: { from: 'g6', to: 'g7', brush: 'green' },
                  },
                ],
              },
              {
                id: 'eg-2-4-p3',
                fen: '5k2/8/7K/7P/8/8/8/8 b - - 0 1',
                orientation: 'b',
                prompt:
                  'Las Blancas tienen rey en sexta fila y peón de torre h5. ¡Corre a la esquina salvadora en 2 jugadas para empatar!',
                steps: [
                  {
                    acceptedUcis: ['f8g8'],
                    opponentReplyUci: 'h6g6',
                    commonMistakes: {
                      f8f7: '¡Error grave! Rf7 permite Rh7 y tu rey queda cortado para siempre de la esquina h8.',
                      f8e7: 'Alejarte hacia e7 permite Rg7 y el peón h corona sin oposición.',
                    },
                    praise:
                      '¡Rg8! Bloqueas el paso a h7 y te colocas a un paso de la esquina de tablas.',
                    whyNotHint:
                      'Acércate de inmediato a la esquina h8 pasando por g8.',
                    hintArrow: { from: 'f8', to: 'g8', brush: 'green' },
                  },
                  {
                    acceptedUcis: ['g8h8'],
                    commonMistakes: {
                      g8f8: 'Si retrocedes a f8, tras Rh7 las Blancas te cortan el paso y coronan.',
                    },
                    praise:
                      '¡Rh8! Peón de torre frente al rey en la esquina: tablas teóricas garantizadas.',
                    whyNotHint: 'Entra en la casilla h8 para sellar el empate.',
                    hintArrow: { from: 'g8', to: 'h8', brush: 'green' },
                  },
                ],
              },
            ],
          },
          {
            id: 'eg-2-4-theory-2',
            sectionId: 'eg-sec-4-key-squares-opposition',
            kind: 'theory',
            title: 'Teoría 2: La Oposición Directa en ataque y defensa',
            subtitle: 'Gana la batalla cara a cara de los reyes y memoriza el retroceso en línea recta',
            theorySteps: [
              {
                fen: '4k3/8/4K3/8/4P3/8/8/8 b - - 0 1',
                orientation: 'w',
                headline: '¿Qué es la oposición directa?',
                explanation:
                  'Dos reyes están en «oposición directa» cuando se enfrentan en la misma columna o fila separados por exactamente UNA casilla (aquí e7). Quien NO tiene que mover posee la oposición, porque el rival se ve obligado a ceder terreno hacia un costado y permitir el flanqueo.',
                tip: 'Tener la oposición significa obligar al rey contrario a apartarse del camino para que tú invadas por el flanco opuesto.',
                arrows: [
                  { from: 'e6', to: 'e8', brush: 'blue' },
                  { from: 'e6', to: 'f7', brush: 'green' },
                ],
                highlightSquares: [
                  { square: 'e7', brush: 'yellow' },
                  { square: 'f7', brush: 'green' },
                ],
                demoMoves: [
                  {
                    uci: 'e8d8',
                    caption:
                      'Las Negras deben mover y ceden la oposición hacia la izquierda, abriendo la puerta de f7.',
                    highlightSquares: [{ square: 'f7', brush: 'green' }],
                  },
                  {
                    uci: 'e6f7',
                    caption:
                      '¡Rf7! Flanqueo ganador: nuestro rey controla ahora la casilla de coronación e8.',
                    arrows: [{ from: 'f7', to: 'e8', brush: 'green' }],
                    highlightSquares: [{ square: 'f7', brush: 'green' }],
                  },
                  {
                    uci: 'd8d7',
                    caption: 'El rey negro ya no puede impedir el avance del peón.',
                  },
                  {
                    uci: 'e4e5',
                    caption:
                      'El peón corre directo hacia e8 protegido por su rey en f7.',
                    arrows: [{ from: 'e5', to: 'e8', brush: 'green' }],
                  },
                ],
              },
              {
                fen: '8/4k3/8/4K3/4P3/8/8/8 w - - 0 1',
                orientation: 'b',
                headline: 'Defender con la oposición: copiar el movimiento',
                explanation:
                  'Si te defiendes con peón de menos, tu objetivo es impedir que el rey enemigo pise tus casillas clave. Aquí las Negras poseen la oposición directa (Re7 frente a Re5 y mueven las Blancas): si el rey blanco se desplaza a un lado, simplemente lo copias y le cierras la puerta.',
                tip: 'En defensa, mantén siempre tu rey delante del peón y copia los pasos laterales del rey atacante.',
                arrows: [{ from: 'e7', to: 'e5', brush: 'blue' }],
                highlightSquares: [
                  { square: 'e7', brush: 'green' },
                  { square: 'e6', brush: 'yellow' },
                ],
                demoMoves: [
                  {
                    uci: 'e5d5',
                    caption: 'El rey blanco intenta flanquear por la izquierda hacia d6.',
                  },
                  {
                    uci: 'e7d7',
                    caption:
                      '¡Rd7! Copiamos su movimiento manteniendo la oposición directa: ni un paso hacia la sexta fila.',
                    arrows: [{ from: 'd7', to: 'd5', brush: 'green' }],
                    highlightSquares: [{ square: 'd7', brush: 'green' }],
                  },
                  {
                    uci: 'e4e5',
                    caption: 'Las Blancas empujan el peón para ganar espacio.',
                  },
                  {
                    uci: 'd7e7',
                    caption:
                      '¡Re7! Regresamos justo delante del peón: tras e6 Re8 el empate por oposición está completamente sellado.',
                    highlightSquares: [{ square: 'e7', brush: 'green' }],
                  },
                ],
              },
              {
                fen: '8/4k3/4P3/4K3/8/8/8/8 b - - 0 1',
                orientation: 'b',
                headline: 'La regla del «paso atrás directo» (¡no falles aquí!)',
                explanation:
                  'Este es el momento donde más partidas empatadas se pierden por error. Cuando el peón blanco llega a la sexta fila (e6) y tu rey está en e7, tienes 3 retiradas posibles (d8, e8, f8): ¡SOLO e8 EMPATA! Si vas a d8 o f8, el rey blanco toma la oposición en d6 o f6 y gana.',
                tip: 'Regla salvavidas: cuando el peón te empuje desde la sexta fila, retrocede SIEMPRE en línea recta detrás del peón (e7 -> e8).',
                arrows: [
                  { from: 'e7', to: 'e8', brush: 'green' },
                  { from: 'e7', to: 'd8', brush: 'red' },
                  { from: 'e7', to: 'f8', brush: 'red' },
                ],
                highlightSquares: [{ square: 'e8', brush: 'green' }],
                demoMoves: [
                  {
                    uci: 'e7e8',
                    caption:
                      '¡Re8! Única jugada que empata: te preparas para tomar la oposición vaya el rey blanco a d6 o a f6.',
                    highlightSquares: [{ square: 'e8', brush: 'green' }],
                  },
                  {
                    uci: 'e5f6',
                    caption: 'Si el rey blanco intenta flanquear por f6...',
                  },
                  {
                    uci: 'e8f8',
                    caption:
                      '¡Rf8! Tomas la oposición directa justo a tiempo y bloqueas el avance.',
                    arrows: [{ from: 'f8', to: 'f6', brush: 'green' }],
                    highlightSquares: [{ square: 'f8', brush: 'green' }],
                  },
                  {
                    uci: 'e6e7',
                    caption: 'El peón da jaque en séptima...',
                  },
                  {
                    uci: 'f8e8',
                    caption:
                      '¡Re8! Ahora Re6 es ahogado y cualquier retirada del rey blanco deja caer el peón de e7. ¡Tablas teóricas!',
                    highlightSquares: [{ square: 'e8', brush: 'green' }],
                  },
                ],
              },
            ],
          },
          {
            id: 'eg-2-4-challenge',
            sectionId: 'eg-sec-4-key-squares-opposition',
            kind: 'challenge',
            title: 'Desafío: Duelo de oposición (ataque y defensa)',
            subtitle: 'Roba la oposición con tiempos de peón y defiende con precisión exacta',
            exercises: [
              {
                id: 'eg-2-4-c1',
                fen: '8/4k3/8/4K3/8/4P3/8/8 w - - 0 1',
                orientation: 'w',
                prompt:
                  'Las Negras tienen la oposición directa... ¡pero tú tienes un tiempo de reserva con tu peón! Roba la oposición y flanquea en 2 jugadas.',
                steps: [
                  {
                    acceptedUcis: ['e3e4'],
                    opponentReplyUci: 'e7d7',
                    commonMistakes: {
                      e5d5: 'Si mueves el rey primero, las Negras responden Rd7 manteniendo la oposición. ¡Usa tu tiempo de reserva con el peón!',
                      e5f5: 'Tras Rf7 el negro conserva la oposición. Gasta un tiempo con e4 para pasarle el turno.',
                    },
                    praise:
                      '¡e4! Usaste el tiempo de reserva del peón para robar la oposición: ahora el rey negro tiene que apartarse.',
                    whyNotHint:
                      'Avanza el peón una casilla (e4) para ceder el turno a las Negras y obligar a su rey a ceder la oposición.',
                    hintArrow: { from: 'e3', to: 'e4', brush: 'green' },
                  },
                  {
                    acceptedUcis: ['e5f6'],
                    commonMistakes: {
                      e5d5: 'Rd5 permite Re7 y desperdicias el flanqueo ganador hacia las casillas clave.',
                      e5d4: 'Rd4 retrocede y permite Re6 tomando la oposición: ¡flanquea hacia la casilla clave f6!',
                    },
                    praise:
                      '¡Rf6! Flanqueas por el lado que el rey negro abandonó y conquistas una casilla clave ganadora.',
                    whyNotHint:
                      'Invade por el flanco contrario al que eligió el rey negro: pisa la casilla clave f6.',
                    hintArrow: { from: 'e5', to: 'f6', brush: 'green' },
                  },
                ],
              },
              {
                id: 'eg-2-4-c2',
                fen: '8/3k4/3P4/3K4/8/8/8/8 b - - 0 1',
                orientation: 'b',
                prompt:
                  'El peón blanco acaba de llegar a d6. Aplica la regla del «paso atrás directo» para salvar las tablas en 2 jugadas exactas.',
                steps: [
                  {
                    acceptedUcis: ['d7d8'],
                    opponentReplyUci: 'd5c6',
                    commonMistakes: {
                      d7c8: '¡Error mortal! Tras Rc6 las Blancas toman la oposición directa en sexta y coronan.',
                      d7e8: '¡Error mortal! Tras Re6 las Blancas toman la oposición directa en sexta y ganan.',
                    },
                    praise:
                      '¡Rd8! Retrocediste en línea recta detrás del peón: ahora puedes responder a Rc6 o Re6 con oposición.',
                    whyNotHint:
                      'Retrocede en línea recta justo detrás del peón (d8), nunca hacia los lados.',
                    hintArrow: { from: 'd7', to: 'd8', brush: 'green' },
                  },
                  {
                    acceptedUcis: ['d8c8'],
                    commonMistakes: {
                      d8e8: 'Si huyes a e8, las Blancas juegan Rc7 dominando d8 y coronan imparables.',
                    },
                    praise:
                      '¡Rc8! Oposición directa tomada: tras d7+ Rd8, el blanco no puede progresar sin ahogarte.',
                    whyNotHint:
                      'Coloca tu rey justo enfrente del rey blanco en c8 para tomar la oposición directa.',
                    hintArrow: { from: 'd8', to: 'c8', brush: 'green' },
                  },
                ],
              },
              {
                id: 'eg-2-4-c3',
                fen: '3k4/8/4K3/8/4P3/8/8/8 w - - 0 1',
                orientation: 'w',
                prompt:
                  'El rey negro cedió la oposición al moverse a d8. Flanquea, domina la casilla de coronación y avanza tu peón en 3 jugadas.',
                steps: [
                  {
                    acceptedUcis: ['e6f7'],
                    opponentReplyUci: 'd8d7',
                    commonMistakes: {
                      e4e5: 'No empujes el peón antes de flanquear: entra primero en f7 para controlar e8.',
                      e6d6: 'Rd6 permite Re8 y el negro vuelve a colocarse delante del peón.',
                    },
                    praise:
                      '¡Rf7! Conquistas la séptima fila y controlas la casilla de coronación e8.',
                    whyNotHint:
                      'Entra en f7 por el flanco que el rey negro dejó abierto.',
                    hintArrow: { from: 'e6', to: 'f7', brush: 'green' },
                  },
                  {
                    acceptedUcis: ['e4e5'],
                    opponentReplyUci: 'd7d8',
                    commonMistakes: {
                      f7f8: 'Rf8 permite Re6 bloqueando y atacando tu peón.',
                    },
                    praise:
                      '¡e5! Ahora que tu rey controla e8 desde f7, el peón avanza escoltado.',
                    whyNotHint: 'Avanza tu peón hacia la coronación.',
                    hintArrow: { from: 'e4', to: 'e5', brush: 'green' },
                  },
                  {
                    acceptedUcis: ['e5e6'],
                    commonMistakes: {
                      f7e6: 'No hace falta retroceder el rey: empuja el peón directamente hacia e6-e7-e8.',
                    },
                    praise:
                      '¡e6! Ya nada puede impedir e7-e8=D bajo la protección de Rf7.',
                    whyNotHint: 'Sigue empujando el peón hacia la sexta fila.',
                    hintArrow: { from: 'e5', to: 'e6', brush: 'green' },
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
  // CAPÍTULO 3 — FINALES DE PEONES AVANZADOS
  // =========================================================================
  {
    number: 3,
    title: 'Finales de Peones Avanzados',
    levelLabel: 'Intermedio',
    accentColor: '#EA580C',
    bannerGradient: 'from-[#C2410C] to-[#F97316]',
    sections: [
      // ---------------------------------------------------------------------
      // SECCIÓN 5 — Oposición distante, diagonal y triangulación
      // ---------------------------------------------------------------------
      {
        id: 'eg-sec-5-distant-opposition-triangulation',
        number: 5,
        chapterNumber: 3,
        title: 'Oposición distante, diagonal y triangulación',
        summary:
          'Calcula la oposición a distancia con la regla de los colores, domina la oposición diagonal y gana tiempos decisivos mediante la triangulación.',
        lessons: [
          {
            id: 'eg-3-5-theory',
            sectionId: 'eg-sec-5-distant-opposition-triangulation',
            kind: 'theory',
            title: 'Teoría 1: Oposición distante y oposición diagonal',
            subtitle: 'Controla el duelo de reyes desde el otro extremo del tablero',
            theorySteps: [
              {
                fen: '8/8/3k4/3p4/8/8/8/2K5 w - - 0 1',
                orientation: 'w',
                headline: 'Oposición distante: la regla del número impar',
                explanation:
                  'La oposición no solo existe cuando los reyes están pegados a una casilla. Existe «oposición distante» siempre que ambos reyes estén en la misma columna o fila separados por un número IMPAR de casillas (1, 3 o 5), es decir, pisando casillas del MISMO color. Aquí Rd2 coloca 3 casillas entre Rd2 y Rd6 y salva la partida.',
                tip: 'Atajo instantáneo: dos reyes en la misma columna o fila están en oposición si ocupan casillas del mismo color (separación de 1, 3 o 5 casillas).',
                arrows: [
                  { from: 'c1', to: 'd2', brush: 'green' },
                  { from: 'd2', to: 'd6', brush: 'blue' },
                ],
                highlightSquares: [
                  { square: 'd2', brush: 'green' },
                  { square: 'd6', brush: 'blue' },
                ],
                demoMoves: [
                  {
                    uci: 'c1d2',
                    caption:
                      '¡Rd2! Toma la oposición distante (3 casillas entre Rd2 y Rd6, ambos en casillas claras). Si hubieras jugado Rd1 (4 casillas), perderías.',
                    arrows: [{ from: 'd2', to: 'd6', brush: 'blue' }],
                    highlightSquares: [{ square: 'd2', brush: 'green' }],
                  },
                  {
                    uci: 'd6c5',
                    caption: 'El rey negro intenta invadir por el flanco izquierdo hacia c4.',
                  },
                  {
                    uci: 'd2c3',
                    caption:
                      '¡Rc3! La oposición distante se transforma en oposición directa bloqueando el paso del rey negro.',
                    arrows: [{ from: 'c3', to: 'c5', brush: 'green' }],
                    highlightSquares: [{ square: 'c3', brush: 'green' }],
                  },
                  {
                    uci: 'c5d6',
                    caption: 'El rey negro no puede progresar y regresa al centro.',
                  },
                  {
                    uci: 'c3d4',
                    caption:
                      '¡Rd4! El rey blanco se planta justo delante del peón de d5 y asegura las tablas.',
                    highlightSquares: [{ square: 'd4', brush: 'green' }],
                  },
                ],
              },
              {
                fen: '8/8/4k3/8/2K5/3P4/8/8 b - - 0 1',
                orientation: 'w',
                headline: 'Oposición diagonal: controlar dos líneas a la vez',
                explanation:
                  'Dos reyes están en «oposición diagonal» cuando se sitúan en la misma diagonal separados por un número impar de casillas (aquí Rc4 y Re6, ambos en casillas claras con d5 en medio). Es un puente mágico: el bando con la oposición diagonal puede convertirla en oposición directa en cuanto el rival se mueva.',
                tip: 'La oposición diagonal sirve de transición: en cuanto el rey rival intente bloquearte de frente, saltas a la oposición directa o flanqueas.',
                arrows: [{ from: 'c4', to: 'e6', brush: 'blue' }],
                highlightSquares: [
                  { square: 'c4', brush: 'green' },
                  { square: 'e6', brush: 'blue' },
                  { square: 'd5', brush: 'yellow' },
                ],
                demoMoves: [
                  {
                    uci: 'e6d6',
                    caption:
                      'El rey negro intenta bloquear la columna d delante de nuestro peón.',
                  },
                  {
                    uci: 'c4d4',
                    caption:
                      '¡Rd4! Convertimos la oposición diagonal en oposición directa frente a Rd6.',
                    arrows: [{ from: 'd4', to: 'd6', brush: 'green' }],
                    highlightSquares: [{ square: 'd4', brush: 'green' }],
                  },
                  {
                    uci: 'd6e6',
                    caption: 'El rey negro tiene que ceder un flanco y retrocede a e6.',
                  },
                  {
                    uci: 'd4c5',
                    caption:
                      '¡Rc5! Flanqueamos por la izquierda rumbo a las casillas clave c6/d6 para ganar la partida.',
                    arrows: [{ from: 'c5', to: 'd6', brush: 'green' }],
                    highlightSquares: [{ square: 'c5', brush: 'green' }],
                  },
                ],
              },
              {
                fen: '4k3/8/8/8/8/8/4P3/4K3 w - - 0 1',
                orientation: 'w',
                headline: 'El atajo del color y las casillas correspondientes',
                explanation:
                  '¿Cómo saber en un segundo si tienes oposición virtual en cualquier parte del tablero? Imagina un rectángulo cuyas esquinas sean las casillas de ambos reyes: si las 4 esquinas son del MISMO color (como e2 y e8, ambas claras), quien acaba de mover tiene la oposición. En posiciones complejas con peones bloqueados, este principio evoluciona hacia las «casillas correspondientes».',
                tip: 'Regla rápida: para tomar la oposición distante, pisa una casilla del MISMO color que el rey enemigo en su columna o fila.',
                arrows: [{ from: 'e1', to: 'e2', brush: 'green' }],
                highlightSquares: [
                  { square: 'e2', brush: 'green' },
                  { square: 'e4', brush: 'blue' },
                  { square: 'e6', brush: 'blue' },
                  { square: 'e8', brush: 'green' },
                ],
              },
            ],
          },
          {
            id: 'eg-3-5-practice',
            sectionId: 'eg-sec-5-distant-opposition-triangulation',
            kind: 'practice',
            title: 'Práctica 1: Oposición a distancia',
            subtitle: 'Salva y gana finales de reyes aplicando la regla del número impar',
            exercises: [
              {
                id: 'eg-3-5-p1',
                fen: '8/8/4k3/4p3/8/8/8/3K4 w - - 0 1',
                orientation: 'w',
                prompt:
                  'Las Negras tienen peón de más en e5. Toma la oposición distante exacta y conviértela en oposición directa para salvar las tablas (2 jugadas).',
                steps: [
                  {
                    acceptedUcis: ['d1e2'],
                    opponentReplyUci: 'e6d5',
                    commonMistakes: {
                      d1e1: '¡Error de paridad! Entre Re1 y Re6 hay 4 casillas (par): tras Rd5 las Negras te arrebatan la oposición y ganan.',
                      d1d2: 'Rd2 abandona la columna e y permite que el rey negro avance hacia f4 o d4 con ventaja.',
                    },
                    praise:
                      '¡Re2! 3 casillas entre ambos reyes en la columna e (ambos en casillas claras): oposición distante perfecta.',
                    whyNotHint:
                      'Coloca tu rey en la columna e a distancia impar (3 casillas) del rey negro de e6.',
                    hintArrow: { from: 'd1', to: 'e2', brush: 'green' },
                  },
                  {
                    acceptedUcis: ['e2d3'],
                    commonMistakes: {
                      e2e3: 'Re3 cede c4 y permite que el rey negro siga ganando terreno por la izquierda.',
                    },
                    praise:
                      '¡Rd3! Transformaste la oposición distante en oposición directa: las Negras no pueden pasar.',
                    whyNotHint:
                      'Enfréntate directamente al rey negro en la columna d (Rd3) para frenar su avance.',
                    hintArrow: { from: 'e2', to: 'd3', brush: 'green' },
                  },
                ],
              },
              {
                id: 'eg-3-5-p2',
                fen: '5k2/8/8/8/8/4P3/4K3/8 b - - 0 1',
                orientation: 'b',
                prompt:
                  'Las Blancas amenazan marchar con su rey hacia las casillas clave. Toma la oposición distante desde la octava fila (2 jugadas).',
                steps: [
                  {
                    acceptedUcis: ['f8e8'],
                    opponentReplyUci: 'e2d3',
                    commonMistakes: {
                      f8e7: '¡Paridad equivocada! Entre Re7 y Re2 hay 4 casillas (número par), así que las Blancas avanzan con ventaja.',
                      f8g7: 'Rg7 se aleja de la columna del peón y regala las casillas clave d5-e5-f5.',
                    },
                    praise:
                      '¡Re8! Cinco casillas entre Re8 y Re2 (ambos en casillas claras): oposición distante impecable.',
                    whyNotHint:
                      'Sitúa tu rey en la columna e a 5 casillas de distancia (número impar) del rey blanco de e2.',
                    hintArrow: { from: 'f8', to: 'e8', brush: 'green' },
                  },
                  {
                    acceptedUcis: ['e8d7'],
                    commonMistakes: {
                      e8e7: 'Si juegas Re7, las Blancas juegan Rd4-e5 ganando espacio gratis; copia el paso hacia la columna d.',
                    },
                    praise:
                      '¡Rd7! Copias el desplazamiento hacia la columna d manteniendo la oposición distante (3 casillas).',
                    whyNotHint:
                      'Desplázate a d7 para seguir frente al rey blanco en la columna d con distancia impar.',
                    hintArrow: { from: 'e8', to: 'd7', brush: 'green' },
                  },
                ],
              },
              {
                id: 'eg-3-5-p3',
                fen: '8/8/4k3/8/2K5/4P3/8/8 w - - 0 1',
                orientation: 'w',
                prompt:
                  'Tienes la iniciativa en el flanco izquierdo. Aprovecha la geometría de los reyes para conquistar una casilla clave del peón de e3 (2 jugadas).',
                steps: [
                  {
                    acceptedUcis: ['c4d4'],
                    opponentReplyUci: 'e6d6',
                    commonMistakes: {
                      e3e4: 'Empujar e4 antes de avanzar tu rey permite Re5 y pierdes el control de las casillas clave.',
                      c4b5: 'Rb5 se aleja del centro y permite Re5 ganando el peón de e3.',
                    },
                    praise:
                      '¡Rd4! Te acercas a e5 y obligas al rey negro a responder por la columna d.',
                    whyNotHint:
                      'Centraliza tu rey en d4 para tomar control de e5 y preparar el duelo de oposición.',
                    hintArrow: { from: 'c4', to: 'd4', brush: 'green' },
                  },
                  {
                    acceptedUcis: ['d4e4'],
                    commonMistakes: {
                      d4c4: 'Volver atrás desperdicia la ventaja espacial.',
                    },
                    praise:
                      '¡Re4! Ahora obligas al rey negro a decidir: si Re6, juegas Rd4/Rf4 y tras e4 conquistarás las casillas clave.',
                    whyNotHint:
                      'Coloca tu rey en e4 justo delante de tu peón para liderar el avance hacia e5-f5.',
                    hintArrow: { from: 'd4', to: 'e4', brush: 'green' },
                  },
                ],
              },
            ],
          },
          {
            id: 'eg-3-5-theory-2',
            sectionId: 'eg-sec-5-distant-opposition-triangulation',
            kind: 'theory',
            title: 'Teoría 2: El arte de la Triangulación',
            subtitle: 'Cómo perder un tiempo a propósito para pasar el Zugzwang al rival',
            theorySteps: [
              {
                fen: '3k4/2p5/p1P5/P3K3/8/8/8/8 w - - 0 1',
                orientation: 'w',
                headline: '¿Por qué necesitamos perder un tiempo con el rey?',
                explanation:
                  'En finales de peones bloqueados a menudo llegamos a una posición ganadora... ¡pero solo si le tocara mover al RIVAL! Aquí el ataque directo Rd5? falla ante Re7! (tablas), y Re6? falla ante Re8! La solución es dar un rodeo triangular con el rey (Rf6!) para alcanzar la casilla crítica con el turno cambiado.',
                tip: 'Triangular consiste en recorrer un triángulo de 3 casillas con tu rey mientras el rey enemigo solo dispone de 2 casillas seguras.',
                arrows: [
                  { from: 'e5', to: 'f6', brush: 'green' },
                  { from: 'f6', to: 'e6', brush: 'yellow' },
                  { from: 'e5', to: 'd5', brush: 'red' },
                ],
                highlightSquares: [
                  { square: 'f6', brush: 'green' },
                  { square: 'e6', brush: 'yellow' },
                ],
                demoMoves: [
                  {
                    uci: 'e5f6',
                    caption:
                      '¡Rf6!! En lugar del directo Rd5? (que permite Re7 tablas), rodeamos en triángulo por f6.',
                    highlightSquares: [{ square: 'f6', brush: 'green' }],
                  },
                  {
                    uci: 'd8e8',
                    caption:
                      'El rey negro intenta mantener la oposición e impedir nuestra entrada en f7 y d7.',
                  },
                  {
                    uci: 'f6e6',
                    caption:
                      '¡Re6! Ahora SÍ llegamos a e6 con el turno del negro: si Rf8 ganamos directo con Rd7, y si Rd8...',
                    arrows: [
                      { from: 'e6', to: 'd7', brush: 'yellow' },
                      { from: 'e6', to: 'f7', brush: 'green' },
                    ],
                    highlightSquares: [{ square: 'e6', brush: 'green' }],
                  },
                  {
                    uci: 'e8d8',
                    caption: 'El negro retrocede a d8 para evitar Rd7.',
                  },
                  {
                    uci: 'e6f7',
                    caption:
                      '¡Rf7! Decisivo: tras Rc8 Re7 Rb8 Rd7, el rey blanco captura c7 y corona imparable.',
                    arrows: [{ from: 'f7', to: 'd7', brush: 'green' }],
                    highlightSquares: [{ square: 'f7', brush: 'green' }],
                  },
                ],
              },
              {
                fen: '8/2k1p3/1p2P3/pP1K4/P7/8/8/8 w - - 0 1',
                orientation: 'w',
                headline: 'Rodeo preciso sin soltar la casilla crítica',
                explanation:
                  'Al maniobrar para perder un tiempo o rodear una barrera, ¡vigila siempre qué casilla crítica no puedes soltar! Aquí Rd4?? o Re4?? permiten Rd6! atacando nuestro peón de e6 y perdiendo la partida. En cambio, Re5! mantiene controlada d6 y obliga al negro a ceder el flanco de rey.',
                tip: 'Antes de iniciar una triangulación o rodeo, comprueba que tu primer paso NO permita al rey rival contraatacar tu peón clave.',
                arrows: [
                  { from: 'd5', to: 'e5', brush: 'green' },
                  { from: 'd5', to: 'd4', brush: 'red' },
                ],
                highlightSquares: [
                  { square: 'd6', brush: 'blue' },
                  { square: 'e5', brush: 'green' },
                ],
                demoMoves: [
                  {
                    uci: 'd5e5',
                    caption:
                      '¡Re5! Única ganadora: sigue vigilando d6 (impidiendo Rd6!) y obliga al rey negro a retirarse.',
                    arrows: [{ from: 'e5', to: 'd6', brush: 'blue' }],
                    highlightSquares: [{ square: 'e5', brush: 'green' }],
                  },
                  {
                    uci: 'c7d8',
                    caption:
                      'Si Rb7 entraría Rd6; el negro intenta mantenerse cerca de la columna d.',
                  },
                  {
                    uci: 'e5f5',
                    caption:
                      '¡Rf5! Empezamos el rodeo imparable por el flanco de rey hacia g6-h7 (o d5 en zugzwang).',
                    highlightSquares: [{ square: 'f5', brush: 'green' }],
                  },
                  {
                    uci: 'd8c8',
                    caption: 'El rey negro no tiene casillas activas para oponerse.',
                  },
                  {
                    uci: 'f5g6',
                    caption:
                      'El rey blanco invade por g6-f7 para capturar e7 y coronar sin resistencia.',
                    arrows: [{ from: 'g6', to: 'f7', brush: 'green' }],
                  },
                ],
              },
              {
                fen: '2k5/2p5/p1P5/P2K4/8/8/8/8 w - - 0 1',
                orientation: 'w',
                headline: 'Cuándo funciona la triangulación (y cuándo no)',
                explanation:
                  'La triangulación funciona cuando el rey atacante dispone de un triángulo de 3 casillas seguras cerca de la zona crítica mientras el rey defensor está restringido a 2 casillas por sus propios peones o por el borde del tablero. Si ambos reyes tienen las mismas casillas libres, el defensor simplemente copia tu triángulo y empata.',
                tip: 'Busca siempre asimetrías: un peón enemigo que estorba a su propio rey o el borde del tablero son la señal perfecta para triangular.',
                arrows: [
                  { from: 'd5', to: 'e6', brush: 'green' },
                  { from: 'e6', to: 'f7', brush: 'yellow' },
                ],
                highlightSquares: [
                  { square: 'c7', brush: 'red' },
                  { square: 'c8', brush: 'yellow' },
                  { square: 'd8', brush: 'yellow' },
                ],
              },
            ],
          },
          {
            id: 'eg-3-5-challenge',
            sectionId: 'eg-sec-5-distant-opposition-triangulation',
            kind: 'challenge',
            title: 'Desafío: Triangulación y oposición maestra',
            subtitle: 'Aplica triangulación, rodeos críticos y oposición a distancia en 2 y 3 jugadas',
            exercises: [
              {
                id: 'eg-3-5-c1',
                fen: '8/8/8/8/3k3p/5p1P/5P2/4K3 b - - 0 1',
                orientation: 'b',
                prompt:
                  'Juegas con Negras y las jugadas directas ...Re4? o ...Rd3? permiten empatar al blanco. ¡Ejecuta la triangulación exacta en 3 jugadas para ganar el peón de f2!',
                steps: [
                  {
                    acceptedUcis: ['d4c3'],
                    opponentReplyUci: 'e1d1',
                    commonMistakes: {
                      d4e4: '¡Tablas! ...Re4 permite Rd2 y el rey blanco te corta el paso para siempre.',
                      d4d3: '...Rd3 directo permite Rd1 y tras ...Rc3 Rc1 las Blancas mantienen el bloqueo.',
                    },
                    praise:
                      '¡Rc3! Inicias el rodeo triangular y quitas al blanco el recurso Rd2.',
                    whyNotHint:
                      'Rodea por c3 en lugar de ir directo a e4 o d3.',
                    hintArrow: { from: 'd4', to: 'c3', brush: 'green' },
                  },
                  {
                    acceptedUcis: ['c3d3'],
                    opponentReplyUci: 'd1e1',
                    commonMistakes: {
                      c3b2: '...Rb2 permite Rd2 y el rey blanco se escapa hacia e3 capturando tu peón de f3.',
                    },
                    praise:
                      '¡Rd3! Ahora sí pisas d3 con el turno cambiado: si Rc1 ganas con ...Re2, así que el blanco cede a e1.',
                    whyNotHint:
                      'Completa el giro entrando en d3 para poner a las Blancas en zugzwang.',
                    hintArrow: { from: 'c3', to: 'd3', brush: 'green' },
                  },
                  {
                    acceptedUcis: ['d3c2'],
                    commonMistakes: {
                      d3e4: '...Re4 devuelve el empate tras Rd2.',
                    },
                    praise:
                      '¡Rc2! Triangulación magistral: tras Rf1 Rd2 Rg1 Re2, f2 cae y coronas.',
                    whyNotHint:
                      'Entra en c2 para empujar al rey blanco hacia f1 y rodear hasta e2.',
                    hintArrow: { from: 'd3', to: 'c2', brush: 'green' },
                  },
                ],
              },
              {
                id: 'eg-3-5-c2',
                fen: '8/3p1k2/3P2p1/4K1Pp/7P/8/8/8 w - - 0 1',
                orientation: 'w',
                prompt:
                  '¡Cuidado con e6! Encuentra la única maniobra de rodeo ganadora en 2 jugadas que evita el contragolpe ...Re6! de las Negras.',
                steps: [
                  {
                    acceptedUcis: ['e5d5'],
                    opponentReplyUci: 'f7e8',
                    commonMistakes: {
                      e5e4: '¡Desastre! Re4 suelta e6 y tras ...Re6! las Negras capturan tu peón de d6 y ganan ellas.',
                      e5d4: '¡Error grave! Rd4 permite ...Re6! atacando d6 y dándote la vuelta a la partida.',
                      e5f4: '¡Error grave! Rf4 suelta e6 y permite ...Re6! con ventaja decisiva negra.',
                    },
                    praise:
                      '¡Rd5! Única jugada ganadora: sigues vigilando e6 mientras expulsas al rey negro.',
                    whyNotHint:
                      'Muévete hacia el flanco de dama sin soltar jamás el control de la casilla e6.',
                    hintArrow: { from: 'e5', to: 'd5', brush: 'green' },
                  },
                  {
                    acceptedUcis: ['d5c5'],
                    commonMistakes: {
                      d5c4: 'Rc4 permite ...Rf7! amenazando de nuevo ...Re6 y pierdes el ritmo de la invasión.',
                      d5e5: 'Re5 solo repite la posición: ¡avanza hacia el flanco de dama para rodear hasta c7!',
                    },
                    praise:
                      '¡Rc5! Ya tienes vía libre para entrar por b6-a7-b7-c7 y ganar el peón de d7.',
                    whyNotHint:
                      'Avanza por la quinta fila hacia el flanco de dama (Rc5) para rodear hasta c7.',
                    hintArrow: { from: 'd5', to: 'c5', brush: 'green' },
                  },
                ],
              },
              {
                id: 'eg-3-5-c3',
                fen: '8/8/2k5/2p5/8/8/8/1K6 w - - 0 1',
                orientation: 'w',
                prompt:
                  'Defensa de precisión con oposición distante: encuentra la única secuencia de 2 jugadas para salvar las tablas contra el peón de c5.',
                steps: [
                  {
                    acceptedUcis: ['b1c2'],
                    opponentReplyUci: 'c6b5',
                    commonMistakes: {
                      b1c1: '¡Paridad errónea! Entre Rc1 y Rc6 hay 4 casillas (número par): tras Rb5 las Negras ganan la oposición y la partida.',
                      b1b2: 'Rb2 abandona la columna c y permite que las Negras tomen la oposición con Rb5-c4.',
                    },
                    praise:
                      '¡Rc2! Oposición distante exacta: 3 casillas entre Rc2 y Rc6 (ambos en casillas oscuras).',
                    whyNotHint:
                      'Entra en la columna c a distancia impar (3 casillas) del rey negro de c6.',
                    hintArrow: { from: 'b1', to: 'c2', brush: 'green' },
                  },
                  {
                    acceptedUcis: ['c2b3'],
                    commonMistakes: {
                      c2c3: 'Rc3 permite Ra4 y el rey negro flanquea hacia a3-b2.',
                    },
                    praise:
                      '¡Rb3! Conviertes la oposición distante en oposición directa y detienes la invasión negra.',
                    whyNotHint:
                      'Copia el paso del rey negro en la columna b (Rb3) para mantener la oposición directa.',
                    hintArrow: { from: 'c2', to: 'b3', brush: 'green' },
                  },
                ],
              },
            ],
          },
        ],
      },

      // ---------------------------------------------------------------------
      // SECCIÓN 6 — Zugzwang, minado y rupturas de peones
      // ---------------------------------------------------------------------
      {
        id: 'eg-sec-6-zugzwang-breakthroughs',
        number: 6,
        chapterNumber: 3,
        title: 'Zugzwang, minado y rupturas de peones',
        summary:
          'Domina el Zugzwang mutuo (Trébuchet), los tiempos de reserva, el minado de cadenas y la ruptura clásica 3 contra 3.',
        lessons: [
          {
            id: 'eg-3-6-theory',
            sectionId: 'eg-sec-6-zugzwang-breakthroughs',
            kind: 'theory',
            title: 'Teoría 1: Trébuchet, tiempos de reserva y ruptura 3 contra 3',
            subtitle: 'Cuando mover es perder y cuando sacrificar peones crea una dama imparable',
            theorySteps: [
              {
                fen: '8/8/8/3pK3/2kP4/8/8/8 b - - 0 1',
                orientation: 'w',
                headline: 'El Zugzwang mutuo perfecto: el «Trébuchet»',
                explanation:
                  'En esta posición simétrica, ambos peones están bloqueados y cada rey protege su propio peón mientras ataca el del rival. ¡Quien tenga que mover PIERDE en el acto! Porque el peón blanco de d4 controla c5, así que el rey negro en c4 no tiene ninguna casilla legal desde donde seguir defendiendo d5.',
                tip: 'El Trébuchet es la posición más pura de Zugzwang mutuo: busca siempre llegar a esta geometría con el turno del oponente.',
                arrows: [
                  { from: 'd4', to: 'c5', brush: 'blue' },
                  { from: 'e5', to: 'd5', brush: 'green' },
                ],
                highlightSquares: [
                  { square: 'c5', brush: 'red' },
                  { square: 'd5', brush: 'yellow' },
                  { square: 'd4', brush: 'yellow' },
                ],
                demoMoves: [
                  {
                    uci: 'c4b4',
                    caption:
                      '¡Zugzwang absoluto! Como d4 impide Rc5, toda jugada legal del rey negro abandona el peón de d5.',
                    highlightSquares: [{ square: 'b4', brush: 'red' }],
                  },
                  {
                    uci: 'e5d5',
                    caption:
                      'Rxd5 captura el peón enemigo conservando el nuestro intacto.',
                    highlightSquares: [{ square: 'd5', brush: 'green' }],
                  },
                  {
                    uci: 'b4b5',
                    caption: 'El rey negro intenta estorbar desde el costado.',
                  },
                  {
                    uci: 'd5e6',
                    caption:
                      'El rey blanco avanza por delante de su peón hacia la sexta fila y corona sin oposición.',
                    arrows: [{ from: 'd4', to: 'd8', brush: 'green' }],
                  },
                ],
              },
              {
                fen: '8/5ppp/8/5PPP/8/k7/8/K7 w - - 0 1',
                orientation: 'w',
                headline: 'La ruptura 3 contra 3: sacrificar dos para coronar uno',
                explanation:
                  'Tres peones en quinta fila frente a tres peones en séptima esconden una combinación mortal cuando los reyes están lejos. Empujas primero el peón CENTRAL (g6!!): capture el rival con el peón que capture, sacrificas el peón del lado CONTRARIO para despejar el corredor de coronación.',
                tip: 'Regla de la ruptura 3 vs. 3: 1) Avanza el peón central, 2) Si toma con h, empuja f; si toma con f, empuja h; 3) El peón restante corre libre.',
                arrows: [{ from: 'g5', to: 'g6', brush: 'green' }],
                highlightSquares: [
                  { square: 'g5', brush: 'green' },
                  { square: 'f5', brush: 'yellow' },
                  { square: 'h5', brush: 'yellow' },
                ],
                demoMoves: [
                  {
                    uci: 'g5g6',
                    caption:
                      '¡g6!! Sacrificio inicial del peón central que desgarra la estructura negra.',
                    highlightSquares: [{ square: 'g6', brush: 'green' }],
                  },
                  {
                    uci: 'h7g6',
                    caption:
                      'Las Negras capturan con el peón h (si tomaran fxg6, jugaríamos h6! en el otro lado).',
                  },
                  {
                    uci: 'f5f6',
                    caption:
                      '¡f6!! Segundo sacrificio en el flanco opuesto para distraer al peón de g7.',
                    arrows: [{ from: 'f6', to: 'g7', brush: 'green' }],
                    highlightSquares: [{ square: 'f6', brush: 'green' }],
                  },
                  {
                    uci: 'g7f6',
                    caption: 'Forzada para impedir fxg7-g8=D.',
                  },
                  {
                    uci: 'h5h6',
                    caption:
                      '¡h6! Ningún peón negro queda delante y el rey de a3 está lejísimos: coronación imparable en h8.',
                    arrows: [{ from: 'h6', to: 'h8', brush: 'green' }],
                    highlightSquares: [{ square: 'h6', brush: 'green' }],
                  },
                ],
              },
              {
                fen: '8/8/8/3pK2p/2kP4/8/7P/8 w - - 0 1',
                orientation: 'w',
                headline: 'Tiempos de reserva: fijar para entregar el Zugzwang',
                explanation:
                  'Aquí tenemos un Trébuchet en el centro... ¡pero nos toca mover a nosotros! Por suerte contamos con un peón en la segunda fila (h2) que puede avanzar 1 o 2 casillas. Si jugamos h3?, el negro responde h4! y nos deja a NOSOTROS en Zugzwang. En cambio, ¡h4!! fija h5 y pasa el Trébuchet mortal a las Negras!',
                tip: 'Un peón en su casilla inicial vale oro en finales de peones: decide cuidadosamente si avanzar 1 o 2 pasos para quedarte con la última jugada útil.',
                arrows: [
                  { from: 'h2', to: 'h4', brush: 'green' },
                  { from: 'h2', to: 'h3', brush: 'red' },
                ],
                highlightSquares: [
                  { square: 'h4', brush: 'green' },
                  { square: 'h5', brush: 'red' },
                ],
                demoMoves: [
                  {
                    uci: 'h2h4',
                    caption:
                      '¡h4!! Bloquea al peón negro de h5 de un golpe: ahora las Negras no tienen jugadas de peón y caen en Trébuchet.',
                    highlightSquares: [{ square: 'h4', brush: 'green' }],
                  },
                  {
                    uci: 'c4b4',
                    caption:
                      'Sin tiempos de reserva, el rey negro debe abandonar el peón de d5.',
                  },
                  {
                    uci: 'e5d5',
                    caption:
                      '¡Rxd5! Ganamos el peón central y la partida gracias al tiempo exacto en h4.',
                    highlightSquares: [{ square: 'd5', brush: 'green' }],
                  },
                ],
              },
            ],
          },
          {
            id: 'eg-3-6-practice',
            sectionId: 'eg-sec-6-zugzwang-breakthroughs',
            kind: 'practice',
            title: 'Práctica 1: Rupturas y Trébuchet',
            subtitle: 'Ejecuta la ruptura 3 contra 3 y usa los tiempos de reserva para ganar en Zugzwang',
            exercises: [
              {
                id: 'eg-3-6-p1',
                fen: '8/ppp5/8/PPP5/8/7k/8/7K w - - 0 1',
                orientation: 'w',
                prompt:
                  'Los reyes están lejos en el otro extremo del tablero. ¡Ejecuta la ruptura clásica 3 contra 3 en el flanco de dama en 3 jugadas!',
                steps: [
                  {
                    acceptedUcis: ['b5b6'],
                    opponentReplyUci: 'a7b6',
                    commonMistakes: {
                      a5a6: 'Avanzar un peón lateral permite bxa6 y bloquea tu ruptura. ¡Empuja siempre primero el peón central!',
                      c5c6: 'Tras bxc6 se frena tu ataque. Empieza siempre por el peón del centro (b6).',
                    },
                    praise: '¡b6!! Sacrificas el peón central para abrir las líneas.',
                    whyNotHint:
                      'Empuja primero el peón del medio (b5 -> b6) para forzar una captura lateral.',
                    hintArrow: { from: 'b5', to: 'b6', brush: 'green' },
                  },
                  {
                    acceptedUcis: ['c5c6'],
                    opponentReplyUci: 'b7c6',
                    commonMistakes: {
                      a5b6: 'Si recapturas axb6, el negro responde cxb6 y frena todos tus peones.',
                    },
                    praise:
                      '¡c6!! Sacrificas el peón del flanco opuesto para limpiar el camino al peón de a5.',
                    whyNotHint:
                      'No recaptures en b6: sacrifica el peón del lado contrario (c6) para despejar la columna a.',
                    hintArrow: { from: 'c5', to: 'c6', brush: 'green' },
                  },
                  {
                    acceptedUcis: ['a5a6'],
                    commonMistakes: {
                      h1g1: 'No muevas el rey: ¡lanza tu peón pasado libre de a5 hacia la coronación!',
                    },
                    praise:
                      '¡a6! Imparable hacia a8: has ejecutado la ruptura 3 contra 3 de libro.',
                    whyNotHint: 'Avanza tu peón libre de la columna a hacia a8.',
                    hintArrow: { from: 'a5', to: 'a6', brush: 'green' },
                  },
                ],
              },
              {
                id: 'eg-3-6-p2',
                fen: '8/8/8/p2pK3/2kP4/8/P7/8 w - - 0 1',
                orientation: 'w',
                prompt:
                  'Hay un Trébuchet en el centro y es tu turno. Usa con precisión tu peón de a2 para dejar al negro en Zugzwang y capturar en d5 (2 jugadas).',
                steps: [
                  {
                    acceptedUcis: ['a2a4'],
                    opponentReplyUci: 'c4b4',
                    commonMistakes: {
                      a2a3: '¡Caíste en la trampa! Si solo juegas a3, el negro responde a4! bloqueando tu peón y devolviéndote el Trébuchet contra ti.',
                      e5d6: 'Mover el rey abandona d4 y tras Rxd4 pierdes la partida.',
                    },
                    praise:
                      '¡a4! Fijas el peón negro de a5 y le pasas el turno en pleno Trébuchet.',
                    whyNotHint:
                      'Bloquea inmediatamente el peón de a5 con el paso doble (a4) para que el negro no tenga jugadas de peón.',
                    hintArrow: { from: 'a2', to: 'a4', brush: 'green' },
                  },
                  {
                    acceptedUcis: ['e5d5'],
                    commonMistakes: {
                      e5f4: 'No hace falta retroceder: ¡el peón negro de d5 ha quedado indefenso!',
                    },
                    praise:
                      '¡Rxd5! Capturas el peón decisivo y tu propio peón de d4 ganará la partida.',
                    whyNotHint: 'Captura el peón indefenso de d5 con tu rey.',
                    hintArrow: { from: 'e5', to: 'd5', brush: 'green' },
                  },
                ],
              },
              {
                id: 'eg-3-6-p3',
                fen: '8/8/5k2/1p6/p1p5/P1P3K1/6P1/8 b - - 0 1',
                orientation: 'b',
                prompt:
                  'Juegas con Negras: tus tres peones del flanco de dama enfrentan a dos bloqueadores blancos (a3 y c3). ¡Ejecuta el minado ganador en 2 jugadas!',
                steps: [
                  {
                    acceptedUcis: ['b5b4'],
                    opponentReplyUci: 'c3b4',
                    commonMistakes: {
                      f6e5: 'Si mueves el rey sin romper ahora, el rey blanco corre a f3-e3-d2 y entra en el cuadrado de tus peones.',
                      f6f5: 'Desperdicias la ruptura inmediata ...b4!! antes de que el rey blanco pueda acercarse.',
                    },
                    praise:
                      '¡b4!! Minado táctico: da igual con qué peón capture el blanco, el peón contrario queda libre.',
                    whyNotHint:
                      'Sacrifica el peón central de la estructura (b5 -> b4) para romper el bloqueo de a3 y c3.',
                    hintArrow: { from: 'b5', to: 'b4', brush: 'green' },
                  },
                  {
                    acceptedUcis: ['c4c3'],
                    commonMistakes: {
                      f6e5: '¡No pierdas tiempo moviendo el rey! Tu peón libre de c4 corona imparable antes de que el rey blanco llegue.',
                      f6g5: 'Mover el rey desperdicia el tiempo ganador: ¡empuja ...c3 de inmediato!',
                    },
                    praise:
                      '¡c3! El rey blanco de g3 queda completamente fuera del cuadrado c3-e3-e1-c1: coronación limpia en c1.',
                    whyNotHint:
                      'Empuja el peón de la columna c, cuyo bloqueador acaba de desviarse a b4.',
                    hintArrow: { from: 'c4', to: 'c3', brush: 'green' },
                  },
                ],
              },
            ],
          },
          {
            id: 'eg-3-6-theory-2',
            sectionId: 'eg-sec-6-zugzwang-breakthroughs',
            kind: 'theory',
            title: 'Teoría 2: Minado de cadenas y cálculo maestro de peones',
            subtitle: 'Sacrifica un peón para romper bloqueos y domina el checklist del final de peones',
            theorySteps: [
              {
                fen: '8/5pk1/p1p5/P1P5/1P6/5K2/8/8 w - - 0 1',
                orientation: 'w',
                headline: 'El minado (undermining): destruir el bloqueo con un sacrificio',
                explanation:
                  'A menudo una cadena de peones parece completamente bloqueada y sin futuro. El «minado» consiste en sacrificar un peón (b5!!) para obligar al peón bloqueador enemigo a cambiar de columna, liberando al instante un peón pasado imparable lejos del rey contrario.',
                tip: 'Siempre que tengas 3 peones contra 2 peones bloqueadores en un flanco alejado de los reyes, busca el sacrificio central de minado.',
                arrows: [
                  { from: 'b4', to: 'b5', brush: 'green' },
                  { from: 'a5', to: 'a8', brush: 'yellow' },
                  { from: 'c5', to: 'c8', brush: 'yellow' },
                ],
                highlightSquares: [
                  { square: 'b5', brush: 'green' },
                  { square: 'a6', brush: 'red' },
                  { square: 'c6', brush: 'red' },
                ],
                demoMoves: [
                  {
                    uci: 'b4b5',
                    caption:
                      '¡b5!! Ataca a la vez los dos bloqueadores a6 y c6: si axb5 avanza a6; si cxb5 avanza c6.',
                    highlightSquares: [{ square: 'b5', brush: 'green' }],
                  },
                  {
                    uci: 'c6b5',
                    caption: 'Las Negras capturan con el peón de c6 intentando frenar b5.',
                  },
                  {
                    uci: 'c5c6',
                    caption:
                      '¡c6! El corredor de la columna c se abre de golpe y el rey de g7 queda fuera del cuadrado.',
                    arrows: [{ from: 'c6', to: 'c8', brush: 'green' }],
                    highlightSquares: [{ square: 'c6', brush: 'green' }],
                  },
                ],
              },
              {
                fen: '8/p7/1k3p1p/5P1P/6P1/2K5/8/8 w - - 0 1',
                orientation: 'w',
                headline: 'Minado en el flanco de rey con material igualado',
                explanation:
                  'Incluso con el mismo número total de peones (3 contra 3), una mayoría localizada en el flanco alejado del rey enemigo (f5-g4-h5 frente a f6-h6) decide la partida mediante el mismo golpe de minado (g5!!). No importa qué peón capture el rival: uno de los laterales corona en 3 jugadas.',
                tip: 'Una mayoría de peones lejos del rey contrario equivale a un arma táctica: calcula el minado antes de mover el rey.',
                arrows: [{ from: 'g4', to: 'g5', brush: 'green' }],
                highlightSquares: [
                  { square: 'g5', brush: 'green' },
                  { square: 'b6', brush: 'red' },
                ],
                demoMoves: [
                  {
                    uci: 'g4g5',
                    caption:
                      '¡g5!! Golpe de minado en el flanco de rey mientras el rey negro está atrapado en b6.',
                    highlightSquares: [{ square: 'g5', brush: 'green' }],
                  },
                  {
                    uci: 'h6g5',
                    caption: 'Si el negro toma hxg5, despeja la columna h para nuestro peón h5.',
                  },
                  {
                    uci: 'h5h6',
                    caption:
                      '¡h6! Coronación imparable en h8 antes de que el rey negro cruce el tablero.',
                    arrows: [{ from: 'h6', to: 'h8', brush: 'green' }],
                    highlightSquares: [{ square: 'h6', brush: 'green' }],
                  },
                ],
              },
              {
                fen: '8/5pp1/4k3/3p4/3P4/4K3/5PP1/8 w - - 0 1',
                orientation: 'w',
                headline: 'Checklist antes de simplificar a un final de peones',
                explanation:
                  'Los finales de peones son los más concretos y despiadados del ajedrez: un solo tiempo separa la victoria de la derrota. Antes de cambiar la última pieza para entrar en un final de reyes y peones, revisa 4 preguntas: 1) ¿Entro en el cuadrado?, 2) ¿Quién toma la oposición o las casillas clave?, 3) ¿Hay alguna ruptura o minado táctico?, 4) ¿Quién conserva tiempos de reserva para el Zugzwang?',
                tip: 'Nunca cambies la última pieza «a ojo» para entrar en un final de peones: calcula primero el cuadrado, la oposición y los tiempos de reserva.',
                arrows: [
                  { from: 'e3', to: 'f4', brush: 'green' },
                  { from: 'e6', to: 'd6', brush: 'yellow' },
                ],
                highlightSquares: [
                  { square: 'e3', brush: 'blue' },
                  { square: 'e6', brush: 'blue' },
                ],
              },
            ],
          },
          {
            id: 'eg-3-6-challenge',
            sectionId: 'eg-sec-6-zugzwang-breakthroughs',
            kind: 'challenge',
            title: 'Desafío: Rupturas, minado y Zugzwang letal',
            subtitle: 'Combina sacrificios de ruptura y tiempos de reserva con precisión exacta',
            exercises: [
              {
                id: 'eg-3-6-c1',
                fen: '8/p7/k3p1p1/4P1P1/5P2/2K5/8/8 w - - 0 1',
                orientation: 'w',
                prompt:
                  'Material igualado (3 contra 3), pero el rey negro está lejos en a6. ¡Ejecuta el minado ganador en las columnas e-f-g en 2 jugadas!',
                steps: [
                  {
                    acceptedUcis: ['f4f5'],
                    opponentReplyUci: 'g6f5',
                    commonMistakes: {
                      c3d4: 'Mover el rey permite ...Rb5 y pierdes el momento exacto del minado en el otro flanco.',
                      c3c4: 'Rc4 desperdicia la ruptura inmediata f5!! mientras el rey negro sigue atrapado en a6.',
                    },
                    praise:
                      '¡f5!! Minado brillante: atacas e6 y g6 a la vez para abrir un corredor imparable.',
                    whyNotHint:
                      'Sacrifica tu peón central de la mayoría (f4 -> f5) para desviar a uno de los bloqueadores negros.',
                    hintArrow: { from: 'f4', to: 'f5', brush: 'green' },
                  },
                  {
                    acceptedUcis: ['g5g6'],
                    commonMistakes: {
                      c3d4: '¡No pierdas tiempo con el rey! Lanza tu peón libre de g5 antes de que el rey negro regrese.',
                      c3b4: 'Mover el rey regala el tiempo decisivo: ¡empuja g6 hacia la coronación!',
                    },
                    praise:
                      '¡g6! El rey negro de a6 está completamente fuera del cuadrado g6-e6-e8-g8: coronación garantizada.',
                    whyNotHint:
                      'Empuja el peón de g5 ahora que el bloqueador de g6 se desvió a f5.',
                    hintArrow: { from: 'g5', to: 'g6', brush: 'green' },
                  },
                ],
              },
              {
                id: 'eg-3-6-c2',
                fen: '8/8/8/p2pK3/2kP4/P7/8/8 b - - 0 1',
                orientation: 'b',
                prompt:
                  'Ahora juegas con Negras en el Trébuchet. ¡Aprovecha tu tiempo de reserva en a5 para pasar el Zugzwang a las Blancas y ganar d4 (2 jugadas)!',
                steps: [
                  {
                    acceptedUcis: ['a5a4'],
                    opponentReplyUci: 'e5f5',
                    commonMistakes: {
                      c4b3: 'Mover el rey ahora abandona d5 y tras Rxd5 pierdes de inmediato.',
                      c4d3: 'Rd3 deja caer tu peón de d5 ante Rxd5.',
                    },
                    praise:
                      '¡a4!! Fijas el peón blanco de a3 y dejas al rey blanco en Trébuchet absoluto.',
                    whyNotHint:
                      'Usa tu único tiempo de reserva de peón (a5 -> a4) para pasar el turno a las Blancas.',
                    hintArrow: { from: 'a5', to: 'a4', brush: 'green' },
                  },
                  {
                    acceptedUcis: ['c4d4'],
                    commonMistakes: {
                      c4b3: 'No abandones d5 ni dejes escapar d4: ¡captura el peón blanco central de inmediato!',
                    },
                    praise:
                      '¡Rxd4! Has invertido por completo el Trébuchet y ahora tu peón pasado de d5 gana la partida.',
                    whyNotHint: 'Captura el peón indefenso de d4 con tu rey.',
                    hintArrow: { from: 'c4', to: 'd4', brush: 'green' },
                  },
                ],
              },
              {
                id: 'eg-3-6-c3',
                fen: 'k7/8/K7/8/5ppp/8/5PPP/8 b - - 0 1',
                orientation: 'b',
                prompt:
                  'Ruptura 3 contra 3 con Negras: las Blancas responderán capturando con el peón h (hxg3). Encuentra la continuación exacta en 3 jugadas.',
                steps: [
                  {
                    acceptedUcis: ['g4g3'],
                    opponentReplyUci: 'h2g3',
                    commonMistakes: {
                      f4f3: 'Avanzar ...f3 primero permite g3! y toda tu estructura queda bloqueada.',
                      h4h3: 'Avanzar ...h3 primero permite g3! y bloqueas tu propia ruptura.',
                    },
                    praise: '¡g3!! Rompes por el centro y obligas al blanco a capturar.',
                    whyNotHint: 'Empuja el peón central g4 -> g3.',
                    hintArrow: { from: 'g4', to: 'g3', brush: 'green' },
                  },
                  {
                    acceptedUcis: ['f4f3'],
                    opponentReplyUci: 'g2f3',
                    commonMistakes: {
                      h4g3: 'Si recapturas ...hxg3, el blanco responde fxg3 y bloquea el flanco de rey.',
                      f4g3: 'Si recapturas ...fxg3, el blanco responde fxg3 y frena tu ruptura.',
                    },
                    praise:
                      '¡f3!! Como el blanco tomó con h, sacrificas el peón del lado opuesto (f) para abrir la columna h.',
                    whyNotHint:
                      'Sacrifica el peón del lado contrario al que capturó el blanco (f4 -> f3).',
                    hintArrow: { from: 'f4', to: 'f3', brush: 'green' },
                  },
                  {
                    acceptedUcis: ['h4h3'],
                    commonMistakes: {
                      a8b8: '¡No pierdas un tiempo con el rey! Lanza tu peón libre de h4 hacia la primera fila.',
                    },
                    praise:
                      '¡h3! Imparable hacia h1=D: dominas la ruptura 3 contra 3 también desde el bando negro.',
                    whyNotHint: 'Avanza el peón libre de h4 hacia la coronación.',
                    hintArrow: { from: 'h4', to: 'h3', brush: 'green' },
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
  // CAPÍTULO 4 — FINALES DE TORRES (LOS MÁS FRECUENTES)
  // =========================================================================
  {
    number: 4,
    title: 'Finales de Torres (Los más frecuentes)',
    levelLabel: 'Intermedio',
    accentColor: '#7C3AED',
    bannerGradient: 'from-[#6D28D9] to-[#8B5CF6]',
    sections: [
      // ---------------------------------------------------------------------
      // SECCIÓN 7 — Regla de Tarrasch, rey cortado y séptima fila
      // ---------------------------------------------------------------------
      {
        id: 'eg-sec-7-tarrasch-cutoff-7th',
        number: 7,
        chapterNumber: 4,
        title: 'Regla de Tarrasch, rey cortado y séptima fila',
        summary:
          'Aplica las leyes estratégicas que deciden el 80% de los finales de torres: torre detrás del peón pasado, actividad y corte del rey.',
        lessons: [
          {
            id: 'eg-4-7-theory',
            sectionId: 'eg-sec-7-tarrasch-cutoff-7th',
            kind: 'theory',
            title: 'Teoría 1: La Regla de Tarrasch y la torre activa',
            subtitle: 'Coloca tu torre detrás de los peones pasados y jamás juegues pasivo',
            theorySteps: [
              {
                fen: '1R6/8/2k5/8/8/p7/6K1/r7 w - - 0 1',
                orientation: 'w',
                headline: 'Regla de Tarrasch: la torre SIEMPRE detrás del peón pasado',
                explanation:
                  'Siegbert Tarrasch formuló la ley más famosa de los finales de torres: «Las torres pertenecen detrás de los peones pasados, tanto los propios como los del rival». Cuando colocas tu torre detrás del peón pasado enemigo (Ta8!), tu movilidad CRECE a medida que el peón avanza, mientras la torre rival delante (Ta1) queda paralizada.',
                tip: 'Torre detrás del peón = movilidad creciente. Torre delante del peón = torre esclava y paralizada.',
                arrows: [
                  { from: 'b8', to: 'a8', brush: 'green' },
                  { from: 'a8', to: 'a3', brush: 'blue' },
                ],
                highlightSquares: [
                  { square: 'a8', brush: 'green' },
                  { square: 'a1', brush: 'red' },
                ],
                demoMoves: [
                  {
                    uci: 'b8a8',
                    caption:
                      '¡Ta8! Colocamos la torre justo DETRÁS del peón pasado negro de a3.',
                    arrows: [{ from: 'a8', to: 'a3', brush: 'green' }],
                    highlightSquares: [{ square: 'a8', brush: 'green' }],
                  },
                  {
                    uci: 'c6b7',
                    caption: 'El rey negro intenta molestar a nuestra torre.',
                  },
                  {
                    uci: 'a8a4',
                    caption:
                      'Ta4 se aparta del rey pero permanece detrás del peón con gran alcance.',
                    highlightSquares: [{ square: 'a4', brush: 'green' }],
                  },
                  {
                    uci: 'a3a2',
                    caption:
                      'El peón negro avanza a a2... ¡pero encierra a su propia torre en a1! Si Ta1 se mueve, Txa2 captura el peón.',
                    highlightSquares: [{ square: 'a1', brush: 'red' }],
                  },
                  {
                    uci: 'g2f3',
                    caption:
                      'Con el negro atado en la columna a, nuestro rey se activa tranquilamente hacia el centro y asegura las tablas.',
                    highlightSquares: [{ square: 'f3', brush: 'green' }],
                  },
                ],
              },
              {
                fen: 'r7/5pk1/1p4p1/8/8/6P1/P4PKP/3R4 w - - 0 1',
                orientation: 'w',
                headline: 'Actividad por encima del material: invade la séptima fila',
                explanation:
                  'En los finales de torres, una torre pasiva defendiendo un peón débil suele perder aunque conserve el material. Si las Negras amenazan tu peón de a2, NO te encierres con Td2: ¡contraataca invadiendo la séptima fila con Td7! Atacas f7 y, si el negro toma a2, tu torre activa recupera material en b6.',
                tip: 'Mandamiento de finales de torres: prefiere siempre entregar un peón pasivo a cambio de una torre ultra-activa en la séptima fila.',
                arrows: [
                  { from: 'd1', to: 'd7', brush: 'green' },
                  { from: 'd1', to: 'd2', brush: 'red' },
                ],
                highlightSquares: [
                  { square: 'd7', brush: 'green' },
                  { square: 'f7', brush: 'yellow' },
                ],
                demoMoves: [
                  {
                    uci: 'd1d7',
                    caption:
                      '¡Td7! En lugar de la pasiva Td2, invadimos la séptima fila atacando f7.',
                    arrows: [{ from: 'd7', to: 'f7', brush: 'green' }],
                    highlightSquares: [{ square: 'd7', brush: 'green' }],
                  },
                  {
                    uci: 'a8a2',
                    caption:
                      'Las Negras capturan a2, pero su torre se queda alejada del flanco de rey.',
                  },
                  {
                    uci: 'd7b7',
                    caption:
                      '¡Tb7! Contraatacamos inmediatamente b6 conservando nuestra torre dueña absoluta de la séptima fila.',
                    arrows: [{ from: 'b7', to: 'b6', brush: 'green' }],
                    highlightSquares: [{ square: 'b7', brush: 'green' }],
                  },
                ],
              },
              {
                fen: '8/6k1/8/3P4/3K4/8/r7/2R5 w - - 0 1',
                orientation: 'w',
                headline: 'Cortar al rey enemigo por una columna (corte vertical)',
                explanation:
                  'Antes de empujar tu peón pasado, mira dónde está el rey enemigo. Aquí el rey negro en g7 intenta correr hacia la columna d para frenar nuestro peón. ¡Con Tf1! levantamos un muro en la columna f cortando al rey rival a DOS columnas de distancia del peón: victoria técnica asegurada.',
                tip: 'Un corte vertical que separa al rey enemigo al menos 2 columnas de tu peón pasado suele decidir el final sin necesidad de calcular más.',
                arrows: [
                  { from: 'c1', to: 'f1', brush: 'green' },
                  { from: 'f1', to: 'f8', brush: 'blue' },
                ],
                highlightSquares: [
                  { square: 'f1', brush: 'green' },
                  { square: 'g7', brush: 'red' },
                ],
                demoMoves: [
                  {
                    uci: 'c1f1',
                    caption:
                      '¡Tf1! Corte vertical magistral: el rey negro queda encerrado en el flanco de rey a 2 columnas del peón d5.',
                    arrows: [{ from: 'f1', to: 'f8', brush: 'blue' }],
                    highlightSquares: [{ square: 'f1', brush: 'green' }],
                  },
                  {
                    uci: 'a2a4',
                    caption: 'La torre negra intenta molestarnos dando un jaque lateral.',
                  },
                  {
                    uci: 'd4e5',
                    caption:
                      'Nuestro rey avanza tranquilamente para escoltar el peón mientras el rey negro mira desde lejos.',
                    highlightSquares: [{ square: 'e5', brush: 'green' }],
                  },
                  {
                    uci: 'g7g6',
                    caption: 'El rey negro no puede cruzar la barrera de la columna f.',
                  },
                  {
                    uci: 'd5d6',
                    caption:
                      '¡d6! El peón marcha hacia la séptima fila rumbo a la posición ganadora de Lucena.',
                    arrows: [{ from: 'd6', to: 'd8', brush: 'green' }],
                  },
                ],
              },
            ],
          },
          {
            id: 'eg-4-7-practice',
            sectionId: 'eg-sec-7-tarrasch-cutoff-7th',
            kind: 'practice',
            title: 'Práctica 1: Tarrasch, actividad y corte',
            subtitle: 'Coloca tu torre detrás del peón, corta al rey rival y busca la séptima fila',
            exercises: [
              {
                id: 'eg-4-7-p1',
                fen: '2R5/8/3k4/8/8/1p6/6K1/1r6 w - - 0 1',
                orientation: 'w',
                prompt:
                  'Las Negras amenazan avanzar su peón pasado de b3. ¡Aplica la Regla de Tarrasch y mantén tu torre activa detrás del peón en 2 jugadas!',
                steps: [
                  {
                    acceptedUcis: ['c8b8'],
                    opponentReplyUci: 'd6c7',
                    commonMistakes: {
                      c8c1: 'Tc1 deja caer tu torre tras Txc1 o te condena a defender pasivamente por delante del peón.',
                      g2f3: 'Sin poner tu torre detrás del peón de b3, las Negras juegan Tb2+ y b2 coronando fácil.',
                    },
                    praise:
                      '¡Tb8! Aplicaste la Regla de Tarrasch: tu torre ataca b3 desde atrás y paraliza a la torre negra de b1.',
                    whyNotHint:
                      'Coloca tu torre en la columna b detrás del peón pasado negro (Tb8).',
                    hintArrow: { from: 'c8', to: 'b8', brush: 'green' },
                  },
                  {
                    acceptedUcis: ['b8b4', 'b8b5'],
                    commonMistakes: {
                      b8a8: 'No abandones la columna b: mantente detrás del peón de b3 para impedir su avance.',
                    },
                    praise:
                      '¡Perfecto! Esquivas al rey negro sin abandonar jamás la columna b detrás del peón.',
                    whyNotHint:
                      'Retira tu torre por la misma columna b (b4 o b5) fuera del alcance del rey negro.',
                    hintArrow: { from: 'b8', to: 'b4', brush: 'green' },
                  },
                ],
              },
              {
                id: 'eg-4-7-p2',
                fen: '1r6/R7/8/2k5/2p5/8/5K2/8 b - - 0 1',
                orientation: 'b',
                prompt:
                  'El rey blanco en f2 quiere cruzar hacia la columna c para frenar tu peón de c4. ¡Corta al rey enemigo a dos columnas de distancia y avanza tu rey (2 jugadas)!',
                steps: [
                  {
                    acceptedUcis: ['b8e8'],
                    opponentReplyUci: 'a7a5',
                    commonMistakes: {
                      c4c3: 'Empujar ...c3 antes de cortar al rey permite Re3-d3 y las Blancas frenan tu peón por delante.',
                      b8d8: '...Td8 solo corta a una columna de distancia; ¡corta en la columna e (Te8!) para dejar al rey blanco a dos columnas y dar espacio a tu rey en d4!',
                      b8b2: '...Tb2+ permite Re3 y el rey blanco cruza hacia el centro a detener tu peón.',
                    },
                    praise:
                      '¡Te8! Corte vertical perfecto: el rey blanco queda aislado en el flanco de rey a dos columnas de tu peón.',
                    whyNotHint:
                      'Lleva tu torre a la columna e (Te8) para cortar al rey blanco a dos columnas del peón c4.',
                    hintArrow: { from: 'b8', to: 'e8', brush: 'green' },
                  },
                  {
                    acceptedUcis: ['c5d4', 'c5b4'],
                    commonMistakes: {
                      c5c6: 'Retroceder hacia la sexta fila cede terreno innecesariamente: avanza tu rey hacia la cuarta fila.',
                      c5d6: 'Retirar el rey a d6 abandona la presión sobre c3; ¡avanza hacia la cuarta fila!',
                    },
                    praise:
                      '¡Avance perfecto! Tu rey desciende a la cuarta fila escoltando el peón c4 mientras el rey blanco sigue cortado.',
                    whyNotHint:
                      'Baja tu rey a la cuarta fila (Rd4 o Rb4) para apoyar el avance ...c4-c3.',
                    hintArrow: { from: 'c5', to: 'd4', brush: 'green' },
                  },
                ],
              },
              {
                id: 'eg-4-7-p3',
                fen: 'r7/5pk1/1p4p1/8/8/6P1/P4PKP/2R5 w - - 0 1',
                orientation: 'w',
                prompt:
                  'Las Negras atacan tu peón de a2. En lugar de quedar pasivo, invade la séptima fila y contraataca en 2 jugadas.',
                steps: [
                  {
                    acceptedUcis: ['c1c7'],
                    opponentReplyUci: 'a8a2',
                    commonMistakes: {
                      c1c2: 'Tc2 defiende a2 de forma totalmente pasiva y entrega la iniciativa a las Negras.',
                      a2a4: 'a4 regala el peón directamente tras Txa4 sin obtener actividad.',
                    },
                    praise:
                      '¡Tc7! Prefieres la actividad en séptima fila atacando f7 antes que una defensa pasiva.',
                    whyNotHint:
                      'Activa tu torre en la séptima fila (Tc7) para presionar f7 y preparar el contraataque.',
                    hintArrow: { from: 'c1', to: 'c7', brush: 'green' },
                  },
                  {
                    acceptedUcis: ['c7b7'],
                    commonMistakes: {
                      c7c6: 'Tb7 ataca b6 directamente desde la séptima fila sin perder el dominio de la fila 7.',
                    },
                    praise:
                      '¡Tb7! Recuperas el peón en b6 manteniendo una torre dominante en la séptima fila.',
                    whyNotHint:
                      'Desplázate por la séptima fila hasta b7 para atacar el peón negro indefenso de b6.',
                    hintArrow: { from: 'c7', to: 'b7', brush: 'green' },
                  },
                ],
              },
            ],
          },
          {
            id: 'eg-4-7-theory-2',
            sectionId: 'eg-sec-7-tarrasch-cutoff-7th',
            kind: 'theory',
            title: 'Teoría 2: Séptima fila, corte horizontal y golpes tácticos',
            subtitle: 'Encierra al rey en la última fila y aprovecha la clavada en octava',
            theorySteps: [
              {
                fen: '4k3/7R/8/4P3/8/4K3/8/r7 w - - 0 1',
                orientation: 'w',
                headline: 'El corte horizontal: rey enemigo preso en la octava fila',
                explanation:
                  'Además del corte vertical por una columna, existe el «corte horizontal» con la torre en la séptima fila (Th7). El rey negro queda prisionero en la octava fila sin poder bajar a bloquear tu peón, mientras tu rey sube tranquilamente hasta f6 para rematar.',
                tip: 'Una torre en séptima que encierra al rey enemigo en la octava fila convierte a tu propio rey en una pieza de ataque imparable.',
                arrows: [
                  { from: 'h7', to: 'a7', brush: 'blue' },
                  { from: 'e3', to: 'f6', brush: 'green' },
                ],
                highlightSquares: [
                  { square: 'h7', brush: 'green' },
                  { square: 'e8', brush: 'red' },
                ],
                demoMoves: [
                  {
                    uci: 'e3f4',
                    caption:
                      'Con Th7 cortando la séptima fila, nuestro rey comienza la marcha triunfal hacia arriba.',
                    highlightSquares: [{ square: 'f4', brush: 'green' }],
                  },
                  {
                    uci: 'a1f1',
                    caption: 'La torre negra intenta frenarnos con jaques frontales.',
                  },
                  {
                    uci: 'f4g5',
                    caption: 'Seguimos subiendo en zigzag sin miedo a los jaques.',
                  },
                  {
                    uci: 'f1g1',
                    caption: 'Segundo jaque negro intentando ganar tiempo.',
                  },
                  {
                    uci: 'g5f6',
                    caption:
                      '¡Rf6! El rey entra en la sexta fila amenazando mate en h8 y la coronación del peón e.',
                    arrows: [{ from: 'h7', to: 'h8', brush: 'green' }],
                    highlightSquares: [{ square: 'f6', brush: 'green' }],
                  },
                ],
              },
              {
                fen: '4r1k1/4P3/5K2/8/8/8/8/3R4 w - - 0 1',
                orientation: 'w',
                headline: 'Táctica de torres: la clavada mortal en la octava fila',
                explanation:
                  'Los finales de torres están llenos de recursos tácticos alrededor de la casilla de coronación. Aquí la torre negra de e8 frena el peón de e7... pero está alineada con su rey en g8. ¡Td8! la clava de forma definitiva y gana la partida al instante.',
                tip: 'Cuando el rey rival y su torre bloqueadora compartan la octava fila, busca siempre una clavada o un jaque de desviación.',
                arrows: [{ from: 'd1', to: 'd8', brush: 'green' }],
                highlightSquares: [
                  { square: 'e8', brush: 'red' },
                  { square: 'g8', brush: 'red' },
                ],
                demoMoves: [
                  {
                    uci: 'd1d8',
                    caption:
                      '¡Td8! Clava la torre negra contra su rey: si Txd8, exd8=D+ corona con jaque.',
                    arrows: [{ from: 'd8', to: 'g8', brush: 'green' }],
                    highlightSquares: [{ square: 'd8', brush: 'green' }],
                  },
                  {
                    uci: 'g8h7',
                    caption: 'El rey negro intenta desclavarse, pero ya es tarde.',
                  },
                  {
                    uci: 'd8e8',
                    caption:
                      '¡Txe8! Ganamos la torre limpia y coronamos en la siguiente jugada.',
                    highlightSquares: [{ square: 'e8', brush: 'green' }],
                  },
                ],
              },
              {
                fen: '6k1/8/8/3P4/3K4/8/r7/4R3 w - - 0 1',
                orientation: 'w',
                headline: 'La regla de las 1 vs. 2 columnas de corte',
                explanation:
                  '¿Cuántas columnas hace falta cortar al rey enemigo? Si el rey rival está cortado a 2 o más columnas de tu peón (aquí en g8 frente al peón de d5, con la torre en e1 cortando e y f), ganas casi siempre con facilidad. Si solo está cortado 1 columna y el peón aún está en 4.ª fila, el defensor suele tener recursos tácticos.',
                tip: 'Al elegir dónde cortar al rey rival, déjalo siempre lo más lejos posible de tu peón pasado.',
                arrows: [{ from: 'e1', to: 'e8', brush: 'blue' }],
                highlightSquares: [
                  { square: 'e8', brush: 'blue' },
                  { square: 'f8', brush: 'blue' },
                  { square: 'g8', brush: 'red' },
                ],
              },
            ],
          },
          {
            id: 'eg-4-7-challenge',
            sectionId: 'eg-sec-7-tarrasch-cutoff-7th',
            kind: 'challenge',
            title: 'Desafío: Maestría táctica y posicional con torres',
            subtitle: 'Ejecuta clavadas en octava, cortes verticales y contraataques activos',
            exercises: [
              {
                id: 'eg-4-7-c1',
                fen: '1k1r4/3P4/2K5/8/8/8/8/4R3 w - - 0 1',
                orientation: 'w',
                prompt:
                  'La torre negra bloquea tu peón en d8, pero comparte la octava fila con su rey en b8. ¡Remata tácticamente en 2 jugadas!',
                steps: [
                  {
                    acceptedUcis: ['e1e8'],
                    opponentReplyUci: 'b8a7',
                    commonMistakes: {
                      e1b1: 'Tb1+ deja escapar al rey negro a a7 y pierdes la clavada ganadora sobre Td8.',
                      c6d6: 'Rd6 permite Rb7 y el negro escapa de la clavada.',
                    },
                    praise:
                      '¡Te8! Clavas la torre negra contra su propio rey: si Txe8, dxe8=D+ gana de inmediato.',
                    whyNotHint:
                      'Baja tu torre a la octava fila (Te8) para clavar a Td8 contra el rey de b8.',
                    hintArrow: { from: 'e1', to: 'e8', brush: 'green' },
                  },
                  {
                    acceptedUcis: ['e8d8'],
                    commonMistakes: {
                      c6c7: 'No hace falta complicar: ¡la torre negra de d8 está completamente gratis!',
                    },
                    praise:
                      '¡Txd8! Ganas una torre limpia y tu peón de d7 corona sin obstáculos.',
                    whyNotHint: 'Captura la torre negra clavada en d8.',
                    hintArrow: { from: 'e8', to: 'd8', brush: 'green' },
                  },
                ],
              },
              {
                id: 'eg-4-7-c2',
                fen: '8/1k6/8/4P3/4K3/8/7r/5R2 w - - 0 1',
                orientation: 'w',
                prompt:
                  'El rey negro de b7 intenta regresar hacia la columna e. ¡Corta al rey a dos columnas de distancia y avanza tu rey en 2 jugadas!',
                steps: [
                  {
                    acceptedUcis: ['f1c1'],
                    opponentReplyUci: 'h2h4',
                    commonMistakes: {
                      e5e6: 'Empujar e6 antes de cortar al rey permite Rc6-d6 y las Negras detienen el peón.',
                      f1f7: 'Tf7+ deja que el rey negro cruce hacia c6-d6 delante de tu peón.',
                    },
                    praise:
                      '¡Tc1! Corte vertical magistral: el rey negro queda separado por dos columnas (c y d) del peón e5.',
                    whyNotHint:
                      'Coloca tu torre en la columna c (Tc1) para encerrar al rey negro en las columnas a y b.',
                    hintArrow: { from: 'f1', to: 'c1', brush: 'green' },
                  },
                  {
                    acceptedUcis: ['e4d5', 'e4f5'],
                    commonMistakes: {
                      e4e3: 'Retroceder hacia la tercera fila cede espacio innecesariamente: avanza hacia quinta fila.',
                    },
                    praise:
                      '¡Excelente! Tu rey avanza a la quinta fila escoltando el peón hacia la victoria.',
                    whyNotHint:
                      'Escapa del jaque avanzando tu rey a la quinta fila (Rd5 o Rf5).',
                    hintArrow: { from: 'e4', to: 'd5', brush: 'green' },
                  },
                ],
              },
              {
                id: 'eg-4-7-c3',
                fen: '3r4/p4pkp/6p1/8/8/1P4P1/5PKP/R7 b - - 0 1',
                orientation: 'b',
                prompt:
                  'Las Blancas atacan tu peón de a7. ¡No juegues pasivo! Contraataca en la segunda fila enemiga y recupera material con máxima actividad (2 jugadas).',
                steps: [
                  {
                    acceptedUcis: ['d8d2'],
                    opponentReplyUci: 'a1a7',
                    commonMistakes: {
                      d8a8: 'Ta8 condena tu torre a la pasividad absoluta: en finales de torres, la actividad vale más que un peón.',
                      d8d7: 'Td7 deja tu torre atada defendiendo pasivamente a7. ¡Invade la segunda fila!',
                    },
                    praise:
                      '¡Td2! Entregas a7 a cambio de una torre monstruosa en la segunda fila atacando f2.',
                    whyNotHint:
                      'Invade la segunda fila blanca con tu torre (Td2) en lugar de defender a7 pasivamente.',
                    hintArrow: { from: 'd8', to: 'd2', brush: 'green' },
                  },
                  {
                    acceptedUcis: ['d2b2'],
                    commonMistakes: {
                      d2d3: 'Mantente en la segunda fila: Tb2 ataca b3 directamente mientras sigues presionando f2.',
                    },
                    praise:
                      '¡Tb2! Recuperas el peón en b3 manteniendo la torre hiperactiva en la segunda fila.',
                    whyNotHint:
                      'Desliza tu torre por la segunda fila hasta b2 para atacar el peón blanco de b3.',
                    hintArrow: { from: 'd2', to: 'b2', brush: 'green' },
                  },
                ],
              },
            ],
          },
        ],
      },

      // ---------------------------------------------------------------------
      // SECCIÓN 8 — Posición de Lucena (el puente) y Defensa Philidor
      // ---------------------------------------------------------------------
      {
        id: 'eg-sec-8-lucena-philidor',
        number: 8,
        chapterNumber: 4,
        title: 'Posición de Lucena (el puente) y Defensa Philidor',
        summary:
          'Los dos pilares obligatorios de todo jugador de torneo: cómo ganar con el Puente de Lucena y cómo empatar siempre con Philidor.',
        lessons: [
          {
            id: 'eg-4-8-theory',
            sectionId: 'eg-sec-8-lucena-philidor',
            kind: 'theory',
            title: 'Teoría 1: La Posición de Lucena (¡Construir el Puente!)',
            subtitle: 'El algoritmo universal para liberar a tu rey y coronar el peón de 7.ª',
            theorySteps: [
              {
                fen: '1K1k4/1P6/8/8/8/8/r7/2R5 w - - 0 1',
                orientation: 'w',
                headline: 'Pasos 1 y 2 de Lucena: apartar al rey y construir el puente',
                explanation:
                  'En la Posición de Lucena tienes peón en 7.ª fila, tu rey ocupa la casilla de coronación (b8) y el rey rival está cortado a una columna. Solo tienes un obstáculo: ¿cómo sacar a tu rey de b8 sin sufrir jaques infinitos de Ta2? La receta de maestro: 1) Td1+ para alejar al rey negro una columna más, 2) ¡Td4!! construyendo el puente en la CUARTA fila.',
                tip: 'Memoriza el número 4: en Lucena, el puente se construye SIEMPRE en tu 4.ª fila (fila 4 para Blancas, fila 5 para Negras).',
                arrows: [
                  { from: 'c1', to: 'd1', brush: 'green' },
                  { from: 'd1', to: 'd4', brush: 'yellow' },
                ],
                highlightSquares: [
                  { square: 'd4', brush: 'green' },
                  { square: 'b8', brush: 'blue' },
                ],
                demoMoves: [
                  {
                    uci: 'c1d1',
                    caption:
                      '¡Td1+! Paso 1: expulsamos al rey negro una columna más lejos (a la columna e) para que jamás ataque nuestro puente.',
                    arrows: [{ from: 'd1', to: 'd8', brush: 'green' }],
                    highlightSquares: [{ square: 'd1', brush: 'green' }],
                  },
                  {
                    uci: 'd8e7',
                    caption: 'El rey negro se ve obligado a apartarse a la columna e.',
                  },
                  {
                    uci: 'd1d4',
                    caption:
                      '¡Td4!! Paso 2: ¡CONSTRUIR EL PUENTE EN LA CUARTA FILA! Desde aquí la torre cubrirá a nuestro rey cuando salga de b8.',
                    arrows: [{ from: 'd4', to: 'b4', brush: 'yellow' }],
                    highlightSquares: [{ square: 'd4', brush: 'green' }],
                  },
                ],
              },
              {
                fen: '8/1P2k3/1K6/8/3R4/8/1r6/8 w - - 0 1',
                orientation: 'w',
                headline: 'Paso 3 de Lucena: bajar en zigzag y cerrar el puente',
                explanation:
                  'Una vez construido el puente en d4, nuestro rey salió de b8 (Rc7 Tc2+ Rb6 Tb2+). Observa la precisión del descenso: el rey baja protegiendo siempre el peón de b7 hasta la quinta fila (Rb5), y en el último jaque de la torre negra... ¡Tb4!! cierra el puente y corona de inmediato!',
                tip: 'Al descender hacia el puente, mantén protegido tu peón de 7.ª hasta llegar a la 5.ª fila; ahí tu torre se interpone con seguridad.',
                arrows: [
                  { from: 'b6', to: 'c6', brush: 'green' },
                  { from: 'd4', to: 'b4', brush: 'yellow' },
                ],
                highlightSquares: [
                  { square: 'b4', brush: 'green' },
                  { square: 'd4', brush: 'blue' },
                ],
                demoMoves: [
                  {
                    uci: 'b6c6',
                    caption:
                      'Rc6 escapa del jaque sin soltar la protección de b7 y se prepara para bajar a b5.',
                    highlightSquares: [{ square: 'c6', brush: 'green' }],
                  },
                  {
                    uci: 'b2c2',
                    caption: 'Tc2+ intenta alargar los jaques desde atrás.',
                  },
                  {
                    uci: 'c6b5',
                    caption:
                      '¡Rb5! Llegamos a la quinta fila: ahora si el negro no da jaque, coronamos b8=D.',
                    highlightSquares: [{ square: 'b5', brush: 'green' }],
                  },
                  {
                    uci: 'c2b2',
                    caption: 'Tb2+ último jaque desesperado por la columna b...',
                  },
                  {
                    uci: 'd4b4',
                    caption:
                      '¡Tb4!! EL PUENTE CERRADO: bloquea el jaque, tapa la columna b y garantiza b8=D en la siguiente jugada.',
                    arrows: [{ from: 'b7', to: 'b8', brush: 'green' }],
                    highlightSquares: [{ square: 'b4', brush: 'green' }],
                  },
                ],
              },
              {
                fen: '1K6/1P2k3/8/8/3R4/8/r7/8 w - - 0 1',
                orientation: 'w',
                headline: '¿Por qué la 4.ª fila exacta (y no la 5.ª ni la 3.ª)?',
                explanation:
                  'La 4.ª fila es la única altura mágica del puente: si subieras la torre a la 5.ª fila (Td5), el rey negro la atacaría con Re6 desmontando el plan; y si la dejaras demasiado baja en la 3.ª fila (Td3), tu rey tendría que bajar hasta la 4.ª fila abandonando la protección del peón de b7.',
                tip: '4.ª fila = suficientemente alta para proteger al rey en 5.ª, suficientemente baja para estar fuera del alcance del rey enemigo.',
                arrows: [{ from: 'd4', to: 'b4', brush: 'green' }],
                highlightSquares: [
                  { square: 'd4', brush: 'green' },
                  { square: 'd5', brush: 'red' },
                  { square: 'd3', brush: 'yellow' },
                ],
              },
            ],
          },
          {
            id: 'eg-4-8-practice',
            sectionId: 'eg-sec-8-lucena-philidor',
            kind: 'practice',
            title: 'Práctica 1: Ejecuta el Puente de Lucena',
            subtitle: 'Aparta al rey enemigo, construye el puente en 4.ª fila y ciérralo',
            exercises: [
              {
                id: 'eg-4-8-p1',
                fen: '4K3/2k1P3/8/8/8/8/7r/3R4 w - - 0 1',
                orientation: 'w',
                prompt:
                  'Posición de Lucena en la columna e. Ejecuta los pasos 1 y 2: aleja primero al rey negro y luego construye el puente en la 4.ª fila (2 jugadas).',
                steps: [
                  {
                    acceptedUcis: ['d1c1'],
                    opponentReplyUci: 'c7b7',
                    commonMistakes: {
                      d1d4: 'Si construyes Td4 antes de apartar al rey negro, tras Th8+ Rf7 Th7+ Rf6 el rey negro queda demasiado cerca de tu torre y del peón.',
                      e8f7: 'Salir con Rf7 antes de preparar el puente permite Tf2+ y pierdes la técnica limpia de Lucena.',
                    },
                    praise:
                      '¡Tc1+! Expulsas al rey negro a la columna b para que nunca pueda molestar tu puente.',
                    whyNotHint:
                      'Da jaque con tu torre en la columna c (Tc1+) para empujar al rey negro hacia el borde.',
                    hintArrow: { from: 'd1', to: 'c1', brush: 'green' },
                  },
                  {
                    acceptedUcis: ['c1c4'],
                    commonMistakes: {
                      c1c5: '¡Demasiado alta! En la quinta fila la torre estorba a tu rey y queda expuesta.',
                      c1c3: '¡Demasiado baja! Desde la tercera fila no podrás cubrir a tu rey en la quinta fila.',
                    },
                    praise:
                      '¡Tc4!! El puente queda construido en la cuarta fila exacta: ahora tu rey saldrá hacia d7-e6-d5 con victoria limpia.',
                    whyNotHint:
                      'Sube tu torre exactamente a la CUARTA fila (Tc4) para construir el puente de Lucena.',
                    hintArrow: { from: 'c1', to: 'c4', brush: 'green' },
                  },
                ],
              },
              {
                id: 'eg-4-8-p2',
                fen: '8/2k3P1/6K1/8/4R3/8/6r1/8 w - - 0 1',
                orientation: 'w',
                prompt:
                  'El puente ya está en e4 y las Negras te acosan con jaques. ¡Desciende protegiendo g7 y cierra el puente en 3 jugadas exactas!',
                steps: [
                  {
                    acceptedUcis: ['g6f6'],
                    opponentReplyUci: 'g2f2',
                    commonMistakes: {
                      g6h6: 'En h6 te alejas de tu torre en e4 y el rey negro te impide volver al puente.',
                      g6f5: '¡Blunder! Rf5 abandona la defensa de g7 y las Negras capturan Txg7 empatando de golpe.',
                    },
                    praise:
                      '¡Rf6! Escapas del jaque manteniendo defendido g7 y acercándote a tu torre.',
                    whyNotHint:
                      'Mueve tu rey a f6 para seguir protegiendo g7 mientras te acercas a la cuarta fila.',
                    hintArrow: { from: 'g6', to: 'f6', brush: 'green' },
                  },
                  {
                    acceptedUcis: ['f6g5'],
                    opponentReplyUci: 'f2g2',
                    commonMistakes: {
                      f6e6: 'Re6 repite la altura sin acercarte al puente de la cuarta fila.',
                    },
                    praise:
                      '¡Rg5! Llegaste a la quinta fila: ahora cualquier jaque en la columna g se bloqueará con el puente.',
                    whyNotHint:
                      'Baja tu rey a la quinta fila (Rg5) justo delante de tu puente.',
                    hintArrow: { from: 'f6', to: 'g5', brush: 'green' },
                  },
                  {
                    acceptedUcis: ['e4g4'],
                    commonMistakes: {
                      g5f6: '¡No vuelvas atrás! Ya estás listo para interponer tu torre en g4 y ganar en el acto.',
                    },
                    praise:
                      '¡Tg4!! ¡Puente cerrado! Bloqueas el jaque, cortas la columna g y coronas g8=D imparable.',
                    whyNotHint:
                      'Interpone tu torre de e4 en g4 para bloquear el jaque y cerrar el puente.',
                    hintArrow: { from: 'e4', to: 'g4', brush: 'green' },
                  },
                ],
              },
              {
                id: 'eg-4-8-p3',
                fen: '5K2/2k2P2/8/8/3R4/8/6r1/8 w - - 0 1',
                orientation: 'w',
                prompt:
                  'Lucena en la columna f: ya construiste el puente en d4. Inicia la salida del rey y desciende protegiendo tu peón en 2 jugadas.',
                steps: [
                  {
                    acceptedUcis: ['f8e7'],
                    opponentReplyUci: 'g2e2',
                    commonMistakes: {
                      d4d5: 'Tu puente ya está en la fila perfecta (d4): ¡ahora es el turno de sacar al rey de f8!',
                      f8e8: 'Re8 no despeja bien el descenso hacia tu puente de la cuarta fila.',
                    },
                    praise:
                      '¡Re7! Despejas f8 y empiezas el descenso rumbo al puente de d4.',
                    whyNotHint:
                      'Saca a tu rey de la casilla de coronación hacia e7.',
                    hintArrow: { from: 'f8', to: 'e7', brush: 'green' },
                  },
                  {
                    acceptedUcis: ['e7f6'],
                    commonMistakes: {
                      e7f8: 'Volver a f8 repite la posición sin acercarte a tu puente de la cuarta fila.',
                      d4e4: '¡Error grave! Te4 todavía NO está protegida por tu rey: las Negras capturan gratis tu torre con ...Txe4.',
                    },
                    praise:
                      '¡Rf6! Bajas hacia el puente manteniendo defendido el peón de f7 para tapar pronto en g4.',
                    whyNotHint:
                      'Baja tu rey a f6 defendiendo f7 para acercarte a la cuarta fila.',
                    hintArrow: { from: 'e7', to: 'f6', brush: 'green' },
                  },
                ],
              },
            ],
          },
          {
            id: 'eg-4-8-theory-2',
            sectionId: 'eg-sec-8-lucena-philidor',
            kind: 'theory',
            title: 'Teoría 2: La Defensa Philidor (¡El Escudo Infalible!)',
            subtitle: 'Cómo empatar siempre con peón de menos en dos simples pasos',
            theorySteps: [
              {
                fen: '4k3/8/8/4PK2/8/8/r7/7R b - - 0 1',
                orientation: 'b',
                headline: 'Paso 1 de Philidor: ocupar tu 3.ª fila defensiva (fila 6)',
                explanation:
                  'La Defensa Philidor es el escudo más útil de todo el ajedrez. Cuando tu rey bloquea delante del peón enemigo (Re8), llevas tu torre a la SEXTA fila (Ta6! — tu 3.ª fila). Mientras permanezca ahí, el rey blanco JAMÁS podrá pisar la sexta fila... ¡y el único modo de progresar que tiene es empujar su peón a e6!',
                tip: 'Receta de Philidor: 1) Torre en tu 3.ª fila (fila 6 para Negras, fila 3 para Blancas), 2) En cuanto el peón rival avance a esa fila, ¡baja tu torre al fondo para dar jaques por la espalda!',
                arrows: [
                  { from: 'a2', to: 'a6', brush: 'green' },
                  { from: 'a6', to: 'h6', brush: 'blue' },
                ],
                highlightSquares: [
                  { square: 'a6', brush: 'green' },
                  { square: 'e8', brush: 'blue' },
                ],
                demoMoves: [
                  {
                    uci: 'a2a6',
                    caption:
                      '¡Ta6!! Paso 1 de Philidor: cortamos al rey blanco en la sexta fila. Sin e6, las Blancas no pueden entrar.',
                    arrows: [{ from: 'a6', to: 'h6', brush: 'blue' }],
                    highlightSquares: [{ square: 'a6', brush: 'green' }],
                  },
                  {
                    uci: 'h1b1',
                    caption: 'Las Blancas hacen una jugada de espera intentando engañarnos.',
                  },
                  {
                    uci: 'a6c6',
                    caption:
                      '¡Paciencia! La torre negra simplemente espera en la sexta fila hasta que avance el peón.',
                    highlightSquares: [{ square: 'c6', brush: 'green' }],
                  },
                  {
                    uci: 'e5e6',
                    caption:
                      'Por fin el blanco empuja e6 para abrir paso a su rey... ¡pero acaba de quitarle su único escondite contra los jaques!',
                    highlightSquares: [{ square: 'e6', brush: 'yellow' }],
                  },
                  {
                    uci: 'c6c1',
                    caption:
                      '¡Tc1!! Paso 2 de Philidor: en cuanto el peón llega a e6, bajamos a la primera fila para dar jaques infinitos por la espalda.',
                    arrows: [{ from: 'c1', to: 'f1', brush: 'green' }],
                    highlightSquares: [{ square: 'c1', brush: 'green' }],
                  },
                ],
              },
              {
                fen: '4k3/8/4P3/5K2/8/8/8/1Rr5 w - - 0 1',
                orientation: 'b',
                headline: 'Paso 2 de Philidor: lluvia imparable de jaques desde atrás',
                explanation:
                  'Como el peón blanco ocupa ahora la casilla e6, el rey blanco no tiene ningún refugio delante del peón. Cuando intenta avanzar a f6 amenazando mate o coronación, nuestra torre en la primera fila lo acosa sin descanso con jaques verticales: ¡tablas teóricas al 100%!',
                tip: 'No bajes a la primera fila ANTES de que el peón alcance la sexta: si lo haces demasiado pronto, el rey enemigo se esconde delante del peón y gana.',
                arrows: [{ from: 'c1', to: 'f1', brush: 'green' }],
                highlightSquares: [
                  { square: 'e6', brush: 'yellow' },
                  { square: 'c1', brush: 'green' },
                ],
                demoMoves: [
                  {
                    uci: 'f5f6',
                    caption: 'El rey blanco entra en f6 amenazando Tb8# y e7.',
                  },
                  {
                    uci: 'c1f1',
                    caption:
                      '¡Tf1+! Comienzan los jaques por la espalda desde máxima distancia.',
                    arrows: [{ from: 'f1', to: 'f6', brush: 'green' }],
                    highlightSquares: [{ square: 'f1', brush: 'green' }],
                  },
                  {
                    uci: 'f6e5',
                    caption: 'El rey huye intentando acercarse a nuestra torre.',
                  },
                  {
                    uci: 'f1e1',
                    caption:
                      '¡Te1+! Seguimos dando jaque por la espalda; si el rey baja hasta e3, atacamos e6 o repetimos.',
                    arrows: [{ from: 'e1', to: 'e5', brush: 'green' }],
                    highlightSquares: [{ square: 'e1', brush: 'green' }],
                  },
                  {
                    uci: 'e5d6',
                    caption:
                      'Si intenta rodear por d6, Td1+! continúa la persecución eterna: ¡empate garantizado!',
                    arrows: [{ from: 'e1', to: 'd1', brush: 'yellow' }],
                  },
                ],
              },
              {
                fen: '4k3/8/4K3/4P3/8/8/8/r6R w - - 0 1',
                orientation: 'b',
                headline: 'El error mortal: dejar que el rey entre en sexta antes que el peón',
                explanation:
                  'Observa qué ocurre si te olvidas de ocupar la sexta fila con tu torre y dejas entrar al rey blanco en e6 mientras su peón sigue en e5: ahora las Blancas amenazan Th8# mate y, aunque des jaques desde a1, el rey blanco se esconde en d6/f6 detrás o delante de su peón y acaba llegando a la Posición de Lucena.',
                tip: 'Orden de oro en Philidor: impide primero la entrada del rey en sexta (torre en fila 6), y solo baja al fondo cuando el PEÓN pise la sexta.',
                arrows: [{ from: 'h1', to: 'h8', brush: 'red' }],
                highlightSquares: [
                  { square: 'e6', brush: 'red' },
                  { square: 'e5', brush: 'yellow' },
                ],
              },
            ],
          },
          {
            id: 'eg-4-8-challenge',
            sectionId: 'eg-sec-8-lucena-philidor',
            kind: 'challenge',
            title: 'Desafío: Lucena y Philidor en partida real',
            subtitle: 'Aplica Philidor desde el inicio hasta los jaques y remata Lucena con exactitud',
            exercises: [
              {
                id: 'eg-4-8-c1',
                fen: '3k4/8/8/3PK3/8/8/7r/R7 b - - 0 1',
                orientation: 'b',
                prompt:
                  'Las Blancas amenazan invadir con Rd6 o Re6. ¡Ejecuta los dos pasos completos de la Defensa Philidor en 2 jugadas exactas!',
                steps: [
                  {
                    acceptedUcis: ['h2h6'],
                    opponentReplyUci: 'd5d6',
                    commonMistakes: {
                      h2h1: '¡Demasiado pronto! Si bajas a la primera fila antes de que el peón llegue a d6, las Blancas juegan Rd6 escondiéndose del jaque y ganan.',
                      d8e7: '¡Nunca abandones d8! Re7 permite d6+ y pierdes el bloqueo frontal del peón.',
                    },
                    praise:
                      '¡Th6! Paso 1 perfecto: cortas la sexta fila y obligas al blanco a avanzar d6.',
                    whyNotHint:
                      'Coloca tu torre en la sexta fila (Th6) para impedir que el rey blanco entre en sexta.',
                    hintArrow: { from: 'h2', to: 'h6', brush: 'green' },
                  },
                  {
                    acceptedUcis: ['h6h1'],
                    commonMistakes: {
                      h6h5: 'El peón ya está en d6: si sigues arriba, tras Ta8+ Rd7 Ta7+ el blanco gana. ¡Baja al fondo ahora!',
                    },
                    praise:
                      '¡Th1!! Paso 2 perfecto: ahora que el peón ocupa d6, tu torre dará jaques infinitos por la espalda. ¡Tablas!',
                    whyNotHint:
                      'Ahora que el peón llegó a la sexta fila, baja tu torre a la primera fila (Th1) para preparar los jaques por la espalda.',
                    hintArrow: { from: 'h6', to: 'h1', brush: 'green' },
                  },
                ],
              },
              {
                id: 'eg-4-8-c2',
                fen: '3k4/7R/3PK3/8/8/8/8/2r5 b - - 0 1',
                orientation: 'b',
                prompt:
                  '¡Peligro de mate en h8! Tu torre ya está en la primera fila en Philidor: salva la partida con la secuencia exacta de jaques por la espalda (2 jugadas).',
                steps: [
                  {
                    acceptedUcis: ['c1e1'],
                    opponentReplyUci: 'e6d5',
                    commonMistakes: {
                      d8c8: 'Rc8 permite Th8+ seguido de d7 y pierdes la partida.',
                      c1c6: 'Tc6 NO es jaque porque el peón de d6 bloquea la fila: ¡las Blancas rematan con Th8# mate!',
                    },
                    praise:
                      '¡Te1+! Evitas el mate y expulsas al rey blanco desde máxima distancia.',
                    whyNotHint:
                      'Da jaque vertical por la espalda desde la primera fila (Te1+).',
                    hintArrow: { from: 'c1', to: 'e1', brush: 'green' },
                  },
                  {
                    acceptedUcis: ['e1d1'],
                    commonMistakes: {
                      e1e5: '¡Blunder! Te5+ regala tu torre al rey blanco con Rxe5.',
                      d8e8: 'No dejes de dar jaque: si dejas respirar al blanco, jugará Th8+ y d7 ganando.',
                    },
                    praise:
                      '¡Td1+! Mantienes el acoso perpetuo desde la primera fila: el rey blanco jamás encuentra refugio.',
                    whyNotHint:
                      'Sigue acosando al rey blanco por la espalda desde la primera fila (Td1+).',
                    hintArrow: { from: 'e1', to: 'd1', brush: 'green' },
                  },
                ],
              },
              {
                id: 'eg-4-8-c3',
                fen: '2K5/2P2k2/8/8/8/8/1r6/3R4 w - - 0 1',
                orientation: 'w',
                prompt:
                  'Posición de Lucena con el rey negro ya alejado en f7. Construye el puente en la fila exacta y comienza la salida de tu rey (2 jugadas).',
                steps: [
                  {
                    acceptedUcis: ['d1d4'],
                    opponentReplyUci: 'b2b1',
                    commonMistakes: {
                      d1d5: 'Td5 queda demasiado alta y el rey negro puede acercarse por e6 a molestar tu puente.',
                      c8d7: 'Sacar el rey antes de construir el puente permite Td2+ y pierdes la fluidez técnica.',
                    },
                    praise:
                      '¡Td4! Puente construido en la cuarta fila exacta mientras el rey negro está lejos.',
                    whyNotHint:
                      'Sube tu torre exactamente a la cuarta fila (Td4) para preparar el puente.',
                    hintArrow: { from: 'd1', to: 'd4', brush: 'green' },
                  },
                  {
                    acceptedUcis: ['c8d7'],
                    commonMistakes: {
                      c8d8: 'Rd8 permite Td1+ y te cuesta más tiempo descender hacia el puente.',
                    },
                    praise:
                      '¡Rd7! Despejas la casilla c8 y, si las Negras dan jaques desde la columna b o d, cerrarás el puente en c4.',
                    whyNotHint:
                      'Saca a tu rey de c8 hacia d7 para despejar la casilla de coronación.',
                    hintArrow: { from: 'c8', to: 'd7', brush: 'green' },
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
  // CAPÍTULO 5 — FINALES DE PIEZAS MENORES
  // =========================================================================
  {
    number: 5,
    title: 'Finales de Piezas Menores',
    levelLabel: 'Avanzado',
    accentColor: '#0D9488',
    bannerGradient: 'from-[#0F766E] to-[#14B8A6]',
    sections: [
      // ---------------------------------------------------------------------
      // SECCIÓN 9 — Alfiles del mismo color y alfil bueno vs. malo
      // ---------------------------------------------------------------------
      {
        id: 'eg-sec-9-same-color-bishops',
        number: 9,
        chapterNumber: 5,
        title: 'Alfiles del mismo color y alfil bueno vs. malo',
        summary:
          'Distingue al instante un alfil bueno de uno malo, fija los peones rivales en el color de su alfil y domina la intercepción diagonal.',
        lessons: [
          {
            id: 'eg-5-9-theory',
            sectionId: 'eg-sec-9-same-color-bishops',
            kind: 'theory',
            title: 'Teoría 1: Alfil bueno vs. malo e intercepción diagonal',
            subtitle: 'El color de los peones decide qué alfil reina y qué alfil queda preso',
            theorySteps: [
              {
                fen: '8/3b1k2/4p1p1/1p1pP1P1/1P1P4/3B1K2/8/8 w - - 0 1',
                orientation: 'w',
                headline: 'Alfil bueno vs. alfil malo: la ley del color de los peones',
                explanation:
                  'Observa los colores de las casillas: ambos alfiles (Ad3 y Ad7) corren por casillas CLARAS. Todos los peones blancos (b4, d4, e5, g5) están en casillas OSCURAS, dejando las diagonales claras libres para Ad3. En cambio, TODOS los peones negros (b5, d5, e6, g6) están fijos en casillas CLARAS: chocan contra su propio alfil y son objetivos directos del alfil blanco.',
                tip: 'Regla de oro con un solo alfil: coloca tus peones fijos en el color CONTRARIO al de tu alfil y fija los peones rivales en el MISMO color.',
                arrows: [
                  { from: 'd3', to: 'b5', brush: 'green' },
                  { from: 'd3', to: 'g6', brush: 'green' },
                ],
                highlightSquares: [
                  { square: 'b5', brush: 'red' },
                  { square: 'd5', brush: 'red' },
                  { square: 'e6', brush: 'red' },
                  { square: 'g6', brush: 'red' },
                  { square: 'd3', brush: 'green' },
                ],
              },
              {
                fen: '8/3P4/4K2k/2B5/7b/8/8/8 w - - 0 1',
                orientation: 'w',
                headline: 'La intercepción diagonal para coronar el peón',
                explanation:
                  'Con alfiles del mismo color y un peón en séptima fila (d7), el defensor suele controlar la casilla de coronación a distancia (Ah4 vigila d8). La maniobra clave para expulsar o desviar al alfil defensor es la «intercepción protegida»: ¡Ae7!! se interpone en la diagonal h4-d8 bajo la protección de Re6.',
                tip: 'Cuando el alfil enemigo controla tu casilla de coronación a distancia, busca una casilla en su misma diagonal protegida por tu rey para interceptarlo.',
                arrows: [
                  { from: 'c5', to: 'e7', brush: 'green' },
                  { from: 'h4', to: 'd8', brush: 'red' },
                ],
                highlightSquares: [
                  { square: 'e7', brush: 'green' },
                  { square: 'd8', brush: 'yellow' },
                ],
                demoMoves: [
                  {
                    uci: 'c5e7',
                    caption:
                      '¡Ae7!! Intercepta la diagonal h4-d8 protegido por Re6: si el alfil negro huye, d8=D corona al instante.',
                    arrows: [{ from: 'e6', to: 'e7', brush: 'blue' }],
                    highlightSquares: [{ square: 'e7', brush: 'green' }],
                  },
                  {
                    uci: 'h4e7',
                    caption: 'Las Negras no tienen otra opción que cambiar alfiles en e7.',
                  },
                  {
                    uci: 'e6e7',
                    caption:
                      '¡Rxe7! El defensor de d8 ha desaparecido y el peón corona en la siguiente jugada.',
                    arrows: [{ from: 'd7', to: 'd8', brush: 'green' }],
                    highlightSquares: [{ square: 'd8', brush: 'green' }],
                  },
                ],
              },
              {
                fen: '8/1p1b1k2/p3p1p1/3pP1P1/P2P4/3B1K2/8/8 w - - 0 1',
                orientation: 'w',
                headline: 'Fijar las debilidades rivales antes de maniobrar',
                explanation:
                  'En los finales de alfiles del mismo color, el orden posicional importa enormemente. Aquí las Negras amenazan jugar a5! para colocar su peón en casilla oscura y liberar su flanco de dama. Con ¡a5!! las Blancas congelan para siempre a6 y b7 en casillas claras (objetivos perpetuos para el alfil bueno).',
                tip: 'No dejes que el rival ponga sus peones en el color contrario a su alfil: fíjalos primero y maniobra después.',
                arrows: [{ from: 'a4', to: 'a5', brush: 'green' }],
                highlightSquares: [
                  { square: 'a5', brush: 'green' },
                  { square: 'a6', brush: 'red' },
                  { square: 'b7', brush: 'red' },
                ],
                demoMoves: [
                  {
                    uci: 'a4a5',
                    caption:
                      '¡a5!! Fija a6 y b7 en casillas claras: ahora TODOS los peones negros están atascados en el color de su alfil.',
                    highlightSquares: [
                      { square: 'a6', brush: 'red' },
                      { square: 'b7', brush: 'red' },
                    ],
                  },
                  {
                    uci: 'd7c6',
                    caption: 'El alfil negro queda sin diagonales útiles y bloqueado por sus propios peones.',
                  },
                  {
                    uci: 'f3f4',
                    caption:
                      'Con los peones rivales congelados en casillas claras, nuestro rey toma la iniciativa por las casillas oscuras.',
                    highlightSquares: [{ square: 'f4', brush: 'green' }],
                  },
                ],
              },
            ],
          },
          {
            id: 'eg-5-9-practice',
            sectionId: 'eg-sec-9-same-color-bishops',
            kind: 'practice',
            title: 'Práctica 1: Domina los alfiles del mismo color',
            subtitle: 'Ejecuta intercepciones, cambios ganadores y fijación de debilidades',
            exercises: [
              {
                id: 'eg-5-9-p1',
                fen: '8/1P6/2K5/B7/6k1/6b1/8/8 w - - 0 1',
                orientation: 'w',
                prompt:
                  'El alfil negro de g3 controla la casilla de coronación b8 a distancia. ¡Usa la intercepción protegida para coronar en 2 jugadas!',
                steps: [
                  {
                    acceptedUcis: ['a5c7'],
                    opponentReplyUci: 'g3c7',
                    commonMistakes: {
                      b7b8q: '¡Blunder! Si coronas ahora, el alfil negro de g3 simplemente captura tu nueva dama con Axb8.',
                      c6d5: 'Rd5 pierde un tiempo vital y deja al alfil negro vigilando b8 para siempre.',
                    },
                    praise:
                      '¡Ac7! Interceptas la diagonal g3-b8 bajo la protección de Rc6 y obligas al cambio.',
                    whyNotHint:
                      'Interpone tu alfil en una casilla de la diagonal g3-b8 que esté protegida por tu rey (Ac7).',
                    hintArrow: { from: 'a5', to: 'c7', brush: 'green' },
                  },
                  {
                    acceptedUcis: ['c6c7'],
                    commonMistakes: {
                      b7b8q: '¡Captura primero el alfil! Si coronas sin capturar, Ac7 aún domina b8.',
                    },
                    praise:
                      '¡Rxc7! Despejaste la casilla b8 de defensores y tu peón corona imparable.',
                    whyNotHint: 'Recaptura el alfil negro en c7 con tu rey.',
                    hintArrow: { from: 'c6', to: 'c7', brush: 'green' },
                  },
                ],
              },
              {
                id: 'eg-5-9-p2',
                fen: '8/7p/3kb3/4pB2/3pP3/3P4/2K5/8 b - - 0 1',
                orientation: 'b',
                prompt:
                  'Juegas con Negras y tienes un peón pasado alejado en h7 con alfiles del mismo color. ¡Simplifica al final de peones ganador y lanza tu ventaja en 2 jugadas!',
                steps: [
                  {
                    acceptedUcis: ['e6f5'],
                    opponentReplyUci: 'e4f5',
                    commonMistakes: {
                      e6g8: 'Evitar el cambio mantiene al alfil blanco vivo frenando tu peón de h7 desde la diagonal.',
                      d6e7: 'Si dejas vivo al alfil blanco, tras Axh7 pierdes tu peón pasado alejado.',
                      h7h6: 'Mover ...h6 deja al alfil blanco activo frenando tu peón; ¡cambia primero los alfiles en f5!',
                    },
                    praise:
                      '¡Axf5! Cambias los alfiles para entrar en un final de peones trivialmente ganado gracias al peón de h7.',
                    whyNotHint:
                      'Cambia inmediatamente los alfiles en f5 para quedarte con un peón pasado alejado en la columna h.',
                    hintArrow: { from: 'e6', to: 'f5', brush: 'green' },
                  },
                  {
                    acceptedUcis: ['h7h5'],
                    commonMistakes: {
                      d6e7: 'Antes de mover tu rey hacia f5, ¡lanza tu peón pasado de h7 dos casillas (...h5!) para atar al rey blanco!',
                      h7h6: '...h6 es demasiado lenta: avanza dos casillas (...h5!) para arrastrar de inmediato al rey blanco.',
                    },
                    praise:
                      '¡h5! El peón pasado alejado arrastra al rey blanco al extremo derecho mientras tu rey recoge f5 y decide.',
                    whyNotHint:
                      'Lanza tu peón pasado alejado dos casillas hacia h5.',
                    hintArrow: { from: 'h7', to: 'h5', brush: 'green' },
                  },
                ],
              },
              {
                id: 'eg-5-9-p3',
                fen: '3b4/4k1p1/3p3p/2pPp3/2P1P2P/4BK2/8/8 w - - 0 1',
                orientation: 'w',
                prompt:
                  'Alfiles de casillas oscuras: las Negras quieren jugar ...h5! para escapar con sus peones del color de su alfil. ¡Congela su flanco de rey y activa tu rey en 2 jugadas!',
                steps: [
                  {
                    acceptedUcis: ['h4h5'],
                    opponentReplyUci: 'e7f7',
                    commonMistakes: {
                      f3g4: 'Si mueves el rey primero, las Negras responden ...h5+! colocando su peón en casilla clara y liberando su posición.',
                      e3d2: 'Retirar el alfil primero permite ...h5! y las Negras escapan del bloqueo en casillas oscuras.',
                    },
                    praise:
                      '¡h5! Congelas h6 y g7 en casillas oscuras para toda la partida: el alfil negro queda encerrado tras sus propios peones.',
                    whyNotHint:
                      'Avanza el peón de h4 a h5 para impedir ...h5 y fijar los peones negros en casillas oscuras.',
                    hintArrow: { from: 'h4', to: 'h5', brush: 'green' },
                  },
                  {
                    acceptedUcis: ['f3g4'],
                    commonMistakes: {
                      e3d2: 'No hace falta retirar el alfil de e3: ¡activa tu rey por casillas claras (Rg4!) mirando hacia f5!',
                      f3e2: 'Retroceder con Re2 cede iniciativa; avanza tu rey a g4 para invadir por f5.',
                    },
                    praise:
                      '¡Rg4! Con las debilidades fijas en casillas oscuras, tu rey marcha invulnerable por las casillas claras hacia f5.',
                    whyNotHint:
                      'Activa tu rey a g4 por las casillas claras que el alfil negro no puede controlar.',
                    hintArrow: { from: 'f3', to: 'g4', brush: 'green' },
                  },
                ],
              },
            ],
          },
          {
            id: 'eg-5-9-theory-2',
            sectionId: 'eg-sec-9-same-color-bishops',
            kind: 'theory',
            title: 'Teoría 2: Simplificación ganadora e invasión del rey',
            subtitle: 'Cuándo cambiar alfiles y cómo explotar las casillas que el alfil rival no ve',
            theorySteps: [
              {
                fen: '8/5k2/4p3/3pP3/2bP4/3BK3/P7/8 w - - 0 1',
                orientation: 'w',
                headline: 'Cambiar alfiles para convertir una ventaja de estructura',
                explanation:
                  'A menudo la manera más limpia de ganar un final de alfiles del mismo color consiste en CAMBIAR los alfiles en el momento exacto en que el final de peones resultante es ganador. Aquí Axc4 dxc4 deja un peón pasado alejado en la columna a que el rey negro no puede detener sin perder todo su flanco central.',
                tip: 'Antes de cambiar alfiles, aplica tu checklist de finales de peones: si el peón pasado alejado o la oposición ganan, cambia sin dudar.',
                arrows: [
                  { from: 'd3', to: 'c4', brush: 'green' },
                  { from: 'a2', to: 'a8', brush: 'yellow' },
                ],
                highlightSquares: [
                  { square: 'c4', brush: 'green' },
                  { square: 'a2', brush: 'blue' },
                ],
                demoMoves: [
                  {
                    uci: 'd3c4',
                    caption:
                      '¡Axc4! Eliminamos la única pieza defensora capaz de frenar nuestro peón a desde lejos.',
                    highlightSquares: [{ square: 'c4', brush: 'green' }],
                  },
                  {
                    uci: 'd5c4',
                    caption: 'El peón negro de c4 parece peligroso, pero está aislado y bloqueado por nuestro rey.',
                  },
                  {
                    uci: 'a2a4',
                    caption:
                      '¡a4! Lanzamos el peón pasado alejado: el rey negro tiene que abandonar el centro para perseguirlo.',
                    arrows: [{ from: 'a4', to: 'a8', brush: 'green' }],
                  },
                  {
                    uci: 'f7e7',
                    caption: 'El rey negro corre hacia el cuadrado del peón a.',
                  },
                  {
                    uci: 'e3d2',
                    caption:
                      'Mientras el rey negro va a c7, nuestro rey captura c4 en dos pasos y decide la partida.',
                    arrows: [{ from: 'd2', to: 'c4', brush: 'green' }],
                  },
                ],
              },
              {
                fen: '8/3b1k2/4p1p1/3pP1P1/3P4/3B1K2/8/8 w - - 0 1',
                orientation: 'w',
                headline: 'Invasión del rey por las casillas del color contrario',
                explanation:
                  'Si ambos alfiles son de casillas claras, tu rey es INVULNERABLE en las casillas oscuras: el alfil enemigo jamás podrá darle jaque ni impedirle el paso. La técnica maestra es hacer caminar a tu rey por el corredor de casillas oscuras (f4-g4-h5 o e3-f4-g5) mientras tu alfil bueno ata al alfil rival a los peones fijos.',
                tip: 'Con alfiles de casillas claras, las casillas oscuras son una autopista segura para tu rey.',
                arrows: [
                  { from: 'f3', to: 'g4', brush: 'green' },
                  { from: 'd3', to: 'g6', brush: 'yellow' },
                ],
                highlightSquares: [
                  { square: 'f4', brush: 'blue' },
                  { square: 'g4', brush: 'green' },
                  { square: 'g6', brush: 'red' },
                ],
                demoMoves: [
                  {
                    uci: 'f3g4',
                    caption:
                      'Rg4 activa el rey por el flanco de rey mientras Ad3 vigila g6.',
                    highlightSquares: [{ square: 'g4', brush: 'green' }],
                  },
                  {
                    uci: 'd7e8',
                    caption: 'El alfil malo negro queda pasivo sosteniendo la debilidad de g6.',
                  },
                  {
                    uci: 'd3c2',
                    caption:
                      'El alfil bueno puede maniobrar libremente por c2-a4 para atacar por el flanco de dama o forzar concesiones.',
                    arrows: [{ from: 'c2', to: 'a4', brush: 'green' }],
                  },
                ],
              },
              {
                fen: '8/5pk1/6p1/3b3p/7P/4B1P1/5P2/5K2 b - - 0 1',
                orientation: 'b',
                headline: 'Cómo defender con alfil del mismo color y peón de menos',
                explanation:
                  'Si eres el bando defensor en un final de alfiles del mismo color, recuerda dos reglas de supervivencia: 1) Coloca tus peones en el color CONTRARIO al de los alfiles para que nunca sean blancos del alfil rival, y 2) Mantén tu alfil ACTIVO atacando la base de los peones enemigos en lugar de defender pasivamente.',
                tip: 'Alfil activo + peones en el color opuesto al alfil = defensa extremadamente difícil de romper.',
                arrows: [{ from: 'd5', to: 'f3', brush: 'green' }],
                highlightSquares: [
                  { square: 'f7', brush: 'green' },
                  { square: 'g6', brush: 'green' },
                  { square: 'h5', brush: 'green' },
                ],
              },
            ],
          },
          {
            id: 'eg-5-9-challenge',
            sectionId: 'eg-sec-9-same-color-bishops',
            kind: 'challenge',
            title: 'Desafío: Precisión con alfiles del mismo color',
            subtitle: 'Combina intercepciones, cambios tácticos y conversión a final de peones',
            exercises: [
              {
                id: 'eg-5-9-c1',
                fen: '8/5P2/k3K3/6B1/1b6/8/8/8 w - - 0 1',
                orientation: 'w',
                prompt:
                  'Tu peón de f7 está a un paso de coronar, pero Ab4 vigila f8. ¡Intercepta la diagonal con seguridad y corona en 2 jugadas!',
                steps: [
                  {
                    acceptedUcis: ['g5e7'],
                    opponentReplyUci: 'b4e7',
                    commonMistakes: {
                      f7f8q: '¡Error grave! Ab4 captura inmediatamente tu dama con Axf8.',
                      g5f6: 'Af6 no intercepta la diagonal b4-f8 y pierdes el tiempo decisivo.',
                      e6d7: 'Rd7 permite ...Af8! y el alfil negro bloquea la casilla de coronación.',
                    },
                    praise:
                      '¡Ae7! Interceptas la diagonal b4-f8 bajo la protección de Re6: el negro no tiene escapatoria.',
                    whyNotHint:
                      'Coloca tu alfil en e7 (en la diagonal b4-f8 y protegido por tu rey).',
                    hintArrow: { from: 'g5', to: 'e7', brush: 'green' },
                  },
                  {
                    acceptedUcis: ['e6e7'],
                    commonMistakes: {
                      f7f8q: '¡Cuidado! El alfil negro de e7 sigue controlando f8 y tomaría tu dama (Axf8). ¡Recaptura primero en e7!',
                    },
                    praise:
                      '¡Rxe7! Camino libre hacia f8=D en la siguiente jugada.',
                    whyNotHint: 'Recaptura el alfil negro en e7 con tu rey.',
                    hintArrow: { from: 'e6', to: 'e7', brush: 'green' },
                  },
                ],
              },
              {
                id: 'eg-5-9-c2',
                fen: '8/5k2/4p3/3pP3/3P2b1/3K2B1/7P/8 w - - 0 1',
                orientation: 'w',
                prompt:
                  'Tienes un peón pasado alejado en h2, pero el alfil negro de g4 vigila la columna h. Simplifica y activa tu ventaja ganadora en 2 jugadas.',
                steps: [
                  {
                    acceptedUcis: ['d3e3'],
                    opponentReplyUci: 'g4h3',
                    commonMistakes: {
                      h2h4: 'Si empujas h4 mientras el alfil negro domina h5 y d1, el negro frena tu peón en casillas claras.',
                      g3f4: 'Af4 está bien para maniobrar, pero acercar el rey con Re3 prepara Rf4 expulsando al alfil y apoyando el peón h.',
                    },
                    praise:
                      '¡Re3! Activas tu rey hacia f4 para expulsar al alfil negro y escoltar tu ventaja en el flanco de rey.',
                    whyNotHint:
                      'Centraliza y activa tu rey hacia el flanco de rey (Re3 -> Rf4).',
                    hintArrow: { from: 'd3', to: 'e3', brush: 'green' },
                  },
                  {
                    acceptedUcis: ['e3f4'],
                    commonMistakes: {
                      e3f3: 'Rf3 es más pasiva: Rf4 domina g5 y prepara la invasión del rey.',
                    },
                    praise:
                      '¡Rf4! Tu rey domina las casillas clave del flanco de rey y pronto impondrás el peón de ventaja.',
                    whyNotHint: 'Avanza tu rey a f4 para dominar g5 y el flanco de rey.',
                    hintArrow: { from: 'e3', to: 'f4', brush: 'green' },
                  },
                ],
              },
              {
                id: 'eg-5-9-c3',
                fen: '8/4k3/3bp1p1/3pP1P1/3P1K2/3B4/P7/8 w - - 0 1',
                orientation: 'w',
                prompt:
                  'El alfil negro de d6 está sobrecargado defendiendo g6 y bloqueando el centro. ¡Aprovecha la ruptura táctica en 2 jugadas!',
                steps: [
                  {
                    acceptedUcis: ['e5d6'],
                    opponentReplyUci: 'e7d6',
                    commonMistakes: {
                      d3g6: 'Axg6 permite Ab4 y desperdicias ganar pieza limpia o romper el centro con e5xd6.',
                    },
                    praise:
                      '¡exd6+! Capturas el alfil negro con jaque y dejas totalmente indefenso el peón de g6.',
                    whyNotHint:
                      '¡Mira bien el peón de e5! Puede capturar al alfil negro de d6 con jaque.',
                    hintArrow: { from: 'e5', to: 'd6', brush: 'green' },
                  },
                  {
                    acceptedUcis: ['d3g6'],
                    commonMistakes: {
                      f4e3: '¡No dejes escapar g6 gratis! Tu alfil de d3 lo captura limpiamente.',
                    },
                    praise:
                      '¡Axg6! Pieza de ventaja más dos peones pasados alejados: partida terminada.',
                    whyNotHint: 'Captura el peón indefenso de g6 con tu alfil.',
                    hintArrow: { from: 'd3', to: 'g6', brush: 'green' },
                  },
                ],
              },
            ],
          },
        ],
      },

      // ---------------------------------------------------------------------
      // SECCIÓN 10 — Alfiles de distinto color y Caballo contra Alfil
      // ---------------------------------------------------------------------
      {
        id: 'eg-sec-10-opposite-bishops-knight-vs-bishop',
        number: 10,
        chapterNumber: 5,
        title: 'Alfiles de distinto color y Caballo contra Alfil',
        summary:
          'Domina la paradoja de los alfiles de distinto color (bloqueo vs. dos pasados separados) y la batalla estratégica Caballo contra Alfil.',
        lessons: [
          {
            id: 'eg-5-10-theory',
            sectionId: 'eg-sec-10-opposite-bishops-knight-vs-bishop',
            kind: 'theory',
            title: 'Teoría 1: Alfiles de distinto color (tablas y victoria)',
            subtitle: 'Por qué dos peones de más empatan juntos... y ganan si están separados',
            theorySteps: [
              {
                fen: '8/5k2/4b3/4P3/3B1P2/6K1/8/8 b - - 0 1',
                orientation: 'b',
                headline: 'El bloqueo invulnerable: empatar con dos peones de menos',
                explanation:
                  'En los finales de alfiles de distinto color (aquí Ad4 de casillas oscuras contra Ae6 de casillas claras), el bando defensor puede empatar incluso con DOS peones de menos si crea un bloqueo sobre el color de SU alfil. Aquí el negro bloquea en casillas claras (e6, f5): el alfil blanco de casillas oscuras ¡jamás podrá echarlo!',
                tip: 'Defensa con alfiles de distinto color: bloquea siempre los peones rivales en las casillas del COLOR DE TU ALFIL.',
                arrows: [
                  { from: 'e6', to: 'f5', brush: 'green' },
                  { from: 'f7', to: 'g6', brush: 'blue' },
                ],
                highlightSquares: [
                  { square: 'e6', brush: 'green' },
                  { square: 'f5', brush: 'green' },
                ],
                demoMoves: [
                  {
                    uci: 'f7g6',
                    caption:
                      '¡Rg6! El rey y el alfil negro se reparten las casillas claras f5 y e6: la muralla es infranqueable.',
                    highlightSquares: [{ square: 'g6', brush: 'green' }],
                  },
                  {
                    uci: 'g3f3',
                    caption: 'El blanco intenta maniobrar con su rey buscando otra entrada.',
                  },
                  {
                    uci: 'g6f5',
                    caption:
                      '¡Rf5! El rey negro se instala en la casilla clara f5: el alfil blanco de casillas oscuras nunca puede atacarlo.',
                    highlightSquares: [{ square: 'f5', brush: 'green' }],
                  },
                  {
                    uci: 'f3e3',
                    caption: 'Aunque el blanco avance el rey, si empuja f5 el negro responde Axf5 y frena e5 con Re6.',
                  },
                  {
                    uci: 'e6d5',
                    caption:
                      'El alfil negro vigila e6 y f7 desde d5 sin ceder jamás el bloqueo en casillas claras: ¡tablas teóricas con dos peones de menos!',
                    arrows: [{ from: 'd5', to: 'e6', brush: 'green' }],
                  },
                ],
              },
              {
                fen: '8/3k4/8/P4P2/4K3/3B4/8/4b3 w - - 0 1',
                orientation: 'w',
                headline: 'Cómo GANAR con alfiles de distinto color: ¡dos pasados separados!',
                explanation:
                  'Si dos peones juntos empatan, ¿cómo se gana con alfiles de distinto color? ¡Separando tus dos peones pasados al menos por 2 o 3 columnas vacías (aquí a5 y f5)! Un solo alfil enemigo no puede vigilar dos diagonales en extremos opuestos del tablero al mismo tiempo.',
                tip: 'Regla ganadora con alfiles de distinto color: crea DOS peones pasados lo más separados posible para descuartizar la defensa del alfil rival.',
                arrows: [
                  { from: 'a5', to: 'a8', brush: 'green' },
                  { from: 'f5', to: 'f8', brush: 'yellow' },
                ],
                highlightSquares: [
                  { square: 'a5', brush: 'green' },
                  { square: 'f5', brush: 'green' },
                ],
                demoMoves: [
                  {
                    uci: 'a5a6',
                    caption:
                      '¡a6! Lanzamos el peón del extremo izquierdo para estirar al máximo al alfil negro de e1.',
                    arrows: [{ from: 'a6', to: 'a8', brush: 'green' }],
                    highlightSquares: [{ square: 'a6', brush: 'green' }],
                  },
                  {
                    uci: 'e1f2',
                    caption:
                      'El alfil negro corre desesperadamente hacia la diagonal a7-g1 para frenar a7.',
                  },
                  {
                    uci: 'f5f6',
                    caption:
                      '¡f6! En cuanto el alfil se desvía al flanco de dama, el peón f avanza apoyado por nuestro rey: el alfil negro no puede cubrir dos frentes tan lejanos.',
                    arrows: [{ from: 'f6', to: 'f8', brush: 'green' }],
                    highlightSquares: [{ square: 'f6', brush: 'green' }],
                  },
                ],
              },
              {
                fen: '8/4k3/8/1P4P1/3K4/4B3/8/3b4 w - - 0 1',
                orientation: 'w',
                headline: 'La distancia crítica entre dos peones pasados',
                explanation:
                  'En finales de alfiles de distinto color, la separación entre tus peones pasados vale más que tener un tercer peón pegado. Cuando los peones están separados por 4 columnas (como b5 y g5), el rey atacante marcha hacia uno mientras el otro obliga al alfil enemigo a sacrificarse.',
                tip: 'Un peón pasado en la columna b y otro en la columna g son casi siempre imparables contra un solo alfil de distinto color.',
                arrows: [
                  { from: 'b5', to: 'b8', brush: 'green' },
                  { from: 'g5', to: 'g8', brush: 'green' },
                ],
                highlightSquares: [
                  { square: 'b5', brush: 'green' },
                  { square: 'g5', brush: 'green' },
                ],
              },
            ],
          },
          {
            id: 'eg-5-10-practice',
            sectionId: 'eg-sec-10-opposite-bishops-knight-vs-bishop',
            kind: 'practice',
            title: 'Práctica 1: Alfiles de distinto color',
            subtitle: 'Construye el bloqueo invulnerable y gana estirando al alfil rival',
            exercises: [
              {
                id: 'eg-5-10-p1',
                fen: '8/8/1k6/2p1b3/3p4/3B4/2K5/8 w - - 0 1',
                orientation: 'w',
                prompt:
                  'Juegas con Blancas con DOS peones de menos, pero los alfiles son de distinto color. Construye el bloqueo invulnerable en casillas claras en 2 jugadas.',
                steps: [
                  {
                    acceptedUcis: ['c2b3'],
                    opponentReplyUci: 'b6c6',
                    commonMistakes: {
                      c2d2: 'Rd2 cede el control de c4 y permite a las Negras avanzar con ventaja de espacio.',
                      d3f5: 'Alejar el alfil de d3-c4 permite a las Negras empujar ...c4+ y ...d3 rompiendo tu bloqueo.',
                    },
                    praise:
                      '¡Rb3! Activas tu rey hacia la casilla clara c4 mientras tu alfil bloquea d4 desde d3.',
                    whyNotHint:
                      'Acércate con tu rey a b3 rumbo a la casilla clara c4 para sellar el bloqueo.',
                    hintArrow: { from: 'c2', to: 'b3', brush: 'green' },
                  },
                  {
                    acceptedUcis: ['b3c4'],
                    commonMistakes: {
                      d3c4: 'Es mucho mejor instalar el REY en c4 (Rc4!) manteniendo tu alfil libre vigilando d3; así la fortaleza es totalmente inexpugnable.',
                      b3a4: 'Ra4 abandona c4 y permite a las Negras avanzar ...c4 rompiendo la muralla.',
                    },
                    praise:
                      '¡Rc4! Bloqueo perfecto en casillas claras (c4 y d3): el alfil negro de casillas oscuras no puede desalojarte jamás. ¡Tablas!',
                    whyNotHint:
                      'Instala tu rey en la casilla clara c4 frente al peón c5 para sellar la muralla.',
                    hintArrow: { from: 'b3', to: 'c4', brush: 'green' },
                  },
                ],
              },
              {
                id: 'eg-5-10-p2',
                fen: '8/4k3/8/2P4P/3K4/1b2B3/8/8 w - - 0 1',
                orientation: 'w',
                prompt:
                  'Tienes dos peones pasados muy separados (c5 y h5) con alfiles de distinto color. ¡Estira la defensa del alfil negro en 2 jugadas!',
                steps: [
                  {
                    acceptedUcis: ['h5h6'],
                    opponentReplyUci: 'b3g8',
                    commonMistakes: {
                      e3f4: 'Af4 no presiona de inmediato ninguno de los dos peones pasados: ¡empuja h6!',
                      d4e5: 'Re5 permite ...Ag8 bloqueando h7 antes de que lances los dos peones a la vez.',
                    },
                    praise:
                      '¡h6! Obligas al alfil negro a correr hasta g8 para frenar la coronación en h8.',
                    whyNotHint:
                      'Avanza el peón alejado de h5 a h6 para desviar al alfil negro hacia el extremo derecho.',
                    hintArrow: { from: 'h5', to: 'h6', brush: 'green' },
                  },
                  {
                    acceptedUcis: ['c5c6', 'd4e5'],
                    commonMistakes: {
                      h6h7: '¡Error! h7 permite ...Axh7 y pierdes gratis tu peón pasado de la columna h.',
                    },
                    praise:
                      '¡Imparable! Mientras el alfil negro está atado al peón h6 desde g8, tu peón c y tu rey deciden en el otro extremo.',
                    whyNotHint:
                      'Ahora que el alfil negro se desvió a g8 para frenar h6, avanza tu segundo peón pasado (c6) o tu rey (Re5).',
                    hintArrow: { from: 'c5', to: 'c6', brush: 'green' },
                  },
                ],
              },
              {
                id: 'eg-5-10-p3',
                fen: '4B3/8/3b4/4k3/1p4p1/8/3K4/8 b - - 0 1',
                orientation: 'b',
                prompt:
                  'Juegas con Negras y tienes dos peones pasados separados por 4 columnas (b4 y g4). Lanza el peón g y apoya el avance ganador con tu rey en 2 jugadas.',
                steps: [
                  {
                    acceptedUcis: ['g4g3'],
                    opponentReplyUci: 'e8c6',
                    commonMistakes: {
                      d6c5: 'No hace falta mover el alfil todavía: ¡empuja ...g3! para obligar al alfil blanco a tomar la gran diagonal a8-h1!',
                      b4b3: '...b3 permite Ac6-a4 frenando el peón b antes de estirar al alfil blanco con ...g3!.',
                    },
                    praise:
                      '¡g3! Obligas al alfil blanco a colocarse en c6 para vigilar g2-g1.',
                    whyNotHint:
                      'Empuja el peón de g4 a g3 para atar al alfil blanco a la gran diagonal.',
                    hintArrow: { from: 'g4', to: 'g3', brush: 'green' },
                  },
                  {
                    acceptedUcis: ['e5d4'],
                    commonMistakes: {
                      g3g2: '¡Error! ...g2 permite Axg2 y pierdes tu peón pasado gratis.',
                      e5f4: '...Rf4 se aleja del peón b: centraliza tu rey en la casilla oscura d4 rumbo a c3.',
                    },
                    praise:
                      '¡Rd4! Centralizas el rey por casillas oscuras rumbo a c3-b3 para escoltar el peón b mientras el alfil blanco está atado a g3.',
                    whyNotHint:
                      'Avanza tu rey hacia el flanco de dama (Rd4 -> Rc3) para apoyar el peón de b4.',
                    hintArrow: { from: 'e5', to: 'd4', brush: 'green' },
                  },
                ],
              },
            ],
          },
          {
            id: 'eg-5-10-theory-2',
            sectionId: 'eg-sec-10-opposite-bishops-knight-vs-bishop',
            kind: 'theory',
            title: 'Teoría 2: Caballo contra Alfil — Dominación y estructura',
            subtitle: 'La regla de las 3 casillas del Alfil y cuándo el Caballo aplasta al Alfil malo',
            theorySteps: [
              {
                fen: '8/6k1/8/n7/8/2K2B2/6P1/8 w - - 0 1',
                orientation: 'w',
                headline: 'El Alfil domina al Caballo en la banda: regla de las 3 casillas',
                explanation:
                  'El alfil tiene un truco geométrico letal contra un caballo en el borde del tablero: ¡si colocas tu alfil en la misma fila o columna a EXACTAMENTE 3 casillas de distancia (Ad5 frente a Ca5), el alfil controla los CUATRO saltos legales del caballo (b7, c6, c4, b3)! El caballo queda atrapado vivo.',
                tip: 'Alfil a 3 casillas de un caballo en la banda = dominación total de los 4 saltos del caballo.',
                arrows: [
                  { from: 'f3', to: 'd5', brush: 'green' },
                  { from: 'd5', to: 'b7', brush: 'blue' },
                  { from: 'd5', to: 'b3', brush: 'blue' },
                ],
                highlightSquares: [
                  { square: 'a5', brush: 'red' },
                  { square: 'd5', brush: 'green' },
                ],
                demoMoves: [
                  {
                    uci: 'f3d5',
                    caption:
                      '¡Ad5!! A 3 casillas de Ca5, el alfil quita b7, c6, c4 y b3: el caballo negro NO tiene ni un solo salto seguro.',
                    highlightSquares: [
                      { square: 'b7', brush: 'blue' },
                      { square: 'c6', brush: 'blue' },
                      { square: 'c4', brush: 'blue' },
                      { square: 'b3', brush: 'blue' },
                    ],
                  },
                  {
                    uci: 'g7f6',
                    caption: 'El rey negro corre intentando rescatar a su caballo atrapado.',
                  },
                  {
                    uci: 'c3b4',
                    caption:
                      '¡Rb4! Nuestro rey ataca al caballo paralizado: como todos sus saltos están cubiertos por Ad5, el caballo cae.',
                    arrows: [{ from: 'b4', to: 'a5', brush: 'green' }],
                    highlightSquares: [{ square: 'b4', brush: 'green' }],
                  },
                  {
                    uci: 'f6e5',
                    caption: 'El rey negro ataca el alfil, pero ya llega un tiempo tarde.',
                  },
                  {
                    uci: 'b4a5',
                    caption:
                      '¡Rxa5! Capturamos el caballo limpio y el peón g2 gana la partida con facilidad.',
                    highlightSquares: [{ square: 'a5', brush: 'green' }],
                  },
                ],
              },
              {
                fen: '8/5k2/p1p1b1p1/P1P1P1P1/1P3N2/5K2/8/8 w - - 0 1',
                orientation: 'w',
                headline: 'Caballo bueno contra Alfil malo: estructura cerrada',
                explanation:
                  '¿Cuándo aplasta el Caballo al Alfil? En posiciones CERRADAS donde los peones rivales están fijos en el color de su alfil (aquí a6, c6 y g6 en casillas claras bloquean al alfil claro Ae6). El caballo salta sobre las barreras y controla casillas de ambos colores mientras el rey blanco invade por las casillas oscuras.',
                tip: 'Con Caballo contra Alfil: cierra el centro, fija los peones enemigos en el color de su alfil y salta hacia las debilidades.',
                arrows: [
                  { from: 'f3', to: 'e4', brush: 'green' },
                  { from: 'f4', to: 'e6', brush: 'yellow' },
                ],
                highlightSquares: [
                  { square: 'e6', brush: 'red' },
                  { square: 'f4', brush: 'green' },
                  { square: 'a6', brush: 'red' },
                  { square: 'c6', brush: 'red' },
                ],
                demoMoves: [
                  {
                    uci: 'f3e4',
                    caption:
                      'Re4 centraliza el rey por las casillas oscuras hacia d4-c5 sin que el alfil claro pueda frenarlo.',
                    highlightSquares: [{ square: 'e4', brush: 'green' }],
                  },
                  {
                    uci: 'e6f5',
                    caption: 'El alfil negro intenta activarse dando un jaque temporal.',
                  },
                  {
                    uci: 'e4d4',
                    caption:
                      'Rd4 sigue imparable rumbo a c5 o e5: la combinación de Caballo + Rey activo desborda al alfil malo.',
                    arrows: [{ from: 'd4', to: 'c5', brush: 'green' }],
                  },
                ],
              },
              {
                fen: '8/p4pk1/8/8/8/4B3/P4PKP/6n1 w - - 0 1',
                orientation: 'w',
                headline: 'Guía rápida: ¿prefiero Alfil o Caballo en este final?',
                explanation:
                  'Elige el ALFIL cuando haya peones en AMBOS flancos y líneas abiertas: su largo alcance le permite defender un lado y atacar el otro en un solo tiempo. Elige el CABALLO cuando haya peones en un SOLO flanco, la estructura esté cerrada o el alfil rival choque contra sus propios peones fijos.',
                tip: 'Dos flancos abiertos = Alfil superior. Un flanco o centro cerrado = Caballo superior.',
                arrows: [
                  { from: 'e3', to: 'a7', brush: 'green' },
                  { from: 'e3', to: 'h6', brush: 'blue' },
                ],
                highlightSquares: [
                  { square: 'e3', brush: 'green' },
                  { square: 'g1', brush: 'red' },
                ],
              },
            ],
          },
          {
            id: 'eg-5-10-challenge',
            sectionId: 'eg-sec-10-opposite-bishops-knight-vs-bishop',
            kind: 'challenge',
            title: 'Desafío: Duelo de Alfil y Caballo',
            subtitle: 'Atrapa caballos en la banda, aplasta alfiles malos y domina alfiles opuestos',
            exercises: [
              {
                id: 'eg-5-10-c1',
                fen: '8/k7/8/7n/8/2B2K2/1P6/8 w - - 0 1',
                orientation: 'w',
                prompt:
                  'El caballo negro está en el borde (h5). Aplica la regla de las 3 casillas del alfil para dejarlo sin saltos y atraparlo en 2 jugadas.',
                steps: [
                  {
                    acceptedUcis: ['c3e5'],
                    opponentReplyUci: 'a7b6',
                    commonMistakes: {
                      f3g4: 'Si atacas el caballo antes de dominarlo, se escapa con Cg7 o Cf6!',
                      b2b4: 'Empujar el peón ahora deja escapar al caballo negro hacia el centro con Cf6.',
                    },
                    praise:
                      '¡Ae5!! A 3 casillas de Ch5 controlas g7, f6, f4 y g3: el caballo queda totalmente atrapado.',
                    whyNotHint:
                      'Coloca tu alfil en la misma quinta fila a 3 casillas del caballo (Ae5) para quitarle sus 4 saltos.',
                    hintArrow: { from: 'c3', to: 'e5', brush: 'green' },
                  },
                  {
                    acceptedUcis: ['f3g4'],
                    commonMistakes: {
                      b2b4: 'No retrases la captura: ¡tu rey en g4 ataca ya al caballo atrapado!',
                    },
                    praise:
                      '¡Rg4! El caballo negro no tiene ni una sola casilla segura y cae en la jugada siguiente.',
                    whyNotHint:
                      'Ataca directamente al caballo paralizado con tu rey (Rg4).',
                    hintArrow: { from: 'f3', to: 'g4', brush: 'green' },
                  },
                ],
              },
              {
                id: 'eg-5-10-c2',
                fen: '8/2k5/1p1b1p1p/1P1P1P1P/2N3P1/2K5/8/8 w - - 0 1',
                orientation: 'w',
                prompt:
                  'Caballo bueno contra Alfil malo: todos los peones negros están atascados en casillas oscuras. Activa tu rey por las casillas claras hacia el centro dominante (2 jugadas).',
                steps: [
                  {
                    acceptedUcis: ['c3d4'],
                    opponentReplyUci: 'd6c5',
                    commonMistakes: {
                      c4d6: 'Cambiar tu gran caballo por el alfil malo ahora deja a las Negras resistir más tiempo; ¡activar tu rey primero es mucho más aplastante!',
                      c3b3: 'Rb3 es demasiado pasiva: ¡tu rey debe invadir por las casillas claras centrales!',
                    },
                    praise:
                      '¡Rd4! Tu rey marcha por las casillas claras que el alfil negro de casillas oscuras no puede defender.',
                    whyNotHint:
                      'Avanza tu rey hacia el centro (Rd4) por las casillas claras.',
                    hintArrow: { from: 'c3', to: 'd4', brush: 'green' },
                  },
                  {
                    acceptedUcis: ['d4e4'],
                    commonMistakes: {
                      d4c3: 'No retrocedas a c3: avanza tu rey a e4 mirando hacia el flanco de rey y dominando el tablero.',
                      d4d3: 'Rd3 cede espacio en el centro; instala tu rey en la casilla clara dominante e4.',
                    },
                    praise:
                      '¡Re4! Dominación total de Caballo + Rey por casillas claras sobre el alfil malo negro.',
                    whyNotHint: 'Coloca tu rey en la casilla central dominante e4.',
                    hintArrow: { from: 'd4', to: 'e4', brush: 'green' },
                  },
                ],
              },
              {
                id: 'eg-5-10-c3',
                fen: '8/5k2/4b3/4P3/3B1P2/5K2/8/8 b - - 0 1',
                orientation: 'b',
                prompt:
                  'Alfiles de distinto color con dos peones de menos. ¡No dejes avanzar al rey blanco: ocupa de inmediato la casilla clara clave del bloqueo!',
                steps: [
                  {
                    acceptedUcis: ['e6f5', 'f7g6'],
                    commonMistakes: {
                      e6d5: 'Ad5+ permite Re3 y dejas que las Blancas empujen f5 ganando espacio decisivo.',
                      f7e7: 'Re7 cede f5 y permite que las Blancas avancen f4-f5 con peligro.',
                    },
                    praise:
                      '¡Perfecto! Bloqueas f5 en casillas claras: el alfil blanco de casillas oscuras jamás podrá expulsarte de la fortaleza.',
                    whyNotHint:
                      'Controla y bloquea inmediatamente la casilla clara f5 (con Af5 o Rg6).',
                    hintArrow: { from: 'e6', to: 'f5', brush: 'green' },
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
  // CAPÍTULO 6 — FINALES DE DAMA Y CONVERSIÓN MAESTRA
  // =========================================================================
  {
    number: 6,
    title: 'Finales de Dama y Conversión Maestra',
    levelLabel: 'Maestría',
    accentColor: '#E11D48',
    bannerGradient: 'from-[#BE123C] to-[#F43F5E]',
    sections: [
      // ---------------------------------------------------------------------
      // SECCIÓN 11 — Dama contra peón en séptima y jaque perpetuo
      // ---------------------------------------------------------------------
      {
        id: 'eg-sec-11-queen-vs-7th-perpetual',
        number: 11,
        chapterNumber: 6,
        title: 'Dama contra peón en séptima y jaque perpetuo',
        summary:
          'Domina la regla exacta de Dama contra peón en séptima (cuándo gana y cuándo ahoga), los contrajaques ganadores y el jaque perpetuo.',
        lessons: [
          {
            id: 'eg-6-11-theory',
            sectionId: 'eg-sec-11-queen-vs-7th-perpetual',
            kind: 'theory',
            title: 'Teoría 1: Dama contra peón en séptima fila',
            subtitle: 'El ciclo ganador contra peones b/d/e/g y las dos excepciones de tablas (a/c/f/h)',
            theorySteps: [
              {
                fen: '7K/8/8/8/2Q5/8/3p4/1k6 w - - 0 1',
                orientation: 'w',
                headline: 'Peones centrales (d/e) y de caballo (b/g): ¡La Dama GANA!',
                explanation:
                  'Contra un peón en séptima de las columnas b, d, e o g, la dama GANA incluso aunque tu rey esté en la otra punta del tablero (Rh8). El algoritmo es precioso: acosas con jaques hasta obligar al rey rival a bloquear SU PROPIO PEÓN en la casilla de coronación (d1), ¡y ese instante te regala un paso gratis para acercar tu rey!',
                tip: 'Algoritmo ganador: jaques en escalera -> obligar al rey enemigo a entrar en d1 -> ¡avanzar tu rey un paso gratis! Repetir hasta dar mate.',
                arrows: [
                  { from: 'c4', to: 'b3', brush: 'green' },
                  { from: 'h8', to: 'g7', brush: 'yellow' },
                ],
                highlightSquares: [
                  { square: 'd1', brush: 'red' },
                  { square: 'h8', brush: 'blue' },
                ],
                demoMoves: [
                  {
                    uci: 'c4b3',
                    caption:
                      '¡Db3+! Obligamos al rey negro a regresar hacia la columna d (si Ra1, Dc2 gana el peón al instante).',
                    highlightSquares: [{ square: 'b3', brush: 'green' }],
                  },
                  {
                    uci: 'b1c1',
                    caption: 'El rey negro defiende d2 intentando mantener libre d1.',
                  },
                  {
                    uci: 'b3c3',
                    caption:
                      '¡Dc3+! Jaque y ataque sobre d2: para no perder el peón, el rey negro debe bloquear su propia casilla de coronación.',
                    arrows: [
                      { from: 'c3', to: 'c1', brush: 'green' },
                      { from: 'c3', to: 'd2', brush: 'yellow' },
                    ],
                    highlightSquares: [{ square: 'c3', brush: 'green' }],
                  },
                  {
                    uci: 'c1d1',
                    caption:
                      'El rey negro entra forzado en d1 bloqueando su propio peón.',
                    highlightSquares: [{ square: 'd1', brush: 'red' }],
                  },
                  {
                    uci: 'h8g7',
                    caption:
                      '¡Rg7! TIEMPO GRATIS: como el peón de d2 está bloqueado por su rey, nuestro rey se acerca un paso. Repitiendo el ciclo ganaremos seguro.',
                    arrows: [{ from: 'g7', to: 'e4', brush: 'green' }],
                    highlightSquares: [{ square: 'g7', brush: 'green' }],
                  },
                ],
              },
              {
                fen: '7K/8/8/8/2Q5/8/2p5/1k6 w - - 0 1',
                orientation: 'w',
                headline: 'Peón de alfil (c/f): ¡TABLAS por el truco del ahogado!',
                explanation:
                  'Si el peón está en columna de ALFIL (c o f) y el rey atacante está lejos, la posición es TABLAS TEÓRICAS. Cuando la dama obliga al rey negro a decidir, el negro NO entra delante del peón en c1: ¡abandona el peón y salta a la esquina Ra1!! Si la dama captura Dxc2, es AHOGADO instantáneo.',
                tip: 'Memoriza el truco del peón c/f: cuando te obliguen a elegir entre c1 o a1, ¡salta a la esquina a1 dejando el peón c2 envenenado con ahogado!',
                arrows: [
                  { from: 'c4', to: 'b3', brush: 'yellow' },
                  { from: 'b1', to: 'a1', brush: 'green' },
                ],
                highlightSquares: [
                  { square: 'a1', brush: 'green' },
                  { square: 'c2', brush: 'yellow' },
                ],
                demoMoves: [
                  {
                    uci: 'c4b3',
                    caption:
                      'Db3+ intenta forzar Rc1 exactamente igual que contra un peón central...',
                  },
                  {
                    uci: 'b1a1',
                    caption:
                      '¡Ra1!! El truco salvador: las Negras dejan el peón de c2 gratis y se esconden en la esquina.',
                    highlightSquares: [{ square: 'a1', brush: 'green' }],
                  },
                  {
                    uci: 'b3c2',
                    caption:
                      '¡AHOGADO! Si la dama toma c2, el rey en a1 no tiene casillas legales. Y si no toma, las Negras siguen amenazando c1=D y el rey blanco nunca logra acercarse.',
                    highlightSquares: [
                      { square: 'a1', brush: 'red' },
                      { square: 'c2', brush: 'yellow' },
                    ],
                  },
                ],
              },
              {
                fen: '7K/8/8/8/2Q5/8/p7/1k6 w - - 0 1',
                orientation: 'w',
                headline: 'Peón de torre (a/h): ¡TABLAS en la esquina!',
                explanation:
                  'Contra un peón de TORRE (columna a o h) con el rey atacante lejos, también es TABLAS. Aunque logres meter al rey negro delante de su peón en a1, ¡ya queda sin ninguna casilla legal! En cuanto intentes gastar tu «tiempo gratis» acercando el rey (Rg7??), ¡es ahogado inmediato!',
                tip: 'Resumen de Dama vs. peón en 7.ª (rey lejos): columnas b, d, e, g = GANA la Dama. Columnas a, c, f, h = TABLAS por ahogado.',
                arrows: [{ from: 'c4', to: 'b3', brush: 'yellow' }],
                highlightSquares: [
                  { square: 'a2', brush: 'blue' },
                  { square: 'a1', brush: 'red' },
                ],
                demoMoves: [
                  {
                    uci: 'c4b3',
                    caption: 'Db3+ obliga al rey negro a meterse delante del peón en a1.',
                  },
                  {
                    uci: 'b1a1',
                    caption:
                      'El rey negro entra en a1... ¡pero ya no tiene ninguna casilla de escape libre!',
                    highlightSquares: [{ square: 'a1', brush: 'green' }],
                  },
                  {
                    uci: 'h8g7',
                    caption:
                      '¡Rg7?? provoca AHOGADO al instante! Por eso el rey blanco nunca puede acercarse: tablas teóricas.',
                    highlightSquares: [{ square: 'a1', brush: 'red' }],
                  },
                ],
              },
            ],
          },
          {
            id: 'eg-6-11-practice',
            sectionId: 'eg-sec-11-queen-vs-7th-perpetual',
            kind: 'practice',
            title: 'Práctica 1: Dama contra peón en séptima',
            subtitle: 'Ejecuta el ciclo ganador, aplica el truco del ahogado y remata con rey cerca',
            exercises: [
              {
                id: 'eg-6-11-p1',
                fen: 'K7/8/8/8/5Q2/8/4p3/6k1 w - - 0 1',
                orientation: 'w',
                prompt:
                  'Peón central en e2: la dama gana aunque tu rey esté en a8. Obliga al rey negro a bloquear e1 y gana tu primer paso gratis con el rey (3 jugadas).',
                steps: [
                  {
                    acceptedUcis: ['f4g3'],
                    opponentReplyUci: 'g1f1',
                    commonMistakes: {
                      a8b7: '¡Cuidado! Si mueves tu rey ahora, las Negras coronan e1=D de inmediato.',
                      f4e4: 'De4 permite Rf1 y pierdes la fuerza de acercarte dando jaque.',
                    },
                    praise:
                      '¡Dg3+! Acercas la dama con jaque obligando al rey a volver a f1.',
                    whyNotHint:
                      'Da jaque con tu dama en g3 para empujar al rey negro hacia su peón.',
                    hintArrow: { from: 'f4', to: 'g3', brush: 'green' },
                  },
                  {
                    acceptedUcis: ['g3f3'],
                    opponentReplyUci: 'f1e1',
                    commonMistakes: {
                      a8b7: '¡Todavía no! e2 aún podría coronar e1=D: primero obliga al rey negro a meterse en e1.',
                    },
                    praise:
                      '¡Df3+! Atacas e2 con jaque y obligas al rey negro a bloquear su propia casilla de coronación e1.',
                    whyNotHint:
                      'Da jaque en f3 atacando e2 para forzar Re1.',
                    hintArrow: { from: 'g3', to: 'f3', brush: 'green' },
                  },
                  {
                    acceptedUcis: ['a8b7', 'a8b8'],
                    commonMistakes: {
                      f3e3: 'De3+ deja escapar al rey de e1 sin haber aprovechado el tiempo gratis para acercar tu rey!',
                    },
                    praise:
                      '¡Rb7! Aprovechaste el tiempo gratis mientras Re1 bloquea su propio peón: repitiendo este ciclo ganarás fácil.',
                    whyNotHint:
                      'Ahora que el peón de e2 está bloqueado por su rey, ¡acerca tu rey un paso en diagonal (Rb7)!',
                    hintArrow: { from: 'a8', to: 'b7', brush: 'green' },
                  },
                ],
              },
              {
                id: 'eg-6-11-p2',
                fen: 'K7/8/8/8/8/6Q1/5p2/6k1 b - - 0 1',
                orientation: 'b',
                prompt:
                  '¡Tienes peón de ALFIL en f2! Usa el famoso truco del ahogado en la esquina para salvar las tablas contra la dama blanca (2 jugadas).',
                steps: [
                  {
                    acceptedUcis: ['g1h1'],
                    opponentReplyUci: 'g3h3',
                    commonMistakes: {
                      g1f1: '¡Error fatal! Si bloqueas tu propio peón en f1, le regalas al rey blanco un tiempo gratis (Rb7) y acabarás perdiendo.',
                    },
                    praise:
                      '¡Rh1!! Dejas el peón de f2 envenenado: si las Blancas juegan Dxf2, ¡quedas ahogado en h1!',
                    whyNotHint:
                      'NO bloquees f1: salta a la esquina h1 dejando f2 con trampa de ahogado.',
                    hintArrow: { from: 'g1', to: 'h1', brush: 'green' },
                  },
                  {
                    acceptedUcis: ['h1g1'],
                    praise:
                      '¡Rg1! Vuelves a amenazar f1=D: las Blancas jamás pueden acercar su rey sin permitir coronación. ¡Tablas!',
                    whyNotHint:
                      'Sal de h1 hacia g1 para volver a amenazar f1=D.',
                    hintArrow: { from: 'h1', to: 'g1', brush: 'green' },
                  },
                ],
              },
              {
                id: 'eg-6-11-p3',
                fen: '8/8/8/8/8/1Q2K3/2p5/k7 w - - 0 1',
                orientation: 'w',
                prompt:
                  '¡Excepción ganadora! Contra peón c2, cuando tu rey está CERCA (Re3), sí puedes ganar evitando los dos ahogados. Encuentra la secuencia exacta en 2 jugadas.',
                steps: [
                  {
                    acceptedUcis: ['b3a3'],
                    opponentReplyUci: 'a1b1',
                    commonMistakes: {
                      b3c2: '¡Ahogado! Capturar c2 ahoga inmediatamente al rey negro en a1.',
                      e3d2: '¡Trampa mortal de ahogado! Tras Rd2?? las Negras juegan c1=D+! y si Rxc1 queda AHOGADO.',
                    },
                    praise:
                      '¡Da3+! Sacas primero al rey negro de la esquina de ahogado hacia b1.',
                    whyNotHint:
                      'Da jaque primero en a3 para sacar al rey negro de a1 antes de acercar tu rey.',
                    hintArrow: { from: 'b3', to: 'a3', brush: 'green' },
                  },
                  {
                    acceptedUcis: ['e3d2'],
                    commonMistakes: {
                      a3b3: 'Db3+ permite Ra1 repitiendo: ahora que el rey negro está en b1, ¡acerca tu rey a d2!',
                    },
                    praise:
                      '¡Rd2!! Ahora si c1=D+, Dxc1+ Ra2 Dxc2+ gana limpiamente sin ningún ahogado.',
                    whyNotHint:
                      'Ahora que el rey negro salió de la esquina a b1, ataca c2 con tu rey (Rd2).',
                    hintArrow: { from: 'e3', to: 'd2', brush: 'green' },
                  },
                ],
              },
            ],
          },
          {
            id: 'eg-6-11-theory-2',
            sectionId: 'eg-sec-11-queen-vs-7th-perpetual',
            kind: 'theory',
            title: 'Teoría 2: Finales de Damas, contrajaques y perpetuo',
            subtitle: 'Fuerza el cambio ganador con un contrajaque y salva finales perdidos con perpetuo',
            theorySteps: [
              {
                fen: '8/4P3/3QK3/6k1/8/8/4q3/8 w - - 0 1',
                orientation: 'w',
                headline: 'El contrajaque (cross-check): forzar el cambio ganador',
                explanation:
                  'En finales de damas, escapar de los jaques eternos del rival parece imposible... ¡hasta que encuentras un CONTRAJAQUE! Aquí De2 da jaque a nuestro rey en e6, pero ¡De5+!! tapa el jaque negro y da jaque al rey de g5 AL MISMO TIEMPO, forzando el cambio de damas y coronando en la jugada siguiente.',
                tip: 'Cuando te acosen con jaques de dama, busca siempre una casilla donde tu dama tape el jaque y dé jaque al rey contrario a la vez.',
                arrows: [
                  { from: 'd6', to: 'e5', brush: 'green' },
                  { from: 'e5', to: 'g5', brush: 'yellow' },
                ],
                highlightSquares: [
                  { square: 'e5', brush: 'green' },
                  { square: 'e7', brush: 'blue' },
                ],
                demoMoves: [
                  {
                    uci: 'd6e5',
                    caption:
                      '¡De5+!! Contrajaque letal: interpone la dama ante De2+ y da jaque al rey negro en g5 simultáneamente.',
                    arrows: [{ from: 'e5', to: 'g5', brush: 'green' }],
                    highlightSquares: [{ square: 'e5', brush: 'green' }],
                  },
                  {
                    uci: 'e2e5',
                    caption: 'Forzada para no perder la dama gratis.',
                  },
                  {
                    uci: 'e6e5',
                    caption:
                      '¡Rxe5! El rey negro de g5 está fuera del cuadrado de e7 y el peón corona e8=D imparable.',
                    arrows: [{ from: 'e7', to: 'e8', brush: 'green' }],
                    highlightSquares: [{ square: 'e8', brush: 'green' }],
                  },
                ],
              },
              {
                fen: '7k/P5p1/7p/8/Q7/6q1/6P1/7K b - - 0 1',
                orientation: 'b',
                headline: 'El jaque perpetuo: salvar un final perdido',
                explanation:
                  'Las Blancas amenazan coronar en a8 en la siguiente jugada y parecen totalmente ganadas... ¡pero su rey en h1 está completamente desprotegido! En finales de damas, un rey sin escudo de peones regala jaque perpetuo casi siempre.',
                tip: 'Si vas a perder una carrera de coronación en un final de damas, busca inmediatamente jaques continuos sobre el rey rival expuesto.',
                arrows: [{ from: 'g3', to: 'e1', brush: 'green' }],
                highlightSquares: [
                  { square: 'h1', brush: 'red' },
                  { square: 'a7', brush: 'yellow' },
                ],
                demoMoves: [
                  {
                    uci: 'g3e1',
                    caption:
                      '¡De1+! Entramos en la primera fila explotando el rey expuesto en h1.',
                    arrows: [{ from: 'e1', to: 'h1', brush: 'green' }],
                    highlightSquares: [{ square: 'e1', brush: 'green' }],
                  },
                  {
                    uci: 'h1h2',
                    caption: 'Única casilla legal para el rey blanco.',
                  },
                  {
                    uci: 'e1e5',
                    caption:
                      '¡De5+! Si g3 sigue De2+ Rg1 De1+; si el rey vuelve a h1 repetimos sin fin.',
                    arrows: [{ from: 'e5', to: 'h2', brush: 'green' }],
                    highlightSquares: [{ square: 'e5', brush: 'green' }],
                  },
                  {
                    uci: 'h2h1',
                    caption: 'El rey blanco no tiene dónde esconderse.',
                  },
                  {
                    uci: 'e5e1',
                    caption:
                      '¡De1+! Jaque perpetuo imparable: aunque las Blancas tenían peón en séptima, el rey desprotegido salva las tablas.',
                    highlightSquares: [{ square: 'e1', brush: 'green' }],
                  },
                ],
              },
              {
                fen: '6k1/5p2/6p1/3Q4/2P5/8/6PP/4q1K1 w - - 0 1',
                orientation: 'w',
                headline: 'Las 3 leyes maestras de los finales de Damas',
                explanation:
                  '1) La centralización de la dama vale oro: desde el centro defiende a su rey y escolta su peón pasado a la vez. 2) Un peón pasado avanzado vale más que dos peones atrasados. 3) Antes de empujar tu peón, crea un refugio seguro para tu rey contra el jaque perpetuo.',
                tip: 'En finales de damas, la seguridad del rey y la distancia del peón pasado a la coronación importan más que contar peones.',
                arrows: [
                  { from: 'd5', to: 'a8', brush: 'blue' },
                  { from: 'd5', to: 'd1', brush: 'blue' },
                ],
                highlightSquares: [{ square: 'd5', brush: 'green' }],
              },
            ],
          },
          {
            id: 'eg-6-11-challenge',
            sectionId: 'eg-sec-11-queen-vs-7th-perpetual',
            kind: 'challenge',
            title: 'Desafío: Contrajaques, perpetuos y séptima fila',
            subtitle: 'Aplica técnicas de maestría en finales de damas en 2 jugadas exactas',
            exercises: [
              {
                id: 'eg-6-11-c1',
                fen: '8/3P4/3KQ3/1k6/8/8/3q4/8 w - - 0 1',
                orientation: 'w',
                prompt:
                  'La dama negra te da jaque en d2 intentando perpetuarte. ¡Encuentra el contrajaque ganador en 2 jugadas para coronar!',
                steps: [
                  {
                    acceptedUcis: ['e6d5'],
                    opponentReplyUci: 'd2d5',
                    commonMistakes: {
                      d6e5: 'Re5 deja que la dama negra siga acosándote con jaques infinitos (Dc3+/De3+).',
                      d6c7: 'Rc7 permite Dc3+ y pierdes la oportunidad de forzar el cambio de damas inmediato.',
                    },
                    praise:
                      '¡Dd5+!! Contrajaque magistral: tapas el jaque de Dd2 y das jaque a Rb5 al mismo tiempo.',
                    whyNotHint:
                      'Interpone tu dama en d5 tapando el jaque negro y dando jaque a Rb5 a la vez.',
                    hintArrow: { from: 'e6', to: 'd5', brush: 'green' },
                  },
                  {
                    acceptedUcis: ['d6d5'],
                    commonMistakes: {
                      d6c7: '¡No huyas del jaque! Captura la dama negra en d5 con tu rey para quedarte con el peón de d7 imparable.',
                    },
                    praise:
                      '¡Rxd5! El rey negro de b5 queda fuera de alcance y d8=D gana al instante.',
                    whyNotHint: 'Recaptura la dama negra en d5 con tu rey.',
                    hintArrow: { from: 'd6', to: 'd5', brush: 'green' },
                  },
                ],
              },
              {
                id: 'eg-6-11-c2',
                fen: 'k7/1p6/1Q6/7q/8/P7/1P5p/K7 w - - 0 1',
                orientation: 'w',
                prompt:
                  'Las Negras amenazan coronar ...h1=D en la siguiente jugada. ¡Encuentra el jaque perpetuo salvador con Blancas en 2 jugadas!',
                steps: [
                  {
                    acceptedUcis: ['b6d8'],
                    opponentReplyUci: 'a8a7',
                    commonMistakes: {
                      b6a6: '¡Error! Da6+ permite ...bxa6 y pierdes la dama de inmediato.',
                      b6b3: 'Db3 permite ...h1=D+ y pierdes al instante.',
                      b6c5: 'Dc5 permite ...Dxc5 o ...h1=D+ y la partida se acaba.',
                    },
                    praise:
                      '¡Dd8+! Atacas al rey negro desprotegido en la octava fila sin darle respiro.',
                    whyNotHint:
                      'Da jaque inmediatamente en la octava fila (Dd8+) explotando al rey en a8.',
                    hintArrow: { from: 'b6', to: 'd8', brush: 'green' },
                  },
                  {
                    acceptedUcis: ['d8d4'],
                    commonMistakes: {
                      d8a5: '¡Cuidado! Da5+ regala tu dama a la dama negra de h5 con ...Dxa5.',
                      d8b6: '¡Error! Db6+ permite ...Rxb6 y pierdes la dama.',
                    },
                    praise:
                      '¡Dd4+! Si ...Ra8 sigue Dd8+, y si ...b6 sigue Dd7+ Rb8 Dd8+: ¡jaque perpetuo imparable!',
                    whyNotHint:
                      'Da jaque en la diagonal g1-a7 (Dd4+) evitando la quinta fila controlada por Dh5.',
                    hintArrow: { from: 'd8', to: 'd4', brush: 'green' },
                  },
                ],
              },
              {
                id: 'eg-6-11-c3',
                fen: '7K/8/8/8/3Q4/8/1p6/2k5 w - - 0 1',
                orientation: 'w',
                prompt:
                  'Dama contra peón de CABALLO en b2: ¡la dama GANA! Obliga al rey negro a bloquear su peón en b1 y gana un paso gratis con tu rey (2 jugadas).',
                steps: [
                  {
                    acceptedUcis: ['d4c3'],
                    opponentReplyUci: 'c1b1',
                    commonMistakes: {
                      h8g7: 'Si mueves el rey antes de bloquear b1, las Negras coronan b1=D de inmediato.',
                      d4b4: 'Db4 deja escapar al rey a c2; Dc3+ obliga directamente a Rb1.',
                    },
                    praise:
                      '¡Dc3+! Atacas b2 con jaque y obligas al rey negro a entrar en b1 bloqueando su propio peón.',
                    whyNotHint:
                      'Da jaque en c3 atacando el peón de b2 para forzar Rb1.',
                    hintArrow: { from: 'd4', to: 'c3', brush: 'green' },
                  },
                  {
                    acceptedUcis: ['h8g7', 'h8g8'],
                    commonMistakes: {
                      c3b3: 'Db3 libera al rey negro de b1 sin haber acercado tu rey en el tiempo gratis!',
                    },
                    praise:
                      '¡Tiempo gratis ganado! Mientras el rey negro bloquea b1, tu rey se acerca paso a paso hasta dar mate.',
                    whyNotHint:
                      'Aprovecha que b2 está bloqueado por su propio rey y acerca tu rey un paso hacia el centro.',
                    hintArrow: { from: 'h8', to: 'g7', brush: 'green' },
                  },
                ],
              },
            ],
          },
        ],
      },

      // ---------------------------------------------------------------------
      // SECCIÓN 12 — Principio de dos debilidades y técnica contra fortalezas
      // ---------------------------------------------------------------------
      {
        id: 'eg-sec-12-two-weaknesses-fortresses',
        number: 12,
        chapterNumber: 6,
        title: 'Principio de dos debilidades y técnica contra fortalezas',
        summary:
          'Aplica la ley suprema de la conversión magistral (abrir un segundo frente), construye fortalezas reales y demuele falsas fortalezas.',
        lessons: [
          {
            id: 'eg-6-12-theory',
            sectionId: 'eg-sec-12-two-weaknesses-fortresses',
            kind: 'theory',
            title: 'Teoría 1: El Principio de las Dos Debilidades',
            subtitle: 'Por qué una debilidad suele resistir y cómo quebrar la defensa abriendo un segundo frente',
            theorySteps: [
              {
                fen: '2r3k1/p4pp1/7p/1P6/7P/6P1/5PK1/R7 w - - 0 1',
                orientation: 'w',
                headline: 'Por qué necesitas una SEGUNDA debilidad para ganar',
                explanation:
                  'En finales técnicos, un defensor bien coordinado casi siempre logra sostener UNA sola debilidad (por ejemplo, un peón aislado o un peón pasado). La regla de los Grandes Maestros es el «Principio de las Dos Debilidades»: atas al rival a su primera debilidad en un flanco y entonces abres un SEGUNDO frente en el flanco opuesto para sobrecargarlo.',
                tip: 'Una debilidad ata al rival; dos debilidades en flancos opuestos rompen su defensa por sobrecarga.',
                arrows: [
                  { from: 'a1', to: 'a7', brush: 'green' },
                  { from: 'b5', to: 'b7', brush: 'yellow' },
                ],
                highlightSquares: [
                  { square: 'a7', brush: 'red' },
                  { square: 'f7', brush: 'yellow' },
                ],
                demoMoves: [
                  {
                    uci: 'a1a7',
                    caption:
                      '¡Txa7! Conquistamos la séptima fila creando presión simultánea sobre el peón pasado b5 y sobre el flanco de rey (f7).',
                    arrows: [
                      { from: 'a7', to: 'f7', brush: 'green' },
                      { from: 'b5', to: 'b8', brush: 'yellow' },
                    ],
                    highlightSquares: [{ square: 'a7', brush: 'green' }],
                  },
                  {
                    uci: 'c8c3',
                    caption: 'La torre negra intenta generar contrajuego lateral.',
                  },
                  {
                    uci: 'b5b6',
                    caption:
                      '¡b6! El peón pasado ata la torre negra al flanco de dama mientras nuestra torre en a7 amenaza el flanco de rey.',
                    highlightSquares: [{ square: 'b6', brush: 'green' }],
                  },
                  {
                    uci: 'c3b3',
                    caption: 'Las Negras se ven forzadas a vigilar el peón b.',
                  },
                  {
                    uci: 'b6b7',
                    caption:
                      '¡b7! Ahora la torre negra está atada para siempre en la columna b y nuestro rey + peones del flanco de rey abrirán el segundo frente ganador.',
                    arrows: [{ from: 'g2', to: 'h3', brush: 'blue' }],
                    highlightSquares: [{ square: 'b7', brush: 'green' }],
                  },
                ],
              },
              {
                fen: '8/1p1b2k1/p4pp1/P6p/7P/3B1PP1/5K2/8 w - - 0 1',
                orientation: 'w',
                headline: 'El arte de «no tener prisa» (Do not hurry)',
                explanation:
                  'Uno de los secretos de Magnus Carlsen y Anatoli Kárpov en finales superiores es el principio de «no tener prisa»: cuando tu rival está atado a una debilidad pasiva (aquí a6 y b7 fijos en casillas claras), mejora primero TODAS tus piezas al máximo (centraliza el rey a e3-d4, coloca el alfil en su mejor diagonal) antes de lanzar la ruptura definitiva.',
                tip: 'Si tu oponente no tiene contrajuego, NO te precipites: mejora tu rey y tus piezas hasta la perfección antes de abrir el segundo frente.',
                arrows: [
                  { from: 'f2', to: 'e3', brush: 'green' },
                  { from: 'e3', to: 'd4', brush: 'yellow' },
                ],
                highlightSquares: [
                  { square: 'a6', brush: 'red' },
                  { square: 'b7', brush: 'red' },
                  { square: 'e3', brush: 'green' },
                ],
                demoMoves: [
                  {
                    uci: 'f2e3',
                    caption:
                      'Re3 centraliza el rey con calma antes de comprometer los peones del flanco de rey.',
                    highlightSquares: [{ square: 'e3', brush: 'green' }],
                  },
                  {
                    uci: 'g7f7',
                    caption: 'El rey negro intenta acercarse al centro para sostener sus debilidades.',
                  },
                  {
                    uci: 'e3d4',
                    caption:
                      '¡Rd4! El rey blanco domina el centro mirando tanto hacia c5 (debilidad 1) como hacia el flanco de rey (debilidad 2).',
                    arrows: [
                      { from: 'd4', to: 'c5', brush: 'green' },
                      { from: 'd3', to: 'e4', brush: 'yellow' },
                    ],
                    highlightSquares: [{ square: 'd4', brush: 'green' }],
                  },
                ],
              },
              {
                fen: '8/5k2/p4pp1/P6p/7P/4B1P1/5PK1/4b3 w - - 0 1',
                orientation: 'w',
                headline: 'Fórmula completa de la conversión magistral',
                explanation:
                  'Para convertir una ventaja estratégica en victoria segura sigue siempre estos 4 pasos: 1) Neutraliza todo contrajuego del rival, 2) Mejora tu rey a la mejor casilla posible, 3) Ata las piezas rivales a la primera debilidad, 4) Abre una segunda debilidad en el flanco opuesto para quebrar la resistencia.',
                tip: 'La técnica de finales no es magia: es paciencia, rey activo, cero contrajuego y dos debilidades.',
                arrows: [
                  { from: 'e3', to: 'b6', brush: 'green' },
                  { from: 'g2', to: 'f3', brush: 'blue' },
                ],
                highlightSquares: [
                  { square: 'a6', brush: 'red' },
                  { square: 'f6', brush: 'yellow' },
                ],
              },
            ],
          },
          {
            id: 'eg-6-12-practice',
            sectionId: 'eg-sec-12-two-weaknesses-fortresses',
            kind: 'practice',
            title: 'Práctica 1: Convierte con dos debilidades',
            subtitle: 'Invasión en séptima, centralización paciente y presión en dos flancos',
            exercises: [
              {
                id: 'eg-6-12-p1',
                fen: '1k3r2/1pp4p/p7/6P1/P7/1P6/1KP5/7R w - - 0 1',
                orientation: 'w',
                prompt:
                  'Aplica el principio de las dos debilidades en el flanco de rey: invade la séptima fila capturando h7 y luego lanza tu peón pasado para atar a la torre negra (2 jugadas).',
                steps: [
                  {
                    acceptedUcis: ['h1h7'],
                    opponentReplyUci: 'f8f5',
                    commonMistakes: {
                      g5g6: 'Si empujas g6 antes de tomar h7, las Negras juegan ...Tg8 atacando g6 y manteniéndose más activas.',
                      b2c3: 'Activar el rey ahora permite ...Tf5 atacando g5 y complicando la técnica.',
                    },
                    praise:
                      '¡Txh7! Tomas la séptima fila presionando el flanco de dama negro mientras preparas el avance de g5.',
                    whyNotHint:
                      'Captura el peón de h7 invadiendo la séptima fila con tu torre.',
                    hintArrow: { from: 'h1', to: 'h7', brush: 'green' },
                  },
                  {
                    acceptedUcis: ['g5g6'],
                    commonMistakes: {
                      h7h8: 'No abandones la séptima fila ni dejes caer g5: empuja g6 para crear la segunda amenaza decisiva.',
                      h7g7: 'Tg7 cede la séptima fila y es más pasiva que lanzar de inmediato tu peón pasado con g6!.',
                    },
                    praise:
                      '¡g6! Ahora la torre negra queda atada al peón pasado del flanco de rey mientras tu torre en h7 domina la séptima fila.',
                    whyNotHint:
                      'Avanza tu peón pasado a g6 para escapar de Tf5 y atar definitivamente a la torre negra.',
                    hintArrow: { from: 'g5', to: 'g6', brush: 'green' },
                  },
                ],
              },
              {
                id: 'eg-6-12-p2',
                fen: '8/1k2b1p1/1pp4p/p6P/P7/1PP1B3/2K5/8 w - - 0 1',
                orientation: 'w',
                prompt:
                  'Las debilidades negras en h6 y g7 ya están fijas. Aplica «no tengas prisa»: centraliza tu rey hacia e4 antes de abrir el segundo frente (2 jugadas).',
                steps: [
                  {
                    acceptedUcis: ['c2d3'],
                    opponentReplyUci: 'b7c7',
                    commonMistakes: {
                      b3b4: 'Abrir b4 precipitadamente antes de activar tu rey da contrajuego innecesario a las Negras tras ...axb4.',
                      c3c4: 'c4 debilita tus casillas centrales antes de centralizar el rey.',
                    },
                    praise:
                      '¡Rd3! Mejoras primero a tu rey con paciencia de Gran Maestro.',
                    whyNotHint:
                      'Activa tu rey hacia el centro (Rd3) antes de tocar los peones.',
                    hintArrow: { from: 'c2', to: 'd3', brush: 'green' },
                  },
                  {
                    acceptedUcis: ['d3e4'],
                    commonMistakes: {
                      d3c4: 'Rc4 permite ...b5+! dando contrajuego en el flanco de dama; Re4 domina el centro mirando hacia f5.',
                      c3c4: 'Todavía no toques los peones: completa primero la centralización de tu rey en e4.',
                    },
                    praise:
                      '¡Re4! Rey perfectamente centralizado amenazando invadir por f5 y ambos flancos a la vez.',
                    whyNotHint:
                      'Lleva tu rey a la casilla central e4 mirando hacia f5 y el centro.',
                    hintArrow: { from: 'd3', to: 'e4', brush: 'green' },
                  },
                ],
              },
              {
                id: 'eg-6-12-p3',
                fen: '3r2k1/p4ppp/8/1P6/8/6P1/5PKP/R7 w - - 0 1',
                orientation: 'w',
                prompt:
                  'Tu peón b5 amenaza crear un segundo frente mientras a7 está indefenso. ¡Captura con actividad en séptima fila y consolida tu ventaja (2 jugadas)!',
                steps: [
                  {
                    acceptedUcis: ['a1a7'],
                    opponentReplyUci: 'd8b8',
                    commonMistakes: {
                      b5b6: 'b6 permite axb6 y pierdes tu peón pasado alejado sin necesidad.',
                    },
                    praise:
                      '¡Txa7! Tu torre entra en séptima y tu peón b5 queda pasado y listo para atar a la torre negra.',
                    whyNotHint:
                      'Captura el peón de a7 con tu torre para invadir la séptima fila.',
                    hintArrow: { from: 'a1', to: 'a7', brush: 'green' },
                  },
                  {
                    acceptedUcis: ['a7a5'],
                    commonMistakes: {
                      b5b6: 'b6 permite Txb6! (la torre negra atacaba b5 y b6). Defiende b5 lateralmente con Ta5.',
                    },
                    praise:
                      '¡Ta5! Defiendes b5 activamente manteniendo atada a la torre negra mientras tu rey se activa hacia el centro.',
                    whyNotHint:
                      'Defiende tu peón pasado de b5 con tu torre desde el costado (Ta5).',
                    hintArrow: { from: 'a7', to: 'a5', brush: 'green' },
                  },
                ],
              },
            ],
          },
          {
            id: 'eg-6-12-theory-2',
            sectionId: 'eg-sec-12-two-weaknesses-fortresses',
            kind: 'theory',
            title: 'Teoría 2: Fortalezas — Construirlas y Derribarlas',
            subtitle: 'La muralla Torre + Peón contra Dama y el sacrificio posicional que rompe falsas fortalezas',
            theorySteps: [
              {
                fen: '8/6k1/6p1/8/5r2/4Q3/6K1/8 b - - 0 1',
                orientation: 'b',
                headline: 'La Fortaleza Torre + Peón contra Dama (5.ª/6.ª fila)',
                explanation:
                  'Aunque estés con Torre y Peón frente a una Dama, puedes construir una FORTALEZA inexpugnable! El secreto es colocar tu torre en la 5.ª fila PROTEGIDA por tu peón (Tf5!), y tu rey justo detrás defendiendo el peón (Rg7/Rf7/Rh7). La torre corta el paso al rey blanco por la quinta fila y la dama sola jamás puede romper el triángulo.',
                tip: 'Fortaleza de Torre + Peón contra Dama: mantén SIEMPRE la torre protegida por el peón cortando al rey rival, y no separes jamás al rey del peón.',
                arrows: [
                  { from: 'f4', to: 'f5', brush: 'green' },
                  { from: 'g6', to: 'f5', brush: 'blue' },
                ],
                highlightSquares: [
                  { square: 'f5', brush: 'green' },
                  { square: 'g6', brush: 'blue' },
                  { square: 'g7', brush: 'blue' },
                ],
                demoMoves: [
                  {
                    uci: 'f4f5',
                    caption:
                      '¡Tf5! La torre se coloca bajo la protección del peón de g6 y levanta una barrera infranqueable en la quinta fila.',
                    arrows: [{ from: 'f5', to: 'a5', brush: 'blue' }],
                    highlightSquares: [{ square: 'f5', brush: 'green' }],
                  },
                  {
                    uci: 'e3d3',
                    caption: 'La dama blanca maniobra buscando una casilla de entrada contra la fortaleza.',
                  },
                  {
                    uci: 'g7h7',
                    caption:
                      'El rey negro permanece pegado al peón de g6: mientras el triángulo Rey-Peón-Torre siga unido, las Blancas no progresan.',
                    highlightSquares: [{ square: 'h7', brush: 'green' }],
                  },
                  {
                    uci: 'g2g3',
                    caption: 'El rey blanco no puede cruzar la quinta fila vigilada por Tf5.',
                  },
                  {
                    uci: 'h7g7',
                    caption:
                      'El negro oscila con total tranquilidad defendiendo g6: ¡fortaleza teórica de tablas contra la Dama!',
                    highlightSquares: [{ square: 'g7', brush: 'green' }],
                  },
                ],
              },
              {
                fen: '8/5k2/p3p3/Pp1pPb2/1P1P4/4K3/8/5R2 w - - 0 1',
                orientation: 'w',
                headline: 'Derribar una falsa fortaleza: el sacrificio de calidad',
                explanation:
                  'A veces el oponente cree haber montado una fortaleza impenetrable con un alfil bloqueando un tablero completamente cerrado donde tu torre no tiene ninguna columna abierta. ¡No te conformes con tablas! Comprueba si devolver la calidad (¡Txf5!!) destruye su bloqueo y entra en un final de peones trivialmente ganado.',
                tip: 'Contra una aparente fortaleza con peones bloqueados, calcula siempre devolver tu torre por el alfil defensor para entrar en un final de peones ganador.',
                arrows: [
                  { from: 'f1', to: 'f5', brush: 'green' },
                  { from: 'e3', to: 'f4', brush: 'yellow' },
                ],
                highlightSquares: [
                  { square: 'f5', brush: 'red' },
                  { square: 'e5', brush: 'green' },
                ],
                demoMoves: [
                  {
                    uci: 'f1f5',
                    caption:
                      '¡Txf5!! Sacrificio posicional de calidad: como todas las columnas estaban cerradas, eliminamos al único guardián de las casillas oscuras.',
                    highlightSquares: [{ square: 'f5', brush: 'green' }],
                  },
                  {
                    uci: 'e6f5',
                    caption: 'Única captura posible para no quedar con pieza limpia de menos.',
                  },
                  {
                    uci: 'e3f4',
                    caption:
                      '¡Rf4! Ahora el rey blanco entra como un cuchillo en mantequilla hacia g5, captura f5 y corona el peón de e5.',
                    arrows: [{ from: 'f4', to: 'g5', brush: 'green' }],
                    highlightSquares: [{ square: 'f4', brush: 'green' }],
                  },
                  {
                    uci: 'f7e6',
                    caption: 'El rey negro intenta aferrarse a la defensa de f5.',
                  },
                  {
                    uci: 'f4g5',
                    caption:
                      '¡Rg5! El peón de f5 cae en zugzwang (o tras f4 Rxf4) y el peón pasado e5 gana al instante.',
                    arrows: [{ from: 'e5', to: 'e8', brush: 'green' }],
                    highlightSquares: [{ square: 'g5', brush: 'green' }],
                  },
                ],
              },
              {
                fen: '7k/8/6KP/8/8/5B2/8/8 w - - 0 1',
                orientation: 'w',
                headline: 'Las 3 fortalezas reales que todo jugador debe reconocer',
                explanation:
                  'Antes de sacrificar material o buscar victorias inexistentes, graba en tu memoria las 3 grandes fortalezas reales del ajedrez de torneo: 1) Peón de torre (a/h) + alfil del color contrario a la esquina, 2) Alfiles de distinto color bloqueados en el color del defensor, y 3) Torre + Peón en 5.ª/6.ª fila contra Dama con el rey defendiendo el peón.',
                tip: 'Conocer las fortalezas reales te salva medio punto cuando defiendes y te impide caer en ellas cuando atacas.',
                highlightSquares: [
                  { square: 'h8', brush: 'green' },
                  { square: 'f3', brush: 'blue' },
                ],
              },
            ],
          },
          {
            id: 'eg-6-12-challenge',
            sectionId: 'eg-sec-12-two-weaknesses-fortresses',
            kind: 'challenge',
            title: 'Desafío Final: Fortalezas y Conversión de Maestro',
            subtitle: 'Construye fortalezas impenetrables, derriba bloqueos y gana con dos debilidades',
            exercises: [
              {
                id: 'eg-6-12-c1',
                fen: '8/1k6/3q4/2R5/8/1P6/1K6/8 w - - 0 1',
                orientation: 'w',
                prompt:
                  'Defiendes Torre y Peón contra Dama con Blancas en el flanco de dama. ¡Construye y mantén la fortaleza impenetrable de la cuarta fila en 2 jugadas exactas!',
                steps: [
                  {
                    acceptedUcis: ['c5c4'],
                    opponentReplyUci: 'd6d2',
                    commonMistakes: {
                      c5b5: '¡Error grave! Alejar la torre de la protección de b3 permite al rey negro cruzar la cuarta fila o atacar tu torre con dobles de dama.',
                      b2c2: 'Si no bajas primero Tc4, las Negras juegan ...Dd4 o ...Dh2+ impidiéndote montar el muro en la cuarta fila.',
                    },
                    praise:
                      '¡Tc4! Tu torre queda protegida por b3 y corta al rey negro en la cuarta fila.',
                    whyNotHint:
                      'Coloca tu torre en la cuarta fila protegida por tu peón de b3 (Tc4).',
                    hintArrow: { from: 'c5', to: 'c4', brush: 'green' },
                  },
                  {
                    acceptedUcis: ['b2a3'],
                    commonMistakes: {
                      c4c2: '¡No desarmes tu fortaleza! Si tapas con Tc2 dejas de cortar la cuarta fila y permites que el rey negro invada.',
                      b2b1: 'Si retrocedes a b1 dejas sin defensa tu peón de b3: ¡mantén el rey pegado a b3 en a3!',
                      b2a1: 'Ra1 abandona la defensa de b3; mantén el triángulo Rey-Peón-Torre unido jugando Ra3!.',
                    },
                    praise:
                      '¡Ra3! Mantienes unido el triángulo Rey-Peón-Torre sin mover tu torre de c4: fortaleza invulnerable.',
                    whyNotHint:
                      'Mueve el rey a a3 manteniéndolo pegado a la defensa de b3 sin tocar tu torre de c4.',
                    hintArrow: { from: 'b2', to: 'a3', brush: 'green' },
                  },
                ],
              },
              {
                id: 'eg-6-12-c2',
                fen: '8/2k5/3p3p/2bPp1pP/4P1P1/3K4/8/2R5 w - - 0 1',
                orientation: 'w',
                prompt:
                  'Todas las columnas están cerradas y las Negras creen tener una fortaleza con su alfil en c5. ¡Demuele la falsa fortaleza en 2 jugadas!',
                steps: [
                  {
                    acceptedUcis: ['c1c5'],
                    opponentReplyUci: 'd6c5',
                    commonMistakes: {
                      c1a1: 'Buscar columnas inexistentes no rompe nada: el tablero está sellado y tu rey necesita entrar por c4-b5.',
                      d3c3: 'Rc3 bloquea tu propia columna c y deja vivo al alfil negro vigilando todas las entradas.',
                    },
                    praise:
                      '¡Txc5!! Brillante sacrificio posicional de calidad que demuele la fortaleza negra.',
                    whyNotHint:
                      'Sacrifica tu torre por el alfil bloqueador de c5 (Txc5!!) para entrar en un final de peones ganado.',
                    hintArrow: { from: 'c1', to: 'c5', brush: 'green' },
                  },
                  {
                    acceptedUcis: ['d3c4'],
                    commonMistakes: {
                      d3c3: 'Rc3 es demasiado lenta: ¡Rc4 ataca directamente c5 y amenaza invadir por b5 ganando de inmediato!',
                    },
                    praise:
                      '¡Rc4! Tras ...Rd6 Rb5 el peón c5 cae en zugzwang y tu peón pasado d5 corona sin oposición. ¡Conversión de Gran Maestro!',
                    whyNotHint:
                      'Avanza tu rey a c4 para atacar c5 e invadir por b5.',
                    hintArrow: { from: 'd3', to: 'c4', brush: 'green' },
                  },
                ],
              },
              {
                id: 'eg-6-12-c3',
                fen: '8/5k2/4pbp1/3pP1P1/3P4/4K3/8/5R2 w - - 0 1',
                orientation: 'w',
                prompt:
                  '¡Remate de Gran Maestro! El alfil negro bloquea el centro, pero está clavado contra su rey en la columna f. Aprovecha la sobrecarga en 2 jugadas.',
                steps: [
                  {
                    acceptedUcis: ['e5f6', 'f1f6'],
                    opponentReplyUci: 'f7e8',
                    commonMistakes: {
                      g5f6: 'gxf6 también captura, pero exf6! conserva un peón pasado protegido por g5 creando dos frentes ganadores.',
                      e3f4: 'No hace falta esperar: ¡el alfil de f6 está clavado contra el rey de f7!',
                    },
                    praise:
                      '¡Golpe ganador! Aprovechas la clavada en la columna f para ganar pieza limpia y destruir la defensa negra.',
                    whyNotHint:
                      'Captura el alfil negro clavado en f6 (exf6 o Txf6+).',
                    hintArrow: { from: 'e5', to: 'f6', brush: 'green' },
                  },
                  {
                    acceptedUcis: ['e3f4'],
                    commonMistakes: {
                      e3d2: 'No retrocedas el rey: ¡actívalo hacia f4-e5 para rematar la partida!',
                    },
                    praise:
                      '¡Dominación magistral! Has completado todo el Curso de Finales desde mates básicos hasta conversión de torneo.',
                    whyNotHint:
                      'Activa tu rey hacia f4 rumbo a e5 para rematar con tu pieza de ventaja.',
                    hintArrow: { from: 'e3', to: 'f4', brush: 'green' },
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

export const ALL_ENDGAME_SECTIONS: FundamentalSection[] = ENDGAME_CHAPTERS.flatMap(
  (ch) => ch.sections,
);

export const ALL_ENDGAME_LESSONS: FundamentalLesson[] = ALL_ENDGAME_SECTIONS.flatMap(
  (sec) => sec.lessons,
);

export function getEndgameProgressChunkId(lessonId: string): string {
  return `eg:${lessonId}`;
}
