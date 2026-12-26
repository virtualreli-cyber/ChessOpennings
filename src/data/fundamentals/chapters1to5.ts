import type { FundamentalChapter } from '../../types/fundamentals';

/**
 * Capítulos 1 al 5 del curso completo y extendido de Fundamentos (4 partes por sección):
 * Cap. 1: Las piezas y sus movimientos (Torre/Alfil/Dama · Caballo/Rey/Peón)
 * Cap. 2: Reglas esenciales y fin de partida (Jugadas especiales · Jaque/Mate/Ahogado)
 * Cap. 3: Material y cambios de piezas (Comprender el material · Cambio de piezas)
 * Cap. 4: Mates sencillos y coronaciones (Mates básicos · Mate con Dama/Torre y Coronaciones)
 * Cap. 5: Motivos tácticos esenciales (Horquilla y Clavada · Rayos X, Enfilada y Descubierta)
 *
 * TODOS los FEN, flechas, commonMistakes y jugadas UCI están verificados determinísticamente por chess.js.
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
        summary: 'Domina columnas, filas, diagonales y la coordinación entre piezas de largo alcance.',
        lessons: [
          {
            id: 'f-1-1-theory',
            sectionId: 'sec-1-rook-bishop-queen',
            kind: 'theory',
            title: 'Teoría 1: Líneas rectas y diagonales',
            subtitle: 'Cómo se mueven y dónde brillan la torre, el alfil y la dama',
            theorySteps: [
              {
                fen: '4k3/8/8/8/3R4/8/8/4K3 w - - 0 1',
                orientation: 'w',
                headline: 'La Torre: dueña de filas y columnas',
                explanation:
                  'La torre avanza en línea recta tantas casillas libres como quiera, hacia delante, atrás o los lados. Desde cualquier casilla vacía del tablero controla exactamente 14 casillas a la vez.',
                tip: 'Las torres brillan en columnas abiertas (sin peones) y en la séptima fila enemiga.',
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
                  'El alfil se desplaza en diagonal y permanece toda la partida sobre casillas del mismo color (en este ejemplo, casillas oscuras). Por eso un solo alfil nunca puede atacar la mitad de las casillas del tablero.',
                tip: 'Un alfil centralizado controla hasta 13 casillas; en una esquina solo controla 7.',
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
                  'La dama combina el poder de la torre y del alfil: mueve en línea recta y en diagonal cualquier distancia libre. Desde el centro controla hasta 27 casillas, pero por valer 9 puntos debes evitar exponerla a piezas menores rivales.',
                tip: 'La dama es letal cuando coopera con otra pieza para dar mate o atacar dos objetivos a la vez.',
                arrows: [
                  { from: 'd4', to: 'd8', brush: 'green' },
                  { from: 'd4', to: 'h4', brush: 'green' },
                  { from: 'd4', to: 'h8', brush: 'yellow' },
                  { from: 'd4', to: 'a7', brush: 'yellow' },
                ],
                highlightSquares: [{ square: 'd4', brush: 'green' }],
              },
              {
                fen: '6k1/5ppp/8/3p4/3P4/8/3R1PPP/6K1 w - - 0 1',
                orientation: 'w',
                headline: 'Líneas obstruidas vs. columnas abiertas',
                explanation:
                  'Ninguna pieza de largo alcance puede saltar sobre otras. Aquí la torre de d2 choca contra su propio peón en d4, pero un simple paso lateral hacia c2 la coloca en la columna c completamente abierta para invadir el campo negro.',
                tip: 'Antes de mover una torre o un alfil, mira qué peones bloquean su camino y busca líneas abiertas.',
                arrows: [
                  { from: 'd2', to: 'c2', brush: 'green' },
                  { from: 'c2', to: 'c8', brush: 'blue' },
                ],
                highlightSquares: [
                  { square: 'd4', brush: 'red' },
                  { square: 'c2', brush: 'green' },
                ],
              },
            ],
          },
          {
            id: 'f-1-1-practice',
            sectionId: 'sec-1-rook-bishop-queen',
            kind: 'practice',
            title: 'Práctica 1: Capturas en línea',
            subtitle: 'Captura piezas indefensas con torre, alfil y dama evitando trampas',
            exercises: [
              {
                id: 'ex-1-1-a',
                fen: '6k1/8/8/3r4/8/8/8/3R2K1 w - - 0 1',
                orientation: 'w',
                prompt: 'Tu torre está en la misma columna abierta que la torre negra. ¡Captúrala!',
                steps: [
                  {
                    acceptedUcis: ['d1d5'],
                    commonMistakes: {
                      d1d4: 'Si te detienes en d4, la torre negra simplemente captura la tuya en el siguiente turno.',
                      d1a1: 'Te apartas de la columna d abierta y pierdes la oportunidad de capturar gratis.',
                    },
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
                    commonMistakes: {
                      c2b3: 'Te sales de la diagonal b1-h7 y permites que la torre negra escape a salvo.',
                      c2d1: 'Retroceder deja escapar la torre de e4.',
                    },
                    praise: '¡Excelente visión diagonal! El alfil en c2 controla toda la diagonal b1-h7.',
                    whyNotHint: 'Sigue la diagonal de casillas claras desde c2 hasta encontrar la torre negra en e4.',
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
                    commonMistakes: {
                      e2e5: 'Mover a e5 no captura ninguna pieza y el alfil negro de b5 escapa.',
                      e2e7: 'De7 no captura el alfil y permite que las Negras se reorganicen.',
                    },
                    praise: '¡Muy bien! La dama domina la diagonal a6-f1 y captura el alfil sin oposición.',
                    whyNotHint: 'Mira en diagonal desde e2 hacia el flanco de dama: el alfil de b5 está indefenso.',
                    hintArrow: { from: 'e2', to: 'b5', brush: 'green' },
                  },
                ],
              },
              {
                id: 'ex-1-1-d',
                fen: '6k1/5pp1/4p3/5b2/2n5/8/2Q3PP/6K1 w - - 0 1',
                orientation: 'w',
                prompt: 'Tu dama ataca dos piezas negras, pero solo una está indefensa. Captura la pieza segura.',
                steps: [
                  {
                    acceptedUcis: ['c2c4'],
                    commonMistakes: {
                      c2f5: '¡Trampa! El alfil de f5 está defendido por el peón de e6; tras exf5 perderías tu dama (9) por un alfil (3).',
                      c2a4: 'No capturas nada y permites que el caballo negro de c4 se ponga a salvo.',
                    },
                    praise: '¡Dxc4! Comprobaste qué pieza estaba defendida antes de capturar y ganaste el caballo gratis.',
                    whyNotHint: 'El alfil de f5 está protegido por e6, pero el caballo de c4 está en tu columna sin defensa.',
                    hintArrow: { from: 'c2', to: 'c4', brush: 'green' },
                  },
                ],
              },
            ],
          },
          {
            id: 'f-1-1-theory-2',
            sectionId: 'sec-1-rook-bishop-queen',
            kind: 'theory',
            title: 'Teoría 2: Coordinación de piezas largas',
            subtitle: 'Torres dobladas, pareja de alfiles y baterías letales',
            theorySteps: [
              {
                fen: '3r2k1/2R2ppp/8/8/8/8/5PPP/2R3K1 w - - 0 1',
                orientation: 'w',
                headline: 'Torres dobladas y dominio de la séptima fila',
                explanation:
                  'Cuando colocas tus dos torres en la misma columna abierta ("torres dobladas"), se protegen entre sí y duplican la presión. Si una invade la séptima fila (c7), paraliza al rey y ataca los peones enemigos desde atrás.',
                tip: 'Una torre en la séptima fila suele valer un peón entero de compensación por la actividad que genera.',
                arrows: [
                  { from: 'c1', to: 'c7', brush: 'green' },
                  { from: 'c7', to: 'g7', brush: 'yellow' },
                ],
                highlightSquares: [
                  { square: 'c7', brush: 'green' },
                  { square: 'c1', brush: 'blue' },
                ],
              },
              {
                fen: '6k1/5ppp/8/8/3BB3/8/5PPP/6K1 w - - 0 1',
                orientation: 'w',
                headline: 'La Pareja de Alfiles: control total de ambos colores',
                explanation:
                  'Un alfil de casillas oscuras (d4) junto a un alfil de casillas claras (e4) borra su debilidad individual. En posiciones abiertas, los dos alfiles cruzan todo el tablero como un escudo láser imposible de atravesar.',
                tip: 'En posiciones abiertas con peones en ambos flancos, conservar la pareja de alfiles es una gran ventaja.',
                arrows: [
                  { from: 'd4', to: 'h8', brush: 'green' },
                  { from: 'd4', to: 'a7', brush: 'green' },
                  { from: 'e4', to: 'h7', brush: 'yellow' },
                  { from: 'e4', to: 'b7', brush: 'yellow' },
                ],
                highlightSquares: [
                  { square: 'd4', brush: 'blue' },
                  { square: 'e4', brush: 'yellow' },
                ],
              },
              {
                fen: '6k1/5ppp/8/8/8/3Q4/2B2PPP/6K1 w - - 0 1',
                orientation: 'w',
                headline: 'La Batería Dama + Alfil (el cañón diagonal)',
                explanation:
                  'Alinear la dama y un alfil en la misma diagonal (aquí b1-h7) crea una batería demoledora. Si la dama va delante (Dd3) respaldada por el alfil (Ac2), amenaza entrar directamente en h7 con jaque mate.',
                tip: 'Cuando ataques el enroque con Dama + Alfil, intenta que la dama vaya delante para rematar en h7/g7.',
                arrows: [
                  { from: 'c2', to: 'h7', brush: 'yellow' },
                  { from: 'd3', to: 'h7', brush: 'green' },
                ],
                highlightSquares: [
                  { square: 'h7', brush: 'red' },
                  { square: 'd3', brush: 'green' },
                ],
              },
            ],
          },
          {
            id: 'f-1-1-challenge',
            sectionId: 'sec-1-rook-bishop-queen',
            kind: 'challenge',
            title: 'Desafío: Precisión y coordinación',
            subtitle: 'Resuelve capturas seguras y combinaciones en 2 y 3 jugadas',
            exercises: [
              {
                id: 'ex-1-1-ch1',
                fen: '6k1/5pp1/6p1/8/2b2n2/8/2R5/6K1 w - - 0 1',
                orientation: 'w',
                prompt: 'Hay dos piezas negras en la fila 4. Captura la que está alineada con tu torre sin perder tiempo.',
                steps: [
                  {
                    acceptedUcis: ['c2c4'],
                    commonMistakes: {
                      c2d2: 'Si apartas la torre a d2, las Negras salvan su alfil de c4.',
                      c2c3: 'Acercarte sin capturar solo avisa al rival para que retire el alfil.',
                    },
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
                prompt: 'El caballo de b4 está sin defensa. Captúralo con la dama sin cruzar a casillas vigiladas por la torre negra.',
                steps: [
                  {
                    acceptedUcis: ['b2b4'],
                    commonMistakes: {
                      b2e5: '¡Cuidado! La torre negra de e8 controla toda la columna e y capturaría tu dama gratis.',
                      b2b3: 'No capturas el caballo y permites que salte a d5 o c6.',
                    },
                    praise: '¡Genial! Tu dama captura en b4 a salvo, lejos de la torre de e8.',
                    whyNotHint: 'Tu dama está en la columna b justo debajo del caballo negro indefenso en b4.',
                    hintArrow: { from: 'b2', to: 'b4', brush: 'green' },
                  },
                ],
              },
              {
                id: 'ex-1-1-ch3',
                fen: '6k1/5pp1/7p/1r6/8/8/3Q1PPP/6K1 w - - 0 1',
                orientation: 'w',
                prompt: 'Calcula en 3 jugadas: da jaque primero para empujar al rey negro a una diagonal donde tu dama pueda dar doble ataque y ganar la torre de b5.',
                steps: [
                  {
                    acceptedUcis: ['d2d8'],
                    opponentReplyUci: 'g8h7',
                    commonMistakes: {
                      d2d3: 'Sin dar jaque primero en d8, el rey negro sigue en g8 y las Negras salvan fácilmente su torre de b5.',
                      d2d5: '¡Error grave! La torre negra de b5 controla la quinta fila y captura tu dama gratis.',
                    },
                    praise: '¡Dd8+! Obligas al rey negro a salir a h7, justo en la diagonal b1-h7.',
                    whyNotHint: 'Sube tu dama a la octava fila (d8) para forzar Rh7.',
                    hintArrow: { from: 'd2', to: 'd8', brush: 'green' },
                  },
                  {
                    acceptedUcis: ['d8d3'],
                    opponentReplyUci: 'h7g8',
                    commonMistakes: {
                      d8d5: 'La torre negra de b5 captura tu dama en d5.',
                      d8b8: 'Atacas la torre sin jaque y las Negras la salvan dando jaque en b1.',
                    },
                    praise: '¡Dd3+! Doble ataque magistral en diagonal: das jaque al rey de h7 y atacas a la torre de b5 a la vez.',
                    whyNotHint: 'Baja la dama a d3 para dar jaque por la diagonal h7-b1 mientras atacas la torre de b5.',
                    hintArrow: { from: 'd8', to: 'd3', brush: 'green' },
                  },
                  {
                    acceptedUcis: ['d3b5'],
                    praise: '¡Dxb5! Has ganado una torre entera combinando columnas y diagonales.',
                    whyNotHint: 'Recoge tu premio capturando la torre indefensa en b5.',
                    hintArrow: { from: 'd3', to: 'b5', brush: 'green' },
                  },
                ],
              },
              {
                id: 'ex-1-1-ch4',
                fen: '3rr1k1/5p1p/6p1/8/8/2B5/4RPPP/4R1K1 w - - 0 1',
                orientation: 'w',
                prompt: 'Coordina tus torres dobladas con el alfil de c3 (que ya controla g7) para dar jaque mate forzado en 2 jugadas.',
                steps: [
                  {
                    acceptedUcis: ['e2e8'],
                    opponentReplyUci: 'd8e8',
                    commonMistakes: {
                      c3f6: 'Te apartas de la presión inmediata en la columna e y las Negras cambian torres defendiendo la octava fila.',
                    },
                    praise: '¡Txe8+! Como el alfil de c3 corta g7, la única respuesta legal de las Negras es Txe8.',
                    whyNotHint: 'Usa tu torre delantera de e2 para capturar en e8 con jaque.',
                    hintArrow: { from: 'e2', to: 'e8', brush: 'green' },
                  },
                  {
                    acceptedUcis: ['e1e8'],
                    praise: '¡Txe8# Jaque mate! La coordinación entre torres dobladas y el alfil en gran diagonal no deja escapatoria.',
                    whyNotHint: 'Remata capturando la torre negra en e8 con tu segunda torre.',
                    hintArrow: { from: 'e1', to: 'e8', brush: 'green' },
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
        summary: 'Domina el salto del caballo, las cadenas de peones y el papel activo del rey.',
        lessons: [
          {
            id: 'f-1-2-theory',
            sectionId: 'sec-2-knight-king-pawn',
            kind: 'theory',
            title: 'Teoría 1: El salto en L y la fuerza del peón',
            subtitle: 'Las piezas de corto alcance y por qué el centro las transforma',
            theorySteps: [
              {
                fen: '4k3/8/8/8/3N4/8/8/4K3 w - - 0 1',
                orientation: 'w',
                headline: 'El Caballo: la única pieza que salta',
                explanation:
                  'El caballo mueve en forma de "L" (dos casillas en una dirección y una en perpendicular) y siempre aterriza en una casilla de distinto color al de salida. Puede saltar por encima de piezas propias y rivales.',
                tip: 'Desde una casilla blanca el caballo SIEMPRE salta a una casilla negra, y viceversa.',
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
                  'Desde su fila inicial (fila 2 para Blancas, fila 7 para Negras) el peón puede avanzar 1 o 2 casillas. Después avanza solo de 1 en 1 y jamás retrocede. Para capturar, ataca una casilla en diagonal hacia delante.',
                tip: 'Como los peones no pueden volver atrás, cada avance deja huecos permanentes en las casillas que ya no vigilan.',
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
                headline: 'El Rey: un paso seguro en cualquier dirección',
                explanation:
                  'El rey mueve exactamente una casilla en cualquier dirección, pero NUNCA puede entrar en una casilla atacada por una pieza rival ni colocarse al lado del otro rey. Aquí la torre negra corta toda la columna e.',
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
              {
                fen: '4k3/8/8/8/3N4/8/8/4K2N w - - 0 1',
                orientation: 'w',
                headline: 'Caballo en el centro vs. caballo en el borde',
                explanation:
                  'Compara estos dos caballos blancos: el de d4 domina 8 casillas en todas direcciones, mientras que el de h1 solo controla 2 casillas (f2 y g3). Un viejo proverbio dice: "Caballo en el borde, desgracia y desorden".',
                tip: 'Lleva tus caballos hacia el centro (c3, d4, e4, f3) desde las primeras jugadas.',
                arrows: [
                  { from: 'h1', to: 'g3', brush: 'red' },
                  { from: 'h1', to: 'f2', brush: 'red' },
                  { from: 'd4', to: 'e6', brush: 'green' },
                  { from: 'd4', to: 'c6', brush: 'green' },
                ],
                highlightSquares: [
                  { square: 'd4', brush: 'green' },
                  { square: 'h1', brush: 'red' },
                ],
              },
            ],
          },
          {
            id: 'f-1-2-practice',
            sectionId: 'sec-2-knight-king-pawn',
            kind: 'practice',
            title: 'Práctica 1: Saltos y capturas',
            subtitle: 'Entrena el salto sobre piezas, la captura diagonal y la defensa del rey',
            exercises: [
              {
                id: 'ex-1-2-a',
                fen: '6k1/8/4q3/8/3N4/8/8/6K1 w - - 0 1',
                orientation: 'w',
                prompt: '¡La dama negra ha caído en la L de tu caballo! Captúrala.',
                steps: [
                  {
                    acceptedUcis: ['d4e6'],
                    commonMistakes: {
                      d4c6: 'Saltaste hacia el lado izquierdo y dejaste viva a la dama negra de e6.',
                      d4f5: 'Desde f5 ya no capturas la dama y las Negras la ponen a salvo.',
                    },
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
                    commonMistakes: {
                      d4d5: 'Avanzar de frente deja escapar al caballo negro; el peón captura en diagonal.',
                    },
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
                    commonMistakes: {
                      g2f2: 'Solo apartas el rey y dejas vivo el peón enemigo en lugar de eliminarlo gratis.',
                      g2h2: 'Dejas avanzar el peón peligroso hacia la coronación.',
                    },
                    praise: '¡Bien visto! Capturar la pieza que da jaque con el rey (si está indefensa) resuelve el peligro y gana material.',
                    whyNotHint: 'Como el peón de f3 no está defendido por nadie, el rey puede capturarlo directamente.',
                    hintArrow: { from: 'g2', to: 'f3', brush: 'green' },
                  },
                ],
              },
              {
                id: 'ex-1-2-d',
                fen: '6k1/5ppp/3p4/2p1p3/2PPPr2/3N4/5PPP/6K1 w - - 0 1',
                orientation: 'w',
                prompt: 'El centro está cerrado por peones, pero el caballo salta sobre ellos. Captura la pieza indefensa con tu caballo.',
                steps: [
                  {
                    acceptedUcis: ['d3f4'],
                    commonMistakes: {
                      d3e5: '¡Cuidado! El peón negro de e5 está defendido por el peón de d6; perderías tu caballo por un peón.',
                      d3c5: 'El peón de c5 está defendido por d6; perderías tu caballo y la torre de f4 escapa.',
                    },
                    praise: '¡Cxf4! Saltaste por encima de los peones para ganar una torre entera sin riesgo.',
                    whyNotHint: 'Desde d3 tu caballo alcanza en forma de L la torre negra indefensa en f4.',
                    hintArrow: { from: 'd3', to: 'f4', brush: 'green' },
                  },
                ],
              },
            ],
          },
          {
            id: 'f-1-2-theory-2',
            sectionId: 'sec-2-knight-king-pawn',
            kind: 'theory',
            title: 'Teoría 2: Geometría del caballo y rey activo',
            subtitle: 'Rutas de 2 saltos, cadenas de peones y activación del rey en el final',
            theorySteps: [
              {
                fen: '4k3/8/8/4b3/8/3N4/8/4K3 w - - 0 1',
                orientation: 'w',
                headline: 'Cómo calcular rutas de caballo en 2 saltos',
                explanation:
                  'Al caballo le cuesta mucho llegar a casillas en diagonal a dos pasos (como de d3 a f5 necesita 4 saltos), pero llega muy rápido a casillas cercanas de igual color en solo 2 saltos. Identificar estas rutas te ayuda a planear ataques dobles.',
                tip: 'Un caballo necesita un número PAR de jugadas para llegar a una casilla del mismo color e IMPAR para el color opuesto.',
                arrows: [
                  { from: 'd3', to: 'f4', brush: 'green' },
                  { from: 'f4', to: 'e6', brush: 'yellow' },
                ],
                highlightSquares: [
                  { square: 'd3', brush: 'blue' },
                  { square: 'e5', brush: 'red' },
                ],
              },
              {
                fen: '4k3/8/8/8/2P5/1P1P4/8/4K3 w - - 0 1',
                orientation: 'w',
                headline: 'Peones conectados: fuerza en cadena',
                explanation:
                  'Cuando los peones se protegen unos a otros en diagonal (b3 y d3 defienden a c4), forman una cadena sólida que quita casillas a los caballos y alfiles enemigos sin necesitar piezas que los defiendan.',
                tip: 'Evita avanzar peones sin apoyo si luego quedarán aislados y fáciles de capturar.',
                arrows: [
                  { from: 'b3', to: 'c4', brush: 'green' },
                  { from: 'd3', to: 'c4', brush: 'green' },
                ],
                highlightSquares: [{ square: 'c4', brush: 'green' }],
              },
              {
                fen: '8/5pk1/5p2/8/4K3/8/5P2/8 w - - 0 1',
                orientation: 'w',
                headline: 'El Rey activo: pieza de ataque en el final',
                explanation:
                  'En la apertura y medio juego el rey se esconde tras su enroque. Pero cuando desaparecen las damas y quedan pocas piezas, el rey sale al centro (e4) y se convierte en una pieza de lucha de unos 4 puntos que captura peones y escolta los tuyos.',
                tip: 'Un rey pasivo en la primera fila suele perder finales que un rey centralizado gana sin esfuerzo.',
                arrows: [
                  { from: 'e4', to: 'd5', brush: 'green' },
                  { from: 'e4', to: 'f5', brush: 'green' },
                ],
                highlightSquares: [{ square: 'e4', brush: 'green' }],
              },
            ],
          },
          {
            id: 'f-1-2-challenge',
            sectionId: 'sec-2-knight-king-pawn',
            kind: 'challenge',
            title: 'Desafío: Caballo, peón y rey en acción',
            subtitle: 'Ejecuta horquillas de caballo y peón y calcula con precisión',
            exercises: [
              {
                id: 'ex-1-2-ch1',
                fen: '5k2/5ppp/1q6/4N3/8/8/5PPP/6K1 w - - 0 1',
                orientation: 'w',
                prompt: 'El rey negro y su dama están en casillas oscuras. Encuentra el salto de caballo que ataca ambos a la vez y captura la dama en 2 jugadas.',
                steps: [
                  {
                    acceptedUcis: ['e5d7'],
                    opponentReplyUci: 'f8e7',
                    commonMistakes: {
                      e5f7: 'Solo capturas un peón y el rey negro te captura el caballo gratis.',
                      e5c4: 'Atacas la dama sin jaque y las Negras la apartan fácilmente a salvo.',
                    },
                    praise: '¡Cd7+! Ataque doble impecable al rey de f8 y a la dama de b6.',
                    whyNotHint: 'Salta a d7 para dar jaque al rey de f8 mientras apuntas a la dama de b6.',
                    hintArrow: { from: 'e5', to: 'd7', brush: 'green' },
                  },
                  {
                    acceptedUcis: ['d7b6'],
                    praise: '¡Cxb6! Has ganado la dama negra aprovechando la geometría en L del caballo.',
                    whyNotHint: 'Captura la dama negra en b6 con tu caballo.',
                    hintArrow: { from: 'd7', to: 'b6', brush: 'green' },
                  },
                ],
              },
              {
                id: 'ex-1-2-ch2',
                fen: '6k1/5ppp/8/3n1r2/8/8/4PPPP/6K1 w - - 0 1',
                orientation: 'w',
                prompt: 'Usa el avance doble inicial de tu peón para atacar dos piezas negras a la vez y ganar una pieza en 2 jugadas.',
                steps: [
                  {
                    acceptedUcis: ['e2e4'],
                    opponentReplyUci: 'f5e5',
                    commonMistakes: {
                      e2e3: 'Si avanzas solo una casilla, no atacas ninguna pieza y las Negras se salvan sin pérdidas.',
                    },
                    praise: '¡e4! El avance doble de salida crea una horquilla mortal contra el caballo de d5 y la torre de f5.',
                    whyNotHint: 'Avanza tu peón de e2 dos casillas hasta e4 para atacar d5 y f5 simultáneamente.',
                    hintArrow: { from: 'e2', to: 'e4', brush: 'green' },
                  },
                  {
                    acceptedUcis: ['e4d5'],
                    praise: '¡exd5! Al salvar las Negras su torre, tu peón cobra el caballo limpio.',
                    whyNotHint: 'Captura el caballo negro en d5 en diagonal con tu peón.',
                    hintArrow: { from: 'e4', to: 'd5', brush: 'green' },
                  },
                ],
              },
              {
                id: 'ex-1-2-ch3',
                fen: '8/5k2/8/5p2/6K1/8/6P1/8 w - - 0 1',
                orientation: 'w',
                prompt: 'Final de reyes y peones: usa tu rey activo para capturar el peón negro indefenso y quedarte con un peón pasado ganador.',
                steps: [
                  {
                    acceptedUcis: ['g4f5'],
                    commonMistakes: {
                      g4g5: 'Te adelantas sin capturar y permites que el peón negro escape o que el rey negro se acerque a defenderlo.',
                      g4h4: 'Retroceder regala la iniciativa y deja vivo al peón enemigo.',
                    },
                    praise: '¡Rxf5! El rey activo elimina el último peón negro y ahora tu peón de g2 coronará con facilidad.',
                    whyNotHint: 'El peón negro de f5 no está defendido por el rey de f7: captúralo con tu rey.',
                    hintArrow: { from: 'g4', to: 'f5', brush: 'green' },
                  },
                ],
              },
              {
                id: 'ex-1-2-ch4',
                fen: '8/5ppp/5k2/8/1r6/2N5/5PPP/6K1 w - - 0 1',
                orientation: 'w',
                prompt: 'Encuentra la única casilla segura de salto que da jaque al rey negro y gana la torre de b4 en 2 jugadas.',
                steps: [
                  {
                    acceptedUcis: ['c3d5'],
                    opponentReplyUci: 'f6e5',
                    commonMistakes: {
                      c3e4: '¡Trampa! Aunque Ce4+ da jaque, la torre negra de b4 controla la fila 4 y captura tu caballo gratis.',
                      c3a4: 'Atacas la torre sin jaque y la torre negra simplemente se retira.',
                    },
                    praise: '¡Cd5+! Jaque al rey de f6 y ataque simultáneo a la torre de b4 desde una casilla segura.',
                    whyNotHint: 'Salta a d5 (evitando e4, que está vigilada por la torre de b4).',
                    hintArrow: { from: 'c3', to: 'd5', brush: 'green' },
                  },
                  {
                    acceptedUcis: ['d5b4'],
                    praise: '¡Cxb4! Torre capturada limpiamente gracias a calcular la seguridad de la casilla de salto.',
                    whyNotHint: 'Ahora captura la torre negra en b4.',
                    hintArrow: { from: 'd5', to: 'b4', brush: 'green' },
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
        summary: 'Enroque corto y largo, captura al paso, coronación y sus reglas límite.',
        lessons: [
          {
            id: 'f-2-3-theory',
            sectionId: 'sec-3-special-moves',
            kind: 'theory',
            title: 'Teoría 1: Enroque, al paso y coronación',
            subtitle: 'Domina las tres reglas especiales sin cometer ilegalidades',
            theorySteps: [
              {
                fen: 'r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 4 4',
                orientation: 'w',
                headline: 'El Enroque Corto (O-O): seguridad y torre activa',
                explanation:
                  'Si ni el rey ni la torre se han movido, no hay piezas entre ellos y el rey no está en jaque ni atraviesa casillas atacadas, el rey avanza dos casillas hacia la torre (e1→g1) y la torre salta a su lado (h1→f1).',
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
                fen: 'r3k2r/pppq1ppp/2npbn2/2b1p3/4P3/2NPBN2/PPPQ1PPP/R3K2R w KQkq - 6 7',
                orientation: 'w',
                headline: 'El Enroque Largo (O-O-O): rey seguro y torre central',
                explanation:
                  'En el flanco de dama el rey también mueve exactamente dos casillas (e1→c1) y la torre de a1 salta directamente a la columna central d1. Es más agresivo porque activa al instante tu torre hacia el centro.',
                tip: 'Después de enrocar largo, suele ser útil jugar Rb1 para resguardar el peón de a2.',
                arrows: [
                  { from: 'e1', to: 'c1', brush: 'green' },
                  { from: 'a1', to: 'd1', brush: 'blue' },
                ],
                highlightSquares: [
                  { square: 'c1', brush: 'green' },
                  { square: 'd1', brush: 'blue' },
                ],
              },
              {
                fen: 'rnbqkbnr/ppp1p1pp/8/3pPp2/8/8/PPPP1PPP/RNBQKBNR w KQkq f6 0 3',
                orientation: 'w',
                headline: 'Captura al paso (En Passant)',
                explanation:
                  'Si tu peón está en la quinta fila (e5) y un peón rival vecino salta dos casillas desde su salida (f7-f5), SOLO en la jugada inmediatamente siguiente puedes capturarlo en diagonal como si solo hubiera avanzado una casilla (e5xf6).',
                tip: 'Si dejas pasar un turno sin hacerla, pierdes el derecho a esa captura al paso.',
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
                  'Cuando un peón alcanza la octava fila (o la primera para Negras), se transforma de inmediato en Dama, Torre, Alfil o Caballo (incluso aunque ya tengas una dama en el tablero).',
                arrows: [{ from: 'e7', to: 'e8', brush: 'green' }],
                highlightSquares: [{ square: 'e8', brush: 'yellow' }],
              },
            ],
          },
          {
            id: 'f-2-3-practice',
            sectionId: 'sec-3-special-moves',
            kind: 'practice',
            title: 'Práctica 1: Ejecuta las jugadas especiales',
            subtitle: 'Enroque corto, enroque largo, captura al paso y coronación',
            exercises: [
              {
                id: 'ex-2-3-a',
                fen: 'r1bqkb1r/1ppp1ppp/p1n2n2/4p3/B3P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 2 5',
                orientation: 'w',
                prompt: 'En esta Apertura Española ya has desarrollado tu alfil y caballo. Pon a salvo tu rey y activa la torre de h1 realizando el enroque corto.',
                steps: [
                  {
                    acceptedUcis: ['e1g1'],
                    commonMistakes: {
                      e1f1: 'Si mueves el rey solo una casilla a f1, pierdes el enroque y encierras tu torre de h1.',
                      h1f1: 'Mover la torre a f1 te hace perder el derecho al enroque corto.',
                      b1c3: 'Desarrollar el caballo deja todavía tu rey en el centro sin enrocar; aquí el enroque corto es prioritario.',
                    },
                    praise: '¡Enroque corto (O-O)! Tu rey descansa seguro en g1 y la torre de f1 entra en juego lista para dominar la columna e.',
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
                    commonMistakes: {
                      e5e6: 'Si solo avanzas a e6, pierdes el derecho al paso y el peón negro de f5 queda vivo para correr.',
                    },
                    praise: '¡Exacto! Capturaste al paso en f6 y abriste camino limpio hacia la coronación.',
                    whyNotHint: 'Mueve tu peón de e5 en diagonal a la casilla f6 por donde pasó el peón negro.',
                    hintArrow: { from: 'e5', to: 'f6', brush: 'green' },
                  },
                ],
              },
              {
                id: 'ex-2-3-c',
                fen: '7k/4P3/6K1/8/8/8/8/8 w - - 0 1',
                orientation: 'w',
                prompt: 'Corona tu peón a Dama (o Torre) para dar jaque mate instantáneo en la octava fila.',
                steps: [
                  {
                    acceptedUcis: ['e7e8q', 'e7e8r'],
                    commonMistakes: {
                      e7e8n: 'Coronar a Caballo no da mate y deja un final imposible de ganar solo con caballo.',
                      e7e8b: 'Coronar a Alfil no da mate y es tablas insuficientes.',
                    },
                    praise: '¡Jaque mate por coronación! Al coronar en e8, tu rey en g6 corta todas las salidas del rey negro.',
                    whyNotHint: 'Avanza el peón de e7 a e8 y elige Dama (o Torre) para cerrar la fila 8.',
                    hintArrow: { from: 'e7', to: 'e8', brush: 'green' },
                  },
                ],
              },
              {
                id: 'ex-2-3-d',
                fen: 'r2qk2r/ppp2ppp/2n2n2/2b5/8/2N1BN2/PPPQ1PPP/R3K2R w KQkq - 0 9',
                orientation: 'w',
                prompt: 'La columna d está completamente abierta frente a la dama negra. Realiza el enroque largo para poner tu rey a salvo y activar la torre en d1.',
                steps: [
                  {
                    acceptedUcis: ['e1c1'],
                    commonMistakes: {
                      e1d1: 'Mover el rey a d1 te quita el enroque y deja la torre de a1 sin participar.',
                      a1d1: 'Mover la torre a d1 deja a tu rey todavía en el centro sin enrocar.',
                    },
                    praise: '¡O-O-O! En una sola jugada resguardas al rey en c1 y colocas tu torre en d1 apuntando directo a la dama negra.',
                    whyNotHint: 'Mueve el rey dos casillas hacia la izquierda (e1 a c1) para ejecutar el enroque largo.',
                    hintArrow: { from: 'e1', to: 'c1', brush: 'green' },
                  },
                ],
              },
            ],
          },
          {
            id: 'f-2-3-theory-2',
            sectionId: 'sec-3-special-moves',
            kind: 'theory',
            title: 'Teoría 2: Casos límite y sutilezas',
            subtitle: 'Excepciones del enroque, clavadas al paso y subcoronaciones tácticas',
            theorySteps: [
              {
                fen: '4k3/ppp2pbp/b7/8/8/8/PPP2PPP/R3K2R w KQ - 0 1',
                orientation: 'w',
                headline: 'Regla sutil del enroque: la torre SÍ puede estar atacada',
                explanation:
                  'El rey nunca puede enrocar si está en jaque o atraviesa una casilla atacada (aquí Aa6 controla f1, así que O-O es ILEGAL). Sin embargo, la restricción es SOLO para el rey: aunque Ag7 ataque tu torre de a1, ¡O-O-O es 100% LEGAL!',
                tip: 'En el enroque largo, aunque b1 o a1 estén atacadas, puedes enrocar mientras e1, d1 y c1 estén seguras.',
                arrows: [
                  { from: 'a6', to: 'f1', brush: 'red' },
                  { from: 'g7', to: 'a1', brush: 'yellow' },
                  { from: 'e1', to: 'c1', brush: 'green' },
                ],
                highlightSquares: [
                  { square: 'f1', brush: 'red' },
                  { square: 'c1', brush: 'green' },
                ],
              },
              {
                fen: '4k3/8/8/r2pP2K/8/8/8/8 w - d6 0 1',
                orientation: 'w',
                headline: 'Captura al paso prohibida por clavada horizontal',
                explanation:
                  'Una rareza reglamentaria fascinante: aquí las Negras jugaron d7-d5, pero e5xd6 es ILEGAL. ¿Por qué? Porque desaparecerían los dos peones de la 5.ª fila a la vez y tu rey de h5 quedaría expuesto al jaque directo de la torre negra en a5.',
                tip: 'Por el contrario, a veces capturar al paso destapa un jaque descubierto tuyo sobre el rey rival.',
                arrows: [
                  { from: 'a5', to: 'h5', brush: 'red' },
                  { from: 'e5', to: 'd6', brush: 'yellow' },
                ],
                highlightSquares: [
                  { square: 'h5', brush: 'red' },
                  { square: 'a5', brush: 'red' },
                ],
                lastMove: ['d7', 'd5'],
              },
              {
                fen: '8/6P1/5K1k/7p/5P1P/8/8/8 w - - 0 1',
                orientation: 'w',
                headline: 'Subcoronación a Torre: evitar el ahogado',
                explanation:
                  'Casi siempre coronarás a Dama, pero hay dos excepciones vitales: 1) Coronar a Caballo para dar horquilla con jaque, y 2) Coronar a Torre cuando la Dama causaría tablas por ahogado (aquí g8=D quita h7 en diagonal y ahoga al rey negro, ¡pero g8=T gana!).',
                tip: 'Antes de pulsar "Dama" en un final con ventaja aplastante, comprueba siempre si el rey rival queda ahogado.',
                arrows: [
                  { from: 'g7', to: 'g8', brush: 'green' },
                  { from: 'g8', to: 'h7', brush: 'red' },
                ],
                highlightSquares: [
                  { square: 'h6', brush: 'yellow' },
                  { square: 'h7', brush: 'green' },
                ],
              },
            ],
          },
          {
            id: 'f-2-3-challenge',
            sectionId: 'sec-3-special-moves',
            kind: 'challenge',
            title: 'Desafío: Reglas especiales de maestro',
            subtitle: 'Aplica enroques límite, al paso con jaque descubierto y subcoronaciones',
            exercises: [
              {
                id: 'ex-2-3-ch1',
                fen: 'r3k2r/p1p2ppp/4p3/8/8/B5P1/PPP2PBP/6K1 b kq - 0 1',
                orientation: 'b',
                prompt: 'Juegas con Negras: el alfil blanco de a3 bloquea tu enroque corto (controla f8) y el de g2 ataca directamente tu torre de a8. ¡Salva la torre y resguarda al rey en una sola jugada especial!',
                steps: [
                  {
                    acceptedUcis: ['e8c8'],
                    commonMistakes: {
                      a8b8: 'Apartar la torre a b8 te hace perder el enroque largo y deja tu rey atrapado en el centro.',
                      e8d7: 'Mover el rey a d7 pierde el enroque y regala la torre de a8 al alfil blanco de g2.',
                    },
                    praise: '¡O-O-O! Aunque tu torre de a8 estaba atacada por Ag2, tu rey no pasó por ninguna casilla atacada: el enroque largo es 100% legal y rescata la torre.',
                    whyNotHint: 'Ejecuta el enroque largo con Negras llevando el rey de e8 a c8.',
                    hintArrow: { from: 'e8', to: 'c8', brush: 'green' },
                  },
                ],
              },
              {
                id: 'ex-2-3-ch2',
                fen: '4k3/2q5/8/3pP3/8/8/8/4R1K1 w - d6 0 1',
                orientation: 'w',
                prompt: 'Las Negras acaban de jugar d7-d5. Usa la captura al paso para destapar un jaque descubierto de tu torre y ganar la dama negra en 2 jugadas.',
                lastMove: ['d7', 'd5'],
                steps: [
                  {
                    acceptedUcis: ['e5d6'],
                    opponentReplyUci: 'e8d7',
                    commonMistakes: {
                      e5e6: 'Avanzar el peón no abre la columna e ni ataca a la dama negra de c7.',
                      e1e3: 'Desaprovechas tu única oportunidad de capturar al paso en este turno.',
                    },
                    praise: '¡exd6+! La captura al paso libera la columna e para dar jaque descubierto con la torre mientras tu peón ataca la dama en c7.',
                    whyNotHint: 'Captura al paso en d6 con tu peón de e5.',
                    hintArrow: { from: 'e5', to: 'd6', brush: 'green' },
                  },
                  {
                    acceptedUcis: ['d6c7'],
                    praise: '¡dxc7! Has ganado la dama entera gracias a una captura al paso táctica.',
                    whyNotHint: 'Captura la dama negra en c7 con tu peón de d6.',
                    hintArrow: { from: 'd6', to: 'c7', brush: 'green' },
                  },
                ],
              },
              {
                id: 'ex-2-3-ch3',
                fen: '8/8/8/p1p5/P7/K1k5/1p6/8 b - - 0 1',
                orientation: 'b',
                prompt: 'Juegas con Negras: ¡cuidado con ahogar al rey blanco en a3! Subcorona en b1 a la pieza exacta para evitar tablas y da mate en 3 jugadas.',
                steps: [
                  {
                    acceptedUcis: ['b2b1r'],
                    opponentReplyUci: 'a3a2',
                    commonMistakes: {
                      b2b1q: '¡Ahogado inmediato! La dama en b1 controla a2 en diagonal sin dar jaque y el rey blanco queda sin jugadas legales.',
                      b2b1b: '¡Ahogado! El alfil en b1 también controla a2 en diagonal sin dar jaque.',
                    },
                    praise: '¡b1=T! Subcoronación precisa a Torre: dejas libre a2 para evitar el ahogado y forzar Ra2.',
                    whyNotHint: 'Corona en b1 eligiendo TORRE para no controlar a2 en diagonal.',
                    hintArrow: { from: 'b2', to: 'b1', brush: 'green' },
                  },
                  {
                    acceptedUcis: ['c3c2'],
                    opponentReplyUci: 'a2a3',
                    commonMistakes: {
                      b1a1: 'Si juegas Ta1+, el rey blanco de a2 captura tu torre gratis.',
                    },
                    praise: '¡Rc2! Cortas la columna b y obligas al rey blanco a regresar a a3.',
                    whyNotHint: 'Baja tu rey a c2 para preparar el mate imparable en a1.',
                    hintArrow: { from: 'c3', to: 'c2', brush: 'green' },
                  },
                  {
                    acceptedUcis: ['b1a1'],
                    praise: '¡Ta1# Jaque mate! Tu rey en c2 y tu peón en c5 sellan todas las salidas del rey blanco.',
                    whyNotHint: 'Mueve la torre a a1 para dar jaque mate por la columna a.',
                    hintArrow: { from: 'b1', to: 'a1', brush: 'green' },
                  },
                ],
              },
              {
                id: 'ex-2-3-ch4',
                fen: '8/3P1k2/2q5/8/8/5p2/8/6K1 w - - 0 1',
                orientation: 'w',
                prompt: 'Las Negras amenazan mate en 1 con Dg2#. Encuentra la única coronación que te salva y gana la dama en 2 jugadas.',
                steps: [
                  {
                    acceptedUcis: ['d7d8n'],
                    opponentReplyUci: 'f7f6',
                    commonMistakes: {
                      d7d8q: '¡Mate en contra! Si coronas Dama no das jaque y las Negras te dan mate inmediato con Dg2# (apoyada por el peón de f3).',
                      d7d8r: 'No das jaque y las Negras rematan con Dg2#.',
                    },
                    praise: '¡d8=C+!! Subcoronación salvadora: das jaque al rey de f7 y atacas a la dama de c6 a la vez.',
                    whyNotHint: 'Corona en d8 eligiendo CABALLO para dar jaque doble sobre f7 y c6.',
                    hintArrow: { from: 'd7', to: 'd8', brush: 'green' },
                  },
                  {
                    acceptedUcis: ['d8c6'],
                    praise: '¡Cxc6! Eliminaste la dama atacante y convertiste una derrota en victoria total.',
                    whyNotHint: 'Captura la dama negra en c6 con tu nuevo caballo.',
                    hintArrow: { from: 'd8', to: 'c6', brush: 'green' },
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
        summary: 'Defensas ante jaque y jaque doble, dar mate sin ahogar y recursos de tablas.',
        lessons: [
          {
            id: 'f-2-4-theory',
            sectionId: 'sec-4-check-mate-stalemate',
            kind: 'theory',
            title: 'Teoría 1: Jaque, mate, ahogado y jaque doble',
            subtitle: 'Las leyes definitivas que deciden el final de toda partida',
            theorySteps: [
              {
                fen: '4r1k1/5ppp/8/8/8/8/3B1PPP/4K3 w - - 0 1',
                orientation: 'w',
                headline: 'Las 3 formas de salir de un jaque (C-B-M)',
                explanation:
                  'Cuando tu rey está en jaque SOLO tienes 3 opciones legales: 1) Capturar la pieza atacante, 2) Bloquear la línea del jaque (aquí Ae3 se interpone) o 3) Mover el rey a una casilla segura.',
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
                  'Hay jaque mate cuando el rey rival está en jaque y NO dispone de ninguna jugada legal para capturar, bloquear ni escapar. Aquí la dama en f7 (defendida por el rey en g6) da mate inmediato.',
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
                  'Si es el turno del rival, su rey NO está en jaque y no existe ninguna jugada legal en todo el tablero, la partida termina en TABLAS por ahogado. Con ventaja abrumadora, ¡no encierres al rey sin darle jaque!',
                tip: 'Antes de mover con mucha ventaja, comprueba si el rey rival conserva al menos una casilla libre o dale jaque.',
                arrows: [
                  { from: 'f7', to: 'g8', brush: 'red' },
                  { from: 'f7', to: 'g7', brush: 'red' },
                  { from: 'f7', to: 'h7', brush: 'red' },
                ],
                highlightSquares: [{ square: 'h8', brush: 'yellow' }],
              },
              {
                fen: '4k3/8/8/8/1B6/8/4r3/4K3 w - - 0 1',
                orientation: 'w',
                headline: 'Jaque Doble: ¡solo mover el rey sirve!',
                explanation:
                  'Cuando DOS piezas rivales dan jaque a la vez (por ejemplo una torre y un alfil en jaque descubierto), es imposible capturar ambas o bloquear dos líneas en un turno. Ante un jaque doble la ÚNICA defensa legal es mover el rey.',
                tip: 'El jaque doble es el arma táctica más temida porque ignora cualquier pieza defensora del rival.',
                arrows: [
                  { from: 'e2', to: 'e1', brush: 'red' },
                  { from: 'e1', to: 'f1', brush: 'green' },
                ],
                highlightSquares: [{ square: 'e1', brush: 'yellow' }],
              },
            ],
          },
          {
            id: 'f-2-4-practice',
            sectionId: 'sec-4-check-mate-stalemate',
            kind: 'practice',
            title: 'Práctica 1: Defiende, remata y no ahogues',
            subtitle: 'Aplica C-B-M, da mate limpio y sal de un jaque doble',
            exercises: [
              {
                id: 'ex-2-4-a',
                fen: '6k1/5ppp/8/8/8/8/3B1PPP/3r2K1 w - - 0 1',
                orientation: 'w',
                prompt: '¡Estás en jaque en la primera fila! Tu rey no puede moverse; encuentra la única jugada legal que bloquea el jaque.',
                steps: [
                  {
                    acceptedUcis: ['d2e1'],
                    praise: '¡Ae1! Bloquear el jaque con el alfil impide el jaque mate y mantiene tu posición viva.',
                    whyNotHint: 'Usa tu alfil de d2 para interponerte en e1 entre la torre negra y tu rey.',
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
                      b1b7: 'Db7 no da jaque y alarga innecesariamente el final.',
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
              {
                id: 'ex-2-4-d',
                fen: '4r1k1/5ppp/8/8/1b6/8/5PPP/3R2K1 w - - 0 1',
                orientation: 'w',
                prompt: '¡Peligro en la primera fila! Tu rey está encerrado y las Negras amenazan Te1#. Crea un respiro seguro ("aire") moviendo un peón del enroque.',
                steps: [
                  {
                    acceptedUcis: ['h2h3', 'g2g3'],
                    commonMistakes: {
                      d1d8: 'Si juegas Td8, las Negras responden Txd8 y sigues perdiendo tu torre entera.',
                      f2f3: 'f3 abre la diagonal a7-g1 al alfil negro de b4 y te deja indefenso ante Te1+.',
                    },
                    praise: '¡Buen respiro! Al crear una ventana de escape en h2/g2 neutralizas el mate del pasillo.',
                    whyNotHint: 'Avanza h3 o g3 para dar una casilla de escape segura a tu rey (evita f3 porque el alfil negro controla a7-g1).',
                    hintArrow: { from: 'h2', to: 'h3', brush: 'green' },
                  },
                ],
              },
            ],
          },
          {
            id: 'f-2-4-theory-2',
            sectionId: 'sec-4-check-mate-stalemate',
            kind: 'theory',
            title: 'Teoría 2: Recursos salvadores y trampas',
            subtitle: 'Cómo salvar partidas perdidas con ahogado y jaque perpetuo',
            theorySteps: [
              {
                fen: '8/8/8/8/8/6kp/R4q1P/7K w - - 0 1',
                orientation: 'w',
                headline: 'El recurso del Ahogado salvador',
                explanation:
                  'Cuando vas muy perdido de material, busca quedarte sin jugadas legales. Aquí las Blancas tienen torre contra dama y parece perdido, pero tras Txf2!! si las Negras recapturan Rxf2, ¡el rey blanco en h1 y el peón de h2 no tienen ni una jugada legal: TABLAS por ahogado!',
                tip: 'Nunca abandones sin revisar si puedes sacrificar tu última pieza activa para forzar un ahogado.',
                arrows: [{ from: 'a2', to: 'f2', brush: 'green' }],
                highlightSquares: [
                  { square: 'h1', brush: 'yellow' },
                  { square: 'f2', brush: 'green' },
                ],
              },
              {
                fen: '6k1/5p1p/6p1/8/8/2q5/1r3PPP/4Q1K1 w - - 0 1',
                orientation: 'w',
                headline: 'El Jaque Perpetuo: tablas por repetición',
                explanation:
                  'Si el rey enemigo está abierto y puedes darle una serie infinita de jaques imposibles de detener (por ejemplo De8+ Rg7 De5+ Rg8 De8+...), la partida termina en tablas por triple repetición aunque tengas una torre de menos.',
                tip: 'El jaque perpetuo es la principal arma defensiva contra rivales que lanzan ataques sin proteger a su propio rey.',
                arrows: [
                  { from: 'e1', to: 'e8', brush: 'green' },
                  { from: 'e8', to: 'e5', brush: 'yellow' },
                ],
                highlightSquares: [{ square: 'g8', brush: 'red' }],
              },
              {
                fen: '7k/8/5K2/6Q1/8/8/8/8 w - - 0 1',
                orientation: 'w',
                headline: 'La regla anti-ahogado cuando vas ganado',
                explanation:
                  'Muchos jugadores regalan victorias ya ganadas por encerrar al rey rival en la esquina sin jaque (aquí Dg6 sería ahogado instantáneo porque h8 queda sin salida). La solución simple: da siempre jaque o asegúrate de dejarle dos casillas para oscilar.',
                tip: 'Con rey en f6 y dama en g5, ¡Dg7# es mate inmediato en vez de Dg6 ahogado!',
                arrows: [
                  { from: 'g5', to: 'g7', brush: 'green' },
                  { from: 'g5', to: 'g6', brush: 'red' },
                ],
                highlightSquares: [
                  { square: 'g7', brush: 'green' },
                  { square: 'g6', brush: 'red' },
                ],
              },
            ],
          },
          {
            id: 'f-2-4-challenge',
            sectionId: 'sec-4-check-mate-stalemate',
            kind: 'challenge',
            title: 'Desafío: Trampas de ahogado y remates exactos',
            subtitle: 'Salva partidas perdidas y ejecuta mates precisos en 2 jugadas',
            exercises: [
              {
                id: 'ex-2-4-ch1',
                fen: '8/8/8/8/8/p1k5/P1q4R/K7 w - - 0 1',
                orientation: 'w',
                prompt: 'Tu rey está arrinconado en a1 y las Negras amenazan mate inmediato con Db2# o Dc1#. Encuentra la única jugada que salva la partida forzando tablas por ahogado (o ganando la dama).',
                steps: [
                  {
                    acceptedUcis: ['h2c2'],
                    commonMistakes: {
                      h2h3: 'Th3+ permite al rey negro escapar a d4 y pierdes enseguida contra la dama.',
                      h2h1: 'Mantener la torre en la primera fila permite a las Negras rematar con Db2#.',
                    },
                    praise: '¡Txc2+!! Sacrificio salvador con jaque: si las Negras recapturan Rxc2, tu rey en a1 y tu peón bloqueado en a2 quedan completamente ahogados (tablas).',
                    whyNotHint: 'Captura la dama negra en c2 dando jaque con tu torre: si recapturan con el rey, ¡te dejan ahogado!',
                    hintArrow: { from: 'h2', to: 'c2', brush: 'green' },
                  },
                ],
              },
              {
                id: 'ex-2-4-ch2',
                fen: '7k/5Q2/5K2/8/8/8/8/8 w - - 0 1',
                orientation: 'w',
                prompt: '¡No ahogues al rey negro! Encuentra el jaque mate limpio en 1 jugada.',
                steps: [
                  {
                    acceptedUcis: ['f7g7', 'f7e8'],
                    commonMistakes: {
                      f7f8: 'Df8+ solo alarga la partida porque el rey negro huye a h7.',
                      f6g6: '¡Cuidado! Aunque Rg6 también amenaza mate en 1, ya tienes mate inmediato en esta jugada.',
                    },
                    praise: '¡Jaque mate limpio! Remataste sin dar ninguna oportunidad de escape ni ahogado.',
                    whyNotHint: 'Coloca tu dama en g7 (apoyada por tu rey en f6) o en e8 para dar mate directo.',
                    hintArrow: { from: 'f7', to: 'g7', brush: 'green' },
                  },
                ],
              },
              {
                id: 'ex-2-4-ch3',
                fen: '6k1/5p1p/6p1/8/8/8/1r3PPP/4Q1K1 w - - 0 1',
                orientation: 'w',
                prompt: 'Tienes ventaja de dama contra torre, pero vigila la primera fila. Da mate forzado en 2 jugadas aprovechando la debilidad de la octava fila.',
                steps: [
                  {
                    acceptedUcis: ['e1e8'],
                    opponentReplyUci: 'g8g7',
                    commonMistakes: {
                      e1c3: 'Dc3+ solo ganaría la torre o alargaría? ¡No! Dc3+ también es buena jugada, pero aquí buscas el ataque directo sobre el rey en la octava fila.',
                      g1f1: 'Demasiado pasiva; toma la iniciativa en la octava fila.',
                    },
                    praise: '¡De8+! Fuerzas al rey negro a salir a g7, donde queda en la misma diagonal que tu dama y su propia torre.',
                    whyNotHint: 'Da jaque en la octava fila con De8+ para expulsar al rey a g7.',
                    hintArrow: { from: 'e1', to: 'e8', brush: 'green' },
                  },
                  {
                    acceptedUcis: ['e8e5'],
                    praise: '¡De5+! Doble ataque ganador en diagonal al rey de g7 y a la torre indefensa de b2.',
                    whyNotHint: 'Baja la dama a e5 dando jaque al rey en g7 y atacando la torre de b2 al mismo tiempo.',
                    hintArrow: { from: 'e8', to: 'e5', brush: 'green' },
                  },
                ],
              },
              {
                id: 'ex-2-4-ch4',
                fen: '5k2/7R/5K2/8/8/8/8/8 w - - 0 1',
                orientation: 'w',
                prompt: 'Tu rey está frente al rey negro en oposición exacta. Da jaque mate con la torre en 1 jugada sin dejar escapar al rey hacia e8.',
                steps: [
                  {
                    acceptedUcis: ['h7h8'],
                    commonMistakes: {
                      h7f7: 'Tf7+ permite que el rey negro se escape hacia el centro con Re8.',
                      h7a7: 'Ta7 no da mate todavía cuando ya tienes mate directo en la octava fila.',
                    },
                    praise: '¡Th8# Jaque mate! Tu rey en f6 controla e7, f7 y g7 mientras la torre barre toda la octava fila.',
                    whyNotHint: 'Sube la torre a la octava fila (h8) aprovechando que tu rey en f6 corta la séptima fila.',
                    hintArrow: { from: 'h7', to: 'h8', brush: 'green' },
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
        summary: 'Valora cada pieza, calcula el orden de capturas y entiende los desequilibrios.',
        lessons: [
          {
            id: 'f-3-5-theory',
            sectionId: 'sec-5-material',
            kind: 'theory',
            title: 'Teoría 1: Valores, conteo y orden de capturas',
            subtitle: 'Por qué 1-3-3-5-9 y la aritmética exacta evitan regalos',
            theorySteps: [
              {
                fen: '4k3/8/8/8/8/8/1P1N1B1R/3QK3 w - - 0 1',
                orientation: 'w',
                headline: 'Escala clásica de valor material',
                explanation:
                  'Peón = 1, Caballo = 3, Alfil = 3, Torre = 5, Dama = 9. Antes de capturar cualquier pieza defendida, suma qué ganas y qué pierdes. Entregar una torre (5) por un caballo (3) te hace perder "la calidad" (-2 puntos).',
                tip: 'Esta escala es una brújula inicial: siempre cuenta quién captura al final de toda la secuencia.',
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
                  'Una casilla está protegida cuando tienes al menos tantos defensores como atacantes enemigos. Si tienes 2 atacantes contra 1 defensor (y empiezas capturando con la pieza más barata), ganas material limpio.',
                arrows: [
                  { from: 'f3', to: 'e5', brush: 'green' },
                  { from: 'c6', to: 'e5', brush: 'red' },
                ],
                highlightSquares: [{ square: 'e5', brush: 'yellow' }],
              },
              {
                fen: '6k1/5ppp/5n2/3b4/8/2N5/5PPP/3R2K1 w - - 0 1',
                orientation: 'w',
                headline: 'Regla del orden: empieza por la pieza de menor valor',
                explanation:
                  'Aquí tanto el caballo (3) como la torre (5) atacan el alfil de d5 (defendido por Cf6). Si capturas primero con la torre (Txd5 Cxd5), entregas 5 por 3 (-2). Pero si capturas primero con el caballo (Cxd5 Cxd5 Txd5), ganas una pieza entera (+3).',
                tip: 'Al capturar en una casilla disputada, entra casi siempre primero con tu pieza de MENOR valor.',
                arrows: [
                  { from: 'c3', to: 'd5', brush: 'green' },
                  { from: 'd1', to: 'd5', brush: 'red' },
                ],
                highlightSquares: [{ square: 'd5', brush: 'yellow' }],
              },
              {
                fen: 'r2q1rk1/ppp2ppp/2n2n2/3pp3/4P3/2NP1N2/PPP2PPP/R1BQ1RK1 w - - 0 8',
                orientation: 'w',
                headline: 'El valor dinámico cambia según la posición',
                explanation:
                  'Los puntos 1-3-3-5-9 son un punto de partida, no una ley rígida. En posiciones abiertas los alfiles suelen valer algo más (≈3.25) que los caballos; en posiciones cerradas con cadenas de peones fijas, los caballos superan a los alfiles.',
                tip: 'Un peón en la séptima fila a punto de coronar vale a menudo tanto como una torre.',
                highlightSquares: [
                  { square: 'd5', brush: 'yellow' },
                  { square: 'e4', brush: 'yellow' },
                ],
              },
            ],
          },
          {
            id: 'f-3-5-practice',
            sectionId: 'sec-5-material',
            kind: 'practice',
            title: 'Práctica 1: Gana material limpio',
            subtitle: 'Calcula el orden correcto y caza piezas mal defendidas',
            exercises: [
              {
                id: 'ex-3-5-a',
                fen: '6k1/pb3ppp/3p4/8/4n3/6P1/5PBP/4R1K1 w - - 0 1',
                orientation: 'w',
                prompt: 'El caballo negro de e4 tiene 2 atacantes (Ag2 y Te1) y solo 1 defensor (Ab7). Captura en el orden correcto para ganar material limpio.',
                steps: [
                  {
                    acceptedUcis: ['g2e4'],
                    opponentReplyUci: 'b7e4',
                    commonMistakes: {
                      e1e4: '¡Orden equivocado! Si capturas primero con tu torre (5 puntos), pierdes la calidad cuando el alfil de b7 recaptura en e4.',
                    },
                    praise: '¡Exacto! Capturar primero con el alfil (3 puntos) obliga a las Negras a recapturar con su alfil de b7.',
                    whyNotHint: 'Cuando atacas una casilla con dos piezas, captura siempre primero con la de menor valor (Ag2).',
                    hintArrow: { from: 'g2', to: 'e4', brush: 'green' },
                  },
                  {
                    acceptedUcis: ['e1e4'],
                    praise: '¡Txe4! Has ganado una pieza limpia (+3 puntos) gracias al orden correcto de capturas.',
                    whyNotHint: 'Ahora remata la secuencia capturando el alfil negro en e4 con tu torre.',
                    hintArrow: { from: 'e1', to: 'e4', brush: 'green' },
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
                    commonMistakes: {
                      c4b3: 'Retirar el alfil desperdicia la captura más rentable de la partida (+6 puntos netos).',
                    },
                    praise: '¡Sí, +6 puntos de ganancia neta! Entregar un alfil (3) por la dama enemiga (9) decide la partida.',
                    whyNotHint: 'Compara valores: Dama (9) contra Alfil (3). Captura en d5 sin dudarlo.',
                    hintArrow: { from: 'c4', to: 'd5', brush: 'green' },
                  },
                ],
              },
              {
                id: 'ex-3-5-c',
                fen: '3r2k1/5ppp/8/3b4/8/2N2B2/5PPP/3R2K1 w - - 0 1',
                orientation: 'w',
                prompt: 'El alfil negro de d5 está atacado por 3 piezas blancas (Cc3, Af3, Td1) y defendido solo por 1 torre negra (Td8). Gana la pieza empezando por una pieza menor.',
                steps: [
                  {
                    acceptedUcis: ['c3d5', 'f3d5'],
                    commonMistakes: {
                      d1d5: '¡Orden equivocado! Si entras primero con la torre (5), las Negras juegan Txd5 y pierdes la calidad aunque recaptures.',
                    },
                    praise: '¡Bien calculado! Al entrar primero con una pieza de 3 puntos, si las Negras recapturan con su torre pierden material extra.',
                    whyNotHint: 'Captura el alfil de d5 primero con tu caballo de c3 o tu alfil de f3, nunca con la torre.',
                    hintArrow: { from: 'c3', to: 'd5', brush: 'green' },
                  },
                ],
              },
              {
                id: 'ex-3-5-d',
                fen: 'r3k2r/ppp2ppp/2n5/3q4/2B5/2N5/PPP2PPP/R2Q1RK1 w kq - 0 11',
                orientation: 'w',
                prompt: 'Atacas la dama negra de d5 con dos piezas menores (Ac4 y Cc3) y no tiene ningún defensor suficiente. Captúrala con el mejor cambio posible.',
                steps: [
                  {
                    acceptedUcis: ['c4d5', 'c3d5'],
                    commonMistakes: {
                      d1d5: 'Si capturas con la dama, solo cambias damas (9 por 9) en lugar de ganar la dama con una pieza menor.',
                    },
                    praise: '¡Excelente! Capturar la dama con el alfil o el caballo te da una ventaja aplastante (+6 o +9) en vez de un simple cambio de damas.',
                    whyNotHint: 'No cambies damas: captura en d5 con tu alfil de c4 o tu caballo de c3.',
                    hintArrow: { from: 'c4', to: 'd5', brush: 'green' },
                  },
                ],
              },
            ],
          },
          {
            id: 'f-3-5-theory-2',
            sectionId: 'sec-5-material',
            kind: 'theory',
            title: 'Teoría 2: Desequilibrios y jugada intermedia',
            subtitle: 'Torre+Peón vs. dos piezas menores, dos torres vs. dama y zwischenzug',
            theorySteps: [
              {
                fen: '4r1k1/ppp2ppp/8/8/2B5/5N2/PP3PPP/6K1 w - - 0 1',
                orientation: 'w',
                headline: 'Dos piezas menores (6) vs. Torre + Peón (6)',
                explanation:
                  'Aunque matemáticamente 3+3 = 5+1, en el medio juego DOS piezas menores (como Alfil + Caballo) suelen superar con claridad a una Torre y un Peón porque coordinan en dos frentes a la vez. La torre solo mejora en finales muy abiertos.',
                tip: 'Evita cambiar tu alfil y tu caballo por una torre y un peón en la apertura (como en f7/c7) salvo que des mate.',
                highlightSquares: [
                  { square: 'c4', brush: 'green' },
                  { square: 'f3', brush: 'green' },
                  { square: 'e8', brush: 'yellow' },
                ],
              },
              {
                fen: '3q2k1/5ppp/8/8/8/8/5PPP/2R1R1K1 w - - 0 1',
                orientation: 'w',
                headline: 'Dos Torres (10) vs. Dama (9)',
                explanation:
                  'Dos torres coordinadas en columnas abiertas suelen dominar a una dama solitaria siempre que tu rey esté seguro. En cambio, si tu rey está expuesto y tus piezas dispersas, la dama da ataques dobles constantes.',
                tip: 'Con dos torres contra dama, mantén tus torres protegidas entre sí y a tu rey bien resguardado.',
                arrows: [
                  { from: 'c1', to: 'c8', brush: 'green' },
                  { from: 'e1', to: 'e8', brush: 'green' },
                ],
              },
              {
                fen: '3r2k1/5ppp/8/2b5/8/2B5/5PPP/3R2K1 w - - 0 1',
                orientation: 'w',
                headline: 'La Jugada Intermedia (Zwischenzug)',
                explanation:
                  'Cuando parece obligatorio recapturar en una casilla, detente un segundo y busca una "jugada intermedia" con jaque o amenaza de mate. A veces intercalar un jaque antes de recapturar te regala una pieza entera.',
                tip: 'Antes de recapturar automáticamente, revisa siempre si tienes un jaque intermedio ganador.',
                arrows: [
                  { from: 'd1', to: 'd8', brush: 'green' },
                  { from: 'c3', to: 'c5', brush: 'yellow' },
                ],
              },
            ],
          },
          {
            id: 'f-3-5-challenge',
            sectionId: 'sec-5-material',
            kind: 'challenge',
            title: 'Desafío: Zwischenzug y cálculo de capturas',
            subtitle: 'Encuentra jugadas intermedias y secuencias ganadoras en 2 pasos',
            exercises: [
              {
                id: 'ex-3-5-ch1',
                fen: '3r2k1/5ppp/8/8/1b6/2N5/5PPP/3R2K1 w - - 0 1',
                orientation: 'w',
                prompt: 'El alfil negro de b4 ataca tu caballo de c3, pero ¡no te defiendas pasivamente! Aplica una jugada intermedia en la octava fila para ganar material.',
                steps: [
                  {
                    acceptedUcis: ['d1d8'],
                    opponentReplyUci: 'b4f8',
                    commonMistakes: {
                      c3d5: 'Apartar el caballo deja vivo el contraataque negro y no aprovechas que la torre de d8 está indefensa.',
                      c3b1: 'Retirarte pasivamente desperdicia una torre negra completamente colgando en d8.',
                    },
                    praise: '¡Txd8+! La torre negra de d8 estaba sin defensa y además das jaque obligando al alfil a volver a f8.',
                    whyNotHint: 'Captura la torre indefensa de d8 con jaque antes de preocuparte por tu caballo.',
                    hintArrow: { from: 'd1', to: 'd8', brush: 'green' },
                  },
                  {
                    acceptedUcis: ['c3d5'],
                    praise: '¡Cd5! Salvaste tu caballo hacia una casilla dominante con una torre entera de ventaja.',
                    whyNotHint: 'Ahora centraliza tu caballo a d5 donde domina el tablero.',
                    hintArrow: { from: 'c3', to: 'd5', brush: 'green' },
                  },
                ],
              },
              {
                id: 'ex-3-5-ch2',
                fen: '3r2k1/5ppp/5n2/3b4/8/2N2B2/5PPP/3R2K1 w - - 0 1',
                orientation: 'w',
                prompt: 'Hay 3 atacantes blancos y 2 defensores negros sobre d5. Calcula la secuencia completa en 2 jugadas para ganar una pieza limpia.',
                steps: [
                  {
                    acceptedUcis: ['c3d5'],
                    opponentReplyUci: 'f6d5',
                    commonMistakes: {
                      d1d5: '¡Error de orden! Si empiezas con la torre (5), tras Txd5 pierdes la calidad.',
                    },
                    praise: '¡Cxd5! Empiezas con una pieza menor de 3 puntos.',
                    whyNotHint: 'Captura en d5 primero con tu caballo de c3 (o alfil) para preservar la torre al final.',
                    hintArrow: { from: 'c3', to: 'd5', brush: 'green' },
                  },
                  {
                    acceptedUcis: ['f3d5'],
                    praise: '¡Axd5! (Y si las Negras jugaran Txd5, Txd5 te dejaría con torre limpia de ventaja). Has ganado una pieza.',
                    whyNotHint: 'Recaptura en d5 con tu alfil de f3 para mantener tu torre respaldando desde d1.',
                    hintArrow: { from: 'f3', to: 'd5', brush: 'green' },
                  },
                ],
              },
              {
                id: 'ex-3-5-ch3',
                fen: 'r4rk1/pp3ppp/8/2b5/4n3/2N2B2/PPP2PPP/R3R1K1 w - - 0 14',
                orientation: 'w',
                prompt: 'El caballo negro de e4 ataca f2, pero está atacado dos veces (Cc3 y Te1) y defendido cero veces. Elige la captura que evita cualquier trampa táctica.',
                steps: [
                  {
                    acceptedUcis: ['c3e4'],
                    commonMistakes: {
                      e1e4: 'Capturar con la torre funciona pero Cxe4 desarrolla mejor tu caballo atacando también al alfil de c5.',
                      f3e4: 'Retirar el alfil de la gran diagonal es menos preciso que Cxe4 atacando el alfil de c5.',
                    },
                    praise: '¡Cxe4! Capturas el caballo gratis y además atacas al alfil negro de c5 ganando un tiempo clave.',
                    whyNotHint: 'Captura el caballo de e4 con tu caballo de c3 para atacar simultáneamente el alfil negro de c5.',
                    hintArrow: { from: 'c3', to: 'e4', brush: 'green' },
                  },
                ],
              },
              {
                id: 'ex-3-5-ch4',
                fen: '2r3k1/5ppp/2n5/8/1b6/2N1B3/5PPP/2R3K1 w - - 0 20',
                orientation: 'w',
                prompt: 'Tu caballo de c3 está clavado al parecer? ¡No! Tu torre de c1 clava al caballo negro de c6 contra la torre de c8. Encuentra la jugada que gana material aprovechando el conteo.',
                steps: [
                  {
                    acceptedUcis: ['c3d5'],
                    commonMistakes: {
                      c3b5: 'En b5 no atacas al alfil de b4 ni creas amenaza directa.',
                    },
                    praise: '¡Cd5! Aprovechas que c6 está clavado contra c8: atacas el alfil indefenso de b4 y amenazas Ce7+ con horquilla a rey y torre.',
                    whyNotHint: 'Salta con el caballo de c3 a d5 para atacar el alfil de b4 y amenazar un doble mortal en e7.',
                    hintArrow: { from: 'c3', to: 'd5', brush: 'green' },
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
        summary: 'Cuándo simplificar, qué alfil conservar, sacrificios de calidad y transición al final.',
        lessons: [
          {
            id: 'f-3-6-theory',
            sectionId: 'sec-6-exchanges',
            kind: 'theory',
            title: 'Teoría 1: Reglas de oro del intercambio',
            subtitle: 'No cambies piezas por costumbre: cada cambio transforma la posición',
            theorySteps: [
              {
                fen: '3r2k1/5ppp/8/8/8/8/2R2PPP/2R3K1 w - - 0 1',
                orientation: 'w',
                headline: 'Con ventaja material: ¡cambia piezas, no peones!',
                explanation:
                  'Si tienes una pieza o una torre de más, cambiar las piezas rivales elimina su contrajuego y convierte la partida en un paseo hacia el final. En cambio, conserva peones para tener material con el que coronar.',
                tip: 'Regla de oro: en ventaja cambia piezas; en desventaja cambia peones y evita cambios de piezas.',
                arrows: [{ from: 'c2', to: 'c8', brush: 'green' }],
                highlightSquares: [{ square: 'd8', brush: 'red' }],
              },
              {
                fen: 'r1bq1rk1/ppp2ppp/2np1n2/4p3/2B1P3/2NP1N2/PPP2PPP/R1BQ1RK1 w - - 0 7',
                orientation: 'w',
                headline: 'Cambia tu pieza pasiva por su pieza más fuerte',
                explanation:
                  'Nunca cambies una pieza activa en la que invertiste varios tiempos por una pieza rival dormida. Busca siempre cambiar tus piezas malas (o el mejor defensor del rey rival) y conservar tus piezas más activas.',
                highlightSquares: [
                  { square: 'c4', brush: 'green' },
                  { square: 'c6', brush: 'yellow' },
                ],
              },
              {
                fen: 'r2q1rk1/ppp2ppp/2n2n2/2b1p3/4P3/2NP1N2/PPP2PPP/R1BQ1RK1 b - - 0 7',
                orientation: 'w',
                headline: 'Evita cambios que ayuden al rival a desarrollarse',
                explanation:
                  'Un error muy común es capturar una pieza enemiga cuando su recaptura activa otra pieza (por ejemplo, sacar su dama a una gran casilla o abrir la columna para su torre). A menudo es mucho mejor mantener la tensión.',
                tip: 'Antes de cambiar, pregúntate siempre: "¿Con qué va a recapturar mi rival y le mejora esa casilla?"',
                highlightSquares: [
                  { square: 'c5', brush: 'yellow' },
                  { square: 'f6', brush: 'blue' },
                ],
              },
            ],
          },
          {
            id: 'f-3-6-practice',
            sectionId: 'sec-6-exchanges',
            kind: 'practice',
            title: 'Práctica 1: El cambio ganador',
            subtitle: 'Simplifica con ventaja, gana la calidad y neutraliza ataques',
            exercises: [
              {
                id: 'ex-3-6-a',
                fen: '4r1k1/5ppp/8/8/8/1B6/5PPP/4R1K1 w - - 0 1',
                orientation: 'w',
                prompt: 'Tienes un alfil limpio de ventaja. Elimina la única pieza activa negra cambiando torres.',
                steps: [
                  {
                    acceptedUcis: ['e1e8'],
                    commonMistakes: {
                      b3c4: 'Mover el alfil deja viva a la torre negra en la columna abierta con riesgo de contrajuego.',
                    },
                    praise: '¡Simplificación magistral! Sin torres en el tablero, tu alfil extra garantiza una victoria sin riesgos.',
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
                    commonMistakes: {
                      d1d8: 'Si juegas Td8+, tras Txd8 no ganas ventaja porque las Negras todavía tienen la otra torre.',
                    },
                    praise: '¡Excelente! Capturas la torre negra de e5 ganando la calidad limpia (o la torre entera si no pueden recapturar).',
                    whyNotHint: 'Tu alfil de c3 apunta directamente por la diagonal a la torre negra en e5.',
                    hintArrow: { from: 'c3', to: 'e5', brush: 'green' },
                  },
                ],
              },
              {
                id: 'ex-3-6-c',
                fen: '5rk1/5ppp/8/2q5/2B5/8/2Q2PPP/6K1 w - - 0 25',
                orientation: 'w',
                prompt: 'Tienes un alfil de ventaja y la dama negra busca contrajuego. Propón un cambio forzado de damas usando la clavada o la columna c.',
                steps: [
                  {
                    acceptedUcis: ['c4f7'],
                    opponentReplyUci: 'f8f7',
                    commonMistakes: {
                      c4b5: 'Si apartas el alfil sin dar jaque, la dama negra de c5 captura primero tu dama en c2. El jaque es imprescindible.',
                    },
                    praise: '¡Axf7+!! Descubierta táctica: das jaque al rey negro y destapas tu dama contra la dama indefensa de c5.',
                    whyNotHint: 'Captura el peón de f7 con tu alfil de c4 dando jaque para abrir la columna c a tu dama.',
                    hintArrow: { from: 'c4', to: 'f7', brush: 'green' },
                  },
                  {
                    acceptedUcis: ['c2c5'],
                    praise: '¡Dxc5! No solo simplificaste: ganaste la dama negra entera.',
                    whyNotHint: 'Captura la dama negra indefensa en c5.',
                    hintArrow: { from: 'c2', to: 'c5', brush: 'green' },
                  },
                ],
              },
              {
                id: 'ex-3-6-d',
                fen: '6k1/5ppp/3p4/4q3/8/2N5/4QPPP/6K1 w - - 0 28',
                orientation: 'w',
                prompt: 'Tienes un caballo limpio de ventaja y el peón de d6 defiende a la dama negra. Fuerza el cambio de damas para liquidar al instante hacia un final ganado.',
                steps: [
                  {
                    acceptedUcis: ['e2e5'],
                    commonMistakes: {
                      e2d2: 'Dejar las damas en el tablero regala contrajuego al rival cuando puedes liquidar de inmediato con pieza de más.',
                      c3e4: 'Permite a las Negras mantener su dama activa buscando jaques en tu primera fila.',
                    },
                    praise: '¡Dxe5! Tras dxe5 desaparece la única pieza activa negra y ganas fácilmente gracias a tu caballo de ventaja.',
                    whyNotHint: 'Con pieza de más, cambia damas directamente en e5.',
                    hintArrow: { from: 'e2', to: 'e5', brush: 'green' },
                  },
                ],
              },
            ],
          },
          {
            id: 'f-3-6-theory-2',
            sectionId: 'sec-6-exchanges',
            kind: 'theory',
            title: 'Teoría 2: Alfil bueno vs. malo y simplificación',
            subtitle: 'Sacrificio de calidad, alfiles del mismo color y calcular el final de peones',
            theorySteps: [
              {
                fen: 'r2q1rk1/pp2bppp/2p1b3/3pP3/3P4/2N5/PP2BPPP/R2Q1RK1 w - - 0 12',
                orientation: 'w',
                headline: 'Alfil bueno vs. Alfil malo al decidir cambios',
                explanation:
                  'Los peones negros en c6 y d5 están en casillas claras, encerrando a su alfil de casillas claras (e6). En cambio, su alfil de casillas oscuras (e7) es su pieza buena. Si juegas con Blancas, ¡QUIERES cambiar su alfil bueno y dejarles el malo!',
                tip: 'Antes de cambiar alfiles, revisa en qué color están bloqueados los peones centrales.',
                highlightSquares: [
                  { square: 'e6', brush: 'red' },
                  { square: 'e7', brush: 'green' },
                ],
              },
              {
                fen: '2r2rk1/pp2qppp/2n1p3/3pP3/3P4/2PB1N2/PP3PPP/R2Q1RK1 b - - 0 14',
                orientation: 'b',
                headline: 'El Sacrificio de Calidad posicional (Torre por Alfil/Caballo)',
                explanation:
                  'En niveles avanzados, a veces merece la pena entregar una torre (5) por un caballo o alfil dominante (3) si a cambio obtienes un peón extra, destrozas la estructura rival y dominas casillas clave sin oposición.',
                tip: 'Un sacrificio de calidad suele funcionar cuando eliminas al único defensor de un color entero de casillas.',
                arrows: [{ from: 'c8', to: 'c3', brush: 'yellow' }],
                highlightSquares: [{ square: 'c3', brush: 'yellow' }],
              },
              {
                fen: '8/5pk1/6p1/2P5/8/5K2/4r1PP/4R3 w - - 0 35',
                orientation: 'w',
                headline: 'Calcular antes de cambiar la última pieza',
                explanation:
                  'El cambio que lleva a un final de Reyes y Peones es irreversible. Antes de cambiar la última torre (Txe2), calcula SIEMPRE si tu peón pasado (c5) corona antes o si el rey rival queda fuera del cuadrado.',
                tip: 'Regla de oro de finales: nunca entres en un final de peones a ojo; calcula exactamente hasta la coronación.',
                arrows: [
                  { from: 'e1', to: 'e2', brush: 'green' },
                  { from: 'c5', to: 'c8', brush: 'blue' },
                ],
                highlightSquares: [{ square: 'c5', brush: 'green' }],
              },
            ],
          },
          {
            id: 'f-3-6-challenge',
            sectionId: 'sec-6-exchanges',
            kind: 'challenge',
            title: 'Desafío: Intercambios decisivos',
            subtitle: 'Simplifica a finales ganados y castiga piezas clave en 2 jugadas',
            exercises: [
              {
                id: 'ex-3-6-ch1',
                fen: '3r4/ppk5/8/7P/8/1K6/PP6/3R4 w - - 0 38',
                orientation: 'w',
                prompt: 'Calcula antes de cambiar: si cambias la última torre en d8, ¿llega el rey negro desde d8 a detener tu peón pasado de h5? Simplifica y lanza el peón en 2 jugadas.',
                steps: [
                  {
                    acceptedUcis: ['d1d8'],
                    opponentReplyUci: 'c7d8',
                    commonMistakes: {
                      h5h6: 'Si empujas h6 sin cambiar torres, las Negras responden Th8 (o Txd1) y frenan tu peón pasado.',
                      b3c2: 'Mover el rey permite a las Negras llevar su torre a h8 y detener tu peón.',
                    },
                    praise: '¡Txd8! Eliminas la única pieza negra que podía frenar tu peón de h5 y atraes al rey negro lejos hasta d8.',
                    whyNotHint: 'Cambia la torre negra en d8 para pasar a un final de peones ganado por la regla del cuadrado.',
                    hintArrow: { from: 'd1', to: 'd8', brush: 'green' },
                  },
                  {
                    acceptedUcis: ['h5h6'],
                    praise: '¡h6! El rey negro en d8 queda completamente fuera del cuadrado (f6-h6-h8-f8): tu peón corona imparable.',
                    whyNotHint: 'Empuja ahora tu peón pasado de h5 hacia h6.',
                    hintArrow: { from: 'h5', to: 'h6', brush: 'green' },
                  },
                ],
              },
              {
                id: 'ex-3-6-ch2',
                fen: 'r2q1rk1/pp3ppp/2n1bn2/3p4/3P4/2PB1N2/PP3PPP/R1BQR1K1 w - - 0 12',
                orientation: 'w',
                prompt: 'El caballo negro de f6 es el gran defensor del enroque. Elimina o clava esa pieza clave con tu alfil de c1.',
                steps: [
                  {
                    acceptedUcis: ['c1g5'],
                    commonMistakes: {
                      c1e3: 'Ae3 es pasivo y permite a las Negras consolidar cómodamente.',
                      c1f4: 'Af4 controla diagonales, pero Ag5 crea una molesta clavada directa sobre el defensor de h7.',
                    },
                    praise: '¡Ag5! Clavas al caballo de f6 contra la dama negra preparando debilitar el enroque o ganar control central.',
                    whyNotHint: 'Desarrolla tu alfil de c1 a g5 clavando el caballo defensor de f6.',
                    hintArrow: { from: 'c1', to: 'g5', brush: 'green' },
                  },
                ],
              },
              {
                id: 'ex-3-6-ch3',
                fen: '2r3k1/5ppp/4b3/3q4/8/1B6/5PPP/2R3K1 w - - 0 25',
                orientation: 'w',
                prompt: 'Tu alfil apunta a la dama negra en d5, ¡pero cuidado con tu primera fila! Calcula el orden exacto de cambios en 2 jugadas para ganar la dama sin recibir mate.',
                steps: [
                  {
                    acceptedUcis: ['c1c8'],
                    opponentReplyUci: 'e6c8',
                    commonMistakes: {
                      b3d5: '¡Trampa mortal! Si capturas la dama en d5 primero, las Negras responden Txc1# ¡jaque mate en la primera fila!',
                    },
                    praise: '¡Txc8+! Eliminas primero a la torre atacante con jaque obligando al alfil a recapturar.',
                    whyNotHint: 'Cambia primero la torre negra en c8 con jaque para neutralizar Txc1#.',
                    hintArrow: { from: 'c1', to: 'c8', brush: 'green' },
                  },
                  {
                    acceptedUcis: ['b3d5'],
                    praise: '¡Axd5! Ahora sí capturas la dama negra con total seguridad y ganas la partida.',
                    whyNotHint: 'Captura ahora la dama negra en d5 con tu alfil de b3.',
                    hintArrow: { from: 'b3', to: 'd5', brush: 'green' },
                  },
                ],
              },
              {
                id: 'ex-3-6-ch4',
                fen: 'r4rk1/ppp2ppp/2n2q2/3p4/3P4/2PB1N2/PP2QPPP/R4RK1 w - - 0 14',
                orientation: 'w',
                prompt: 'Tu dama en e2 controla la columna e y las Negras dejaron su dama en f6. Activa tu torre central disputando la única columna abierta.',
                steps: [
                  {
                    acceptedUcis: ['f1e1', 'a1e1'],
                    commonMistakes: {
                      e2e6: 'De6+ pierde la dama porque tanto el peón de f7 como la dama de f6 capturan en e6.',
                    },
                    praise: '¡Te1! Conectas y doblas tus piezas pesadas en la columna e abierta antes de proponer cambios favorables.',
                    whyNotHint: 'Coloca una de tus torres en la columna abierta e1 respaldando a tu dama.',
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
        title: 'Mates básicos: pasillo, beso, escalera y clásicos',
        summary: 'Los patrones de mate esenciales más los mates de maestro (Árabe, Anastasia y Boden).',
        lessons: [
          {
            id: 'f-4-7-theory',
            sectionId: 'sec-7-basic-mates',
            kind: 'theory',
            title: 'Teoría 1: Pasillo, beso de la muerte y escalera',
            subtitle: 'Los tres patrones de mate que más partidas deciden',
            theorySteps: [
              {
                fen: '6k1/5ppp/8/8/8/8/5PPP/3R2K1 w - - 0 1',
                orientation: 'w',
                headline: 'Mate del pasillo (8.ª fila)',
                explanation:
                  'Cuando el rey enrocado queda encerrado detrás de sus propios tres peones (f7-g7-h7) sin "aire", cualquier torre o dama que llegue a la octava fila da jaque mate inmediato.',
                tip: 'Para evitar sufrirlo tú mismo, crea un respiro con h3 o g3 cuando haya columnas abiertas.',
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
                  'La dama se coloca justo pegada al rey enemigo protegida por una pieza propia (aquí tu rey en g6, o un alfil/caballo/peón). Como el rey rival no puede capturar una dama defendida ni escapar, es mate inmediato.',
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
                  'Con dos torres (o dama y torre), una corta una fila entera impidiendo que el rey escape hacia el centro y la otra sube una fila más para darle jaque y empujarlo fila tras fila hasta el borde.',
                arrows: [
                  { from: 'a2', to: 'a7', brush: 'blue' },
                  { from: 'b1', to: 'b8', brush: 'green' },
                ],
                demoMoves: [
                  {
                    uci: 'a2a7',
                    caption:
                      '1. Ta7! La primera torre levanta un muro en la 7.ª fila: el rey negro ya no puede bajar hacia el centro.',
                    arrows: [{ from: 'a7', to: 'h7', brush: 'blue' }],
                  },
                  {
                    uci: 'e8f8',
                    caption:
                      '1... Rf8. El rey negro queda atrapado en la última fila y no tiene escapatoria hacia abajo.',
                  },
                  {
                    uci: 'b1b8',
                    caption:
                      '2. Tb8# ¡Jaque mate de la escalera! La torre de a7 controla la 7.ª fila y la de b8 remata en la 8.ª.',
                    arrows: [{ from: 'b8', to: 'f8', brush: 'green' }],
                    highlightSquares: [{ square: 'f8', brush: 'red' }],
                  },
                ],
              },
              {
                fen: '6k1/5pp1/7p/8/8/7P/5PP1/3R2K1 w - - 0 1',
                orientation: 'w',
                headline: 'El Respiro ("Luft"): el antídoto contra el pasillo',
                explanation:
                  'Mover un peón del enroque (h3 o g3) abre una ventana de escape segura para tu rey. Así tus torres quedan libres para atacar sin quedar atadas a la defensa de la primera fila.',
                tip: 'Juega h3 en el medio juego o final de torres antes de abandonar tu primera fila.',
                arrows: [{ from: 'g1', to: 'h2', brush: 'green' }],
                highlightSquares: [
                  { square: 'h2', brush: 'green' },
                  { square: 'h3', brush: 'blue' },
                ],
              },
            ],
          },
          {
            id: 'f-4-7-practice',
            sectionId: 'sec-7-basic-mates',
            kind: 'practice',
            title: 'Práctica 1: Remata en 1 y 2 jugadas',
            subtitle: 'Ejecuta pasillo, beso de la muerte y escalera completa',
            exercises: [
              {
                id: 'ex-4-7-a',
                fen: '1k6/ppp3p1/5p2/8/8/8/5PPP/4R1K1 w - - 0 1',
                orientation: 'w',
                prompt: 'El rey negro se enrocó largo en b8 y quedó encerrado tras sus propios peones a7-b7-c7. ¡Da mate del pasillo!',
                steps: [
                  {
                    acceptedUcis: ['e1e8'],
                    commonMistakes: {
                      e1e7: 'Te7 no da jaque y permite que las Negras creen aire con a6 o b6.',
                    },
                    praise: '¡Te8# Jaque mate del pasillo! El rey en b8 no tiene ninguna casilla de escape.',
                    whyNotHint: 'Lleva tu torre hasta la octava fila (e8) para atacar al rey atrapado en b8.',
                    hintArrow: { from: 'e1', to: 'e8', brush: 'green' },
                  },
                ],
              },
              {
                id: 'ex-4-7-b',
                fen: '4Q3/8/8/k7/2K5/8/8/8 w - - 0 1',
                orientation: 'w',
                prompt: 'El rey negro está en el borde izquierdo (a5) y tu rey en c4 protege b5. Ejecuta el único jaque mate en 1 con el beso de la muerte.',
                steps: [
                  {
                    acceptedUcis: ['e8b5'],
                    commonMistakes: {
                      e8a8: 'Da8+ deja escapar al rey negro a b6 y desperdicias el mate en 1.',
                      e8e5: 'De5+ permite al rey negro huir a a6 o a4.',
                    },
                    praise: '¡Db5# Beso de la muerte! El patrón funciona igual en cualquier borde del tablero cuando tu rey protege a la dama.',
                    whyNotHint: 'Lleva la dama por la diagonal hasta b5, justo pegada al rey negro y defendida por tu rey en c4.',
                    hintArrow: { from: 'e8', to: 'b5', brush: 'green' },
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
                    commonMistakes: {
                      a7a8: 'Ta8+ deja bajar al rey negro a d7 y f7 porque abandonas la séptima fila.',
                    },
                    praise: '¡Tb8# Mate de la escalera! La torre en a7 impide bajar y la de b8 remata.',
                    whyNotHint: 'Como la torre en a7 ya corta la fila 7, sube la torre de b2 hasta la fila 8.',
                    hintArrow: { from: 'b2', to: 'b8', brush: 'green' },
                  },
                ],
              },
              {
                id: 'ex-4-7-d',
                fen: '8/4k3/R7/8/8/8/1R6/6K1 w - - 0 1',
                orientation: 'w',
                prompt: 'Ejecuta dos peldaños de la escalera: empuja al rey negro a la octava fila y remata en 2 jugadas.',
                steps: [
                  {
                    acceptedUcis: ['b2b7'],
                    opponentReplyUci: 'e7d8',
                    commonMistakes: {
                      a6a8: 'Ta8 deja al rey escapar hacia abajo a d6 porque abandonas la sexta fila.',
                    },
                    praise: '¡Tb7+! Mantienes la sexta fila cortada y empujas al rey negro al borde.',
                    whyNotHint: 'Sube la torre de b2 a la séptima fila (b7) para obligar al rey negro a ir a la fila 8.',
                    hintArrow: { from: 'b2', to: 'b7', brush: 'green' },
                  },
                  {
                    acceptedUcis: ['a6a8'],
                    praise: '¡Ta8# Mate de la escalera perfecto! Peldaño tras peldaño hasta el borde.',
                    whyNotHint: 'Ahora sube tu otra torre (a6) hasta a8 para dar jaque mate.',
                    hintArrow: { from: 'a6', to: 'a8', brush: 'green' },
                  },
                ],
              },
            ],
          },
          {
            id: 'f-4-7-theory-2',
            sectionId: 'sec-7-basic-mates',
            kind: 'theory',
            title: 'Teoría 2: Mates clásicos de maestro',
            subtitle: 'Mate Árabe, Mate de Anastasia y Mate de Boden',
            theorySteps: [
              {
                fen: '7k/7R/5N2/8/8/8/8/6K1 b - - 0 1',
                orientation: 'w',
                headline: 'El Mate Árabe (Torre + Caballo)',
                explanation:
                  'Uno de los patrones más antiguos del ajedrez: el caballo en f6 defiende a la torre en h7 y a la vez controla la única casilla de escape del rey (g8). ¡Torre y caballo bastan para encerrar al rey en una esquina!',
                tip: 'Siempre que tengas un caballo en f6 (o c6) y el rey enemigo esté en la esquina, busca Th7#.',
                arrows: [
                  { from: 'f6', to: 'h7', brush: 'blue' },
                  { from: 'f6', to: 'g8', brush: 'red' },
                ],
                highlightSquares: [
                  { square: 'h8', brush: 'red' },
                  { square: 'h7', brush: 'green' },
                ],
              },
              {
                fen: '5r2/4N1pk/8/8/8/7R/5PPP/6K1 b - - 0 1',
                orientation: 'w',
                headline: 'El Mate de Anastasia (Caballo en e7 + Torre en h)',
                explanation:
                  'El caballo en e7 quita las casillas g8 y g6 al rey enemigo en el borde de la columna h, mientras su propio peón de g7 lo bloquea. Una torre bajando por la columna h (a menudo tras sacrificar la dama en h7) remata al instante.',
                tip: 'Cuando tu caballo salte a e7+ empujando al rey a h8, busca inmediatamente sacrificar en h7 para abrir la columna h.',
                arrows: [
                  { from: 'e7', to: 'g8', brush: 'red' },
                  { from: 'e7', to: 'g6', brush: 'red' },
                  { from: 'h3', to: 'h7', brush: 'green' },
                ],
                highlightSquares: [
                  { square: 'e7', brush: 'blue' },
                  { square: 'h7', brush: 'red' },
                ],
              },
              {
                fen: '2kr4/p2p1ppp/B1p5/8/5B2/8/PPP2PPP/6K1 b - - 0 1',
                orientation: 'w',
                headline: 'El Mate de Boden (Dos Alfiles cruzados)',
                explanation:
                  'Frecuente contra reyes enrocados en largo: un alfil (f4) controla las salidas c7 y b8 mientras el otro alfil (a6) cruza en la diagonal opuesta para dar jaque mate. A menudo se prepara sacrificando la dama en c6 para destruir el peón de b7.',
                tip: 'Si el rival enroca largo y tienes dos alfiles activos, revisa siempre sacrificios en c6/c3 para abrir la diagonal a6-c8.',
                arrows: [
                  { from: 'a6', to: 'c8', brush: 'green' },
                  { from: 'f4', to: 'b8', brush: 'yellow' },
                ],
                highlightSquares: [{ square: 'c8', brush: 'red' }],
              },
            ],
          },
          {
            id: 'f-4-7-challenge',
            sectionId: 'sec-7-basic-mates',
            kind: 'challenge',
            title: 'Desafío: Ejecuta los mates de maestro',
            subtitle: 'Anastasia, Árabe, Boden y desviación del pasillo en 2 jugadas',
            exercises: [
              {
                id: 'ex-4-7-ch1',
                fen: '5r1k/4N1pp/8/7Q/8/R7/5PPP/6K1 w - - 0 1',
                orientation: 'w',
                prompt: '¡Patrón de Anastasia! Tu caballo en e7 ya corta g8 y g6. Sacrifica tu dama para arrastrar al rey negro a la columna h y remata en 2 jugadas.',
                steps: [
                  {
                    acceptedUcis: ['h5h7'],
                    opponentReplyUci: 'h8h7',
                    commonMistakes: {
                      e7g6: 'Cg6+ solo gana la torre de f8 tras Rg8 Cxf8, pero ¡aquí tienes jaque mate forzado en 2!',
                      a3h3: 'Sin sacrificar primero en h7, las Negras tapan el mate jugando g6 o Tf6.',
                    },
                    praise: '¡Dxh7+!! Sacrificio de dama espectacular: el rey negro está obligado a capturar en h7.',
                    whyNotHint: 'Captura el peón de h7 con tu dama para forzar Rxh7 y abrir la columna h.',
                    hintArrow: { from: 'h5', to: 'h7', brush: 'green' },
                  },
                  {
                    acceptedUcis: ['a3h3'],
                    praise: '¡Th3# Mate de Anastasia! Tu caballo en e7 impide huir a g8 y g6.',
                    whyNotHint: 'Lleva tu torre de a3 a la columna h abierta (h3) para dar jaque mate.',
                    hintArrow: { from: 'a3', to: 'h3', brush: 'green' },
                  },
                ],
              },
              {
                id: 'ex-4-7-ch2',
                fen: '5bk1/R2N4/6p1/8/8/8/5PPP/6K1 w - - 0 1',
                orientation: 'w',
                prompt: '¡Mate Árabe en 2 jugadas! Empuja al rey negro a la esquina con tu caballo y remata con la torre en h7.',
                steps: [
                  {
                    acceptedUcis: ['d7f6'],
                    opponentReplyUci: 'g8h8',
                    commonMistakes: {
                      d7f8: 'Capturar el alfil de f8 gana una pieza, pero dejas escapar el jaque mate forzado en 2 jugadas.',
                      a7a8: 'Ta8 clava el alfil pero no da mate inmediato.',
                    },
                    praise: '¡Cf6+! La única jugada legal del rey negro es meterse en la esquina h8.',
                    whyNotHint: 'Salta con el caballo a f6 dando jaque para empujar al rey negro a h8.',
                    hintArrow: { from: 'd7', to: 'f6', brush: 'green' },
                  },
                  {
                    acceptedUcis: ['a7h7'],
                    praise: '¡Th7# Mate Árabe clásico! El caballo en f6 defiende h7 y corta g8.',
                    whyNotHint: 'Lleva tu torre por la séptima fila hasta h7 para rematar.',
                    hintArrow: { from: 'a7', to: 'h7', brush: 'green' },
                  },
                ],
              },
              {
                id: 'ex-4-7-ch3',
                fen: '2kr4/pp1p1ppp/2n5/8/5B2/2Q5/PPP2PPP/5BK1 w - - 0 1',
                orientation: 'w',
                prompt: '¡Mate de Boden en 2 jugadas! Sacrifica tu dama para abrir la diagonal a6-c8 y remata con tus dos alfiles cruzados.',
                steps: [
                  {
                    acceptedUcis: ['c3c6'],
                    opponentReplyUci: 'b7c6',
                    commonMistakes: {
                      f1a6: 'Aa6 sin abrir la diagonal queda bloqueado por el peón de b7 y las Negras se defienden.',
                    },
                    praise: '¡Dxc6+!! Sacrificio inmortal: obligas al peón de b7 a recapturar abriendo la diagonal letal.',
                    whyNotHint: 'Sacrifica tu dama capturando el caballo de c6 con jaque.',
                    hintArrow: { from: 'c3', to: 'c6', brush: 'green' },
                  },
                  {
                    acceptedUcis: ['f1a6'],
                    praise: '¡Aa6# Mate de Boden! Tus dos alfiles cruzan sus diagonales encerrando por completo al rey negro.',
                    whyNotHint: 'Lleva tu alfil de casillas claras a a6 para cruzar diagonales con el alfil de f4.',
                    hintArrow: { from: 'f1', to: 'a6', brush: 'green' },
                  },
                ],
              },
              {
                id: 'ex-4-7-ch4',
                fen: '2r1r1k1/5ppp/8/8/8/8/4QPPP/4R1K1 w - - 0 1',
                orientation: 'w',
                prompt: 'Las Negras doblaron torres en la octava fila para defender el pasillo, pero tu batería de Dama + Torre en la columna e remata en 2 jugadas.',
                steps: [
                  {
                    acceptedUcis: ['e2e8'],
                    opponentReplyUci: 'c8e8',
                    commonMistakes: {
                      e2d2: 'Apartar la dama desperdicia el jaque mate forzado en la octava fila.',
                    },
                    praise: '¡Dxe8+! Sacrificas la dama para obligar a la segunda torre negra a despejar la defensa.',
                    whyNotHint: 'Captura la torre negra en e8 con tu dama para forzar Txe8.',
                    hintArrow: { from: 'e2', to: 'e8', brush: 'green' },
                  },
                  {
                    acceptedUcis: ['e1e8'],
                    praise: '¡Txe8# Jaque mate del pasillo! Tu batería en columna abierta superó a las dos torres negras.',
                    whyNotHint: 'Remata capturando en e8 con tu torre de e1.',
                    hintArrow: { from: 'e1', to: 'e8', brush: 'green' },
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
        title: 'Mate con rey y dama, rey y torre y coronaciones',
        summary: 'Técnica segura sin ahogados, regla del cuadrado, oposición y subcoronaciones.',
        lessons: [
          {
            id: 'f-4-8-theory',
            sectionId: 'sec-8-queen-mate-promotions',
            kind: 'theory',
            title: 'Teoría 1: Técnica de Dama, Torre y Coronación',
            subtitle: 'Métodos mecánicos que garantizan la victoria sin ahogar jamás',
            theorySteps: [
              {
                fen: '8/8/4k3/8/2Q5/8/8/4K3 w - - 0 1',
                orientation: 'w',
                headline: 'El método del salto de caballo con la Dama',
                explanation:
                  'Para empujar al rey enemigo al borde sin riesgo de ahogado, coloca tu dama a "distancia de salto de caballo" del rey rival (como Dc5 frente a Re6). Cada vez que se mueva, imita su paso hasta encerrarlo en el borde.',
                tip: 'Cuando el rey rival toque el borde, DEJA DE MOVER LA DAMA (asegurándole dos casillas) y acerca tu rey para apoyar el mate.',
                arrows: [
                  { from: 'c4', to: 'c5', brush: 'green' },
                  { from: 'e1', to: 'e4', brush: 'blue' },
                ],
                highlightSquares: [{ square: 'e6', brush: 'red' }],
                demoMoves: [
                  {
                    uci: 'c4c5',
                    caption:
                      '1. Dc5! Nos colocamos exactamente a salto de caballo de Re6, cortando la 5.ª fila y la columna c.',
                    arrows: [{ from: 'c5', to: 'e6', brush: 'yellow' }],
                  },
                  {
                    uci: 'e6f6',
                    caption:
                      '1... Rf6. El rey negro intenta quedarse cerca del centro.',
                  },
                  {
                    uci: 'c5d5',
                    caption:
                      '2. Dd5! Imitamos exactamente el movimiento del rey negro (un paso a la derecha) manteniendo el salto de caballo.',
                    arrows: [{ from: 'd5', to: 'f6', brush: 'yellow' }],
                  },
                  {
                    uci: 'f6g6',
                    caption:
                      '2... Rg6. El rey negro es empujado inexorablemente hacia el borde.',
                  },
                  {
                    uci: 'd5e5',
                    caption:
                      '3. De5! La caja es cada vez más pequeña y el rey negro nunca queda ahogado. En cuanto pise la banda, acercaremos nuestro rey.',
                    arrows: [{ from: 'e1', to: 'f4', brush: 'blue' }],
                  },
                ],
              },
              {
                fen: '4k3/8/4K3/8/8/8/8/R7 w - - 0 1',
                orientation: 'w',
                headline: 'Mate con Rey y Torre: la oposición frontal',
                explanation:
                  'Una torre sola no puede encerrar al rey enemigo sin ayuda de su propio rey. Coloca tu rey justo frente al rey rival (oposición: e6 frente a e8) para cortar las 3 casillas de escape (d7, e7, f7) y remata con la torre en la fila del borde (Ta8#).',
                tip: 'En el mate de Rey y Torre, usa jugadas de espera con la torre para obligar al rey enemigo a ponerse frente al tuyo.',
                arrows: [{ from: 'a1', to: 'a8', brush: 'green' }],
                highlightSquares: [
                  { square: 'e6', brush: 'blue' },
                  { square: 'e8', brush: 'red' },
                ],
              },
              {
                fen: '6k1/5P2/6K1/8/8/8/8/8 w - - 0 1',
                orientation: 'w',
                headline: 'El rey por delante o al lado garantiza la coronación',
                explanation:
                  'En finales de peones, llevar tu rey delante del peón despeja el camino y controla la casilla de coronación (f8). Así el peón corona sin que el rey enemigo pueda bloquearlo.',
                arrows: [{ from: 'f7', to: 'f8', brush: 'green' }],
                highlightSquares: [
                  { square: 'f8', brush: 'green' },
                  { square: 'g6', brush: 'blue' },
                ],
              },
              {
                fen: '6k1/4P3/3q4/8/8/8/8/6K1 w - - 0 1',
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
            title: 'Práctica 1: Mates y coronaciones ganadoras',
            subtitle: 'Evita el ahogado, da mate con torre y elige la coronación correcta',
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
                    whyNotHint: 'Pon la dama justo delante del rey negro en g7 defendida por tu rey de f6.',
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
                    commonMistakes: {
                      d7d8n: 'Coronar a Caballo no da jaque mate aquí.',
                    },
                    praise: '¡d8=D# Jaque mate! Tu rey en f6 y el peón de f7 impiden que el rey negro baje a la séptima fila.',
                    whyNotHint: 'El peón de f7 está bloqueado por el rey negro; corona el de d7 en d8 para rematar.',
                    hintArrow: { from: 'd7', to: 'd8', brush: 'green' },
                  },
                ],
              },
              {
                id: 'ex-4-8-c',
                fen: '8/kpP5/p2q4/8/8/8/5PPP/6K1 w - - 0 1',
                orientation: 'w',
                prompt: '¡Peligro en tu primera fila! Si coronas Dama en c8 recibirás mate con Dd1#. Subcorona a CABALLO con horquilla real a rey y dama y remata en 2 jugadas.',
                steps: [
                  {
                    acceptedUcis: ['c7c8n'],
                    opponentReplyUci: 'a7a8',
                    commonMistakes: {
                      c7c8q: '¡Error fatal! Si coronas Dama (c8=D), no das jaque y las Negras te dan mate del pasillo inmediato con Dd1#.',
                      g2g3: 'Dar aire con g3 permite a las Negras capturar tu peón de c7 con Dxc7.',
                    },
                    praise: '¡Subcoronación brillante c8=C+! Das jaque al rey de a7 y atacas la dama de d6 a la vez, impidiendo Dd1#.',
                    whyNotHint: 'Corona en c8 eligiendo CABALLO para dar jaque al rey en a7 y tenedor a la dama en d6.',
                    hintArrow: { from: 'c7', to: 'c8', brush: 'green' },
                  },
                  {
                    acceptedUcis: ['c8d6'],
                    praise: '¡Cxd6! Has capturado la dama entera gracias a una subcoronación salvadora.',
                    whyNotHint: 'Captura ahora la dama negra en d6 con tu nuevo caballo de c8.',
                    hintArrow: { from: 'c8', to: 'd6', brush: 'green' },
                  },
                ],
              },
              {
                id: 'ex-4-8-d',
                fen: '8/8/8/5K1k/8/8/8/2R5 w - - 0 1',
                orientation: 'w',
                prompt: 'Tus reyes ya están en oposición frontal lateral (f5 frente a h5). Ejecuta el mate clásico con Rey y Torre en 1 jugada por la columna h.',
                steps: [
                  {
                    acceptedUcis: ['c1h1'],
                    commonMistakes: {
                      c1g1: 'Tg1 no da jaque y deja escapar al rey negro por h4 o h6.',
                      c1c8: 'Tc8 no aprovecha la oposición frontal en el borde derecho.',
                    },
                    praise: '¡Th1# Jaque mate! La oposición frontal (Rf5 frente a Rh5) más la torre en la columna del borde es imparable.',
                    whyNotHint: 'Desliza tu torre de c1 hasta h1 para barrer toda la columna h.',
                    hintArrow: { from: 'c1', to: 'h1', brush: 'green' },
                  },
                ],
              },
            ],
          },
          {
            id: 'f-4-8-theory-2',
            sectionId: 'sec-8-queen-mate-promotions',
            kind: 'theory',
            title: 'Teoría 2: Regla del cuadrado y rupturas',
            subtitle: 'Cálculo instantáneo de carreras de peones y casillas clave',
            theorySteps: [
              {
                fen: '8/8/8/P7/8/5k2/8/6K1 w - - 0 1',
                orientation: 'w',
                headline: 'La Regla del Cuadrado (sin calcular jugada a jugada)',
                explanation:
                  'Traza un cuadrado imaginario desde tu peón pasado hasta la casilla de coronación (de a5 a a8 hay 3 pasos → cuadrado a5-d5-d8-a8). Si tras tu jugada el rey enemigo NO puede entrar en ese cuadrado, ¡tu peón corona sin ayuda de nadie!',
                tip: 'Recuerda: el peón desde su fila inicial (fila 2) puede dar 2 pasos, así que su cuadrado se dibuja desde la fila 3.',
                arrows: [
                  { from: 'a5', to: 'a8', brush: 'green' },
                  { from: 'a5', to: 'd8', brush: 'yellow' },
                ],
                highlightSquares: [
                  { square: 'a8', brush: 'green' },
                  { square: 'd5', brush: 'yellow' },
                  { square: 'f3', brush: 'red' },
                ],
              },
              {
                fen: '3k4/8/3K4/4P3/8/8/8/8 w - - 0 1',
                orientation: 'w',
                headline: 'Casillas clave en finales de Rey + Peón vs. Rey',
                explanation:
                  'Si tu rey logra situarse en la sexta fila delante o junto a tu peón (aquí Rd6 con peón en e5), el triunfo está garantizado sin importar a quién le toque mover: avanzas el peón e6, luego e7 y coronas imparable.',
                tip: 'No empujes el peón sin tu rey: ¡el rey va siempre por delante abriendo camino!',
                arrows: [
                  { from: 'e5', to: 'e6', brush: 'green' },
                  { from: 'd6', to: 'd7', brush: 'blue' },
                ],
                highlightSquares: [
                  { square: 'd6', brush: 'green' },
                  { square: 'e8', brush: 'yellow' },
                ],
              },
              {
                fen: 'k7/5ppp/8/5PPP/8/8/8/K7 w - - 0 1',
                orientation: 'w',
                headline: 'La ruptura clásica de 3 peones contra 3',
                explanation:
                  'Cuando tres peones en quinta (f5-g5-h5) se enfrentan a tres peones en séptima (f7-g7-h7) sin reyes cerca, el golpe central g6!! crea un peón pasado imparable sin importar con qué peón capturen las Negras.',
                tip: 'Si las Negras toman hxg6, sigues con f6!!; si toman fxg6, sigues con h6!! Uno de los tres coronará seguro.',
                arrows: [
                  { from: 'g5', to: 'g6', brush: 'green' },
                  { from: 'f5', to: 'f6', brush: 'yellow' },
                  { from: 'h5', to: 'h6', brush: 'yellow' },
                ],
              },
            ],
          },
          {
            id: 'f-4-8-challenge',
            sectionId: 'sec-8-queen-mate-promotions',
            kind: 'challenge',
            title: 'Desafío: Técnica perfecta de finales básicos',
            subtitle: 'Mate de Rey y Torre, escolta de peón y ruptura 3 contra 3',
            exercises: [
              {
                id: 'ex-4-8-ch1',
                fen: '7k/R7/5K2/8/8/8/8/8 w - - 0 1',
                orientation: 'w',
                prompt: 'Final de Rey y Torre: evita el ahogado y fuerza el jaque mate exacto en 2 jugadas tomando la oposición.',
                steps: [
                  {
                    acceptedUcis: ['f6g6'],
                    opponentReplyUci: 'h8g8',
                    commonMistakes: {
                      a7g7: '¡Ahogado! Tg7 encierra al rey negro en h8 sin jaque: tablas inmediatas.',
                      a7h7: 'El rey negro simplemente captura tu torre en h7 y es tablas.',
                      a7a8: 'Ta8+ deja al rey negro salir a h7 y alargas innecesariamente el mate.',
                    },
                    praise: '¡Rg6! Cortas la casilla h7 y obligas al rey negro a ponerse justo frente a ti en g8.',
                    whyNotHint: 'Acércate con tu rey a g6 para forzar Rg8 y rematar en la octava fila.',
                    hintArrow: { from: 'f6', to: 'g6', brush: 'green' },
                  },
                  {
                    acceptedUcis: ['a7a8'],
                    praise: '¡Ta8# Jaque mate! Oposición ganada y mate limpio sin ahogado.',
                    whyNotHint: 'Sube la torre a a8 para dar jaque mate.',
                    hintArrow: { from: 'a7', to: 'a8', brush: 'green' },
                  },
                ],
              },
              {
                id: 'ex-4-8-ch2',
                fen: '8/8/8/8/6p1/5k2/8/5K2 b - - 0 1',
                orientation: 'b',
                prompt: 'Juegas con Negras y tu rey ya domina la tercera fila (equivalente a la sexta blanca) en f3. Calcula las 3 jugadas exactas para asegurar la coronación en g1 sin ahogar.',
                steps: [
                  {
                    acceptedUcis: ['g4g3'],
                    opponentReplyUci: 'f1g1',
                    commonMistakes: {
                      f3g3: 'Si te colocas en g3 bloqueando tu propio peón, tras Rg1 pierdes tiempos clave.',
                      f3e4: 'Si retiras tu rey a e4, tras Rg2 el rey blanco ataca tu peón y consigues solo tablas.',
                    },
                    praise: '¡g3! Obligas al rey blanco a situarse en g1.',
                    whyNotHint: 'Empuja tu peón a g3 aprovechando que tu rey en f3 controla las casillas clave.',
                    hintArrow: { from: 'g4', to: 'g3', brush: 'green' },
                  },
                  {
                    acceptedUcis: ['g3g2'],
                    opponentReplyUci: 'g1h2',
                    commonMistakes: {
                      f3f4: 'Retroceder a f4 regala el control de la casilla g2 al rey blanco.',
                    },
                    praise: '¡g2! Sin dar jaque, expulsas obligatoriamente al rey blanco hacia h2.',
                    whyNotHint: 'Avanza el peón a la segunda fila (g2) defendido por tu rey en f3.',
                    hintArrow: { from: 'g3', to: 'g2', brush: 'green' },
                  },
                  {
                    acceptedUcis: ['f3f2'],
                    praise: '¡Rf2! Dominas g1 por completo: tu peón corona en la siguiente jugada.',
                    whyNotHint: 'Baja tu rey a f2 para escoltar la coronación imparable en g1.',
                    hintArrow: { from: 'f3', to: 'f2', brush: 'green' },
                  },
                ],
              },
              {
                id: 'ex-4-8-ch3',
                fen: '7k/ppp5/8/PPP5/8/8/8/7K w - - 0 1',
                orientation: 'w',
                prompt: '¡Ruptura maestra de 3 contra 3 en el flanco de dama! Ejecuta la secuencia exacta en 2 jugadas para abrir paso a un peón imparable.',
                steps: [
                  {
                    acceptedUcis: ['b5b6'],
                    opponentReplyUci: 'c7b6',
                    commonMistakes: {
                      a5a6: 'Si avanzas primero a6, las Negras responden b6 y bloquean tus tres peones.',
                      c5c6: 'Si avanzas primero c6, las Negras responden b6 y cierran por completo la posición.',
                    },
                    praise: '¡b6!! El golpe central desarma la cadena negra: al tomar con c, abres paso por el otro flanco.',
                    whyNotHint: 'Empuja primero el peón central de los tres: b5 a b6.',
                    hintArrow: { from: 'b5', to: 'b6', brush: 'green' },
                  },
                  {
                    acceptedUcis: ['a5a6'],
                    commonMistakes: {
                      c5b6: 'Si recapturas cxb6, tras axb6 tu ruptura desaparece y no creas ningún peón pasado.',
                      a5b6: 'Si recapturas axb6, tras axb6 el peón negro de b6 bloquea por completo tu avance.',
                    },
                    praise: '¡a6!! Genial: si las Negras capturan bxa6, tu peón de c avanza a c6-c7-c8=D imparable; si no capturan, axb7-b8=D.',
                    whyNotHint: 'Ahora sacrifica el peón del lado opuesto (a5 a a6) para liberar la carrera hacia la coronación.',
                    hintArrow: { from: 'a5', to: 'a6', brush: 'green' },
                  },
                ],
              },
              {
                id: 'ex-4-8-ch4',
                fen: '8/8/8/8/7P/2k5/8/1K6 w - - 0 1',
                orientation: 'w',
                prompt: 'Aplica la Regla del Cuadrado en el flanco de rey: ¿necesitas mover tu rey o puedes coronar empujando directamente tu peón pasado de h4?',
                steps: [
                  {
                    acceptedUcis: ['h4h5'],
                    commonMistakes: {
                      b1c1: 'Si pierdes un tiempo moviendo tu rey, las Negras juegan Rd4 entrando en el cuadrado (Rd4-e5-f6-g7) y detienen tu peón.',
                      b1a2: 'Perder un tiempo permite al rey negro entrar en el cuadrado con Rd4 y alcanzar tu peón.',
                    },
                    praise: '¡h5! Tras h5 el cuadrado es e5-h5-h8-e8 y el rey negro en c3 solo alcanza d4, quedando fuera por una columna: ¡coronas sin ayuda!',
                    whyNotHint: 'Calcula el cuadrado tras h5 (3 pasos hasta h8 → e5-h5-h8-e8): ¡empuja el peón de inmediato!',
                    hintArrow: { from: 'h4', to: 'h5', brush: 'green' },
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
        summary: 'Ataques dobles, clavadas absolutas y relativas, y explotación de defensores clavados.',
        lessons: [
          {
            id: 'f-5-9-theory',
            sectionId: 'sec-9-forks-pins',
            kind: 'theory',
            title: 'Teoría 1: Horquillas y clavadas esenciales',
            subtitle: 'Las dos armas tácticas que más material ganan en cualquier nivel',
            theorySteps: [
              {
                fen: 'r3k3/8/8/3N4/8/8/8/4K3 w - - 0 1',
                orientation: 'w',
                headline: 'La Horquilla de Caballo (Ataque doble)',
                explanation:
                  'Una sola pieza ataca simultáneamente a dos objetivos enemigos valiosos. El rival solo puede salvar uno en su turno, así que tú capturas el otro. Aquí Cc7+ ataca al Rey de e8 y a la Torre de a8 a la vez.',
                tip: 'Siempre que veas al rey y la torre o dama rivales en casillas del mismo color, busca una horquilla de caballo.',
                arrows: [
                  { from: 'd5', to: 'c7', brush: 'green' },
                  { from: 'c7', to: 'e8', brush: 'yellow' },
                  { from: 'c7', to: 'a8', brush: 'yellow' },
                ],
                highlightSquares: [
                  { square: 'e8', brush: 'red' },
                  { square: 'a8', brush: 'red' },
                ],
                demoMoves: [
                  {
                    uci: 'd5c7',
                    caption:
                      '1. Cc7+! Ataque doble con jaque: el rey negro en e8 y la torre en a8 caen bajo el mismo salto.',
                    arrows: [
                      { from: 'c7', to: 'e8', brush: 'yellow' },
                      { from: 'c7', to: 'a8', brush: 'yellow' },
                    ],
                  },
                  {
                    uci: 'e8d7',
                    caption:
                      '1... Rd7. Las Negras están obligadas a responder al jaque y no tienen tiempo de salvar la torre.',
                  },
                  {
                    uci: 'c7a8',
                    caption:
                      '2. Cxa8! Ganamos la torre limpia y la ventaja material decide la partida.',
                    highlightSquares: [{ square: 'a8', brush: 'green' }],
                  },
                ],
              },
              {
                fen: '6k1/5pp1/7p/1b6/8/8/3Q1PPP/6K1 w - - 0 1',
                orientation: 'w',
                headline: 'Horquillas de Dama y de Peón',
                explanation:
                  'No solo el caballo hace horquillas: la dama es la reina de los ataques dobles a larga distancia (combinando jaque + ataque a una pieza suelta), y un humilde peón puede horquillar dos piezas menores o una torre.',
                tip: 'Identifica siempre las "piezas sueltas" (indefensas) del rival: son el imán principal de las horquillas de dama.',
                arrows: [
                  { from: 'd2', to: 'd8', brush: 'green' },
                  { from: 'd8', to: 'b5', brush: 'yellow' },
                ],
                highlightSquares: [{ square: 'b5', brush: 'red' }],
              },
              {
                fen: '4k3/8/4r3/8/8/8/8/4R1K1 w - - 0 1',
                orientation: 'w',
                headline: 'La Clavada Absoluta (contra el Rey)',
                explanation:
                  'Una pieza queda en clavada absoluta cuando es ILEGAL moverla porque dejaría a su propio rey en jaque. Aquí la torre negra de e6 está completamente inmovilizada en la columna e.',
                tip: 'Aplica la regla PP (Presiona la Pieza clavada): atácala con un peón o una pieza de menor valor.',
                arrows: [{ from: 'e1', to: 'e8', brush: 'green' }],
                highlightSquares: [
                  { square: 'e6', brush: 'yellow' },
                  { square: 'e8', brush: 'red' },
                ],
              },
              {
                fen: 'r2q1rk1/ppp2ppp/2n2n2/6B1/3P4/2N5/PPP2PPP/R2Q1RK1 w - - 0 10',
                orientation: 'w',
                headline: 'La Clavada Relativa (contra la Dama o Torre)',
                explanation:
                  'En una clavada relativa (como Ag5 clavando a Cf6 contra Dd8) la pieza SÍ puede moverse legalmente, pero si lo hace regala la dama o torre de detrás. ¡Ojo! Comprueba siempre que la pieza clavada no pueda moverse dando jaque o mate.',
                tip: 'La clavada relativa limita al rival, pero nunca olvides comprobar si puede desclavarse con táctica.',
                arrows: [{ from: 'g5', to: 'd8', brush: 'green' }],
                highlightSquares: [
                  { square: 'f6', brush: 'yellow' },
                  { square: 'd8', brush: 'red' },
                ],
              },
            ],
          },
          {
            id: 'f-5-9-practice',
            sectionId: 'sec-9-forks-pins',
            kind: 'practice',
            title: 'Práctica 1: Horquillas y clavadas',
            subtitle: 'Gana torres, damas y piezas clavadas con precisión',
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
                    commonMistakes: {
                      d5f6: 'Cf6+ solo cambia caballos/peones tras gxf6 y pierdes el ataque doble sobre a8.',
                    },
                    praise: '¡Horquilla real Cc7+! El rey negro huye y la torre de a8 queda lista para caer.',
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
                    commonMistakes: {
                      a3f8: 'Af8+ regala tu alfil gratis a Rxf8.',
                    },
                    praise: '¡Ab2! Clavada absoluta apoyada por tu torre de b1: la dama negra no puede escapar.',
                    whyNotHint: 'Coloca tu alfil en b2 (protegido por Tb1) para clavar la dama de f6 contra el rey de g7.',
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
              {
                id: 'ex-5-9-c',
                fen: '6k1/5ppp/8/1r6/8/2Q5/5PPP/6K1 w - - 0 1',
                orientation: 'w',
                prompt: 'La torre negra de b5 está indefensa y el rey negro en g8 está encerrado. Encuentra la horquilla de dama que da jaque (o mate) y gana la torre.',
                steps: [
                  {
                    acceptedUcis: ['c3c8'],
                    commonMistakes: {
                      c3c5: '¡Cuidado! La torre de b5 captura tu dama en c5.',
                      c3c4: 'Atacas la torre sin jaque y las Negras te dan mate con Tb1#.',
                    },
                    praise: '¡Dc8# Jaque mate! (Y si el rey tuviera aire, Dc8+ igualmente habría ganado la torre). ¡Siempre comprueba jaques primero!',
                    whyNotHint: 'Sube tu dama a la octava fila (c8) dando jaque mate directo.',
                    hintArrow: { from: 'c3', to: 'c8', brush: 'green' },
                  },
                ],
              },
              {
                id: 'ex-5-9-d',
                fen: '4k3/ppp2ppp/4n3/8/3P4/8/PPP2PPP/4R1K1 w - - 0 1',
                orientation: 'w',
                prompt: 'El caballo negro de e6 está en clavada absoluta contra su rey en e8. Aplica la regla PP (Presiona la Pieza clavada) con tu peón.',
                steps: [
                  {
                    acceptedUcis: ['d4d5'],
                    commonMistakes: {
                      e1e6: 'Si cambias Txe6 fxe6 pierdes la calidad (torre por caballo) en vez de ganar el caballo gratis.',
                    },
                    praise: '¡d5! El caballo de e6 no puede moverse por la clavada absoluta y caerá ante tu peón en la siguiente jugada.',
                    whyNotHint: 'Avanza tu peón de d4 a d5 para atacar el caballo inmovilizado en e6.',
                    hintArrow: { from: 'd4', to: 'd5', brush: 'green' },
                  },
                ],
              },
            ],
          },
          {
            id: 'f-5-9-theory-2',
            sectionId: 'sec-9-forks-pins',
            kind: 'theory',
            title: 'Teoría 2: Pseudo-defensores y horquillas ocultas',
            subtitle: 'Una pieza clavada NO defiende: explota la ilusión defensiva',
            theorySteps: [
              {
                fen: '6k1/5p1p/5np1/3q4/2B5/8/5PPP/4R1K1 w - - 0 1',
                orientation: 'w',
                headline: 'El Pseudo-defensor: una pieza clavada es un espejismo',
                explanation:
                  'A menudo una casilla parece bien defendida, pero su defensor está clavado contra el rey o la dama. Si una pieza está en clavada absoluta, su defensa es 100% FALSA: ¡puedes capturar lo que supuestamente protegía!',
                tip: 'Antes de descartar una captura porque "un peón o caballo la defiende", revisa si ese defensor está clavado.',
                arrows: [
                  { from: 'c4', to: 'd5', brush: 'green' },
                  { from: 'c4', to: 'f7', brush: 'yellow' },
                ],
                highlightSquares: [
                  { square: 'd5', brush: 'yellow' },
                  { square: 'f7', brush: 'red' },
                ],
              },
              {
                fen: 'r2q1rk1/ppp2ppp/2n5/3p4/3P2b1/2N2N2/PPP1BPPP/R2Q1RK1 w - - 0 10',
                orientation: 'w',
                headline: 'La Horquilla Familiar (Rey + Dama + Torre)',
                explanation:
                  'Las horquillas más devastadoras suelen construirse en 2 pasos: primero atraes al rey o eliminas al único defensor de una casilla crítica (como f6/e7/c7) y en la jugada siguiente aterrizas con tu caballo golpeando tres piezas a la vez.',
                tip: 'Busca siempre casillas de horquilla aunque ahora parezcan defendidas: ¿puedes eliminar o desviar a su defensor?',
                highlightSquares: [
                  { square: 'c7', brush: 'green' },
                  { square: 'f7', brush: 'yellow' },
                ],
              },
              {
                fen: '3r2k1/5ppp/4b3/8/8/2B5/5PPP/3R2K1 w - - 0 1',
                orientation: 'w',
                headline: 'Contra-clavadas y desclavarse con táctica',
                explanation:
                  'Si una de tus piezas sufre una clavada, no entres en pánico: primero aparta el rey o la dama de la línea (desclavarse), o busca una contra-amenaza más fuerte (como un jaque del pasillo) que rompa la clavada.',
                arrows: [{ from: 'd1', to: 'd8', brush: 'green' }],
                highlightSquares: [{ square: 'd8', brush: 'red' }],
              },
            ],
          },
          {
            id: 'f-5-9-challenge',
            sectionId: 'sec-9-forks-pins',
            kind: 'challenge',
            title: 'Desafío: Clavadas letales y horquillas en 2 jugadas',
            subtitle: 'Explota defensores clavados y construye ataques dobles forzados',
            exercises: [
              {
                id: 'ex-5-9-ch1',
                fen: '2r3k1/5p2/6qp/8/2B5/3Q4/5PPP/6K1 w - - 0 25',
                orientation: 'w',
                prompt: 'La dama negra de g6 parece defendida por el peón de f7... ¡pero f7 es un pseudo-defensor clavado por tu alfil de c4! Explota la clavada absoluta.',
                steps: [
                  {
                    acceptedUcis: ['d3g6'],
                    commonMistakes: {
                      c4f7: 'Axf7+ solo gana un peón porque la dama negra de g6 puede capturar tu alfil en f7.',
                      d3e2: 'No retrocedas: el peón de f7 está clavado por tu alfil de c4 y NO puede capturar en g6.',
                    },
                    praise: '¡Dxg6+!! El peón de f7 está en clavada absoluta contra el rey de g8 y no puede recapturar. ¡Ganaste la dama entera!',
                    whyNotHint: 'Captura directamente la dama negra en g6 con tu dama: f7 está clavado por Ac4.',
                    hintArrow: { from: 'd3', to: 'g6', brush: 'green' },
                  },
                ],
              },
              {
                id: 'ex-5-9-ch2',
                fen: 'r3k2r/ppp2ppp/2n5/3q4/2B5/8/PPP2PPP/R2Q1RK1 w kq - 0 12',
                orientation: 'w',
                prompt: 'El caballo de c6 parece defender a la dama? No, ¡la dama negra en d5 está sin defensa real frente a tu alfil de c4 y tu dama de d1! Pero hay una clave: si tomas Axd5, el caballo está en c6. Encuentra la secuencia exacta en 2 pasos.',
                steps: [
                  {
                    acceptedUcis: ['c4d5'],
                    opponentReplyUci: 'e8c8',
                    commonMistakes: {
                      d1d5: 'Dxd5 cambia damas cuando puedes ganar la dama negra directamente con el alfil de c4.',
                    },
                    praise: '¡Axd5! Ganaste la dama negra (9) limpia sin perder tu dama.',
                    whyNotHint: 'Captura la dama negra de d5 con tu alfil de c4.',
                    hintArrow: { from: 'c4', to: 'd5', brush: 'green' },
                  },
                  {
                    acceptedUcis: ['d5c6'],
                    praise: '¡Axc6! Destrozas la estructura negra y mantienes una ventaja aplastante.',
                    whyNotHint: 'Aprovecha para eliminar también el caballo de c6.',
                    hintArrow: { from: 'd5', to: 'c6', brush: 'green' },
                  },
                ],
              },
              {
                id: 'ex-5-9-ch3',
                fen: '4k3/pp3ppp/2n5/1B6/8/5N2/PPP2PPP/4R1K1 w - - 0 15',
                orientation: 'w',
                prompt: 'El caballo negro de c6 está en clavada absoluta contra el rey de e8. ¡Aumenta la presión aprovechando que NO puede moverse ni capturar!',
                steps: [
                  {
                    acceptedUcis: ['f3d4'],
                    commonMistakes: {
                      b5c6: 'Axc6+ solo cambia tu alfil por el caballo y deja al rey negro escapar; presiona la pieza clavada para ganarla limpia.',
                    },
                    praise: '¡Cd4! Regla PP (Presiona la Pieza clavada): ahora atacas c6 con alfil y caballo mientras el caballo negro está inmovilizado.',
                    whyNotHint: 'Suma tu caballo de f3 al ataque sobre c6 saltando a d4.',
                    hintArrow: { from: 'f3', to: 'd4', brush: 'green' },
                  },
                ],
              },
              {
                id: 'ex-5-9-ch4',
                fen: 'r4rk1/pp2qppp/8/3p4/8/2N2B2/PPP2PPP/R2Q1RK1 w - - 0 14',
                orientation: 'w',
                prompt: 'Prepara una horquilla: el peón de d5 parece defendido por la dama negra, pero ¿qué pasa si lo capturas con el caballo?',
                steps: [
                  {
                    acceptedUcis: ['c3d5'],
                    commonMistakes: {
                      f3d5: 'Axd5 gana el peón pero deja escapar la ganancia de tiempo atacando la dama de e7.',
                    },
                    praise: '¡Cxd5! Ganas el peón central gratis y además atacas a la dama negra de e7 ganando un tiempo valioso.',
                    whyNotHint: 'Captura el peón de d5 con tu caballo de c3 para atacar inmediatamente a la dama en e7.',
                    hintArrow: { from: 'c3', to: 'd5', brush: 'green' },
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
        summary: 'Enfiladas, ataques descubiertos, jaques dobles letales y el motivo del molino.',
        lessons: [
          {
            id: 'f-5-10-theory',
            sectionId: 'sec-10-skewers-discovered',
            kind: 'theory',
            title: 'Teoría 1: Enfilada, descubierta y jaque doble',
            subtitle: 'Tácticas de rayos X que desarman cualquier defensa',
            theorySteps: [
              {
                fen: 'q3k3/8/8/8/8/8/7R/6K1 w - - 0 1',
                orientation: 'w',
                headline: 'La Enfilada (clavada inversa)',
                explanation:
                  'En una enfilada la pieza MÁS valiosa (el rey o la dama) está delante y detrás hay otra pieza importante. Al dar jaque con Th8+, el rey negro se aparta obligado y deja desprotegida a su dama en a8.',
                tip: 'Clavada = pieza menor delante, valiosa detrás. Enfilada = pieza valiosa delante, otra pieza detrás.',
                arrows: [
                  { from: 'h2', to: 'h8', brush: 'green' },
                  { from: 'h8', to: 'a8', brush: 'yellow' },
                ],
                highlightSquares: [
                  { square: 'e8', brush: 'red' },
                  { square: 'a8', brush: 'yellow' },
                ],
                demoMoves: [
                  {
                    uci: 'h2h8',
                    caption:
                      '1. Th8+! La torre enfila en la 8.ª fila al rey negro (delante) y a la dama de a8 (detrás).',
                    arrows: [{ from: 'h8', to: 'a8', brush: 'yellow' }],
                  },
                  {
                    uci: 'e8d7',
                    caption:
                      '1... Rd7. El rey se aparta forzado del jaque y deja completamente abandonada a su dama.',
                  },
                  {
                    uci: 'h8a8',
                    caption:
                      '2. Txa8! Capturamos la dama negra limpia gracias a la enfilada.',
                    highlightSquares: [{ square: 'a8', brush: 'green' }],
                  },
                ],
              },
              {
                fen: '4k3/8/3q4/8/4B3/8/4R3/6K1 w - - 0 1',
                orientation: 'w',
                headline: 'El Jaque a la Descubierta',
                explanation:
                  'Cuando una pieza tuya (el alfil en e4) se aparta y destapa el ataque de una torre o dama detrás (Te2 contra Re8), la pieza que se mueve tiene "vía libre" para atacar o capturar otro objetivo mientras el rival debe responder al jaque.',
                tip: 'En un jaque descubierto, pregunta siempre: "¿Dónde puede ir la pieza que se aparta para hacer el máximo daño?"',
                arrows: [
                  { from: 'e2', to: 'e8', brush: 'yellow' },
                  { from: 'e4', to: 'c6', brush: 'green' },
                ],
                highlightSquares: [
                  { square: 'e4', brush: 'blue' },
                  { square: 'e8', brush: 'red' },
                ],
              },
              {
                fen: '6k1/5ppp/8/2b5/8/2N5/5PPP/2R3K1 w - - 0 1',
                orientation: 'w',
                headline: 'Ataque a la Descubierta (sin jaque)',
                explanation:
                  'No hace falta dar jaque para que una descubierta gane material: aquí el caballo de c3 bloquea a la torre de c1 frente al alfil indefenso de c5. Si el caballo salta amenazando algo fuerte (por ejemplo Ce4 o Ca4), el rival no puede parar las dos amenazas.',
                arrows: [
                  { from: 'c1', to: 'c5', brush: 'yellow' },
                  { from: 'c3', to: 'e4', brush: 'green' },
                ],
                highlightSquares: [
                  { square: 'c5', brush: 'red' },
                  { square: 'c3', brush: 'blue' },
                ],
              },
              {
                fen: '3rk3/pp1p1ppp/4N3/8/8/8/PPP2PPP/4R1K1 w - - 0 1',
                orientation: 'w',
                headline: 'El Jaque Doble: la táctica más poderosa',
                explanation:
                  'Si la pieza que se aparta TAMBIÉN da jaque (como Cc7+ dando jaque con caballo y destapando la torre de e1), es jaque doble. El rival no puede capturar ni bloquear: SOLO puede mover el rey (y si no tiene casillas, ¡es mate!).',
                arrows: [
                  { from: 'e6', to: 'c7', brush: 'green' },
                  { from: 'e1', to: 'e8', brush: 'yellow' },
                ],
                highlightSquares: [{ square: 'e8', brush: 'red' }],
                demoMoves: [
                  {
                    uci: 'e6c7',
                    caption:
                      '1. Cc7+! Jaque doble simultáneo de caballo y torre: es imposible capturar dos piezas a la vez o interponer una pieza.',
                    arrows: [
                      { from: 'c7', to: 'e8', brush: 'green' },
                      { from: 'e1', to: 'e8', brush: 'yellow' },
                    ],
                  },
                  {
                    uci: 'e8f8',
                    caption:
                      '1... Rf8. Única jugada legal del rey negro.',
                  },
                  {
                    uci: 'e1e8',
                    caption:
                      '2. Te8+! Desviamos a la torre de d8 usando la fuerza del caballo en c7.',
                  },
                  {
                    uci: 'd8e8',
                    caption:
                      '2... Txe8. Forzada para evitar el mate inmediato.',
                  },
                  {
                    uci: 'c7e8',
                    caption:
                      '3. Cxe8! Y las Blancas emergen con ventaja decisiva tras la secuencia forzada iniciada por el jaque doble.',
                    highlightSquares: [{ square: 'e8', brush: 'green' }],
                  },
                ],
              },
            ],
          },
          {
            id: 'f-5-10-practice',
            sectionId: 'sec-10-skewers-discovered',
            kind: 'practice',
            title: 'Práctica 1: Rayos X y descubiertas',
            subtitle: 'Gana damas y torres con enfiladas y ataques descubiertos',
            exercises: [
              {
                id: 'ex-5-10-a',
                fen: '3R4/5p2/k5p1/8/8/6P1/q4PK1/8 w - - 0 1',
                orientation: 'w',
                prompt: 'El rey negro en a6 y su dama en a2 están alineados en la columna a. Aplica una enfilada vertical para ganar la dama en 2 jugadas.',
                steps: [
                  {
                    acceptedUcis: ['d8a8'],
                    opponentReplyUci: 'a6b6',
                    commonMistakes: {
                      d8d6: 'Td6+ permite al rey negro apartarse hacia b7 sin dejar su dama expuesta a una enfilada.',
                      d8d7: 'Td7 no da jaque y las Negras salvan enseguida su dama de a2.',
                    },
                    praise: '¡Ta8+! El rey negro ha tenido que salir de la columna a dejando completamente indefensa a su dama.',
                    whyNotHint: 'Desliza la torre a la columna a (a8) para dar jaque al rey atravesándolo hacia la dama en a2.',
                    hintArrow: { from: 'd8', to: 'a8', brush: 'green' },
                  },
                  {
                    acceptedUcis: ['a8a2'],
                    praise: '¡Txa2! Enfilada vertical de libro: dama capturada limpiamente.',
                    whyNotHint: 'Ahora captura la dama negra en a2 bajando por la columna a.',
                    hintArrow: { from: 'a8', to: 'a2', brush: 'green' },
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
                    commonMistakes: {
                      e4d5: 'Ad5+ da jaque descubierto pero no ataca la dama de b5.',
                    },
                    praise: '¡Ac6+! Es doble jaque (alfil y torre) y además ataca a la dama negra de b5 sin defensa.',
                    whyNotHint: 'Coloca el alfil en c6 para atacar la dama de b5 destapando el jaque de tu torre.',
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
              {
                id: 'ex-5-10-c',
                fen: '8/5k2/8/8/8/1r6/4B3/6K1 w - - 0 1',
                orientation: 'w',
                prompt: 'El rey negro en f7 y la torre negra en b3 están alineados en la diagonal a2-g8. ¡Aplica una enfilada de alfil en 2 jugadas!',
                steps: [
                  {
                    acceptedUcis: ['e2c4'],
                    opponentReplyUci: 'f7e7',
                    commonMistakes: {
                      e2h5: 'Ah5+ da jaque pero no apunta a la torre negra de b3.',
                      e2d3: 'En d3 te colocas en la misma fila que la torre negra y pierdes el alfil gratis.',
                    },
                    praise: '¡Ac4+! Enfilada diagonal perfecta: el rey negro huye y deja atrás su torre.',
                    whyNotHint: 'Coloca tu alfil en c4 dando jaque al rey de f7 y atacando a la torre de b3 a la vez.',
                    hintArrow: { from: 'e2', to: 'c4', brush: 'green' },
                  },
                  {
                    acceptedUcis: ['c4b3'],
                    praise: '¡Axb3! Has ganado la torre entera gracias a la enfilada diagonal.',
                    whyNotHint: 'Captura ahora la torre negra en b3.',
                    hintArrow: { from: 'c4', to: 'b3', brush: 'green' },
                  },
                ],
              },
              {
                id: 'ex-5-10-d',
                fen: '4k3/8/8/3q4/4N3/8/4R3/6K1 w - - 0 1',
                orientation: 'w',
                prompt: 'Tu caballo de e4 bloquea a tu torre frente al rey negro. Encuentra el jaque descubierto que gana la dama negra de d5 en 2 jugadas.',
                steps: [
                  {
                    acceptedUcis: ['e4f6'],
                    opponentReplyUci: 'e8f7',
                    commonMistakes: {
                      e4d6: 'Cd6+ da doble jaque pero desde d6 no atacas a la dama de d5.',
                    },
                    praise: '¡Cf6+!! Doble jaque (caballo y torre) y ataque simultáneo a la dama de d5.',
                    whyNotHint: 'Salta con el caballo a f6 para dar doble jaque y atacar la dama de d5 en L.',
                    hintArrow: { from: 'e4', to: 'f6', brush: 'green' },
                  },
                  {
                    acceptedUcis: ['f6d5'],
                    praise: '¡Cxd5! Doble jaque + horquilla: la dama negra cae sin remedio.',
                    whyNotHint: 'Captura la dama negra en d5 con tu caballo.',
                    hintArrow: { from: 'f6', to: 'd5', brush: 'green' },
                  },
                ],
              },
            ],
          },
          {
            id: 'f-5-10-theory-2',
            sectionId: 'sec-10-skewers-discovered',
            kind: 'theory',
            title: 'Teoría 2: Doble jaque letal y el Molino',
            subtitle: 'Sacrificios para preparar doble jaque y jaques descubiertos en cadena',
            theorySteps: [
              {
                fen: 'r3kb1r/pp1p1ppp/4N3/B7/3Q4/8/PPP2PPP/4R1K1 w - - 0 1',
                orientation: 'w',
                headline: 'Sacrificio para preparar un Jaque Doble mortal',
                explanation:
                  'A veces el rey rival tiene una única casilla de escape frente a tu doble jaque (aquí d8). Si sacrificas tu dama en d8 (Dd8+!! Txd8), obligas a las Negras a tapar su propia salida antes de rematar con el doble jaque Cc7#.',
                tip: 'Cuando veas un doble jaque casi ganador, busca cómo bloquear la última casilla de escape del rey.',
                arrows: [
                  { from: 'd4', to: 'd8', brush: 'green' },
                  { from: 'e6', to: 'c7', brush: 'yellow' },
                ],
                highlightSquares: [
                  { square: 'd8', brush: 'red' },
                  { square: 'e8', brush: 'red' },
                ],
              },
              {
                fen: '6k1/5pR1/8/2b5/8/1B6/5PPP/6K1 w - - 0 1',
                orientation: 'w',
                headline: 'El Molino (Windmill): descubiertas repetidas',
                explanation:
                  'Cuando una torre en séptima (Tg7) y un alfil en gran diagonal (Ab3/Ab2) apuntan al rey en la esquina, la torre puede apartarse dando jaque descubierto, capturar una pieza y volver con jaque a g7 una y otra vez barriendo todo el tablero.',
                tip: 'El famoso "molino" de Carlos Torre contra Emanuel Lasker (1925) ganó casi todas las piezas negras de la 7.ª fila.',
                arrows: [
                  { from: 'b3', to: 'g8', brush: 'yellow' },
                  { from: 'g7', to: 'f7', brush: 'green' },
                ],
                highlightSquares: [{ square: 'g7', brush: 'green' }],
              },
              {
                fen: '4r1k1/5ppp/8/8/8/8/4QPPP/4R1K1 w - - 0 1',
                orientation: 'w',
                headline: 'Rayos X tácticos: defender o atacar a través de una pieza',
                explanation:
                  'Una torre o dama ejerce "rayos X" a través de una pieza rival sobre la casilla de detrás. Aquí tu torre en e1 apoya por rayos X la casilla e8 a través de la torre negra y tu dama, permitiendo combinaciones fulminantes en la octava fila.',
                arrows: [{ from: 'e1', to: 'e8', brush: 'green' }],
                highlightSquares: [{ square: 'e8', brush: 'yellow' }],
              },
            ],
          },
          {
            id: 'f-5-10-challenge',
            sectionId: 'sec-10-skewers-discovered',
            kind: 'challenge',
            title: 'Desafío: Doble jaque, enfilada y molino',
            subtitle: 'Calcula sacrificios de atracción y descubiertas en 2 y 3 jugadas',
            exercises: [
              {
                id: 'ex-5-10-ch1',
                fen: 'r3kb1r/pp1p1ppp/4N3/B7/7Q/8/PPP2PPP/4R1K1 w - - 0 1',
                orientation: 'w',
                prompt: 'Si das doble jaque ahora, el rey negro escapa a d8. ¡Sacrifica tu dama para bloquear d8 y remata con jaque doble mate en 2 jugadas!',
                steps: [
                  {
                    acceptedUcis: ['h4d8'],
                    opponentReplyUci: 'a8d8',
                    commonMistakes: {
                      e6c7: '¡Demasiado pronto! Si juegas Cc7+ ahora, el rey negro escapa a d8. Primero obliga a la torre negra a ocupar d8.',
                    },
                    praise: '¡Dd8+!! Sacrificio brillante: como el alfil de a5 defiende d8, la torre negra está 100% obligada a tapar la única salida del rey.',
                    whyNotHint: 'Sacrifica tu dama en d8 (defendida por Aa5) para forzar Txd8.',
                    hintArrow: { from: 'h4', to: 'd8', brush: 'green' },
                  },
                  {
                    acceptedUcis: ['e6c7', 'e6g7'],
                    praise: '¡Jaque doble mate! Torre en e1 + Caballo dan doble jaque y el rey negro queda completamente asfixiado.',
                    whyNotHint: 'Salta con el caballo de e6 a c7 (o g7) para dar jaque doble mate.',
                    hintArrow: { from: 'e6', to: 'c7', brush: 'green' },
                  },
                ],
              },
              {
                id: 'ex-5-10-ch2',
                fen: '1q6/8/3k4/8/7B/8/5PPP/6K1 w - - 0 1',
                orientation: 'w',
                prompt: 'El rey negro en d6 y la dama negra en b8 están en la diagonal b8-h2. Ejecuta la enfilada ganadora en 2 jugadas.',
                steps: [
                  {
                    acceptedUcis: ['h4g3'],
                    opponentReplyUci: 'd6e6',
                    commonMistakes: {
                      h4e7: 'Ae7+ da jaque pero el rey negro simplemente captura o huye sin perder la dama.',
                      h4f6: 'Af6 no da jaque y las Negras salvan su dama con facilidad.',
                    },
                    praise: '¡Ag3+! Enfilada quirúrgica de alfil: el rey debe apartarse y abandona a su dama en b8.',
                    whyNotHint: 'Retrocede tu alfil a g3 para dar jaque en la diagonal h2-b8 atravesando al rey hacia la dama.',
                    hintArrow: { from: 'h4', to: 'g3', brush: 'green' },
                  },
                  {
                    acceptedUcis: ['g3b8'],
                    praise: '¡Axb8! Dama capturada limpiamente con una enfilada de manual.',
                    whyNotHint: 'Captura la dama negra en b8 recorriendo toda la diagonal.',
                    hintArrow: { from: 'g3', to: 'b8', brush: 'green' },
                  },
                ],
              },
              {
                id: 'ex-5-10-ch3',
                fen: '7k/r4pR1/8/8/8/8/1B3PPP/6K1 w - - 0 1',
                orientation: 'w',
                prompt: '¡Activa el Molino! Usa tu torre en g7 y tu alfil en b2 en gran diagonal para despejar la séptima fila con jaque descubierto y ganar la torre de a7 en 2 jugadas.',
                steps: [
                  {
                    acceptedUcis: ['g7f7'],
                    opponentReplyUci: 'h8g8',
                    commonMistakes: {
                      g7g6: 'Tg6+ da jaque descubierto pero deja vivo el peón de f7 bloqueando la séptima fila.',
                      b2f6: 'Apartar el alfil rompe la batería mortal de la gran diagonal.',
                    },
                    praise: '¡Txf7+! Capturas f7 con jaque descubierto del alfil de b2 y abres toda la séptima fila.',
                    whyNotHint: 'Captura el peón de f7 con tu torre para destapar el jaque del alfil de b2.',
                    hintArrow: { from: 'g7', to: 'f7', brush: 'green' },
                  },
                  {
                    acceptedUcis: ['f7a7'],
                    praise: '¡Txa7! Has barrido la séptima fila ganando peón y torre sin oposición.',
                    whyNotHint: 'Recorre la séptima fila para capturar la torre negra indefensa en a7.',
                    hintArrow: { from: 'f7', to: 'a7', brush: 'green' },
                  },
                ],
              },
              {
                id: 'ex-5-10-ch4',
                fen: '5rk1/5ppp/3q4/3B4/8/7P/5PP1/3R2K1 w - - 0 1',
                orientation: 'w',
                prompt: 'Tu alfil de d5 bloquea a tu torre de d1 frente a la dama negra en d6. Encuentra el jaque descubierto clásico que gana la dama en 2 jugadas.',
                steps: [
                  {
                    acceptedUcis: ['d5f7'],
                    opponentReplyUci: 'f8f7',
                    commonMistakes: {
                      d5b3: 'Destapas el ataque a la dama pero sin jaque: las Negras simplemente apartan su dama a salvo.',
                      d5c4: 'Sin dar jaque, la dama negra de d6 se retira tranquilamente.',
                    },
                    praise: '¡Axf7+!! Uno de los golpes tácticos más famosos del ajedrez: das jaque y destapas la columna d contra la dama.',
                    whyNotHint: 'Sacrifica tu alfil capturando el peón de f7 con jaque para destapar a tu torre de d1.',
                    hintArrow: { from: 'd5', to: 'f7', brush: 'green' },
                  },
                  {
                    acceptedUcis: ['d1d6'],
                    praise: '¡Txd6! Has ganado la dama (9) por un alfil (3) gracias al jaque descubierto.',
                    whyNotHint: 'Captura ahora la dama negra en d6 con tu torre.',
                    hintArrow: { from: 'd1', to: 'd6', brush: 'green' },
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
