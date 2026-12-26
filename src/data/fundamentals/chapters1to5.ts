import type { FundamentalChapter } from '../../types/fundamentals';

/**
 * Capítulos 1 al 5 del curso completo de Fundamentos (estilo Lotus Chess):
 * Cap. 1: Las piezas y sus movimientos (Torre/Alfil/Dama · Caballo/Rey/Peón)
 * Cap. 2: Reglas esenciales y fin de la partida (Jugadas especiales · Jaque/Mate/Ahogado)
 * Cap. 3: Material y cambios de piezas (Comprender el material · Cambio de piezas)
 * Cap. 4: Mates sencillos y coronaciones (Mates básicos · Mate con Dama/Torre y Coronaciones)
 * Cap. 5: Motivos tácticos esenciales (Horquilla y Clavada · Rayos X, Enfilada y Descubierta)
 *
 * TODOS los FEN y jugadas UCI están verificados determinísticamente por chess.js.
 */
export const FUNDAMENTALS_CHAPTERS_1_TO_5: FundamentalChapter[] = [
  // =========================================================================
  // CAPÍTULO 1 — LAS PIEZAS Y SUS MOVIMIENTOS
  // =========================================================================
  {
    number: 1,
    title: 'Las piezas y sus movimientos',
    levelLabel: 'Básico',
    accentColor: '#32B86C',
    bannerGradient: 'from-[#28A85F] to-[#42C978]',
    sections: [
      {
        id: 'sec-1-rook-bishop-queen',
        number: 1,
        chapterNumber: 1,
        title: 'Torre, alfil y dama',
        summary: 'Aprende a dominar columnas, filas y diagonales con las piezas de largo alcance.',
        lessons: [
          {
            id: 'f-1-1-theory',
            sectionId: 'sec-1-rook-bishop-queen',
            kind: 'theory',
            title: 'Líneas rectas y diagonales',
            subtitle: 'Cómo se mueven la torre, el alfil y la dama',
            theorySteps: [
              {
                fen: '4k3/8/8/8/3R4/8/8/4K3 w - - 0 1',
                orientation: 'w',
                headline: 'La Torre: dueña de filas y columnas',
                explanation:
                  'La torre avanza en línea recta tantas casillas libres como quiera, hacia delante, atrás o los lados. Desde una casilla central como d4 controla 14 casillas a la vez.',
                tip: 'Las torres brillan en columnas abiertas sin peones en medio.',
                arrows: [
                  { from: 'd4', to: 'd8', brush: 'green' },
                  { from: 'd4', to: 'd1', brush: 'green' },
                  { from: 'd4', to: 'a4', brush: 'green' },
                  { from: 'd4', to: 'h4', brush: 'green' },
                ],
                highlightSquares: [{ square: 'd4', brush: 'blue' }],
              },
              {
                fen: '4k3/8/8/8/3B4/8/8/4K3 w - - 0 1',
                orientation: 'w',
                headline: 'El Alfil: especialista en diagonales',
                explanation:
                  'El alfil se desplaza en diagonal y permanece toda la partida sobre casillas del mismo color (en este ejemplo, casillas oscuras). Por eso tener los dos alfiles juntos es tan fuerte: cubren ambos colores.',
                tip: 'Un alfil centralizado controla dos diagonales enteras de lado a lado.',
                arrows: [
                  { from: 'd4', to: 'a7', brush: 'green' },
                  { from: 'd4', to: 'h8', brush: 'green' },
                  { from: 'd4', to: 'a1', brush: 'green' },
                  { from: 'd4', to: 'g1', brush: 'green' },
                ],
                highlightSquares: [{ square: 'd4', brush: 'yellow' }],
              },
              {
                fen: '4k3/8/8/8/3Q4/8/8/4K3 w - - 0 1',
                orientation: 'w',
                headline: 'La Dama: la fuerza combinada',
                explanation:
                  'La dama combina el poder de la torre y del alfil: mueve en línea recta y en diagonal cualquier distancia libre. Es la pieza más poderosa del tablero (9 puntos), pero debes evitar exponerla a piezas menores.',
                arrows: [
                  { from: 'd4', to: 'd8', brush: 'green' },
                  { from: 'd4', to: 'h4', brush: 'green' },
                  { from: 'd4', to: 'h8', brush: 'yellow' },
                  { from: 'd4', to: 'a7', brush: 'yellow' },
                ],
                highlightSquares: [{ square: 'd4', brush: 'green' }],
              },
            ],
          },
          {
            id: 'f-1-1-practice',
            sectionId: 'sec-1-rook-bishop-queen',
            kind: 'practice',
            title: 'Práctica: capturas en línea',
            subtitle: 'Captura piezas indefensas con torre, alfil y dama',
            exercises: [
              {
                id: 'ex-1-1-a',
                fen: '6k1/8/8/3r4/8/8/8/3R2K1 w - - 0 1',
                orientation: 'w',
                prompt: 'Tu torre está en la misma columna que la torre negra. ¡Captúrala!',
                steps: [
                  {
                    acceptedUcis: ['d1d5'],
                    praise: '¡Perfecto! La torre recorre toda la columna d abierta para capturar en d5.',
                    whyNotHint: 'Recuerda que la torre avanza en línea recta por la columna d hasta la pieza rival.',
                    hintArrow: { from: 'd1', to: 'd5', brush: 'green' },
                  },
                ],
              },
              {
                id: 'ex-1-1-b',
                fen: '6k1/6p1/8/8/4r3/8/2B5/6K1 w - - 0 1',
                orientation: 'w',
                prompt: 'Usa la diagonal de tu alfil para capturar la torre negra indefensa.',
                steps: [
                  {
                    acceptedUcis: ['c2e4'],
                    praise: '¡Excelente visión diagonal! El alfil en c2 controla toda la diagonal b1-h7.',
                    whyNotHint: 'Sigue la diagonal de casillas claras desde c2 hasta encontrar la torre negra.',
                    hintArrow: { from: 'c2', to: 'e4', brush: 'green' },
                  },
                ],
              },
              {
                id: 'ex-1-1-c',
                fen: '6k1/5p2/8/1b6/8/8/4Q3/6K1 w - - 0 1',
                orientation: 'w',
                prompt: 'La dama puede capturar en diagonal a larga distancia. Captura el alfil negro.',
                steps: [
                  {
                    acceptedUcis: ['e2b5'],
                    praise: '¡Muy bien! La dama domina la diagonal a6-f1 y captura el alfil sin oposición.',
                    whyNotHint: 'Mira en diagonal desde e2 hacia el flanco de dama: el alfil de b5 está indefenso.',
                    hintArrow: { from: 'e2', to: 'b5', brush: 'green' },
                  },
                ],
              },
            ],
          },
          {
            id: 'f-1-1-challenge',
            sectionId: 'sec-1-rook-bishop-queen',
            kind: 'challenge',
            title: 'Reto de la sección',
            subtitle: 'Encuentra la captura segura sin caer en casillas vigiladas',
            exercises: [
              {
                id: 'ex-1-1-ch1',
                fen: '6k1/5pp1/6p1/8/2b2n2/8/2R5/6K1 w - - 0 1',
                orientation: 'w',
                prompt: 'Hay dos piezas negras en la fila 4. Captura la que está en tu columna con la torre.',
                steps: [
                  {
                    acceptedUcis: ['c2c4'],
                    praise: '¡Correcto! La torre entra en c4 ganando el alfil gratis.',
                    whyNotHint: 'La torre mueve en línea recta; el alfil de c4 está directamente en tu columna c.',
                    hintArrow: { from: 'c2', to: 'c4', brush: 'green' },
                  },
                ],
              },
              {
                id: 'ex-1-1-ch2',
                fen: '4r1k1/5ppp/8/8/1n6/8/1Q4PP/6K1 w - - 0 1',
                orientation: 'w',
                prompt: 'El caballo de b4 está sin defensa. Captúralo con la dama sin perder tu propia dama.',
                steps: [
                  {
                    acceptedUcis: ['b2b4'],
                    praise: '¡Genial! Tu dama captura en b4 a salvo, lejos de la torre de e8.',
                    whyNotHint: 'Tu dama está en la columna b justo debajo del caballo negro indefenso en b4.',
                    hintArrow: { from: 'b2', to: 'b4', brush: 'green' },
                  },
                ],
              },
            ],
          },
        ],
      },
      {
        id: 'sec-2-knight-king-pawn',
        number: 2,
        chapterNumber: 1,
        title: 'Caballo, rey y peón',
        summary: 'Domina el salto del caballo, el avance del peón y el paso seguro del rey.',
        lessons: [
          {
            id: 'f-1-2-theory',
            sectionId: 'sec-2-knight-king-pawn',
            kind: 'theory',
            title: 'El salto en L y la fuerza del peón',
            subtitle: 'Las piezas de corto alcance y sus reglas clave',
            theorySteps: [
              {
                fen: '4k3/8/8/8/3N4/8/8/4K3 w - - 0 1',
                orientation: 'w',
                headline: 'El Caballo: la única pieza que salta',
                explanation:
                  'El caballo mueve en forma de "L" (dos casillas en una dirección y una en perpendicular) y siempre cambia de color de casilla. Puede saltar por encima de piezas propias y rivales.',
                tip: 'Un caballo en el centro controla 8 casillas; en una esquina solo controla 2 ("caballo en el borde, desgracia y desorden").',
                arrows: [
                  { from: 'd4', to: 'e6', brush: 'green' },
                  { from: 'd4', to: 'f5', brush: 'green' },
                  { from: 'd4', to: 'c6', brush: 'green' },
                  { from: 'd4', to: 'b5', brush: 'green' },
                ],
                highlightSquares: [
                  { square: 'e6', brush: 'yellow' },
                  { square: 'f5', brush: 'yellow' },
                  { square: 'f3', brush: 'yellow' },
                  { square: 'e2', brush: 'yellow' },
                  { square: 'c2', brush: 'yellow' },
                  { square: 'b3', brush: 'yellow' },
                  { square: 'b5', brush: 'yellow' },
                  { square: 'c6', brush: 'yellow' },
                ],
              },
              {
                fen: '4k3/8/8/4p3/3P4/8/4P3/4K3 w - - 0 1',
                orientation: 'w',
                headline: 'El Peón: avanza recto, captura en diagonal',
                explanation:
                  'Desde su casilla inicial (fila 2 para Blancas, fila 7 para Negras) el peón puede avanzar 1 o 2 casillas. Después solo avanza de 1 en 1 y nunca retrocede. Para capturar, ataca una casilla en diagonal hacia delante.',
                arrows: [
                  { from: 'd4', to: 'e5', brush: 'green' },
                  { from: 'e2', to: 'e4', brush: 'blue' },
                ],
                highlightSquares: [
                  { square: 'e5', brush: 'red' },
                  { square: 'd4', brush: 'green' },
                ],
              },
              {
                fen: '4k3/8/8/8/4r3/8/4K3/8 w - - 0 1',
                orientation: 'w',
                headline: 'El Rey: un paso en cualquier dirección segura',
                explanation:
                  'El rey mueve exactamente una casilla en cualquier dirección, pero NUNCA puede situarse en una casilla atacada por una pieza rival. Aquí la columna e y la fila 4 están cortadas por la torre negra.',
                arrows: [
                  { from: 'e2', to: 'd2', brush: 'green' },
                  { from: 'e2', to: 'f2', brush: 'green' },
                  { from: 'e4', to: 'e1', brush: 'red' },
                ],
                highlightSquares: [
                  { square: 'e3', brush: 'red' },
                  { square: 'd2', brush: 'green' },
                  { square: 'f2', brush: 'green' },
                ],
              },
            ],
          },
          {
            id: 'f-1-2-practice',
            sectionId: 'sec-2-knight-king-pawn',
            kind: 'practice',
            title: 'Práctica: saltos y capturas de peón',
            subtitle: 'Entrena el salto del caballo y el ataque diagonal del peón',
            exercises: [
              {
                id: 'ex-1-2-a',
                fen: '6k1/8/4q3/8/3N4/8/8/6K1 w - - 0 1',
                orientation: 'w',
                prompt: '¡La dama negra ha caído en la L de tu caballo! Captúrala.',
                steps: [
                  {
                    acceptedUcis: ['d4e6'],
                    praise: '¡Excelente salto! El caballo de d4 salta dos arriba y una a la derecha para ganar la dama.',
                    whyNotHint: 'Recuerda el movimiento en "L": dos casillas hacia arriba y una hacia la derecha desde d4.',
                    hintArrow: { from: 'd4', to: 'e6', brush: 'green' },
                  },
                ],
              },
              {
                id: 'ex-1-2-b',
                fen: '6k1/5ppp/8/4n3/3P4/8/6PP/6K1 w - - 0 1',
                orientation: 'w',
                prompt: 'El caballo negro está en la diagonal de tu peón de d4. Captúralo con el peón.',
                steps: [
                  {
                    acceptedUcis: ['d4e5'],
                    praise: '¡Perfecto! Un humilde peón de 1 punto acaba de capturar un caballo de 3 puntos.',
                    whyNotHint: 'El peón avanza recto, pero captura una casilla en diagonal hacia delante (d4 a e5).',
                    hintArrow: { from: 'd4', to: 'e5', brush: 'green' },
                  },
                ],
              },
              {
                id: 'ex-1-2-c',
                fen: '6k1/8/8/8/8/5p2/6K1/8 w - - 0 1',
                orientation: 'w',
                prompt: 'El peón negro de f3 está indefenso y te da jaque. Captúralo con tu rey.',
                steps: [
                  {
                    acceptedUcis: ['g2f3'],
                    praise: '¡Bien visto! Capturar la pieza que da jaque con el rey (si está indefensa) resuelve el peligro y gana material.',
                    whyNotHint: 'Como el peón de f3 no está defendido por nadie, el rey puede capturarlo directamente.',
                    hintArrow: { from: 'g2', to: 'f3', brush: 'green' },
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
  // CAPÍTULO 2 — REGLAS ESPECIALES Y FIN DE LA PARTIDA
  // =========================================================================
  {
    number: 2,
    title: 'Reglas esenciales y fin de partida',
    levelLabel: 'Básico',
    accentColor: '#229ED9',
    bannerGradient: 'from-[#1B86C4] to-[#34B0EB]',
    sections: [
      {
        id: 'sec-3-special-moves',
        number: 3,
        chapterNumber: 2,
        title: 'Jugadas especiales',
        summary: 'Enroque, captura al paso y coronación: las tres reglas que deciden partidas.',
        lessons: [
          {
            id: 'f-2-3-theory',
            sectionId: 'sec-3-special-moves',
            kind: 'theory',
            title: 'Enroque, al paso y coronación',
            subtitle: 'Domina las reglas especiales sin cometer ilegalidades',
            theorySteps: [
              {
                fen: 'r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 4 4',
                orientation: 'w',
                headline: 'El Enroque: seguridad y torre activa en 1 jugada',
                explanation:
                  'Si ni el rey ni la torre se han movido, no hay piezas entre ellos y el rey no está en jaque ni pasa por casillas atacadas, el rey avanza dos casillas hacia la torre y la torre salta por encima.',
                tip: 'Enrocar pronto protege a tu rey del centro abierto y conecta tus torres.',
                arrows: [
                  { from: 'e1', to: 'g1', brush: 'green' },
                  { from: 'h1', to: 'f1', brush: 'blue' },
                ],
                highlightSquares: [
                  { square: 'g1', brush: 'green' },
                  { square: 'f1', brush: 'blue' },
                ],
              },
              {
                fen: 'rnbqkbnr/ppp1p1pp/8/3pPp2/8/8/PPPP1PPP/RNBQKBNR w KQkq f6 0 3',
                orientation: 'w',
                headline: 'Captura al paso (En Passant)',
                explanation:
                  'Si tu peón está en la quinta fila (e5) y el peón rival de al lado salta dos casillas de golpe desde su salida (f7-f5), SOLO en la jugada inmediatamente siguiente puedes capturarlo en diagonal como si solo hubiera avanzado una casilla (e5xf6).',
                arrows: [{ from: 'e5', to: 'f6', brush: 'green' }],
                highlightSquares: [
                  { square: 'f5', brush: 'red' },
                  { square: 'f6', brush: 'green' },
                ],
                lastMove: ['f7', 'f5'],
              },
              {
                fen: '8/4P1k1/8/8/8/8/8/4K3 w - - 0 1',
                orientation: 'w',
                headline: 'La Coronación del peón',
                explanation:
                  'Cuando un peón alcanza la última fila, se transforma inmediatamente en Dama, Torre, Alfil o Caballo (nunca rey ni peón). Casi siempre elegirás Dama, aunque a veces coronar a Caballo da un jaque doble ganador.',
                arrows: [{ from: 'e7', to: 'e8', brush: 'green' }],
                highlightSquares: [{ square: 'e8', brush: 'yellow' }],
              },
            ],
          },
          {
            id: 'f-2-3-practice',
            sectionId: 'sec-3-special-moves',
            kind: 'practice',
            title: 'Práctica: ejecuta las 3 jugadas',
            subtitle: 'Enroca, captura al paso y corona con precisión',
            exercises: [
              {
                id: 'ex-2-3-a',
                fen: 'r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 4 4',
                orientation: 'w',
                prompt: 'Pon a salvo tu rey y activa la torre de h1 realizando el enroque corto.',
                steps: [
                  {
                    acceptedUcis: ['e1g1'],
                    praise: '¡Enroque corto ejecutado! Tu rey descansa seguro en g1 y la torre de f1 entra en juego.',
                    whyNotHint: 'Mueve el rey dos casillas hacia la torre del flanco de rey (de e1 a g1).',
                    hintArrow: { from: 'e1', to: 'g1', brush: 'green' },
                  },
                ],
              },
              {
                id: 'ex-2-3-b',
                fen: '4k3/8/8/3pPp2/8/8/8/4K3 w - f6 0 1',
                orientation: 'w',
                prompt: 'Las Negras acaban de jugar f7-f5. Aplica la captura al paso con tu peón de e5.',
                lastMove: ['f7', 'f5'],
                steps: [
                  {
                    acceptedUcis: ['e5f6'],
                    praise: '¡Exacto! Capturaste al paso en f6 y abriste camino hacia la coronación.',
                    whyNotHint: 'Mueve tu peón de e5 en diagonal a la casilla f6 por donde pasó el peón negro.',
                    hintArrow: { from: 'e5', to: 'f6', brush: 'green' },
                  },
                ],
              },
              {
                id: 'ex-2-3-c',
                fen: '7k/4P3/6K1/8/8/8/8/8 w - - 0 1',
                orientation: 'w',
                prompt: 'Corona tu peón a Dama para dar jaque mate instantáneo en la octava fila.',
                steps: [
                  {
                    acceptedUcis: ['e7e8q', 'e7e8r'],
                    praise: '¡Jaque mate por coronación! Al coronar en e8, tu rey en g6 corta todas las salidas del rey negro.',
                    whyNotHint: 'Avanza el peón de e7 a e8 y elige Dama (o Torre) para cerrar la fila 8.',
                    hintArrow: { from: 'e7', to: 'e8', brush: 'green' },
                  },
                ],
              },
            ],
          },
        ],
      },
      {
        id: 'sec-4-check-mate-stalemate',
        number: 4,
        chapterNumber: 2,
        title: 'Fin de la partida: jaque, mate y ahogado',
        summary: 'Las 3 defensas ante un jaque, cómo dar mate y cómo evitar ahogar al rival.',
        lessons: [
          {
            id: 'f-2-4-theory',
            sectionId: 'sec-4-check-mate-stalemate',
            kind: 'theory',
            title: 'Salir del jaque y evitar el ahogado',
            subtitle: 'Diferencia clave entre ganar por mate y regalar tablas por ahogado',
            theorySteps: [
              {
                fen: '4r1k1/5ppp/8/8/8/8/3B1PPP/4K3 w - - 0 1',
                orientation: 'w',
                headline: 'Las 3 formas de salir de un jaque (C-B-M)',
                explanation:
                  'Cuando tu rey está en jaque SOLO tienes 3 opciones legales: 1) Capturar la pieza atacante, 2) Bloquear la línea del jaque (aquí Ae3 cubre al rey) o 3) Mover el rey a una casilla segura.',
                tip: 'Regla mnemotécnica C-B-M: Capturar, Bloquear o Mover el rey.',
                arrows: [
                  { from: 'e8', to: 'e1', brush: 'red' },
                  { from: 'd2', to: 'e3', brush: 'green' },
                  { from: 'e1', to: 'f1', brush: 'blue' },
                ],
              },
              {
                fen: '7k/5Q2/6K1/8/8/8/8/8 b - - 0 1',
                orientation: 'w',
                headline: 'Jaque mate: el objetivo del ajedrez',
                explanation:
                  'Hay jaque mate cuando el rey rival está en jaque y NO tiene ninguna jugada legal para capturar, bloquear ni escapar. Aquí la dama en f7 (defendida por el rey en g6) da jaque mate inmediato.',
                highlightSquares: [
                  { square: 'h8', brush: 'red' },
                  { square: 'f7', brush: 'green' },
                ],
              },
              {
                fen: '7k/5Q2/8/8/8/8/8/6K1 b - - 0 1',
                orientation: 'w',
                headline: '¡Alerta! El Ahogado (Tablas)',
                explanation:
                  'Si le toca mover al rival, su rey NO está en jaque, y no tiene ninguna jugada legal en todo el tablero, la partida termina en TABLAS por ahogado. Con una dama de más, ¡ten cuidado de no encerrar al rey sin darle jaque!',
                tip: 'Cuando vayas muy ganado, comprueba siempre si el rey rival tiene alguna casilla libre o dale jaque directo.',
                arrows: [
                  { from: 'f7', to: 'g8', brush: 'red' },
                  { from: 'f7', to: 'g7', brush: 'red' },
                  { from: 'f7', to: 'h7', brush: 'red' },
                ],
                highlightSquares: [{ square: 'h8', brush: 'yellow' }],
              },
            ],
          },
          {
            id: 'f-2-4-practice',
            sectionId: 'sec-4-check-mate-stalemate',
            kind: 'practice',
            title: 'Práctica: mate vs ahogado',
            subtitle: 'Encuentra la defensa, da mate y evita ahogar al rival',
            exercises: [
              {
                id: 'ex-2-4-a',
                fen: '6k1/5ppp/8/8/8/8/3B1PPP/3r2K1 w - - 0 1',
                orientation: 'w',
                prompt: '¡Estás en jaque en la primera fila! Tu rey no puede moverse; encuentra la única jugada que salva la partida bloqueando el jaque.',
                steps: [
                  {
                    acceptedUcis: ['d2e1'],
                    praise: '¡Ae1! Bloquear el jaque con el alfil impide el jaque mate y mantiene tu posición viva.',
                    whyNotHint: 'Usa tu alfil de d2 para interponerte en la primera fila entre la torre negra y tu rey.',
                    hintArrow: { from: 'd2', to: 'e1', brush: 'green' },
                  },
                ],
              },
              {
                id: 'ex-2-4-b',
                fen: '7k/8/6K1/8/8/8/8/1Q6 w - - 0 1',
                orientation: 'w',
                prompt: 'Encuentra el jaque mate en 1 jugada sin dejar escapar ni ahogar al rey negro.',
                steps: [
                  {
                    acceptedUcis: ['b1b8'],
                    commonMistakes: {
                      b1h1: 'Dh1+ da jaque pero el rey negro escapa a g8.',
                      b1b7: 'Db7 no da jaque y permite tablas o alarga la partida.',
                    },
                    praise: '¡Db8# Jaque mate! Tu rey en g6 corta la séptima fila y la dama remata la octava.',
                    whyNotHint: 'Sube la dama a la octava fila (b8) para cubrir h8 y g8 a la vez.',
                    hintArrow: { from: 'b1', to: 'b8', brush: 'green' },
                  },
                ],
              },
              {
                id: 'ex-2-4-c',
                fen: 'k7/8/1K6/8/8/8/8/3Q4 w - - 0 1',
                orientation: 'w',
                prompt: '¡Cuidado con el ahogado! Encuentra un jaque mate en 1 jugada y evita encerrar al rey sin jaque.',
                steps: [
                  {
                    acceptedUcis: ['d1d8', 'd1a1', 'd1a4'],
                    commonMistakes: {
                      d1d7: '¡Ahogado! Dd7 quita b7 y a7 sin dar jaque: serían tablas inmediatas.',
                      d1b3: '¡Ahogado! Db3 corta b8 y tu rey corta a7-b7 sin dar jaque al rey en a8.',
                    },
                    praise: '¡Jaque mate limpio! Evitaste el ahogado dando jaque directo mientras tu rey corta las salidas.',
                    whyNotHint: 'Da jaque por la columna a (Da1# / Da4#) o por la octava fila (Dd8#).',
                    hintArrow: { from: 'd1', to: 'd8', brush: 'green' },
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
  // CAPÍTULO 3 — MATERIAL Y CAMBIOS DE PIEZAS
  // =========================================================================
  {
    number: 3,
    title: 'Material y cambios de piezas',
    levelLabel: 'Básico',
    accentColor: '#FF6600',
    bannerGradient: 'from-[#FF5500] to-[#FF8A1F]',
    sections: [
      {
        id: 'sec-5-material',
        number: 5,
        chapterNumber: 3,
        title: 'Comprender el material',
        summary: 'Valora correctamente cada pieza, caza piezas indefensas y calcula cambios.',
        lessons: [
          {
            id: 'f-3-5-theory',
            sectionId: 'sec-5-material',
            kind: 'theory',
            title: 'La tabla de valores y piezas colgando',
            subtitle: 'Por qué 1-3-3-5-9 guía todas tus decisiones tácticas',
            theorySteps: [
              {
                fen: '4k3/8/8/8/8/8/1P1N1B1R/3QK3 w - - 0 1',
                orientation: 'w',
                headline: 'Valor relativo de las piezas',
                explanation:
                  'Peón = 1, Caballo = 3, Alfil = 3, Torre = 5, Dama = 9. Antes de hacer cualquier captura, suma qué ganas y qué entregas. Capturar un caballo (3) entregando tu torre (5) te hace perder "la calidad" (-2 puntos).',
                tip: 'Dos torres (10) suelen valer un poco más que una dama (9), y una torre + peón (6) equivale a dos piezas menores (6).',
                highlightSquares: [
                  { square: 'b2', brush: 'blue' },
                  { square: 'd2', brush: 'yellow' },
                  { square: 'f2', brush: 'yellow' },
                  { square: 'h2', brush: 'green' },
                  { square: 'd1', brush: 'green' },
                ],
              },
              {
                fen: 'r1bqk2r/pppp1ppp/2n2n2/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 4 4',
                orientation: 'w',
                headline: 'Cuenta atacantes vs. defensores',
                explanation:
                  'Una casilla está segura si tienes al menos tantos defensores como atacantes enemigos (empezando por la pieza de menor valor). Si tienes 2 atacantes contra 1 defensor, ¡ganas material!',
                arrows: [
                  { from: 'f3', to: 'e5', brush: 'green' },
                  { from: 'c6', to: 'e5', brush: 'red' },
                ],
                highlightSquares: [{ square: 'e5', brush: 'yellow' }],
              },
            ],
          },
          {
            id: 'f-3-5-practice',
            sectionId: 'sec-5-material',
            kind: 'practice',
            title: 'Práctica: gana material limpio',
            subtitle: 'Elige la captura rentable y evita trampas',
            exercises: [
              {
                id: 'ex-3-5-a',
                fen: '6k1/5ppp/5n2/3b4/8/2N5/5PPP/3R2K1 w - - 0 1',
                orientation: 'w',
                prompt: 'El alfil negro de d5 tiene 2 atacantes (Cc3 y Td1) y solo 1 defensor (Cf6). Captura en el orden correcto para ganar material.',
                steps: [
                  {
                    acceptedUcis: ['c3d5'],
                    opponentReplyUci: 'f6d5',
                    commonMistakes: {
                      d1d5: '¡Orden equivocado! Si capturas primero con tu torre (5 puntos), pierdes la calidad cuando el caballo recaptura. Captura primero con la pieza de menor valor.',
                    },
                    praise: '¡Exacto! Capturar primero con el caballo (3 puntos) obliga a las Negras a recapturar con su caballo.',
                    whyNotHint: 'Cuando atacas una casilla con dos piezas, captura siempre primero con la de menor valor (el caballo de c3).',
                    hintArrow: { from: 'c3', to: 'd5', brush: 'green' },
                  },
                  {
                    acceptedUcis: ['d1d5'],
                    praise: '¡Txd5! Has ganado una pieza limpia (+3 puntos) gracias al orden correcto de capturas.',
                    whyNotHint: 'Ahora remata la combinación capturando el caballo negro en d5 con tu torre.',
                    hintArrow: { from: 'd1', to: 'd5', brush: 'green' },
                  },
                ],
              },
              {
                id: 'ex-3-5-b',
                fen: '8/5pkp/4p1p1/3q4/2B5/8/5PPP/4R1K1 w - - 0 1',
                orientation: 'w',
                prompt: 'La dama negra de d5 está defendida por el peón de e6, pero vale 9 puntos y tu alfil solo 3. ¿Es rentable capturarla?',
                steps: [
                  {
                    acceptedUcis: ['c4d5'],
                    praise: '¡Sí, +6 puntos de ganancia neta! Entregar un alfil (3) por la dama enemiga (9) decide la partida.',
                    whyNotHint: 'Compara valores: Dama (9) contra Alfil (3). Captura en d5 sin dudarlo.',
                    hintArrow: { from: 'c4', to: 'd5', brush: 'green' },
                  },
                ],
              },
            ],
          },
        ],
      },
      {
        id: 'sec-6-exchanges',
        number: 6,
        chapterNumber: 3,
        title: 'Cambio de piezas',
        summary: 'Cuándo conviene cambiar piezas, simplificar con ventaja o evitar malos cambios.',
        lessons: [
          {
            id: 'f-3-6-theory',
            sectionId: 'sec-6-exchanges',
            kind: 'theory',
            title: 'Reglas de oro del intercambio',
            subtitle: 'No cambies piezas por inercia: cambia con un propósito',
            theorySteps: [
              {
                fen: '3r2k1/5ppp/8/8/8/8/2R2PPP/2R3K1 w - - 0 1',
                orientation: 'w',
                headline: 'Con ventaja material: ¡cambia piezas, no peones!',
                explanation:
                  'Si tienes una pieza o torre de más, cambiar las torres rivales reduce el contrajuego enemigo y convierte la partida en un final ganado sin riesgos.',
                tip: 'Regla clásica: con ventaja de material, cambia piezas; en desventaja, cambia peones e intenta evitar cambios de piezas.',
                arrows: [{ from: 'c2', to: 'c8', brush: 'green' }],
                highlightSquares: [{ square: 'd8', brush: 'red' }],
              },
              {
                fen: 'r1bq1rk1/ppp2ppp/2np1n2/4p3/2B1P3/2NP1N2/PPP2PPP/R1BQ1RK1 w - - 0 7',
                orientation: 'w',
                headline: 'Cambia tu pieza mala por su pieza buena',
                explanation:
                  'Un alfil bloqueado por sus propios peones vale menos que un caballo bien instalado en el centro. Nunca cambies una pieza activa que ya moviste 3 veces por una pieza rival que aún no ha hecho nada.',
                highlightSquares: [
                  { square: 'c4', brush: 'green' },
                  { square: 'c6', brush: 'yellow' },
                ],
              },
            ],
          },
          {
            id: 'f-3-6-practice',
            sectionId: 'sec-6-exchanges',
            kind: 'practice',
            title: 'Práctica: el cambio ganador',
            subtitle: 'Simplifica con ventaja y gana la calidad',
            exercises: [
              {
                id: 'ex-3-6-a',
                fen: '4r1k1/5ppp/8/8/8/1B6/5PPP/4R1K1 w - - 0 1',
                orientation: 'w',
                prompt: 'Tienes un alfil limpio de ventaja. Elimina la única pieza activa negra cambiando torres.',
                steps: [
                  {
                    acceptedUcis: ['e1e8'],
                    praise: '¡Simplificación magistral! Sin torres en el tablero, tu alfil extra garantiza una victoria fácil.',
                    whyNotHint: 'Con pieza de más, busca cambiar las torres directamente en e8.',
                    hintArrow: { from: 'e1', to: 'e8', brush: 'green' },
                  },
                ],
              },
              {
                id: 'ex-3-6-b',
                fen: '2r3k1/5ppp/8/4r3/8/2B5/5PPP/3R2K1 w - - 0 1',
                orientation: 'w',
                prompt: 'Puedes ganar "la calidad" (torre de 5 puntos por tu alfil de 3). Haz el cambio rentable.',
                steps: [
                  {
                    acceptedUcis: ['c3e5'],
                    praise: '¡Excelente! Capturas una torre de 5 puntos y si las Negras no pueden recapturar, incluso ganas la torre entera limpia.',
                    whyNotHint: 'Tu alfil de c3 apunta directamente por la diagonal a la torre negra en e5.',
                    hintArrow: { from: 'c3', to: 'e5', brush: 'green' },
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
  // CAPÍTULO 4 — MATES SENCILLOS Y CORONACIONES
  // =========================================================================
  {
    number: 4,
    title: 'Mates sencillos y coronaciones',
    levelLabel: 'Intermedio',
    accentColor: '#109E6B',
    bannerGradient: 'from-[#0D8A5D] to-[#1DB87E]',
    sections: [
      {
        id: 'sec-7-basic-mates',
        number: 7,
        chapterNumber: 4,
        title: 'Mates básicos: pasillo, beso y escalera',
        summary: 'Los tres patrones de mate que más partidas ganan desde el primer día.',
        lessons: [
          {
            id: 'f-4-7-theory',
            sectionId: 'sec-7-basic-mates',
            kind: 'theory',
            title: 'Los 3 patrones de mate más frecuentes',
            subtitle: 'Mate del pasillo, beso de la muerte y mate en escalera',
            theorySteps: [
              {
                fen: '6k1/5ppp/8/8/8/8/5PPP/3R2K1 w - - 0 1',
                orientation: 'w',
                headline: 'Mate del pasillo (8.ª fila)',
                explanation:
                  'Cuando el rey enrocado queda encerrado detrás de sus propios tres peones (f7-g7-h7) sin "aire", cualquier torre o dama que llegue a la octava fila da jaque mate inmediato.',
                tip: 'Para evitar sufrirlo tú mismo, crea un respiro con h3 o g3 cuando las torres dominen columnas abiertas.',
                arrows: [{ from: 'd1', to: 'd8', brush: 'green' }],
                highlightSquares: [
                  { square: 'f7', brush: 'red' },
                  { square: 'g7', brush: 'red' },
                  { square: 'h7', brush: 'red' },
                ],
              },
              {
                fen: '6k1/8/6K1/8/8/8/1Q6/8 w - - 0 1',
                orientation: 'w',
                headline: 'El Beso de la Muerte',
                explanation:
                  'La dama se planta justo delante del rey enemigo protegida por una pieza propia (aquí tu rey en g6). Como el rey rival no puede capturar una dama defendida ni huir, es mate inmediato.',
                arrows: [
                  { from: 'b2', to: 'g7', brush: 'green' },
                  { from: 'g6', to: 'g7', brush: 'blue' },
                ],
                highlightSquares: [{ square: 'g7', brush: 'green' }],
              },
              {
                fen: '4k3/8/8/8/8/8/R7/1R4K1 w - - 0 1',
                orientation: 'w',
                headline: 'Mate de la escalera con dos torres',
                explanation:
                  'Con dos torres (o dama y torre), una corta una fila entera impidiendo que el rey escape y la otra sube una fila más para darle jaque y empujarlo fila tras fila hasta el borde.',
                arrows: [
                  { from: 'a2', to: 'a7', brush: 'blue' },
                  { from: 'b1', to: 'b8', brush: 'green' },
                ],
              },
            ],
          },
          {
            id: 'f-4-7-practice',
            sectionId: 'sec-7-basic-mates',
            kind: 'practice',
            title: 'Práctica: remata en 1 y 2 jugadas',
            subtitle: 'Ejecuta pasillo, beso de la muerte y escalera',
            exercises: [
              {
                id: 'ex-4-7-a',
                fen: '6k1/5ppp/8/8/8/8/5PPP/3R2K1 w - - 0 1',
                orientation: 'w',
                prompt: 'El rey negro está atrapado tras sus propios peones. ¡Da mate del pasillo!',
                steps: [
                  {
                    acceptedUcis: ['d1d8'],
                    praise: '¡Td8# Jaque mate del pasillo! El rey no tiene ninguna casilla de escape.',
                    whyNotHint: 'Lleva tu torre hasta la última fila (octava fila) para atacar al rey atrapado.',
                    hintArrow: { from: 'd1', to: 'd8', brush: 'green' },
                  },
                ],
              },
              {
                id: 'ex-4-7-b',
                fen: '6k1/8/6K1/8/8/8/1Q6/8 w - - 0 1',
                orientation: 'w',
                prompt: 'Tu rey en g6 apoya la casilla g7. Da jaque mate del beso de la muerte con la dama.',
                steps: [
                  {
                    acceptedUcis: ['b2g7', 'b2b8'],
                    praise: '¡Jaque mate limpio! El rey negro queda sin escapatoria.',
                    whyNotHint: 'Lleva la dama por la diagonal hasta g7 (defendida por tu rey) o a b8 en la octava fila.',
                    hintArrow: { from: 'b2', to: 'g7', brush: 'green' },
                  },
                ],
              },
              {
                id: 'ex-4-7-c',
                fen: '4k3/R7/8/8/8/8/1R6/6K1 w - - 0 1',
                orientation: 'w',
                prompt: 'Tu torre de a7 ya corta la séptima fila. Completa el mate de la escalera con la otra torre.',
                steps: [
                  {
                    acceptedUcis: ['b2b8'],
                    praise: '¡Tb8# Mate de la escalera! La torre en a7 impide bajar y la de b8 remata.',
                    whyNotHint: 'Como la torre en a7 ya corta la fila 7, sube la torre de b2 hasta la fila 8.',
                    hintArrow: { from: 'b2', to: 'b8', brush: 'green' },
                  },
                ],
              },
            ],
          },
        ],
      },
      {
        id: 'sec-8-queen-mate-promotions',
        number: 8,
        chapterNumber: 4,
        title: 'Mate con rey y dama y coronaciones',
        summary: 'Técnica de la caja para dar mate sin ahogar y coronaciones decisivas (dama y caballo).',
        lessons: [
          {
            id: 'f-4-8-theory',
            sectionId: 'sec-8-queen-mate-promotions',
            kind: 'theory',
            title: 'Encerrar al rey y elegir la coronación correcta',
            subtitle: 'Técnica paso a paso para ganar siempre sin ahogados',
            theorySteps: [
              {
                fen: '8/8/4k3/8/2Q5/8/8/4K3 w - - 0 1',
                orientation: 'w',
                headline: 'El método del salto de caballo con la dama',
                explanation:
                  'Para empujar al rey enemigo al borde sin riesgo de ahogado, coloca tu dama a "distancia de salto de caballo" del rey rival (como Dc4→Dc5 o Df4→De5). Cada vez que se mueva, imita su paso hasta arrinconarlo en la última fila.',
                tip: 'Cuando el rey rival llegue a la última fila, DEJA DE MOVER LA DAMA y acerca tu propio rey para apoyar el mate.',
                arrows: [
                  { from: 'c4', to: 'c5', brush: 'green' },
                  { from: 'e1', to: 'e4', brush: 'blue' },
                ],
                highlightSquares: [{ square: 'e6', brush: 'red' }],
              },
              {
                fen: '6k1/5P2/6K1/8/8/8/8/8 w - - 0 1',
                orientation: 'w',
                headline: 'El rey por delante del peón garantiza coronación',
                explanation:
                  'En finales de peones, llevar tu rey delante o al lado del peón controla la casilla de coronación (f8). Así el peón corona imparable.',
                arrows: [{ from: 'f7', to: 'f8', brush: 'green' }],
                highlightSquares: [
                  { square: 'f8', brush: 'green' },
                  { square: 'g6', brush: 'blue' },
                ],
              },
              {
                fen: '3q2k1/4P3/8/8/8/8/8/6K1 w - - 0 1',
                orientation: 'w',
                headline: 'Subcoronación a Caballo: cuando la Dama no basta',
                explanation:
                  'A veces coronar a Dama permite al rival escapar o dar jaque perpetuo, mientras que coronar a CABALLO da un jaque doble inmediato a Rey y Dama ganando la partida al instante.',
                arrows: [
                  { from: 'e7', to: 'e8', brush: 'green' },
                  { from: 'e8', to: 'g8', brush: 'yellow' },
                  { from: 'e8', to: 'd6', brush: 'yellow' },
                ],
              },
            ],
          },
          {
            id: 'f-4-8-practice',
            sectionId: 'sec-8-queen-mate-promotions',
            kind: 'practice',
            title: 'Práctica: coronaciones ganadoras',
            subtitle: 'Corona a dama, evita el ahogado y aplica una subcoronación',
            exercises: [
              {
                id: 'ex-4-8-a',
                fen: '7k/3Q4/5K2/8/8/8/8/8 w - - 0 1',
                orientation: 'w',
                prompt: 'El rey negro ya está en el borde y tu rey está en f6. ¡Da mate en 1 jugada sin ahogarlo!',
                steps: [
                  {
                    acceptedUcis: ['d7g7'],
                    commonMistakes: {
                      d7f7: '¡Cuidado! Df7 deja al rey negro en h8 sin jaque pero sin casillas legales: sería AHOGADO (tablas).',
                      d7e7: 'De7 no da mate todavía; busca el beso de la muerte apoyado por tu rey de f6.',
                    },
                    praise: '¡Dg7# Jaque mate! Tu rey en f6 protege g7 y el rey negro queda completamente encerrado.',
                    whyNotHint: 'Pon la dama justo delante del rey negro en una casilla defendida por tu rey de f6.',
                    hintArrow: { from: 'd7', to: 'g7', brush: 'green' },
                  },
                ],
              },
              {
                id: 'ex-4-8-b',
                fen: '5k2/3P1P2/5K2/8/8/8/8/8 w - - 0 1',
                orientation: 'w',
                prompt: 'Tienes dos peones en séptima. Corona el peón que da jaque mate inmediato en la octava fila.',
                steps: [
                  {
                    acceptedUcis: ['d7d8q', 'd7d8r'],
                    praise: '¡d8=D# Jaque mate! Tu rey en f6 y el peón de f7 impiden que el rey negro baje a la séptima fila.',
                    whyNotHint: 'El peón de f7 está bloqueado por el rey negro; corona el de d7 en d8 para rematar.',
                    hintArrow: { from: 'd7', to: 'd8', brush: 'green' },
                  },
                ],
              },
              {
                id: 'ex-4-8-c',
                fen: '6k1/4P3/3q4/8/8/8/8/6K1 w - - 0 1',
                orientation: 'w',
                prompt: 'Si coronas a Dama en e8 las Negras te la capturan o dan perpetuo. ¡Corona a CABALLO con jaque doble a rey y dama!',
                steps: [
                  {
                    acceptedUcis: ['e7e8n'],
                    commonMistakes: {
                      e7e8q: 'Si coronas Dama (e8=D+), el rey huye a h7 y sigues sin ganar la dama negra de d6.',
                    },
                    praise: '¡Subcoronación brillante e8=C+! Es jaque al rey de g8 y ataque simultáneo a la dama de d6.',
                    whyNotHint: 'Corona en e8 eligiendo CABALLO para dar jaque al rey en g8 y atacar a la dama en d6 a la vez.',
                    hintArrow: { from: 'e7', to: 'e8', brush: 'green' },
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
  // CAPÍTULO 5 — MOTIVOS TÁCTICOS ESENCIALES
  // =========================================================================
  {
    number: 5,
    title: 'Motivos tácticos esenciales',
    levelLabel: 'Intermedio',
    accentColor: '#D946EF',
    bannerGradient: 'from-[#C026D3] to-[#E879F9]',
    sections: [
      {
        id: 'sec-9-forks-pins',
        number: 9,
        chapterNumber: 5,
        title: 'Horquilla (ataque doble) y clavada',
        summary: 'Ataca dos piezas a la vez e inmoviliza piezas enemigas contra su rey o dama.',
        lessons: [
          {
            id: 'f-5-9-theory',
            sectionId: 'sec-9-forks-pins',
            kind: 'theory',
            title: 'Cómo ver horquillas y clavadas al instante',
            subtitle: 'Las dos armas tácticas que más material ganan en cualquier nivel',
            theorySteps: [
              {
                fen: 'r3k3/8/8/3N4/8/8/8/4K3 w - - 0 1',
                orientation: 'w',
                headline: 'La Horquilla (Ataque doble)',
                explanation:
                  'Una sola pieza ataca simultáneamente a dos objetivos enemigos valiosos. El rival solo puede salvar uno en su turno, así que tú capturas el otro. Aquí Cc7+ ataca al Rey de e8 y a la Torre de a8.',
                tip: 'Siempre que veas al rey y la torre/dama rivales en casillas del mismo color, busca una horquilla de caballo.',
                arrows: [
                  { from: 'd5', to: 'c7', brush: 'green' },
                  { from: 'c7', to: 'e8', brush: 'yellow' },
                  { from: 'c7', to: 'a8', brush: 'yellow' },
                ],
                highlightSquares: [
                  { square: 'e8', brush: 'red' },
                  { square: 'a8', brush: 'red' },
                ],
              },
              {
                fen: '4k3/8/4r3/8/8/8/8/4R1K1 w - - 0 1',
                orientation: 'w',
                headline: 'La Clavada Absoluta',
                explanation:
                  'Una pieza queda "clavada" cuando no puede moverse porque detrás está su rey (clavada absoluta, ilegal moverla) o una pieza mucho más valiosa como la dama (clavada relativa). Aquí la torre de e6 no puede apartarse de la columna e.',
                tip: '¡Ataca a la pieza clavada con un peón o pieza menor (regla PP: Presiona la Pieza clavada)!',
                arrows: [{ from: 'e1', to: 'e8', brush: 'green' }],
                highlightSquares: [
                  { square: 'e6', brush: 'yellow' },
                  { square: 'e8', brush: 'red' },
                ],
              },
            ],
          },
          {
            id: 'f-5-9-practice',
            sectionId: 'sec-9-forks-pins',
            kind: 'practice',
            title: 'Práctica: horquillas y clavadas',
            subtitle: 'Gana torres y damas con ataques dobles y clavadas',
            exercises: [
              {
                id: 'ex-5-9-a',
                fen: 'r3k3/ppp2ppp/8/3N4/8/8/PPP2PPP/4K3 w - - 0 1',
                orientation: 'w',
                prompt: 'Encuentra el salto de caballo que da jaque al rey y ataca la torre negra al mismo tiempo.',
                steps: [
                  {
                    acceptedUcis: ['d5c7'],
                    opponentReplyUci: 'e8d7',
                    praise: '¡Horquilla real Cc7+! Ahora el rey negro tuvo que huir y la torre de a8 queda lista para caer.',
                    whyNotHint: 'Busca una casilla desde la cual tu caballo ataque e8 y a8 en forma de L.',
                    hintArrow: { from: 'd5', to: 'c7', brush: 'green' },
                  },
                  {
                    acceptedUcis: ['c7a8'],
                    praise: '¡Cxa8! Has ganado una torre entera gracias a la horquilla.',
                    whyNotHint: 'Ahora recoge tu premio capturando la torre negra de a8.',
                    hintArrow: { from: 'c7', to: 'a8', brush: 'green' },
                  },
                ],
              },
              {
                id: 'ex-5-9-b',
                fen: '8/5pkp/5qp1/8/8/B7/5PPP/1R4K1 w - - 0 1',
                orientation: 'w',
                prompt: 'El rey negro en g7 y su dama en f6 están alineados en la gran diagonal oscura. ¡Clava la dama contra el rey!',
                steps: [
                  {
                    acceptedUcis: ['a3b2'],
                    opponentReplyUci: 'f6b2',
                    praise: '¡Ab2! Clavada absoluta apoyada por tu torre de b1: la dama negra no puede moverse sin dejar al rey en jaque.',
                    whyNotHint: 'Coloca tu alfil en la diagonal a1-h8 (en b2, protegido por la torre de b1) para clavar la dama de f6 contra el rey de g7.',
                    hintArrow: { from: 'a3', to: 'b2', brush: 'green' },
                  },
                  {
                    acceptedUcis: ['b1b2'],
                    praise: '¡Txb2! Has ganado la dama por tu alfil gracias a la clavada absoluta.',
                    whyNotHint: 'Recaptura la dama negra en b2 con tu torre.',
                    hintArrow: { from: 'b1', to: 'b2', brush: 'green' },
                  },
                ],
              },
            ],
          },
        ],
      },
      {
        id: 'sec-10-skewers-discovered',
        number: 10,
        chapterNumber: 5,
        title: 'Enfilada (rayos X) y ataque descubierto',
        summary: 'Atraviesa al rey para ganar la pieza de detrás y abre líneas sorpresa con jaque.',
        lessons: [
          {
            id: 'f-5-10-theory',
            sectionId: 'sec-10-skewers-discovered',
            kind: 'theory',
            title: 'La Enfilada y el Jaque Descubierto',
            subtitle: 'Tácticas de rayos X que desarman cualquier defensa',
            theorySteps: [
              {
                fen: 'q3k3/8/8/8/8/8/7R/6K1 w - - 0 1',
                orientation: 'w',
                headline: 'La Enfilada (clavada inversa)',
                explanation:
                  'En una enfilada la pieza MÁS valiosa (el rey o la dama) está delante, y detrás hay otra pieza importante. Al dar jaque con Th8+, el rey negro debe apartarse y deja desprotegida a su dama en a8.',
                arrows: [
                  { from: 'h2', to: 'h8', brush: 'green' },
                  { from: 'h8', to: 'a8', brush: 'yellow' },
                ],
                highlightSquares: [
                  { square: 'e8', brush: 'red' },
                  { square: 'a8', brush: 'yellow' },
                ],
              },
              {
                fen: '4k3/8/3q4/8/4B3/8/4R3/6K1 w - - 0 1',
                orientation: 'w',
                headline: 'El Jaque a la Descubierta',
                explanation:
                  'Cuando una pieza tuya (el alfil en e4) se aparta y destapa el ataque de una torre o dama detrás (Te2 contra Re8), la pieza que se mueve tiene "vía libre" para atacar otro objetivo (ej. Ac6+ o Ag6+ o capturar algo valioso) mientras el rival está obligado a parar el jaque.',
                arrows: [
                  { from: 'e2', to: 'e8', brush: 'yellow' },
                  { from: 'e4', to: 'c6', brush: 'green' },
                ],
                highlightSquares: [
                  { square: 'e4', brush: 'blue' },
                  { square: 'e8', brush: 'red' },
                ],
              },
            ],
          },
          {
            id: 'f-5-10-practice',
            sectionId: 'sec-10-skewers-discovered',
            kind: 'practice',
            title: 'Práctica: rayos X y descubiertas',
            subtitle: 'Gana damas y torres con enfiladas y jaques descubiertos',
            exercises: [
              {
                id: 'ex-5-10-a',
                fen: 'q3k3/8/8/8/8/8/7R/6K1 w - - 0 1',
                orientation: 'w',
                prompt: 'Aplica una enfilada en la octava fila para ganar la dama negra de a8.',
                steps: [
                  {
                    acceptedUcis: ['h2h8'],
                    opponentReplyUci: 'e8d7',
                    praise: '¡Th8+! El rey negro ha tenido que apartarse dejando atrás su dama.',
                    whyNotHint: 'Sube la torre a la octava fila para dar jaque al rey atravesándolo hacia la dama en a8.',
                    hintArrow: { from: 'h2', to: 'h8', brush: 'green' },
                  },
                  {
                    acceptedUcis: ['h8a8'],
                    praise: '¡Txa8! Enfilada de libro: dama capturada limpiamente.',
                    whyNotHint: 'Ahora captura la dama negra en a8 a lo largo de la fila 8.',
                    hintArrow: { from: 'h8', to: 'a8', brush: 'green' },
                  },
                ],
              },
              {
                id: 'ex-5-10-b',
                fen: '4k3/8/8/1q6/4B3/8/4R3/6K1 w - - 0 1',
                orientation: 'w',
                prompt: '¡Tienes un jaque a la descubierta letal! Aparta el alfil atacando a la dama de b5 mientras la torre de e2 da jaque al rey.',
                steps: [
                  {
                    acceptedUcis: ['e4c6'],
                    opponentReplyUci: 'e8f7',
                    praise: '¡Ac6+! Es doble jaque (alfil y torre) y además ataca la dama negra de b5 sin defensa.',
                    whyNotHint: 'Coloca el alfil en una casilla donde ataque la dama en b5 destapando el jaque de tu torre de e2.',
                    hintArrow: { from: 'e4', to: 'c6', brush: 'green' },
                  },
                  {
                    acceptedUcis: ['c6b5'],
                    praise: '¡Axb5! El ataque descubierto te acaba de regalar una dama entera.',
                    whyNotHint: 'Captura la dama negra en b5.',
                    hintArrow: { from: 'c6', to: 'b5', brush: 'green' },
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
