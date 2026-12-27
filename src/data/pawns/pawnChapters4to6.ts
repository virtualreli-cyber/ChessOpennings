import type { FundamentalChapter } from '../../types/fundamentals';

/**
 * Curso Completo de Estructuras de Peones — Capítulos 4 a 6
 * (3 Capítulos · 6 Secciones · 24 Lecciones · 36 Diapositivas de Teoría · 36 Ejercicios Guiados)
 *
 * Cap. 4 (Intermedio): Estructuras clásicas de peón de dama
 *   - Sec. 7: Estructura Carlsbad y Ataque de Minorías
 *   - Sec. 8: Estructuras Eslava, Benoni e India de Rey
 * Cap. 5 (Avanzado):   Estructuras clásicas de peón de rey
 *   - Sec. 9: Sicilianas: Scheveningen, Boleslavsky y Maróczy
 *   - Sec. 10: Cadenas de la Francesa y la Caro-Kann
 * Cap. 6 (Maestría):   Dominio posicional de los peones
 *   - Sec. 11: Mayorías de peones y escudos del enroque
 *   - Sec. 12: Transformar estructuras y sacrificios posicionales
 *
 * TODOS los FEN, demoMoves, flechas, casillas, commonMistakes y jugadas UCI
 * están verificados determinísticamente con chess.js y sin ningún solapamiento de posiciones.
 */
