import type { FundamentalChapter } from '../../types/fundamentals';

/**
 * Curso Completo de Estructuras de Peones — Parte 1 (Capítulos 1 y 2 · Secciones 1–8 · 16 Lecciones)
 *
 * Capítulo 1 (Básico): Bases de las estructuras de peones
 *   - Sec. 1: Qué es una estructura, vocabulario y las 3 preguntas ante cualquier posición
 *   - Sec. 2: Transformaciones de estructuras y cómo mandan en el final
 * Capítulo 2 (Intermedio): Estructuras centrales y clásicas (1–6)
 *   - Sec. 3: Centro cerrado y cadenas de peones (Francesa e India de Rey)
 *   - Sec. 4: El peón aislado de dama (IQP)
 *   - Sec. 5: Peones colgantes (c4-d4 / c5-d5)
 *   - Sec. 6: Estructura Carlsbad y ataque de minorías
 *   - Sec. 7: Eslava, Triángulo y Semieslava
 *   - Sec. 8: Caro-Kann y Francesa del Cambio (simetría y ruptura c4/...c5)
 *
 * Cada estructura incluye:
 *  - Diapositiva interactiva de Esqueleto de Peones (`isSkeletonSlide: true`) con zonas, casillas clave y rupturas.
 *  - Posiciones reales con todas las piezas y secuencias animadas `demoMoves` paso a paso.
 *  - 3 ejercicios prácticos guiados con piezas completas por sección, con `commonMistakes` y múltiples pasos.
 */
