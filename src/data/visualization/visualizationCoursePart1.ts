import type { FundamentalChapter } from '../../types/fundamentals';

/**
 * Curso de Visualización y Cálculo Mental (Parte 1: Capítulos 1 y 2 · Secciones 1–4)
 * Basado en el método progresivo de 8 lecciones documentado en docs/darksquares-visualizacion-calculo.md.
 *
 * Todas las explicaciones están redactadas para escucharse con claridad por síntesis de voz en español.
 */
export const VISUALIZATION_CHAPTERS_PART1: FundamentalChapter[] = [
  // =========================================================================
  // CAPÍTULO 1 · EL MAPA DEL TABLERO (Secciones 1 y 2)
  // =========================================================================
  {
    number: 1,
    title: 'El Mapa del Tablero',
    levelLabel: 'Básico',
    accentColor: '#4F46E5',
    bannerGradient: 'from-[#3730A3] via-[#4F46E5] to-[#6366F1]',
    sections: [
      // ---------------------------------------------------------------------
      // SECCIÓN 1 · Color de las casillas en menos de 1 segundo
      // ---------------------------------------------------------------------
      {
        id: 'vis-s1',
        number: 1,
        chapterNumber: 1,
        title: 'Color de las casillas en un segundo',
        summary:
          'Domina la regla de paridad, el atajo visual de letras bajas y altas, las casillas ancla y el uso del color como detector de errores.',
        lessons: [
          {
            id: 'vis-s1-t1',
            sectionId: 'vis-s1',
            kind: 'theory',
            title: 'Teoría: Paridad y atajos de color',
            subtitle: 'Aprende a saber si cualquier casilla es clara u oscura sin contar',
            theorySteps: [
              {
                fen: '4k3/8/8/8/8/8/8/4K3 w - - 0 1',
                orientation: 'w',
                headline: 'La regla de paridad: nunca falla',
                explanation:
                  'Convierte cada columna en un número: a es uno, b es dos, c es tres, d es cuatro, e es cinco, f es seis, g es siete y h es ocho. Si la columna y la fila tienen la misma paridad, ambas pares o ambas impares, la casilla es oscura. Si tienen distinta paridad, una par y otra impar, la casilla es clara. Imagina dos interruptores de luz: en la misma posición la luz se apaga y la casilla es oscura; en distinta posición la luz se enciende y es clara.',
                tip: 'Prueba rápida: a1 es uno y uno, oscura. h1 es ocho y uno, clara. f6 es seis y seis, oscura. e4 es cinco y cuatro, clara.',
                highlightSquares: [
                  { square: 'a1', brush: 'blue' },
                  { square: 'f6', brush: 'blue' },
                  { square: 'h1', brush: 'yellow' },
                  { square: 'e4', brush: 'yellow' },
                ],
              },
              {
                fen: '4k3/8/8/8/8/8/8/4K3 w - - 0 1',
                orientation: 'w',
                headline: 'Atajo visual: letras bajas contra letras altas',
                explanation:
                  'Lo único lento de la regla es convertir letras a números. Para evitarlo, separa las columnas por la forma de su letra. Las letras a, c, e y g son bajas, no tienen trazo hacia arriba y corresponden a columnas impares. Las letras b, d, f y h son altas, tienen un palito vertical y son columnas pares. En una fila impar como la siete, las letras bajas son oscuras y las altas son claras: así f7 es clara al instante.',
                tip: 'Regla mnemotécnica: "A, C, E, G" son los ases impares. En las filas uno, tres, cinco y siete, todas ellas son casillas oscuras.',
                highlightSquares: [
                  { square: 'a1', brush: 'blue' },
                  { square: 'c3', brush: 'blue' },
                  { square: 'e5', brush: 'blue' },
                  { square: 'g7', brush: 'blue' },
                  { square: 'f7', brush: 'yellow' },
                ],
                zoneSquares: [
                  { square: 'a1', tone: 'blue' },
                  { square: 'a3', tone: 'blue' },
                  { square: 'a5', tone: 'blue' },
                  { square: 'a7', tone: 'blue' },
                  { square: 'c1', tone: 'blue' },
                  { square: 'c3', tone: 'blue' },
                  { square: 'c5', tone: 'blue' },
                  { square: 'c7', tone: 'blue' },
                  { square: 'e1', tone: 'blue' },
                  { square: 'e3', tone: 'blue' },
                  { square: 'e5', tone: 'blue' },
                  { square: 'e7', tone: 'blue' },
                  { square: 'g1', tone: 'blue' },
                  { square: 'g3', tone: 'blue' },
                  { square: 'g5', tone: 'blue' },
                  { square: 'g7', tone: 'blue' },
                ],
              },
              {
                fen: '3qk3/8/8/8/8/8/8/3QK3 w - - 0 1',
                orientation: 'w',
                headline: 'Casillas ancla y la gran X del tablero',
                explanation:
                  'Memoriza cinco referencias para siempre: a1 es oscura, h1 es clara porque la esquina blanca va a la derecha, y cada dama empieza en su propio color, d1 clara y d8 oscura. Además, la diagonal principal a1 hasta h8 es completamente oscura, mientras que a8 hasta h1 es completamente clara. Desde cualquier ancla, un paso en diagonal conserva el color y un paso lateral o vertical lo cambia.',
                tip: 'Cuidado con la trampa: no memorices "par es oscura". a8 tiene columna uno impar y fila ocho par, así que es una casilla clara.',
                highlightSquares: [
                  { square: 'd1', brush: 'yellow' },
                  { square: 'd8', brush: 'blue' },
                  { square: 'a1', brush: 'blue' },
                  { square: 'h1', brush: 'yellow' },
                ],
                zoneSquares: [
                  { square: 'a1', tone: 'blue' },
                  { square: 'b2', tone: 'blue' },
                  { square: 'c3', tone: 'blue' },
                  { square: 'd4', tone: 'blue' },
                  { square: 'e5', tone: 'blue' },
                  { square: 'f6', tone: 'blue' },
                  { square: 'g7', tone: 'blue' },
                  { square: 'h8', tone: 'blue' },
                  { square: 'a8', tone: 'yellow' },
                  { square: 'b7', tone: 'yellow' },
                  { square: 'c6', tone: 'yellow' },
                  { square: 'd5', tone: 'yellow' },
                  { square: 'e4', tone: 'yellow' },
                  { square: 'f3', tone: 'yellow' },
                  { square: 'g2', tone: 'yellow' },
                  { square: 'h1', tone: 'yellow' },
                ],
              },
              {
                fen: 'r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 4 4',
                orientation: 'w',
                headline: 'El color como alarma de errores al calcular',
                explanation:
                  'En el cálculo mental, el color de las casillas sirve como suma de verificación. El alfil en c4 vive en casillas claras, porque tres más cuatro es siete, impar. Por eso puede atacar f7, que también es clara, y jamás podrá amenazar d4, e5 ni f6. Si al calcular a ciegas tu alfil de casillas claras termina en una oscura, tu tablero mental ya se ha roto y debes detenerte para reconstruirlo.',
                tip: 'La meta no es calcular toda la vida, sino practicar hasta que el color salga en menos de un segundo como una tabla de multiplicar.',
                highlightSquares: [
                  { square: 'c4', brush: 'yellow' },
                  { square: 'f7', brush: 'green' },
                  { square: 'e5', brush: 'red' },
                ],
                arrows: [{ from: 'c4', to: 'f7', brush: 'green' }],
                demoMoves: [
                  {
                    uci: 'f3g5',
                    caption:
                      'El caballo salta de f3, casilla clara, a g5, casilla oscura. El caballo siempre cambia de color y ahora se suma al ataque sobre f7.',
                    arrows: [{ from: 'g5', to: 'f7', brush: 'green' }],
                    highlightSquares: [
                      { square: 'g5', brush: 'blue' },
                      { square: 'f7', brush: 'red' },
                    ],
                  },
                ],
              },
            ],
          },
          {
            id: 'vis-s1-p1',
            sectionId: 'vis-s1',
            kind: 'practice',
            title: 'Práctica: Filtro de color del alfil',
            subtitle: 'Usa el color de las casillas para elegir objetivos reales',
            exercises: [
              {
                id: 'vis-s1-e1',
                fen: 'r2qkb1r/ppp2ppp/2np1n2/4p3/4P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq - 0 6',
                orientation: 'w',
                prompt:
                  'Las negras dejaron vulnerable la casilla clara f7. Saca tu alfil de casillas claras desde f1 a la casilla c4 para apuntar directamente hacia f7.',
                steps: [
                  {
                    acceptedUcis: ['f1c4'],
                    praise:
                      'Perfecto. El alfil sale desde f1, casilla clara, hacia c4, también clara, y controla f7, seis más siete igual a trece, impar.',
                    whyNotHint:
                      'Busca la casilla clara en la diagonal de f1 que apunta hacia f7: c4 es tres y cuatro, distinta paridad, casilla clara.',
                    hintArrow: { from: 'f1', to: 'c4', brush: 'green' },
                  },
                ],
              },
              {
                id: 'vis-s1-e2',
                fen: '4k3/8/5p2/4p3/8/6P1/5PBP/4K3 w - - 0 1',
                orientation: 'w',
                prompt:
                  'Tu alfil en g2 es de casillas claras. Los peones en e5 y f6 son oscuros, así que el alfil no los ve. Muévelo a la casilla clara desde donde da jaque al rey negro en e8.',
                steps: [
                  {
                    acceptedUcis: ['g2c6'],
                    praise:
                      'Exacto. c6 es clara, tres más seis igual a nueve, y desde allí el alfil da jaque al rey negro en e8.',
                    commonMistakes: {
                      g2e4: 'Desde e4 controlas la diagonal clara, pero todavía no das jaque al rey en e8.',
                    },
                    whyNotHint:
                      'Recorre la diagonal clara de g2: f3, e4, d5, c6. En c6 das jaque a e8.',
                    hintArrow: { from: 'g2', to: 'c6', brush: 'green' },
                  },
                ],
              },
              {
                id: 'vis-s1-e3',
                fen: '4k3/pp3ppp/2p5/8/8/5B2/PPP2PPP/4K3 w - - 0 1',
                orientation: 'w',
                prompt:
                  'Tu alfil en f3 es de casillas claras, porque seis más tres es nueve. El peón de c6 también es claro, tres más seis nueve. Captura el peón de c6 con tu alfil.',
                steps: [
                  {
                    acceptedUcis: ['f3c6'],
                    praise:
                      'Muy bien. Al comprobar el color primero sabes en un segundo que f3 y c6 son ambas claras y están en la misma diagonal descendente, donde columna más fila suma nueve.',
                    whyNotHint:
                      'f3 y c6 comparten color claro y suman nueve: desliza el alfil hasta c6.',
                    hintArrow: { from: 'f3', to: 'c6', brush: 'green' },
                  },
                ],
              },
            ],
          },
          {
            id: 'vis-s1-c1',
            sectionId: 'vis-s1',
            kind: 'challenge',
            title: 'Desafío: Complejos de color',
            subtitle: 'Detecta al instante qué casillas comparten el color de tu alfil',
            exercises: [
              {
                id: 'vis-s1-c-e1',
                fen: '4k3/r7/8/8/8/2B5/8/4K3 w - - 0 1',
                orientation: 'w',
                prompt:
                  'Tu alfil está en c3, casilla oscura. La torre negra está en a7, también oscura porque uno más siete suma ocho. Mueve el alfil a la casilla oscura desde donde ataca a la torre en diagonal.',
                steps: [
                  {
                    acceptedUcis: ['c3d4'],
                    praise:
                      'Excelente. c3, d4 y a7 son las tres oscuras. Desde d4 el alfil ataca a7 con seguridad, porque de d4 a a7 hay tres columnas y tres filas.',
                    whyNotHint:
                      'Busca la intersección de la diagonal a1-h8 con la diagonal descendente de a7: d4 suma ocho igual que a7.',
                    hintArrow: { from: 'c3', to: 'd4', brush: 'green' },
                  },
                ],
              },
              {
                id: 'vis-s1-c-e2',
                fen: 'r3k3/8/8/8/8/3B4/8/4K3 w - - 0 1',
                orientation: 'w',
                prompt:
                  'Tu alfil está en d3, casilla clara porque cuatro más tres suma siete. La torre negra en a8 también es clara, uno más ocho suma nueve. Coloca el alfil en la casilla clara que ataca a8 en diagonal.',
                steps: [
                  {
                    acceptedUcis: ['d3e4'],
                    praise:
                      'Bien visto. Desde e4 el alfil comparte la gran diagonal clara a8-h1 con la torre en a8, donde columna más fila siempre suma nueve.',
                    whyNotHint:
                      'Coloca el alfil en la gran diagonal a8-h1 desde d3: la casilla correcta es e4.',
                    hintArrow: { from: 'd3', to: 'e4', brush: 'green' },
                  },
                ],
              },
            ],
          },
        ],
      },

      // ---------------------------------------------------------------------
      // SECCIÓN 2 · Diagonales del alfil
      // ---------------------------------------------------------------------
      {
        id: 'vis-s2',
        number: 2,
        chapterNumber: 1,
        title: 'Diagonales del alfil',
        summary:
          'Aplica la regla exacta de distancia igual entre columnas y filas, domina las diagonales con nombre y aprende a trazar rayos con bloqueos.',
        lessons: [
          {
            id: 'vis-s2-t1',
            sectionId: 'vis-s2',
            kind: 'theory',
            title: 'Teoría: Igual distancia arriba que al lado',
            subtitle: 'Las dos familias de diagonales y el trazado mental de rayos',
            theorySteps: [
              {
                fen: '4k3/8/8/8/2B5/8/8/4K3 w - - 0 1',
                orientation: 'w',
                headline: 'El test universal de diagonal',
                explanation:
                  'Una casilla está en la misma diagonal que tu alfil si y solo si la distancia en columnas es igual a la distancia en filas. Comprobemos si el alfil de c4 ataca f7. De la columna c a la f hay tres pasos. De la fila cuatro a la siete hay tres pasos. Como tres es igual a tres, sí la ataca. En cambio, para d6 las distancias son uno y dos: distintas, así que no la ataca.',
                tip: 'Antes de calcular distancias, aplica siempre el filtro de color. Si no tienen el mismo color, la respuesta es no al instante.',
                highlightSquares: [
                  { square: 'c4', brush: 'yellow' },
                  { square: 'f7', brush: 'green' },
                  { square: 'd6', brush: 'red' },
                ],
                arrows: [{ from: 'c4', to: 'f7', brush: 'green' }],
              },
              {
                fen: '4k3/8/8/8/2B5/8/8/4K3 w - - 0 1',
                orientation: 'w',
                headline: 'Las dos familias: subir y bajar',
                explanation:
                  'Todas las diagonales se dividen en dos familias. En las diagonales ascendentes, como a1-h8 y la diagonal italiana a2-g8, fila menos columna es siempre constante. En las diagonales descendentes, como a8-h1 y a6-f1, columna más fila es siempre constante. Para el alfil en c4, tres más cuatro suma siete, así que cualquier casilla que sume siete está en su otra diagonal.',
                tip: 'Regla hablada bajo presión: en la diagonal ascendente se resta y en la descendente se suma. O más simple aún: distancia en columnas igual a distancia en filas.',
                highlightSquares: [
                  { square: 'c4', brush: 'yellow' },
                  { square: 'a6', brush: 'blue' },
                  { square: 'f1', brush: 'blue' },
                  { square: 'a2', brush: 'green' },
                  { square: 'g8', brush: 'green' },
                ],
                zoneSquares: [
                  { square: 'a2', tone: 'green' },
                  { square: 'b3', tone: 'green' },
                  { square: 'c4', tone: 'yellow' },
                  { square: 'd5', tone: 'green' },
                  { square: 'e6', tone: 'green' },
                  { square: 'f7', tone: 'green' },
                  { square: 'g8', tone: 'green' },
                  { square: 'a6', tone: 'blue' },
                  { square: 'b5', tone: 'blue' },
                  { square: 'd3', tone: 'blue' },
                  { square: 'e2', tone: 'blue' },
                  { square: 'f1', tone: 'blue' },
                ],
              },
              {
                fen: '4k3/5p2/4p3/8/2B5/8/8/4K3 w - - 0 1',
                orientation: 'w',
                headline: 'Trazado mental de rayos: recuerda solo el primer bloqueo',
                explanation:
                  'En un tablero con piezas, comprobar la geometría es solo la primera mitad. Al recorrer cada uno de los cuatro rayos del alfil, memoriza únicamente la primera pieza ocupada y de qué color es. Si es rival puedes capturarla; si es propia no, pero ambas detienen ese rayo. Las otras tres direcciones siguen completamente libres.',
                tip: 'Un alfil en el centro controla trece casillas y en una esquina solo siete. Entre dos casillas del mismo color nunca hay más de dos jugadas de alfil en un tablero vacío.',
                highlightSquares: [
                  { square: 'c4', brush: 'yellow' },
                  { square: 'e6', brush: 'red' },
                  { square: 'f7', brush: 'blue' },
                ],
                arrows: [{ from: 'c4', to: 'e6', brush: 'red' }],
                demoMoves: [
                  {
                    uci: 'c4e6',
                    caption:
                      'El peón en e6 cortaba el rayo hacia f7. Al capturarlo, el alfil avanza y el rayo hacia f7 queda por fin abierto.',
                    highlightSquares: [
                      { square: 'e6', brush: 'green' },
                      { square: 'f7', brush: 'red' },
                    ],
                  },
                ],
              },
            ],
          },
          {
            id: 'vis-s2-p1',
            sectionId: 'vis-s2',
            kind: 'practice',
            title: 'Práctica: Rutas de diagonal',
            subtitle: 'Conecta casillas del mismo color en una o dos jugadas',
            exercises: [
              {
                id: 'vis-s2-e1',
                fen: 'r3k3/1p6/8/8/8/8/6B1/4K3 w - - 0 1',
                orientation: 'w',
                prompt:
                  'Usa la gran diagonal descendente a8-h1: desde g2, mueve tu alfil para capturar el peón y atacar directamente la torre negra en a8.',
                steps: [
                  {
                    acceptedUcis: ['g2b7'],
                    praise:
                      'Exacto. De g2 a b7 hay cinco columnas y cinco filas: capturas el peón de b7 y atacas la torre en a8 por la misma diagonal.',
                    whyNotHint:
                      'Recorre la diagonal de g2 hacia arriba a la izquierda: f3, e4, d5, c6, b7.',
                    hintArrow: { from: 'g2', to: 'b7', brush: 'green' },
                  },
                ],
              },
              {
                id: 'vis-s2-e2',
                fen: '4k3/r7/8/8/8/8/8/B3K3 w - - 0 1',
                orientation: 'w',
                prompt:
                  'El alfil está en la esquina a1, que solo tiene una diagonal larga. Llévalo por la gran diagonal a1-h8 hasta la casilla desde donde ataca a la torre negra en a7.',
                steps: [
                  {
                    acceptedUcis: ['a1d4'],
                    praise:
                      'Bien hecho. Desde d4 las distancias hacia a7 son tres columnas y tres filas. En un tablero vacío, dos casillas del mismo color están siempre a un máximo de dos movimientos de alfil.',
                    whyNotHint:
                      'Sube por a1-h8 hasta la casilla cuya suma de columna y fila sea ocho igual que a7: d4.',
                    hintArrow: { from: 'a1', to: 'd4', brush: 'green' },
                  },
                ],
              },
              {
                id: 'vis-s2-e3',
                fen: '2r1k3/8/4p3/8/2B5/8/8/4K3 w - - 0 1',
                orientation: 'w',
                prompt:
                  'El alfil de c4 está bloqueado en la diagonal italiana por el peón negro de e6. Cambia a la otra diagonal de c4 para dar jaque directo al rey negro en e8.',
                steps: [
                  {
                    acceptedUcis: ['c4b5'],
                    praise:
                      'Excelente. En b5, columna dos y fila cinco suman siete igual que c4, y de b5 a e8 hay exactamente tres columnas y tres filas.',
                    whyNotHint:
                      'Usa la diagonal descendente de c4 donde columna más fila suma siete: b5 da jaque a e8.',
                    hintArrow: { from: 'c4', to: 'b5', brush: 'green' },
                  },
                ],
              },
            ],
          },
          {
            id: 'vis-s2-c1',
            sectionId: 'vis-s2',
            kind: 'challenge',
            title: 'Desafío: Intersección de diagonales',
            subtitle: 'Domina los rayos largos y evita los bloqueos',
            exercises: [
              {
                id: 'vis-s2-c-e1',
                fen: '6k1/5p2/6p1/8/8/2B5/8/4K3 w - - 0 1',
                orientation: 'w',
                prompt:
                  'Las casillas oscuras alrededor del rey negro están abiertas. El alfil en c3 está en la gran diagonal a1-h8. Avanza a f6 o h8 para dominar la diagonal larga hacia el rey en g8.',
                steps: [
                  {
                    acceptedUcis: ['c3f6', 'c3h8'],
                    praise:
                      'Genial. El alfil ocupa la gran diagonal oscura a1-h8 y apunta sin obstáculos hacia el rey negro. De c3 a f6 hay tres columnas y tres filas.',
                    whyNotHint:
                      'Recorre la diagonal a1-h8 desde c3 hacia arriba a la derecha: d4, e5, f6, g7, h8.',
                    hintArrow: { from: 'c3', to: 'f6', brush: 'green' },
                  },
                ],
              },
              {
                id: 'vis-s2-c-e2',
                fen: '4k3/6p1/8/3p4/8/8/1B6/4K3 w - - 0 1',
                orientation: 'w',
                prompt:
                  'Tu alfil en b2 es de casillas oscuras. El peón en d5 es claro y no lo puedes atacar, pero el peón en g7 es oscuro. Captura el objetivo vulnerable en la gran diagonal oscura.',
                steps: [
                  {
                    acceptedUcis: ['b2g7'],
                    praise:
                      'Correcto. Aplicar primero el filtro de color descarta d5 en un segundo y te lleva directo al peón oscuro de g7.',
                    whyNotHint:
                      'b2 y g7 comparten la gran diagonal oscura a1-h8: captura en g7.',
                    hintArrow: { from: 'b2', to: 'g7', brush: 'green' },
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
  // CAPÍTULO 2 · GEOMETRÍA DEL CABALLO (Secciones 3 y 4)
  // =========================================================================
  {
    number: 2,
    title: 'Geometría del Caballo',
    levelLabel: 'Intermedio',
    accentColor: '#7C3AED',
    bannerGradient: 'from-[#5B21B6] via-[#7C3AED] to-[#8B5CF6]',
    sections: [
      // ---------------------------------------------------------------------
      // SECCIÓN 3 · Movimientos del caballo (1 y 2)
      // ---------------------------------------------------------------------
      {
        id: 'vis-s3',
        number: 3,
        chapterNumber: 2,
        title: 'Movimientos del caballo: uno y dos',
        summary:
          'Domina la pieza más difícil de visualizar con la regla de uno y dos, el rectángulo de dos por tres, el reloj de ocho puntas y el cambio obligatorio de color.',
        lessons: [
          {
            id: 'vis-s3-t1',
            sectionId: 'vis-s3',
            kind: 'theory',
            title: 'Teoría: Regla de uno y dos y rectángulo 2×3',
            subtitle: 'Deja de contar casilla a casilla y visualiza el anillo completo',
            theorySteps: [
              {
                fen: '4k3/8/8/8/3N4/8/8/4K3 w - - 0 1',
                orientation: 'w',
                headline: 'El test exacto del caballo: uno y dos',
                explanation:
                  'El caballo es la pieza que más hace perder el hilo al calcular a ciegas, pero obedece a una regla muy sencilla: un caballo salta de una casilla a otra si y solo si las dos diferencias, en columnas y en filas, son uno y dos en cualquier orden. Nada de lo que esté entre medias importa porque es la única pieza que salta. Trampa clásica: la diagonal vecina, como d4 a e5, tiene diferencias uno y uno, y nunca es un salto de caballo.',
                tip: 'Desde d4, las ocho llegadas forman un anillo que recuerda a las horas uno, dos, cuatro, cinco, siete, ocho, diez y once de un reloj.',
                highlightSquares: [
                  { square: 'd4', brush: 'yellow' },
                  { square: 'e6', brush: 'green' },
                  { square: 'f5', brush: 'green' },
                  { square: 'f3', brush: 'green' },
                  { square: 'e2', brush: 'green' },
                  { square: 'c2', brush: 'green' },
                  { square: 'b3', brush: 'green' },
                  { square: 'b5', brush: 'green' },
                  { square: 'c6', brush: 'green' },
                  { square: 'e5', brush: 'red' },
                ],
                arrows: [
                  { from: 'd4', to: 'e6', brush: 'green' },
                  { from: 'd4', to: 'f5', brush: 'green' },
                  { from: 'd4', to: 'f3', brush: 'green' },
                  { from: 'd4', to: 'e2', brush: 'green' },
                  { from: 'd4', to: 'c2', brush: 'green' },
                  { from: 'd4', to: 'b3', brush: 'green' },
                  { from: 'd4', to: 'b5', brush: 'green' },
                  { from: 'd4', to: 'c6', brush: 'green' },
                ],
              },
              {
                fen: '4k3/8/8/8/3N4/8/8/4K3 w - - 0 1',
                orientation: 'w',
                headline: 'El filtro de color: siempre cambia',
                explanation:
                  'Al revés que el alfil, el caballo cambia de color en absolutamente todos sus saltos. Como d4 es oscura, cuatro y cuatro, las ocho casillas a las que puede saltar son obligatoriamente claras. Esto te regala dos ventajas: descartar al instante cualquier objetivo del mismo color y detectar cualquier error al calcular un salto.',
                tip: 'Imagen del rectángulo de dos por tres: coloca el caballo en una esquina y el destino estará en la esquina opuesta. Es mucho más rápido que contar "dos arriba y uno al lado".',
                zoneSquares: [
                  { square: 'd4', tone: 'blue' },
                  { square: 'e4', tone: 'blue' },
                  { square: 'f4', tone: 'blue' },
                  { square: 'd5', tone: 'blue' },
                  { square: 'e5', tone: 'blue' },
                  { square: 'f5', tone: 'green' },
                ],
                highlightSquares: [
                  { square: 'd4', brush: 'blue' },
                  { square: 'f5', brush: 'yellow' },
                ],
                arrows: [{ from: 'd4', to: 'f5', brush: 'green' }],
              },
              {
                fen: '4k3/8/8/8/8/8/8/N3K3 w - - 0 1',
                orientation: 'w',
                headline: 'Movilidad por zona y simetría de horquillas',
                explanation:
                  'Para no imaginar casillas fuera del tablero, memoriza cuántos saltos tiene el caballo según la zona. En el centro de cuatro por cuatro controla ocho casillas. En el anillo siguiente controla seis. En el borde y en b2, g2, b7 y g7 solo cuatro. Al lado de una esquina solo tres. Y en la propia esquina apenas dos. Además, el ataque es simétrico: para saber qué caballo amenaza a tu dama, dibuja el anillo alrededor de tu dama.',
                tip: 'Cuando busques una horquilla, no pruebes los ocho saltos del caballo: parte de las dos piezas objetivo y pregunta qué casilla las ataca a ambas.',
                highlightSquares: [
                  { square: 'a1', brush: 'red' },
                  { square: 'b3', brush: 'yellow' },
                  { square: 'c2', brush: 'yellow' },
                ],
                arrows: [
                  { from: 'a1', to: 'b3', brush: 'green' },
                  { from: 'a1', to: 'c2', brush: 'green' },
                ],
              },
            ],
          },
          {
            id: 'vis-s3-p1',
            sectionId: 'vis-s3',
            kind: 'practice',
            title: 'Práctica: Saltos y horquillas',
            subtitle: 'Aplica la regla de uno y dos empezando por los objetivos',
            exercises: [
              {
                id: 'vis-s3-e1',
                fen: 'r3k3/8/8/1N6/8/8/8/4K3 w - - 0 1',
                orientation: 'w',
                prompt:
                  'El rey está en e8 y la torre en a8, ambas en casillas claras. Empieza por los dos objetivos: salta con el caballo a la casilla oscura que ataca a ambos con jaque.',
                steps: [
                  {
                    acceptedUcis: ['b5c7'],
                    praise:
                      '¡Perfecto! c7 es distancia uno y dos tanto de a8 como de e8. Como b5 es clara y c7 oscura, el filtro de color también confirma el salto.',
                    whyNotHint:
                      'Visualiza el rectángulo de dos por tres entre b5 y el punto medio entre a8 y e8: la casilla es c7.',
                    hintArrow: { from: 'b5', to: 'c7', brush: 'green' },
                  },
                ],
              },
              {
                id: 'vis-s3-e2',
                fen: '4k3/8/4q3/8/8/8/8/2N3K1 w - - 0 1',
                orientation: 'w',
                prompt:
                  'Mueve tu caballo hacia la casilla que prepara la horquilla sobre la dama en e6 y el rey en e8.',
                steps: [
                  {
                    acceptedUcis: ['c1b3', 'c1d3', 'c1e2'],
                    praise:
                      'Bien orientado. Al acercarte desde el borde, el caballo multiplica su movilidad y apunta al anillo central.',
                    whyNotHint:
                      'Desde c1 solo tienes cuatro saltos. Saca el caballo hacia b3, d3 o e2 para entrar en el centro.',
                    hintArrow: { from: 'c1', to: 'd3', brush: 'green' },
                  },
                ],
              },
              {
                id: 'vis-s3-e3',
                fen: '4k3/8/4q3/3N4/8/8/8/6K1 w - - 0 1',
                orientation: 'w',
                prompt:
                  'El rey negro está en e8 y la dama negra en e6, ambas en la misma columna. Salta con tu caballo desde d5 a la casilla que golpea al rey y a la dama al mismo tiempo.',
                steps: [
                  {
                    acceptedUcis: ['d5c7'],
                    praise:
                      'Excelente. c7 dista dos columnas y una fila tanto de e8 como de e6. ¡Horquilla real perfecta!',
                    whyNotHint:
                      'Busca la casilla dos columnas a la izquierda de la columna e y justo entre las filas seis y ocho: c7.',
                    hintArrow: { from: 'd5', to: 'c7', brush: 'green' },
                  },
                ],
              },
            ],
          },
          {
            id: 'vis-s3-c1',
            sectionId: 'vis-s3',
            kind: 'challenge',
            title: 'Desafío: Horquilla real a ciegas',
            subtitle: 'Detecta la casilla común de dos piezas rivales',
            exercises: [
              {
                id: 'vis-s3-c-e1',
                fen: '4k3/8/8/3q4/8/8/8/1N2K3 w - - 0 1',
                orientation: 'w',
                prompt:
                  'Tu caballo está en b1 y la dama negra en d5. Recuerda que un caballo que ataca a una dama nunca puede ser capturado por ella en el acto. Salta a la casilla que ataca directamente a la dama de d5.',
                steps: [
                  {
                    acceptedUcis: ['b1c3'],
                    praise:
                      'Exacto. Desde c3 las diferencias hacia d5 son una columna y dos filas. Atacas a la dama y ella no puede capturarte.',
                    whyNotHint:
                      'Entre los saltos de b1, c3 es la única casilla a distancia uno y dos de d5.',
                    hintArrow: { from: 'b1', to: 'c3', brush: 'green' },
                  },
                ],
              },
              {
                id: 'vis-s3-c-e2',
                fen: '2q1k3/8/8/5N2/8/8/8/4K3 w - - 0 1',
                orientation: 'w',
                prompt:
                  'La dama negra está en c8 y el rey en e8, ambos en casillas claras. Encuentra la casilla oscura donde tu caballo da jaque al rey y captura la dama en la siguiente jugada.',
                steps: [
                  {
                    acceptedUcis: ['f5d6'],
                    praise:
                      'Impecable. d6 es oscura, cuatro más seis diez, y queda a una columna y dos filas tanto de c8 como de e8.',
                    whyNotHint:
                      'El punto medio entre c8 y e8 es d8; baja dos filas para encontrar la casilla de horquilla: d6.',
                    hintArrow: { from: 'f5', to: 'd6', brush: 'green' },
                  },
                ],
              },
            ],
          },
        ],
      },

      // ---------------------------------------------------------------------
      // SECCIÓN 4 · Distancia del caballo
      // ---------------------------------------------------------------------
      {
        id: 'vis-s4',
        number: 4,
        chapterNumber: 2,
        title: 'Distancia del caballo',
        summary:
          'Aprende por qué una casilla contigua puede estar a tres o cuatro saltos, memoriza los ritmos radiales y usa la paridad para calcular maniobras.',
        lessons: [
          {
            id: 'vis-s4-t1',
            sectionId: 'vis-s4',
            kind: 'theory',
            title: 'Teoría: Trampas de vecindad y ritmos',
            subtitle: 'Con el caballo, estar al lado no significa estar cerca',
            theorySteps: [
              {
                fen: '4k3/8/8/8/8/8/8/N3K3 w - - 0 1',
                orientation: 'w',
                headline: 'Las trampas de vecindad',
                explanation:
                  'La distancia mínima de un caballo en tablero vacío va de cero a seis saltos. Desde el centro nunca necesitas más de cuatro saltos para llegar a cualquier casilla; desde un borde máximo cinco; y seis saltos solo ocurren entre esquinas opuestas, a1 hasta h8 y a8 hasta h1. La gran trampa es la vecindad: la casilla de al lado en línea recta cuesta tres saltos, y la diagonal contigua cuesta dos en el centro, pero cuatro desde una esquina como a1 hasta b2.',
                tip: 'Graba esta frase: el vecino lateral cuesta tres, el diagonal dos o cuatro en esquina, y el salto en ele solo uno.',
                highlightSquares: [
                  { square: 'a1', brush: 'blue' },
                  { square: 'b1', brush: 'red' },
                  { square: 'a2', brush: 'red' },
                  { square: 'b2', brush: 'red' },
                  { square: 'c2', brush: 'green' },
                  { square: 'b3', brush: 'green' },
                ],
                arrows: [
                  { from: 'a1', to: 'c2', brush: 'green' },
                  { from: 'a1', to: 'b3', brush: 'green' },
                ],
              },
              {
                fen: '4k3/8/8/8/3N4/8/8/4K3 w - - 0 1',
                orientation: 'w',
                headline: 'Los dos ritmos y el filtro de paridad',
                explanation:
                  'Desde una casilla central, si avanzas casilla a casilla en línea recta por fila o columna, las distancias de caballo siguen el ritmo tres, dos, tres, dos. Si avanzas en diagonal, siguen el ritmo dos, cuatro, dos, cuatro. Además, como cada salto cambia el color, un número impar de saltos aterriza en color opuesto y un número par aterriza en el mismo color.',
                tip: 'La única trampa que la paridad no atrapa: dos pasos en diagonal, como de d4 a f6, cuestan siempre cuatro saltos, nunca dos. Como ambos son pares, la paridad no avisa.',
                highlightSquares: [
                  { square: 'd4', brush: 'yellow' },
                  { square: 'e5', brush: 'green' },
                  { square: 'f6', brush: 'red' },
                  { square: 'g7', brush: 'green' },
                ],
              },
              {
                fen: '4k3/8/8/8/8/8/8/4K1N1 w - - 0 1',
                orientation: 'w',
                headline: 'Planificación inversa: fija primero el destino',
                explanation:
                  'Para calcular una maniobra de caballo a ciegas, no des vueltas sin rumbo desde la salida. Fija la casilla objetivo, por ejemplo d5, y retrocede uno o dos saltos dibujando su anillo. En cuanto tu ruta de salida toca una casilla del anillo del destino, has encontrado el camino más corto.',
                tip: 'Ejemplo clásico: de g1 oscura a d5 clara, la distancia es impar. La ruta mínima cuesta tres saltos: g1, e2, c3 y d5.',
                demoMoves: [
                  {
                    uci: 'g1e2',
                    caption:
                      'Primer salto hacia el centro: de g1, oscura, a e2, clara. Faltan dos saltos.',
                    highlightSquares: [
                      { square: 'e2', brush: 'blue' },
                      { square: 'd5', brush: 'green' },
                    ],
                  },
                  {
                    uci: 'e8f8',
                    caption:
                      'El rey negro realiza una jugada de espera para que podamos continuar la maniobra del caballo.',
                  },
                  {
                    uci: 'e2c3',
                    caption:
                      'Segundo salto: de e2 a c3, oscura. Desde c3 ya alcanzas d5 en un único salto.',
                    highlightSquares: [
                      { square: 'c3', brush: 'blue' },
                      { square: 'd5', brush: 'green' },
                    ],
                  },
                  {
                    uci: 'f8e8',
                    caption:
                      'El rey regresa a e8; el tablero mental sigue intacto.',
                  },
                  {
                    uci: 'c3d5',
                    caption:
                      'Tercer salto: llegas al puesto avanzado d5 en la distancia mínima exacta de tres saltos de caballo.',
                    highlightSquares: [{ square: 'd5', brush: 'green' }],
                  },
                ],
              },
            ],
          },
          {
            id: 'vis-s4-p1',
            sectionId: 'vis-s4',
            kind: 'practice',
            title: 'Práctica: Rutas óptimas de caballo',
            subtitle: 'Llega a la casilla objetivo con la menor cantidad de saltos',
            exercises: [
              {
                id: 'vis-s4-e1',
                fen: '4k3/8/8/8/8/8/8/N3K3 w - - 0 1',
                orientation: 'w',
                prompt:
                  'Tu caballo está en a1 y quieres llegar a la casilla vecina b1. Recuerda que cuesta tres saltos. Juega el primer salto correcto de la ruta a1 hacia b1.',
                steps: [
                  {
                    acceptedUcis: ['a1b3', 'a1c2'],
                    praise:
                      'Bien. Desde c2 puedes saltar a a3 y b1, o desde b3 a d2 y b1. El camino más corto siempre toma tres saltos.',
                    whyNotHint:
                      'El caballo en a1 solo tiene dos saltos legales: b3 o c2.',
                    hintArrow: { from: 'a1', to: 'c2', brush: 'green' },
                  },
                ],
              },
              {
                id: 'vis-s4-e2',
                fen: '4k3/8/8/8/3N4/8/8/4K3 w - - 0 1',
                orientation: 'w',
                prompt:
                  'Tu caballo está en d4, oscura, y quieres llegar a la diagonal contigua e5, también oscura. Recuerda que cuesta dos saltos: ejecuta una primera parada válida que te deje a un solo salto de e5.',
                steps: [
                  {
                    acceptedUcis: ['d4f3', 'd4c6'],
                    praise:
                      'Excelente. Comprueba el color: d4 oscura, f3 o c6 clara, e5 oscura. Desde cualquiera de las dos llegas a e5 en un único salto.',
                    whyNotHint:
                      'Necesitas una casilla que esté a distancia uno y dos tanto de d4 como de e5: prueba f3 o c6.',
                    hintArrow: { from: 'd4', to: 'c6', brush: 'green' },
                  },
                ],
              },
              {
                id: 'vis-s4-e3',
                fen: '4k3/8/8/8/8/8/8/4K1N1 w - - 0 1',
                orientation: 'w',
                prompt:
                  'Tu caballo está en g1, oscura, y busca la casilla f5, clara. Como cambian de color, la distancia es impar: tres saltos. Ejecuta un primer salto que acerque el caballo hacia f5.',
                steps: [
                  {
                    acceptedUcis: ['g1f3', 'g1e2'],
                    praise:
                      'Correcto. Por paridad supiste al instante que hacen falta tres saltos: por ejemplo g1, f3, d4, f5 o g1, e2, d4, f5.',
                    whyNotHint:
                      'Acerca el caballo hacia el centro por f3 o e2.',
                    hintArrow: { from: 'g1', to: 'f3', brush: 'green' },
                  },
                ],
              },
            ],
          },
          {
            id: 'vis-s4-c1',
            sectionId: 'vis-s4',
            kind: 'challenge',
            title: 'Desafío: Maniobra en dos pasos',
            subtitle: 'Combina paridad y planificación inversa',
            exercises: [
              {
                id: 'vis-s4-c-e1',
                fen: '4k3/5p2/8/8/8/5N2/8/4K3 w - - 0 1',
                orientation: 'w',
                prompt:
                  'Tu caballo está en f3, casilla clara porque seis más tres es nueve. El peón negro está en f7, también clara porque seis más siete es trece. Por paridad, la distancia es par: dos saltos. Juega la casilla intermedia exacta para capturar el peón en el siguiente movimiento.',
                steps: [
                  {
                    acceptedUcis: ['f3e5', 'f3g5'],
                    praise:
                      '¡Perfecto! Desde e5 o g5 estás exactamente a una columna y dos filas de f7. Paridad comprobada.',
                    whyNotHint:
                      'Visualiza el anillo alrededor de f7 y encuentra qué casillas alcanzas desde f3 en un salto: e5 y g5.',
                    hintArrow: { from: 'f3', to: 'e5', brush: 'green' },
                  },
                ],
              },
              {
                id: 'vis-s4-c-e2',
                fen: '4k3/8/8/8/3N4/8/8/4K3 w - - 0 1',
                orientation: 'w',
                prompt:
                  'El caballo está en d4 y quiere llegar a la casilla a7 en exactamente dos saltos. Tres columnas y tres filas en diagonal siempre cuestan dos saltos. Elige una casilla puente exacta que llegue a a7 en el siguiente salto.',
                steps: [
                  {
                    acceptedUcis: ['d4c6', 'd4b5'],
                    praise:
                      'Perfecto. Desde c6 o b5 estás a exactamente uno y dos de a7. La distancia de tres y tres siempre cuesta dos saltos.',
                    whyNotHint:
                      'Visualiza el anillo alrededor de a7: sus dos únicas casillas de salida hacia el centro son c6 y b5.',
                    hintArrow: { from: 'd4', to: 'c6', brush: 'green' },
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
