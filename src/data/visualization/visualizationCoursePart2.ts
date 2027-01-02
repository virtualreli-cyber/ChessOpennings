import type { FundamentalChapter } from '../../types/fundamentals';

/**
 * Curso de Visualización y Cálculo Mental (Parte 2: Capítulos 3 y 4 · Secciones 5–8)
 * Basado en el método progresivo de 8 lecciones documentado en docs/darksquares-visualizacion-calculo.md.
 *
 * Todas las explicaciones están redactadas para escucharse con claridad por síntesis de voz en español.
 */
export const VISUALIZATION_CHAPTERS_PART2: FundamentalChapter[] = [
  // =========================================================================
  // CAPÍTULO 3 · MEMORIA POSICIONAL Y ACTUALIZACIÓN MENTAL (Secciones 5 y 6)
  // =========================================================================
  {
    number: 3,
    title: 'Memoria Posicional y Actualización',
    levelLabel: 'Avanzado',
    accentColor: '#0284C7',
    bannerGradient: 'from-[#075985] via-[#0284C7] to-[#0EA5E9]',
    sections: [
      // ---------------------------------------------------------------------
      // SECCIÓN 5 · Memoria de posición (chunking y reconstrucción)
      // ---------------------------------------------------------------------
      {
        id: 'vis-s5',
        number: 5,
        chapterNumber: 3,
        title: 'Memoria de posición: bloques y reconstrucción',
        summary:
          'Aprende por qué los maestros recuerdan treinta piezas usando apenas cinco bloques con sentido, el esqueleto de peones y los tres conteos de seguridad.',
        lessons: [
          {
            id: 'vis-s5-t1',
            sectionId: 'vis-s5',
            kind: 'theory',
            title: 'Teoría: Agrupar en bloques, no memorizar casillas',
            subtitle: 'La ciencia de Chase y Simon aplicada a tu tablero mental',
            theorySteps: [
              {
                fen: 'r1bq1rk1/pp2ppbp/2np1np1/8/3PP3/2N2N2/PP2BPPP/R1BQ1RK1 w - - 4 9',
                orientation: 'w',
                headline: 'El secreto del maestro: agrupar en bloques',
                explanation:
                  'En los célebres estudios de de Groot y de Chase y Simon, los grandes maestros reconstruyen una posición real casi entera tras mirarla cinco segundos, pero si las piezas se colocan al azar rinden igual que un principiante. Nuestra memoria de trabajo apenas retiene unos cuatro bloques. El maestro no memoriza treinta y dos piezas sueltas: comprime el tablero en grupos con sentido, como "enroque corto", "fianchetto negro" y "centro clásico".',
                tip: 'Incluso las personas con afantasía, que no ven imágenes fotográficas en la mente, pueden jugar fuerte a ciegas porque la memoria experta es estructural y relacional, no una foto.',
                zoneSquares: [
                  { square: 'f8', tone: 'blue' },
                  { square: 'g8', tone: 'blue' },
                  { square: 'f7', tone: 'blue' },
                  { square: 'g6', tone: 'blue' },
                  { square: 'h7', tone: 'blue' },
                  { square: 'g7', tone: 'blue' },
                  { square: 'd4', tone: 'green' },
                  { square: 'e4', tone: 'green' },
                  { square: 'f1', tone: 'yellow' },
                  { square: 'g1', tone: 'yellow' },
                  { square: 'f2', tone: 'yellow' },
                  { square: 'g2', tone: 'yellow' },
                  { square: 'h2', tone: 'yellow' },
                ],
              },
              {
                fen: 'r1bq1rk1/pp2ppbp/2np1np1/8/3PP3/2N2N2/PP2BPPP/R1BQ1RK1 w - - 4 9',
                orientation: 'w',
                headline: 'El esqueleto de peones y el orden fijo de escaneo',
                explanation:
                  'Los peones se mueven poco y actúan como la columna vertebral de la posición. Codifica siempre primero los peones de ambos bandos y cuelga después las piezas encima de ese esqueleto. Para no olvidar ninguna pieza al repasar de memoria, sigue siempre el mismo orden: primero peones, luego reyes y enroques, después torres, alfiles por color, caballos y por último las damas.',
                tip: 'Una sola palabra, "enroque corto", coloca seis piezas de golpe: rey en g1, torre en f1, peones en f2, g2 y h2, y a menudo el caballo en f3.',
                highlightSquares: [
                  { square: 'd4', brush: 'green' },
                  { square: 'e4', brush: 'green' },
                  { square: 'd6', brush: 'blue' },
                  { square: 'e7', brush: 'blue' },
                  { square: 'g6', brush: 'blue' },
                ],
              },
              {
                fen: 'r1bq1rk1/pp2ppbp/2np1np1/8/3PP3/2N2N2/PP2BPPP/R1BQ1RK1 w - - 4 9',
                orientation: 'w',
                headline: 'El test del vistazo y los tres conteos de alarma',
                explanation:
                  'El ejercicio rey de memoria es el test del vistazo: observa una posición real entre cinco y diez segundos, ocúltala, reconstrúyela y di en voz alta las amenazas y planes. Nunca entrenes con posiciones aleatorias porque no contienen significado. Antes de confiar en un recuerdo, haz tres comprobaciones rápidas: el material total, cuántos peones hay por columna y el color exacto de cada alfil.',
                tip: 'Recuerda siempre esta diferencia: reconstruir desde cero es entrenar en el gimnasio; durante una partida real solo actualizas el cambio de la última jugada.',
                highlightSquares: [
                  { square: 'e2', brush: 'yellow' },
                  { square: 'c1', brush: 'blue' },
                  { square: 'g7', brush: 'blue' },
                  { square: 'c8', brush: 'yellow' },
                ],
              },
            ],
          },
          {
            id: 'vis-s5-p1',
            sectionId: 'vis-s5',
            kind: 'practice',
            title: 'Práctica: Reconoce y ataca el bloque',
            subtitle: 'Lee la estructura entera como un único conjunto',
            exercises: [
              {
                id: 'vis-s5-e1',
                fen: 'r1bq1rk1/pp2ppbp/2np1np1/8/3PP3/2N1BN2/PP2BPPP/R2Q1RK1 w - - 5 9',
                orientation: 'w',
                prompt:
                  'Identifica el bloque de fianchetto negro alrededor de g7. Conecta tu dama con el alfil de e3 para formar la batería clásica que apunta a la casilla h6.',
                steps: [
                  {
                    acceptedUcis: ['d1d2'],
                    praise:
                      'Muy bien. Al conectar la dama en d2 con el alfil de e3 creas un bloque táctico llamado batería, listo para cambiar el alfil oscuro del fianchetto en h6.',
                    whyNotHint:
                      'Une la dama con el alfil de e3 para formar la batería sobre h6: mueve la dama a d2.',
                    hintArrow: { from: 'd1', to: 'd2', brush: 'green' },
                  },
                ],
              },
              {
                id: 'vis-s5-e2',
                fen: 'r2q1rk1/pp2ppbp/2np1np1/8/3PP3/2N1BN2/PP1QBPPP/R4RK1 w - - 2 10',
                orientation: 'w',
                prompt:
                  'La batería ya está formada en d2 y e3. Ejecuta la jugada que ataca al bloque del fianchetto negro buscando eliminar su alfil de casillas oscuras.',
                steps: [
                  {
                    acceptedUcis: ['e3h6'],
                    praise:
                      'Exacto. Entender la función del bloque entero te ahorra memorizar cada pieza por separado: el alfil en h6 apunta directamente al defensor oscuro del enroque.',
                    whyNotHint:
                      'Avanza el alfil de e3 apoyado por la dama hasta h6.',
                    hintArrow: { from: 'e3', to: 'h6', brush: 'green' },
                  },
                ],
              },
              {
                id: 'vis-s5-e3',
                fen: 'r1bq1rk1/ppp2ppp/2n2n2/3p4/1bPP4/2N2N2/PP3PPP/R1BQKB1R w KQ - 0 7',
                orientation: 'w',
                prompt:
                  'El enroque blanco todavía no está cerrado. Desarrolla tu alfil de casillas claras para preparar en un solo concepto el bloque "enroque corto" en el siguiente turno.',
                steps: [
                  {
                    acceptedUcis: ['f1d3', 'f1e2'],
                    praise:
                      'Perfecto. Con un solo concepto, "preparar enroque corto", ya colocas mentalmente las seis piezas del refugio de rey en el siguiente turno.',
                    whyNotHint:
                      'Desarrolla tu alfil de casillas claras desde f1 hacia d3 o e2.',
                    hintArrow: { from: 'f1', to: 'd3', brush: 'green' },
                  },
                ],
              },
            ],
          },
          {
            id: 'vis-s5-c1',
            sectionId: 'vis-s5',
            kind: 'challenge',
            title: 'Desafío: Lee el enroque en un bloque',
            subtitle: 'Detecta la grieta de un escudo de peones',
            exercises: [
              {
                id: 'vis-s5-c-e1',
                fen: 'r4rk1/ppp2p1p/2n3p1/4q3/2B5/2P2Q2/PP3PPP/R4RK1 w - - 0 15',
                orientation: 'w',
                prompt:
                  'Observa la columna e abierta y el escudo negro adelantado a g6. Activa tu torre hacia la columna abierta con ganancia de tiempo atacando la dama negra.',
                steps: [
                  {
                    acceptedUcis: ['f1e1'],
                    praise:
                      'Excelente. Al leer la columna e abierta como un solo bloque de presión, ves de inmediato que la torre entra atacando la dama en e5.',
                    whyNotHint:
                      'Lleva la torre de f1 a e1 para atacar directamente la dama negra en e5.',
                    hintArrow: { from: 'f1', to: 'e1', brush: 'green' },
                  },
                ],
              },
              {
                id: 'vis-s5-c-e2',
                fen: 'r1bq1rk1/ppp2ppp/2n5/2b1p3/4P3/2NP1N2/PPP2PPP/R1BQ1RK1 b - - 0 8',
                orientation: 'b',
                prompt:
                  'Cambiamos al bando de las negras. Agrupa en un solo bloque el caballo blanco en f3 y la dama en d1, y clava ese caballo con tu alfil de casillas claras.',
                steps: [
                  {
                    acceptedUcis: ['c8g4'],
                    praise:
                      'Muy bien. Al leer el caballo y la dama como una única alineación, la clavada en g4 salta a la vista al instante.',
                    whyNotHint:
                      'Desarrolla tu alfil de casillas claras desde c8 clavando el caballo de f3 en g4.',
                    hintArrow: { from: 'c8', to: 'g4', brush: 'green' },
                  },
                ],
              },
            ],
          },
        ],
      },

      // ---------------------------------------------------------------------
      // SECCIÓN 6 · Secuencias de jugadas (modelo diff)
      // ---------------------------------------------------------------------
      {
        id: 'vis-s6',
        number: 6,
        chapterNumber: 3,
        title: 'Secuencias de jugadas: actualiza el cambio',
        summary:
          'Deja de recitar listas de jugadas y entrena la actualización mínima de dos casillas, las líneas descubiertas y los puntos de control.',
        lessons: [
          {
            id: 'vis-s6-t1',
            sectionId: 'vis-s6',
            kind: 'theory',
            title: 'Teoría: Una jugada es un cambio, no una lista',
            subtitle: 'Solo dos casillas cambian, pero las líneas cambian en todo el tablero',
            theorySteps: [
              {
                fen: 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1',
                orientation: 'w',
                headline: 'Piensa en posiciones, nunca en listas',
                explanation:
                  'El error clásico del principiante es memorizar la lista completa de jugadas y repetirla mentalmente desde el inicio cada turno. Eso colapsa enseguida. El jugador a ciegas retiene una sola cosa: la posición actual. Cuando oye "alfil a c4", la notación nombra la llegada y tú aportas la salida. Solo cambian dos casillas: la de origen queda vacía y la de destino recibe la pieza.',
                tip: 'Solo hay tres excepciones a las dos casillas: el enroque mueve cuatro casillas, la captura al paso borra un peón en una tercera casilla y la coronación cambia el tipo de pieza.',
                demoMoves: [
                  {
                    uci: 'e2e4',
                    caption:
                      'Actualiza solo e2 a e4. Al vaciarse e2, se abren dos diagonales: la de la dama hacia h5 y la del alfil hacia c4.',
                    highlightSquares: [
                      { square: 'e2', brush: 'yellow' },
                      { square: 'e4', brush: 'green' },
                    ],
                  },
                  {
                    uci: 'e7e5',
                    caption:
                      'Las negras vacían e7 y ocupan e5. No vuelvas a escanear las treinta y dos piezas: las otras treinta siguen quietas.',
                    highlightSquares: [
                      { square: 'e7', brush: 'yellow' },
                      { square: 'e5', brush: 'blue' },
                    ],
                  },
                  {
                    uci: 'f1c4',
                    caption:
                      'Verbaliza el cambio y su consecuencia: el alfil deja f1, llega a c4 y ahora apunta al peón de f7.',
                    arrows: [{ from: 'c4', to: 'f7', brush: 'green' }],
                    highlightSquares: [
                      { square: 'c4', brush: 'green' },
                      { square: 'f7', brush: 'red' },
                    ],
                  },
                  {
                    uci: 'b8c6',
                    caption:
                      'Caballo negro de b8 a c6: defiende e5. Punto de control: retén las piezas que salieron y sigue adelante.',
                    highlightSquares: [
                      { square: 'c6', brush: 'blue' },
                      { square: 'e5', brush: 'blue' },
                    ],
                  },
                ],
              },
              {
                fen: 'r1bqkb1r/pppp1ppp/2n5/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R b KQkq - 3 3',
                orientation: 'w',
                headline: 'Puntos de control y pasos firmes',
                explanation:
                  'Cada dos o tres jugadas haz una breve pausa para confirmar dónde están las piezas clave. Es el método de los pasos firmes de Jonathan Tisdall: si en algún momento la imagen se emborrona, detente y repite las últimas dos o tres jugadas en voz alta hasta que la foto vuelva a ser nítida. Nunca sigas calculando sobre una posición borrosa.',
                tip: 'Regla de oro para empezar: cuatro jugadas completamente limpias valen más que doce jugadas borrosas.',
                highlightSquares: [
                  { square: 'c4', brush: 'green' },
                  { square: 'f3', brush: 'green' },
                  { square: 'c6', brush: 'blue' },
                  { square: 'e5', brush: 'blue' },
                ],
              },
              {
                fen: 'r1bqkbnr/pppp1ppp/2n5/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR b KQkq - 3 3',
                orientation: 'w',
                headline: 'Pregunta siempre qué descubrió la casilla vaciada',
                explanation:
                  'Lo más barato de una jugada es mover dos casillas. Lo peligroso es el hueco que queda atrás: pregúntate qué fila, columna o diagonal atraviesa ahora la casilla vacía. En el Mate del Pastor, si las negras atacan la dama distraídas con el caballo en f6 sin mirar la amenaza de la batería dama y alfil, el jaque mate cae en f7 al instante.',
                tip: 'Unir el canal verbal con el visual ("dama a h5, ataca e5 y amenaza mate en f7") crea un punto de rescate si falla la memoria visual.',
                arrows: [
                  { from: 'c4', to: 'f7', brush: 'red' },
                  { from: 'h5', to: 'f7', brush: 'red' },
                ],
                demoMoves: [
                  {
                    uci: 'g8f6',
                    caption:
                      'Las negras atacan la dama con el caballo, pero dejan la diagonal h5-f7 sin defender.',
                    highlightSquares: [
                      { square: 'f6', brush: 'red' },
                      { square: 'f7', brush: 'red' },
                    ],
                  },
                  {
                    uci: 'h5f7',
                    caption:
                      'Jaque mate en f7. Verbalizar cada amenaza al actualizar te salva de este error.',
                    highlightSquares: [{ square: 'f7', brush: 'green' }],
                  },
                ],
              },
            ],
          },
          {
            id: 'vis-s6-p1',
            sectionId: 'vis-s6',
            kind: 'practice',
            title: 'Práctica: Actualiza la secuencia',
            subtitle: 'Encuentra la amenaza creada por la última jugada',
            exercises: [
              {
                id: 'vis-s6-e1',
                fen: 'r1bqkbnr/pppp1ppp/2n5/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR b KQkq - 3 3',
                orientation: 'b',
                prompt:
                  'Acaba de jugarse dama a h5. Actualiza tu tablero mental: las blancas amenazan mate en f7 y también atacan e5. Defiende el mate en f7 y protege e5 al mismo tiempo.',
                lastMove: ['d1', 'h5'],
                steps: [
                  {
                    acceptedUcis: ['g7g6'],
                    opponentReplyUci: 'h5f3',
                    praise:
                      'Exacto. El peón en g6 expulsa la dama y corta el ataque sobre f7 mientras el caballo en c6 sigue defendiendo e5.',
                    commonMistakes: {
                      g8f6: 'El caballo ataca la dama pero no impide dama por f7 jaque mate.',
                    },
                    whyNotHint:
                      'Necesitas cortar la acción de la dama sobre f7 sin abandonar e5: avanza el peón de g7 a g6.',
                    hintArrow: { from: 'g7', to: 'g6', brush: 'green' },
                  },
                  {
                    acceptedUcis: ['g8f6'],
                    praise:
                      'Muy bien. Ahora actualizas la nueva posición de la dama en f3 y desarrollas tu caballo cubriendo la amenaza en f7.',
                    whyNotHint:
                      'La dama en f3 vuelve a amenazar f7: saca el caballo a f6 para bloquear el ataque.',
                    hintArrow: { from: 'g8', to: 'f6', brush: 'green' },
                  },
                ],
              },
              {
                id: 'vis-s6-e2',
                fen: 'r1bqkb1r/ppp2ppp/2n2n2/3pp3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 0 5',
                orientation: 'w',
                prompt:
                  'Las negras avanzaron el peón a d5 abriendo la diagonal de su alfil y golpeando e4 y c4. Captura en d5 para actualizar el centro con ganancia de tiempo.',
                lastMove: ['d7', 'd5'],
                steps: [
                  {
                    acceptedUcis: ['e4d5'],
                    praise:
                      'Perfecto. Al desaparecer e4 y ocupar d5, ahora tu alfil de c4 sigue vivo y tu peón ataca al caballo en c6.',
                    whyNotHint:
                      'Captura con el peón de e4 en d5 para atacar el caballo de c6.',
                    hintArrow: { from: 'e4', to: 'd5', brush: 'green' },
                  },
                ],
              },
              {
                id: 'vis-s6-e3',
                fen: '6k1/5ppp/8/n7/8/8/1B3PPP/2R3K1 w - - 0 1',
                orientation: 'w',
                prompt:
                  'Actualiza el mapa de la octava fila: los peones negros en f7, g7 y h7 encierran a su propio rey en g8 y el caballo negro en a5 está muy lejos para bloquear. Da jaque mate en una jugada.',
                steps: [
                  {
                    acceptedUcis: ['c1c8'],
                    praise:
                      'Jaque mate en c8. Al comprobar antes de jugar que ninguna pieza negra cubre c8, confirmas que el mate es imparable.',
                    whyNotHint:
                      'Sube tu torre de c1 hasta c8 aprovechando la octava fila sin defensores.',
                    hintArrow: { from: 'c1', to: 'c8', brush: 'green' },
                  },
                ],
              },
            ],
          },
          {
            id: 'vis-s6-c1',
            sectionId: 'vis-s6',
            kind: 'challenge',
            title: 'Desafío: Líneas descubiertas',
            subtitle: 'Detecta la pieza clave en la diagonal o columna recién abierta',
            exercises: [
              {
                id: 'vis-s6-c-e1',
                fen: 'r2qkb1r/ppp2ppp/2n5/3np1B1/2B5/5N2/PPP2PPP/RN1QK2R w KQkq - 0 8',
                orientation: 'w',
                prompt:
                  'El peón de d7 ya no protege d5 y el caballo negro quedó vulnerable bajo la presión de tu alfil. Captura en d5 con tu alfil para dominar la diagonal hacia f7.',
                steps: [
                  {
                    acceptedUcis: ['c4d5'],
                    praise:
                      'Excelente. Tu alfil captura el caballo en d5 y mantiene la presión sobre las casillas claras alrededor del rey negro.',
                    whyNotHint:
                      'Captura el caballo indefenso de d5 con tu alfil de casillas claras en c4.',
                    hintArrow: { from: 'c4', to: 'd5', brush: 'green' },
                  },
                ],
              },
              {
                id: 'vis-s6-c-e2',
                fen: 'r2qk2r/ppp2ppp/2n5/1B1pN3/3P4/8/PPP2PPP/RNBQK2R w KQkq - 0 8',
                orientation: 'w',
                prompt:
                  'Actualiza el cambio de líneas: el caballo en c6 está clavado contra el rey en e8 por tu alfil de b5. Captura en c6 con el caballo para sacar partido de la clavada.',
                steps: [
                  {
                    acceptedUcis: ['e5c6'],
                    praise:
                      'Perfecto. Al capturar en c6 con el caballo fuerzas la recaptura y puedes cobrar material gracias a la alineación b5-c6-e8.',
                    whyNotHint:
                      'Tu caballo de e5 puede capturar en c6 aprovechando que el alfil de b5 clava esa diagonal hacia el rey.',
                    hintArrow: { from: 'e5', to: 'c6', brush: 'green' },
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
  // CAPÍTULO 4 · MATERIAL, TÁCTICA Y CÁLCULO A CIEGAS (Secciones 7 y 8)
  // =========================================================================
  {
    number: 4,
    title: 'Material, Táctica y Cálculo',
    levelLabel: 'Maestría',
    accentColor: '#0D9488',
    bannerGradient: 'from-[#115E59] via-[#0D9488] to-[#14B8A6]',
    sections: [
      // ---------------------------------------------------------------------
      // SECCIÓN 7 · Contabilidad de material (el «cementerio»)
      // ---------------------------------------------------------------------
      {
        id: 'vis-s7',
        number: 7,
        chapterNumber: 4,
        title: 'Contabilidad de material: el cementerio',
        summary:
          'No cuentes las treinta y dos piezas vivas: registra solo el pequeño montón de piezas capturadas y cancela cambios únicamente tras la recaptura.',
        lessons: [
          {
            id: 'vis-s7-t1',
            sectionId: 'vis-s7',
            kind: 'theory',
            title: 'Teoría: Cuenta lo que falta, no lo que queda',
            subtitle: 'Las dos pilas mentales y el peligro de las piezas fantasma',
            theorySteps: [
              {
                fen: 'r1bqkbnr/ppp2ppp/2np4/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 0 4',
                orientation: 'w',
                headline: 'El principio del cementerio',
                explanation:
                  'Seguir la posición y seguir el material son dos memorias distintas. Intentar contar todas las piezas vivas satura tu mente. Haz justo lo contrario: lleva la cuenta del cementerio, la pequeña lista de piezas capturadas. Imagina dos pilas al lado del tablero, blancas muertas a la izquierda y negras muertas a la derecha. Así recuerdas cuatro piezas caídas en lugar de treinta y dos vivas.',
                tip: 'La letra equis en notación solo dice en qué casilla murió la pieza, nunca qué pieza era. Antes de guardarla en el cementerio, nómbrala en voz alta: "el caballo toma el peón de e5".',
                highlightSquares: [
                  { square: 'f3', brush: 'green' },
                  { square: 'e5', brush: 'red' },
                ],
                arrows: [{ from: 'f3', to: 'e5', brush: 'green' }],
              },
              {
                fen: 'r1bqkb1r/ppp2ppp/2np1n2/4N3/2B1P3/8/PPPP1PPP/RNBQK2R b KQkq - 0 4',
                orientation: 'w',
                headline: 'Cancela tras la recaptura, jamás antes',
                explanation:
                  'Cuando se produce un cambio igual, caballo por caballo o peón por peón, cancela ambas piezas y quédate solo con el desequilibrio neto. Pero cuidado con la regla de oro: no taches un cambio hasta que la recaptura se haya jugado realmente. Si cancelas una jugada antes y el rival mete una jugada intermedia o un sacrificio, una pieza capturada seguirá viva como fantasma en tu cabeza.',
                tip: 'En una coronación el peón no va al cementerio: sale de los vivos y entra la nueva dama. Si luego capturan esa dama, no taches la dama original.',
                highlightSquares: [
                  { square: 'e5', brush: 'yellow' },
                  { square: 'c6', brush: 'blue' },
                ],
                demoMoves: [
                  {
                    uci: 'c6e5',
                    caption:
                      'Las negras recapturan en e5: ahora sí entra un caballo blanco en el cementerio junto al peón negro ya caído. Balance neto actual: un peón a favor de las blancas.',
                    highlightSquares: [{ square: 'e5', brush: 'blue' }],
                  },
                ],
              },
              {
                fen: 'r2qkb1r/ppp2ppp/2np4/4N3/2B1P1b1/2N5/PPPP1PPP/R1BQK2R w KQkq - 1 5',
                orientation: 'w',
                headline: 'Ejemplo clásico: el Mate de Legal',
                explanation:
                  'Sigue el cementerio en esta miniatura histórica. El caballo blanco ya está en e5. Al golpear en f7 con jaque, solo entra un peón negro en el cementerio. Tras la única respuesta legal del rey a e7, caballo a d5 remata con jaque mate.',
                tip: 'Cada tres o cuatro jugadas, o tras una serie de cambios, haz un recuento rápido por tipo: peones, torres, alfiles, caballos y dama.',
                arrows: [{ from: 'c4', to: 'f7', brush: 'green' }],
                demoMoves: [
                  {
                    uci: 'c4f7',
                    caption:
                      'Alfil por f7 jaque. Cementerio: peón negro en f7. El rey negro solo puede ir a e7.',
                    highlightSquares: [{ square: 'f7', brush: 'green' }],
                  },
                  {
                    uci: 'e8e7',
                    caption:
                      'El rey huye a e7. Ninguna pieza nueva cae todavía.',
                    highlightSquares: [{ square: 'e7', brush: 'red' }],
                  },
                  {
                    uci: 'c3d5',
                    caption:
                      'Caballo a d5 jaque mate. Aunque las negras hubieran amenazado la dama, el mate en el tablero siempre manda.',
                    highlightSquares: [{ square: 'd5', brush: 'green' }],
                  },
                ],
              },
            ],
          },
          {
            id: 'vis-s7-p1',
            sectionId: 'vis-s7',
            kind: 'practice',
            title: 'Práctica: Jugadas intermedias y recuento',
            subtitle: 'Evita piezas fantasma y cobra desequilibrios exactos',
            exercises: [
              {
                id: 'vis-s7-e1',
                fen: 'r2qkb1r/ppp2ppp/2np4/4N3/2B1P1b1/2N5/PPPP1PPP/R1BQK2R w KQkq - 1 5',
                orientation: 'w',
                prompt:
                  'En esta posición del Mate de Legal ya tienes el caballo en e5. Las negras atacan tu dama con el alfil en g4. En lugar de retirarla, inicia el remate capturando el peón de f7 con jaque.',
                steps: [
                  {
                    acceptedUcis: ['c4f7'],
                    opponentReplyUci: 'e8e7',
                    praise:
                      'Muy bien. Anota el peón negro de f7 en el cementerio y obliga al rey a salir a e7.',
                    whyNotHint:
                      'Ataca f7 con el alfil de c4 dando jaque al rey negro.',
                    hintArrow: { from: 'c4', to: 'f7', brush: 'green' },
                  },
                  {
                    acceptedUcis: ['c3d5'],
                    praise:
                      '¡Jaque mate! El cementerio apenas tuvo un peón negro, y el cálculo preciso castigó el descuido.',
                    whyNotHint:
                      'Salta con el caballo de c3 a d5 para dar jaque mate.',
                    hintArrow: { from: 'c3', to: 'd5', brush: 'green' },
                  },
                ],
              },
              {
                id: 'vis-s7-e2',
                fen: 'r1bq1rk1/ppp2ppp/2n5/3p4/3P4/2NB1N2/PPP2PPP/R2Q1RK1 w - - 0 10',
                orientation: 'w',
                prompt:
                  'Haz primero tu recuento de material: ambos bandos tienen dama, dos torres, siete peones y... las blancas tienen dos caballos y un alfil, mientras las negras tienen un caballo y un alfil. Con una pieza menor de ventaja, activa tu torre a la columna abierta para simplificar y dominar.',
                steps: [
                  {
                    acceptedUcis: ['f1e1'],
                    praise:
                      'Correcto. Contar el cementerio primero te confirmó que ya tienes un caballo de ventaja: ahora solo necesitas activar las torres y evitar contrajuego.',
                    whyNotHint:
                      'Activa tu torre de f1 colocándola en la columna abierta e1.',
                    hintArrow: { from: 'f1', to: 'e1', brush: 'green' },
                  },
                ],
              },
              {
                id: 'vis-s7-e3',
                fen: '4r1k1/pp3ppp/8/3b4/8/2N5/PP3PPP/4R1K1 w - - 0 1',
                orientation: 'w',
                prompt:
                  'Recuento exacto: cada bando tiene una torre, una pieza menor y cinco peones. Si capturas el alfil en d5 sin pensar, la torre negra entra en e1 y te da jaque mate. Encuentra la jugada correcta aprovechando la octava fila.',
                steps: [
                  {
                    acceptedUcis: ['e1e8'],
                    praise:
                      'Exacto. El jaque mate en e8 gana antes de que exista ninguna recaptura en d5.',
                    commonMistakes: {
                      c3d5: 'Error clásico: después de caballo por d5, la torre negra entra en e1 y te da jaque mate en la primera fila.',
                    },
                    whyNotHint:
                      'Mira la octava fila negra: tu torre captura en e8 con jaque mate inmediato.',
                    hintArrow: { from: 'e1', to: 'e8', brush: 'green' },
                  },
                ],
              },
            ],
          },
          {
            id: 'vis-s7-c1',
            sectionId: 'vis-s7',
            kind: 'challenge',
            title: 'Desafío: Intermedia antes de recapturar',
            subtitle: 'No canceles un cambio antes de ver la respuesta forzada',
            exercises: [
              {
                id: 'vis-s7-c-e1',
                fen: '3r2k1/pp3ppp/8/8/3n4/2N5/PP3PPP/3RR1K1 w - - 0 1',
                orientation: 'w',
                prompt:
                  'Hay un caballo negro en d4 defendido por la torre de d8. En lugar de cambiar a ciegas, observa la debilidad de la última fila negra y encuentra la jugada de ganancia neta.',
                steps: [
                  {
                    acceptedUcis: ['e1e8'],
                    opponentReplyUci: 'd8e8',
                    praise:
                      'Gran jugada intermedia. Obligas a la torre negra a abandonar la defensa del caballo en d4.',
                    whyNotHint:
                      'Usa el jaque en e8 con tu torre para desviar a la torre de d8.',
                    hintArrow: { from: 'e1', to: 'e8', brush: 'green' },
                  },
                  {
                    acceptedUcis: ['d1d4'],
                    praise:
                      '¡Perfecto! El cementerio registra una torre por lado y además un caballo negro extra. La desviación te dio una pieza limpia.',
                    whyNotHint:
                      'Ahora que la torre negra se fue a e8, el caballo de d4 está indefenso: captúralo con tu torre.',
                    hintArrow: { from: 'd1', to: 'd4', brush: 'green' },
                  },
                ],
              },
              {
                id: 'vis-s7-c-e2',
                fen: 'r4rk1/ppp2ppp/8/8/2B5/8/PPP2PPP/R3R1K1 w - - 0 1',
                orientation: 'w',
                prompt:
                  'Balance material rápido: cada bando tiene dos torres y seis peones, pero las blancas tienen un alfil vivo de ventaja. Cuando vas por delante en material, simplifica y toma la séptima fila.',
                steps: [
                  {
                    acceptedUcis: ['e1e7'],
                    praise:
                      'Excelente. Entrar en la séptima fila con ventaja de alfil mantiene la iniciativa y prepara cambios simples que aseguran la victoria.',
                    whyNotHint:
                      'Invade la séptima fila con tu torre de e1 hasta e7 atacando los peones.',
                    hintArrow: { from: 'e1', to: 'e7', brush: 'green' },
                  },
                ],
              },
            ],
          },
        ],
      },

      // ---------------------------------------------------------------------
      // SECCIÓN 8 · Patrones tácticos a ciegas y cálculo en 5 pasos
      // ---------------------------------------------------------------------
      {
        id: 'vis-s8',
        number: 8,
        chapterNumber: 4,
        title: 'Táctica a ciegas y cálculo en 5 pasos',
        summary:
          'Deduce las tácticas a partir de dos señales geométricas, aplica el orden forzado CCT y cierra con el ritual de cálculo en cinco pasos.',
        lessons: [
          {
            id: 'vis-s8-t1',
            sectionId: 'vis-s8',
            kind: 'theory',
            title: 'Teoría: Las 2 señales, CCT y 5 pasos',
            subtitle: 'La táctica a ciegas no se ve: se deduce de la geometría',
            theorySteps: [
              {
                fen: 'r3k3/8/8/3q4/8/8/4B3/4R1K1 w - - 0 1',
                orientation: 'w',
                headline: 'Las dos señales del radar táctico',
                explanation:
                  'Antes de calcular ninguna variante, barre siempre dos señales. Primera señal: piezas indefensas o sobrecargadas de ambos bandos. Una pieza clavada al rey o atada a otra tarea no cuenta como defensor real. Segunda señal: piezas alineadas en una misma fila, columna o diagonal, porque anuncian clavadas, espetones o ataques descubiertos.',
                tip: 'Al revés en una horquilla: empieza por las dos piezas objetivo y pregunta qué casilla las ataca a ambas; después comprueba si tu pieza llega allí de forma segura.',
                highlightSquares: [
                  { square: 'd5', brush: 'red' },
                  { square: 'e8', brush: 'blue' },
                  { square: 'e2', brush: 'yellow' },
                ],
                arrows: [{ from: 'e1', to: 'e2', brush: 'green' }],
              },
              {
                fen: 'r3k3/8/8/3q4/8/8/4B3/4R1K1 w - - 0 1',
                orientation: 'w',
                headline: 'Los cuatro motivos geométricos',
                explanation:
                  'Casi toda la táctica nace de cuatro figuras. La horquilla ataca dos blancos a la vez y el caballo es el rey porque no necesita líneas abiertas. La clavada pone una pieza menor delante y una mayor detrás; recuerda que un caballo clavado jamás puede deslizarse por la línea. El espetón es la clavada al revés: la pieza valiosa está delante y al huir descubre la de atrás. Y en el ataque descubierto, mueves tu bloqueador creando una segunda amenaza simultánea.',
                tip: 'Diferencia rápida entre clavada y espetón: mira dónde está la pieza más valiosa. Detrás es clavada; delante es espetón.',
                highlightSquares: [
                  { square: 'e2', brush: 'green' },
                  { square: 'd5', brush: 'red' },
                  { square: 'e8', brush: 'blue' },
                ],
                demoMoves: [
                  {
                    uci: 'e2c4',
                    caption:
                      'El alfil se aparta a c4 atacando la dama en d5 mientras la torre de e1 descubre un jaque sobre el rey en e8. La dama cae.',
                    arrows: [{ from: 'c4', to: 'd5', brush: 'green' }],
                    highlightSquares: [
                      { square: 'c4', brush: 'green' },
                      { square: 'd5', brush: 'red' },
                      { square: 'e8', brush: 'red' },
                    ],
                  },
                ],
              },
              {
                fen: '4k3/8/8/8/8/8/5PPP/4R1K1 w - - 0 1',
                orientation: 'w',
                headline: 'Orden CCT y sistema de cálculo en 5 pasos',
                explanation:
                  'Para calcular sin perderte a ciegas, aplica cinco pasos en orden. Primero: escaneo de seguridad ante las amenazas del rival. Segundo: elige solo de dos a cuatro jugadas candidatas serias. Tercero: calcula todos los jaques, recordando que todo jaque tiene tres respuestas, capturar, bloquear o mover el rey; un jaque de caballo no se bloquea y un jaque doble solo admite mover el rey. Cuarto: calcula todas las capturas. Quinto: calcula las amenazas directas.',
                tip: 'Protocolo de reinicio de treinta segundos si te bloqueas: di tu última jugada en voz alta, haz tres respiraciones lentas, visualiza solo los peones y nombra una amenaza del rival.',
                highlightSquares: [
                  { square: 'e1', brush: 'green' },
                  { square: 'e8', brush: 'red' },
                ],
              },
            ],
          },
          {
            id: 'vis-s8-p1',
            sectionId: 'vis-s8',
            kind: 'practice',
            title: 'Práctica: Aplica CCT y las dos señales',
            subtitle: 'Ataque descubierto, espetón y clavada sobre piezas alineadas',
            exercises: [
              {
                id: 'vis-s8-e1',
                fen: 'r3k3/8/8/3q4/8/8/4B3/4R1K1 w - - 0 1',
                orientation: 'w',
                prompt:
                  'Señal de alineación detectada: tu torre en e1 apunta al rey negro en e8 a través de tu alfil en e2. Aparta el alfil creando una segunda amenaza directa contra la dama en d5.',
                steps: [
                  {
                    acceptedUcis: ['e2c4'],
                    praise:
                      '¡Brillante! Alfil a c4 da jaque descubierto con la torre y ataca la dama en d5 al mismo tiempo.',
                    whyNotHint:
                      'Mueve tu alfil de e2 a una casilla que ataque la dama en d5 mientras se abre la columna e: c4.',
                    hintArrow: { from: 'e2', to: 'c4', brush: 'green' },
                  },
                ],
              },
              {
                id: 'vis-s8-e2',
                fen: '8/8/8/4k2r/8/8/8/R5K1 w - - 0 1',
                orientation: 'w',
                prompt:
                  'Señal de alineación horizontal: el rey negro está en e5 y su torre indefensa en h5, en la misma quinta fila. Ejecuta el espetón con tu torre.',
                steps: [
                  {
                    acceptedUcis: ['a1a5'],
                    praise:
                      'Excelente espetón. La torre en a5 da jaque al rey en e5; cuando el rey se aparte, capturas la torre indefensa en h5.',
                    whyNotHint:
                      'Sigue el orden CCT: el jaque horizontal en a5 alinea al rey en e5 delante de su propia torre en h5.',
                    hintArrow: { from: 'a1', to: 'a5', brush: 'green' },
                  },
                ],
              },
              {
                id: 'vis-s8-e3',
                fen: '4k3/8/8/8/8/8/4r3/1R4K1 w - - 0 1',
                orientation: 'w',
                prompt:
                  'La torre negra en e2 está alineada con el rey negro en e8. Aplica la clavada absoluta en la columna e para ganar la torre negra.',
                steps: [
                  {
                    acceptedUcis: ['b1e1'],
                    praise:
                      'Exacto. La torre negra queda clavada al rey en e8: no puede apartarse y solo puedes ganar material.',
                    whyNotHint:
                      'Lleva tu torre de b1 a la columna e con torre a e1 para clavar la torre de e2 contra el rey.',
                    hintArrow: { from: 'b1', to: 'e1', brush: 'green' },
                  },
                ],
              },
            ],
          },
          {
            id: 'vis-s8-c1',
            sectionId: 'vis-s8',
            kind: 'challenge',
            title: 'Desafío: Radar táctico completo',
            subtitle: 'Encuentra el remate geométrico a la primera',
            exercises: [
              {
                id: 'vis-s8-c-e1',
                fen: '6k1/5ppp/8/3q4/8/2B5/5PPP/4R1K1 w - - 0 1',
                orientation: 'w',
                prompt:
                  'Aplica el radar de piezas sueltas y la lista CCT: el rey negro en g8 está encerrado tras sus peones. Encuentra el jaque mate inmediato en una jugada.',
                steps: [
                  {
                    acceptedUcis: ['e1e8'],
                    praise:
                      '¡Jaque mate! Revisar primero todos los jaques descubre al instante que e8 no tiene ningún defensor.',
                    whyNotHint:
                      'Comprueba la octava fila negra: lleva la torre de e1 hasta e8.',
                    hintArrow: { from: 'e1', to: 'e8', brush: 'green' },
                  },
                ],
              },
              {
                id: 'vis-s8-c-e2',
                fen: '6r1/8/4k3/8/8/8/4B3/7K w - - 0 1',
                orientation: 'w',
                prompt:
                  'Último desafío del método: el rey negro en e6 y su torre en g8 están alineados en la misma diagonal oscura. Ejecuta el espetón con tu alfil para ganar la torre.',
                steps: [
                  {
                    acceptedUcis: ['e2c4'],
                    praise:
                      '¡Has completado las ocho lecciones del método de visualización! Alfil a c4 da jaque al rey en e6 y atraviesa la diagonal hasta la torre en g8. En tu cálculo diario, aplica siempre las dos señales y el orden jaques, capturas y amenazas.',
                    whyNotHint:
                      'Busca la casilla desde donde tu alfil de e2 da jaque al rey en e6 en la misma diagonal que g8: c4.',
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
];