export const PAWN_CHAPTERS_PART1: FundamentalChapter[] = [
  // =========================================================================
  // CAPÍTULO 1 · BASES DE LAS ESTRUCTURAS DE PEONES
  // =========================================================================
  {
    number: 1,
    title: 'Bases de las estructuras de peones',
    levelLabel: 'Básico',
    accentColor: '#D97706',
    bannerGradient: 'from-[#B45309] to-[#F59E0B]',
    sections: [
      // ---------------------------------------------------------------------
      // SECCIÓN 1 · Qué es una estructura, vocabulario y las 3 preguntas
      // ---------------------------------------------------------------------
      {
        id: 'pawn-s1',
        number: 1,
        chapterNumber: 1,
        title: 'Qué es una estructura, vocabulario y las 3 preguntas',
        summary:
          'Aprende por qué los peones marcan el terreno de la batalla, domina el vocabulario esencial (aislado, doblado, retrasado, puesto avanzado, alfil malo) y aplica el método de las 3 preguntas para encontrar plan en cualquier posición.',
        lessons: [
          {
            id: 'pawn-s1-t1',
            sectionId: 'pawn-s1',
            kind: 'theory',
            title: 'Teoría: Vocabulario estructural y las 3 preguntas',
            subtitle:
              'Cómo leer el esqueleto de peones, qué piezas se benefician y cómo sacar un plan sin memorizar',
            theorySteps: [
              {
                fen: '6k1/pp4pp/2p1p3/3p4/3P4/5P2/PP3P1P/6K1 w - - 0 1',
                orientation: 'w',
                isSkeletonSlide: true,
                headline: 'Esqueleto básico: aislado, doblados y retrasado',
                explanation:
                  'Las piezas van y vienen, pero los peones nunca retroceden: forman el terreno permanente de la partida. En este esqueleto ves los tres defectos clásicos de un vistazo: el peón blanco de d4 está aislado (sin vecinos en c ni en e que lo defiendan), los peones de f2 y f3 están doblados en la misma columna (se estorban y no se protegen entre sí) y el peón negro de c6 está retrasado (no puede avanzar a c5 porque el peón blanco de d4 controla esa casilla).',
                tip: 'Nombrar bien es ver bien: cada debilidad te señala qué columna abrir para tus torres y qué casilla bloquear con un caballo.',
                zoneSquares: [
                  { square: 'c2', tone: 'blue' },
                  { square: 'c3', tone: 'blue' },
                  { square: 'c4', tone: 'blue' },
                  { square: 'c5', tone: 'blue' },
                  { square: 'c6', tone: 'blue' },
                  { square: 'e2', tone: 'purple' },
                  { square: 'e3', tone: 'purple' },
                  { square: 'e4', tone: 'purple' },
                  { square: 'e5', tone: 'purple' },
                  { square: 'e6', tone: 'purple' },
                ],
                highlightSquares: [
                  { square: 'd4', brush: 'red' },
                  { square: 'f2', brush: 'yellow' },
                  { square: 'f3', brush: 'yellow' },
                  { square: 'c6', brush: 'red' },
                  { square: 'c5', brush: 'green' },
                ],
                arrows: [
                  { from: 'd4', to: 'c5', brush: 'green' },
                  { from: 'c6', to: 'c5', brush: 'red' },
                ],
              },
              {
                fen: 'r2q1rk1/pb1nbppp/1pp1pn2/3p4/3P4/1P1BPN2/PBPN1PPP/2RQ1RK1 w - - 2 10',
                orientation: 'w',
                headline: 'Puesto avanzado, alfil malo y columnas en acción',
                explanation:
                  'Los peones son el arnés sobre el que juegan todas tus piezas. Aquí el peón de d4 sostiene la casilla e5, un puesto avanzado donde ningún peón negro de la columna d o f puede echar a un caballo blanco. Mientras tanto, el alfil negro de b7 choca contra su propia cadena c6-d5 y el caballo blanco en e5 domina el centro apoyado por la columna c y los alfiles.',
                tip: 'Conserva las piezas que disfrutan tus casillas fuertes (como el caballo hacia e5) y no liberes al alfil malo del rival con cambios innecesarios.',
                zoneSquares: [
                  { square: 'c2', tone: 'blue' },
                  { square: 'c3', tone: 'blue' },
                  { square: 'c4', tone: 'blue' },
                  { square: 'c5', tone: 'blue' },
                  { square: 'c6', tone: 'blue' },
                ],
                highlightSquares: [
                  { square: 'e5', brush: 'green' },
                  { square: 'd4', brush: 'yellow' },
                  { square: 'c6', brush: 'red' },
                  { square: 'b7', brush: 'red' },
                ],
                arrows: [
                  { from: 'f3', to: 'e5', brush: 'green' },
                  { from: 'c2', to: 'c4', brush: 'blue' },
                ],
                demoMoves: [
                  {
                    uci: 'f3e5',
                    caption:
                      '10.Ce5! El caballo ocupa el puesto avanzado sostenido por d4. Ningún peón negro puede expulsarlo.',
                    arrows: [
                      { from: 'e5', to: 'd7', brush: 'green' },
                      { from: 'e5', to: 'f7', brush: 'green' },
                    ],
                    highlightSquares: [
                      { square: 'e5', brush: 'green' },
                      { square: 'd4', brush: 'yellow' },
                    ],
                  },
                  {
                    uci: 'd7e5',
                    caption:
                      '10...Cxe5. Si las negras eliminan el caballo, aceptan transformar la estructura a favor de las blancas.',
                    arrows: [{ from: 'd4', to: 'e5', brush: 'blue' }],
                    highlightSquares: [{ square: 'e5', brush: 'yellow' }],
                  },
                  {
                    uci: 'd4e5',
                    caption:
                      '11.dxe5! El peón gana espacio, echa al caballo de f6 y abre la gran diagonal del alfil de b2 hacia el rey negro.',
                    arrows: [
                      { from: 'e5', to: 'f6', brush: 'red' },
                      { from: 'b2', to: 'g7', brush: 'green' },
                    ],
                    highlightSquares: [
                      { square: 'e5', brush: 'green' },
                      { square: 'b2', brush: 'blue' },
                    ],
                  },
                  {
                    uci: 'f6d7',
                    caption:
                      '11...Cd7. Las negras se ven obligadas a replegarse y su alfil de b7 sigue chocando contra sus propios peones c6-d5.',
                    arrows: [{ from: 'd1', to: 'h5', brush: 'blue' }],
                    highlightSquares: [{ square: 'b7', brush: 'red' }],
                  },
                ],
              },
              {
                fen: 'r1bq1rk1/1p2bppp/p1n1pn2/6B1/2BP4/2N2N2/PP3PPP/R2QR1K1 w - - 0 12',
                orientation: 'w',
                headline: 'Las 3 preguntas ante cualquier posición',
                explanation:
                  'Cuando no haya táctica inmediata, hazte siempre tres preguntas sobre los peones: 1) ¿Dónde están las debilidades? Aquí el peón blanco de d4 está aislado y d5 es la casilla de bloqueo negra. 2) ¿Cuál es la ruptura? Las blancas preparan d4-d5 para abrir líneas. 3) ¿Qué final me conviene? Sin damas el peón de d4 sufriría, así que las blancas evitan cambios masivos y concentran sus piezas hacia el centro y el rey negro.',
                tip: 'Error típico de club: cambiar piezas alegremente cuando tienes una debilidad estructural como el peón aislado. Si el final te perjudica, mantén piezas en el tablero y ataca.',
                zoneSquares: [
                  { square: 'd4', tone: 'yellow' },
                  { square: 'd5', tone: 'red' },
                  { square: 'e5', tone: 'green' },
                ],
                highlightSquares: [
                  { square: 'd4', brush: 'yellow' },
                  { square: 'd5', brush: 'red' },
                  { square: 'e5', brush: 'green' },
                ],
                arrows: [
                  { from: 'a1', to: 'c1', brush: 'blue' },
                  { from: 'd4', to: 'd5', brush: 'blue' },
                ],
                demoMoves: [
                  {
                    uci: 'a1c1',
                    caption:
                      '12.Tc1. Primera regla al responder las 3 preguntas: activa todas tus piezas en las columnas semiabiertas c y e antes de romper.',
                    arrows: [{ from: 'c1', to: 'c6', brush: 'blue' }],
                    highlightSquares: [{ square: 'c1', brush: 'green' }],
                  },
                  {
                    uci: 'b7b5',
                    caption:
                      '12...b5. Las negras ganan espacio para sacar su alfil a b7 y vigilar la casilla de bloqueo d5.',
                    arrows: [{ from: 'c8', to: 'b7', brush: 'yellow' }],
                    highlightSquares: [{ square: 'b5', brush: 'yellow' }],
                  },
                  {
                    uci: 'c4d3',
                    caption:
                      '13.Ad3. El alfil se recoloca apuntando a h7, lejos de cambios gratuitos y apoyando un ataque al flanco de rey.',
                    arrows: [{ from: 'd3', to: 'h7', brush: 'green' }],
                    highlightSquares: [
                      { square: 'd3', brush: 'green' },
                      { square: 'h7', brush: 'red' },
                    ],
                  },
                  {
                    uci: 'c8b7',
                    caption:
                      '13...Ab7. Ambos planes están claros: las blancas preparan Ab1-Dd3 o Ce5/d5; las negras buscan instalar un caballo en d5 y cambiar piezas.',
                    arrows: [{ from: 'd1', to: 'e2', brush: 'blue' }],
                    highlightSquares: [{ square: 'd5', brush: 'red' }],
                  },
                ],
              },
            ],
          },
          {
            id: 'pawn-s1-p1',
            sectionId: 'pawn-s1',
            kind: 'practice',
            title: 'Práctica: Lectura de debilidades, puestos y rupturas',
            subtitle:
              '3 posiciones completas con todas las piezas para aplicar las bases estructurales',
            exercises: [
              {
                id: 'pawn-s1-p1-e1',
                fen: 'rn1qkb1r/1ppbnppp/p3p3/3pP3/3P4/3B1N2/PPP2PPP/RNBQ1RK1 b kq - 3 6',
                orientation: 'b',
                prompt:
                  'Las blancas tienen la cadena d4-e5 y miran tu flanco de rey. ¿Cuál es la ruptura temática para atacar la base de su cadena y abrir tu juego?',
                steps: [
                  {
                    acceptedUcis: ['c7c5'],
                    opponentReplyUci: 'c2c3',
                    praise:
                      '¡Exacto! 6...c5 ataca directamente la base d4 de la cadena blanca. La cabeza e5 está bien defendida, pero si cae la base d4, toda la cadena se derrumba.',
                    commonMistakes: {
                      f7f6: '7...f6 tan pronto debilita tu diagonal e8-h5 antes de enrocar. Primero se golpea la base d4 con ...c5.',
                      b8c6: 'Sacar el caballo a c6 delante del peón de c7 bloquea tu propia ruptura ...c5 durante toda la partida.',
                    },
                    whyNotHint:
                      'En una cadena de peones se ataca primero la base (d4) con el peón de alfil dama antes de taparlo con el caballo.',
                    hintArrow: { from: 'c7', to: 'c5', brush: 'green' },
                    highlightSquares: [
                      { square: 'd4', brush: 'red' },
                      { square: 'c5', brush: 'green' },
                    ],
                  },
                  {
                    acceptedUcis: ['b8c6', 'e7c6', 'd8b6'],
                    praise:
                      '¡Muy bien! Ahora que el peón de c7 ya avanzó a c5, desarrollas una pieza sumando presión real sobre la base d4.',
                    commonMistakes: {
                      c5c4: 'Cerrar con ...c4 libera toda la presión sobre d4 y deja a las blancas manos libres para atacar tu rey.',
                    },
                    whyNotHint:
                      'Mantén la tensión sobre d4 y suma piezas (caballo a c6 o dama a b6) contra la base blanca.',
                    hintArrow: { from: 'b8', to: 'c6', brush: 'green' },
                    highlightSquares: [{ square: 'd4', brush: 'red' }],
                  },
                ],
              },
              {
                id: 'pawn-s1-p1-e2',
                fen: 'r1bqrbk1/pp1n1ppp/2p1pn2/3p4/2PP4/1P1BPN2/PB1N1PPP/R2Q1RK1 w - - 3 10',
                orientation: 'w',
                prompt:
                  'Tu peón de d4 controla un puesto avanzado en e5 y las negras acaban de jugar ...Af8 dejando pasivas sus piezas. Instala tu caballo en el puesto avanzado y consolídalo.',
                steps: [
                  {
                    acceptedUcis: ['f3e5'],
                    opponentReplyUci: 'd7e5',
                    praise:
                      '¡Ce5! Ocupas la casilla fuerte sostenida por d4; ningún peón negro puede expulsar tu caballo, así que las negras se ven forzadas a cambiarlo.',
                    commonMistakes: {
                      c4d5: 'Cambiar en d5 ahora regala a las negras la columna e y libera su alfil de c8 sin necesidad.',
                    },
                    whyNotHint:
                      'Lleva el caballo de f3 a la casilla central fuerte que defiende tu peón de d4.',
                    hintArrow: { from: 'f3', to: 'e5', brush: 'green' },
                    highlightSquares: [
                      { square: 'e5', brush: 'green' },
                      { square: 'd4', brush: 'yellow' },
                    ],
                  },
                  {
                    acceptedUcis: ['d4e5'],
                    praise:
                      '¡Perfecto! 11.dxe5 expulsa al caballo de f6, gana espacio en el flanco de rey y abre la diagonal de tu alfil de b2 directo hacia el enroque negro.',
                    commonMistakes: {
                      c4d5: 'Capturar en d5 como jugada intermedia deja pasar el momento de recapturar en e5 ganando tiempo sobre Cf6.',
                    },
                    whyNotHint:
                      'Recaptura el caballo de e5 con el peón para ganar espacio y desalojar al caballo de f6.',
                    hintArrow: { from: 'd4', to: 'e5', brush: 'green' },
                    highlightSquares: [
                      { square: 'e5', brush: 'green' },
                      { square: 'f6', brush: 'red' },
                    ],
                  },
                ],
              },
              {
                id: 'pawn-s1-p1-e3',
                fen: '2r2rk1/p4ppp/2p1pn2/3b4/8/2N1BN2/PPP2PPP/2RR2K1 w - - 0 1',
                orientation: 'w',
                prompt:
                  'Las negras tienen 4 islas de peones rotas (a7, c6, e6 y g7-h7) frente a tus 2 islas sanas. Elimina el alfil central negro para dañar aún más su estructura y explotar sus peones aislados.',
                steps: [
                  {
                    acceptedUcis: ['c3d5'],
                    opponentReplyUci: 'c6d5',
                    praise:
                      '¡Cxd5! Fuerzas a las negras a recapturar dejando el peón de a7 completamente aislado y la columna c abierta para tus torres.',
                    commonMistakes: {
                      e3a7: 'Comer en a7 directamente permite ...Ta8 atrapando o molestando al alfil y dejando activo el alfil negro de d5.',
                    },
                    whyNotHint:
                      'Elimina el alfil centralizado de d5 con tu caballo de c3 para aislar todavía más los peones negros del flanco de dama.',
                    hintArrow: { from: 'c3', to: 'd5', brush: 'green' },
                    highlightSquares: [
                      { square: 'd5', brush: 'yellow' },
                      { square: 'a7', brush: 'red' },
                    ],
                  },
                  {
                    acceptedUcis: ['e3a7'],
                    praise:
                      '¡Excelente! Ahora Axa7 cobra la isla solitaria de a7 con total seguridad: las piezas blancas coordinan sobre la columna c abierta y el peón de más decide el final.',
                    commonMistakes: {
                      f3e5: 'Saltar con el caballo deja escapar la captura directa del peón indefenso de a7 con tu alfil.',
                    },
                    whyNotHint:
                      'El peón aislado de a7 ha quedado indefenso: cóbralo con tu alfil de casillas negras.',
                    hintArrow: { from: 'e3', to: 'a7', brush: 'green' },
                    highlightSquares: [{ square: 'a7', brush: 'red' }],
                  },
                ],
              },
            ],
          },
        ],
      },

      // ---------------------------------------------------------------------
      // SECCIÓN 2 · Transformaciones de estructuras y cómo mandan en el final
      // ---------------------------------------------------------------------
      {
        id: 'pawn-s2',
        number: 2,
        chapterNumber: 1,
        title: 'Transformaciones de estructuras y el final',
        summary:
          'Descubre cómo una sola palanca transforma una estructura en otra completamente distinta y por qué el peón pasado protegido, la mayoría alejada y las debilidades fijas deciden el final desde el medio juego.',
        lessons: [
          {
            id: 'pawn-s2-t1',
            sectionId: 'pawn-s2',
            kind: 'theory',
            title: 'Teoría: Transformaciones, pasado protegido y final',
            subtitle:
              'De la cadena cerrada al centro expuesto, del peón pasado protegido a la minoría en el final',
            theorySteps: [
              {
                fen: '6k1/pp4pp/8/3pP3/3P4/8/PPP3PP/6K1 w - - 0 1',
                orientation: 'w',
                isSkeletonSlide: true,
                headline: 'Esqueleto de final: pasado protegido y mayoría alejada',
                explanation:
                  'En el final mandan dos joyas estructurales que debes reconocer a primera vista. Primero, el peón blanco de e5 es un peón pasado protegido: ningún peón negro puede detenerlo en su columna ni en las vecinas y lo defiende d4, así que el rey negro queda atado a vigilarlo. Segundo, en el flanco de dama las blancas tienen mayoría alejada (a2-b2-c2 contra a7-b7): avanzando primero el peón candidato (c2, que no tiene rival enfrente) crean un pasado lejano que distrae al rey enemigo.',
                tip: 'Un peón pasado protegido vale oro en los finales de reyes y de piezas menores porque se defiende solo y libera a tu rey para invadir el otro flanco.',
                zoneSquares: [
                  { square: 'a2', tone: 'green' },
                  { square: 'b2', tone: 'green' },
                  { square: 'c2', tone: 'green' },
                  { square: 'a3', tone: 'green' },
                  { square: 'b3', tone: 'green' },
                  { square: 'c3', tone: 'green' },
                  { square: 'e5', tone: 'blue' },
                  { square: 'e6', tone: 'blue' },
                  { square: 'e7', tone: 'blue' },
                  { square: 'e8', tone: 'blue' },
                ],
                highlightSquares: [
                  { square: 'e5', brush: 'green' },
                  { square: 'd4', brush: 'yellow' },
                  { square: 'c2', brush: 'blue' },
                ],
                arrows: [
                  { from: 'e5', to: 'e6', brush: 'green' },
                  { from: 'd4', to: 'e5', brush: 'yellow' },
                  { from: 'c2', to: 'c4', brush: 'blue' },
                ],
              },
              {
                fen: 'r1b1kb1r/pp3ppp/1qn1p2n/2ppP3/3P4/P1P2N2/1P3PPP/RNBQKB1R w KQkq - 1 7',
                orientation: 'w',
                headline: 'Transformación en vivo: la palanca b4 en la Francesa',
                explanation:
                  'Las estructuras no son eternas: cada ruptura transforma una historia en otra. Aquí las blancas prepararon 6.a3 para evitar ...Db4+ y lanzan la palanca 7.b4. Cuando las negras capturan 7...cxd4 8.cxd4, la vieja cadena cerrada cambia de rostro: el peón de d4 ya no tiene apoyo del peón de c3, la casilla c3 queda vacía como objetivo y el caballo negro salta a f5 atacando directamente d4.',
                tip: 'Antes de capturar un peón o lanzar una palanca, imagina la estructura nueva que quedará y aplícale las 3 preguntas: ¿quién hereda la debilidad?',
                zoneSquares: [
                  { square: 'c3', tone: 'red' },
                  { square: 'c4', tone: 'red' },
                  { square: 'c5', tone: 'red' },
                ],
                highlightSquares: [
                  { square: 'b4', brush: 'blue' },
                  { square: 'd4', brush: 'yellow' },
                  { square: 'c3', brush: 'red' },
                  { square: 'f5', brush: 'green' },
                ],
                arrows: [
                  { from: 'b2', to: 'b4', brush: 'blue' },
                  { from: 'h6', to: 'f5', brush: 'yellow' },
                ],
                demoMoves: [
                  {
                    uci: 'b2b4',
                    caption:
                      '7.b4! La palanca desafía el peón de c5 y obliga a transformar la cadena.',
                    arrows: [{ from: 'b4', to: 'c5', brush: 'blue' }],
                    highlightSquares: [
                      { square: 'b4', brush: 'blue' },
                      { square: 'c5', brush: 'yellow' },
                    ],
                  },
                  {
                    uci: 'c5d4',
                    caption:
                      '7...cxd4. Las negras aceptan el cambio estructural: desaparece su atacante de c5, pero el peón blanco de c3 también desaparecerá.',
                    arrows: [{ from: 'c3', to: 'd4', brush: 'yellow' }],
                    highlightSquares: [{ square: 'd4', brush: 'yellow' }],
                  },
                  {
                    uci: 'c3d4',
                    caption:
                      '8.cxd4. ¡Nueva estructura! El peón de d4 ahora solo lo defienden piezas y c3 quedó como agujero en campo blanco.',
                    arrows: [{ from: 'h6', to: 'f5', brush: 'red' }],
                    highlightSquares: [
                      { square: 'd4', brush: 'red' },
                      { square: 'c3', brush: 'red' },
                    ],
                  },
                  {
                    uci: 'h6f5',
                    caption:
                      '8...Cf5! El caballo ocupa su puesto natural atacando d4 y presionando el centro transformado.',
                    arrows: [{ from: 'f5', to: 'd4', brush: 'red' }],
                    highlightSquares: [
                      { square: 'f5', brush: 'green' },
                      { square: 'd4', brush: 'red' },
                    ],
                  },
                ],
              },
              {
                fen: '2r5/1p2kppp/p1p5/3p4/PP1P4/4P3/5PPP/1R4K1 w - - 0 1',
                orientation: 'w',
                headline: 'Cómo la estructura manda en el final: ataque de minoría',
                explanation:
                  'Cuando las damas y las piezas menores desaparecen, la estructura pasa al primer plano. En este final de torres tipo Carlsbad, las blancas tienen minoría en el flanco de dama (a4-b4 contra a6-b7-c6). No buscan crear un peón pasado, sino romper con b5 para fabricar una debilidad permanente en b5, c6 o d5 que la torre en b1 cobrará de inmediato.',
                tip: 'La tercera pregunta (¿qué final me conviene?) se contesta en la jugada 15, no en la 40: busca cambios solo si el final estructural te favorece.',
                zoneSquares: [
                  { square: 'b1', tone: 'blue' },
                  { square: 'b4', tone: 'blue' },
                  { square: 'b5', tone: 'blue' },
                  { square: 'b6', tone: 'blue' },
                  { square: 'b7', tone: 'blue' },
                ],
                highlightSquares: [
                  { square: 'b4', brush: 'yellow' },
                  { square: 'c6', brush: 'red' },
                  { square: 'd5', brush: 'red' },
                ],
                arrows: [
                  { from: 'b4', to: 'b5', brush: 'blue' },
                  { from: 'b1', to: 'b5', brush: 'green' },
                ],
                demoMoves: [
                  {
                    uci: 'b4b5',
                    caption:
                      '1.b5! La palanca apoyada por a4 obliga a las negras a descomponer su estructura del flanco de dama.',
                    arrows: [
                      { from: 'b5', to: 'a6', brush: 'blue' },
                      { from: 'b5', to: 'c6', brush: 'blue' },
                    ],
                    highlightSquares: [{ square: 'b5', brush: 'blue' }],
                  },
                  {
                    uci: 'a6b5',
                    caption:
                      '1...axb5. Las negras intentan mantener el peón de c6 defendiendo d5 un turno más.',
                    arrows: [{ from: 'a4', to: 'b5', brush: 'green' }],
                    highlightSquares: [{ square: 'b5', brush: 'yellow' }],
                  },
                  {
                    uci: 'a4b5',
                    caption:
                      '2.axb5. Renueva la amenaza bxc6, que aislaría d5 y abriría la columna b.',
                    arrows: [{ from: 'b5', to: 'c6', brush: 'blue' }],
                    highlightSquares: [{ square: 'c6', brush: 'red' }],
                  },
                  {
                    uci: 'c6b5',
                    caption:
                      '2...cxb5? Error típico de club: en el final sin piezas menores que sostengan b5, este peón cae al instante.',
                    arrows: [{ from: 'b1', to: 'b5', brush: 'green' }],
                    highlightSquares: [
                      { square: 'b5', brush: 'red' },
                      { square: 'd5', brush: 'red' },
                    ],
                  },
                  {
                    uci: 'b1b5',
                    caption:
                      '3.Txb5! La torre captura el peón débil y ataca b7 y d5 a la vez. La minoría ha ganado el final.',
                    arrows: [
                      { from: 'b5', to: 'b7', brush: 'green' },
                      { from: 'b5', to: 'd5', brush: 'green' },
                    ],
                    highlightSquares: [
                      { square: 'b7', brush: 'red' },
                      { square: 'd5', brush: 'red' },
                    ],
                  },
                ],
              },
            ],
          },
          {
            id: 'pawn-s2-p1',
            sectionId: 'pawn-s2',
            kind: 'practice',
            title: 'Práctica: Transformar bien y elegir el final ganador',
            subtitle:
              '3 ejercicios con piezas completas sobre rupturas transformadoras, simplificación y mayoría alejada',
            exercises: [
              {
                id: 'pawn-s2-p1-e1',
                fen: 'r1bq1rk1/pp2bppp/2n1p1n1/2ppP3/3P4/2PBBN2/PP3PPP/RN1QR1K1 b - - 10 9',
                orientation: 'b',
                prompt:
                  'Las blancas han reforzado su cadena con c3 y e5. Ahora que tu rey ya enrocó y tu torre está en f8, lanza la segunda ruptura típica de la Francesa para transformar el centro.',
                steps: [
                  {
                    acceptedUcis: ['f7f6'],
                    opponentReplyUci: 'e5f6',
                    praise:
                      '¡9...f6! Atacas la cabeza e5 de la cadena con la torre en f8 lista detrás. La estructura cerrada se transforma en juego abierto para tus piezas.',
                    commonMistakes: {
                      c5c4: '9...c4 cierra el centro y te quita toda presión sobre d4 y e5, regalando a las blancas el ataque sobre tu rey.',
                    },
                    whyNotHint:
                      'Golpea la cabeza de la cadena blanca (e5) usando tu peón de f7 con la torre de f8 detrás.',
                    hintArrow: { from: 'f7', to: 'f6', brush: 'green' },
                    highlightSquares: [
                      { square: 'e5', brush: 'red' },
                      { square: 'f6', brush: 'green' },
                    ],
                  },
                  {
                    acceptedUcis: ['f8f6', 'e7f6', 'g7f6'],
                    praise:
                      '¡Bien transformado! Recapturas en f6 abriendo líneas activas y destruyendo la cuña blanca de e5.',
                    commonMistakes: {
                      c5d4: 'Antes de tocar d4, recupera el peón en f6 manteniendo la iniciativa.',
                    },
                    whyNotHint:
                      'Recaptura el peón blanco de f6 para activar tu torre o alfil en la columna f.',
                    hintArrow: { from: 'f8', to: 'f6', brush: 'green' },
                    highlightSquares: [{ square: 'f6', brush: 'green' }],
                  },
                ],
              },
              {
                id: 'pawn-s2-p1-e2',
                fen: '3r2k1/pp1b2pp/2p3q1/3pP3/3P4/2PQ1N2/PP4PP/4R1K1 w - - 0 1',
                orientation: 'w',
                prompt:
                  'Tienes un peón pasado protegido en e5 y un buen caballo frente al alfil malo negro de d7 (encerrado tras c6 y d5). ¿Qué simplificación te lleva directo a un final ganado?',
                steps: [
                  {
                    acceptedUcis: ['d3g6'],
                    opponentReplyUci: 'h7g6',
                    praise:
                      '¡Dxg6! Al cambiar damas eliminas todo contrajuego negro, doblas sus peones en la columna g y dejas intactas tus dos ventajas permanentes: el pasado protegido en e5 y el caballo contra el alfil malo.',
                    commonMistakes: {
                      d3e3: 'Rechazar el cambio de damas deja a la dama negra activa mientras tu estructura pide simplificar al final.',
                    },
                    whyNotHint:
                      'Aplica la tercera pregunta: el final sin damas es aplastante para ti. Cambia damas en g6.',
                    hintArrow: { from: 'd3', to: 'g6', brush: 'green' },
                    highlightSquares: [
                      { square: 'e5', brush: 'green' },
                      { square: 'd7', brush: 'red' },
                    ],
                  },
                  {
                    acceptedUcis: ['e5e6', 'f3g5'],
                    praise:
                      '¡Imparable! Empujas tu ventaja estructural de inmediato y las piezas negras quedan totalmente atadas.',
                    commonMistakes: {
                      h2h3: 'Es demasiado lento: ya puedes avanzar tu pasado protegido e6 atacando el alfil o activar el caballo a g5.',
                    },
                    whyNotHint:
                      'Aprovecha el cambio de damas avanzando el peón pasado a e6 (atacando el alfil de d7) o saltando con el caballo a g5.',
                    hintArrow: { from: 'e5', to: 'e6', brush: 'green' },
                    highlightSquares: [
                      { square: 'e6', brush: 'green' },
                      { square: 'd7', brush: 'red' },
                    ],
                  },
                ],
              },
              {
                id: 'pawn-s2-p1-e3',
                fen: '3r2k1/pp3ppp/4pn2/3p4/8/4PN1P/PPP2PP1/2R3K1 w - - 0 1',
                orientation: 'w',
                prompt:
                  'En este final de torre y caballo tienes una mayoría alejada de 3 contra 2 en el flanco de dama (a2-b2-c2 contra a7-b7). Ponla en marcha avanzando el peón candidato correcto.',
                steps: [
                  {
                    acceptedUcis: ['c2c4'],
                    opponentReplyUci: 'd5c4',
                    praise:
                      '¡c4! Siempre se empieza avanzando el peón candidato, el que no tiene peón rival enfrente, para forzar el paso y activar la torre en la columna c.',
                    commonMistakes: {
                      b2b4: 'Avanzar b4 antes que c4 deja el peón de c2 retrasado y facilita que las negras bloqueen tus peones.',
                      a2a4: 'Empujar el peón lateral primero frena tu propia mayoría; el candidato libre es el de c2.',
                    },
                    whyNotHint:
                      'Identifica el peón de tu mayoría que no tiene ningún peón negro delante en su columna (el candidato) y avánzalo dos pasos.',
                    hintArrow: { from: 'c2', to: 'c4', brush: 'green' },
                    highlightSquares: [
                      { square: 'c2', brush: 'yellow' },
                      { square: 'c4', brush: 'green' },
                    ],
                  },
                  {
                    acceptedUcis: ['c1c4'],
                    praise:
                      '¡Txc4! Tu torre entra activa en cuarta fila y tus peones de a2 y b2 están listos para crear un peón pasado alejado sin obstáculos.',
                    commonMistakes: {
                      g1f1: 'Recupera primero el peón de c4 con tu torre para mantener la igualdad material y la iniciativa.',
                    },
                    whyNotHint:
                      'Recaptura el peón en c4 con la torre para mantener la columna y tu mayoría sana.',
                    hintArrow: { from: 'c1', to: 'c4', brush: 'green' },
                    highlightSquares: [{ square: 'c4', brush: 'green' }],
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
  // CAPÍTULO 2 · ESTRUCTURAS CENTRALES Y CLÁSICAS (1–6)
  // =========================================================================
  {
    number: 2,
    title: 'Estructuras centrales y clásicas (1–6)',
    levelLabel: 'Intermedio',
    accentColor: '#2563EB',
    bannerGradient: 'from-[#1D4ED8] to-[#3B82F6]',
    sections: [
      // ---------------------------------------------------------------------
      // SECCIÓN 3 · Centro cerrado y cadenas de peones (Francesa e India de Rey)
      // ---------------------------------------------------------------------
      {
        id: 'pawn-s3',
        number: 3,
        chapterNumber: 2,
        title: 'Centro cerrado y cadenas de peones (Francesa e India de Rey)',
        summary:
          'Domina la lucha de cadenas bloqueadas en la Defensa Francesa y la India de Rey: atacar la base, preparar rupturas con piezas detrás y ganar la carrera en flancos opuestos.',
        lessons: [
          {
            id: 'pawn-s3-t1',
            sectionId: 'pawn-s3',
            kind: 'theory',
            title: 'Teoría: Esqueleto de cadena cerrada y carrera de flancos',
            subtitle:
              'La cadena francesa e5-d4 y la carrera c5 contra ...f5 en la India de Rey clásica',
            theorySteps: [
              {
                fen: '6k1/ppp2ppp/4p3/3pP3/3P4/2P5/PP3PPP/6K1 w - - 0 1',
                orientation: 'w',
                isSkeletonSlide: true,
                headline: 'Esqueleto: la cadena cerrada e5-d4 contra d5-e6',
                explanation:
                  'En el centro cerrado la cadena parte el tablero en dos. La cuña blanca e5-d4 da espacio hacia el flanco de rey (donde las blancas refuerzan con f4), mientras las negras atacan la base d4 con ...c5 y la cabeza e5 con ...f6. Si la base d4 cae, cae toda la cadena. Fíjate en c4 y e4 (en rojo): son agujeros del campo blanco sostenidos por d5 donde un caballo negro puede instalarse.',
                tip: 'Regla de oro de las cadenas: ataca siempre la base (el peón que ningún peón defiende) y coloca tus torres detrás del peón que va a romper.',
                zoneSquares: [
                  { square: 'c3', tone: 'blue' },
                  { square: 'c4', tone: 'blue' },
                  { square: 'c5', tone: 'blue' },
                  { square: 'c6', tone: 'blue' },
                  { square: 'c7', tone: 'blue' },
                  { square: 'f2', tone: 'purple' },
                  { square: 'f3', tone: 'purple' },
                  { square: 'f4', tone: 'purple' },
                  { square: 'f5', tone: 'purple' },
                  { square: 'f6', tone: 'purple' },
                ],
                highlightSquares: [
                  { square: 'd4', brush: 'yellow' },
                  { square: 'e5', brush: 'yellow' },
                  { square: 'd5', brush: 'yellow' },
                  { square: 'e6', brush: 'yellow' },
                  { square: 'c4', brush: 'red' },
                  { square: 'e4', brush: 'red' },
                ],
                arrows: [
                  { from: 'f2', to: 'f4', brush: 'blue' },
                  { from: 'c7', to: 'c5', brush: 'red' },
                  { from: 'f7', to: 'f6', brush: 'yellow' },
                ],
              },
              {
                fen: 'r1bq1rk1/pppnn1bp/3p4/3Pp1p1/2P1Pp2/2N2P2/PP2BBPP/R2QNRK1 w - - 0 13',
                orientation: 'w',
                headline: 'Plan modelo en la India de Rey: carrera c5 contra ...g5',
                explanation:
                  'En la India de Rey la historia es idéntica pero invertida: la cadena blanca c4-d5 apunta al flanco de dama y la negra d6-e5 al flanco de rey. Tras 10...f5 11.f3 f4 12.Af2 g5, el centro está sellado. Las blancas ponen la torre detrás del peón de ruptura (13.Tc1) para lanzar 14.c5 contra la base d6; las negras acumulan caballos y peones contra el rey blanco. Conserva tu alfil de casillas negras si ataca d6 y evita cambiar el alfil malo negro de g7 gratis.',
                tip: 'Errores de club: romper con c5 sin la torre en c1 detrás, o cerrar el centro y ponerse a jugar en el flanco donde manda el rival. En la India de Rey la carrera es a muerte: cada tiempo cuenta.',
                zoneSquares: [
                  { square: 'c1', tone: 'blue' },
                  { square: 'c4', tone: 'blue' },
                  { square: 'c5', tone: 'blue' },
                  { square: 'c6', tone: 'blue' },
                  { square: 'g5', tone: 'red' },
                  { square: 'f4', tone: 'red' },
                ],
                highlightSquares: [
                  { square: 'd5', brush: 'yellow' },
                  { square: 'd6', brush: 'red' },
                  { square: 'c5', brush: 'green' },
                  { square: 'g7', brush: 'red' },
                ],
                arrows: [
                  { from: 'a1', to: 'c1', brush: 'blue' },
                  { from: 'c4', to: 'c5', brush: 'blue' },
                  { from: 'e7', to: 'g6', brush: 'yellow' },
                ],
                demoMoves: [
                  {
                    uci: 'a1c1',
                    caption:
                      '13.Tc1! Antes de empujar c5, la torre se coloca detrás del peón de ruptura para cobrar la columna c en cuanto se abra.',
                    arrows: [{ from: 'c4', to: 'c5', brush: 'blue' }],
                    highlightSquares: [
                      { square: 'c1', brush: 'green' },
                      { square: 'd6', brush: 'red' },
                    ],
                  },
                  {
                    uci: 'e7g6',
                    caption:
                      '13...Cg6. El caballo se suma a la avalancha en el flanco de rey mirando f4 y h4; ninguna pieza negra se queda ociosa.',
                    arrows: [{ from: 'g6', to: 'h4', brush: 'red' }],
                    highlightSquares: [{ square: 'g6', brush: 'yellow' }],
                  },
                  {
                    uci: 'c4c5',
                    caption:
                      '14.c5! La ruptura blanca golpea la base d6. Si ...dxc5, el peón de d5 se convierte en pasado protegido; si dejan cxd6, su flanco de dama se desmorona.',
                    arrows: [{ from: 'c5', to: 'd6', brush: 'blue' }],
                    highlightSquares: [
                      { square: 'c5', brush: 'green' },
                      { square: 'd6', brush: 'red' },
                    ],
                  },
                  {
                    uci: 'd7c5',
                    caption:
                      '14...Cxc5. Defensa activa: el caballo bloquea la columna c y ataca e4, pero 15.b4 lo desalojará ganando todavía más espacio.',
                    arrows: [{ from: 'b2', to: 'b4', brush: 'blue' }],
                    highlightSquares: [{ square: 'c5', brush: 'yellow' }],
                  },
                ],
              },
              {
                fen: 'r1b1kb1r/pp3ppp/1qn1p2n/2ppP3/3P4/1PP2N2/P3BPPP/RNBQK2R b KQkq - 0 7',
                orientation: 'b',
                headline: 'En la Francesa: acumular piezas contra la base d4',
                explanation:
                  'En la Defensa Francesa del Avance las negras ya golpearon con ...c5. Ahora transforman la base capturando en d4 y llevando el caballo a f5 para atacar d4 tres veces (Cc6, Db6 y Cf5). Las blancas deben sostener d4 sin perder coordinación y, si el ataque negro se frena, aprovechar su ventaja de espacio y la cuña e5 en el final.',
                tip: 'En los finales de cadenas cerradas, el alfil encerrado tras sus propios peones (como el de c8 en la Francesa) sufre mucho. Cámbialo si puedes o activa tus caballos contra la base.',
                zoneSquares: [
                  { square: 'd4', tone: 'red' },
                  { square: 'c5', tone: 'yellow' },
                  { square: 'f5', tone: 'green' },
                ],
                highlightSquares: [
                  { square: 'd4', brush: 'red' },
                  { square: 'f5', brush: 'green' },
                  { square: 'c8', brush: 'red' },
                ],
                arrows: [
                  { from: 'c5', to: 'd4', brush: 'yellow' },
                  { from: 'h6', to: 'f5', brush: 'green' },
                ],
                demoMoves: [
                  {
                    uci: 'c5d4',
                    caption:
                      '7...cxd4. Al capturar en d4, las negras abren la columna c y dejan el peón de d4 sin apoyo lateral de peones.',
                    arrows: [{ from: 'c3', to: 'd4', brush: 'blue' }],
                    highlightSquares: [{ square: 'd4', brush: 'red' }],
                  },
                  {
                    uci: 'c3d4',
                    caption:
                      '8.cxd4. El peón de d4 sigue en pie, pero ahora depende por completo de la defensa de piezas blancas.',
                    arrows: [{ from: 'h6', to: 'f5', brush: 'green' }],
                    highlightSquares: [{ square: 'd4', brush: 'red' }],
                  },
                  {
                    uci: 'h6f5',
                    caption:
                      '8...Cf5! El caballo ataca d4 sumándose a Cc6 y Db6: tres atacantes negros contra la base blanca.',
                    arrows: [
                      { from: 'f5', to: 'd4', brush: 'green' },
                      { from: 'c6', to: 'd4', brush: 'green' },
                    ],
                    highlightSquares: [
                      { square: 'f5', brush: 'green' },
                      { square: 'd4', brush: 'red' },
                    ],
                  },
                  {
                    uci: 'c1b2',
                    caption:
                      '9.Ab2. Las blancas defienden d4 con precisión y preparan el enroque; el siguiente paso negro será ...Ab4+ y ...f6.',
                    arrows: [{ from: 'b2', to: 'd4', brush: 'blue' }],
                    highlightSquares: [{ square: 'b2', brush: 'blue' }],
                  },
                ],
              },
            ],
          },
          {
            id: 'pawn-s3-p1',
            sectionId: 'pawn-s3',
            kind: 'practice',
            title: 'Práctica: Rupturas de cadena y manejo del centro cerrado',
            subtitle:
              '3 ejercicios con piezas completas en la India de Rey y la Defensa Francesa',
            exercises: [
              {
                id: 'pawn-s3-p1-e1',
                fen: 'r1bq2k1/pppn1rbp/3p2n1/3Pp1p1/2P1Pp2/2NN1P2/PP2BBPP/2RQ1RK1 w - - 4 15',
                orientation: 'w',
                prompt:
                  'Tus piezas ya están preparadas en el flanco de dama (Tc1, Cd3, Af2) mientras las negras avanzan ...g5. Lanza la ruptura contra la base d6 y aprovecha la respuesta negra.',
                steps: [
                  {
                    acceptedUcis: ['c4c5'],
                    opponentReplyUci: 'd6c5',
                    praise:
                      '¡15.c5! Golpeas la base de la cadena negra con la torre de c1 detrás. Las negras capturan ...dxc5 y te regalan un peón pasado protegido en d5.',
                    commonMistakes: {
                      b2b4: 'Jugar b4 ahora es demasiado lento cuando c5 ya está lista para abrir la columna c de inmediato.',
                      g2g3: 'Abrir el flanco de rey con g3 solo ayuda al ataque negro donde ellos tienen más piezas.',
                    },
                    whyNotHint:
                      'Con la torre en c1 y el caballo en d3 listos, ataca la base d6 con la ruptura temática c4-c5.',
                    hintArrow: { from: 'c4', to: 'c5', brush: 'green' },
                    highlightSquares: [
                      { square: 'c5', brush: 'green' },
                      { square: 'd6', brush: 'red' },
                    ],
                  },
                  {
                    acceptedUcis: ['d3c5', 'f2c5'],
                    praise:
                      '¡Fantástico! Recapturas en c5 dominando la columna abierta y con un poderoso peón pasado protegido en d5.',
                    commonMistakes: {
                      c3b5: 'Primero recupera el peón en c5 con pieza activa antes de dejar a las negras consolidarlo.',
                    },
                    whyNotHint:
                      'Recaptura en c5 con tu caballo de d3 o tu alfil de f2 para instalar una pieza dominante en campo enemigo.',
                    hintArrow: { from: 'd3', to: 'c5', brush: 'green' },
                    highlightSquares: [
                      { square: 'c5', brush: 'green' },
                      { square: 'd5', brush: 'yellow' },
                    ],
                  },
                ],
              },
              {
                id: 'pawn-s3-p1-e2',
                fen: 'r1bq1rk1/ppp1npbp/3p1np1/3Pp3/1PP1P3/2N2N2/P3BPPP/R1BQ1RK1 b - - 0 9',
                orientation: 'b',
                prompt:
                  'Las blancas acaban de empujar 9.b4 para correr en el flanco de dama. Despeja tu peón de f7 recolocando el caballo de f6 y lanza tu ruptura temática en el flanco de rey.',
                steps: [
                  {
                    acceptedUcis: ['f6d7', 'f6h5', 'f6e8'],
                    opponentReplyUci: 'c4c5',
                    praise:
                      '¡Muy bien! Apartar el caballo de f6 es la maniobra clave de la India de Rey para desbloquear la ruptura ...f5.',
                    commonMistakes: {
                      a7a5: 'Jugar en el flanco de dama favorece a las blancas, que tienen la cuña d5 y más espacio ahí. Tu contrajuego está en el flanco de rey con ...f5.',
                    },
                    whyNotHint:
                      'El caballo de f6 bloquea tu ruptura ...f5: retíralo a d7, h5 o e8 para preparar el contraataque.',
                    hintArrow: { from: 'f6', to: 'd7', brush: 'green' },
                    highlightSquares: [
                      { square: 'f6', brush: 'yellow' },
                      { square: 'f5', brush: 'green' },
                    ],
                  },
                  {
                    acceptedUcis: ['f7f5'],
                    praise:
                      '¡...f5! Empieza tu carrera en el flanco de rey atacando e4 y preparando ...f4 o la apertura de la columna f.',
                    commonMistakes: {
                      d6c5: 'Capturar en c5 sin necesidad da a las blancas un peón pasado protegido en d5. ¡Lanza tu propia ruptura ...f5!',
                    },
                    whyNotHint:
                      'Ahora que la columna f está libre, lanza la ruptura negra contra e4 con ...f5.',
                    hintArrow: { from: 'f7', to: 'f5', brush: 'green' },
                    highlightSquares: [
                      { square: 'f5', brush: 'green' },
                      { square: 'e4', brush: 'red' },
                    ],
                  },
                ],
              },
              {
                id: 'pawn-s3-p1-e3',
                fen: 'rn2kbnr/pp1b1ppp/1q2p3/2ppP3/3P4/2PB1N2/PP3PPP/RNBQK2R b KQkq - 4 6',
                orientation: 'b',
                prompt:
                  'En esta Francesa del Avance tu alfil de casillas claras (d7) es tu "alfil malo", encerrado tras d5 y e6, mientras el alfil blanco de d3 es muy activo. ¿Qué jugada temática resuelve ese problema de golpe?',
                steps: [
                  {
                    acceptedUcis: ['d7b5'],
                    opponentReplyUci: 'd3b5',
                    praise:
                      '¡6...Ab5! Ofreces cambiar tu alfil malo por el poderoso alfil de ataque blanco de d3. Si las blancas aceptan, resuelves el mayor defecto estructural de la Francesa.',
                    commonMistakes: {
                      c5c4: '6...c4 quita la tensión sobre d4 y deja al alfil blanco retirarse cómodamente a c2 apuntando a h7.',
                      b8c6: 'Es jugable, pero ...Ab5 aprovecha este instante exacto antes de que las blancas jueguen De2 o a4.',
                    },
                    whyNotHint:
                      'Saca tu alfil malo de d7 a b5 para proponer el cambio por el buen alfil blanco de d3.',
                    hintArrow: { from: 'd7', to: 'b5', brush: 'green' },
                    highlightSquares: [
                      { square: 'd7', brush: 'red' },
                      { square: 'd3', brush: 'blue' },
                    ],
                  },
                  {
                    acceptedUcis: ['b6b5'],
                    praise:
                      '¡Dxb5! No solo eliminaste tu peor pieza menor: además tu dama impide momentáneamente el enroque corto blanco.',
                    commonMistakes: {
                      b8c6: '¡No te dejes el alfil de b5! Recaptura con la dama.',
                    },
                    whyNotHint:
                      'Recaptura el alfil blanco en b5 con tu dama.',
                    hintArrow: { from: 'b6', to: 'b5', brush: 'green' },
                    highlightSquares: [{ square: 'b5', brush: 'green' }],
                  },
                ],
              },
            ],
          },
        ],
      },

      // ---------------------------------------------------------------------
      // SECCIÓN 4 · El peón aislado de dama (IQP)
      // ---------------------------------------------------------------------
      {
        id: 'pawn-s4',
        number: 4,
        chapterNumber: 2,
        title: 'El peón aislado de dama (IQP)',
        summary:
          'Entiende la estructura más educativa del ajedrez: actividad de piezas, puesto en e5 y ruptura d5 para el dueño del aislado; bloqueo en d5, simplificación y final para el rival.',
        lessons: [
          {
            id: 'pawn-s4-t1',
            sectionId: 'pawn-s4',
            kind: 'theory',
            title: 'Teoría: Dinámica del IQP, ruptura d5 y bloqueo',
            subtitle:
              'El esqueleto del aislado, cómo romper con d5 en la Nimzoindia y cómo jugar contra él',
            theorySteps: [
              {
                fen: '6k1/pp3ppp/4p3/8/3P4/8/PP3PPP/6K1 w - - 0 1',
                orientation: 'w',
                isSkeletonSlide: true,
                headline: 'Esqueleto del Peón Aislado de Dama (IQP)',
                explanation:
                  'Un peón aislado en d4 (sin vecinos en c ni en e) representa el pacto clásico entre dinámica hoy y debilidad mañana. Para las blancas da espacio, columnas semiabiertas c y e, el puesto avanzado e5 (en verde) y la ruptura liberadora d4-d5 (flecha azul). Para las negras ofrece la columna d semiabierta contra d4 y la casilla de bloqueo d5 (en rojo), donde un caballo negro no puede ser echado por ningún peón.',
                tip: 'Regla esencial de cambios: el dueño del aislado evita cambiar piezas y busca ataque o d5; el rival busca bloquear d5, cambiar piezas y llevar la partida al final.',
                zoneSquares: [
                  { square: 'c2', tone: 'blue' },
                  { square: 'c3', tone: 'blue' },
                  { square: 'c4', tone: 'blue' },
                  { square: 'c5', tone: 'blue' },
                  { square: 'd5', tone: 'red' },
                  { square: 'd6', tone: 'red' },
                  { square: 'd7', tone: 'red' },
                  { square: 'd8', tone: 'red' },
                  { square: 'e2', tone: 'green' },
                  { square: 'e3', tone: 'green' },
                  { square: 'e4', tone: 'green' },
                  { square: 'e5', tone: 'green' },
                ],
                highlightSquares: [
                  { square: 'd4', brush: 'yellow' },
                  { square: 'd5', brush: 'red' },
                  { square: 'e5', brush: 'green' },
                ],
                arrows: [
                  { from: 'd4', to: 'd5', brush: 'blue' },
                  { from: 'd4', to: 'e5', brush: 'green' },
                  { from: 'e6', to: 'd5', brush: 'red' },
                ],
              },
              {
                fen: 'r2q1rk1/pb1n1ppp/1p2pn2/8/1bBP4/2N2N2/PP2QPPP/R1BR2K1 w - - 4 12',
                orientation: 'w',
                headline: 'Plan modelo con IQP: lanzar d5 con las piezas listas',
                explanation:
                  'En esta Nimzoindia todas las piezas blancas apuntan ya al centro: Td1, De2, Ac4 y Cc3 respaldan el avance 12.d5! Al romper en el momento oportuno, el peón aislado deja de ser una debilidad y se convierte en líneas abiertas y piezas centralizadas. Conserva tus piezas activas y evita el error de club de empujar d5 sin preparación o de cambiar piezas alegremente hacia un final.',
                tip: 'Hazte siempre esta pregunta con IQP: «¿qué pasa si juego d5 ahora?». Si abre el juego a tu favor, prepárala y lánzala; si te hace perder el peón, mejora antes tus torres y alfiles.',
                zoneSquares: [
                  { square: 'd1', tone: 'blue' },
                  { square: 'd4', tone: 'blue' },
                  { square: 'd5', tone: 'blue' },
                  { square: 'e5', tone: 'green' },
                ],
                highlightSquares: [
                  { square: 'd4', brush: 'yellow' },
                  { square: 'd5', brush: 'green' },
                  { square: 'd1', brush: 'blue' },
                ],
                arrows: [
                  { from: 'd4', to: 'd5', brush: 'blue' },
                  { from: 'c3', to: 'd5', brush: 'green' },
                ],
                demoMoves: [
                  {
                    uci: 'd4d5',
                    caption:
                      '12.d5! La ruptura clásica con torre en d1, dama en e2, alfil en c4 y caballo en c3 apoyando.',
                    arrows: [
                      { from: 'd5', to: 'e6', brush: 'blue' },
                      { from: 'd1', to: 'd5', brush: 'green' },
                    ],
                    highlightSquares: [{ square: 'd5', brush: 'green' }],
                  },
                  {
                    uci: 'e6d5',
                    caption:
                      '12...exd5. Desaparece el peón negro de e6 que controlaba d5 y se abre la columna d para la torre blanca.',
                    arrows: [{ from: 'c3', to: 'd5', brush: 'green' }],
                    highlightSquares: [{ square: 'd5', brush: 'yellow' }],
                  },
                  {
                    uci: 'c3d5',
                    caption:
                      '13.Cxd5! El caballo ocupa la misma casilla que las negras querían para bloquear, atacando Ab4 y Cf6.',
                    arrows: [
                      { from: 'd5', to: 'b4', brush: 'green' },
                      { from: 'd5', to: 'f6', brush: 'green' },
                    ],
                    highlightSquares: [{ square: 'd5', brush: 'green' }],
                  },
                  {
                    uci: 'f6d5',
                    caption:
                      '13...Cxd5. Las negras deben eliminar ese caballo, pero cada recaptura blanca en d5 mete otra pieza activa.',
                    arrows: [{ from: 'c4', to: 'd5', brush: 'green' }],
                    highlightSquares: [{ square: 'd5', brush: 'yellow' }],
                  },
                  {
                    uci: 'c4d5',
                    caption:
                      '14.Axd5! Tras 14...Axd5 15.Txd5 el peón aislado ha desaparecido dejando a la torre blanca reinando en la quinta fila y abriendo el paso a Ag5 y Ce5.',
                    arrows: [
                      { from: 'd5', to: 'b7', brush: 'green' },
                      { from: 'c1', to: 'g5', brush: 'blue' },
                    ],
                    highlightSquares: [{ square: 'd5', brush: 'green' }],
                  },
                ],
              },
              {
                fen: 'r1bq1rk1/pp2bppp/2n2n2/3p2B1/3N4/2N3P1/PP2PPBP/R2Q1RK1 b - - 0 10',
                orientation: 'w',
                headline: 'Jugar CONTRA el aislado: bloqueo en d4 y control firme',
                explanation:
                  'Recuerda que el aislado también puede ser negro (aquí en d5, típico de la Defensa Tarrasch). La estrategia blanca contra el IQP es el espejo perfecto: un caballo ya bloquea sólidamente la casilla d4, el alfil de g2 presiona d5 desde lejos, y ahora las blancas consolidan el bloqueo y traen sus torres a c1 y d1 para buscar cambios favorables hacia un final donde d5 sea un lastre.',
                tip: 'Contra el peón aislado, atacar el peón con piezas sueltas sin dominar la casilla de delante no sirve de nada. Primero bloquea (d4 o d5), luego cambia piezas y presiona.',
                zoneSquares: [
                  { square: 'd4', tone: 'green' },
                  { square: 'd5', tone: 'red' },
                  { square: 'c5', tone: 'blue' },
                ],
                highlightSquares: [
                  { square: 'd4', brush: 'green' },
                  { square: 'd5', brush: 'red' },
                  { square: 'g2', brush: 'blue' },
                ],
                arrows: [
                  { from: 'g2', to: 'd5', brush: 'green' },
                  { from: 'a1', to: 'c1', brush: 'blue' },
                ],
                demoMoves: [
                  {
                    uci: 'h7h6',
                    caption:
                      '10...h6. Las negras interrogan al alfil de g5 para aliviar la presión sobre sus defensores de d5.',
                    arrows: [{ from: 'g5', to: 'e3', brush: 'blue' }],
                    highlightSquares: [{ square: 'g5', brush: 'yellow' }],
                  },
                  {
                    uci: 'g5e3',
                    caption:
                      '11.Ae3! Retirada clásica: el alfil refuerza el bloqueo en d4, vigila c5 y prepara Tc1.',
                    arrows: [{ from: 'e3', to: 'd4', brush: 'green' }],
                    highlightSquares: [
                      { square: 'e3', brush: 'green' },
                      { square: 'd4', brush: 'green' },
                    ],
                  },
                  {
                    uci: 'f8e8',
                    caption:
                      '11...Te8. Las negras colocan su torre en la columna semiabierta e intentando dinamizar sus piezas.',
                    arrows: [{ from: 'a1', to: 'c1', brush: 'blue' }],
                    highlightSquares: [{ square: 'e8', brush: 'yellow' }],
                  },
                  {
                    uci: 'a1c1',
                    caption:
                      '12.Tc1! La torre domina la columna c, presiona c6 y vigila la casilla c5. Las blancas tienen un plan claro y sin riesgos.',
                    arrows: [{ from: 'c1', to: 'c6', brush: 'green' }],
                    highlightSquares: [{ square: 'c1', brush: 'green' }],
                  },
                ],
              },
            ],
          },
          {
            id: 'pawn-s4-p1',
            sectionId: 'pawn-s4',
            kind: 'practice',
            title: 'Práctica: Romper con d5, bloquear y atacar con el IQP',
            subtitle:
              '3 ejercicios completos jugando tanto con el peón aislado como contra él',
            exercises: [
              {
                id: 'pawn-s4-p1-e1',
                fen: '2rq1rk1/pb2bppp/1pn1pn2/6B1/2BP4/2N2N2/PP2QPPP/2RR2K1 w - - 4 13',
                orientation: 'w',
                prompt:
                  'Tus piezas están completamente desarrolladas detrás del peón aislado (Td1, Tc1, De2, Ac4, Cc3, Ag5). Lanza la ruptura central y ocupa la casilla clave.',
                steps: [
                  {
                    acceptedUcis: ['d4d5'],
                    opponentReplyUci: 'e6d5',
                    praise:
                      '¡13.d5! El momento exacto: todas tus piezas respaldan la ruptura y la columna d se abre con gran ventaja dinámica.',
                    commonMistakes: {
                      c4a6: 'Cambiar el alfil de casillas claras ayuda a las negras a simplificar hacia un final donde tu peón de d4 sufriría.',
                    },
                    whyNotHint:
                      'Con todas las piezas blancas listas, ejecuta la ruptura liberadora del peón aislado avanzando a d5.',
                    hintArrow: { from: 'd4', to: 'd5', brush: 'green' },
                    highlightSquares: [
                      { square: 'd4', brush: 'yellow' },
                      { square: 'd5', brush: 'green' },
                    ],
                  },
                  {
                    acceptedUcis: ['c3d5', 'c4d5'],
                    praise:
                      '¡Brillante! Ocupas d5 con pieza activa creando amenazas inmediatas sobre e7 y f6: el aislado se ha transformado en iniciativa pura.',
                    commonMistakes: {
                      g5f6: 'Antes de cambiar en f6, recaptura en d5 manteniendo la presión sobre las piezas negras.',
                    },
                    whyNotHint:
                      'Recaptura el peón de d5 con tu caballo de c3 o tu alfil de c4 para abrir la columna d.',
                    hintArrow: { from: 'c3', to: 'd5', brush: 'green' },
                    highlightSquares: [{ square: 'd5', brush: 'green' }],
                  },
                ],
              },
              {
                id: 'pawn-s4-p1-e2',
                fen: 'r1bq1rk1/1p2bppp/p3pn2/6B1/1nBP4/P1N2N2/1P2QPPP/R2R2K1 b - - 0 12',
                orientation: 'b',
                prompt:
                  'Las blancas acaban de jugar 12.a3 para echar tu caballo de b4. ¿Dónde debe saltar ese caballo contra el peón aislado de d4 y cómo completas el plan de simplificación?',
                lastMove: ['a2', 'a3'],
                steps: [
                  {
                    acceptedUcis: ['b4d5'],
                    opponentReplyUci: 'c3d5',
                    praise:
                      '¡12...Cd5! Ocupas la casilla de bloqueo delante del aislado. Ningún peón blanco puede echarte y obligas a las blancas a ceder piezas si quieren quitarte de ahí.',
                    commonMistakes: {
                      b4c6: 'Retirarte a c6 deja pasar el puesto ideal de bloqueo d5 y permite a las blancas preparar d4-d5.',
                    },
                    whyNotHint:
                      'Instala el caballo justo delante del peón aislado blanco, en la casilla de bloqueo que ningún peón controla.',
                    hintArrow: { from: 'b4', to: 'd5', brush: 'green' },
                    highlightSquares: [
                      { square: 'd5', brush: 'green' },
                      { square: 'd4', brush: 'red' },
                    ],
                  },
                  {
                    acceptedUcis: ['f6d5'],
                    praise:
                      '¡Exacto! Recapturando con el caballo de f6 mantienes el bloqueo firme en d5, ofreces el cambio de alfiles en g5 y acercas la partida a un final favorable.',
                    commonMistakes: {
                      e6d5: 'Recapturar con ...exd5 deshace el peón aislado blanco al darte también un aislado y te quita la casilla d5 para tus piezas.',
                    },
                    whyNotHint:
                      'No recaptures de peón: mantén una pieza bloqueando d5 retomando con tu otro caballo.',
                    hintArrow: { from: 'f6', to: 'd5', brush: 'green' },
                    highlightSquares: [{ square: 'd5', brush: 'green' }],
                  },
                ],
              },
              {
                id: 'pawn-s4-p1-e3',
                fen: 'r2q1rk1/1b2bppp/pn2pn2/1p4B1/3P4/1BNQ1N2/PP3PPP/R3R1K1 w - - 6 14',
                orientation: 'w',
                prompt:
                  'Las negras llevaron su caballo a b6 pensando solo en d5 y abandonaron el control de e5. Castígalo ocupando el puesto avanzado del IQP y preparando el ataque sobre h7.',
                lastMove: ['d7', 'b6'],
                steps: [
                  {
                    acceptedUcis: ['f3e5'],
                    opponentReplyUci: 'b6d5',
                    praise:
                      '¡14.Ce5! Tu peón aislado de d4 sostiene un caballo fortísimo en e5 que domina el centro y apunta directo al flanco de rey.',
                    commonMistakes: {
                      b3c2: 'Antes de formar la batería en b1-h7, ocupa ya e5 aprovechando que el caballo negro se fue a b6.',
                    },
                    whyNotHint:
                      'Aprovecha el apoyo de tu peón aislado de d4 para plantar un caballo en el puesto avanzado e5.',
                    hintArrow: { from: 'f3', to: 'e5', brush: 'green' },
                    highlightSquares: [
                      { square: 'e5', brush: 'green' },
                      { square: 'd4', brush: 'yellow' },
                    ],
                  },
                  {
                    acceptedUcis: ['b3c2'],
                    praise:
                      '¡15.Ac2! Formas la batería clásica de dama y alfil sobre h7 (amenazando Cxd5 seguido de Dxh7# o Axf6): así se cobra la ventaja dinámica del IQP.',
                    commonMistakes: {
                      c3d5: 'Cambiar caballos sin preparar el ataque en h7 ayuda a las negras a simplificar.',
                    },
                    whyNotHint:
                      'Forma la batería clásica con tu dama de d3 retirando el alfil de b3 hacia la diagonal b1-h7.',
                    hintArrow: { from: 'b3', to: 'c2', brush: 'green' },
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

      // ---------------------------------------------------------------------
      // SECCIÓN 5 · Peones colgantes (c4-d4 / c5-d5)
      // ---------------------------------------------------------------------
      {
        id: 'pawn-s5',
        number: 5,
        chapterNumber: 2,
        title: 'Peones colgantes (c4-d4 / c5-d5)',
        summary:
          'Aprende a combatir la pareja móvil c5-d5 con las palancas e4/b4 y el bloqueo, y a manejarlos con dinamismo cuando los tienes eligiendo el instante exacto de avanzar uno de ellos.',
        lessons: [
          {
            id: 'pawn-s5-t1',
            sectionId: 'pawn-s5',
            kind: 'theory',
            title: 'Teoría: Esqueleto de colgantes, palanca e4 y avance central',
            subtitle:
              'Dos peones sin red lateral: cómo transformarlos en un blanco fijo o en un centro ganador',
            theorySteps: [
              {
                fen: '6k1/p4ppp/8/2pp4/8/4P3/PP3PPP/6K1 w - - 0 1',
                orientation: 'w',
                isSkeletonSlide: true,
                headline: 'Esqueleto de los peones colgantes (c5-d5)',
                explanation:
                  'Los peones colgantes (c5-d5 sin vecinos en b ni en e) dan espacio central y abren diagonales, pero son dos objetivos fijos en columnas semiabiertas (c y d, sombreadas). Las blancas los atacan con las palancas e4 o b4 (flechas azules) para obligar a que uno se cambie y el otro quede aislado, o a que uno avance dejando una casilla de bloqueo libre (c4 o d4) y debilidades detrás (b6 y d6, en rojo).',
                tip: 'Cada avance de un peón colgante resuelve un problema y crea otro: si ...c4, d4 queda libre para un caballo blanco; si ...d4, c5 queda retrasado y débil.',
                zoneSquares: [
                  { square: 'c2', tone: 'blue' },
                  { square: 'c3', tone: 'blue' },
                  { square: 'c4', tone: 'blue' },
                  { square: 'c5', tone: 'blue' },
                  { square: 'd2', tone: 'purple' },
                  { square: 'd3', tone: 'purple' },
                  { square: 'd4', tone: 'purple' },
                  { square: 'd5', tone: 'purple' },
                ],
                highlightSquares: [
                  { square: 'c5', brush: 'yellow' },
                  { square: 'd5', brush: 'yellow' },
                  { square: 'b6', brush: 'red' },
                  { square: 'd6', brush: 'red' },
                  { square: 'c4', brush: 'green' },
                  { square: 'd4', brush: 'green' },
                ],
                arrows: [
                  { from: 'e3', to: 'e4', brush: 'blue' },
                  { from: 'b2', to: 'b4', brush: 'blue' },
                  { from: 'd5', to: 'd4', brush: 'yellow' },
                  { from: 'c5', to: 'c4', brush: 'red' },
                ],
              },
              {
                fen: '2rr2k1/pbq1bppp/5n2/2pp4/8/2NBPN2/PPQ2PPP/2RR2K1 w - - 0 1',
                orientation: 'w',
                headline: 'Plan modelo contra colgantes: la ruptura e4 preparada',
                explanation:
                  'Las torres blancas ya miran c5 y d5 en las columnas semiabiertas, con Ad3, Cc3 y Dc2 listos detrás de e3. Ahora 1.e4! obliga a las negras a definirse: tras 1...dxe4, los colgantes desaparecen dejando el peón de c5 aislado bajo fuego directo de Tc1 y Dc2. El dueño de los colgantes intenta conservar su alfil de b7 y piezas activas; el rival simplifica hacia un final donde c5 sea un objetivo eterno.',
                tip: 'Error típico de club: presionar los colgantes solo con piezas sin preparar e4 o b4. Sin palanca de peón, el rival consolida su centro y disfruta del espacio.',
                zoneSquares: [
                  { square: 'c1', tone: 'blue' },
                  { square: 'c2', tone: 'blue' },
                  { square: 'c5', tone: 'red' },
                  { square: 'd1', tone: 'purple' },
                  { square: 'd5', tone: 'red' },
                ],
                highlightSquares: [
                  { square: 'c5', brush: 'yellow' },
                  { square: 'd5', brush: 'yellow' },
                  { square: 'e4', brush: 'green' },
                  { square: 'b7', brush: 'blue' },
                ],
                arrows: [
                  { from: 'e3', to: 'e4', brush: 'blue' },
                  { from: 'c1', to: 'c5', brush: 'green' },
                ],
                demoMoves: [
                  {
                    uci: 'e3e4',
                    caption:
                      '1.e4! La palanca preparada ataca d5 con Cc3, Ad3, Dc2 y Td1 detrás listos para aprovechar la apertura.',
                    arrows: [{ from: 'e4', to: 'd5', brush: 'blue' }],
                    highlightSquares: [
                      { square: 'e4', brush: 'green' },
                      { square: 'd5', brush: 'red' },
                    ],
                  },
                  {
                    uci: 'd5e4',
                    caption:
                      '1...dxe4. Los peones colgantes se disuelven y el peón de c5 nace inmediatamente aislado.',
                    arrows: [{ from: 'c3', to: 'e4', brush: 'green' }],
                    highlightSquares: [{ square: 'c5', brush: 'red' }],
                  },
                  {
                    uci: 'c3e4',
                    caption:
                      '2.Ccxe4. El caballo se centraliza atacando c5 y f6 mientras Dc2 y Tc1 siguen apuntando a c5.',
                    arrows: [
                      { from: 'e4', to: 'c5', brush: 'green' },
                      { from: 'e4', to: 'f6', brush: 'green' },
                    ],
                    highlightSquares: [
                      { square: 'e4', brush: 'green' },
                      { square: 'c5', brush: 'red' },
                    ],
                  },
                  {
                    uci: 'f6e4',
                    caption:
                      '2...Cxe4. Las negras buscan aliviar la presión cambiando piezas, pero el alfil de d3 entra en la gran diagonal.',
                    arrows: [{ from: 'd3', to: 'e4', brush: 'green' }],
                    highlightSquares: [{ square: 'e4', brush: 'yellow' }],
                  },
                  {
                    uci: 'd3e4',
                    caption:
                      '3.Axe4! Las blancas dominan la diagonal larga, ofrecen cambiar el valioso alfil de b7 y luego fijarán c5 con b3 y Tc1.',
                    arrows: [
                      { from: 'e4', to: 'b7', brush: 'green' },
                      { from: 'e4', to: 'h7', brush: 'blue' },
                    ],
                    highlightSquares: [
                      { square: 'e4', brush: 'green' },
                      { square: 'c5', brush: 'red' },
                    ],
                  },
                ],
              },
              {
                fen: '2rqr1k1/pb2bppp/1pn1pn2/8/2PP4/2NB1N2/PB2QPPP/R2R2K1 w - - 5 14',
                orientation: 'w',
                headline: 'Jugar CON colgantes: el golpe central d4-d5',
                explanation:
                  'Cuando tú tienes los colgantes (aquí c4-d4 en manos blancas), tu compensación es la enorme fuerza dinámica de tus alfiles (b2 y d3) y tus torres en el centro. Si el rival no logra bloquear d5, el avance 14.d5! abre la diagonal mortal del alfil de b2 hacia el rey negro y convierte tus peones en un ariete.',
                tip: 'Quien posee los colgantes debe conservar su alfil de la gran diagonal (b2 o b7) y buscar actividad en el medio juego antes de que el final exponga los dos peones.',
                zoneSquares: [
                  { square: 'b2', tone: 'green' },
                  { square: 'd4', tone: 'yellow' },
                  { square: 'c4', tone: 'yellow' },
                  { square: 'd5', tone: 'blue' },
                ],
                highlightSquares: [
                  { square: 'c4', brush: 'yellow' },
                  { square: 'd4', brush: 'yellow' },
                  { square: 'b2', brush: 'green' },
                  { square: 'd5', brush: 'blue' },
                ],
                arrows: [
                  { from: 'd4', to: 'd5', brush: 'blue' },
                  { from: 'b2', to: 'g7', brush: 'green' },
                ],
                demoMoves: [
                  {
                    uci: 'd4d5',
                    caption:
                      '14.d5! En el momento justo, el peón avanza atacando Cc6 y despejando la gran diagonal del alfil de b2.',
                    arrows: [
                      { from: 'd5', to: 'c6', brush: 'green' },
                      { from: 'b2', to: 'g7', brush: 'blue' },
                    ],
                    highlightSquares: [{ square: 'd5', brush: 'green' }],
                  },
                  {
                    uci: 'e6d5',
                    caption:
                      '14...exd5. Si las negras capturan, el centro estalla con la torre blanca de d1 mirando a la dama de d8.',
                    arrows: [{ from: 'c4', to: 'd5', brush: 'green' }],
                    highlightSquares: [{ square: 'd8', brush: 'red' }],
                  },
                  {
                    uci: 'c4d5',
                    caption:
                      '15.cxd5! El caballo de c6 queda atacado y la columna c y la diagonal b2-g7 se abren de golpe.',
                    arrows: [{ from: 'd5', to: 'c6', brush: 'green' }],
                    highlightSquares: [
                      { square: 'd5', brush: 'green' },
                      { square: 'c6', brush: 'red' },
                    ],
                  },
                  {
                    uci: 'c6b4',
                    caption:
                      '15...Cb4. Las negras intentan cambiar el alfil de d3, pero 16.Ab5 o 16.Af5 mantiene la iniciativa arrolladora blanca.',
                    arrows: [{ from: 'd3', to: 'f5', brush: 'blue' }],
                    highlightSquares: [{ square: 'd5', brush: 'green' }],
                  },
                ],
              },
            ],
          },
          {
            id: 'pawn-s5-p1',
            sectionId: 'pawn-s5',
            kind: 'practice',
            title: 'Práctica: Palancas, presión y castigo ante colgantes',
            subtitle:
              '3 posiciones completas para atacar colgantes y castigar avances precipitados',
            exercises: [
              {
                id: 'pawn-s5-p1-e1',
                fen: '2rr2k1/2q1bppp/p3bn2/2pp4/8/P1N1PN2/1PQ1BPPP/2RR2K1 w - - 0 1',
                orientation: 'w',
                prompt:
                  'Tus piezas ya presionan los peones colgantes negros (c5-d5). Lanza la palanca central que obliga a las negras a descomponer su pareja de peones y activa tu caballo.',
                steps: [
                  {
                    acceptedUcis: ['e3e4'],
                    opponentReplyUci: 'd5e4',
                    praise:
                      '¡e4! Atacas d5 cuando tu torre de d1 y tu caballo de c3 ya están listos: tras ...dxe4, los colgantes mueren y c5 queda aislado.',
                    commonMistakes: {
                      b2b4: 'Con el alfil negro en e7 y sin torre en b1, b4 permitiría ...cxb4 axb4 Axb4 regalando un peón.',
                    },
                    whyNotHint:
                      'Usa la palanca central con el peón de e3 para desafiar d5 y romper la pareja de colgantes.',
                    hintArrow: { from: 'e3', to: 'e4', brush: 'green' },
                    highlightSquares: [
                      { square: 'd5', brush: 'red' },
                      { square: 'e4', brush: 'green' },
                    ],
                  },
                  {
                    acceptedUcis: ['c3e4'],
                    praise:
                      '¡Ccxe4! Tu caballo se centraliza atacando c5 y f6, y el peón de c5 queda convertido en un blanco fijo.',
                    commonMistakes: {
                      f3g5: 'Recupera primero el peón de e4 con el caballo de c3 manteniendo toda la presión sobre c5.',
                    },
                    whyNotHint:
                      'Recaptura en e4 con tu caballo de c3 para presionar a la vez c5 y f6.',
                    hintArrow: { from: 'c3', to: 'e4', brush: 'green' },
                    highlightSquares: [
                      { square: 'e4', brush: 'green' },
                      { square: 'c5', brush: 'red' },
                    ],
                  },
                ],
              },
              {
                id: 'pawn-s5-p1-e2',
                fen: '2rr2k1/pb2bppp/1q3n2/2pp4/8/2N1PN2/PPQ1BPPP/2RR2K1 w - - 0 1',
                orientation: 'w',
                prompt:
                  'Las negras pusieron su dama en b6 detrás de los colgantes. Encuentra la maniobra de caballo que ataca a la vez la dama y el peón de c5, ganando un tiempo clave para centralizar tu otro caballo.',
                steps: [
                  {
                    acceptedUcis: ['c3a4'],
                    opponentReplyUci: 'b6c6',
                    praise:
                      '¡Ca4! Maniobra clásica contra peones colgantes: atacas la dama de b6, presionas c5 e impides cualquier ...d4 cómodo.',
                    commonMistakes: {
                      f3e5: 'Antes de saltar a e5, Ca4 gana un tiempo valioso sobre la dama de b6 y deja fijado c5.',
                    },
                    whyNotHint:
                      'Salta con el caballo de c3 hacia el flanco de dama atacando simultáneamente la dama negra y el peón colgante de c5.',
                    hintArrow: { from: 'c3', to: 'a4', brush: 'green' },
                    highlightSquares: [
                      { square: 'b6', brush: 'red' },
                      { square: 'c5', brush: 'red' },
                    ],
                  },
                  {
                    acceptedUcis: ['f3e5'],
                    praise:
                      '¡Ce5! Ahora el segundo caballo entra con ganancia de tiempo sobre la dama de c6: las piezas negras quedan descoordinadas defendiendo sus colgantes.',
                    commonMistakes: {
                      a4c5: 'Comer en c5 permite ...Dxc5 o ...Axc5 perdiendo tu caballo de a4.',
                    },
                    whyNotHint:
                      'La dama negra acaba de ponerse en c6: centraliza tu caballo de f3 atacándola con tiempo.',
                    hintArrow: { from: 'f3', to: 'e5', brush: 'green' },
                    highlightSquares: [
                      { square: 'e5', brush: 'green' },
                      { square: 'c6', brush: 'red' },
                    ],
                  },
                ],
              },
              {
                id: 'pawn-s5-p1-e3',
                fen: '2rr2k1/pbq1bppp/5n2/3p4/2p5/2N1PN2/PPQ1BPPP/2RR2K1 w - - 0 1',
                orientation: 'w',
                prompt:
                  'Error clásico de club: las negras se impacientaron y avanzaron ...c4?, abandonando para siempre el control de la casilla d4. Castígalo ocupando el agujero y socavando el peón adelantado.',
                lastMove: ['c5', 'c4'],
                steps: [
                  {
                    acceptedUcis: ['f3d4'],
                    opponentReplyUci: 'a7a6',
                    praise:
                      '¡Cd4! En cuanto el peón de c5 avanza a c4, d4 se convierte en un sillón eterno para tu caballo: bloquea d5 y domina todo el tablero.',
                    commonMistakes: {
                      e3e4: 'Con d4 libre para tu caballo, primero instala el bloqueador eterno en d4 antes de abrir el centro.',
                    },
                    whyNotHint:
                      'Al avanzar ...c4, ningún peón negro controla ya la casilla d4. Salta con tu caballo a bloquear delante de d5.',
                    hintArrow: { from: 'f3', to: 'd4', brush: 'green' },
                    highlightSquares: [
                      { square: 'd4', brush: 'green' },
                      { square: 'd5', brush: 'red' },
                    ],
                  },
                  {
                    acceptedUcis: ['e2f3', 'b2b3'],
                    praise:
                      '¡Excelente! Ahora que d5 está bloqueado para siempre, aumentas la presión sobre d5 o socavas c4 con ventaja posicional clara.',
                    commonMistakes: {
                      c3b5: 'Cb5 deja al peón de a6 listo para echar tu caballo sin lograr nada concreto.',
                    },
                    whyNotHint:
                      'Con el caballo firme en d4, apunta con tu alfil a d5 (Af3) o socava el peón adelantado con b3.',
                    hintArrow: { from: 'b2', to: 'b3', brush: 'green' },
                    highlightSquares: [
                      { square: 'c4', brush: 'red' },
                      { square: 'd5', brush: 'red' },
                    ],
                  },
                ],
              },
            ],
          },
        ],
      },

      // ---------------------------------------------------------------------
      // SECCIÓN 6 · Estructura Carlsbad y ataque de minorías
      // ---------------------------------------------------------------------
      {
        id: 'pawn-s6',
        number: 6,
        chapterNumber: 2,
        title: 'Estructura Carlsbad y ataque de minorías',
        summary:
          'Domina la joya estratégica del Gambito de Dama del Cambio: el mecanismo b4-a4-b5 con la torre en b1, la casilla e5, la alternativa central f3+e4 y la defensa negra con ...Af5/...c5.',
        lessons: [
          {
            id: 'pawn-s6-t1',
            sectionId: 'pawn-s6',
            kind: 'theory',
            title: 'Teoría: Esqueleto Carlsbad, ataque de minorías y plan central',
            subtitle:
              'Cómo fabricar debilidades con 2 peones contra 3 y cuándo cambiar de flanco hacia el centro',
            theorySteps: [
              {
                fen: '6k1/pp3ppp/2p5/3p4/3P4/4P3/PP3PPP/6K1 w - - 0 1',
                orientation: 'w',
                isSkeletonSlide: true,
                headline: 'Esqueleto Carlsbad: minoría 2 contra 3 en el flanco de dama',
                explanation:
                  'La estructura Carlsbad nace del Gambito de Dama tras cxd5 exd5. Las blancas tienen minoría en el flanco de dama (a2-b2 contra a7-b7-c6) y la usan para atacar con b4-a4-b5 buscando dejar débil c6 (en rojo) o aislar d5. También disponen de los puestos avanzados c5 y e5 (en verde). Las negras tienen una estructura sólida pero deben resolver su alfil malo de c8 y buscar contrajuego con ...c5 o en el flanco de rey.',
                tip: 'La minoría no busca crear un peón pasado (eres menos en ese flanco), sino chocar contra la mayoría rival para fabricar un peón débil permanente.',
                zoneSquares: [
                  { square: 'b2', tone: 'blue' },
                  { square: 'b3', tone: 'blue' },
                  { square: 'b4', tone: 'blue' },
                  { square: 'b5', tone: 'blue' },
                  { square: 'b6', tone: 'blue' },
                  { square: 'c2', tone: 'purple' },
                  { square: 'c3', tone: 'purple' },
                  { square: 'c4', tone: 'purple' },
                  { square: 'c5', tone: 'purple' },
                  { square: 'c6', tone: 'purple' },
                ],
                highlightSquares: [
                  { square: 'a2', brush: 'yellow' },
                  { square: 'b2', brush: 'yellow' },
                  { square: 'c6', brush: 'red' },
                  { square: 'd5', brush: 'yellow' },
                  { square: 'c5', brush: 'green' },
                  { square: 'e5', brush: 'green' },
                ],
                arrows: [
                  { from: 'b2', to: 'b4', brush: 'blue' },
                  { from: 'b4', to: 'b5', brush: 'blue' },
                  { from: 'c6', to: 'c5', brush: 'yellow' },
                ],
              },
              {
                fen: 'r1bqr1k1/pp2bppp/2p2nn1/3p2B1/3P4/2NBP3/PPQ1NPPP/1R3RK1 w - - 10 12',
                orientation: 'w',
                headline: 'Plan modelo Carlsbad: el mecanismo Tab1, b4, a4 y b5',
                explanation:
                  'Las blancas ya pusieron la torre en b1 detrás del peón que va a avanzar. Ahora ejecutan el mecanismo clásico en el orden exacto: b4, a4 y b5. Si juegas b5 sin a4 de apoyo, las negras capturan y pueden quedarse con un pasado apoyado o sin debilidades. Conserva tu torre en la columna b y vigila no cambiar gratis el alfil malo negro de c8.',
                tip: 'Memoriza este orden como un bloque: Tab1 → b4 → a4 → b5. Si las negras responden ...axb5 axb5 ...cxb5, su peón de d5 queda aislado y b5 cae en manos de tus piezas.',
                zoneSquares: [
                  { square: 'b1', tone: 'blue' },
                  { square: 'b4', tone: 'blue' },
                  { square: 'b5', tone: 'blue' },
                  { square: 'c6', tone: 'red' },
                ],
                highlightSquares: [
                  { square: 'b1', brush: 'green' },
                  { square: 'b2', brush: 'yellow' },
                  { square: 'c6', brush: 'red' },
                  { square: 'c8', brush: 'red' },
                ],
                arrows: [
                  { from: 'b2', to: 'b4', brush: 'blue' },
                  { from: 'a2', to: 'a4', brush: 'blue' },
                ],
                demoMoves: [
                  {
                    uci: 'b2b4',
                    caption:
                      '12.b4! Empieza el ataque de minorías con la torre ya preparada en b1 detrás del peón.',
                    arrows: [{ from: 'b4', to: 'b5', brush: 'blue' }],
                    highlightSquares: [{ square: 'b4', brush: 'green' }],
                  },
                  {
                    uci: 'a7a6',
                    caption:
                      '12...a6. Defensa típica intentando frenar el avance o preparar ...b5.',
                    arrows: [{ from: 'a2', to: 'a4', brush: 'blue' }],
                    highlightSquares: [{ square: 'a6', brush: 'yellow' }],
                  },
                  {
                    uci: 'a2a4',
                    caption:
                      '13.a4! Sostiene la casilla b5 para que tras ...axb5 las blancas puedan recapturar axb5 renovando la amenaza bxc6.',
                    arrows: [{ from: 'b4', to: 'b5', brush: 'blue' }],
                    highlightSquares: [
                      { square: 'a4', brush: 'green' },
                      { square: 'b5', brush: 'blue' },
                    ],
                  },
                  {
                    uci: 'c8d7',
                    caption:
                      '13...Ad7. El alfil malo negro sale a reforzar c6, pero es una defensa pasiva.',
                    arrows: [{ from: 'b4', to: 'b5', brush: 'blue' }],
                    highlightSquares: [{ square: 'd7', brush: 'yellow' }],
                  },
                  {
                    uci: 'b4b5',
                    caption:
                      '14.b5! La palanca llega en el momento justo: las negras deben aceptar la creación de una debilidad en c6, b5 o d5.',
                    arrows: [
                      { from: 'b5', to: 'a6', brush: 'blue' },
                      { from: 'b5', to: 'c6', brush: 'blue' },
                    ],
                    highlightSquares: [
                      { square: 'b5', brush: 'green' },
                      { square: 'c6', brush: 'red' },
                    ],
                  },
                ],
              },
              {
                fen: 'r2qrnk1/1p2bppp/p1p1bn2/3p2B1/3P4/2NBP3/PPQ1NPPP/4RR1K w - - 2 13',
                orientation: 'w',
                headline: 'El plan alternativo en la Carlsbad: la ruptura central f3 y e4',
                explanation:
                  'La riqueza de la Carlsbad es que las blancas tienen dos planes según dónde se defiendan las negras. Si el caballo blanco fue a e2 (en vez de f3) y las negras protegen el flanco de dama con ...a6 y ...Ae6, las blancas pueden lanzar su mayoría central con f3 y e4, atacando el centro y abriendo paso hacia el rey negro.',
                tip: 'No te cases con un solo flanco: si tu rival se atrinchera contra b4-b5, pregúntate si tu mayoría central f3 + e4 puede abrir el juego hacia su rey.',
                zoneSquares: [
                  { square: 'e3', tone: 'blue' },
                  { square: 'e4', tone: 'blue' },
                  { square: 'f2', tone: 'green' },
                  { square: 'f3', tone: 'green' },
                ],
                highlightSquares: [
                  { square: 'f2', brush: 'yellow' },
                  { square: 'e3', brush: 'yellow' },
                  { square: 'e4', brush: 'green' },
                ],
                arrows: [
                  { from: 'f2', to: 'f3', brush: 'blue' },
                  { from: 'e3', to: 'e4', brush: 'green' },
                ],
                demoMoves: [
                  {
                    uci: 'f2f3',
                    caption:
                      '13.f3! Prepara la expansión central e3-e4 apoyada por la torre en e1 y el caballo de e2.',
                    arrows: [{ from: 'e3', to: 'e4', brush: 'blue' }],
                    highlightSquares: [
                      { square: 'f3', brush: 'green' },
                      { square: 'e4', brush: 'blue' },
                    ],
                  },
                  {
                    uci: 'f6h5',
                    caption:
                      '13...Ch5. Las negras intentan cambiar alfiles de casillas negras para aliviar su posición.',
                    arrows: [{ from: 'g5', to: 'e7', brush: 'yellow' }],
                    highlightSquares: [{ square: 'h5', brush: 'yellow' }],
                  },
                  {
                    uci: 'g5e7',
                    caption:
                      '14.Axe7. Las blancas cambian el alfil y mantienen el ritmo para golpear el centro.',
                    arrows: [{ from: 'd8', to: 'e7', brush: 'yellow' }],
                    highlightSquares: [{ square: 'e7', brush: 'yellow' }],
                  },
                  {
                    uci: 'd8e7',
                    caption:
                      '14...Dxe7. Ahora la dama negra queda en la columna e frente a la torre blanca de e1.',
                    arrows: [{ from: 'e3', to: 'e4', brush: 'green' }],
                    highlightSquares: [{ square: 'e7', brush: 'red' }],
                  },
                  {
                    uci: 'e3e4',
                    caption:
                      '15.e4! La mayoría central blanca cobra vida atacando d5 y abriendo líneas con ventaja de espacio.',
                    arrows: [
                      { from: 'e4', to: 'd5', brush: 'green' },
                      { from: 'e4', to: 'e5', brush: 'blue' },
                    ],
                    highlightSquares: [{ square: 'e4', brush: 'green' }],
                  },
                ],
              },
            ],
          },
          {
            id: 'pawn-s6-p1',
            sectionId: 'pawn-s6',
            kind: 'practice',
            title: 'Práctica: Ataque de minorías y defensa en la Carlsbad',
            subtitle:
              '3 ejercicios con piezas completas: orden correcto, liberación del alfil malo y cobro de debilidades',
            exercises: [
              {
                id: 'pawn-s6-p1-e1',
                fen: 'r1bqr1k1/1p2bppp/p1p2nn1/3p2B1/1P1P4/2NBPN2/P1Q2PPP/1R3RK1 w - - 1 13',
                orientation: 'w',
                prompt:
                  'Las negras jugaron ...a6 para frenar tu ataque de minorías. No te precipites con b5 todavía: ejecuta la jugada preparatoria exacta y lanza la palanca en el turno siguiente.',
                steps: [
                  {
                    acceptedUcis: ['a2a4'],
                    opponentReplyUci: 'c8d7',
                    praise:
                      '¡13.a4! Apoyas la futura palanca b5 para que tras ...axb5 puedas recapturar axb5 y abrir la columna a además de amenazar bxc6.',
                    commonMistakes: {
                      b4b5: '13.b5? sin a4 detrás permite ...axb5 y si Cxb5? ...cxb5, o tras ...cxb5 pierdes el apoyo de la cadena en el flanco de dama.',
                    },
                    whyNotHint:
                      'Sostén primero la casilla b5 con tu peón de a2 antes de empujar b4-b5.',
                    hintArrow: { from: 'a2', to: 'a4', brush: 'green' },
                    highlightSquares: [
                      { square: 'a4', brush: 'green' },
                      { square: 'b5', brush: 'blue' },
                    ],
                  },
                  {
                    acceptedUcis: ['b4b5'],
                    praise:
                      '¡14.b5! Ahora sí llega la palanca del ataque de minorías con a4 y Tb1 detrás, obligando a las negras a heredar una debilidad en c6, b5 o d5.',
                    commonMistakes: {
                      a4a5: 'Avanzar a5 bloquea tu propia minoría y deja a las negras sin problemas en el flanco de dama.',
                    },
                    whyNotHint:
                      'Con a4 ya apoyando la casilla, lanza ahora la palanca del ataque de minorías con b5.',
                    hintArrow: { from: 'b4', to: 'b5', brush: 'green' },
                    highlightSquares: [
                      { square: 'b5', brush: 'green' },
                      { square: 'c6', brush: 'red' },
                    ],
                  },
                ],
              },
              {
                id: 'pawn-s6-p1-e2',
                fen: 'r1b1r1k1/pp2qpnp/2p2np1/3p4/PP1P4/2NBPN1P/2Q2PP1/1R3RK1 b - - 0 15',
                orientation: 'b',
                prompt:
                  'Juegas con negras en la Carlsbad y tu plan clásico ya está listo (...Ch5, ...Axe7, ...g6, ...Cg7, ...Cf6). ¿Qué jugada libera por fin tu alfil malo de c8 cambiándolo por el fuerte alfil blanco de d3?',
                steps: [
                  {
                    acceptedUcis: ['c8f5'],
                    opponentReplyUci: 'd3f5',
                    praise:
                      '¡15...Af5! La maniobra soñada de las negras en la Carlsbad: cambias tu alfil encerrado por el activo alfil blanco de d3.',
                    commonMistakes: {
                      a7a6: 'Esperar pasivamente deja que las blancas lancen b5 con su fuerte alfil de d3 todavía mirando tu enroque.',
                    },
                    whyNotHint:
                      'Aprovecha que la diagonal c8-h3 está abierta para sacar tu alfil a f5 proponiendo el cambio del alfil blanco.',
                    hintArrow: { from: 'c8', to: 'f5', brush: 'green' },
                    highlightSquares: [
                      { square: 'c8', brush: 'red' },
                      { square: 'f5', brush: 'green' },
                    ],
                  },
                  {
                    acceptedUcis: ['g7f5'],
                    praise:
                      '¡16...Cxf5! Tu caballo queda espléndido en f5 mirando d4 y e3, el alfil malo ha desaparecido y tienes una posición sólida y activa.',
                    commonMistakes: {
                      g6f5: 'Recapturar con ...gxf5 estropea la estructura de tu enroque y deja el caballo de g7 sin futuro.',
                    },
                    whyNotHint:
                      'Recaptura en f5 con el caballo de g7 para centralizarlo y mantener sano tu enroque.',
                    hintArrow: { from: 'g7', to: 'f5', brush: 'green' },
                    highlightSquares: [{ square: 'f5', brush: 'green' }],
                  },
                ],
              },
              {
                id: 'pawn-s6-p1-e3',
                fen: 'r2qr1k1/1p1bbppp/5nn1/1p1p2B1/3P4/2NBP3/2Q1NPPP/1R3RK1 w - - 0 16',
                orientation: 'w',
                prompt:
                  'Las negras acaban de cometer el error clásico ...cxb5? tras tu ataque de minorías, dejando el peón de d5 aislado y el de b5 expuesto. Cobra la debilidad y apodérate de la columna b.',
                lastMove: ['c6', 'b5'],
                steps: [
                  {
                    acceptedUcis: ['c3b5'],
                    opponentReplyUci: 'd7b5',
                    praise:
                      '¡16.Cxb5! Capturas el peón débil de b5 atacando c7 y d6. Las negras tienen que cambiar su alfil para echarte.',
                    commonMistakes: {
                      b1b5: 'Si tomas primero con la torre (Txb5?), pierdes la calidad tras ...Axb5!',
                    },
                    whyNotHint:
                      'Captura el peón de b5 con tu caballo de c3 (no con la torre, porque el alfil de d7 vigila b5).',
                    hintArrow: { from: 'c3', to: 'b5', brush: 'green' },
                    highlightSquares: [
                      { square: 'b5', brush: 'red' },
                      { square: 'd5', brush: 'red' },
                    ],
                  },
                  {
                    acceptedUcis: ['b1b5'],
                    praise:
                      '¡17.Txb5! La torre blanca invade la quinta fila atacando b7 y mirando el peón aislado de d5. El ataque de minorías ha triunfado por completo.',
                    commonMistakes: {
                      d3b5: 'Aunque Axb5 es legal, Txb5 activa la torre en la quinta fila presionando b7 y d5 directamente.',
                    },
                    whyNotHint:
                      'Recaptura en b5 con tu torre de b1 para invadir la quinta fila atacando b7.',
                    hintArrow: { from: 'b1', to: 'b5', brush: 'green' },
                    highlightSquares: [
                      { square: 'b5', brush: 'green' },
                      { square: 'b7', brush: 'red' },
                      { square: 'd5', brush: 'red' },
                    ],
                  },
                ],
              },
            ],
          },
        ],
      },

      // ---------------------------------------------------------------------
      // SECCIÓN 7 · Eslava, Triángulo y Semieslava
      // ---------------------------------------------------------------------
      {
        id: 'pawn-s7',
        number: 7,
        chapterNumber: 2,
        title: 'Eslava, Triángulo y Semieslava',
        summary:
          'Conoce la fortaleza del triángulo c6-d5-e6, la diferencia entre sacar el alfil antes de ...e6 (Eslava) o romper con ...dxc4, ...b5 y ...c5 (Merano), y cómo responde el blanco con a4 y e4.',
        lessons: [
          {
            id: 'pawn-s7-t1',
            sectionId: 'pawn-s7',
            kind: 'theory',
            title: 'Teoría: El triángulo c6-d5-e6, Merano y palanca a4',
            subtitle:
              'Cómo se construye, cómo se rompe con ...c5 o e4 y la clave del alfil de casillas claras',
            theorySteps: [
              {
                fen: '6k1/pp3ppp/2p1p3/3p4/2PP4/4P3/PP3PPP/6K1 w - - 0 1',
                orientation: 'b',
                isSkeletonSlide: true,
                headline: 'Esqueleto del Triángulo (c6-d5-e6)',
                explanation:
                  'El triángulo c6-d5-e6 es una de las fortificaciones más sólidas contra 1.d4: sostiene el centro sin huecos evidentes, aunque encierra temporalmente al alfil negro de c8 en la Semieslava. Las negras esperan el momento preciso para liberar su posición rompiendo con ...c5 (flecha amarilla) o ...e5 (flecha roja). Las blancas buscan expandirse con e4 (flecha azul) aprovechando su ventaja de desarrollo y vigilan el agujero d6 detrás del triángulo.',
                tip: 'Todo en la Semieslava gira en torno a una pregunta: ¿logran las negras romper el triángulo con ...c5 en buenas condiciones, o las blancas abren el centro antes?',
                zoneSquares: [
                  { square: 'c4', tone: 'blue' },
                  { square: 'c5', tone: 'blue' },
                  { square: 'c6', tone: 'blue' },
                  { square: 'e3', tone: 'purple' },
                  { square: 'e4', tone: 'purple' },
                  { square: 'e5', tone: 'purple' },
                  { square: 'e6', tone: 'purple' },
                ],
                highlightSquares: [
                  { square: 'c6', brush: 'yellow' },
                  { square: 'd5', brush: 'yellow' },
                  { square: 'e6', brush: 'yellow' },
                  { square: 'd6', brush: 'red' },
                  { square: 'c5', brush: 'green' },
                  { square: 'e5', brush: 'green' },
                ],
                arrows: [
                  { from: 'e3', to: 'e4', brush: 'blue' },
                  { from: 'c6', to: 'c5', brush: 'yellow' },
                  { from: 'e6', to: 'e5', brush: 'red' },
                ],
              },
              {
                fen: 'r2qkb1r/1b1n1ppp/p3pn2/1pp5/3PP3/2NB1N2/PP3PPP/R1BQ1RK1 w kq - 0 11',
                orientation: 'w',
                headline: 'Plan modelo en la Semieslava Merano: abrir líneas y conservar Ac2',
                explanation:
                  'Las negras ejecutaron el plan clásico de la Merano: ...dxc4, ...b5, ...Ab7 (liberando el alfil encerrado por la gran diagonal) y ...c5 contra el centro blanco e4-d4. Ante la tensión, las blancas pueden abrir la columna d con 11.dxc5 y retirar su valioso alfil de casillas claras a c2 mirando a h7, mientras luego presionan el avanzado flanco de dama negro con Td1 y Tac1.',
                tip: 'Conserva tu alfil de casillas blancas (Ac2) apuntando al enroque negro y, como negras, cuida tu gran alfil de b7: es la pieza estrella del final.',
                zoneSquares: [
                  { square: 'd1', tone: 'blue' },
                  { square: 'd4', tone: 'blue' },
                  { square: 'd5', tone: 'blue' },
                  { square: 'b7', tone: 'green' },
                  { square: 'c5', tone: 'yellow' },
                ],
                highlightSquares: [
                  { square: 'c5', brush: 'yellow' },
                  { square: 'd3', brush: 'green' },
                  { square: 'b7', brush: 'green' },
                  { square: 'b5', brush: 'red' },
                ],
                arrows: [
                  { from: 'd4', to: 'c5', brush: 'blue' },
                  { from: 'd4', to: 'd5', brush: 'green' },
                ],
                demoMoves: [
                  {
                    uci: 'd4c5',
                    caption:
                      '11.dxc5. Resuelve la tensión abriendo la columna d mientras el rey negro sigue en el centro.',
                    arrows: [{ from: 'd7', to: 'c5', brush: 'yellow' }],
                    highlightSquares: [{ square: 'c5', brush: 'yellow' }],
                  },
                  {
                    uci: 'd7c5',
                    caption:
                      '11...Cxc5. El caballo negro ocupa un puesto activo en c5 atacando el alfil de d3 y el peón de e4.',
                    arrows: [
                      { from: 'c5', to: 'd3', brush: 'red' },
                      { from: 'c5', to: 'e4', brush: 'red' },
                    ],
                    highlightSquares: [{ square: 'c5', brush: 'green' }],
                  },
                  {
                    uci: 'd3c2',
                    caption:
                      '12.Ac2! El alfil se retira a una casilla útil sin dejarse cambiar, conservando la diagonal hacia h7 y sosteniendo e4.',
                    arrows: [{ from: 'c2', to: 'h7', brush: 'green' }],
                    highlightSquares: [{ square: 'c2', brush: 'green' }],
                  },
                  {
                    uci: 'd8c7',
                    caption:
                      '12...Dc7. La dama negra defiende e5, vigila la columna c y prepara ...Ae7 y ...O-O; las blancas responderán De2 y Td1.',
                    arrows: [{ from: 'd1', to: 'e2', brush: 'blue' }],
                    highlightSquares: [{ square: 'c7', brush: 'yellow' }],
                  },
                ],
              },
              {
                fen: 'rnbqkb1r/pp2pppp/2p2n2/8/2pP4/2N2N2/PP2PPPP/R1BQKB1R w KQkq - 0 5',
                orientation: 'w',
                headline: 'La Eslava clásica: la palanca a4 y el alfil fuera de la cadena',
                explanation:
                  'En la Defensa Eslava pura (1.d4 d5 2.c4 c6 3.Cf3 Cf6 4.Cc3 dxc4), las negras capturan en c4 sin haber jugado ...e6 todavía. Las blancas juegan 5.a4! para impedir que las negras sostengan el peón con ...b5 cómodamente, y las negras aprovechan para sacar su alfil de casillas claras a f5 ANTES de cerrar el triángulo con ...e6.',
                tip: 'Error de club en la Eslava: aferrarse al peón de c4 con ...b5? olvidando la palanca a4, o jugar ...e6 demasiado pronto encerrando tu propio alfil de c8.',
                zoneSquares: [
                  { square: 'a4', tone: 'blue' },
                  { square: 'b5', tone: 'red' },
                  { square: 'c4', tone: 'yellow' },
                ],
                highlightSquares: [
                  { square: 'c4', brush: 'yellow' },
                  { square: 'b5', brush: 'red' },
                  { square: 'f5', brush: 'green' },
                ],
                arrows: [
                  { from: 'a2', to: 'a4', brush: 'blue' },
                  { from: 'c8', to: 'f5', brush: 'yellow' },
                ],
                demoMoves: [
                  {
                    uci: 'a2a4',
                    caption:
                      '5.a4! La jugada clave de la Eslava: frena ...b5 y asegura la recuperación del peón de c4 con ventaja central.',
                    arrows: [{ from: 'a4', to: 'b5', brush: 'blue' }],
                    highlightSquares: [
                      { square: 'a4', brush: 'green' },
                      { square: 'b5', brush: 'red' },
                    ],
                  },
                  {
                    uci: 'c8f5',
                    caption:
                      '5...Af5! El alfil sale fuera del futuro triángulo antes de jugar ...e6 y controla la importante casilla e4.',
                    arrows: [{ from: 'f5', to: 'e4', brush: 'green' }],
                    highlightSquares: [{ square: 'f5', brush: 'green' }],
                  },
                  {
                    uci: 'e2e3',
                    caption:
                      '6.e3. Abre paso al alfil de f1 para recuperar el peón de c4 con desarrollo cómodo.',
                    arrows: [{ from: 'f1', to: 'c4', brush: 'blue' }],
                    highlightSquares: [{ square: 'c4', brush: 'yellow' }],
                  },
                  {
                    uci: 'e7e6',
                    caption:
                      '6...e6. Ahora sí se completa el triángulo c6-d5-e6, pero con el alfil de casillas claras felizmente activo en f5.',
                    arrows: [{ from: 'f1', to: 'c4', brush: 'blue' }],
                    highlightSquares: [
                      { square: 'c6', brush: 'yellow' },
                      { square: 'e6', brush: 'yellow' },
                      { square: 'f5', brush: 'green' },
                    ],
                  },
                ],
              },
            ],
          },
          {
            id: 'pawn-s7-p1',
            sectionId: 'pawn-s7',
            kind: 'practice',
            title: 'Práctica: Rupturas del triángulo y castigo en la Eslava',
            subtitle:
              '3 ejercicios con piezas completas en la Eslava y la Semieslava Merano',
            exercises: [
              {
                id: 'pawn-s7-p1-e1',
                fen: 'r2qkb1r/1b1n1ppp/p1p1pn2/1p6/3PP3/2NB1N2/PP3PPP/R1BQ1RK1 b kq - 0 10',
                orientation: 'b',
                prompt:
                  'Las blancas acaban de jugar 10.e4 amenazando arrollarte con e5. Rompe el triángulo con la jugada liberadora temática de la Merano y golpea su centro.',
                lastMove: ['e3', 'e4'],
                steps: [
                  {
                    acceptedUcis: ['c6c5'],
                    opponentReplyUci: 'e4e5',
                    praise:
                      '¡10...c5! Ruptura obligada e ideal en la Merano: abres la gran diagonal de tu alfil de b7 y atacas el centro blanco justo a tiempo.',
                    commonMistakes: {
                      f8e7: '10...Ae7 permite 11.e5 Cd5 12.Ce4 con enorme ventaja de espacio blanca sin contrajuego negro.',
                    },
                    whyNotHint:
                      'Libera tu alfil de b7 y ataca d4 rompiendo el triángulo con el peón de c6.',
                    hintArrow: { from: 'c6', to: 'c5', brush: 'green' },
                    highlightSquares: [
                      { square: 'c5', brush: 'green' },
                      { square: 'b7', brush: 'blue' },
                    ],
                  },
                  {
                    acceptedUcis: ['c5d4'],
                    praise:
                      '¡11...cxd4! Contraatacas el caballo de c3 mientras tu caballo de f6 queda salvado por la táctica: el centro blanco salta por los aires.',
                    commonMistakes: {
                      f6d5: 'Retirar el caballo sin capturar en d4 permite a las blancas mantener intacto su centro d4-e5.',
                    },
                    whyNotHint:
                      'No retires el caballo de f6 todavía: contraataca capturando en d4 con tu peón de c5.',
                    hintArrow: { from: 'c5', to: 'd4', brush: 'green' },
                    highlightSquares: [
                      { square: 'd4', brush: 'green' },
                      { square: 'c3', brush: 'red' },
                    ],
                  },
                ],
              },
              {
                id: 'pawn-s7-p1-e2',
                fen: 'rnbqkb1r/pp2pppp/2p2n2/3p4/2PP4/4PN2/PP3PPP/RNBQKB1R b KQkq - 0 4',
                orientation: 'b',
                prompt:
                  'En esta Eslava tranquila las blancas jugaron 4.e3. Aprovecha antes de cerrar con ...e6 para sacar tu alfil de casillas claras fuera del triángulo.',
                steps: [
                  {
                    acceptedUcis: ['c8f5', 'c8g4'],
                    opponentReplyUci: 'b1c3',
                    praise:
                      '¡Excelente! Sacar el alfil a f5 (o g4) antes de jugar ...e6 es la gran virtud de la Defensa Eslava: evitas quedarte con un alfil malo encerrado.',
                    commonMistakes: {
                      e7e6: 'Jugar 4...e6 ahora encierra sin necesidad tu alfil de c8 cuando podías desarrollarlo libremente primero.',
                    },
                    whyNotHint:
                      'No cierres el camino de tu alfil de c8 todavía: sácalo primero a f5 o g4.',
                    hintArrow: { from: 'c8', to: 'f5', brush: 'green' },
                    highlightSquares: [
                      { square: 'c8', brush: 'yellow' },
                      { square: 'f5', brush: 'green' },
                    ],
                  },
                  {
                    acceptedUcis: ['e7e6'],
                    praise:
                      '¡Ahora sí 5...e6! Has construido el triángulo indestructible c6-d5-e6 y tu alfil de casillas claras ya trabaja activo fuera de la cadena.',
                    commonMistakes: {
                      d5c4: 'No hace falta ceder el centro todavía; completa tu triángulo sólido con ...e6.',
                    },
                    whyNotHint:
                      'Con el alfil ya desarrollado fuera de la cadena, completa el triángulo sólido jugando ...e6.',
                    hintArrow: { from: 'e7', to: 'e6', brush: 'green' },
                    highlightSquares: [
                      { square: 'c6', brush: 'yellow' },
                      { square: 'd5', brush: 'yellow' },
                      { square: 'e6', brush: 'green' },
                    ],
                  },
                ],
              },
              {
                id: 'pawn-s7-p1-e3',
                fen: 'rnbqkb1r/p3pppp/2p2n2/1p6/P1pP4/2N2N2/1P2PPPP/R1BQKB1R w KQkq - 0 6',
                orientation: 'w',
                prompt:
                  'Error clásico de club: tras tu jugada preventiva 5.a4, las negras se aferraron codiciosamente al peón de c4 jugando 5...b5?. Castiga de inmediato esa defensa defectuosa.',
                lastMove: ['b7', 'b5'],
                steps: [
                  {
                    acceptedUcis: ['a4b5'],
                    opponentReplyUci: 'c6b5',
                    praise:
                      '¡6.axb5! Destruyes la cadena que pretendía sostener c4 y dejas el peón de b5 indefenso tras la recaptura.',
                    commonMistakes: {
                      e2e4: 'Antes de jugar e4, cobra el error directo de 5...b5? con axb5 ganando material.',
                    },
                    whyNotHint:
                      'Tu peón de a4 y tu caballo de c3 controlan b5: captura en b5 de inmediato.',
                    hintArrow: { from: 'a4', to: 'b5', brush: 'green' },
                    highlightSquares: [
                      { square: 'b5', brush: 'red' },
                      { square: 'c4', brush: 'yellow' },
                    ],
                  },
                  {
                    acceptedUcis: ['c3b5'],
                    praise:
                      '¡7.Cxb5! Recuperas el peón con ganancia de espacio, la columna a se abre para tu torre y el peón negro de c4 caerá enseguida.',
                    commonMistakes: {
                      e2e3: '¡El peón de b5 está colgado! Captúralo con tu caballo de c3.',
                    },
                    whyNotHint:
                      'El peón negro de b5 no tiene defensores: cóbralo con el caballo de c3.',
                    hintArrow: { from: 'c3', to: 'b5', brush: 'green' },
                    highlightSquares: [{ square: 'b5', brush: 'green' }],
                  },
                ],
              },
            ],
          },
        ],
      },

      // ---------------------------------------------------------------------
      // SECCIÓN 8 · Caro-Kann y Francesa del Cambio (simetría y ruptura c4/...c5)
      // ---------------------------------------------------------------------
      {
        id: 'pawn-s8',
        number: 8,
        chapterNumber: 2,
        title: 'Caro-Kann y Francesa del Cambio (simetría y ruptura c4/...c5)',
        summary:
          'Domina la lucha en estructuras simétricas y casi simétricas: columna e abierta, maniobra Cd2-f1-g3, ruptura c4/...c5 bien preparada y la mayoría blanca de dama en la Caro-Kann del Cambio.',
        lessons: [
          {
            id: 'pawn-s8-t1',
            sectionId: 'pawn-s8',
            kind: 'theory',
            title: 'Teoría: Romper la simetría y aprovechar la mayoría',
            subtitle:
              'El esqueleto del Cambio, la preparación de c4 en la Francesa y el plan en la Caro-Kann',
            theorySteps: [
              {
                fen: '6k1/pp3ppp/2p5/3p4/3P4/2P5/PP3PPP/6K1 w - - 0 1',
                orientation: 'w',
                isSkeletonSlide: true,
                headline: 'Esqueleto del Cambio: simetría c3-d4 contra c6-d5',
                explanation:
                  'En la Francesa del Cambio desaparecen los peones de e y queda la columna e completamente abierta (sombreada en verde) con simetría c3-d4 contra c6-d5. Ningún peón controla e5 ni e4 (puestos avanzados de caballo). La simetría se rompe con c4 (flecha azul) o ...c5 (flecha amarilla), abriendo la columna c; quien rompe sin piezas detrás se queda con un peón aislado débil.',
                tip: 'En la Caro-Kann del Cambio (3.exd5 cxd5) desaparece el peón negro de c6: esa pequeña asimetría da a las blancas mayoría 4 contra 3 en el flanco de dama y a las negras 4 contra 3 en el flanco de rey.',
                zoneSquares: [
                  { square: 'e2', tone: 'green' },
                  { square: 'e3', tone: 'green' },
                  { square: 'e4', tone: 'green' },
                  { square: 'e5', tone: 'green' },
                  { square: 'e6', tone: 'green' },
                  { square: 'e7', tone: 'green' },
                  { square: 'c3', tone: 'blue' },
                  { square: 'c4', tone: 'blue' },
                  { square: 'c5', tone: 'blue' },
                  { square: 'c6', tone: 'blue' },
                ],
                highlightSquares: [
                  { square: 'c3', brush: 'yellow' },
                  { square: 'd4', brush: 'yellow' },
                  { square: 'c6', brush: 'yellow' },
                  { square: 'd5', brush: 'yellow' },
                  { square: 'e5', brush: 'green' },
                  { square: 'e4', brush: 'green' },
                  { square: 'd3', brush: 'red' },
                  { square: 'd6', brush: 'red' },
                ],
                arrows: [
                  { from: 'c3', to: 'c4', brush: 'blue' },
                  { from: 'c6', to: 'c5', brush: 'yellow' },
                ],
              },
              {
                fen: 'r1bqr1k1/pp3ppp/2pb1nn1/3p4/3P4/2PB1NN1/PP3PPP/R1BQR1K1 w - - 8 12',
                orientation: 'w',
                headline: 'Plan modelo en la Francesa del Cambio: Dc2 y ruptura c4',
                explanation:
                  'Las blancas ya disputaron la columna e (Te1) y completaron la maniobra clásica Cd2-f1-g3 para despejar al alfil de c1 y vigilar f5. Ahora colocan la dama en c2 (batería sobre h7 y apoyo detrás de c3) para lanzar 13.c4! Fíjate en los dos errores típicos de club: copiar en espejo sin pensar (...Dc7 expone la dama en la columna c) y capturar ...dxc4? por rutina regalando un tiempo al alfil de d3.',
                tip: 'Conserva tu alfil de d3 (apunta a h7 y apoya c4): cambiar Axd6 por costumbre libera la dama negra y apaga tu iniciativa.',
                zoneSquares: [
                  { square: 'e1', tone: 'green' },
                  { square: 'e5', tone: 'green' },
                  { square: 'c3', tone: 'blue' },
                  { square: 'c4', tone: 'blue' },
                ],
                highlightSquares: [
                  { square: 'c2', brush: 'green' },
                  { square: 'c4', brush: 'blue' },
                  { square: 'd3', brush: 'green' },
                  { square: 'e5', brush: 'green' },
                ],
                arrows: [
                  { from: 'd1', to: 'c2', brush: 'green' },
                  { from: 'c3', to: 'c4', brush: 'blue' },
                ],
                demoMoves: [
                  {
                    uci: 'd1c2',
                    caption:
                      '12.Dc2! Crea la batería sobre h7 y respalda la futura ruptura c4 con artillería detrás.',
                    arrows: [
                      { from: 'c2', to: 'h7', brush: 'green' },
                      { from: 'c3', to: 'c4', brush: 'blue' },
                    ],
                    highlightSquares: [{ square: 'c2', brush: 'green' }],
                  },
                  {
                    uci: 'd8c7',
                    caption:
                      '12...Dc7. Copiar en espejo empieza a fallar: la dama negra queda en la columna c que las blancas van a abrir.',
                    arrows: [{ from: 'c3', to: 'c4', brush: 'blue' }],
                    highlightSquares: [{ square: 'c7', brush: 'red' }],
                  },
                  {
                    uci: 'c3c4',
                    caption:
                      '13.c4! La ruptura llega con todas las piezas listas; mantener la tensión era lo sano para las negras.',
                    arrows: [{ from: 'c4', to: 'd5', brush: 'blue' }],
                    highlightSquares: [{ square: 'c4', brush: 'green' }],
                  },
                  {
                    uci: 'd5c4',
                    caption:
                      '13...dxc4? Error de club: aclara el centro gratis, regala un tiempo al alfil de d3 y deja c6 vulnerable.',
                    arrows: [{ from: 'd3', to: 'c4', brush: 'green' }],
                    highlightSquares: [{ square: 'c6', brush: 'red' }],
                  },
                  {
                    uci: 'd3c4',
                    caption:
                      '14.Axc4! El alfil apunta a f7, las blancas ganan actividad real y la amenaza d5 ya está en el aire.',
                    arrows: [
                      { from: 'c4', to: 'f7', brush: 'green' },
                      { from: 'd4', to: 'd5', brush: 'blue' },
                    ],
                    highlightSquares: [
                      { square: 'c4', brush: 'green' },
                      { square: 'f7', brush: 'red' },
                    ],
                  },
                ],
              },
              {
                fen: '2r2rk1/pp1qbppp/2n1pn2/3p4/3P1Bb1/1QPB1N2/PP1N1PPP/R3R1K1 w - - 6 12',
                orientation: 'w',
                headline: 'Caro-Kann del Cambio: el puesto e5 y la mayoría de dama',
                explanation:
                  'En la Caro-Kann del Cambio (3.exd5 cxd5) no existe peón negro en c6. Eso transforma la estrategia: las blancas tienen el puesto avanzado e5 sostenido por Te1 y Af4, además de una mayoría sana de 4 contra 3 en el flanco de dama (a2-b2-c3-d4 contra a7-b7-d5) que puede crear un peón pasado lejano si el juego llega al final.',
                tip: 'En la Caro-Kann del Cambio, un caballo blanco en e5 sostenido por Te1 y Af4 presiona el centro y el flanco de rey; si las negras cambian damas, la mayoría blanca de dama brilla en el final.',
                zoneSquares: [
                  { square: 'e5', tone: 'green' },
                  { square: 'a2', tone: 'blue' },
                  { square: 'b2', tone: 'blue' },
                  { square: 'c3', tone: 'blue' },
                ],
                highlightSquares: [
                  { square: 'e5', brush: 'green' },
                  { square: 'b7', brush: 'red' },
                  { square: 'f4', brush: 'green' },
                ],
                arrows: [
                  { from: 'f3', to: 'e5', brush: 'green' },
                  { from: 'b3', to: 'b7', brush: 'blue' },
                ],
                demoMoves: [
                  {
                    uci: 'f3e5',
                    caption:
                      '12.Ce5! Ocupa el puesto avanzado clásico de la estructura atacando la dama de d7 y el alfil de g4.',
                    arrows: [
                      { from: 'e5', to: 'd7', brush: 'green' },
                      { from: 'e5', to: 'g4', brush: 'green' },
                    ],
                    highlightSquares: [{ square: 'e5', brush: 'green' }],
                  },
                  {
                    uci: 'c6e5',
                    caption:
                      '12...Cxe5. Las negras se ven obligadas a cambiar ese molesto caballo central.',
                    arrows: [{ from: 'f4', to: 'e5', brush: 'green' }],
                    highlightSquares: [{ square: 'e5', brush: 'yellow' }],
                  },
                  {
                    uci: 'f4e5',
                    caption:
                      '13.Axe5. El alfil toma el relevo en e5 dominando el tablero y manteniendo sana la mayoría blanca del flanco de dama.',
                    arrows: [
                      { from: 'e5', to: 'f6', brush: 'green' },
                      { from: 'e5', to: 'b8', brush: 'blue' },
                    ],
                    highlightSquares: [{ square: 'e5', brush: 'green' }],
                  },
                  {
                    uci: 'g4h5',
                    caption:
                      '13...Ah5. Las negras intentan cambiar su alfil por el de e5 con ...Ag6, mientras las blancas preparan Te3 o el avance de su mayoría con a4-b4.',
                    arrows: [{ from: 'e1', to: 'e3', brush: 'blue' }],
                    highlightSquares: [{ square: 'h5', brush: 'yellow' }],
                  },
                ],
              },
            ],
          },
          {
            id: 'pawn-s8-p1',
            sectionId: 'pawn-s8',
            kind: 'practice',
            title: 'Práctica: Maniobras, ruptura ...c5 y dominio de e5',
            subtitle:
              '3 ejercicios completos en la Francesa del Cambio y la Caro-Kann del Cambio',
            exercises: [
              {
                id: 'pawn-s8-p1-e1',
                fen: 'r1b2rk1/ppqn1ppp/2pb1n2/3p4/3P4/2PB1N2/PP1N1PPP/R1BQR1K1 w - - 4 10',
                orientation: 'w',
                prompt:
                  'En esta Francesa del Cambio tu caballo de d2 estorba al alfil de c1 y a tu dama. Ejecuta la maniobra clásica de dos pasos que lo lleva hacia el flanco de rey.',
                steps: [
                  {
                    acceptedUcis: ['d2f1'],
                    opponentReplyUci: 'f8e8',
                    praise:
                      '¡10.Cf1! Despejas la diagonal del alfil de c1, liberas la segunda fila para Dc2 y encaminas el caballo hacia g3 y f5.',
                    commonMistakes: {
                      c3c4: 'Romper con c4 sin Dc2 y sin haber recolocado el caballo de d2 regala actividad y puede dejar d4 aislado sin apoyo.',
                      d3h7: 'No hay sacrificio válido en h7 porque el caballo negro de f6 defiende h7.',
                    },
                    whyNotHint:
                      'Recoloca el caballo de d2 por la ruta clásica f1-g3 para despejar al alfil de c1.',
                    hintArrow: { from: 'd2', to: 'f1', brush: 'green' },
                    highlightSquares: [
                      { square: 'd2', brush: 'yellow' },
                      { square: 'f1', brush: 'green' },
                    ],
                  },
                  {
                    acceptedUcis: ['f1g3'],
                    praise:
                      '¡11.Cg3! El caballo ya amenaza saltar a f5 tocando Ad6 y g7, controla e4 y deja todo listo para Dc2 y c4.',
                    commonMistakes: {
                      e1e8: 'Cambiar torres en e8 sin necesidad cede la columna abierta a la pieza que recapture.',
                    },
                    whyNotHint:
                      'Completa la maniobra llevando el caballo de f1 a g3 para mirar la casilla fuerte f5.',
                    hintArrow: { from: 'f1', to: 'g3', brush: 'green' },
                    highlightSquares: [
                      { square: 'g3', brush: 'green' },
                      { square: 'f5', brush: 'blue' },
                    ],
                  },
                ],
              },
              {
                id: 'pawn-s8-p1-e2',
                fen: 'r3r1k1/ppqn1ppp/2pb1n2/3p4/3P2bB/2PB1N2/PPQN1PPP/R3R1K1 b - - 3 12',
                orientation: 'b',
                prompt:
                  'Tus piezas ya están coordinadas (Te8, Dc7, Cd7, Ad6) y las blancas acaban de perder un tiempo retirando su alfil a h4. Rompe la simetría con la palanca negra y activa tu alfil.',
                lastMove: ['g5', 'h4'],
                steps: [
                  {
                    acceptedUcis: ['c6c5'],
                    opponentReplyUci: 'd4c5',
                    praise:
                      '¡12...c5! Ruptura impecable cuando todas tus piezas están listas: atacas d4 y tomas la iniciativa en el centro.',
                    commonMistakes: {
                      d6f4: 'Sin romper con ...c5, la estructura queda estática y las blancas consolidan tranquilamente.',
                    },
                    whyNotHint:
                      'Desafía el centro blanco con la ruptura temática negra ...c5 ahora que tus torres y dama la respaldan.',
                    hintArrow: { from: 'c6', to: 'c5', brush: 'green' },
                    highlightSquares: [
                      { square: 'c5', brush: 'green' },
                      { square: 'd4', brush: 'red' },
                    ],
                  },
                  {
                    acceptedUcis: ['d6c5', 'd7c5'],
                    praise:
                      '¡Perfecto! Recapturas con pieza activa logrando excelente juego de piezas y presión sobre el centro blanco.',
                    commonMistakes: {
                      g4f3: 'Recaptura primero el peón de c5 antes de entregar tu alfil.',
                    },
                    whyNotHint:
                      'Recaptura en c5 con tu alfil de d6 (o el caballo de d7) para centralizar con actividad.',
                    hintArrow: { from: 'd6', to: 'c5', brush: 'green' },
                    highlightSquares: [{ square: 'c5', brush: 'green' }],
                  },
                ],
              },
              {
                id: 'pawn-s8-p1-e3',
                fen: 'r4rk1/1p1qbppp/p1n1pn2/3p4/3P1Bb1/1QPB1N2/PP1N1PPP/4RRK1 w - - 0 12',
                orientation: 'w',
                prompt:
                  'Las negras jugaron una jugada lenta (11...a6?) descuidando la casilla e5, el puesto avanzado que ningún peón negro controla en la Caro-Kann del Cambio. Castígalo al instante.',
                lastMove: ['a7', 'a6'],
                steps: [
                  {
                    acceptedUcis: ['f3e5'],
                    opponentReplyUci: 'c6e5',
                    praise:
                      '¡12.Ce5! Saltas al puesto avanzado con doble ataque sobre la dama de d7 y el alfil de g4, apoyado por tu torre en e1 y el alfil de f4.',
                    commonMistakes: {
                      h2h3: 'Echar al alfil con h3 ahora deja escapar la ganancia de tiempo inmediata con Ce5.',
                    },
                    whyNotHint:
                      'Planta tu caballo de f3 en el puesto avanzado e5 atacando dama y alfil a la vez.',
                    hintArrow: { from: 'f3', to: 'e5', brush: 'green' },
                    highlightSquares: [
                      { square: 'e5', brush: 'green' },
                      { square: 'd7', brush: 'red' },
                      { square: 'g4', brush: 'red' },
                    ],
                  },
                  {
                    acceptedUcis: ['f4e5', 'd4e5'],
                    praise:
                      '¡Muy bien! Retomas en e5 consolidando tu dominio central y dejando lista la presión sobre el flanco de rey y tu mayoría en el flanco de dama.',
                    commonMistakes: {
                      e1e5: 'Tomar de torre en e5 bloquea tus propias piezas menores; es mucho más natural recapturar de alfil (Axe5) o de peón (dxe5).',
                    },
                    whyNotHint:
                      'Recaptura en e5 con tu alfil de f4 (manteniendo la estructura sana) o con tu peón de d4 (echando a Cf6).',
                    hintArrow: { from: 'f4', to: 'e5', brush: 'green' },
                    highlightSquares: [{ square: 'e5', brush: 'green' }],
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