export const PAWN_CHAPTERS_4_TO_6: FundamentalChapter[] = [
  // =========================================================================
  // CAPÍTULO 4 — ESTRUCTURAS CLÁSICAS DE PEÓN DE DAMA
  // =========================================================================
  {
    number: 4,
    title: 'Estructuras clásicas de peón de dama',
    levelLabel: 'Intermedio',
    accentColor: '#7C3AED',
    bannerGradient: 'from-[#6D28D9] to-[#8B5CF6]',
    sections: [
      // ---------------------------------------------------------------------
      // SECCIÓN 7 — Estructura Carlsbad y Ataque de Minorías
      // ---------------------------------------------------------------------
      {
        id: 'pawn-sec-7-carlsbad',
        number: 7,
        chapterNumber: 4,
        title: 'Estructura Carlsbad y Ataque de Minorías',
        summary:
          'Aprende la estructura estrella del Gambito de Dama: cómo atacar con menos peones en el flanco de dama para fabricar una debilidad y cómo contraatacan las negras en el flanco de rey.',
        lessons: [
          {
            id: 'pawn-4-7-theory',
            sectionId: 'pawn-sec-7-carlsbad',
            kind: 'theory',
            title: 'Teoría 1: Qué es la estructura Carlsbad',
            subtitle: 'Dos columnas semiabiertas y el secreto de empujar 2 peones contra 3',
            theorySteps: [
              {
                fen: 'r2q1rk1/pp1nbppp/2p1bn2/3p2B1/3P4/2NBPN2/PPQ2PPP/R4RK1 w - - 0 1',
                orientation: 'w',
                headline: 'Anatomía de la Carlsbad: dos columnas semiabiertas',
                explanation:
                  'La estructura Carlsbad aparece cuando las blancas cambian su peón de c por el peón negro de d (cxd5 exd5). Fíjate en el mapa del tablero: a las blancas les falta su peón de c, así que la columna «c» es su autopista hacia c6. A las negras les falta su peón de e, así que la columna «e» y la casilla e4 son su territorio. ¡Cada bando tiene un plan clarísimo desde el inicio!',
                tip: 'Mira siempre qué columna semiabierta tienes: en la Carlsbad, las blancas trabajan en el flanco de dama (columna c) y las negras en el centro y flanco de rey (columna e).',
                arrows: [
                  { from: 'c2', to: 'c6', brush: 'green' },
                  { from: 'f8', to: 'e4', brush: 'red' },
                ],
                highlightSquares: [
                  { square: 'c6', brush: 'red' },
                  { square: 'e4', brush: 'yellow' },
                  { square: 'a2', brush: 'blue' },
                  { square: 'b2', brush: 'blue' },
                ],
                demoMoves: [
                  {
                    uci: 'a1b1',
                    caption:
                      'Tab1 prepara el avance b2-b4 con apoyo desde atrás: las blancas ponen en marcha su plan en el flanco de dama.',
                    arrows: [{ from: 'b2', to: 'b4', brush: 'green' }],
                    highlightSquares: [
                      { square: 'b1', brush: 'green' },
                      { square: 'b4', brush: 'blue' },
                    ],
                  },
                  {
                    uci: 'f8e8',
                    caption:
                      'Las negras ocupan su propia columna semiabierta «e» para mirar hacia e4 y el rey blanco.',
                    arrows: [{ from: 'e8', to: 'e4', brush: 'red' }],
                    highlightSquares: [
                      { square: 'e8', brush: 'yellow' },
                      { square: 'e4', brush: 'red' },
                    ],
                  },
                  {
                    uci: 'b2b4',
                    caption:
                      '¡Arranca el ataque de minorías! Dos peones blancos (a y b) avanzan para chocar contra los tres peones negros (a, b y c).',
                    arrows: [{ from: 'b4', to: 'b5', brush: 'green' }],
                    highlightSquares: [
                      { square: 'b4', brush: 'green' },
                      { square: 'c6', brush: 'red' },
                    ],
                  },
                  {
                    uci: 'a7a6',
                    caption:
                      'Las negras frenan un poco con a6, intentando evitar que el peón b blanco llegue cómodamente a b5.',
                    arrows: [{ from: 'a2', to: 'a4', brush: 'blue' }],
                    highlightSquares: [
                      { square: 'a6', brush: 'yellow' },
                      { square: 'b5', brush: 'blue' },
                    ],
                  },
                ],
              },
              {
                fen: 'r2qr1k1/pp1nbppp/2p2n2/3p4/PP1P4/2NBPN2/2Q2PPP/1RR3K1 w - - 0 1',
                orientation: 'w',
                headline: 'El ataque de minorías: 2 peones contra 3 para crear una diana',
                explanation:
                  '¿Por qué atacar con solo 2 peones (a4 y b4) contra 3 rivales (a7, b7 y c6)? Porque el objetivo NO es coronar un peón, sino provocar un choque en c6. Si el negro no cambia, tú cambias bxc6 y le dejas un peón «retrasado» (atrasado y sin peones vecinos que lo protejan) en c6, justo delante de tus torres en la columna c.',
                tip: 'Un ataque de minorías no busca ganar material al instante: busca dejar al rival con un peón débil en c6 o d5 que tendrás que atacar durante toda la partida.',
                arrows: [
                  { from: 'b4', to: 'b5', brush: 'green' },
                  { from: 'c1', to: 'c6', brush: 'blue' },
                ],
                highlightSquares: [
                  { square: 'b4', brush: 'green' },
                  { square: 'a4', brush: 'green' },
                  { square: 'c6', brush: 'red' },
                ],
                demoMoves: [
                  {
                    uci: 'b4b5',
                    caption:
                      '¡Golpe en b5! Las blancas amenazan cambiar en c6 y destrozar la pared de peones negra del flanco de dama.',
                    arrows: [{ from: 'b5', to: 'c6', brush: 'green' }],
                    highlightSquares: [
                      { square: 'b5', brush: 'green' },
                      { square: 'c6', brush: 'red' },
                    ],
                  },
                  {
                    uci: 'd7f8',
                    caption:
                      'Las negras prefieren no abrir el centro con ...cxb5 y llevan el caballo a defender el flanco de rey.',
                    arrows: [{ from: 'f8', to: 'g6', brush: 'yellow' }],
                    highlightSquares: [{ square: 'f8', brush: 'yellow' }],
                  },
                  {
                    uci: 'b5c6',
                    caption:
                      'Las blancas ejecutan el cambio en el momento perfecto: ahora el negro queda obligado a recapturar de peón b.',
                    arrows: [{ from: 'b7', to: 'c6', brush: 'red' }],
                    highlightSquares: [{ square: 'c6', brush: 'green' }],
                  },
                  {
                    uci: 'b7c6',
                    caption:
                      '¡Objetivo cumplido! El peón negro de c6 ha quedado solo, retrasado y en la columna abierta c, y el peón de a7 también quedó aislado.',
                    arrows: [{ from: 'c1', to: 'c6', brush: 'blue' }],
                    highlightSquares: [
                      { square: 'c6', brush: 'red' },
                      { square: 'a7', brush: 'red' },
                      { square: 'c5', brush: 'green' },
                    ],
                  },
                ],
              },
              {
                fen: 'r3rbk1/p2n1ppp/2pq1n2/3p4/N2P4/3BPN2/PQ3PPP/1RR3K1 w - - 0 1',
                orientation: 'w',
                headline: 'La casilla c5: aparcar tus piezas delante del peón débil',
                explanation:
                  'Cuando el peón enemigo queda retrasado en c6, la casilla justo delante de él (c5) se convierte en un tesoro. Ningún peón negro puede ya expulsar una pieza blanca de c5. Si instalas allí un caballo o una torre, paralizas al peón de c6 para siempre y multiplicas el ataque por la columna c.',
                tip: 'Regla práctica: delante de un peón enemigo retrasado siempre nace una casilla fuerte eterna para tus piezas. ¡Ocúpala!',
                arrows: [
                  { from: 'a4', to: 'c5', brush: 'green' },
                  { from: 'c1', to: 'c6', brush: 'blue' },
                ],
                highlightSquares: [
                  { square: 'c5', brush: 'green' },
                  { square: 'c6', brush: 'red' },
                ],
                demoMoves: [
                  {
                    uci: 'a4c5',
                    caption:
                      'Cc5 ocupa la casilla eterna delante del peón débil c6. Ningún peón negro puede echarlo jamás.',
                    arrows: [{ from: 'c5', to: 'd7', brush: 'blue' }],
                    highlightSquares: [
                      { square: 'c5', brush: 'green' },
                      { square: 'c6', brush: 'red' },
                    ],
                  },
                  {
                    uci: 'd7c5',
                    caption:
                      'Las negras intentan quitarse de encima ese caballo tan molesto cambiándolo de inmediato.',
                    arrows: [{ from: 'c1', to: 'c5', brush: 'green' }],
                    highlightSquares: [{ square: 'c5', brush: 'yellow' }],
                  },
                  {
                    uci: 'c1c5',
                    caption:
                      '¡Recapturamos con torre, NO con peón! Así mantenemos la columna c totalmente abierta para machacar el peón de c6 (y el peón de d4 protege nuestra torre).',
                    arrows: [{ from: 'c5', to: 'c6', brush: 'green' }],
                    highlightSquares: [
                      { square: 'c5', brush: 'green' },
                      { square: 'c6', brush: 'red' },
                    ],
                  },
                  {
                    uci: 'a8c8',
                    caption:
                      'Las negras se ven atadas a defender pasivamente c6 mientras las blancas disfrutan de ventaja cómoda y sin riesgo.',
                    arrows: [{ from: 'b1', to: 'c1', brush: 'blue' }],
                    highlightSquares: [
                      { square: 'c8', brush: 'yellow' },
                      { square: 'c6', brush: 'red' },
                    ],
                  },
                ],
              },
            ],
          },
          {
            id: 'pawn-4-7-practice',
            sectionId: 'pawn-sec-7-carlsbad',
            kind: 'practice',
            title: 'Práctica 1: Lanza el ataque de minorías b4-b5',
            subtitle: 'Prepara el empuje con apoyo, rompe en c6 y domina la casilla c5',
            exercises: [
              {
                id: 'pawn-4-7-p1',
                fen: 'r2qr1k1/pp1n1ppp/2pb1n2/3p2B1/3P4/2NBPN2/PPQ2PPP/1R3RK1 w - - 0 1',
                orientation: 'w',
                prompt:
                  'Tu torre ya está colocada en b1 lista para empujar. Inicia el ataque de minorías en el flanco de dama y, cuando el rival juegue a6, apoya el avance correctamente.',
                steps: [
                  {
                    acceptedUcis: ['b2b4'],
                    opponentReplyUci: 'a7a6',
                    praise:
                      '¡Exacto! b4 pone en marcha el ataque de minorías apoyado por la torre de b1.',
                    commonMistakes: {
                      d3h7: '¡Cuidado! Axh7+ pierde el alfil limpiamente tras Cxh7, porque el caballo de f6 defiende h7.',
                      a2a4: 'Mover primero a4 es más impreciso porque el peón b aún está en b2; primero avanza b4 apoyado por la torre.',
                    },
                    whyNotHint:
                      'Aprovecha que tu torre ya está en b1 para lanzar directamente el peón b dos casillas.',
                    hintArrow: { from: 'b2', to: 'b4', brush: 'green' },
                    highlightSquares: [
                      { square: 'b4', brush: 'green' },
                      { square: 'b1', brush: 'blue' },
                    ],
                  },
                  {
                    acceptedUcis: ['a2a4'],
                    praise:
                      '¡Muy bien! Con a4 refuerzas la casilla b5: ahora si avanzas b5 y el negro come axb5, podrás recapturar axb5 manteniendo todo el ataque vivo.',
                    commonMistakes: {
                      b4b5: '¡Demasiado pronto! Si juegas b5 ahora, las negras comen axb5 y si recapturas con caballo, pierdes una pieza tras cxb5.',
                      g5f6: 'Cambiar el alfil por el caballo ahora solo ayuda a que la dama o el caballo negro se activen sin necesidad.',
                    },
                    whyNotHint:
                      'Antes de empujar b5 contra a6, necesitas traer a tu compañero de la columna a para respaldar el choque.',
                    hintArrow: { from: 'a2', to: 'a4', brush: 'green' },
                    highlightSquares: [
                      { square: 'a4', brush: 'green' },
                      { square: 'b5', brush: 'blue' },
                    ],
                  },
                ],
              },
              {
                id: 'pawn-4-7-p2',
                fen: 'r2q1rk1/pp1nbppp/2p2n2/3p4/PP1P4/2NBPN2/3Q1PPP/1RR3K1 w - - 0 1',
                orientation: 'w',
                prompt:
                  'Tus peones a4 y b4 están listos para el impacto. Ejecuta la ruptura del ataque de minorías y crea un peón retrasado permanente en c6.',
                steps: [
                  {
                    acceptedUcis: ['b4b5'],
                    opponentReplyUci: 'f8e8',
                    praise:
                      '¡Golpe certero! b5 choca directamente contra c6 y amenaza destrozar la estructura negra.',
                    commonMistakes: {
                      a4a5: 'a5 cierra el flanco de dama sin romper nada y regala tranquilidad a las negras.',
                      b1b2: 'Subir la torre en b2 es pasivo cuando ya tienes todo preparado para romper con b5.',
                    },
                    whyNotHint:
                      'Tus dos peones del flanco de dama ya están listos: avanza el peón b para atacar c6.',
                    hintArrow: { from: 'b4', to: 'b5', brush: 'green' },
                    highlightSquares: [
                      { square: 'b5', brush: 'green' },
                      { square: 'c6', brush: 'red' },
                    ],
                  },
                  {
                    acceptedUcis: ['b5c6'],
                    praise:
                      '¡Perfecto! Tras bxc6, el negro se queda con un peón débil y retrasado en c6 justo en la mira de tu torre de c1.',
                    commonMistakes: {
                      a4a5: 'Si no cambias en c6 ahora, las negras podrían incluso liberar su posición jugando ...c5.',
                      c3e2: 'Retirar el caballo deja escapar la ocasión de fijar la debilidad en c6.',
                    },
                    whyNotHint:
                      'El rival no cambió en b5: captura tú en c6 para obligarle a dejar un peón retrasado en tu columna c.',
                    hintArrow: { from: 'b5', to: 'c6', brush: 'green' },
                    highlightSquares: [
                      { square: 'c6', brush: 'red' },
                      { square: 'c1', brush: 'blue' },
                    ],
                  },
                ],
              },
              {
                id: 'pawn-4-7-p3',
                fen: 'r3rbk1/p2nqppp/2p2n2/3p4/N2P4/3BPN2/P2Q1PPP/2R2RK1 w - - 0 1',
                orientation: 'w',
                prompt:
                  'El peón negro de c6 ya está retrasado. Instala tu caballo en la casilla fuerte delante de él y, si te lo cambian, mantén abierta la columna c.',
                steps: [
                  {
                    acceptedUcis: ['a4c5'],
                    opponentReplyUci: 'd7c5',
                    praise:
                      '¡Gran salto! Cc5 bloquea el peón retrasado c6 y obliga al negro a sufrir o a ceder la casilla.',
                    commonMistakes: {
                      c1c6: '¡Cuidado! Txc6 deja la torre colgada o sin apoyo suficiente? No, incluso peor: el caballo de a4 quedaba fuera de juego y el negro tenía ...Ce4 o ...Tac8.',
                      d2c2: 'Mover la dama antes permite al negro jugar ...Cb6 o ...Ce4 y pelear por la casilla c5.',
                    },
                    whyNotHint:
                      'Coloca tu caballo en la casilla c5, justo delante del peón atrasado c6.',
                    hintArrow: { from: 'a4', to: 'c5', brush: 'green' },
                    highlightSquares: [
                      { square: 'c5', brush: 'green' },
                      { square: 'c6', brush: 'red' },
                    ],
                  },
                  {
                    acceptedUcis: ['c1c5'],
                    praise:
                      '¡Técnica de maestro! Recapturar con torre mantiene la columna c abierta sobre c6 y deja a tu torre bien defendida por el peón de d4.',
                    commonMistakes: {
                      d4c5: '¡Error estratégico típico! Si comes de peón (dxc5), cierras tu propia columna c y el peón negro de c6 deja de ser atacable.',
                    },
                    whyNotHint:
                      'No cierres la columna c con tu peón d: recaptura con la pieza pesada que mantiene la presión sobre c6.',
                    hintArrow: { from: 'c1', to: 'c5', brush: 'green' },
                    highlightSquares: [
                      { square: 'c5', brush: 'green' },
                      { square: 'c6', brush: 'red' },
                      { square: 'd4', brush: 'blue' },
                    ],
                  },
                ],
              },
            ],
          },
          {
            id: 'pawn-4-7-theory-2',
            sectionId: 'pawn-sec-7-carlsbad',
            kind: 'theory',
            title: 'Teoría 2: Contrajuego negro en el flanco de rey',
            subtitle: 'Puesto avanzado en e4, bloqueo con ...b5 y avalancha ...f5-f4',
            theorySteps: [
              {
                fen: 'r2qr1k1/pp1nbppp/2p2n2/3p4/1P1P4/2NBPN2/P1Q2PPP/R4RK1 b - - 0 1',
                orientation: 'b',
                headline: 'El puesto avanzado en e4: el corazón del plan negro',
                explanation:
                  'En la Carlsbad, las negras NO deben quedarse esperando pasivamente a que les destruyan el flanco de dama. Su gran arma está en el otro lado: la casilla e4. Como el peón blanco está en e3 (no en e4), el peón negro de d5 y la torre de e8 convierten e4 en una base excelente para el caballo negro.',
                tip: 'Cuando juegues con negras en la Carlsbad, recuerda la regla: si las blancas empujan b4, tú miras inmediatamente hacia e4.',
                arrows: [
                  { from: 'f6', to: 'e4', brush: 'green' },
                  { from: 'e8', to: 'e4', brush: 'blue' },
                ],
                highlightSquares: [
                  { square: 'e4', brush: 'green' },
                  { square: 'd5', brush: 'blue' },
                ],
                demoMoves: [
                  {
                    uci: 'f6e4',
                    caption:
                      '¡Ce4! El caballo ocupa el puesto avanzado central, apoyado por el peón d5 y la torre de e8.',
                    arrows: [{ from: 'e4', to: 'c3', brush: 'blue' }],
                    highlightSquares: [
                      { square: 'e4', brush: 'green' },
                      { square: 'e8', brush: 'blue' },
                    ],
                  },
                  {
                    uci: 'd3e4',
                    caption:
                      'Si las blancas deciden cambiar el caballo, las negras consiguen exactamente lo que buscaban.',
                    arrows: [{ from: 'd5', to: 'e4', brush: 'green' }],
                    highlightSquares: [{ square: 'e4', brush: 'yellow' }],
                  },
                  {
                    uci: 'd5e4',
                    caption:
                      '¡dxe4! La dama blanca no puede comer en e4 por la torre de e8, y ahora el caballo blanco de f3 tiene que huir.',
                    arrows: [{ from: 'e4', to: 'f3', brush: 'green' }],
                    highlightSquares: [
                      { square: 'e4', brush: 'green' },
                      { square: 'f3', brush: 'red' },
                    ],
                  },
                  {
                    uci: 'f3d2',
                    caption:
                      'El caballo blanco se retira y las negras ganan espacio vital en el centro y el flanco de rey (listas para ...f5).',
                    arrows: [{ from: 'f7', to: 'f5', brush: 'blue' }],
                    highlightSquares: [
                      { square: 'e4', brush: 'green' },
                      { square: 'f5', brush: 'blue' },
                    ],
                  },
                ],
              },
              {
                fen: 'r2q1rk1/pp1nbppp/2p2n2/3p4/1P1P4/2NBPN2/P1Q2PPP/1R3RK1 b - - 0 1',
                orientation: 'b',
                headline: 'Frenar el ataque de minorías: ...b5 y salto a c4',
                explanation:
                  'Además de atacar en el flanco de rey, las negras tienen un recurso defensivo muy ingenioso en el flanco de dama: jugar ...b5 antes de que las blancas avancen b5. ¿No deja débil el peón de c6? Sí, PERO a cambio las negras conquistan la casilla c4 y plantan allí un caballo que tapona la columna c como un corcho.',
                tip: 'Jugar ...b5 en la Carlsbad es excelente siempre que puedas llevar rápido tu caballo a la casilla de bloqueo c4.',
                arrows: [
                  { from: 'b7', to: 'b5', brush: 'green' },
                  { from: 'd7', to: 'b6', brush: 'blue' },
                  { from: 'b6', to: 'c4', brush: 'blue' },
                ],
                highlightSquares: [
                  { square: 'b5', brush: 'green' },
                  { square: 'c4', brush: 'blue' },
                ],
                demoMoves: [
                  {
                    uci: 'b7b5',
                    caption:
                      '¡...b5 frena el ataque de minorías en seco! Las blancas ya no pueden chocar con b4-b5 contra c6.',
                    arrows: [{ from: 'b5', to: 'c4', brush: 'blue' }],
                    highlightSquares: [
                      { square: 'b5', brush: 'green' },
                      { square: 'c4', brush: 'blue' },
                    ],
                  },
                  {
                    uci: 'f1c1',
                    caption:
                      'Las blancas llevan una torre a la columna c esperando presionar el peón de c6.',
                    arrows: [{ from: 'c1', to: 'c6', brush: 'red' }],
                    highlightSquares: [{ square: 'c1', brush: 'yellow' }],
                  },
                  {
                    uci: 'd7b6',
                    caption:
                      'El caballo emprende el viaje rumbo a la casilla c4 para cerrar la columna.',
                    arrows: [{ from: 'b6', to: 'c4', brush: 'green' }],
                    highlightSquares: [
                      { square: 'b6', brush: 'green' },
                      { square: 'c4', brush: 'blue' },
                    ],
                  },
                  {
                    uci: 'a2a3',
                    caption:
                      'Las blancas consolidan b4, pero ya no pueden impedir la entrada del caballo negro.',
                    arrows: [{ from: 'b6', to: 'c4', brush: 'green' }],
                    highlightSquares: [{ square: 'a3', brush: 'yellow' }],
                  },
                  {
                    uci: 'b6c4',
                    caption:
                      '¡Cc4! El caballo actúa como un tapón perfecto en la columna c: protege c6 desde delante y molesta al alfil y al peón a3.',
                    arrows: [
                      { from: 'c4', to: 'a3', brush: 'green' },
                      { from: 'c4', to: 'd3', brush: 'blue' },
                    ],
                    highlightSquares: [
                      { square: 'c4', brush: 'green' },
                      { square: 'c6', brush: 'blue' },
                    ],
                  },
                ],
              },
              {
                fen: 'r4rk1/pp4pp/2pb1q2/3p1p2/1P1Pn3/2N1PN2/PBQ2PPP/1R3RK1 b - - 0 1',
                orientation: 'b',
                headline: 'Avalancha contra el rey blanco: la ruptura ...f5-f4',
                explanation:
                  'Cuando las negras ya tienen un caballo fuerte en e4 y el peón en f5, el ataque contra el enroque blanco se dispara con la ruptura ...f5-f4. Al chocar contra e3, las negras abren la columna «f» para su torre y su dama y despiertan la diagonal del alfil de d6 rumbo a h2.',
                tip: 'Si tu rival está ocupado en el flanco de dama y tú tienes el caballo en e4 + peón en f5, busca abrir la columna f con ...f4.',
                arrows: [
                  { from: 'f5', to: 'f4', brush: 'green' },
                  { from: 'f8', to: 'f2', brush: 'red' },
                ],
                highlightSquares: [
                  { square: 'f4', brush: 'green' },
                  { square: 'e3', brush: 'red' },
                  { square: 'h2', brush: 'red' },
                ],
                demoMoves: [
                  {
                    uci: 'f5f4',
                    caption:
                      '¡...f4 golpea la base e3! Las negras amenazan abrir la columna f directamente contra el enroque blanco.',
                    arrows: [{ from: 'f4', to: 'e3', brush: 'green' }],
                    highlightSquares: [
                      { square: 'f4', brush: 'green' },
                      { square: 'e3', brush: 'red' },
                    ],
                  },
                  {
                    uci: 'e3f4',
                    caption:
                      'Las blancas capturan para evitar que el peón siga avanzando, pero eso abre la autopista negra.',
                    arrows: [{ from: 'f6', to: 'f4', brush: 'green' }],
                    highlightSquares: [{ square: 'f4', brush: 'yellow' }],
                  },
                  {
                    uci: 'f6f4',
                    caption:
                      '¡Dxf4! La dama y la torre de f8 apuntan en fila hacia f3 y h2; el ataque negro es ya muy peligroso.',
                    arrows: [
                      { from: 'f4', to: 'f3', brush: 'green' },
                      { from: 'f4', to: 'h2', brush: 'red' },
                    ],
                    highlightSquares: [
                      { square: 'f4', brush: 'green' },
                      { square: 'f3', brush: 'red' },
                    ],
                  },
                  {
                    uci: 'b2c1',
                    caption:
                      'Las blancas se ven forzadas a retroceder sus piezas para defender el rey mientras las negras llevan la iniciativa.',
                    arrows: [{ from: 'f4', to: 'g4', brush: 'blue' }],
                    highlightSquares: [
                      { square: 'c1', brush: 'yellow' },
                      { square: 'g1', brush: 'red' },
                    ],
                  },
                ],
              },
            ],
          },
          {
            id: 'pawn-4-7-challenge',
            sectionId: 'pawn-sec-7-carlsbad',
            kind: 'challenge',
            title: 'Desafío: Planes enfrentados en la Carlsbad',
            subtitle: 'Aplica ambos bandos en posiciones reales: puesto en e4, bloqueo ...b5 y ruta Cc3-a4-c5',
            exercises: [
              {
                id: 'pawn-4-7-c1',
                fen: 'r2qr1k1/pp1nbppp/2p2n2/3p4/PP1P4/2NBPN2/2Q2PPP/1R3RK1 b - - 0 1',
                orientation: 'b',
                prompt:
                  'Las blancas amenazan b4-b5 en el flanco de dama. Inicia el contrajuego clásico negro ocupando el puesto avanzado central y consolida el espacio si te cambian.',
                steps: [
                  {
                    acceptedUcis: ['f6e4'],
                    opponentReplyUci: 'd3e4',
                    praise:
                      '¡Excelente! Ce4 ocupa la casilla estrella del negro en la Carlsbad, respaldado por d5 y la torre de e8.',
                    commonMistakes: {
                      a7a6: 'a6 solo retrasa un poco el ataque blanco, pero no crea ningún contrajuego activo en el centro.',
                      d7b6: 'Sin haber jugado ...b5, el caballo en b6 no tiene apoyo y las blancas siguen empujando b5 con fuerza.',
                    },
                    whyNotHint:
                      'Salta con el caballo a la casilla central fuerte controlada por tu peón d5 y tu torre de e8.',
                    hintArrow: { from: 'f6', to: 'e4', brush: 'green' },
                    highlightSquares: [
                      { square: 'e4', brush: 'green' },
                      { square: 'e8', brush: 'blue' },
                    ],
                  },
                  {
                    acceptedUcis: ['d5e4'],
                    praise:
                      '¡Perfecto! dxe4 expulsa al caballo blanco de f3 y te regala una cuña central muy fuerte (Dxe4 perdería la dama ante Txe4).',
                    commonMistakes: {
                      e7d6: '¡No regales una pieza entera! Debes recapturar el alfil blanco en e4 con tu peón d5.',
                      d7f6: 'Retirar o reagrupar sin recapturar en e4 te deja con una pieza menos.',
                    },
                    whyNotHint:
                      'Recaptura con el peón para expulsar al caballo de f3 y mantener la torre protegiendo e4 desde atrás.',
                    hintArrow: { from: 'd5', to: 'e4', brush: 'green' },
                    highlightSquares: [
                      { square: 'e4', brush: 'green' },
                      { square: 'f3', brush: 'red' },
                    ],
                  },
                ],
              },
              {
                id: 'pawn-4-7-c2',
                fen: 'r1q2rk1/pp1nbppp/2p2n2/3p4/1P1P4/2NBPN2/P4PPP/1RQ2RK1 b - - 0 1',
                orientation: 'b',
                prompt:
                  'Frena el ataque de minorías blanco bloqueando el flanco de dama y empieza la maniobra de caballo hacia la casilla de tapón c4.',
                steps: [
                  {
                    acceptedUcis: ['b7b5'],
                    opponentReplyUci: 'a2a3',
                    praise:
                      '¡Bien visto! ...b5 frena el avance b4-b5 y despeja la casilla c4 para tu caballo.',
                    commonMistakes: {
                      a7a5: 'a5 debilita el flanco de dama y permite b5 abriendo líneas a favor de las torres blancas.',
                      c6c5: '¡Cuidado! ...c5 entrega el peón tras bxc5 porque c5 no está suficientemente apoyado.',
                    },
                    whyNotHint:
                      'Empuja tu peón b para detener el peón b4 rival y preparar la casilla c4.',
                    hintArrow: { from: 'b7', to: 'b5', brush: 'green' },
                    highlightSquares: [
                      { square: 'b5', brush: 'green' },
                      { square: 'c4', brush: 'blue' },
                    ],
                  },
                  {
                    acceptedUcis: ['d7b6'],
                    praise:
                      '¡Exacto! Cb6 dirige tu caballo directamente a c4, donde taponará la columna c y protegerá c6.',
                    commonMistakes: {
                      a7a6: 'a6 es pasiva; necesitas llevar enseguida el caballo hacia c4 antes de que las blancas se reorganicen.',
                      d7b8: 'Retirar el caballo a b8 es demasiado pasivo y cede el control de la casilla c4 y la columna c al blanco.',
                    },
                    whyNotHint:
                      'Trae el caballo de d7 hacia el flanco de dama para saltar a c4 en la siguiente jugada.',
                    hintArrow: { from: 'd7', to: 'b6', brush: 'green' },
                    highlightSquares: [
                      { square: 'b6', brush: 'green' },
                      { square: 'c4', brush: 'blue' },
                    ],
                  },
                ],
              },
              {
                id: 'pawn-4-7-c3',
                fen: 'r4rk1/p2nbppp/2pq1n2/3p4/3P4/2NBPN2/P1Q2PPP/1RR3K1 w - - 0 1',
                orientation: 'w',
                prompt:
                  'Tu ataque de minorías ya dejó al negro con el peón retrasado c6. Reubica tu caballo de c3 en dos saltos hasta la casilla fuerte c5.',
                steps: [
                  {
                    acceptedUcis: ['c3a4'],
                    opponentReplyUci: 'f8e8',
                    praise:
                      '¡Maniobra clásica! Ca4 despeja la columna c para tus piezas pesadas y apunta a la casilla eterna c5.',
                    commonMistakes: {
                      c3b5: '¡Cuidado! Cb5 regala el caballo al peón de c6 (cxb5).',
                      c3e2: 'Ce2 aleja el caballo del flanco de dama, donde está la debilidad c6.',
                    },
                    whyNotHint:
                      'Tu caballo de c3 estorba a tu propia columna c: llévalo al borde para saltar luego a c5.',
                    hintArrow: { from: 'c3', to: 'a4', brush: 'green' },
                    highlightSquares: [
                      { square: 'a4', brush: 'green' },
                      { square: 'c5', brush: 'blue' },
                    ],
                  },
                  {
                    acceptedUcis: ['a4c5'],
                    praise:
                      '¡Dominio total! El caballo en c5 inmoviliza el peón retrasado c6 y controla casillas clave en campo negro.',
                    commonMistakes: {
                      c2c6: 'Dxc6 permite al negro cambiar damas en c6 y aliviar mucha presión, mientras que Cc5 mantiene el bloqueo y el ataque.',
                      a4b6: '¡Cuidado! Cb6 entrega el caballo al peón de a7 o al caballo de d7.',
                    },
                    whyNotHint:
                      'Completa la maniobra aterrizando el caballo delante del peón débil c6.',
                    hintArrow: { from: 'a4', to: 'c5', brush: 'green' },
                    highlightSquares: [
                      { square: 'c5', brush: 'green' },
                      { square: 'c6', brush: 'red' },
                    ],
                  },
                ],
              },
            ],
          },
        ],
      },

      // ---------------------------------------------------------------------
      // SECCIÓN 8 — Estructuras Eslava, Benoni e India de Rey
      // ---------------------------------------------------------------------
      {
        id: 'pawn-sec-8-slav-benoni',
        number: 8,
        chapterNumber: 4,
        title: 'Estructuras Eslava, Benoni e India de Rey',
        summary:
          'Distingue las tres grandes estructuras de peón de dama: la pared sólida Eslava, el duelo de mayorías de la Benoni y las carreras en flancos opuestos de la India de Rey.',
        lessons: [
          {
            id: 'pawn-4-8-theory',
            sectionId: 'pawn-sec-8-slav-benoni',
            kind: 'theory',
            title: 'Teoría 1: La estructura Eslava y la Benoni',
            subtitle: 'Alfil libre en la Eslava y lucha asimétrica de mayorías en la Benoni',
            theorySteps: [
              {
                fen: 'rnbqkb1r/pp2pppp/2p2n2/8/P1pP4/2N2N2/1P2PPPP/R1BQKB1R b KQkq - 0 5',
                orientation: 'b',
                headline: 'La estructura Eslava: solidez sin encerrar tu alfil',
                explanation:
                  'En el Gambito de Dama tradicional, jugar pronto ...e6 encierra al alfil negro de c8 detrás de sus propios peones. La gran idea de la estructura Eslava (c6 + d5) es resolver ese problema: primero sacas el alfil de casillas claras fuera de la cadena (a f5) y SOLO DESPUÉS juegas ...e6. Así consigues una fortaleza sin piezas encerradas.',
                tip: 'Regla de oro de la Eslava: primero ...Af5 (sacar el alfil), luego ...e6 (cerrar la puerta). ¡Nunca al revés!',
                arrows: [
                  { from: 'c8', to: 'f5', brush: 'green' },
                  { from: 'e7', to: 'e6', brush: 'blue' },
                ],
                highlightSquares: [
                  { square: 'c8', brush: 'yellow' },
                  { square: 'f5', brush: 'green' },
                  { square: 'c6', brush: 'blue' },
                ],
                demoMoves: [
                  {
                    uci: 'c8f5',
                    caption:
                      '¡...Af5 sale fuera de la cadena de peones antes de jugar ...e6! El alfil controla e4 y se mantiene activo toda la partida.',
                    arrows: [{ from: 'f5', to: 'b1', brush: 'green' }],
                    highlightSquares: [
                      { square: 'f5', brush: 'green' },
                      { square: 'e4', brush: 'blue' },
                    ],
                  },
                  {
                    uci: 'e2e3',
                    caption:
                      'Las blancas abren paso a su alfil de f1 para recuperar el peón de c4.',
                    arrows: [{ from: 'f1', to: 'c4', brush: 'yellow' }],
                    highlightSquares: [{ square: 'e3', brush: 'yellow' }],
                  },
                  {
                    uci: 'e7e6',
                    caption:
                      'Ahora sí: ...e6 construye una estructura sólidamente defendida y abre camino al alfil de f8.',
                    arrows: [{ from: 'f8', to: 'b4', brush: 'blue' }],
                    highlightSquares: [
                      { square: 'e6', brush: 'green' },
                      { square: 'c6', brush: 'blue' },
                    ],
                  },
                  {
                    uci: 'f1c4',
                    caption:
                      'Las blancas recuperan el peón, pero las negras tienen una estructura sanísima y todas sus piezas ligeras con aire.',
                    arrows: [{ from: 'f8', to: 'b4', brush: 'green' }],
                    highlightSquares: [
                      { square: 'c4', brush: 'yellow' },
                      { square: 'f5', brush: 'green' },
                    ],
                  },
                ],
              },
              {
                fen: '1r2r1k1/1p1n1pbp/p2p1np1/q2P4/2P1P3/2N1BNP1/PP3PBP/R2QR1K1 b - - 0 1',
                orientation: 'b',
                headline: 'La Benoni: mayoría negra en el flanco de dama (...b5)',
                explanation:
                  'En la estructura Benoni las negras cambian su peón c5 por d4 y aceptan un peón retrasado en d6. ¿Qué ganan a cambio? Dos cosas enormes: una mayoría de peones en el flanco de dama (donde quieren empujar ...b7-b5) y una diagonal abierta espectacular para su alfil fianchetado de g7.',
                tip: 'En la Benoni, tu brújula con negras es siempre preparar y lanzar la ruptura ...b7-b5 para activar tus torres y tu alfil de g7.',
                arrows: [
                  { from: 'b7', to: 'b5', brush: 'green' },
                  { from: 'g7', to: 'b2', brush: 'blue' },
                ],
                highlightSquares: [
                  { square: 'b5', brush: 'green' },
                  { square: 'g7', brush: 'blue' },
                  { square: 'c4', brush: 'red' },
                ],
                demoMoves: [
                  {
                    uci: 'b7b5',
                    caption:
                      '¡...b5! Con el apoyo de a6, la dama en a5 y la torre de b8, las negras golpean el flanco de dama blanco.',
                    arrows: [{ from: 'b5', to: 'c4', brush: 'green' }],
                    highlightSquares: [
                      { square: 'b5', brush: 'green' },
                      { square: 'c4', brush: 'red' },
                    ],
                  },
                  {
                    uci: 'c4b5',
                    caption:
                      'Si las blancas cambian en b5, abren la columna «a» para la torre y la dama negras.',
                    arrows: [{ from: 'a6', to: 'b5', brush: 'green' }],
                    highlightSquares: [{ square: 'b5', brush: 'yellow' }],
                  },
                  {
                    uci: 'a6b5',
                    caption:
                      '¡axb5! Ahora las negras amenazan ...b4 echando al caballo de c3 y dominan las columnas abiertas del flanco de dama.',
                    arrows: [
                      { from: 'b5', to: 'b4', brush: 'green' },
                      { from: 'g7', to: 'b2', brush: 'blue' },
                    ],
                    highlightSquares: [
                      { square: 'b5', brush: 'green' },
                      { square: 'b4', brush: 'blue' },
                    ],
                  },
                  {
                    uci: 'a2a3',
                    caption:
                      'Las blancas frenan ...b4 con a3, pero el contrajuego negro por las columnas a y b ya está desatado.',
                    arrows: [{ from: 'd7', to: 'e5', brush: 'blue' }],
                    highlightSquares: [
                      { square: 'a3', brush: 'yellow' },
                      { square: 'b5', brush: 'green' },
                    ],
                  },
                ],
              },
              {
                fen: '1r2r1k1/1pq2pbp/n2p1np1/3P4/P1P1PB2/2NB1N2/1P3PPP/R2QR1K1 w - - 0 1',
                orientation: 'w',
                headline: 'El plan blanco en la Benoni: ruptura central e4-e5',
                explanation:
                  'Si el negro tiene mayoría en el flanco de dama, las blancas tienen mayoría en el centro (peones d5 y e4 frente al solitario peón retrasado negro de d6). Por eso el plan ganador del blanco en la Benoni es preparar y lanzar e4-e5: abre la columna e, despeja el camino para el peón pasado d5 y rompe la defensa negra.',
                tip: 'Con blancas contra la Benoni, vigila ...b5 con a4 y concentra tus piezas en preparar la ruptura central e4-e5.',
                arrows: [
                  { from: 'e4', to: 'e5', brush: 'green' },
                  { from: 'e1', to: 'e5', brush: 'blue' },
                ],
                highlightSquares: [
                  { square: 'e5', brush: 'green' },
                  { square: 'd6', brush: 'red' },
                  { square: 'd5', brush: 'blue' },
                ],
                demoMoves: [
                  {
                    uci: 'e4e5',
                    caption:
                      '¡e5! Las blancas aprovechan su mayoría central para golpear directamente el peón retrasado de d6.',
                    arrows: [{ from: 'e5', to: 'd6', brush: 'green' }],
                    highlightSquares: [
                      { square: 'e5', brush: 'green' },
                      { square: 'd6', brush: 'red' },
                    ],
                  },
                  {
                    uci: 'd6e5',
                    caption:
                      'Las negras capturan para no quedar aplastadas en d6, pero abren todo el centro a favor del blanco.',
                    arrows: [{ from: 'f3', to: 'e5', brush: 'green' }],
                    highlightSquares: [{ square: 'e5', brush: 'yellow' }],
                  },
                  {
                    uci: 'f3e5',
                    caption:
                      '¡Cxe5! Ahora el peón blanco de d5 es un peón pasado peligroso y todas las piezas blancas apuntan al rey negro.',
                    arrows: [
                      { from: 'd5', to: 'd6', brush: 'green' },
                      { from: 'e5', to: 'f7', brush: 'red' },
                    ],
                    highlightSquares: [
                      { square: 'e5', brush: 'green' },
                      { square: 'd5', brush: 'blue' },
                    ],
                  },
                  {
                    uci: 'b8d8',
                    caption:
                      'Las negras tienen que traer la torre a frenar el peón d5 mientras las blancas dominan por completo el tablero.',
                    arrows: [{ from: 'd5', to: 'd6', brush: 'blue' }],
                    highlightSquares: [
                      { square: 'd8', brush: 'yellow' },
                      { square: 'd5', brush: 'green' },
                    ],
                  },
                ],
              },
            ],
          },
          {
            id: 'pawn-4-8-practice',
            sectionId: 'pawn-sec-8-slav-benoni',
            kind: 'practice',
            title: 'Práctica 1: Planes en la Eslava y la Benoni',
            subtitle: 'Saca el alfil Eslavo a tiempo, empuja ...b5 en la Benoni y rompe con e4-e5',
            exercises: [
              {
                id: 'pawn-4-8-p1',
                fen: 'rnbqkb1r/pp2pppp/2p2n2/3p4/2PP4/4PN2/PP3PPP/RNBQKB1R b KQkq - 0 4',
                orientation: 'b',
                prompt:
                  'Estás jugando la Defensa Eslava y quieres consolidar tu estructura con ...e6. ¡Pero primero no cometas el error típico de encerrar tu alfil de casillas claras!',
                steps: [
                  {
                    acceptedUcis: ['c8f5'],
                    opponentReplyUci: 'b1c3',
                    praise:
                      '¡Brillante! Sacas el alfil a f5 ANTES de jugar ...e6: así nunca tendrás un alfil malo atrapado detrás de tus peones.',
                    commonMistakes: {
                      e7e6: '¡Trampa clásica! Si juegas ...e6 primero, dejas encerrado tu propio alfil de c8 detrás de los peones d5 y e6.',
                      c8g4: 'Ag4 también saca el alfil, pero en la Eslava Af5 controla mejor la importante casilla central e4.',
                    },
                    whyNotHint:
                      'Desarrolla primero tu alfil de casillas claras fuera de la cadena de peones (a f5).',
                    hintArrow: { from: 'c8', to: 'f5', brush: 'green' },
                    highlightSquares: [
                      { square: 'f5', brush: 'green' },
                      { square: 'c8', brush: 'yellow' },
                    ],
                  },
                  {
                    acceptedUcis: ['e7e6'],
                    praise:
                      '¡Estructura perfecta! Ahora tu muro c6-d5-e6 es una roca y tu alfil de f5 respira con total libertad.',
                    commonMistakes: {
                      d5c4: 'Comer en c4 ahora regala el centro y desarrolla gratis al alfil blanco de f1.',
                      f5g4: 'Mover dos veces el mismo alfil pierde un tiempo valioso en la apertura.',
                    },
                    whyNotHint:
                      'Ahora que el alfil ya salió de la jaula, cierra la cadena sólidamente apoyando d5.',
                    hintArrow: { from: 'e7', to: 'e6', brush: 'green' },
                    highlightSquares: [
                      { square: 'e6', brush: 'green' },
                      { square: 'd5', brush: 'blue' },
                    ],
                  },
                ],
              },
              {
                id: 'pawn-4-8-p2',
                fen: '1r3rk1/1p1n1pbp/p2p1np1/q2P4/2P1P3/2N1BNP1/PP1Q1PBP/2R2RK1 b - - 0 1',
                orientation: 'b',
                prompt:
                  'En esta Benoni, las blancas descuidaron el freno a4. Lanza tu mayoría del flanco de dama con la ruptura temática y abre líneas para tus piezas.',
                steps: [
                  {
                    acceptedUcis: ['b7b5'],
                    opponentReplyUci: 'c4b5',
                    praise:
                      '¡Exacto! ...b5 activa toda tu mayoría del flanco de dama aprovechando el apoyo de a6, Da5 y Tb8.',
                    commonMistakes: {
                      f6g4: 'Saltar con el caballo a g4 no crea amenazas reales y desperdicia la oportunidad de romper con ...b5 antes de que jueguen a4.',
                      b7b6: 'Avanzar solo una casilla permite a las blancas frenarte con a3 o b4 y te quedas sin ruptura.',
                    },
                    whyNotHint:
                      'Empuja tu peón b dos casillas para golpear c4 y desatar tu mayoría del flanco de dama.',
                    hintArrow: { from: 'b7', to: 'b5', brush: 'green' },
                    highlightSquares: [
                      { square: 'b5', brush: 'green' },
                      { square: 'c4', brush: 'red' },
                    ],
                  },
                  {
                    acceptedUcis: ['a6b5'],
                    praise:
                      '¡Muy bien! axb5 abre la columna «a», deja vivo el empuje ...b4 y libera la diagonal del alfil de g7.',
                    commonMistakes: {
                      b8b5: '¡Cuidado! Txb5 pierde calidad tras Cxb5 (y además quita apoyo al avance de peones).',
                    },
                    whyNotHint:
                      'Recaptura con el peón de la columna a para abrir la columna para tu dama y amenazar ...b4.',
                    hintArrow: { from: 'a6', to: 'b5', brush: 'green' },
                    highlightSquares: [
                      { square: 'b5', brush: 'green' },
                      { square: 'b4', brush: 'blue' },
                    ],
                  },
                ],
              },
              {
                id: 'pawn-4-8-p3',
                fen: '1r3rk1/1pq2pbp/n2p1np1/3P4/P1P1PB2/2NB1N2/1P1Q1PPP/R3R1K1 w - - 0 1',
                orientation: 'w',
                prompt:
                  'Tu peón de a4 ya frena ...b5 y todas tus piezas apuntan al centro. Lanza la ruptura central ganadora de la estructura Benoni.',
                steps: [
                  {
                    acceptedUcis: ['e4e5'],
                    opponentReplyUci: 'd6e5',
                    praise:
                      '¡Ruptura demoledora! e5 golpea el peón retrasado d6 y desata tu mayoría central.',
                    commonMistakes: {
                      c4c5: '¡Cuidado! c5 entrega el peón tras Cxc5 o dxc5 sin necesidad.',
                      a4a5: 'a5 no crea ninguna amenaza urgente mientras el centro espera tu ruptura e5.',
                    },
                    whyNotHint:
                      'Aprovecha que tu torre de e1, tu caballo de f3 y tu alfil de f4 apoyan la ruptura del peón e.',
                    hintArrow: { from: 'e4', to: 'e5', brush: 'green' },
                    highlightSquares: [
                      { square: 'e5', brush: 'green' },
                      { square: 'd6', brush: 'red' },
                    ],
                  },
                  {
                    acceptedUcis: ['f3e5', 'f4e5'],
                    praise:
                      '¡Excelente! Al recapturar en e5 conviertes tu peón d5 en un peón pasado peligrosísimo y dominas el centro.',
                    commonMistakes: {
                      e1e5: 'Comer con torre es más arriesgado porque el negro puede molestarla pronto con ...Cg4 o ...Ch5.',
                    },
                    whyNotHint:
                      'Recaptura en e5 con una pieza menor (caballo o alfil) para mantener la torre segura detrás en la columna e.',
                    hintArrow: { from: 'f3', to: 'e5', brush: 'green' },
                    highlightSquares: [
                      { square: 'e5', brush: 'green' },
                      { square: 'd5', brush: 'blue' },
                    ],
                  },
                ],
              },
            ],
          },
          {
            id: 'pawn-4-8-theory-2',
            sectionId: 'pawn-sec-8-slav-benoni',
            kind: 'theory',
            title: 'Teoría 2: India de Rey: carreras en flancos opuestos',
            subtitle: 'La regla de la flecha de peones: avalancha ...f5-f4-g5 vs. ruptura c4-c5',
            theorySteps: [
              {
                fen: 'r1bq1rk1/pppn1pbp/3p1np1/3Pp3/2P1P3/2N1BN2/PP2BPPP/R2Q1RK1 b - - 0 9',
                orientation: 'b',
                headline: 'Centro cerrado: ataca hacia donde apuntan tus peones',
                explanation:
                  'En la India de Rey clásica, el centro queda completamente bloqueado (d5-e4 frente a d6-e5). ¡Aprende esta regla visual facilísima! Los peones blancos (e4-d5) apuntan como una flecha hacia el flanco de dama, así que el blanco ataca allí con c4-c5. Los peones negros (d6-e5) apuntan hacia el flanco de rey, así que el negro retira su caballo de f6 para lanzar ...f7-f5 contra el rey blanco.',
                tip: 'Cuando el centro está cerrado, mira hacia dónde apunta tu cadena de peones: ese es el flanco donde debes atacar.',
                arrows: [
                  { from: 'd6', to: 'f4', brush: 'green' },
                  { from: 'e4', to: 'c6', brush: 'red' },
                ],
                highlightSquares: [
                  { square: 'e5', brush: 'green' },
                  { square: 'd6', brush: 'green' },
                  { square: 'f7', brush: 'blue' },
                  { square: 'd5', brush: 'red' },
                ],
                demoMoves: [
                  {
                    uci: 'f6e8',
                    caption:
                      '¡...Ce8! Aunque parezca un paso atrás, despeja el camino del peón f7 para poder empujar ...f5 en la siguiente jugada.',
                    arrows: [{ from: 'f7', to: 'f5', brush: 'green' }],
                    highlightSquares: [
                      { square: 'e8', brush: 'green' },
                      { square: 'f7', brush: 'blue' },
                    ],
                  },
                  {
                    uci: 'f3e1',
                    caption:
                      'Las blancas también reubican su caballo hacia d3, desde donde apoyará la ruptura c4-c5 en el flanco de dama.',
                    arrows: [{ from: 'e1', to: 'd3', brush: 'yellow' }],
                    highlightSquares: [{ square: 'e1', brush: 'yellow' }],
                  },
                  {
                    uci: 'f7f5',
                    caption:
                      '¡...f5! Arranca la tormenta negra sobre el flanco de rey, justo en la dirección en la que apuntan sus peones centrales.',
                    arrows: [{ from: 'f5', to: 'f4', brush: 'green' }],
                    highlightSquares: [
                      { square: 'f5', brush: 'green' },
                      { square: 'g1', brush: 'red' },
                    ],
                  },
                  {
                    uci: 'f2f3',
                    caption:
                      'Las blancas aseguran su peón e4 con f3 y dan refugio en f2 a su alfil: ¡comienza la carrera de velocidad en flancos opuestos!',
                    arrows: [{ from: 'c4', to: 'c5', brush: 'red' }],
                    highlightSquares: [
                      { square: 'f3', brush: 'yellow' },
                      { square: 'f2', brush: 'blue' },
                    ],
                  },
                ],
              },
              {
                fen: 'r1bq1rk1/ppp3bp/3p1np1/3Ppp2/2P1P3/2N1BP2/PP2B1PP/R2QNRK1 b - - 0 12',
                orientation: 'b',
                headline: 'La avalancha negra ...f4 y ...g5-g4 sobre el rey blanco',
                explanation:
                  'Una vez que las blancas responden con f3, el negro cierra la columna e empujando ...f5-f4 (expulsando al alfil blanco) y luego lanza ...g6-g5-g4 para abrir columnas directamente contra el rey blanco. En la India de Rey no se trata de ganar un peón: ¡se trata de dar jaque mate antes de que el blanco entre por el otro lado!',
                tip: 'Después de ...f5-f4, el siguiente paso casi siempre es empujar ...g5 y ...g4 para romper el escudo del enroque blanco.',
                arrows: [
                  { from: 'f5', to: 'f4', brush: 'green' },
                  { from: 'g6', to: 'g4', brush: 'blue' },
                ],
                highlightSquares: [
                  { square: 'f4', brush: 'green' },
                  { square: 'g5', brush: 'blue' },
                  { square: 'g1', brush: 'red' },
                ],
                demoMoves: [
                  {
                    uci: 'f5f4',
                    caption:
                      '¡...f4! Gana un tiempo atacando el alfil de e3 y fija la cadena blanca para preparar el asalto con los peones g y h.',
                    arrows: [{ from: 'f4', to: 'e3', brush: 'green' }],
                    highlightSquares: [
                      { square: 'f4', brush: 'green' },
                      { square: 'e3', brush: 'red' },
                    ],
                  },
                  {
                    uci: 'e3f2',
                    caption:
                      'El alfil blanco se retira a f2, una casilla segura desde donde también mira hacia el flanco de dama.',
                    arrows: [{ from: 'f2', to: 'a7', brush: 'yellow' }],
                    highlightSquares: [{ square: 'f2', brush: 'yellow' }],
                  },
                  {
                    uci: 'g6g5',
                    caption:
                      '¡...g5! La avalancha avanza sin freno: la próxima amenaza es ...g4 abriendo líneas contra el rey blanco.',
                    arrows: [{ from: 'g5', to: 'g4', brush: 'green' }],
                    highlightSquares: [
                      { square: 'g5', brush: 'green' },
                      { square: 'g4', brush: 'blue' },
                    ],
                  },
                  {
                    uci: 'c4c5',
                    caption:
                      'Las blancas responden corriendo en el flanco opuesto con c5: ¡cada jugada cuenta en esta carrera!',
                    arrows: [{ from: 'c5', to: 'd6', brush: 'red' }],
                    highlightSquares: [
                      { square: 'c5', brush: 'red' },
                      { square: 'd6', brush: 'yellow' },
                    ],
                  },
                ],
              },
              {
                fen: 'r1bq1rk1/ppp3bp/3p1n2/3Pp1p1/2P1Pp2/2NN1P2/PP2BBPP/2RQ1RK1 w - - 0 15',
                orientation: 'w',
                headline: 'El sprint blanco: abrir la columna c con c4-c5',
                explanation:
                  '¿Cómo deben responder las blancas a la tormenta negra? ¡Nunca quedándose quietas a defender! Su mejor defensa es correr todavía más rápido en el flanco de dama con c4-c5 y cxd6, abriendo la columna «c» para invadir c7 con torres y caballos y destruir la base de la cadena negra.',
                tip: 'En una carrera en flancos opuestos, perder dos jugadas defendiendo pasivamente suele ser fatal: abre primero tu columna con c4-c5.',
                arrows: [
                  { from: 'c4', to: 'c5', brush: 'green' },
                  { from: 'c1', to: 'c7', brush: 'blue' },
                ],
                highlightSquares: [
                  { square: 'c5', brush: 'green' },
                  { square: 'd6', brush: 'red' },
                  { square: 'c7', brush: 'red' },
                ],
                demoMoves: [
                  {
                    uci: 'c4c5',
                    caption:
                      '¡c5! Las blancas golpean la base d6 del negro apoyadas por la torre de c1 y el caballo de d3.',
                    arrows: [{ from: 'c5', to: 'd6', brush: 'green' }],
                    highlightSquares: [
                      { square: 'c5', brush: 'green' },
                      { square: 'd6', brush: 'red' },
                    ],
                  },
                  {
                    uci: 'f8f7',
                    caption:
                      'Las negras defienden la séptima fila con ...Tf7 y despejan f8 para su alfil.',
                    arrows: [{ from: 'g7', to: 'f8', brush: 'yellow' }],
                    highlightSquares: [{ square: 'f7', brush: 'yellow' }],
                  },
                  {
                    uci: 'c5d6',
                    caption:
                      '¡cxd6! Las blancas abren la columna c de par en par para sus torres y su caballo de c3.',
                    arrows: [{ from: 'c1', to: 'c7', brush: 'green' }],
                    highlightSquares: [
                      { square: 'd6', brush: 'green' },
                      { square: 'c7', brush: 'red' },
                    ],
                  },
                  {
                    uci: 'c7d6',
                    caption:
                      'Ahora la columna c pertenece al blanco: Cc3-b5 y Tc7 amenazan destrozar el flanco de dama negro antes de que llegue el mate rival.',
                    arrows: [
                      { from: 'c3', to: 'b5', brush: 'blue' },
                      { from: 'c1', to: 'c7', brush: 'green' },
                    ],
                    highlightSquares: [
                      { square: 'c7', brush: 'green' },
                      { square: 'b5', brush: 'blue' },
                    ],
                  },
                ],
              },
            ],
          },
          {
            id: 'pawn-4-8-challenge',
            sectionId: 'pawn-sec-8-slav-benoni',
            kind: 'challenge',
            title: 'Desafío: Carreras y rupturas de peón de dama',
            subtitle: 'Ejecuta a toda velocidad los planes clásicos de la India de Rey con ambos bandos',
            exercises: [
              {
                id: 'pawn-4-8-c1',
                fen: 'r1bq1rk1/pppn1pbp/3p1np1/3Pp3/2P1P3/2N2N2/PPQ1BPPP/R1B2RK1 b - - 0 9',
                orientation: 'b',
                prompt:
                  'El centro se ha cerrado en la India de Rey. Despeja el camino del peón f con la retirada temática del caballo y lanza enseguida tu ruptura de flanco de rey.',
                steps: [
                  {
                    acceptedUcis: ['f6e8'],
                    opponentReplyUci: 'c1e3',
                    praise:
                      '¡Exacto! ...Ce8 aparta el caballo para liberar al peón f7, el motor del ataque negro.',
                    commonMistakes: {
                      a7a5: 'Jugar en el flanco de dama ayuda más al blanco; tu cadena apunta al flanco de rey.',
                      c7c6: 'Abrir con ...c6 suele dejar débil tu propio peón de d6 y ayuda al blanco a entrar por el centro.',
                    },
                    whyNotHint:
                      'Tu caballo de f6 bloquea el avance ...f7-f5: retíralo a una casilla segura para despejar la columna f.',
                    hintArrow: { from: 'f6', to: 'e8', brush: 'green' },
                    highlightSquares: [
                      { square: 'e8', brush: 'green' },
                      { square: 'f7', brush: 'blue' },
                    ],
                  },
                  {
                    acceptedUcis: ['f7f5'],
                    praise:
                      '¡Brillante! ...f5 arranca el ataque negro exactamente hacia donde apunta la cadena de peones d6-e5.',
                    commonMistakes: {
                      f7f6: 'Avanzar solo una casilla frena tu propia avalancha y encierra al alfil de g7.',
                      d7f6: 'Volver a bloquear la columna f con el otro caballo anula toda la idea de ...Ce8.',
                    },
                    whyNotHint:
                      '¡Ahora sí! Empuja el peón f dos casillas para golpear el flanco de rey blanco.',
                    hintArrow: { from: 'f7', to: 'f5', brush: 'green' },
                    highlightSquares: [
                      { square: 'f5', brush: 'green' },
                      { square: 'e4', brush: 'red' },
                    ],
                  },
                ],
              },
              {
                id: 'pawn-4-8-c2',
                fen: 'r1bq2k1/ppp2rbp/3p1n2/3Pp1p1/2P1Pp2/2NN1P2/PP2BBPP/2RQ1RK1 w - - 0 16',
                orientation: 'w',
                prompt:
                  'Las negras están a punto de jugar ...g4 contra tu rey. No te quedes mirando: lanza la ruptura temática en el flanco de dama y abre la columna c.',
                steps: [
                  {
                    acceptedUcis: ['c4c5'],
                    opponentReplyUci: 'g5g4',
                    praise:
                      '¡Sin miedo! c5 inicia el contraataque blanco en el flanco donde mandan tus peones.',
                    commonMistakes: {
                      h2h3: '¡Cuidado! Mover h3 crea un gancho que facilita al negro abrir líneas con ...g4 más rápido.',
                      g1h1: 'Perder tiempos moviendo el rey te deja atrás en la carrera de flancos opuestos.',
                    },
                    whyNotHint:
                      'En la India de Rey, tu mejor arma es empujar el peón c contra d6 para abrir la columna de tu torre.',
                    hintArrow: { from: 'c4', to: 'c5', brush: 'green' },
                    highlightSquares: [
                      { square: 'c5', brush: 'green' },
                      { square: 'd6', brush: 'red' },
                    ],
                  },
                  {
                    acceptedUcis: ['c5d6'],
                    praise:
                      '¡Así se corre! cxd6 abre de inmediato la columna c para invadir c7 antes de que el ataque negro prospere.',
                    commonMistakes: {
                      f3g4: 'Comer en g4 abre la columna g para las piezas pesadas negras directo contra tu rey.',
                      c5c6: 'Cerrar con c6 deja la columna c cerrada y te quita la invasión sobre c7.',
                    },
                    whyNotHint:
                      'No cierres el flanco de dama ni abras tu propio enroque: captura en d6 para abrir la columna c.',
                    hintArrow: { from: 'c5', to: 'd6', brush: 'green' },
                    highlightSquares: [
                      { square: 'd6', brush: 'green' },
                      { square: 'c7', brush: 'blue' },
                    ],
                  },
                ],
              },
              {
                id: 'pawn-4-8-c3',
                fen: 'r1b2rk1/pppq2bp/3p1np1/3Ppp2/2P1P3/2NNBP2/PP2B1PP/R2Q1RK1 b - - 0 13',
                orientation: 'b',
                prompt:
                  'Las blancas ya jugaron f3 para sostener e4. Avanza la avalancha negra ganando un tiempo sobre el alfil blanco y prepara enseguida el empuje ...g4.',
                steps: [
                  {
                    acceptedUcis: ['f5f4'],
                    opponentReplyUci: 'e3f2',
                    praise:
                      '¡Perfecto! ...f4 gana un tiempo sobre el alfil de e3 y construye la rampa para tu tormenta de peones.',
                    commonMistakes: {
                      f5e4: 'Cambiar en e4 libera el centro para las piezas blancas y cede la casilla fuerte e4 al caballo blanco.',
                      g6g5: 'Jugar ...g5 antes de ...f4 permite a las blancas cambiar exf5 y destruir tu cadena de ataque.',
                    },
                    whyNotHint:
                      'Cierra el flanco de rey empujando el peón f para echar al alfil de e3.',
                    hintArrow: { from: 'f5', to: 'f4', brush: 'green' },
                    highlightSquares: [
                      { square: 'f4', brush: 'green' },
                      { square: 'e3', brush: 'red' },
                    ],
                  },
                  {
                    acceptedUcis: ['g6g5'],
                    praise:
                      '¡Imparable! Con ...g5 preparas ...g4 para abrir columnas directas contra el enroque blanco.',
                    commonMistakes: {
                      h7h5: 'Avanzar h5 antes que g5 es más lento porque deja g5 sin apoyo suficiente para empujar ...g4.',
                      b7b6: 'Jugar en el flanco de dama te hace perder el ritmo de tu ataque al rey.',
                    },
                    whyNotHint:
                      'Sigue lanzando la oleada de peones del flanco de rey preparando la ruptura ...g4.',
                    hintArrow: { from: 'g6', to: 'g5', brush: 'green' },
                    highlightSquares: [
                      { square: 'g5', brush: 'green' },
                      { square: 'g4', brush: 'blue' },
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
  // CAPÍTULO 5 — ESTRUCTURAS CLÁSICAS DE PEÓN DE REY
  // =========================================================================
  {
    number: 5,
    title: 'Estructuras clásicas de peón de rey',
    levelLabel: 'Avanzado',
    accentColor: '#0D9488',
    bannerGradient: 'from-[#0F766E] to-[#14B8A6]',
    sections: [
      // ---------------------------------------------------------------------
      // SECCIÓN 9 — Sicilianas: Scheveningen, Boleslavsky y Maróczy
      // ---------------------------------------------------------------------
      {
        id: 'pawn-sec-9-sicilian-maroczy',
        number: 9,
        chapterNumber: 5,
        title: 'Sicilianas: Scheveningen, Boleslavsky y Maróczy',
        summary:
          'Domina los tres paisajes de peones más famosos de la Defensa Siciliana: el muro elástico Scheveningen, el hueco d5 de Boleslavsky y las tenazas del Anillo de Maróczy.',
        lessons: [
          {
            id: 'pawn-5-9-theory',
            sectionId: 'pawn-sec-9-sicilian-maroczy',
            kind: 'theory',
            title: 'Teoría 1: El muro Scheveningen y el hoyo Boleslavsky',
            subtitle: 'Cómo funciona el «pequeño centro» d6-e6 y qué significa ceder la casilla d5',
            theorySteps: [
              {
                fen: 'r4rk1/1pqbbppp/p1nppn2/8/3NP3/2N1B3/PPP1BPPP/R2Q1RK1 b - - 0 1',
                orientation: 'b',
                headline: 'La Scheveningen: el «pequeño centro» d6-e6',
                explanation:
                  'En la estructura Scheveningen las negras colocan sus peones centrales en d6 y e6. Aunque parece modesta, esta pareja forma un escudo elástico que vigila las cuatro casillas clave de la quinta fila (c5, d5, e5 y f5). Además, como el negro ya cambió su peón de c, dispone de la columna semiabierta «c» para presionar el flanco de dama blanco mientras espera el momento exacto de liberar el centro con ...d5.',
                tip: 'En la Scheveningen, tus piezas pesadas trabajan en la columna c (...Tac8) y tus peones d6-e6 aguantan el centro hasta que puedas romper con ...d5.',
                arrows: [
                  { from: 'a8', to: 'c8', brush: 'green' },
                  { from: 'c8', to: 'c2', brush: 'green' },
                  { from: 'd6', to: 'd5', brush: 'blue' },
                ],
                highlightSquares: [
                  { square: 'd6', brush: 'green' },
                  { square: 'e6', brush: 'green' },
                  { square: 'c2', brush: 'red' },
                  { square: 'd5', brush: 'blue' },
                ],
                demoMoves: [
                  {
                    uci: 'a8c8',
                    caption:
                      '¡...Tac8! La torre toma la autopista natural de la Siciliana: la columna semiabierta c mirando hacia c2.',
                    arrows: [{ from: 'c8', to: 'c2', brush: 'green' }],
                    highlightSquares: [
                      { square: 'c8', brush: 'green' },
                      { square: 'c2', brush: 'red' },
                    ],
                  },
                  {
                    uci: 'a2a4',
                    caption:
                      'Las blancas frenan la expansión negra ...b5 en el flanco de dama.',
                    arrows: [{ from: 'a4', to: 'b5', brush: 'yellow' }],
                    highlightSquares: [{ square: 'a4', brush: 'yellow' }],
                  },
                  {
                    uci: 'f8d8',
                    caption:
                      'La segunda torre se coloca detrás del peón d6 para apoyar una futura ruptura liberadora ...d6-d5.',
                    arrows: [{ from: 'd8', to: 'd5', brush: 'blue' }],
                    highlightSquares: [
                      { square: 'd8', brush: 'green' },
                      { square: 'd6', brush: 'blue' },
                    ],
                  },
                  {
                    uci: 'f2f4',
                    caption:
                      'Las blancas buscan espacio en el flanco de rey, pero el pequeño centro negro d6-e6 es flexible y no tiene huecos.',
                    arrows: [{ from: 'f4', to: 'f5', brush: 'red' }],
                    highlightSquares: [
                      { square: 'f4', brush: 'yellow' },
                      { square: 'e6', brush: 'green' },
                    ],
                  },
                ],
              },
              {
                fen: 'rnbqkb1r/pp3ppp/3ppn2/8/3NP3/2N5/PPP2PPP/R1BQKB1R w KQkq - 0 6',
                orientation: 'w',
                headline: 'Cómo castigar la calma negra: el Ataque Keres (g2-g4)',
                explanation:
                  'Si el muro Scheveningen es tan sólido, ¿cómo lo atacan las blancas? ¡Con el famoso Ataque Keres: g2-g4! Como las negras aún no han reaccionado en el centro, las blancas lanzan su peón g para empujar g5, echar al caballo defensor de f6 y apoderarse de todo el flanco de rey.',
                tip: 'Contra la estructura d6-e6 antes de que el negro haya resuelto el centro, el empuje g4-g5 te da una iniciativa feroz.',
                arrows: [
                  { from: 'g2', to: 'g4', brush: 'green' },
                  { from: 'g4', to: 'g5', brush: 'blue' },
                ],
                highlightSquares: [
                  { square: 'g4', brush: 'green' },
                  { square: 'f6', brush: 'red' },
                ],
                demoMoves: [
                  {
                    uci: 'g2g4',
                    caption:
                      '¡g4! Las blancas amenazan inmediatamente g5 para expulsar al caballo defensor de f6.',
                    arrows: [{ from: 'g4', to: 'g5', brush: 'green' }],
                    highlightSquares: [
                      { square: 'g4', brush: 'green' },
                      { square: 'f6', brush: 'red' },
                    ],
                  },
                  {
                    uci: 'b8c6',
                    caption:
                      'Las negras desarrollan en el centro sin detener la amenaza blanca en el flanco de rey.',
                    arrows: [{ from: 'c6', to: 'd4', brush: 'yellow' }],
                    highlightSquares: [{ square: 'c6', brush: 'yellow' }],
                  },
                  {
                    uci: 'g4g5',
                    caption:
                      '¡g5! El caballo negro de f6 es desalojado y las blancas conquistan un espacio enorme en el flanco de rey.',
                    arrows: [{ from: 'g5', to: 'f6', brush: 'green' }],
                    highlightSquares: [
                      { square: 'g5', brush: 'green' },
                      { square: 'f6', brush: 'red' },
                    ],
                  },
                  {
                    uci: 'f6d7',
                    caption:
                      'El caballo tiene que retroceder a d7 dejando apretadas las piezas negras mientras las blancas dominan el tablero.',
                    arrows: [{ from: 'h2', to: 'h4', brush: 'blue' }],
                    highlightSquares: [
                      { square: 'd7', brush: 'yellow' },
                      { square: 'g5', brush: 'green' },
                    ],
                  },
                ],
              },
              {
                fen: 'r4rk1/1pq1bppp/p2pbn2/4p1B1/4P3/2N5/PPP1BPPP/R2Q1RK1 w - - 0 1',
                orientation: 'w',
                headline: 'Estructura Boleslavsky (d6 + e5): el hueco eterno en d5',
                explanation:
                  'En muchas Sicilianas modernas (Najdorf, Sveshnikov, Boleslavsky), las negras empujan ...e5 en vez de ...e6. Ganan espacio y echan al caballo blanco del centro, pero pagan un precio claro: dejan un «agujero» permanente en d5 (ningún peón negro podrá ya vigilarlo) y un peón retrasado en d6. El sueño blanco es eliminar al defensor de d5 e instalar allí un caballo para siempre.',
                tip: 'Cuando veas al rival con peones en d6 y e5, apunta todos tus focos a la casilla d5: quita al caballo negro de f6 y ocupa d5.',
                arrows: [
                  { from: 'g5', to: 'f6', brush: 'green' },
                  { from: 'c3', to: 'd5', brush: 'blue' },
                ],
                highlightSquares: [
                  { square: 'd5', brush: 'green' },
                  { square: 'd6', brush: 'red' },
                  { square: 'f6', brush: 'red' },
                ],
                demoMoves: [
                  {
                    uci: 'g5f6',
                    caption:
                      'Axf6 elimina el caballo negro que custodiaba la casilla débil d5.',
                    arrows: [{ from: 'c3', to: 'd5', brush: 'blue' }],
                    highlightSquares: [
                      { square: 'f6', brush: 'green' },
                      { square: 'd5', brush: 'blue' },
                    ],
                  },
                  {
                    uci: 'e7f6',
                    caption:
                      'Las negras recapturan de alfil, pero ese alfil no puede vigilar la casilla clara d5.',
                    arrows: [{ from: 'c3', to: 'd5', brush: 'green' }],
                    highlightSquares: [{ square: 'f6', brush: 'yellow' }],
                  },
                  {
                    uci: 'c3d5',
                    caption:
                      '¡Cd5! El caballo blanco se clava en el corazón del tablero atacando la dama negra y dominando cada rincón.',
                    arrows: [
                      { from: 'd5', to: 'c7', brush: 'green' },
                      { from: 'd5', to: 'f6', brush: 'blue' },
                    ],
                    highlightSquares: [
                      { square: 'd5', brush: 'green' },
                      { square: 'd6', brush: 'red' },
                    ],
                  },
                  {
                    uci: 'c7d8',
                    caption:
                      'La dama negra retrocede y el caballo de d5 queda como un monumento inexpugnable delante del peón retrasado d6.',
                    arrows: [{ from: 'c2', to: 'c3', brush: 'blue' }],
                    highlightSquares: [
                      { square: 'd5', brush: 'green' },
                      { square: 'd8', brush: 'yellow' },
                    ],
                  },
                ],
              },
            ],
          },
          {
            id: 'pawn-5-9-practice',
            sectionId: 'pawn-sec-9-sicilian-maroczy',
            kind: 'practice',
            title: 'Práctica 1: Explota d5 y lanza el ataque en la Siciliana',
            subtitle: 'Conquista el hueco Boleslavsky, ejecuta g4-g5 y rompe con ...d5 en la Scheveningen',
            exercises: [
              {
                id: 'pawn-5-9-p1',
                fen: '2r2rk1/1p2bppp/p2pbn2/4p1B1/4P3/2NQ4/PPP1BPPP/3R1RK1 w - - 0 1',
                orientation: 'w',
                prompt:
                  'Las negras tienen estructura Boleslavsky (d6 + e5) con un hueco gigante en d5. Elimina primero al defensor clave de d5 e instala tu caballo en ese puesto avanzado.',
                steps: [
                  {
                    acceptedUcis: ['g5f6'],
                    opponentReplyUci: 'e7f6',
                    praise:
                      '¡Exacto! Axf6 quita del tablero al caballo que defendía la casilla d5.',
                    commonMistakes: {
                      c3d5: 'Saltar directamente a d5 permite ...Cxd5 y tras exd5 el negro juega ...Ad7 o ...Af5 con mucho menos sufrimiento.',
                      d3d6: '¡Cuidado! Dxd6 pierde la dama ante Axd6.',
                    },
                    whyNotHint:
                      'Antes de saltar a d5, elimina la pieza negra que controla esa casilla.',
                    hintArrow: { from: 'g5', to: 'f6', brush: 'green' },
                    highlightSquares: [
                      { square: 'f6', brush: 'red' },
                      { square: 'd5', brush: 'blue' },
                    ],
                  },
                  {
                    acceptedUcis: ['c3d5'],
                    praise:
                      '¡Dominio posicional absoluto! Tu caballo aterriza en d5, bloquea d6 y ataca el alfil de f6.',
                    commonMistakes: {
                      d3d6: 'Dxd6 pierde ahora contra ...Tfd8 o simplemente entrega actividad sin ocupar antes el puesto eterno d5.',
                      e2f3: 'Mover el alfil desperdicia el momento exacto para clavar tu caballo en d5.',
                    },
                    whyNotHint:
                      'Ahora que nadie vigila la casilla d5 desde f6, salta allí con tu caballo.',
                    hintArrow: { from: 'c3', to: 'd5', brush: 'green' },
                    highlightSquares: [
                      { square: 'd5', brush: 'green' },
                      { square: 'd6', brush: 'red' },
                    ],
                  },
                ],
              },
              {
                id: 'pawn-5-9-p2',
                fen: 'r1bqkb1r/pp3ppp/2nppn2/8/3NP3/2N1B3/PPP2PPP/R2QKB1R w KQkq - 0 7',
                orientation: 'w',
                prompt:
                  'Las negras montaron el muro Scheveningen (d6-e6) y aún no se han enrocado. Lanza la avalancha del Ataque Keres y expulsa al caballo defensor de f6.',
                steps: [
                  {
                    acceptedUcis: ['g2g4'],
                    opponentReplyUci: 'a7a6',
                    praise:
                      '¡Muy agresivo y temático! g4 gana espacio en el flanco de rey y amenaza g5 de inmediato.',
                    commonMistakes: {
                      f1e2: 'Ae2 es sólida pero tranquila; aquí buscamos la ofensiva directa contra la Scheveningen con el peón g.',
                      d4c6: 'Cambiar en c6 refuerza el centro negro (bxc6) y le da una columna b semiabierta gratis.',
                    },
                    whyNotHint:
                      'Lanza el peón del flanco de rey dos casillas para preparar el ataque sobre el caballo de f6.',
                    hintArrow: { from: 'g2', to: 'g4', brush: 'green' },
                    highlightSquares: [
                      { square: 'g4', brush: 'green' },
                      { square: 'f6', brush: 'red' },
                    ],
                  },
                  {
                    acceptedUcis: ['g4g5'],
                    praise:
                      '¡Golpe directo! g5 desaloja al caballo de f6 y deja a las negras sin espacio en el flanco de rey.',
                    commonMistakes: {
                      h2h4: 'h4 es lenta ahora que ya puedes empujar directamente g5 y ganar un tiempo sobre el caballo.',
                      f2f3: 'f3 es demasiado pasiva cuando ya tenías g5 listo.',
                    },
                    whyNotHint:
                      'Las negras jugaron ...a6 sin impedir tu amenaza: empuja el peón g contra el caballo de f6.',
                    hintArrow: { from: 'g4', to: 'g5', brush: 'green' },
                    highlightSquares: [
                      { square: 'g5', brush: 'green' },
                      { square: 'f6', brush: 'red' },
                    ],
                  },
                ],
              },
              {
                id: 'pawn-5-9-p3',
                fen: 'r2r2k1/1pqbbppp/p1nppn2/8/4P3/1NN1BP2/PPP1B1PP/R2Q1R1K b - - 0 1',
                orientation: 'b',
                prompt:
                  'Has preparado todas tus piezas en la Scheveningen (torre en d8, caballos en c6 y f6). Ejecuta la ruptura central liberadora que iguala y activa tu ejército.',
                steps: [
                  {
                    acceptedUcis: ['d6d5'],
                    opponentReplyUci: 'e4d5',
                    praise:
                      '¡Ruptura perfecta! ...d5 destruye el centro blanco y libera todas tus piezas de golpe.',
                    commonMistakes: {
                      e6e5: 'Empujar ...e5 ahora crea voluntariamente un agujero eterno en d5 sin necesidad.',
                      b7b6: 'Jugar pasivo en el flanco de dama desperdicia el momento ideal para romper en el centro.',
                    },
                    whyNotHint:
                      'Tu torre en d8 y tus dos caballos apoyan la ruptura central clave de la Scheveningen.',
                    hintArrow: { from: 'd6', to: 'd5', brush: 'green' },
                    highlightSquares: [
                      { square: 'd5', brush: 'green' },
                      { square: 'd8', brush: 'blue' },
                    ],
                  },
                  {
                    acceptedUcis: ['f6d5', 'e6d5'],
                    praise:
                      '¡Excelente! Recapturando en d5 las negras salen de toda pasividad y disfrutan de piezas muy activas en el centro.',
                    commonMistakes: {
                      c6b4: 'Dejar el peón d5 gratis para saltar a b4 entrega material sin compensación.',
                    },
                    whyNotHint:
                      'Recaptura el peón en d5 (con caballo o con peón) para completar la liberación central.',
                    hintArrow: { from: 'f6', to: 'd5', brush: 'green' },
                    highlightSquares: [
                      { square: 'd5', brush: 'green' },
                      { square: 'e3', brush: 'blue' },
                    ],
                  },
                ],
              },
            ],
          },
          {
            id: 'pawn-5-9-theory-2',
            sectionId: 'pawn-sec-9-sicilian-maroczy',
            kind: 'theory',
            title: 'Teoría 2: El Anillo de Maróczy (peones en c4 y e4)',
            subtitle: 'Las tenazas que asfixian d5 y b5, y la ruptura liberadora del negro',
            theorySteps: [
              {
                fen: 'r1bqkbnr/pp1ppp1p/2n3p1/8/3NP3/8/PPP2PPP/RNBQKB1R w KQkq - 0 5',
                orientation: 'w',
                headline: 'Qué es el Anillo de Maróczy: las tenazas c4 + e4',
                explanation:
                  'Normalmente en la Siciliana las blancas sacan su caballo a c3 y tapan su peón de c2. Pero cuando las negras cambian en d4 antes de que salga Cc3, las blancas pueden jugar primero c2-c4. Los peones en c4 y e4 forman el «Anillo de Maróczy»: dos tenazas de acero que muerden la casilla d5 (y frenan ...b5), dejando a las negras con muy poco espacio.',
                tip: 'Si ves la oportunidad de jugar c4 ANTES de Cc3 en una Siciliana abierta, ¡aprovéchala! Conseguirás una ventaja de espacio muy cómoda.',
                arrows: [
                  { from: 'c2', to: 'c4', brush: 'green' },
                  { from: 'c4', to: 'd5', brush: 'blue' },
                  { from: 'e4', to: 'd5', brush: 'blue' },
                ],
                highlightSquares: [
                  { square: 'c4', brush: 'green' },
                  { square: 'e4', brush: 'green' },
                  { square: 'd5', brush: 'red' },
                ],
                demoMoves: [
                  {
                    uci: 'c2c4',
                    caption:
                      '¡c4! Nace el Anillo de Maróczy: los peones c4 y e4 vigilan d5 con doble candado.',
                    arrows: [
                      { from: 'c4', to: 'd5', brush: 'green' },
                      { from: 'e4', to: 'd5', brush: 'green' },
                    ],
                    highlightSquares: [
                      { square: 'c4', brush: 'green' },
                      { square: 'e4', brush: 'green' },
                      { square: 'd5', brush: 'blue' },
                    ],
                  },
                  {
                    uci: 'f8g7',
                    caption:
                      'Las negras sacan su alfil fianchetado atacando el caballo blanco de d4.',
                    arrows: [{ from: 'g7', to: 'd4', brush: 'yellow' }],
                    highlightSquares: [{ square: 'g7', brush: 'yellow' }],
                  },
                  {
                    uci: 'c1e3',
                    caption:
                      'Ae3 protege sólidamente el caballo de d4 sin ceder ni un milímetro del centro.',
                    arrows: [{ from: 'e3', to: 'd4', brush: 'green' }],
                    highlightSquares: [
                      { square: 'e3', brush: 'green' },
                      { square: 'd4', brush: 'blue' },
                    ],
                  },
                  {
                    uci: 'g8f6',
                    caption:
                      'El negro sigue desarrollándose, pero sus rupturas típicas (...d5 y ...b5) están casi congeladas.',
                    arrows: [{ from: 'b1', to: 'c3', brush: 'blue' }],
                    highlightSquares: [
                      { square: 'f6', brush: 'yellow' },
                      { square: 'd5', brush: 'red' },
                    ],
                  },
                ],
              },
              {
                fen: 'r4rk1/pp1bppbp/2np1np1/q7/2PNP3/2N1B3/PP2BPPP/R2Q1RK1 w - - 0 1',
                orientation: 'w',
                headline: 'Cómo apretar en el Maróczy: paciencia y protección de c4',
                explanation:
                  'Con el Anillo de Maróczy no hace falta lanzarse a lo loco al ataque. Como tienes mucho más espacio, tu estrategia es de «asfixia tranquila»: conecta las torres con Dd2, refuerza tu peón de c4 con b3 para que nunca caiga y quita al negro todas sus rupturas de peón.',
                tip: 'Cuando tienes ventaja de espacio (como en el Maróczy), evita cambiar demasiadas piezas y refuerza tus peones c4 y e4 con calma.',
                arrows: [
                  { from: 'd1', to: 'd2', brush: 'green' },
                  { from: 'b2', to: 'b3', brush: 'blue' },
                ],
                highlightSquares: [
                  { square: 'c4', brush: 'blue' },
                  { square: 'e4', brush: 'blue' },
                  { square: 'd5', brush: 'green' },
                ],
                demoMoves: [
                  {
                    uci: 'd1d2',
                    caption:
                      'Dd2 conecta las torres, protege el alfil de e3 y prepara la batería Dd2-Ah6 o torres en c1 y d1.',
                    arrows: [{ from: 'a1', to: 'c1', brush: 'blue' }],
                    highlightSquares: [
                      { square: 'd2', brush: 'green' },
                      { square: 'e3', brush: 'blue' },
                    ],
                  },
                  {
                    uci: 'f8c8',
                    caption:
                      'Las negras colocan la torre en la columna c buscando presionar el peón de c4.',
                    arrows: [{ from: 'c8', to: 'c4', brush: 'red' }],
                    highlightSquares: [{ square: 'c8', brush: 'yellow' }],
                  },
                  {
                    uci: 'b2b3',
                    caption:
                      '¡b3 blinda c4 como hormigón! Las piezas negras chocan contra una muralla impenetrable.',
                    arrows: [{ from: 'b3', to: 'c4', brush: 'green' }],
                    highlightSquares: [
                      { square: 'b3', brush: 'green' },
                      { square: 'c4', brush: 'blue' },
                    ],
                  },
                  {
                    uci: 'a7a6',
                    caption:
                      'El negro intenta preparar ...b5 a toda costa porque sabe que sin una ruptura de peón acabará ahogado.',
                    arrows: [{ from: 'b7', to: 'b5', brush: 'yellow' }],
                    highlightSquares: [
                      { square: 'a6', brush: 'yellow' },
                      { square: 'b5', brush: 'red' },
                    ],
                  },
                ],
              },
              {
                fen: '2r2rk1/1pq1ppbp/p2pbnp1/8/2P1P3/1PN1BP2/P2QB1PP/2R2RK1 b - - 0 1',
                orientation: 'b',
                headline: 'Cómo escapar de la asfixia: la ruptura negra ...f7-f5',
                explanation:
                  'Si juegas con negras frente al Anillo de Maróczy y te quedas quieto, te asfixiarán lentamente. Tu plan de supervivencia es siempre romper una de las dos mandíbulas de la tenaza: o bien golpeas c4 con ...b7-b5, o bien apartas el caballo de f6 para golpear e4 con ...f7-f5 y despertar a tu alfil de g7.',
                tip: 'Contra el Anillo de Maróczy, nunca te quedes pasivo: prepara ...b5 (contra c4) o ...f5 (contra e4) para abrir el tablero.',
                arrows: [
                  { from: 'f6', to: 'd7', brush: 'green' },
                  { from: 'f7', to: 'f5', brush: 'blue' },
                ],
                highlightSquares: [
                  { square: 'f5', brush: 'green' },
                  { square: 'e4', brush: 'red' },
                  { square: 'g7', brush: 'blue' },
                ],
                demoMoves: [
                  {
                    uci: 'f6d7',
                    caption:
                      '¡...Cd7! Aparta el caballo para abrir la diagonal del alfil de g7 y despejar el paso al peón f7.',
                    arrows: [
                      { from: 'f7', to: 'f5', brush: 'green' },
                      { from: 'g7', to: 'c3', brush: 'blue' },
                    ],
                    highlightSquares: [
                      { square: 'd7', brush: 'green' },
                      { square: 'f7', brush: 'blue' },
                    ],
                  },
                  {
                    uci: 'f1d1',
                    caption:
                      'Las blancas centralizan su torre en la columna d, manteniendo su esquema tranquilo.',
                    arrows: [{ from: 'd1', to: 'd6', brush: 'yellow' }],
                    highlightSquares: [{ square: 'd1', brush: 'yellow' }],
                  },
                  {
                    uci: 'f7f5',
                    caption:
                      '¡...f5 rompe la mandíbula e4 del Anillo de Maróczy! El tablero empieza a abrirse para las piezas negras.',
                    arrows: [{ from: 'f5', to: 'e4', brush: 'green' }],
                    highlightSquares: [
                      { square: 'f5', brush: 'green' },
                      { square: 'e4', brush: 'red' },
                    ],
                  },
                  {
                    uci: 'e4f5',
                    caption:
                      'Si las blancas cambian, las negras recapturan de alfil (...Axf5) y consiguen aire, actividad y contrajuego.',
                    arrows: [{ from: 'e6', to: 'f5', brush: 'blue' }],
                    highlightSquares: [
                      { square: 'f5', brush: 'yellow' },
                      { square: 'e6', brush: 'green' },
                    ],
                  },
                ],
              },
            ],
          },
          {
            id: 'pawn-5-9-challenge',
            sectionId: 'pawn-sec-9-sicilian-maroczy',
            kind: 'challenge',
            title: 'Desafío: Batallas sicilianas de alto nivel',
            subtitle: 'Cierra el Anillo de Maróczy, escapa con ...f5 y activa tu contrajuego Boleslavsky',
            exercises: [
              {
                id: 'pawn-5-9-c1',
                fen: 'rnbqk1nr/pp2ppbp/3p2p1/8/3NP3/8/PPP2PPP/RNBQKB1R w KQkq - 0 5',
                orientation: 'w',
                prompt:
                  'Las negras han dejado su centro libre sin obligarte a sacar el caballo a c3. Aprovecha para construir el Anillo de Maróczy y defender sólidamente tu caballo central.',
                steps: [
                  {
                    acceptedUcis: ['c2c4'],
                    opponentReplyUci: 'b8c6',
                    praise:
                      '¡Perfecto! c4 establece el Anillo de Maróczy ANTES de sacar el caballo a c3.',
                    commonMistakes: {
                      b1c3: '¡Oportunidad perdida! Sacar Cc3 primero bloquea tu propio peón c2 y te impide montar el Anillo de Maróczy.',
                      c1e3: 'Ae3 es jugable, pero si juegas c4 primero aseguras enseguida el control total de d5 y b5.',
                    },
                    whyNotHint:
                      'Antes de desarrollar tu caballo a c3, avanza el peón c para formar las tenazas junto con e4.',
                    hintArrow: { from: 'c2', to: 'c4', brush: 'green' },
                    highlightSquares: [
                      { square: 'c4', brush: 'green' },
                      { square: 'e4', brush: 'blue' },
                    ],
                  },
                  {
                    acceptedUcis: ['c1e3'],
                    praise:
                      '¡Muy sólido! Ae3 protege d4 manteniendo el caballo centralizado y el Anillo intacto.',
                    commonMistakes: {
                      d4c6: 'Cambiar en c6 ayuda a las negras a reforzar el centro tras ...bxc6 o ...dxc6.',
                      b1c3: '¡Cuidado! Cc3 ahora permite ...Cxd4 y el negro gana el caballo porque d4 solo estaba defendido por la dama (si Dxd4, ...Axd4 pierde la dama!).',
                    },
                    whyNotHint:
                      'Tu caballo de d4 está atacado dos veces (por Cc6 y Ag7): defiéndelo con tu alfil de casillas oscuras.',
                    hintArrow: { from: 'c1', to: 'e3', brush: 'green' },
                    highlightSquares: [
                      { square: 'e3', brush: 'green' },
                      { square: 'd4', brush: 'blue' },
                    ],
                  },
                ],
              },
              {
                id: 'pawn-5-9-c2',
                fen: 'r4rk1/1pq1ppbp/p2pbnp1/8/2P1P3/1PN1BP2/P2QB1PP/R4RK1 b - - 0 1',
                orientation: 'b',
                prompt:
                  'Las blancas han blindado c4 con b3 en el Anillo de Maróczy. Prepara y ejecuta la ruptura liberadora en el flanco de rey para golpear el peón e4.',
                steps: [
                  {
                    acceptedUcis: ['f6d7'],
                    opponentReplyUci: 'a1c1',
                    praise:
                      '¡Exacto! ...Cd7 despeja la columna f para el peón y libera la gran diagonal del alfil de g7.',
                    commonMistakes: {
                      b7b5: 'Sin la torre en b8 ni suficiente apoyo, ...b5 entrega el peón tras cxb5.',
                      a8c8: 'Mover la torre sin preparar una ruptura de peón te deja asfixiado contra el muro blanco.',
                    },
                    whyNotHint:
                      'Aparta tu caballo de f6 hacia d7 para despejar el avance ...f7-f5.',
                    hintArrow: { from: 'f6', to: 'd7', brush: 'green' },
                    highlightSquares: [
                      { square: 'd7', brush: 'green' },
                      { square: 'f7', brush: 'blue' },
                    ],
                  },
                  {
                    acceptedUcis: ['f7f5'],
                    praise:
                      '¡Liberación lograda! ...f5 ataca la base e4 del Anillo de Maróczy y devuelve vida a todo tu ejército.',
                    commonMistakes: {
                      f7f6: 'Avanzar solo una casilla te deja aún más pasivo y no desafía al peón e4.',
                      d7c5: 'Saltar a c5 sin romper antes con ...f5 permite al blanco seguir apretando cómodamente.',
                    },
                    whyNotHint:
                      'Ahora que el peón f está libre, golpea la mandíbula e4 del Anillo blanco.',
                    hintArrow: { from: 'f7', to: 'f5', brush: 'green' },
                    highlightSquares: [
                      { square: 'f5', brush: 'green' },
                      { square: 'e4', brush: 'red' },
                    ],
                  },
                ],
              },
              {
                id: 'pawn-5-9-c3',
                fen: 'r4rk1/1pqnbppp/p2pb3/4p3/4P3/2N1B3/PPP1BPPP/R2Q1RK1 b - - 0 1',
                orientation: 'b',
                prompt:
                  'En esta estructura Boleslavsky (d6 + e5), tu caballo ya salió de f6. No dejes que las blancas se instalen en d5 con calma: lanza tu contragolpe típico de peón en el flanco de rey.',
                steps: [
                  {
                    acceptedUcis: ['f7f5'],
                    opponentReplyUci: 'e4f5',
                    praise:
                      '¡Contrajuego activo! ...f5 desafía el centro blanco y justifica el avance previo ...e5.',
                    commonMistakes: {
                      b7b5: 'Expandirse en el flanco de dama es más lento mientras el blanco prepara Cd5.',
                      d6d5: '¡Cuidado! ...d5 ahora pierde un peón tras exd5 porque d5 no tiene suficiente apoyo.',
                    },
                    whyNotHint:
                      'Aprovecha que la casilla f6 está libre para empujar tu peón f dos casillas y atacar e4.',
                    hintArrow: { from: 'f7', to: 'f5', brush: 'green' },
                    highlightSquares: [
                      { square: 'f5', brush: 'green' },
                      { square: 'e4', brush: 'red' },
                    ],
                  },
                  {
                    acceptedUcis: ['e6f5'],
                    praise:
                      '¡Muy bien! Recapturando de alfil activas tu pieza, mantienes la torre en f8 segura y evitas que el blanco gane tiempos con Ag4.',
                    commonMistakes: {
                      f8f5: 'Comer con torre es más impreciso porque expone la torre a Ag4, ganando un tiempo sobre ella.',
                    },
                    whyNotHint:
                      'Recaptura en f5 con la pieza ligera para activar el alfil sin exponer tu torre a Ag4.',
                    hintArrow: { from: 'e6', to: 'f5', brush: 'green' },
                    highlightSquares: [
                      { square: 'f5', brush: 'green' },
                      { square: 'c2', brush: 'blue' },
                    ],
                  },
                ],
              },
            ],
          },
        ],
      },

      // ---------------------------------------------------------------------
      // SECCIÓN 10 — Cadenas de la Francesa y la Caro-Kann
      // ---------------------------------------------------------------------
      {
        id: 'pawn-sec-10-french-caro',
        number: 10,
        chapterNumber: 5,
        title: 'Cadenas de la Francesa y la Caro-Kann',
        summary:
          'Domina la regla universal de las cadenas de peones: golpea la base, resuelve el problema del «alfil malo» y aprovecha las diferencias clave entre Francesa y Caro-Kann.',
        lessons: [
          {
            id: 'pawn-5-10-theory',
            sectionId: 'pawn-sec-10-french-caro',
            kind: 'theory',
            title: 'Teoría 1: La cadena Francesa y el alfil malo',
            subtitle: 'Atacar la base d4 con ...c5, cambiar el alfil encerrado y romper con ...f6',
            theorySteps: [
              {
                fen: 'rnbqkbnr/ppp2ppp/4p3/3pP3/3P4/8/PPP2PPP/RNBQKBNR b KQkq - 0 3',
                orientation: 'b',
                headline: 'Regla universal de las cadenas: ataca siempre la base',
                explanation:
                  'Una «cadena de peones» es una fila diagonal de peones donde el de atrás protege al de delante (aquí d4 protege a e5). El peón de delante (e5) es la «cabeza» y el de atrás (d4) es la «base». ¡Nunca dejes tranquila la base! Si destruyes la base d4 con ...c5, toda la cadena blanca se derrumba.',
                tip: 'Memoriza esta ley de hierro: contra una cadena de peones enemiga (d4-e5), tu primer golpe siempre va dirigido a su base (d4) con ...c5.',
                arrows: [
                  { from: 'c7', to: 'c5', brush: 'green' },
                  { from: 'd4', to: 'e5', brush: 'red' },
                ],
                highlightSquares: [
                  { square: 'd4', brush: 'red' },
                  { square: 'e5', brush: 'yellow' },
                  { square: 'c5', brush: 'green' },
                ],
                demoMoves: [
                  {
                    uci: 'c7c5',
                    caption:
                      '¡...c5! Golpe inmediato a la base d4 de la cadena blanca.',
                    arrows: [{ from: 'c5', to: 'd4', brush: 'green' }],
                    highlightSquares: [
                      { square: 'c5', brush: 'green' },
                      { square: 'd4', brush: 'red' },
                    ],
                  },
                  {
                    uci: 'c2c3',
                    caption:
                      'Las blancas acuden a sostener la base d4 con su peón c.',
                    arrows: [{ from: 'c3', to: 'd4', brush: 'yellow' }],
                    highlightSquares: [
                      { square: 'c3', brush: 'yellow' },
                      { square: 'd4', brush: 'blue' },
                    ],
                  },
                  {
                    uci: 'b8c6',
                    caption:
                      'Las negras suman una nueva pieza atacando directamente la base d4.',
                    arrows: [{ from: 'c6', to: 'd4', brush: 'green' }],
                    highlightSquares: [
                      { square: 'c6', brush: 'green' },
                      { square: 'd4', brush: 'red' },
                    ],
                  },
                  {
                    uci: 'g1f3',
                    caption:
                      'Las blancas defienden otra vez d4 y el negro seguirá presionando con ...Db6: ¡así se lucha contra una cadena!',
                    arrows: [{ from: 'd8', to: 'b6', brush: 'blue' }],
                    highlightSquares: [
                      { square: 'f3', brush: 'yellow' },
                      { square: 'd4', brush: 'red' },
                    ],
                  },
                ],
              },
              {
                fen: 'r1b2rk1/pp2bppp/1q2p3/3pPn2/3P4/3BBN2/PP1N1PPP/R2QR1K1 b - - 0 1',
                orientation: 'b',
                headline: 'El «alfil malo» francés y cómo cambiarlo con astucia',
                explanation:
                  'En la Defensa Francesa, los peones centrales negros (d5 y e6) están en casillas claras. Eso choca con tu propio alfil de casillas claras de c8, que queda encerrado detrás de ellos como si fuera un «peón grande». ¿La mejor solución? Maniobrar ...Ad7-b5 para cambiar tu alfil malo por el fantástico alfil blanco de d3.',
                tip: 'Un alfil es «malo» cuando sus propios peones centrales están en su mismo color de casillas. ¡Intenta cambiarlo por una pieza activa del rival!',
                arrows: [
                  { from: 'c8', to: 'd7', brush: 'green' },
                  { from: 'd7', to: 'b5', brush: 'blue' },
                ],
                highlightSquares: [
                  { square: 'c8', brush: 'red' },
                  { square: 'd3', brush: 'yellow' },
                  { square: 'b5', brush: 'green' },
                ],
                demoMoves: [
                  {
                    uci: 'c8d7',
                    caption:
                      '¡...Ad7! El alfil encerrado inicia el plan para escapar hacia b5.',
                    arrows: [{ from: 'd7', to: 'b5', brush: 'green' }],
                    highlightSquares: [
                      { square: 'd7', brush: 'green' },
                      { square: 'b5', brush: 'blue' },
                    ],
                  },
                  {
                    uci: 'd2b3',
                    caption:
                      'Las blancas activan su caballo hacia el flanco de dama.',
                    arrows: [{ from: 'b3', to: 'c5', brush: 'yellow' }],
                    highlightSquares: [{ square: 'b3', brush: 'yellow' }],
                  },
                  {
                    uci: 'd7b5',
                    caption:
                      '¡...Ab5! Ofreces cambiar tu alfil malo por el poderoso alfil blanco de d3 que apunta a tu enroque.',
                    arrows: [{ from: 'b5', to: 'd3', brush: 'green' }],
                    highlightSquares: [
                      { square: 'b5', brush: 'green' },
                      { square: 'd3', brush: 'red' },
                    ],
                  },
                  {
                    uci: 'd3b5',
                    caption:
                      'Si las blancas cambian, tu dama recaptura activa en b5 y tu problema estructural del alfil malo desaparece para siempre.',
                    arrows: [{ from: 'b6', to: 'b5', brush: 'green' }],
                    highlightSquares: [
                      { square: 'b5', brush: 'yellow' },
                      { square: 'b6', brush: 'green' },
                    ],
                  },
                ],
              },
              {
                fen: 'r1b2rk1/pp1nbppp/1qn1p3/2ppP3/3P4/2PB1N2/PP1N1PPP/R1BQ1RK1 b - - 0 9',
                orientation: 'b',
                headline: 'La segunda ruptura francesa: ...f7-f6 contra la cabeza e5',
                explanation:
                  'Cuando las blancas logran aguantar sólidamente la base d4, las negras disponen de un segundo martillo: ¡golpear la cabeza e5 con ...f7-f6! Esta ruptura elimina la cuña que le daba espacio al blanco y abre la columna «f» para tu torre enrocada.',
                tip: 'En la Francesa tienes dos rupturas: primero ...c5 (contra la base d4) y, tras enrocar, ...f6 (contra la cabeza e5).',
                arrows: [
                  { from: 'f7', to: 'f6', brush: 'green' },
                  { from: 'f8', to: 'f2', brush: 'blue' },
                ],
                highlightSquares: [
                  { square: 'f6', brush: 'green' },
                  { square: 'e5', brush: 'red' },
                ],
                demoMoves: [
                  {
                    uci: 'f7f6',
                    caption:
                      '¡...f6! Atacas la cabeza e5 de la cadena blanca para destruir su ventaja de espacio.',
                    arrows: [{ from: 'f6', to: 'e5', brush: 'green' }],
                    highlightSquares: [
                      { square: 'f6', brush: 'green' },
                      { square: 'e5', brush: 'red' },
                    ],
                  },
                  {
                    uci: 'e5f6',
                    caption:
                      'Las blancas capturan para no perder el peón central, pero renuncian a su ventaja de espacio.',
                    arrows: [{ from: 'f8', to: 'f6', brush: 'green' }],
                    highlightSquares: [{ square: 'f6', brush: 'yellow' }],
                  },
                  {
                    uci: 'f8f6',
                    caption:
                      '¡Txf6! La torre negra cobra vida en la columna f y ahora el centro negro respira con libertad.',
                    arrows: [{ from: 'f6', to: 'f3', brush: 'blue' }],
                    highlightSquares: [
                      { square: 'f6', brush: 'green' },
                      { square: 'e5', brush: 'blue' },
                    ],
                  },
                  {
                    uci: 'd1e2',
                    caption:
                      'Las blancas se ven obligadas a defenderse mientras las negras disfrutan de un centro móvil y columnas abiertas.',
                    arrows: [{ from: 'e6', to: 'e5', brush: 'blue' }],
                    highlightSquares: [
                      { square: 'e2', brush: 'yellow' },
                      { square: 'f6', brush: 'green' },
                    ],
                  },
                ],
              },
            ],
          },
          {
            id: 'pawn-5-10-practice',
            sectionId: 'pawn-sec-10-french-caro',
            kind: 'practice',
            title: 'Práctica 1: Demuele la cadena Francesa',
            subtitle: 'Golpea la base con ...c5, cambia tu alfil malo y dinamita e5 con ...f6',
            exercises: [
              {
                id: 'pawn-5-10-p1',
                fen: 'rnbqk1nr/ppp1bppp/4p3/3pP3/3P4/5N2/PPP2PPP/RNBQKB1R b KQkq - 0 4',
                orientation: 'b',
                prompt:
                  'Las blancas montaron la cadena d4-e5 de la Francesa. Golpea inmediatamente su base y, cuando la refuercen con c3, aumenta la presión sobre d4.',
                steps: [
                  {
                    acceptedUcis: ['c7c5'],
                    opponentReplyUci: 'c2c3',
                    praise:
                      '¡Perfecto! ...c5 ataca directamente la base d4 de la cadena blanca.',
                    commonMistakes: {
                      b8c6: '¡Error de orden! Sacar Cc6 primero bloquea tu propio peón de c7 y te impide jugar la ruptura esencial ...c5.',
                      f7f6: 'Romper con ...f6 antes de enrocar debilita demasiado tu rey y permite al blanco aprovechar la diagonal e8-h5.',
                    },
                    whyNotHint:
                      'No bloquees tu peón c: empújalo dos casillas para golpear la base d4.',
                    hintArrow: { from: 'c7', to: 'c5', brush: 'green' },
                    highlightSquares: [
                      { square: 'c5', brush: 'green' },
                      { square: 'd4', brush: 'red' },
                    ],
                  },
                  {
                    acceptedUcis: ['b8c6'],
                    praise:
                      '¡Exacto! Cc6 suma un segundo atacante sobre la base d4 y desarrolla una pieza con máxima energía.',
                    commonMistakes: {
                      c5d4: 'Cambiar tan pronto en d4 libera la casilla c3 para el caballo blanco y quita tensión a su cadena.',
                      c8d7: 'Ad7 no presiona el centro blanco; primero pon todas tus piezas mirando hacia d4.',
                    },
                    whyNotHint:
                      'Mantén la tensión en el centro y desarrolla tu caballo del flanco de dama atacando d4.',
                    hintArrow: { from: 'b8', to: 'c6', brush: 'green' },
                    highlightSquares: [
                      { square: 'c6', brush: 'green' },
                      { square: 'd4', brush: 'red' },
                    ],
                  },
                ],
              },
              {
                id: 'pawn-5-10-p2',
                fen: 'r1b2rk1/pp2bppp/1q2p3/3pPn2/3P4/3BBN2/PPQN1PPP/2R2RK1 b - - 0 1',
                orientation: 'b',
                prompt:
                  'Tu alfil de c8 es el típico «alfil malo» encerrado tras d5 y e6. Ejecuta la maniobra en dos jugadas para ofrecer su cambio por el alfil bueno blanco de d3.',
                steps: [
                  {
                    acceptedUcis: ['c8d7'],
                    opponentReplyUci: 'd2b3',
                    praise:
                      '¡Muy bien! ...Ad7 abre la ruta hacia b5 para cambiar tu alfil malo.',
                    commonMistakes: {
                      f5e3: 'Cambiar tu caballo activo por el alfil de e3 deja vivo al alfil malo de c8 y abre la columna f al blanco.',
                      a7a5: 'Avanzar a5 no resuelve el encierro de tu alfil de c8.',
                    },
                    whyNotHint:
                      'Saca el alfil encerrado de c8 una casilla por la diagonal para apuntar a b5.',
                    hintArrow: { from: 'c8', to: 'd7', brush: 'green' },
                    highlightSquares: [
                      { square: 'd7', brush: 'green' },
                      { square: 'b5', brush: 'blue' },
                    ],
                  },
                  {
                    acceptedUcis: ['d7b5'],
                    praise:
                      '¡Excelente negocio posicional! Cambias tu pieza más triste (el alfil malo) por el mejor atacante del rival en d3.',
                    commonMistakes: {
                      d7a4: 'Aa4 solo se expone sin resolver el duelo contra el alfil blanco de d3.',
                      f8c8: 'Antes de pelear por la columna c, completa el cambio del alfil malo en b5.',
                    },
                    whyNotHint:
                      'Coloca tu alfil en b5 (protegido por tu dama de b6) para forzar el cambio con el alfil de d3.',
                    hintArrow: { from: 'd7', to: 'b5', brush: 'green' },
                    highlightSquares: [
                      { square: 'b5', brush: 'green' },
                      { square: 'd3', brush: 'red' },
                    ],
                  },
                ],
              },
              {
                id: 'pawn-5-10-p3',
                fen: 'r1bq1rk1/pp1nbppp/2n1p3/2ppP3/3P4/2PB1N2/PP1N1PPP/R1BQR1K1 b - - 0 10',
                orientation: 'b',
                prompt:
                  'Ya estás enrocado y las blancas sostienen d4 con firmeza. Lanza la segunda ruptura clásica de la Francesa contra la cabeza de la cadena y recupera de forma activa.',
                steps: [
                  {
                    acceptedUcis: ['f7f6'],
                    opponentReplyUci: 'e5f6',
                    praise:
                      '¡Ruptura oportuna! ...f6 ataca la cabeza e5 y empieza a desmantelar el espacio blanco.',
                    commonMistakes: {
                      c5c4: 'Cerrar el centro con ...c4 quita toda presión sobre d4 y deja a las blancas atacar libremente tu enroque.',
                      b7b6: 'Jugar en el flanco de dama ahora es demasiado lento; el golpe está en e5.',
                    },
                    whyNotHint:
                      'Golpea la punta e5 de la cadena blanca con tu peón f.',
                    hintArrow: { from: 'f7', to: 'f6', brush: 'green' },
                    highlightSquares: [
                      { square: 'f6', brush: 'green' },
                      { square: 'e5', brush: 'red' },
                    ],
                  },
                  {
                    acceptedUcis: ['d7f6', 'f8f6'],
                    praise:
                      '¡Muy bien! Al recapturar con pieza abres la columna f y dejas el centro blanco sin su cuña molesta en e5.',
                    commonMistakes: {
                      g7f6: 'Comer de peón g destroza el escudo de tu propio enroque innecesariamente.',
                    },
                    whyNotHint:
                      'Recaptura en f6 con tu caballo o tu torre, ¡nunca estropees tu enroque comiendo con el peón g!',
                    hintArrow: { from: 'd7', to: 'f6', brush: 'green' },
                    highlightSquares: [
                      { square: 'f6', brush: 'green' },
                      { square: 'f8', brush: 'blue' },
                    ],
                  },
                ],
              },
            ],
          },
          {
            id: 'pawn-5-10-theory-2',
            sectionId: 'pawn-sec-10-french-caro',
            kind: 'theory',
            title: 'Teoría 2: La Caro-Kann: cadena sana y ataque blanco',
            subtitle: 'Por qué el alfil sale primero en la Caro-Kann y cómo responden las blancas con h4-h5',
            theorySteps: [
              {
                fen: 'rnbqkbnr/pp2pppp/2p5/3pP3/3P4/8/PPP2PPP/RNBQKBNR b KQkq - 0 3',
                orientation: 'b',
                headline: 'La ventaja de la Caro-Kann: sacar el alfil ANTES de ...e6',
                explanation:
                  'Compara esta posición con la Francesa: aquí el negro apoyó d5 con c6 en lugar de e6. ¿Por qué? Porque así la diagonal c8-h3 sigue abierta y el alfil de casillas claras puede salir a f5 ANTES de cerrar la cadena con ...e6. Resultado: la misma solidez que la Francesa, pero SIN alfil malo.',
                tip: 'La esencia de la Caro-Kann contra e5 es sencilla: primero ...Af5 (sacar el alfil) y después ...e6 (cerrar la cadena).',
                arrows: [
                  { from: 'c8', to: 'f5', brush: 'green' },
                  { from: 'e7', to: 'e6', brush: 'blue' },
                ],
                highlightSquares: [
                  { square: 'c8', brush: 'yellow' },
                  { square: 'f5', brush: 'green' },
                  { square: 'e6', brush: 'blue' },
                ],
                demoMoves: [
                  {
                    uci: 'c8f5',
                    caption:
                      '¡...Af5! El alfil se escapa de la jaula antes de jugar ...e6 y apunta a la importante diagonal h7-b1.',
                    arrows: [{ from: 'f5', to: 'c2', brush: 'green' }],
                    highlightSquares: [
                      { square: 'f5', brush: 'green' },
                      { square: 'c2', brush: 'blue' },
                    ],
                  },
                  {
                    uci: 'g1f3',
                    caption:
                      'Las blancas desarrollan su caballo mirando el centro.',
                    arrows: [{ from: 'f3', to: 'd4', brush: 'yellow' }],
                    highlightSquares: [{ square: 'f3', brush: 'yellow' }],
                  },
                  {
                    uci: 'e7e6',
                    caption:
                      'Ahora sí: ...e6 construye una estructura de hormigón dejando al alfil de f5 felizmente fuera de la cadena.',
                    arrows: [{ from: 'f8', to: 'b4', brush: 'blue' }],
                    highlightSquares: [
                      { square: 'e6', brush: 'green' },
                      { square: 'd5', brush: 'blue' },
                    ],
                  },
                  {
                    uci: 'f1e2',
                    caption:
                      'Las blancas preparan el enroque; el negro ha logrado una estructura completamente sana.',
                    arrows: [{ from: 'c6', to: 'c5', brush: 'green' }],
                    highlightSquares: [
                      { square: 'e2', brush: 'yellow' },
                      { square: 'f5', brush: 'green' },
                    ],
                  },
                ],
              },
              {
                fen: 'r2qkbnr/pp1n1ppp/2p1p3/3pPb2/3P4/2P2N2/PP2BPPP/RNBQ1RK1 b kq - 0 7',
                orientation: 'b',
                headline: 'La ruptura ...c5 en la Caro-Kann: golpear la base d4',
                explanation:
                  'Aunque en la Caro-Kann tu peón pasó primero por c6, la regla de las cadenas sigue siendo idéntica: una vez que tu alfil está fuera en f5 y tu cadena está firme, debes golpear la base blanca d4 con ...c6-c5 para que las blancas no te aplasten con su espacio.',
                tip: 'No olvides romper con ...c5 en la Caro-Kann: si dejas al blanco intacto en d4 y e5, te atacará cómodamente en el flanco de rey.',
                arrows: [
                  { from: 'c6', to: 'c5', brush: 'green' },
                  { from: 'c5', to: 'd4', brush: 'blue' },
                ],
                highlightSquares: [
                  { square: 'c5', brush: 'green' },
                  { square: 'd4', brush: 'red' },
                ],
                demoMoves: [
                  {
                    uci: 'c6c5',
                    caption:
                      '¡...c5! Igual que en la Francesa, el negro golpea la base d4 para abrir juego en el flanco de dama.',
                    arrows: [{ from: 'c5', to: 'd4', brush: 'green' }],
                    highlightSquares: [
                      { square: 'c5', brush: 'green' },
                      { square: 'd4', brush: 'red' },
                    ],
                  },
                  {
                    uci: 'c1e3',
                    caption:
                      'Las blancas refuerzan d4 desarrollando su alfil de casillas oscuras.',
                    arrows: [{ from: 'e3', to: 'd4', brush: 'yellow' }],
                    highlightSquares: [{ square: 'e3', brush: 'yellow' }],
                  },
                  {
                    uci: 'g8e7',
                    caption:
                      'El caballo sale por e7 hacia c6 (presionando d4) o f5 (atacando el alfil blanco de e3).',
                    arrows: [{ from: 'e7', to: 'c6', brush: 'blue' }],
                    highlightSquares: [
                      { square: 'e7', brush: 'green' },
                      { square: 'c6', brush: 'blue' },
                    ],
                  },
                  {
                    uci: 'b1d2',
                    caption:
                      'Ambos bandos completan su desarrollo y el negro tiene contrajuego activo contra el centro blanco.',
                    arrows: [{ from: 'e7', to: 'c6', brush: 'green' }],
                    highlightSquares: [
                      { square: 'd2', brush: 'yellow' },
                      { square: 'c5', brush: 'green' },
                    ],
                  },
                ],
              },
              {
                fen: 'rn1qkbnr/pp3ppp/2p1p3/3pPb2/3P4/2P2N2/PP2BPPP/RNBQK2R w KQkq - 0 5',
                orientation: 'w',
                headline: 'El plan blanco contra la Caro-Kann: ganar espacio con h4-h5',
                explanation:
                  '¿Cómo castigan las blancas que el negro haya gastado tiempos en ...c6 y ...Af5? Aprovechando su cuña en e5 para lanzar una avalancha en el flanco de rey con h2-h4-h5. Amenazan encerrar al alfil de f5 y obligan al negro a jugar ...h6, creando espacio y puntos de ataque para el blanco.',
                tip: 'Con blancas frente a la Caro-Kann con ...Af5, el plan h4-h5 molesta muchísimo al alfil negro y gana espacio decisivo en el flanco de rey.',
                arrows: [
                  { from: 'h2', to: 'h4', brush: 'green' },
                  { from: 'h4', to: 'h5', brush: 'blue' },
                ],
                highlightSquares: [
                  { square: 'h4', brush: 'green' },
                  { square: 'f5', brush: 'red' },
                  { square: 'h5', brush: 'blue' },
                ],
                demoMoves: [
                  {
                    uci: 'h2h4',
                    caption:
                      '¡h4! Amenaza molestar al alfil de f5 (con h5 o Cd2-f1-g3) y obliga al negro a reaccionar.',
                    arrows: [{ from: 'h4', to: 'h5', brush: 'green' }],
                    highlightSquares: [
                      { square: 'h4', brush: 'green' },
                      { square: 'f5', brush: 'red' },
                    ],
                  },
                  {
                    uci: 'h7h6',
                    caption:
                      'Las negras abren un refugio en h7 para que su alfil nunca quede atrapado.',
                    arrows: [{ from: 'f5', to: 'h7', brush: 'yellow' }],
                    highlightSquares: [
                      { square: 'h6', brush: 'yellow' },
                      { square: 'h7', brush: 'blue' },
                    ],
                  },
                  {
                    uci: 'h4h5',
                    caption:
                      '¡h5! Fija la estructura negra en el flanco de rey, quita casillas al negro y gana un terreno enorme.',
                    arrows: [{ from: 'h5', to: 'g6', brush: 'blue' }],
                    highlightSquares: [
                      { square: 'h5', brush: 'green' },
                      { square: 'g6', brush: 'red' },
                    ],
                  },
                  {
                    uci: 'c6c5',
                    caption:
                      'Las negras contraatacan rápido en el centro con ...c5 antes de quedar asfixiadas.',
                    arrows: [{ from: 'c5', to: 'd4', brush: 'yellow' }],
                    highlightSquares: [
                      { square: 'c5', brush: 'yellow' },
                      { square: 'h5', brush: 'green' },
                    ],
                  },
                ],
              },
            ],
          },
          {
            id: 'pawn-5-10-challenge',
            sectionId: 'pawn-sec-10-french-caro',
            kind: 'challenge',
            title: 'Desafío: Maestría en cadenas de peón de rey',
            subtitle: 'Aplica las reglas clave en la Caro-Kann y en el ataque blanco contra la Francesa',
            exercises: [
              {
                id: 'pawn-5-10-c1',
                fen: 'rnbqkbnr/pp2pppp/2p5/3pP3/3P4/2N5/PPP2PPP/R1BQKBNR b KQkq - 0 4',
                orientation: 'b',
                prompt:
                  'En esta Variante del Avance de la Caro-Kann, construye la cadena sana sin cometer el error de encerrar tu propio alfil de casillas claras.',
                steps: [
                  {
                    acceptedUcis: ['c8f5'],
                    opponentReplyUci: 'g1f3',
                    praise:
                      '¡Impecable! ...Af5 saca el alfil fuera de la cadena antes de cerrar con ...e6.',
                    commonMistakes: {
                      e7e6: '¡Error típico! Si juegas ...e6 antes de sacar el alfil, conviertes tu Caro-Kann en una Francesa con un tiempo de menos y el alfil encerrado.',
                      c6c5: 'Jugar ...c5 ya mismo permite dxc5 y el negro pierde su solidez central demasiado pronto.',
                    },
                    whyNotHint:
                      'Saca primero tu alfil de casillas claras a f5 para que nunca quede encerrado.',
                    hintArrow: { from: 'c8', to: 'f5', brush: 'green' },
                    highlightSquares: [
                      { square: 'f5', brush: 'green' },
                      { square: 'c8', brush: 'yellow' },
                    ],
                  },
                  {
                    acceptedUcis: ['e7e6'],
                    praise:
                      '¡Cadena perfecta! Ahora d5 está súper protegido y tu alfil de f5 domina fuera de la cadena.',
                    commonMistakes: {
                      f5c2: '¡Cuidado! Axc2 pierde el alfil limpiamente ante Dxc2.',
                      g7g6: 'Fianchetar aquí debilita las casillas oscuras y no apoya el centro d5.',
                    },
                    whyNotHint:
                      'Ahora que tu alfil ya está fuera, cierra la cadena apoyando d5 con el peón e.',
                    hintArrow: { from: 'e7', to: 'e6', brush: 'green' },
                    highlightSquares: [
                      { square: 'e6', brush: 'green' },
                      { square: 'd5', brush: 'blue' },
                    ],
                  },
                ],
              },
              {
                id: 'pawn-5-10-c2',
                fen: 'rn1qk1nr/pp2bppp/2p1p3/3pPb2/3P4/2P2N2/PP3PPP/RNBQKB1R w KQkq - 0 6',
                orientation: 'w',
                prompt:
                  'Las negras dejaron su alfil en f5 y todavía no han creado contrajuego en el centro. Gana espacio decisivo en el flanco de rey con el avance temático de torre de rey.',
                steps: [
                  {
                    acceptedUcis: ['h2h4'],
                    opponentReplyUci: 'h7h6',
                    praise:
                      '¡Muy bien! h4 amenaza encerrar o incomodar al alfil de f5 y prepara la expansión en el flanco de rey.',
                    commonMistakes: {
                      f1d3: 'Ad3 es sólida, pero permite ...Axd3 y el negro cambia su alfil fácilmente sin sufrir presión espacial.',
                      c3c4: 'Abrir con c4 ahora debilita tu propia base d4.',
                    },
                    whyNotHint:
                      'Lanza tu peón de la columna h dos casillas para presionar el flanco de rey negro.',
                    hintArrow: { from: 'h2', to: 'h4', brush: 'green' },
                    highlightSquares: [
                      { square: 'h4', brush: 'green' },
                      { square: 'f5', brush: 'red' },
                    ],
                  },
                  {
                    acceptedUcis: ['h4h5'],
                    praise:
                      '¡Espacio conquistado! h5 fija la debilidad en g6 y encoge por completo el flanco de rey negro.',
                    commonMistakes: {
                      g2g4: '¡Cuidado! g4 deja caer el peón gratis ante ...Axg4.',
                      f1d3: 'Ad3 deja escapar la ocasión de fijar g6 con h5 y permite que el negro cambie tranquilamente su alfil.',
                    },
                    whyNotHint:
                      'Sigue avanzando el peón h una casilla más para clavar el espacio en el flanco de rey.',
                    hintArrow: { from: 'h4', to: 'h5', brush: 'green' },
                    highlightSquares: [
                      { square: 'h5', brush: 'green' },
                      { square: 'g6', brush: 'red' },
                    ],
                  },
                ],
              },
              {
                id: 'pawn-5-10-c3',
                fen: 'r1bq1rk1/pp2bppp/2n1p3/2ppP3/3P4/2PB4/PP2NPPP/RNBQ1RK1 w - - 0 8',
                orientation: 'w',
                prompt:
                  'En esta cadena Francesa tu peón e5 apunta hacia el enroque negro y tu caballo en e2 dejó libre el peón f. Aprovecha que el negro aún no ha roto con ...f6 para lanzar tu ruptura de ataque con el peón f.',
                steps: [
                  {
                    acceptedUcis: ['f2f4'],
                    opponentReplyUci: 'c8d7',
                    praise:
                      '¡Gran plan! f4 refuerza e5 y prepara la ruptura f4-f5 directamente hacia el rey negro.',
                    commonMistakes: {
                      d4c5: 'Comer en c5 regala la tensión central y activa al alfil negro de e7.',
                      a2a3: 'Jugar lento en el flanco de dama desperdicia tu ventaja de espacio en el flanco de rey.',
                    },
                    whyNotHint:
                      'Tu cadena apunta al flanco de rey: lanza el peón f dos casillas para preparar f5.',
                    hintArrow: { from: 'f2', to: 'f4', brush: 'green' },
                    highlightSquares: [
                      { square: 'f4', brush: 'green' },
                      { square: 'f5', brush: 'blue' },
                    ],
                  },
                  {
                    acceptedUcis: ['f4f5'],
                    praise:
                      '¡Ruptura demoledora! f5 ataca el escudo del rey negro y abre la columna f para tu torre y tus alfiles.',
                    commonMistakes: {
                      g2g4: 'g4 expone a tu propio rey antes de abrir la columna f con f5.',
                      c1e3: 'Desarrollar pasivamente deja tiempo al negro para frenar tu ataque con ...f6.',
                    },
                    whyNotHint:
                      'Choca contra e6 empujando tu peón f para abrir la columna de tu torre hacia el rey rival.',
                    hintArrow: { from: 'f4', to: 'f5', brush: 'green' },
                    highlightSquares: [
                      { square: 'f5', brush: 'green' },
                      { square: 'e6', brush: 'red' },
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
  // CAPÍTULO 6 — DOMINIO POSICIONAL DE LOS PEONES
  // =========================================================================
  {
    number: 6,
    title: 'Dominio posicional de los peones',
    levelLabel: 'Maestría',
    accentColor: '#E11D48',
    bannerGradient: 'from-[#BE123C] to-[#F43F5E]',
    sections: [
      // ---------------------------------------------------------------------
      // SECCIÓN 11 — Mayorías de peones y escudos del enroque
      // ---------------------------------------------------------------------
      {
        id: 'pawn-sec-11-majorities-shields',
        number: 11,
        chapterNumber: 6,
        title: 'Mayorías de peones y escudos del enroque',
        summary:
          'Aprende la regla del «peón candidato» para fabricar peones pasados con tu mayoría y domina la defensa y el ataque contra el escudo de peones del rey enrocado.',
        lessons: [
          {
            id: 'pawn-6-11-theory',
            sectionId: 'pawn-sec-11-majorities-shields',
            kind: 'theory',
            title: 'Teoría 1: Cómo movilizar una mayoría de peones',
            subtitle: 'La regla del «peón candidato» y el poder decisivo del peón pasado alejado',
            theorySteps: [
              {
                fen: '6k1/pp3ppp/4p3/8/8/8/PPP2PPP/6K1 w - - 0 1',
                orientation: 'w',
                headline: 'Qué es una mayoría y cuál es tu «peón candidato»',
                explanation:
                  'Tener una «mayoría de peones» significa tener más peones que el rival en un sector del tablero (aquí 3 blancos en a, b y c contra solo 2 negros en a y b). ¿Cuál debes avanzar primero? ¡Siempre el «peón candidato»! Es el peón que NO tiene ningún peón rival delante en su misma columna (aquí el peón c2). Empujarlo primero evita que tus propios peones se bloqueen entre sí.',
                tip: 'Regla universal de las mayorías: avanza primero el peón candidato (el que no tiene peón rival en su columna) y deja que sus vecinos lo apoyen.',
                arrows: [
                  { from: 'c2', to: 'c4', brush: 'green' },
                  { from: 'b2', to: 'b4', brush: 'blue' },
                ],
                highlightSquares: [
                  { square: 'c2', brush: 'green' },
                  { square: 'a2', brush: 'blue' },
                  { square: 'b2', brush: 'blue' },
                  { square: 'c7', brush: 'yellow' },
                ],
                demoMoves: [
                  {
                    uci: 'c2c4',
                    caption:
                      '¡c4! Empujamos primero el peón candidato: no tiene ningún peón negro enfrente que pueda frenarlo en la columna c.',
                    arrows: [{ from: 'c4', to: 'c5', brush: 'green' }],
                    highlightSquares: [
                      { square: 'c4', brush: 'green' },
                      { square: 'c5', brush: 'blue' },
                    ],
                  },
                  {
                    uci: 'g8f8',
                    caption:
                      'El rey negro empieza a correr hacia el centro para intentar frenar la mayoría blanca.',
                    arrows: [{ from: 'f8', to: 'e7', brush: 'yellow' }],
                    highlightSquares: [{ square: 'f8', brush: 'yellow' }],
                  },
                  {
                    uci: 'b2b4',
                    caption:
                      'Ahora sí avanzamos el peón vecino para acompañar al candidato como un bloque compacto.',
                    arrows: [{ from: 'c4', to: 'c5', brush: 'green' }],
                    highlightSquares: [
                      { square: 'b4', brush: 'green' },
                      { square: 'c4', brush: 'blue' },
                    ],
                  },
                  {
                    uci: 'f8e7',
                    caption:
                      'Las blancas ya están listas para empujar c5 y a4, fabricando un peón pasado limpio en el flanco de dama.',
                    arrows: [
                      { from: 'c4', to: 'c5', brush: 'green' },
                      { from: 'a2', to: 'a4', brush: 'blue' },
                    ],
                    highlightSquares: [
                      { square: 'e7', brush: 'yellow' },
                      { square: 'c5', brush: 'green' },
                    ],
                  },
                ],
              },
              {
                fen: '8/1p3ppp/p4k2/4p3/PPP5/5K2/5PPP/8 w - - 0 1',
                orientation: 'w',
                headline: 'Convertir el 3 contra 2 en un peón pasado real',
                explanation:
                  'Un error muy común en partidas de club es avanzar los peones de la mayoría en desorden (por ejemplo, empujar a5 o b5 antes de tiempo) y dejar que solo 2 peones enemigos frenen a tus 3. Si avanzas primero el candidato (c5) y luego rompes con b5, obligas a un cambio que fabrica un peón pasado imparable.',
                tip: 'Cuando tengas 3 peones alineados (a4-b4-c4) contra 2 (a6-b7), avanza primero el candidato (c5) y luego rompe con b5.',
                arrows: [
                  { from: 'c4', to: 'c5', brush: 'green' },
                  { from: 'b4', to: 'b5', brush: 'blue' },
                ],
                highlightSquares: [
                  { square: 'c4', brush: 'green' },
                  { square: 'b4', brush: 'blue' },
                  { square: 'a6', brush: 'red' },
                ],
                demoMoves: [
                  {
                    uci: 'c4c5',
                    caption:
                      '¡c5! El peón candidato toma la delantera y fija al peón b7 rival.',
                    arrows: [{ from: 'b4', to: 'b5', brush: 'blue' }],
                    highlightSquares: [
                      { square: 'c5', brush: 'green' },
                      { square: 'b7', brush: 'red' },
                    ],
                  },
                  {
                    uci: 'f6e6',
                    caption:
                      'El rey negro corre desesperado hacia el flanco de dama para frenar la avalancha.',
                    arrows: [{ from: 'e6', to: 'd5', brush: 'yellow' }],
                    highlightSquares: [{ square: 'e6', brush: 'yellow' }],
                  },
                  {
                    uci: 'b4b5',
                    caption:
                      '¡b5! Ahora que el candidato está en c5, rompemos la pared de 2 peones negra.',
                    arrows: [{ from: 'b5', to: 'a6', brush: 'green' }],
                    highlightSquares: [
                      { square: 'b5', brush: 'green' },
                      { square: 'a6', brush: 'red' },
                    ],
                  },
                  {
                    uci: 'a6b5',
                    caption:
                      'El negro captura en b5 para evitar que el blanco pase por la columna b.',
                    arrows: [{ from: 'a4', to: 'b5', brush: 'green' }],
                    highlightSquares: [{ square: 'b5', brush: 'yellow' }],
                  },
                  {
                    uci: 'a4b5',
                    caption:
                      '¡axb5! Las blancas amenazan c6 creando un peón pasado ganador que obligará al rey negro a abandonar el flanco de rey.',
                    arrows: [{ from: 'c5', to: 'c6', brush: 'green' }],
                    highlightSquares: [
                      { square: 'b5', brush: 'green' },
                      { square: 'c5', brush: 'green' },
                    ],
                  },
                ],
              },
              {
                fen: '8/1p3ppp/p4k2/PPP1p3/8/4K3/5PPP/8 w - - 0 1',
                orientation: 'w',
                headline: 'El golpe final de la mayoría: el peón pasado alejado',
                explanation:
                  '¿Por qué es tan temible una mayoría en el flanco de dama cuando los reyes están en el centro o el flanco de rey? Porque el peón pasado que fabricas nace muy lejos del rey enemigo. Con el empuje c6 fuerzas la creación de un peón pasado en la columna «a» que el rey negro simplemente no alcanza a frenar.',
                tip: 'Un peón pasado «alejado» (en la esquina opuesta a los reyes) funciona como un imán: obliga al rey rival a correr tras él o corona directamente.',
                arrows: [
                  { from: 'c5', to: 'c6', brush: 'green' },
                  { from: 'b5', to: 'a6', brush: 'blue' },
                ],
                highlightSquares: [
                  { square: 'c6', brush: 'green' },
                  { square: 'a6', brush: 'red' },
                  { square: 'f6', brush: 'yellow' },
                ],
                demoMoves: [
                  {
                    uci: 'c5c6',
                    caption:
                      '¡c6! El peón candidato golpea b7 y amenaza coronar en dos pasos.',
                    arrows: [{ from: 'c6', to: 'b7', brush: 'green' }],
                    highlightSquares: [
                      { square: 'c6', brush: 'green' },
                      { square: 'b7', brush: 'red' },
                    ],
                  },
                  {
                    uci: 'b7c6',
                    caption:
                      'Las negras tienen que capturar, pero dejan indefenso el peón de a6.',
                    arrows: [{ from: 'b5', to: 'a6', brush: 'green' }],
                    highlightSquares: [{ square: 'c6', brush: 'yellow' }],
                  },
                  {
                    uci: 'b5a6',
                    caption:
                      '¡bxa6! Nace un peón pasado en la columna «a» a solo dos casillas de coronar.',
                    arrows: [{ from: 'a6', to: 'a8', brush: 'green' }],
                    highlightSquares: [
                      { square: 'a6', brush: 'green' },
                      { square: 'a8', brush: 'blue' },
                    ],
                  },
                  {
                    uci: 'f6e7',
                    caption:
                      'El rey negro intenta acercarse, pero está demasiado lejos: tras a7 y a8=D, las blancas ganan al instante.',
                    arrows: [{ from: 'a6', to: 'a7', brush: 'green' }],
                    highlightSquares: [
                      { square: 'e7', brush: 'yellow' },
                      { square: 'a7', brush: 'green' },
                    ],
                  },
                ],
              },
            ],
          },
          {
            id: 'pawn-6-11-practice',
            sectionId: 'pawn-sec-11-majorities-shields',
            kind: 'practice',
            title: 'Práctica 1: Fabrica un peón pasado con tu mayoría',
            subtitle: 'Aplica la regla del peón candidato con blancas y con negras en finales reales',
            exercises: [
              {
                id: 'pawn-6-11-p1',
                fen: '4r1k1/pp3ppp/4p3/8/8/8/PPP2PPP/4R1K1 w - - 0 1',
                orientation: 'w',
                prompt:
                  'En este final de torres tienes una mayoría de 3 peones contra 2 en el flanco de dama. Ponla en marcha empezando por el peón candidato y acompáñalo con su vecino.',
                steps: [
                  {
                    acceptedUcis: ['c2c4'],
                    opponentReplyUci: 'g8f8',
                    praise:
                      '¡Perfecto! c4 mueve primero el peón candidato (el que no tiene ningún peón negro enfrente).',
                    commonMistakes: {
                      a2a4: 'Mover primero el peón lateral a4 hace que tu mayoría sea más fácil de frenar con ...b6 o ...a5.',
                      b2b4: 'Empujar b4 antes que c4 deja el peón candidato atrás y facilita que el rival bloquee c4.',
                    },
                    whyNotHint:
                      'Busca cuál de tus tres peones del flanco de dama tiene la columna libre delante y empújalo dos casillas.',
                    hintArrow: { from: 'c2', to: 'c4', brush: 'green' },
                    highlightSquares: [
                      { square: 'c4', brush: 'green' },
                      { square: 'c2', brush: 'blue' },
                    ],
                  },
                  {
                    acceptedUcis: ['b2b4'],
                    praise:
                      '¡Técnica impecable! Ahora tus peones avanzan juntos preparando c5 para crear un peón pasado.',
                    commonMistakes: {
                      c4c5: 'Empujar c5 solo sin apoyo permite al rey o a la torre negra bloquearlo fácilmente en c5.',
                      e1e2: 'Mover la torre pasivamente a e2 desperdicia el momento de acompañar al peón candidato con b4.',
                    },
                    whyNotHint:
                      'Acompaña al peón candidato con su compañero de la columna b para formar un frente unido.',
                    hintArrow: { from: 'b2', to: 'b4', brush: 'green' },
                    highlightSquares: [
                      { square: 'b4', brush: 'green' },
                      { square: 'c4', brush: 'blue' },
                    ],
                  },
                ],
              },
              {
                id: 'pawn-6-11-p2',
                fen: '8/1p3ppp/p5k1/4p3/PPP5/4K3/5PPP/8 w - - 0 1',
                orientation: 'w',
                prompt:
                  'Tu mayoría de 3 contra 2 ya alcanzó la cuarta fila. Avanza en el orden exacto para romper la defensa negra y fabricar tu peón pasado.',
                steps: [
                  {
                    acceptedUcis: ['c4c5'],
                    opponentReplyUci: 'g6f6',
                    praise:
                      '¡Exacto! Primero avanza el peón candidato c5 para fijar al peón negro de b7.',
                    commonMistakes: {
                      b4b5: 'Si empujas b5 antes que c5, el negro cambia axb5 cxb5 y la mayoría pierde fluidez.',
                      a4a5: '¡Error grave! a5 congela tu propia mayoría: el negro bloquea todo con dos simples peones.',
                    },
                    whyNotHint:
                      'Recuerda la regla: en una mayoría 3 contra 2, empuja primero el peón sin rival enfrente (columna c).',
                    hintArrow: { from: 'c4', to: 'c5', brush: 'green' },
                    highlightSquares: [
                      { square: 'c5', brush: 'green' },
                      { square: 'b7', brush: 'red' },
                    ],
                  },
                  {
                    acceptedUcis: ['b4b5'],
                    praise:
                      '¡Ruptura ganadora! Tras ...axb5 axb5, tu pareja b5-c5 creará un peón pasado imparable.',
                    commonMistakes: {
                      a4a5: 'a5 bloquea el flanco de dama y te quita la ruptura ganadora b5.',
                      e3e4: 'Retrasar b5 da tiempo al rey negro para llegar al flanco de dama y detener tus peones.',
                    },
                    whyNotHint:
                      'Ahora que c5 fija b7, empuja el peón b para romper la barrera negra.',
                    hintArrow: { from: 'b4', to: 'b5', brush: 'green' },
                    highlightSquares: [
                      { square: 'b5', brush: 'green' },
                      { square: 'a6', brush: 'red' },
                    ],
                  },
                ],
              },
              {
                id: 'pawn-6-11-p3',
                fen: '6k1/pp3ppp/8/2p5/2P5/4K3/PP4PP/8 b - - 0 1',
                orientation: 'b',
                prompt:
                  'Esta vez tú juegas con negras y tienes una mayoría de 3 peones contra 2 en el flanco de rey (f, g y h contra g y h). Inicia el avance por el peón candidato.',
                steps: [
                  {
                    acceptedUcis: ['f7f5'],
                    opponentReplyUci: 'e3f3',
                    praise:
                      '¡Bien hecho! ...f5 empuja el peón candidato (el único sin peón blanco delante en la columna f).',
                    commonMistakes: {
                      g7g5: 'Avanzar g5 primero deja al peón candidato f7 atrás y facilita que el rey blanco se cuele por e4-f5.',
                      h7h5: 'Empujar el peón lateral de la columna h sin el candidato no crea ningún peón pasado.',
                    },
                    whyNotHint:
                      'Identifica el peón negro del flanco de rey que no tiene rival en su columna y empújalo dos casillas.',
                    hintArrow: { from: 'f7', to: 'f5', brush: 'green' },
                    highlightSquares: [
                      { square: 'f5', brush: 'green' },
                      { square: 'f7', brush: 'blue' },
                    ],
                  },
                  {
                    acceptedUcis: ['g7g5'],
                    praise:
                      '¡Avalancha impecable! ...g5 acompaña al candidato f5, mantiene fuera al rey blanco y prepara ...f4 o ...h5.',
                    commonMistakes: {
                      f5f4: 'Empujar f4 solo sin apoyo permite al rey blanco atacarlo y rodearlo fácilmente.',
                      g8f7: 'Antes de mover el rey, consolida el avance de la mayoría con ...g5 para ganar espacio vital.',
                    },
                    whyNotHint:
                      'Acompaña al peón candidato f5 avanzando su vecino de la columna g dos casillas.',
                    hintArrow: { from: 'g7', to: 'g5', brush: 'green' },
                    highlightSquares: [
                      { square: 'g5', brush: 'green' },
                      { square: 'f5', brush: 'blue' },
                    ],
                  },
                ],
              },
            ],
          },
          {
            id: 'pawn-6-11-theory-2',
            sectionId: 'pawn-sec-11-majorities-shields',
            kind: 'theory',
            title: 'Teoría 2: Escudos del enroque y «ganchos» de ataque',
            subtitle: 'Por qué los peones intactos salvan al rey y cómo explotar un peón adelantado (h6/g6)',
            theorySteps: [
              {
                fen: 'r4rk1/pp1q1p1p/2np2p1/2p1p3/4P3/2NPB2P/PPP1QPP1/R4RK1 w - - 0 1',
                orientation: 'w',
                headline: 'El escudo roto: qué pasa al empujar ...g6 sin alfil oscuro',
                explanation:
                  'Los tres peones del enroque en su sitio (f7-g7-h7) forman un escudo blindado sin agujeros. En cuanto mueves un peón (aquí ...g6), ¡dejas dos casillas débiles permanentes detrás (f6 y h6)! Si ya no tienes tu alfil de casillas oscuras para vigilarlas, las piezas rivales se cuelan por esos huecos y montan redes de mate.',
                tip: 'No muevas peones delante de tu rey enrocado sin una razón muy seria: cada avance deja huecos detrás que nunca se pueden reparar.',
                arrows: [
                  { from: 'e3', to: 'h6', brush: 'green' },
                  { from: 'c3', to: 'd5', brush: 'blue' },
                ],
                highlightSquares: [
                  { square: 'h6', brush: 'red' },
                  { square: 'f6', brush: 'red' },
                  { square: 'g6', brush: 'yellow' },
                ],
                demoMoves: [
                  {
                    uci: 'e3h6',
                    caption:
                      '¡Ah6! El alfil blanco se cuela de inmediato en el agujero de casillas oscuras que dejó el avance ...g6.',
                    arrows: [{ from: 'h6', to: 'f8', brush: 'green' }],
                    highlightSquares: [
                      { square: 'h6', brush: 'green' },
                      { square: 'f6', brush: 'red' },
                    ],
                  },
                  {
                    uci: 'f8e8',
                    caption:
                      'La torre negra tiene que apartarse, pero las casillas oscuras alrededor del rey siguen desprotegidas.',
                    arrows: [{ from: 'c3', to: 'd5', brush: 'blue' }],
                    highlightSquares: [{ square: 'e8', brush: 'yellow' }],
                  },
                  {
                    uci: 'c3d5',
                    caption:
                      '¡Cd5! Ahora el caballo blanco amenaza entrar en el segundo agujero mortal: Cf6+ con doble a rey y dama.',
                    arrows: [{ from: 'd5', to: 'f6', brush: 'green' }],
                    highlightSquares: [
                      { square: 'd5', brush: 'green' },
                      { square: 'f6', brush: 'red' },
                    ],
                  },
                  {
                    uci: 'e8e6',
                    caption:
                      'El negro se retuerce para defender f6, pero su enroque quedó herido de muerte por haber movido ...g6.',
                    arrows: [{ from: 'f2', to: 'f4', brush: 'blue' }],
                    highlightSquares: [
                      { square: 'e6', brush: 'yellow' },
                      { square: 'h6', brush: 'green' },
                    ],
                  },
                ],
              },
              {
                fen: 'r2q1rk1/ppp2pp1/2np1n1p/4p3/2B1P1PP/2NPBP2/PPP1Q3/2KR3R w - - 0 1',
                orientation: 'w',
                headline: 'Qué es un «gancho» (hook): cómo abrir columnas contra ...h6',
                explanation:
                  'En ajedrez llamamos «gancho» a un peón del enroque rival que se ha adelantado una casilla (como h6 o g6). ¿Por qué le encanta al atacante? Porque sirve de punto de choque: las blancas simplemente lanzan g4-g5 para chocar contra h6, FORZANDO un cambio de peones que abre la columna «h» de par en par para la torre de h1.',
                tip: 'Si tu rival jugó ...h6 delante de su enroque, lanza g4-g5 contra ese gancho; si jugó ...g6, lanza h4-h5. ¡Así abrirás columnas directo a su rey!',
                arrows: [
                  { from: 'g4', to: 'g5', brush: 'green' },
                  { from: 'h1', to: 'h8', brush: 'red' },
                ],
                highlightSquares: [
                  { square: 'h6', brush: 'red' },
                  { square: 'g5', brush: 'green' },
                  { square: 'h1', brush: 'blue' },
                ],
                demoMoves: [
                  {
                    uci: 'g4g5',
                    caption:
                      '¡g5 choca contra el gancho h6! El negro no puede mantener cerrada la posición.',
                    arrows: [{ from: 'g5', to: 'h6', brush: 'green' }],
                    highlightSquares: [
                      { square: 'g5', brush: 'green' },
                      { square: 'h6', brush: 'red' },
                    ],
                  },
                  {
                    uci: 'h6g5',
                    caption:
                      'El negro captura para no perder el caballo o abrir f6, pero eso es justo lo que buscábamos.',
                    arrows: [{ from: 'h4', to: 'g5', brush: 'green' }],
                    highlightSquares: [{ square: 'g5', brush: 'yellow' }],
                  },
                  {
                    uci: 'h4g5',
                    caption:
                      '¡hxg5! La columna «h» se abre como una autopista directa al rey negro y el caballo de f6 tiene que huir.',
                    arrows: [
                      { from: 'h1', to: 'h8', brush: 'red' },
                      { from: 'g5', to: 'f6', brush: 'green' },
                    ],
                    highlightSquares: [
                      { square: 'g5', brush: 'green' },
                      { square: 'h1', brush: 'blue' },
                    ],
                  },
                  {
                    uci: 'f6h7',
                    caption:
                      'El caballo escapa a la banda y el ataque blanco por la columna h (Dh2, Th8) es devastador.',
                    arrows: [{ from: 'e2', to: 'h2', brush: 'green' }],
                    highlightSquares: [
                      { square: 'h7', brush: 'yellow' },
                      { square: 'h8', brush: 'red' },
                    ],
                  },
                ],
              },
              {
                fen: 'r1bq1rk1/pp2bppp/2nppn2/8/4P1PP/2N2N2/PPP1BP2/R1BQK2R b KQ - 0 1',
                orientation: 'b',
                headline: 'Cómo defender tu escudo: contragolpea en el centro',
                explanation:
                  'Cuando el rival lanza sus peones del flanco contra tu enroque (g4-h4) mientras su propio rey sigue en el centro, NO caigas en pánico creando ganchos con ...h6 o ...g6. Mantén tu escudo f7-g7-h7 intacto y aplica la regla de oro de Steinitz: ¡un ataque por el flanco se castiga abriendo el centro con ...d5!',
                tip: 'Si el rival te ataca por la banda con el rey sin enrocar, no toques los peones de tu enroque: abre el centro con ...d5.',
                arrows: [
                  { from: 'd6', to: 'd5', brush: 'green' },
                  { from: 'd5', to: 'e4', brush: 'blue' },
                ],
                highlightSquares: [
                  { square: 'f7', brush: 'blue' },
                  { square: 'g7', brush: 'blue' },
                  { square: 'h7', brush: 'blue' },
                  { square: 'e1', brush: 'red' },
                ],
                demoMoves: [
                  {
                    uci: 'd6d5',
                    caption:
                      '¡...d5! Las negras dejan intacto su escudo f7-g7-h7 y explotan el centro donde está atrapado el rey blanco.',
                    arrows: [{ from: 'd5', to: 'e4', brush: 'green' }],
                    highlightSquares: [
                      { square: 'd5', brush: 'green' },
                      { square: 'e1', brush: 'red' },
                    ],
                  },
                  {
                    uci: 'e4d5',
                    caption:
                      'Las blancas capturan para no perder el centro, pero eso abre columnas hacia su propio rey.',
                    arrows: [{ from: 'f6', to: 'd5', brush: 'green' }],
                    highlightSquares: [{ square: 'd5', brush: 'yellow' }],
                  },
                  {
                    uci: 'f6d5',
                    caption:
                      '¡Cxd5! El caballo negro se centraliza con fuerza mientras los peones g4-h4 del blanco solo debilitaron su propia posición.',
                    arrows: [{ from: 'd5', to: 'c3', brush: 'blue' }],
                    highlightSquares: [
                      { square: 'd5', brush: 'green' },
                      { square: 'e1', brush: 'red' },
                    ],
                  },
                  {
                    uci: 'c3d5',
                    caption:
                      'Tras ...exd5, la columna e y las diagonales centrales se abren de par en par contra el rey blanco en e1.',
                    arrows: [{ from: 'e6', to: 'd5', brush: 'green' }],
                    highlightSquares: [
                      { square: 'd5', brush: 'yellow' },
                      { square: 'e1', brush: 'red' },
                    ],
                  },
                ],
              },
            ],
          },
          {
            id: 'pawn-6-11-challenge',
            sectionId: 'pawn-sec-11-majorities-shields',
            kind: 'challenge',
            title: 'Desafío: Mayorías y asalto al escudo del rey',
            subtitle: 'Destruye ganchos en h6 y g6 para abrir columnas y castiga ataques precipitados',
            exercises: [
              {
                id: 'pawn-6-11-c1',
                fen: 'r2q1rk1/p1p2pp1/1pnp1n1p/1B2p3/4P1PP/2NPBP2/PPP1Q3/2KR3R w - - 0 1',
                orientation: 'w',
                prompt:
                  'Las negras adelantaron su peón a h6 creando un «gancho» delante de su enroque. Golpéalo con tu peón de ataque y abre la columna h para tu torre.',
                steps: [
                  {
                    acceptedUcis: ['g4g5'],
                    opponentReplyUci: 'h6g5',
                    praise:
                      '¡Directo al gancho! g5 choca contra h6 y obliga a abrir el enroque negro.',
                    commonMistakes: {
                      h4h5: 'h5 pasa de largo sin chocar contra h6 y deja las columnas completamente cerradas.',
                      b5c6: 'Cambiar el alfil ahora distrae tus fuerzas mientras tienes la ruptura decisiva g5 sobre el rey.',
                    },
                    whyNotHint:
                      'Choca directamente contra el peón adelantado h6 para forzar la apertura de la columna de tu torre.',
                    hintArrow: { from: 'g4', to: 'g5', brush: 'green' },
                    highlightSquares: [
                      { square: 'g5', brush: 'green' },
                      { square: 'h6', brush: 'red' },
                    ],
                  },
                  {
                    acceptedUcis: ['h4g5'],
                    praise:
                      '¡Autopista abierta! hxg5 despeja la columna h para la torre de h1 y expulsa al caballo defensor de f6.',
                    commonMistakes: {
                      e3g5: 'Recapturar con el alfil deja cerrada la columna h (tu peón h4 sigue estorbando a tu propia torre).',
                    },
                    whyNotHint:
                      'Recaptura con el peón de la columna h para abrir el camino libre a tu torre de h1.',
                    hintArrow: { from: 'h4', to: 'g5', brush: 'green' },
                    highlightSquares: [
                      { square: 'g5', brush: 'green' },
                      { square: 'h1', brush: 'blue' },
                    ],
                  },
                ],
              },
              {
                id: 'pawn-6-11-c2',
                fen: 'r1bq1rk1/pppn1p1p/3p2p1/4p3/4P2P/2NPBP2/PPPQ2P1/2KR1B1R w - - 0 1',
                orientation: 'w',
                prompt:
                  'Esta vez las negras crearon un gancho en g6. Lanza el peón de la columna h para chocar contra g6 y abrir la columna directo hacia el rey rival.',
                steps: [
                  {
                    acceptedUcis: ['h4h5'],
                    opponentReplyUci: 'd7f6',
                    praise:
                      '¡Excelente! h5 golpea el gancho g6 y amenaza abrir la columna h de inmediato.',
                    commonMistakes: {
                      g2g4: 'g4 es más lenta cuando tu peón h4 ya está listo para impactar contra g6 en una sola jugada.',
                      e3h6: 'Ah6 es bonita, pero sin abrir antes la columna h con h5 el negro puede defenderse mucho mejor.',
                    },
                    whyNotHint:
                      'Avanza tu peón h para chocar directamente contra el gancho negro de g6.',
                    hintArrow: { from: 'h4', to: 'h5', brush: 'green' },
                    highlightSquares: [
                      { square: 'h5', brush: 'green' },
                      { square: 'g6', brush: 'red' },
                    ],
                  },
                  {
                    acceptedUcis: ['h5g6'],
                    praise:
                      '¡Columna abierta! hxg6 rompe el escudo negro y deja a tu torre de h1 y tu dama listas para el remate.',
                    commonMistakes: {
                      h5h6: '¡Error típico! h6 cierra la columna h y le regala al negro una muralla cerrada para sobrevivir.',
                      e3h6: 'Dejar que el negro juegue ...Cxh5 cierra la posición; primero abre la columna capturando en g6.',
                    },
                    whyNotHint:
                      'No cierres la columna h con h6: captura el gancho en g6 para abrir la columna de tu torre.',
                    hintArrow: { from: 'h5', to: 'g6', brush: 'green' },
                    highlightSquares: [
                      { square: 'g6', brush: 'green' },
                      { square: 'h1', brush: 'blue' },
                    ],
                  },
                ],
              },
              {
                id: 'pawn-6-11-c3',
                fen: 'r1bq1rk1/ppp1bppp/2nppn2/8/4P1PP/2N1BN2/PPP1BP2/R2QK2R b KQ - 0 1',
                orientation: 'b',
                prompt:
                  'Las blancas se lanzaron con g4 y h4 dejando su rey en el centro. Mantén intacto tu escudo f7-g7-h7 y castiga el ataque lateral abriendo el centro.',
                steps: [
                  {
                    acceptedUcis: ['d6d5'],
                    opponentReplyUci: 'e4d5',
                    praise:
                      '¡Respuesta de maestro! ...d5 golpea el centro mientras el rey blanco sigue sin enrocar.',
                    commonMistakes: {
                      h7h6: '¡Cuidado! ...h6 crea un gancho perfecto para que las blancas abran tu rey con g5.',
                      g7g6: 'Mover ...g6 debilita las casillas oscuras y ofrece un gancho inmediato para h5.',
                    },
                    whyNotHint:
                      'No toques los peones de tu enroque: contragolpea en el centro empujando el peón d.',
                    hintArrow: { from: 'd6', to: 'd5', brush: 'green' },
                    highlightSquares: [
                      { square: 'd5', brush: 'green' },
                      { square: 'e1', brush: 'red' },
                    ],
                  },
                  {
                    acceptedUcis: ['f6d5', 'e6d5'],
                    praise:
                      '¡Magnífico! Recapturas con total actividad central mientras el rey blanco en e1 queda expuesto.',
                    commonMistakes: {
                      c6b4: 'Ignorar el peón central d5 regala un peón limpio y deja escapar el contrajuego.',
                    },
                    whyNotHint:
                      'Recaptura el peón en d5 para abrir líneas hacia el rey blanco atrapado en el centro.',
                    hintArrow: { from: 'f6', to: 'd5', brush: 'green' },
                    highlightSquares: [
                      { square: 'd5', brush: 'green' },
                      { square: 'e1', brush: 'red' },
                    ],
                  },
                ],
              },
            ],
          },
        ],
      },

      // ---------------------------------------------------------------------
      // SECCIÓN 12 — Transformar estructuras y sacrificios posicionales
      // ---------------------------------------------------------------------
      {
        id: 'pawn-sec-12-transformations',
        number: 12,
        chapterNumber: 6,
        title: 'Transformar estructuras y sacrificios posicionales',
        summary:
          'Aprende el arte superior del ajedrez de peones: cambiar una estructura en otra mejor en el instante exacto y sacrificar un peón voluntariamente a cambio de columnas, actividad o casillas eternas.',
        lessons: [
          {
            id: 'pawn-6-12-theory',
            sectionId: 'pawn-sec-12-transformations',
            kind: 'theory',
            title: 'Teoría 1: Transformar una estructura en otra mejor',
            subtitle: 'Disolver el peón aislado, activar peones colgantes y dañar la estructura rival para el final',
            theorySteps: [
              {
                fen: 'r2r2k1/1pq1bppp/p1n1pn2/8/3P4/1BN2N2/PP2QPPP/3RR1K1 w - - 0 1',
                orientation: 'w',
                headline: 'Liquidar el peón aislado: la ruptura liberadora d4-d5',
                explanation:
                  'Un peón aislado en d4 es fuerte en el medio juego pero débil en el final. Por eso, cuando tus piezas están activas (torres en d1 y e1, alfil en b3, caballos listos), puedes «transformar» la estructura empujando d4-d5: desaparece tu debilidad y se abren de golpe todas las diagonales y columnas para tu ejército.',
                tip: 'Con un peón aislado en d4, busca siempre el momento táctico para empujar d4-d5 y transformar una debilidad futura en un ataque abierto.',
                arrows: [
                  { from: 'd4', to: 'd5', brush: 'green' },
                  { from: 'b3', to: 'f7', brush: 'blue' },
                ],
                highlightSquares: [
                  { square: 'd4', brush: 'blue' },
                  { square: 'd5', brush: 'green' },
                  { square: 'e6', brush: 'red' },
                ],
                demoMoves: [
                  {
                    uci: 'd4d5',
                    caption:
                      '¡d5! El peón aislado se transforma en ariete central y ataca el caballo de c6 y el peón de e6.',
                    arrows: [{ from: 'd5', to: 'e6', brush: 'green' }],
                    highlightSquares: [
                      { square: 'd5', brush: 'green' },
                      { square: 'e6', brush: 'red' },
                    ],
                  },
                  {
                    uci: 'e6d5',
                    caption:
                      'El negro captura para evitar que el peón blanco invada e6.',
                    arrows: [{ from: 'c3', to: 'd5', brush: 'green' }],
                    highlightSquares: [{ square: 'd5', brush: 'yellow' }],
                  },
                  {
                    uci: 'c3d5',
                    caption:
                      '¡Cxd5! El peón aislado ya no existe, y a cambio las piezas blancas se abalanzan sobre e7 y f6.',
                    arrows: [
                      { from: 'd5', to: 'e7', brush: 'green' },
                      { from: 'd5', to: 'f6', brush: 'blue' },
                    ],
                    highlightSquares: [
                      { square: 'd5', brush: 'green' },
                      { square: 'e7', brush: 'red' },
                    ],
                  },
                  {
                    uci: 'f6d5',
                    caption:
                      'Tras Axd5 las blancas quedan con piezas superactivas y una estructura completamente limpia.',
                    arrows: [{ from: 'b3', to: 'd5', brush: 'green' }],
                    highlightSquares: [
                      { square: 'd5', brush: 'yellow' },
                      { square: 'b3', brush: 'green' },
                    ],
                  },
                ],
              },
              {
                fen: 'r3r1k1/1q2bppp/pp2pn2/8/2PP4/1B3N2/PP2QPPP/2RR2K1 w - - 0 1',
                orientation: 'w',
                headline: 'De peones colgantes (c4-d4) a peón pasado central',
                explanation:
                  'Los «peones colgantes» (dos peones juntos en c4 y d4 sin peones vecinos en b ni e) pueden ser un blanco fácil si se quedan parados, PERO son dinamita si empujas uno en el momento justo. Al jugar d4-d5 y cxd5, transformas dos objetivos vulnerables en un poderoso peón pasado central apoyado por tus torres y tu alfil.',
                tip: 'No dejes que el rival bloquee tus peones colgantes c4-d4: cuando tengas apoyo detrás, avanza d4-d5 para crear un peón pasado.',
                arrows: [
                  { from: 'd4', to: 'd5', brush: 'green' },
                  { from: 'b3', to: 'd5', brush: 'blue' },
                ],
                highlightSquares: [
                  { square: 'c4', brush: 'blue' },
                  { square: 'd4', brush: 'green' },
                  { square: 'd5', brush: 'green' },
                ],
                demoMoves: [
                  {
                    uci: 'd4d5',
                    caption:
                      '¡d5! Los peones colgantes rompen la calma antes de que el negro pueda bloquearlos.',
                    arrows: [{ from: 'd5', to: 'e6', brush: 'green' }],
                    highlightSquares: [
                      { square: 'd5', brush: 'green' },
                      { square: 'e6', brush: 'red' },
                    ],
                  },
                  {
                    uci: 'e6d5',
                    caption:
                      'El negro captura en d5 esperando simplificar el centro.',
                    arrows: [{ from: 'c4', to: 'd5', brush: 'green' }],
                    highlightSquares: [{ square: 'd5', brush: 'yellow' }],
                  },
                  {
                    uci: 'c4d5',
                    caption:
                      '¡cxd5! Fíjate en la magia: el alfil de b3 y la torre de d1 protegen ahora un peón pasado central muy peligroso en d5.',
                    arrows: [
                      { from: 'b3', to: 'd5', brush: 'blue' },
                      { from: 'd1', to: 'd5', brush: 'blue' },
                    ],
                    highlightSquares: [
                      { square: 'd5', brush: 'green' },
                      { square: 'b3', brush: 'blue' },
                    ],
                  },
                  {
                    uci: 'e7d6',
                    caption:
                      'El negro se ve forzado a gastar su alfil bloqueando d5 mientras las blancas toman el control de la columna c.',
                    arrows: [{ from: 'c1', to: 'c6', brush: 'green' }],
                    highlightSquares: [
                      { square: 'd6', brush: 'yellow' },
                      { square: 'd5', brush: 'green' },
                    ],
                  },
                ],
              },
              {
                fen: 'r2q1rk1/pp2bppp/2n1p3/1B6/4P3/5N2/PP3PPP/R2Q1RK1 w - - 0 1',
                orientation: 'w',
                headline: 'Transformar para el final: dañar la estructura rival y cambiar damas',
                explanation:
                  'A veces la mejor transformación estructural es súper sencilla: cambias tu alfil por el caballo enemigo en c6 para romperle los peones (dejándole peones aislados y doblados en a7 y c6) y acto seguido cambias damas para que no tenga ataque y sufra esa mala estructura durante todo el final.',
                tip: 'Si puedes estropear la estructura de peones de tu rival (Axc6 bxc6), cambiar damas después convierte esa ventaja estructural en oro puro.',
                arrows: [
                  { from: 'b5', to: 'c6', brush: 'green' },
                  { from: 'd1', to: 'd8', brush: 'blue' },
                ],
                highlightSquares: [
                  { square: 'c6', brush: 'red' },
                  { square: 'a7', brush: 'yellow' },
                  { square: 'd8', brush: 'blue' },
                ],
                demoMoves: [
                  {
                    uci: 'b5c6',
                    caption:
                      '¡Axc6! A cambio de la pareja de alfiles, las blancas rompen para siempre el flanco de dama negro.',
                    arrows: [{ from: 'b7', to: 'c6', brush: 'red' }],
                    highlightSquares: [{ square: 'c6', brush: 'green' }],
                  },
                  {
                    uci: 'b7c6',
                    caption:
                      'Las negras quedan con dos islas débiles en el flanco de dama: a7 aislado y c6 vulnerable en la columna c.',
                    arrows: [{ from: 'd1', to: 'd8', brush: 'green' }],
                    highlightSquares: [
                      { square: 'a7', brush: 'red' },
                      { square: 'c6', brush: 'red' },
                    ],
                  },
                  {
                    uci: 'd1d8',
                    caption:
                      '¡Dxd8! Cambiamos damas enseguida para eliminar cualquier contrajuego táctico negro y disfrutar del final superior.',
                    arrows: [{ from: 'f8', to: 'd8', brush: 'yellow' }],
                    highlightSquares: [{ square: 'd8', brush: 'green' }],
                  },
                  {
                    uci: 'f8d8',
                    caption:
                      'En el final resultante, los peones sanos blancos (a2-b2) dominan por completo a los peones rotos negros (a7 y c6).',
                    arrows: [{ from: 'a1', to: 'c1', brush: 'blue' }],
                    highlightSquares: [
                      { square: 'a7', brush: 'red' },
                      { square: 'c6', brush: 'red' },
                    ],
                  },
                ],
              },
            ],
          },
          {
            id: 'pawn-6-12-practice',
            sectionId: 'pawn-sec-12-transformations',
            kind: 'practice',
            title: 'Práctica 1: Elige el momento exacto de transformar',
            subtitle: 'Disuelve tu peón aislado, crea un pasado desde colgantes y entra al final superior',
            exercises: [
              {
                id: 'pawn-6-12-p1',
                fen: '2rr2k1/1pq1bppp/p1n1pn2/8/3P4/1BN2N2/PP1Q1PPP/3RR1K1 w - - 0 1',
                orientation: 'w',
                prompt:
                  'Tus piezas están perfectamente coordinadas detrás del peón aislado d4. Transfórmalo ahora mismo empujando la ruptura central y recapturando con iniciativa.',
                steps: [
                  {
                    acceptedUcis: ['d4d5'],
                    opponentReplyUci: 'e6d5',
                    praise:
                      '¡Momento exacto! d5 disuelve tu peón aislado y abre todas las líneas para tus torres y tu alfil de b3.',
                    commonMistakes: {
                      h2h3: 'Una jugada profiláctica innecesaria deja que el negro bloquee d5 con ...Ca5 o ...Cb4.',
                      b3c2: 'Retirar el alfil desperdicia la presión sobre f7 y deja pasar la ruptura d5.',
                    },
                    whyNotHint:
                      'Empuja tu peón aislado central antes de que el negro bloquee la casilla d5.',
                    hintArrow: { from: 'd4', to: 'd5', brush: 'green' },
                    highlightSquares: [
                      { square: 'd5', brush: 'green' },
                      { square: 'e6', brush: 'red' },
                    ],
                  },
                  {
                    acceptedUcis: ['c3d5'],
                    praise:
                      '¡Excelente! Cxd5 elimina el peón aislado para siempre y presiona e7 y f6 con gran energía.',
                    commonMistakes: {
                      b3d5: 'Comer con alfil está bien, pero Cxd5 es aún más fuerte porque centraliza el caballo amenazando Cxe7+ y Cxf6+.',
                    },
                    whyNotHint:
                      'Recaptura en d5 con tu caballo para amenazar el alfil de e7 y el caballo de f6.',
                    hintArrow: { from: 'c3', to: 'd5', brush: 'green' },
                    highlightSquares: [
                      { square: 'd5', brush: 'green' },
                      { square: 'e7', brush: 'red' },
                    ],
                  },
                ],
              },
              {
                id: 'pawn-6-12-p2',
                fen: 'r2r2k1/1q2bppp/pp2pn2/8/2PP4/1B3N2/PP1Q1PPP/2RR2K1 w - - 0 1',
                orientation: 'w',
                prompt:
                  'Tus peones colgantes c4 y d4 tienen todo el apoyo de tus torres, tu dama y el alfil de b3. Transfórmalos en un peón pasado central.',
                steps: [
                  {
                    acceptedUcis: ['d4d5'],
                    opponentReplyUci: 'e6d5',
                    praise:
                      '¡Gran decisión! d5 activa los peones colgantes antes de que puedan quedar bloqueados.',
                    commonMistakes: {
                      c4c5: 'c5 entrega la casilla d5 al caballo negro (...Cd5) y bloquea a tu propio alfil de b3.',
                      f3e5: 'Saltar con el caballo sin romper antes deja los peones colgantes estáticos.',
                    },
                    whyNotHint:
                      'Avanza el peón d para chocar contra e6 y despejar la diagonal de tu alfil de b3.',
                    hintArrow: { from: 'd4', to: 'd5', brush: 'green' },
                    highlightSquares: [
                      { square: 'd5', brush: 'green' },
                      { square: 'e6', brush: 'red' },
                    ],
                  },
                  {
                    acceptedUcis: ['c4d5'],
                    praise:
                      '¡Transformación completa! Ahora tienes un peón pasado en d5 protegido por el alfil de b3, la dama y la torre.',
                    commonMistakes: {
                      d2d5: 'Comer de dama permite ...Cxd5 y simplificaciones, mientras que cxd5 crea un peón pasado protegido y abre la columna c para tu torre.',
                    },
                    whyNotHint:
                      'Recaptura con el peón c para fabricar un peón pasado central y abrir la columna c para tu torre.',
                    hintArrow: { from: 'c4', to: 'd5', brush: 'green' },
                    highlightSquares: [
                      { square: 'd5', brush: 'green' },
                      { square: 'c1', brush: 'blue' },
                    ],
                  },
                ],
              },
              {
                id: 'pawn-6-12-p3',
                fen: '2rq1rk1/pp2bppp/2n1p3/1B6/4P3/5N2/PP3PPP/2RQ1RK1 w - - 0 1',
                orientation: 'w',
                prompt:
                  'Daña la estructura de peones negra en el flanco de dama y cambia inmediatamente las damas para fijar esa ventaja en el final.',
                steps: [
                  {
                    acceptedUcis: ['b5c6'],
                    opponentReplyUci: 'b7c6',
                    praise:
                      '¡Exacto! Axc6 obliga al negro a quedarse con los peones aislados y débiles de a7 y c6.',
                    commonMistakes: {
                      d1d8: 'Si cambias damas antes de Axc6, el negro podría retomar o incluso evitar el daño estructural más adelante.',
                      b5a4: 'Retirar el alfil desperdicia la oportunidad de arruinar la estructura de peones rival.',
                    },
                    whyNotHint:
                      'Captura el caballo negro para doblar y aislar sus peones del flanco de dama.',
                    hintArrow: { from: 'b5', to: 'c6', brush: 'green' },
                    highlightSquares: [
                      { square: 'c6', brush: 'red' },
                      { square: 'b7', brush: 'yellow' },
                    ],
                  },
                  {
                    acceptedUcis: ['d1d8'],
                    praise:
                      '¡Final soñado! Sin damas en el tablero, las debilidades negras en a7 y c6 serán dianas fáciles para tus torres.',
                    commonMistakes: {
                      c1c6: '¡Cuidado! Txc6 deja la torre clavada o entrega calidad? Aún peor: tras ...Txc6 pierdes la torre entera porque el peón c6 estaba defendido por la torre de c8.',
                      d1a4: 'Mantener damas le da al negro opciones de ataque táctico; cambiarlas asegura la ventaja estructural.',
                    },
                    whyNotHint:
                      'Simplifica a un final técnico cambiando las damas en la columna abierta d.',
                    hintArrow: { from: 'd1', to: 'd8', brush: 'green' },
                    highlightSquares: [
                      { square: 'd8', brush: 'green' },
                      { square: 'c6', brush: 'red' },
                    ],
                  },
                ],
              },
            ],
          },
          {
            id: 'pawn-6-12-theory-2',
            sectionId: 'pawn-sec-12-transformations',
            kind: 'theory',
            title: 'Teoría 2: Sacrificios posicionales de peón',
            subtitle: 'Entregar 1 peón voluntariamente por columnas eternas, casillas de oro o coronación',
            theorySteps: [
              {
                fen: 'rnbqkb1r/pp1ppppp/5n2/2pP4/2P5/8/PP2PPPP/RNBQKBNR b KQkq - 0 3',
                orientation: 'b',
                headline: 'Sacrificio por columnas eternas: el Gambito Benko (...b5 y ...a6)',
                explanation:
                  'Un «sacrificio posicional de peón» NO busca dar jaque mate en 3 jugadas. Consiste en entregar 1 peón a propósito para obtener ventajas permanentes que duran toda la partida. En el famoso Gambito Benko (...b5 y ...a6), el negro regala su peón a cambio de abrir las columnas «a» y «b» para sus torres y su alfil de g7 durante los siguientes 25 movimientos.',
                tip: 'Un peón menos no importa si a cambio tus torres y alfiles consiguen autopistas abiertas permanentes contra las debilidades rivales.',
                arrows: [
                  { from: 'b7', to: 'b5', brush: 'green' },
                  { from: 'a7', to: 'a6', brush: 'blue' },
                ],
                highlightSquares: [
                  { square: 'b5', brush: 'green' },
                  { square: 'a6', brush: 'blue' },
                  { square: 'a2', brush: 'red' },
                ],
                demoMoves: [
                  {
                    uci: 'b7b5',
                    caption:
                      '¡...b5! El negro ofrece su primer peón para desviar al peón c4 blanco y abrir líneas en el flanco de dama.',
                    arrows: [{ from: 'b5', to: 'c4', brush: 'green' }],
                    highlightSquares: [
                      { square: 'b5', brush: 'green' },
                      { square: 'c4', brush: 'red' },
                    ],
                  },
                  {
                    uci: 'c4b5',
                    caption:
                      'Las blancas aceptan el peón ofrecido.',
                    arrows: [{ from: 'a7', to: 'a6', brush: 'green' }],
                    highlightSquares: [{ square: 'b5', brush: 'yellow' }],
                  },
                  {
                    uci: 'a7a6',
                    caption:
                      '¡...a6! Insistimos en el sacrificio posicional: si las blancas comen en a6, abrimos las dos columnas (a y b) a la vez.',
                    arrows: [
                      { from: 'a8', to: 'a2', brush: 'blue' },
                      { from: 'c8', to: 'a6', brush: 'green' },
                    ],
                    highlightSquares: [
                      { square: 'a6', brush: 'green' },
                      { square: 'a2', brush: 'red' },
                    ],
                  },
                  {
                    uci: 'b5a6',
                    caption:
                      'Las blancas ganan un peón, pero tras ...Axa6, ...g6 y ...Ag7, el negro presiona sin descanso por las columnas a y b.',
                    arrows: [{ from: 'c8', to: 'a6', brush: 'green' }],
                    highlightSquares: [
                      { square: 'a6', brush: 'yellow' },
                      { square: 'b2', brush: 'red' },
                    ],
                  },
                ],
              },
              {
                fen: 'r4rk1/ppqbpp1p/n2p1bp1/2p5/4P3/2NPB3/PPPQBPPP/R4RK1 w - - 0 1',
                orientation: 'w',
                headline: 'Sacrificio de despeje: entregar un peón por la casilla eterna e4',
                explanation:
                  'A veces tu propio peón de e4 está estorbando a tu caballo de c3. Si empujas e4-e5 sacrificando ese peón (atacando el alfil de f6), obligas al negro a capturar ...dxe5 y le dejas con peones doblados inútiles, mientras tu caballo aterriza en la casilla eterna e4 dominando todo el tablero.',
                tip: 'Un sacrificio de despeje entrega un peón para vaciar una casilla de oro (como e4 o d5) justo para tu caballo.',
                arrows: [
                  { from: 'e4', to: 'e5', brush: 'green' },
                  { from: 'c3', to: 'e4', brush: 'blue' },
                ],
                highlightSquares: [
                  { square: 'e5', brush: 'green' },
                  { square: 'e4', brush: 'blue' },
                  { square: 'f6', brush: 'red' },
                ],
                demoMoves: [
                  {
                    uci: 'e4e5',
                    caption:
                      '¡e5!! Sacrificio posicional de despeje: ataca el alfil de f6 y vacía la casilla e4 para el caballo blanco.',
                    arrows: [{ from: 'e5', to: 'f6', brush: 'green' }],
                    highlightSquares: [
                      { square: 'e5', brush: 'green' },
                      { square: 'f6', brush: 'red' },
                    ],
                  },
                  {
                    uci: 'd6e5',
                    caption:
                      'Las negras aceptan el peón para no perder terreno, pero ahora tienen peones doblados en la columna e.',
                    arrows: [{ from: 'c3', to: 'e4', brush: 'green' }],
                    highlightSquares: [
                      { square: 'e5', brush: 'yellow' },
                      { square: 'e7', brush: 'red' },
                    ],
                  },
                  {
                    uci: 'c3e4',
                    caption:
                      '¡Ce4! El caballo blanco conquista una casilla inmortal: ataca el alfil de f6, bloquea los peones negros y ningún peón rival puede echarlo jamás.',
                    arrows: [
                      { from: 'e4', to: 'f6', brush: 'green' },
                      { from: 'e4', to: 'c5', brush: 'blue' },
                    ],
                    highlightSquares: [
                      { square: 'e4', brush: 'green' },
                      { square: 'f6', brush: 'red' },
                    ],
                  },
                  {
                    uci: 'f6g7',
                    caption:
                      'El alfil negro retrocede y las blancas disfrutan de un caballo monstruoso en e4 que vale muchísimo más que un simple peón.',
                    arrows: [{ from: 'e3', to: 'h6', brush: 'blue' }],
                    highlightSquares: [
                      { square: 'g7', brush: 'yellow' },
                      { square: 'e4', brush: 'green' },
                    ],
                  },
                ],
              },
              {
                fen: '8/ppp3k1/8/PPP5/8/8/5K2/8 w - - 0 1',
                orientation: 'w',
                headline: 'Sacrificio de ruptura en el final: regalar 2 peones para coronar 1',
                explanation:
                  'En finales de peones existe un sacrificio posicional mágico: cuando tus tres peones en quinta fila (a5-b5-c5) se enfrentan a tres peones enemigos dormidos en séptima (a7-b7-c7), puedes sacrificar el peón del centro (b6) y luego otro peón más para desviar a los defensores y coronar una dama imparable.',
                tip: 'Memoriza el patrón a5-b5-c5 frente a a7-b7-c7: siempre empieza sacrificando el peón central (b6) para abrir paso a uno de los laterales.',
                arrows: [
                  { from: 'b5', to: 'b6', brush: 'green' },
                  { from: 'a5', to: 'a8', brush: 'blue' },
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
                      '¡b6!! Sacrificio de ruptura: amenaza tanto bxa7 como bxc7, obligando a las negras a capturar.',
                    arrows: [
                      { from: 'b6', to: 'a7', brush: 'green' },
                      { from: 'b6', to: 'c7', brush: 'green' },
                    ],
                    highlightSquares: [{ square: 'b6', brush: 'green' }],
                  },
                  {
                    uci: 'a7b6',
                    caption:
                      'Las negras comen con el peón de a7 (si comieran ...cxb6, entonces a6 ganaría igual por el otro lado).',
                    arrows: [{ from: 'c5', to: 'c6', brush: 'green' }],
                    highlightSquares: [{ square: 'b6', brush: 'yellow' }],
                  },
                  {
                    uci: 'c5c6',
                    caption:
                      '¡c6!! Segundo sacrificio brillante: desvía al último defensor negro (b7) del peón blanco de a5.',
                    arrows: [{ from: 'c6', to: 'b7', brush: 'green' }],
                    highlightSquares: [
                      { square: 'c6', brush: 'green' },
                      { square: 'b7', brush: 'red' },
                    ],
                  },
                  {
                    uci: 'b7c6',
                    caption:
                      'El peón de b7 tiene que capturar para evitar c7-c8=D, abandonando la defensa de a6.',
                    arrows: [{ from: 'a5', to: 'a6', brush: 'green' }],
                    highlightSquares: [{ square: 'c6', brush: 'yellow' }],
                  },
                  {
                    uci: 'a5a6',
                    caption:
                      '¡a6! Ningún peón ni el rey negro pueden alcanzar ya al peón de la columna a: coronará dama en dos jugadas.',
                    arrows: [{ from: 'a6', to: 'a8', brush: 'green' }],
                    highlightSquares: [
                      { square: 'a6', brush: 'green' },
                      { square: 'a8', brush: 'blue' },
                    ],
                  },
                ],
              },
            ],
          },
          {
            id: 'pawn-6-12-challenge',
            sectionId: 'pawn-sec-12-transformations',
            kind: 'challenge',
            title: 'Desafío: Maestría estratégica de los peones',
            subtitle: 'Ejecuta los tres grandes sacrificios posicionales de peón como un jugador de torneo',
            exercises: [
              {
                id: 'pawn-6-12-c1',
                fen: 'rnbqkb1r/pp1ppp1p/5np1/2pP4/2P5/2N5/PP2PPPP/R1BQKBNR b KQkq - 0 4',
                orientation: 'b',
                prompt:
                  'Aplica el espíritu del Gambito Benko: sacrifica un peón en el flanco de dama para abrir las columnas «a» y «b» de manera permanente.',
                steps: [
                  {
                    acceptedUcis: ['b7b5'],
                    opponentReplyUci: 'c4b5',
                    praise:
                      '¡Valiente y posicional! ...b5 inicia el sacrificio del Gambito Benko para dinamitar el flanco de dama blanco.',
                    commonMistakes: {
                      f8g7: 'Ag7 es normal en la Benoni, pero aquí buscamos el sacrificio temático inmediato ...b5.',
                      d7d6: 'Jugar ...d6 primero permite e4 y frena tu iniciativa en el flanco de dama.',
                    },
                    whyNotHint:
                      'Ofrece tu peón de la columna b dos casillas para chocar contra c4.',
                    hintArrow: { from: 'b7', to: 'b5', brush: 'green' },
                    highlightSquares: [
                      { square: 'b5', brush: 'green' },
                      { square: 'c4', brush: 'red' },
                    ],
                  },
                  {
                    acceptedUcis: ['a7a6'],
                    praise:
                      '¡Gambito Benko completo! Tras ...Axa6 obtendrás presión eterna por las columnas abiertas a y b.',
                    commonMistakes: {
                      d7d6: 'Si no juegas ...a6 ahora, el blanco consolida su peón extra de b5 sin abrirte la columna a.',
                      f8g7: 'Primero remata el sacrificio con ...a6 para abrir la columna de tu torre de a8.',
                    },
                    whyNotHint:
                      'Sigue atacando el peón blanco de b5 con tu peón de la columna a para abrir ambas columnas.',
                    hintArrow: { from: 'a7', to: 'a6', brush: 'green' },
                    highlightSquares: [
                      { square: 'a6', brush: 'green' },
                      { square: 'b5', brush: 'red' },
                    ],
                  },
                ],
              },
              {
                id: 'pawn-6-12-c2',
                fen: 'r2q1rk1/pp1bpp1p/n2p1bp1/2p5/4P3/2NPB3/PPPQBPPP/R3R1K1 w - - 0 1',
                orientation: 'w',
                prompt:
                  'Tu propio peón de e4 ocupa la mejor casilla del tablero para tu caballo. Ejecuta el sacrificio posicional de despeje y conquista ese puesto avanzado eterno.',
                steps: [
                  {
                    acceptedUcis: ['e4e5'],
                    opponentReplyUci: 'd6e5',
                    praise:
                      '¡Gran sacrificio posicional! e5 ataca el alfil de f6, dobla los peones negros y despeja la casilla e4.',
                    commonMistakes: {
                      c3d5: 'Cd5 permite ...Ag7 y no deja tan dañada la estructura negra ni conquista el bloqueo absoluto en e4.',
                      e3h6: 'Ah6 es tentadora, pero el sacrificio de despeje e5 te regala una casilla eterna en el centro.',
                    },
                    whyNotHint:
                      'Empuja tu peón central para atacar el alfil de f6 y vaciar la casilla e4 para tu caballo.',
                    hintArrow: { from: 'e4', to: 'e5', brush: 'green' },
                    highlightSquares: [
                      { square: 'e5', brush: 'green' },
                      { square: 'e4', brush: 'blue' },
                    ],
                  },
                  {
                    acceptedUcis: ['c3e4'],
                    praise:
                      '¡Obra maestra! Tu caballo en e4 paraliza los peones doblados negros y domina todas las casillas oscuras.',
                    commonMistakes: {
                      e2f3: 'Mover el alfil desperdicia el sacrificio de peón: ¡ocupa de inmediato la casilla e4 que acabas de vaciar!',
                      e3c5: 'Comer en c5 permite ...Cxc5 y pierdes el control central que buscabas.',
                    },
                    whyNotHint:
                      'Aterriza tu caballo en la casilla central e4 que acaba de quedar libre.',
                    hintArrow: { from: 'c3', to: 'e4', brush: 'green' },
                    highlightSquares: [
                      { square: 'e4', brush: 'green' },
                      { square: 'f6', brush: 'red' },
                    ],
                  },
                ],
              },
              {
                id: 'pawn-6-12-c3',
                fen: '6k1/ppp5/8/PPP5/8/6K1/8/8 w - - 0 1',
                orientation: 'w',
                prompt:
                  '¡Prueba final de maestría! Tienes 3 peones en quinta contra 3 en séptima. Ejecuta la famosa ruptura de sacrificio en 3 jugadas para fabricar un peón pasado imparable.',
                steps: [
                  {
                    acceptedUcis: ['b5b6'],
                    opponentReplyUci: 'a7b6',
                    praise:
                      '¡Primer golpe perfecto! b6 fuerza el primer cambio y prepara el desvío decisivo.',
                    commonMistakes: {
                      a5a6: 'Si empujas a6 primero, el negro juega ...b6 o ...bxa6 y detiene tu ruptura.',
                      c5c6: 'Si juegas c6 primero, el negro responde ...b6 y bloquea completamente los tres peones.',
                    },
                    whyNotHint:
                      'En el patrón 3 contra 3, sacrifica siempre primero el peón del medio (columna b).',
                    hintArrow: { from: 'b5', to: 'b6', brush: 'green' },
                    highlightSquares: [
                      { square: 'b6', brush: 'green' },
                      { square: 'a7', brush: 'red' },
                    ],
                  },
                  {
                    acceptedUcis: ['c5c6'],
                    opponentReplyUci: 'b7c6',
                    praise:
                      '¡Segundo sacrificio brillante! c6 obliga al peón de b7 a desviarse y dejar libre la columna a.',
                    commonMistakes: {
                      c5b6: 'Si recapturas en b6, las negras responden ...cxb6 y frenan tus peones con el rey.',
                      a5b6: 'Comer en b6 regala la ruptura y el negro iguala fácilmente con ...cxb6.',
                    },
                    whyNotHint:
                      '¡No recaptures en b6! Sacrifica el peón de la columna c para desviar al defensor de b7.',
                    hintArrow: { from: 'c5', to: 'c6', brush: 'green' },
                    highlightSquares: [
                      { square: 'c6', brush: 'green' },
                      { square: 'b7', brush: 'red' },
                    ],
                  },
                  {
                    acceptedUcis: ['a5a6'],
                    praise:
                      '¡Victoria de gran maestro! Tu peón de la columna a corona en dos jugadas sin que nadie pueda detenerlo.',
                    commonMistakes: {
                      a5b6: 'Comer en b6 permite al rey negro acercarse o a ...c5 frenar tu avance; ¡corre directo con a6!',
                    },
                    whyNotHint:
                      'La columna a está despejada: ¡lanza tu peón pasado hacia la coronación!',
                    hintArrow: { from: 'a5', to: 'a6', brush: 'green' },
                    highlightSquares: [
                      { square: 'a6', brush: 'green' },
                      { square: 'a8', brush: 'blue' },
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
