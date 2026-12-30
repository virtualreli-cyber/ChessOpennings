import type { RepertoireEnrichmentMap } from '../enrichmentLoader';

/**
 * Lote C1 — Curated, non-generic explanations, 1:1 synchronized legal visuals,
 * authentic traps/sidelines, and strategic planVisuals for:
 *  - Apertura Inglesa (english) — 6 lines
 *  - Apertura Reti (reti) — 6 lines
 *  - Apertura de los Cuatro Caballos (four-knights) — 6 lines
 *  - Apertura del Alfil (bishop-opening) — 6 lines
 */

// ============================================================================
// 1. APERTURA INGLESA (english) — 6 LÍNEAS
// ============================================================================

export const ENGLISH_ENRICHMENT: RepertoireEnrichmentMap = {
  // -------------------------------------------------------------------------
  // 1. SICILIANA INVERTIDA
  // 1.c4 e5 2.Nc3 Nc6 3.g3 g6 4.Bg2 Bg7 5.d3 d6 6.Rb1 a5 7.a3 Nf6 8.b4 axb4 9.axb4 O-O
  // -------------------------------------------------------------------------
  'en-reversed-sicilian': {
    plies: {
      0: {
        narracion:
          '1.c4 controla d5 desde el flanco sin exponer aún los peones centrales. Es una Siciliana con los colores cambiados y un tiempo extra: primero montas el fianchetto y el rey seguro, y solo rompes con b4 o d4 con todas las piezas detrás.',
        visualArrows: [
          { from: 'c4', to: 'd5', brush: 'green' },
          { from: 'b1', to: 'c3', brush: 'blue' },
        ],
        visualSquares: [
          { square: 'c4', brush: 'green' },
          { square: 'd5', brush: 'yellow' },
        ],
      },
      1: {
        narracion:
          '1...e5 reclama espacio central y fija d4. Al responder así, las Negras entran en la Siciliana Cerrada invertida: su contrajuego natural estará en el flanco de rey (...f5), mientras el tuyo mandará en el flanco de dama.',
        visualArrows: [
          { from: 'e5', to: 'd4', brush: 'yellow' },
          { from: 'e5', to: 'f4', brush: 'yellow' },
        ],
        visualSquares: [{ square: 'e5', brush: 'yellow' }],
      },
      2: {
        narracion:
          '2.Cc3 refuerza el control de d5 y mantiene flexible el flanco de rey: todavía puedes elegir entre Cf3 o el esquema Botvinnik con e4 y Cge2. Nunca te comprometas antes de ver cómo coloca el negro sus piezas.',
        visualArrows: [
          { from: 'c3', to: 'd5', brush: 'green' },
          { from: 'c3', to: 'e4', brush: 'blue' },
        ],
        visualSquares: [
          { square: 'c3', brush: 'green' },
          { square: 'd5', brush: 'green' },
        ],
      },
      4: {
        narracion:
          '3.g3 prepara al protagonista silencioso de la Inglesa: el alfil de g2. Desde esa gran diagonal no solo vigilará d5 y b7, sino que sostendrá la futura avalancha b4-b5 y protegerá las casillas claras del enroque.',
        visualArrows: [
          { from: 'f1', to: 'g2', brush: 'blue' },
        ],
        visualSquares: [
          { square: 'g3', brush: 'green' },
          { square: 'g2', brush: 'blue' },
        ],
        zoneSquares: [
          { square: 'f2', tone: 'green' },
          { square: 'g3', tone: 'green' },
          { square: 'h2', tone: 'green' },
        ],
      },
      6: {
        narracion:
          '4.Ag2 ocupa la gran diagonal h1-a8. Fíjate en la seguridad del rey: mientras conserves este alfil en g2, el enroque detrás de f2-g3-h2 es casi inexpugnable; cambiarlo gratis por ...Ah3 debilitaría tus casillas claras.',
        visualArrows: [
          { from: 'g2', to: 'd5', brush: 'green' },
          { from: 'g2', to: 'c6', brush: 'red' },
        ],
        visualSquares: [{ square: 'g2', brush: 'green' }],
        zoneSquares: [
          { square: 'f3', tone: 'green' },
          { square: 'g2', tone: 'green' },
          { square: 'h3', tone: 'green' },
        ],
      },
      8: {
        narracion:
          '5.d3 sella el centro pequeño y abre la diagonal del alfil de c1. En la Siciliana Invertida no necesitas ocupar d4: d3 sostiene c4 y te permite volcar toda la energía en la expansión Tb1-a3-b4.',
        visualArrows: [
          { from: 'd3', to: 'c4', brush: 'green' },
          { from: 'c1', to: 'd2', brush: 'blue' },
        ],
        visualSquares: [{ square: 'd3', brush: 'green' }],
      },
      10: {
        narracion:
          '6.Tb1 es la jugada firma de la Inglesa cerrada: respalda el avance b4 antes de lanzarlo y saca la torre de la peligrosa diagonal del alfil negro de g7. Romper con b4 sin Tb1 dejaría la esquina a1 expuesta.',
        visualArrows: [
          { from: 'b1', to: 'b4', brush: 'blue' },
          { from: 'b2', to: 'b4', brush: 'green' },
        ],
        visualSquares: [
          { square: 'b1', brush: 'green' },
          { square: 'b4', brush: 'blue' },
        ],
        zoneSquares: [
          { square: 'b4', tone: 'blue' },
          { square: 'b5', tone: 'blue' },
        ],
        sidelines: [
          {
            id: 'en-rs-avoid-early-b4',
            kind: 'trap_avoid',
            title: 'Trampa a evitar: 6.b4? sin preparar regala el peón y abre a1',
            deviator: 'w',
            triggerSan: 'b4',
            replacesMainPly: true,
            verdict: 'mala',
            whyTempting:
              'Empujar b4 de inmediato parece ahorrar el tiempo de Tb1, pero el caballo de c6 y el alfil de g7 castigan al instante la torre desprotegida en a1.',
            steps: [
              {
                san: 'Nxb4',
                explanation:
                  '6...Cxb4 captura un peón limpio: si ahora juegas 7.Da4+? Cc6 y la dama no recupera nada, mientras el alfil de g7 ya vigila la gran diagonal.',
                arrows: [
                  { from: 'b4', to: 'd3', brush: 'red' },
                  { from: 'g7', to: 'a1', brush: 'red' },
                ],
                highlightSquares: [
                  { square: 'b4', brush: 'red' },
                  { square: 'a1', brush: 'red' },
                ],
              },
              {
                san: 'Rb1',
                explanation:
                  'Ahora 7.Tb1 llega tarde: tienes que gastar el mismo tiempo solo para echar al caballo, pero ya has perdido el peón de b4.',
                arrows: [{ from: 'b1', to: 'b4', brush: 'yellow' }],
                highlightSquares: [{ square: 'b4', brush: 'yellow' }],
              },
              {
                san: 'Nc6',
                explanation:
                  'El caballo regresa sano a c6 con un peón limpio de más y la estructura negra intacta.',
                arrows: [{ from: 'c6', to: 'd4', brush: 'yellow' }],
                highlightSquares: [{ square: 'c6', brush: 'yellow' }],
              },
            ],
            memoryRule:
              'En la Inglesa cerrada nunca juegues b4 sin apoyo detrás: primero Tb1 (y a3 si juegan ...a5), luego b4.',
          },
        ],
      },
      11: {
        narracion:
          '6...a5 intenta frenar tu expansión b4 fijando el flanco de dama. Pero toda jugada de peón deja una factura detrás: b5 queda sin defensa de peón y podrás usarla luego como trampolín para el peón o un caballo.',
        visualArrows: [
          { from: 'a5', to: 'b4', brush: 'yellow' },
        ],
        visualSquares: [
          { square: 'a5', brush: 'yellow' },
          { square: 'b5', brush: 'green' },
        ],
      },
      12: {
        narracion:
          '7.a3 prepara b4 a toda costa: ahora tras ...axb4 axb4 abres la columna a a tu favor y mantienes el puño en b4 listo para empujar b5.',
        visualArrows: [
          { from: 'a3', to: 'b4', brush: 'green' },
          { from: 'b2', to: 'b4', brush: 'blue' },
        ],
        visualSquares: [
          { square: 'a3', brush: 'green' },
          { square: 'b4', brush: 'blue' },
        ],
      },
      14: {
        narracion:
          '8.b4! desata el plan estrella de la Siciliana Invertida: ganas terreno en el sector donde apunta el alfil de g2 y amenazas b5 para expulsar al caballo de c6 y dejar indefenso el control negro de d5.',
        realThreat: 'Amenaza 9.b5 desalojando al caballo de c6 y abriendo la gran diagonal de Ag2.',
        visualArrows: [
          { from: 'b4', to: 'b5', brush: 'blue' },
          { from: 'g2', to: 'c6', brush: 'red' },
          { from: 'b1', to: 'b4', brush: 'green' },
        ],
        visualSquares: [
          { square: 'b4', brush: 'green' },
          { square: 'c6', brush: 'red' },
        ],
        sidelines: [
          {
            id: 'en-rs-rival-nd7',
            kind: 'rival_alt',
            title: 'Desvío de club: 8...Cd7?! cede espacio y permite 9.b5!',
            deviator: 'b',
            triggerSan: 'Nd7',
            replacesMainPly: false,
            verdict: 'imprecisa',
            whyTempting:
              'Las Negras preparan ...f5 retirando el caballo de f6, pero entregan la iniciativa en el flanco de dama antes de resolver la tensión en b4.',
            steps: [
              {
                san: 'b5',
                explanation:
                  '9.b5! echa al caballo de c6 con ganancia de tiempo y despeja el fuego del alfil de g2 sobre b7.',
                arrows: [
                  { from: 'b5', to: 'c6', brush: 'red' },
                  { from: 'g2', to: 'b7', brush: 'green' },
                ],
                highlightSquares: [
                  { square: 'b5', brush: 'green' },
                  { square: 'c6', brush: 'red' },
                ],
              },
              {
                san: 'Ne7',
                explanation:
                  'El caballo retrocede a una casilla pasiva bloqueando a su propia dama y dejando d5 sin control suficiente.',
                arrows: [{ from: 'e7', to: 'd5', brush: 'yellow' }],
                highlightSquares: [{ square: 'e7', brush: 'yellow' }],
              },
              {
                san: 'Nf3',
                explanation:
                  '10.Cf3 completa tu desarrollo del flanco de rey, prepara O-O y deja tus piezas listas para explotar c5 y d5 mientras el rey negro sigue en e8.',
                arrows: [
                  { from: 'f3', to: 'd4', brush: 'green' },
                  { from: 'e1', to: 'g1', brush: 'blue' },
                ],
                highlightSquares: [{ square: 'f3', brush: 'green' }],
              },
            ],
            memoryRule:
              'Si el negro ignora b4 retirando el caballo en el otro flanco, empuja 9.b5! al instante y aprovecha la gran diagonal.',
          },
        ],
      },
      16: {
        narracion:
          '9.axb4 consolida la conquista del flanco de dama y te entrega la columna a semiabierta. Fíjate en la coordinación: el peón de b4 vigila c5, la torre de b1 presiona b7 y la torre de a1 ya está activa sin moverse.',
        visualArrows: [
          { from: 'b4', to: 'b5', brush: 'blue' },
          { from: 'b1', to: 'b7', brush: 'green' },
          { from: 'g2', to: 'c6', brush: 'red' },
        ],
        visualSquares: [
          { square: 'b4', brush: 'green' },
          { square: 'b5', brush: 'blue' },
        ],
      },
      17: {
        narracion:
          '9...O-O pone a salvo al rey negro antes de iniciar ...f5 o ...Ce7. Ahora tu prioridad es completar Cf3 (o e3-Cge2) y O-O antes de empujar b5 para que tu rey quede igual de protegido tras el fianchetto.',
        visualArrows: [
          { from: 'g1', to: 'f3', brush: 'blue' },
          { from: 'b4', to: 'b5', brush: 'green' },
        ],
        visualSquares: [
          { square: 'g8', brush: 'yellow' },
          { square: 'b5', brush: 'blue' },
        ],
      },
    },
    planVisuals: {
      structureZones: [
        { square: 'b4', tone: 'green' },
        { square: 'c4', tone: 'green' },
        { square: 'd5', tone: 'blue' },
        { square: 'e5', tone: 'yellow' },
      ],
      structureHighlights: [
        { square: 'b4', brush: 'green' },
        { square: 'd5', brush: 'blue' },
      ],
      structureArrows: [
        { from: 'g2', to: 'c6', brush: 'green' },
        { from: 'b4', to: 'b5', brush: 'blue' },
      ],
      whiteArrows: [
        { from: 'b4', to: 'b5', brush: 'green' },
        { from: 'g1', to: 'f3', brush: 'blue' },
        { from: 'c3', to: 'd5', brush: 'green' },
      ],
      whiteHighlights: [
        { square: 'b5', brush: 'green' },
        { square: 'd5', brush: 'blue' },
      ],
      whiteZones: [
        { square: 'b4', tone: 'green' },
        { square: 'b5', tone: 'green' },
        { square: 'd5', tone: 'blue' },
      ],
      blackArrows: [
        { from: 'f7', to: 'f5', brush: 'yellow' },
        { from: 'c6', to: 'd4', brush: 'red' },
      ],
      blackHighlights: [
        { square: 'f5', brush: 'yellow' },
        { square: 'd4', brush: 'red' },
      ],
      blackZones: [
        { square: 'f5', tone: 'yellow' },
        { square: 'f4', tone: 'red' },
      ],
      linkedPawnStructureLabel: 'Siciliana Cerrada Invertida (expansión b4-b5 vs ...f5)',
      rememberSummary:
        'Prepara siempre b4 con Tb1 y a3 antes de romper; una vez abierta la columna a, completa Cf3 y O-O para proteger tus casillas claras antes de rematar con b5 y Cd5.',
    },
  },

  // -------------------------------------------------------------------------
  // 2. VARIANTE SIMÉTRICA
  // 1.c4 c5 2.Nc3 Nc6 3.Nf3 Nf6 4.g3 d5 5.cxd5 Nxd5 6.Bg2 Nc7 7.O-O e5 8.d3 Be7 9.Nd2 Bd7
  // -------------------------------------------------------------------------
  'en-symmetrical': {
    plies: {
      1: {
        narracion:
          '1...c5 es el espejo simétrico: las Negras controlan d4 igual que tú controlas d5. Como tú mueves primero, tu tiempo extra te permite completar el fianchetto y romper la simetría antes de que el negro consolide.',
        visualArrows: [
          { from: 'c5', to: 'd4', brush: 'yellow' },
          { from: 'c4', to: 'd5', brush: 'green' },
        ],
        visualSquares: [
          { square: 'c5', brush: 'yellow' },
          { square: 'd5', brush: 'green' },
        ],
      },
      6: {
        narracion:
          '4.g3 invita a las Negras a definir el centro antes de que el alfil llegue a g2. Con ambos caballos ya desarrollados, estás listo para castigar cualquier ruptura prematura por la gran diagonal.',
        visualArrows: [
          { from: 'f1', to: 'g2', brush: 'blue' },
          { from: 'c3', to: 'd5', brush: 'green' },
        ],
        visualSquares: [{ square: 'g3', brush: 'green' }],
      },
      7: {
        narracion:
          '4...d5 rompe la simetría de inmediato buscando espacio central, pero expone la gran diagonal h1-a8 al futuro alfil de g2. La precisión aquí está en capturar y luego atacar el caballo con Ag2.',
        visualArrows: [
          { from: 'd5', to: 'c4', brush: 'red' },
          { from: 'f6', to: 'd5', brush: 'yellow' },
        ],
        visualSquares: [{ square: 'd5', brush: 'yellow' }],
      },
      8: {
        narracion:
          '5.cxd5 despeja la gran diagonal h1-a8 y obliga al caballo negro a centralizarse en d5 justo en el visor de Cc3 y Ag2.',
        visualArrows: [
          { from: 'f1', to: 'g2', brush: 'blue' },
          { from: 'c3', to: 'd5', brush: 'green' },
        ],
        visualSquares: [{ square: 'd5', brush: 'green' }],
      },
      10: {
        narracion:
          '6.Ag2 desarrolla con ganancia de tiempo sobre el caballo de d5 y presiona b7 a distancia. El rey blanco ya tiene el escudo de casillas claras listo para enrocar sin fisuras.',
        realThreat: 'Amenaza 7.Cxd5 (o 7.Cxe5 si el caballo descuida c6) ganando iniciativa en la gran diagonal.',
        visualArrows: [
          { from: 'g2', to: 'd5', brush: 'red' },
          { from: 'c3', to: 'd5', brush: 'red' },
        ],
        visualSquares: [
          { square: 'g2', brush: 'green' },
          { square: 'd5', brush: 'red' },
        ],
        sidelines: [
          {
            id: 'en-sym-trap-nxc3',
            kind: 'trap_punish',
            title: 'Desvío de club: 6...Cxc3?! 7.bxc3 regala la columna b y un centro fuerte',
            deviator: 'b',
            triggerSan: 'Nxc3',
            replacesMainPly: false,
            verdict: 'imprecisa',
            whyTempting:
              'Cambiar en c3 parece aliviar la presión sobre d5 y doblar peones blancos, pero en realidad refuerza d4 y abre la columna b para la torre blanca.',
            steps: [
              {
                san: 'bxc3',
                explanation:
                  '7.bxc3! recupera hacia el centro: ahora controlas d4 con peón, abres la columna b hacia b7 y el alfil de g2 brilla sin obstáculos.',
                arrows: [
                  { from: 'c3', to: 'd4', brush: 'green' },
                  { from: 'a1', to: 'b1', brush: 'blue' },
                ],
                highlightSquares: [
                  { square: 'c3', brush: 'green' },
                  { square: 'b7', brush: 'red' },
                ],
              },
              {
                san: 'e5',
                explanation:
                  'Si las Negras buscan espacio con 7...e5, su flanco de dama queda expuesto a Tb1 y Da4.',
                arrows: [{ from: 'e5', to: 'd4', brush: 'yellow' }],
                highlightSquares: [{ square: 'b7', brush: 'red' }],
              },
              {
                san: 'O-O',
                explanation:
                  '8.O-O asegura tu rey y prepara d3, Tb1 y c4 o d4 con presión duradera sobre c6 y b7.',
                arrows: [
                  { from: 'g2', to: 'c6', brush: 'green' },
                  { from: 'a1', to: 'b1', brush: 'blue' },
                ],
                highlightSquares: [{ square: 'g1', brush: 'green' }],
              },
            ],
            memoryRule:
              'Si el negro cambia en c3, recaptura siempre bxc3: abres la columna b y tu alfil de g2 domina toda la diagonal.',
          },
          {
            id: 'en-sym-avoid-greedy-nxd5',
            kind: 'trap_avoid',
            title: 'Imprecisión común: 6.Cxd5? permite 6...Dxd5 y 7...e5 con centro negro cómodo',
            deviator: 'w',
            triggerSan: 'Nxd5',
            replacesMainPly: true,
            verdict: 'imprecisa',
            whyTempting:
              'Simplificar en d5 parece práctico antes de fianchettar el alfil, pero permite que la dama negra se centralice sin perder tiempos.',
            steps: [
              {
                san: 'Qxd5',
                explanation:
                  'La dama entra activa en el centro mientras tu alfil de f1 aún no ha salido.',
                arrows: [{ from: 'd5', to: 'g2', brush: 'yellow' }],
                highlightSquares: [{ square: 'd5', brush: 'yellow' }],
              },
              {
                san: 'Bg2',
                explanation:
                  'Desarrollas el alfil a la gran diagonal amenazando descubiertas, pero las Negras responden fácil.',
                arrows: [{ from: 'g2', to: 'd5', brush: 'green' }],
                highlightSquares: [{ square: 'g2', brush: 'green' }],
              },
              {
                san: 'e5',
                explanation:
                  'Las Negras aseguran espacio central con ...e5 y un desarrollo muy fluido sin preocuparse por Ag2.',
                arrows: [{ from: 'e5', to: 'd4', brush: 'yellow' }],
                highlightSquares: [{ square: 'e5', brush: 'red' }],
              },
            ],
            memoryRule:
              'En la Inglesa Simétrica con fianchetto, juega 6.Ag2 primero y deja la captura en d5 para después.',
          },
        ],
      },
      11: {
        narracion:
          '6...Cc7 es la retirada moderna (Variante Rubinstein): aparta el caballo del fuego de g2 para apuntalar el centro con ...e5 (muro Maroczy invertido) y luego reciclarlo vía e6.',
        visualArrows: [
          { from: 'c7', to: 'e6', brush: 'yellow' },
          { from: 'e7', to: 'e5', brush: 'yellow' },
        ],
        visualSquares: [{ square: 'c7', brush: 'yellow' }],
      },
      12: {
        narracion:
          '7.O-O pone a salvo al rey detrás de la fortaleza f2-g3-h2 y Ag2 antes de definir los peones centrales. En la Inglesa, el rey seguro precede siempre a las rupturas.',
        visualArrows: [
          { from: 'g2', to: 'c6', brush: 'green' },
        ],
        visualSquares: [{ square: 'g1', brush: 'green' }],
        zoneSquares: [
          { square: 'f2', tone: 'green' },
          { square: 'g3', tone: 'green' },
          { square: 'h2', tone: 'green' },
          { square: 'g2', tone: 'green' },
        ],
      },
      13: {
        narracion:
          '7...e5 construye la pinza de Maroczy con Negras (c5 y e5), prohibiéndote d4 pero dejando la casilla d5 y la diagonal h1-a8 sensibles.',
        visualArrows: [
          { from: 'e5', to: 'd4', brush: 'yellow' },
          { from: 'c5', to: 'd4', brush: 'yellow' },
        ],
        visualSquares: [
          { square: 'e5', brush: 'yellow' },
          { square: 'd5', brush: 'blue' },
        ],
      },
      14: {
        narracion:
          '8.d3 abre el camino a Ac1 y prepara la gran maniobra posicional de esta línea: despejar la diagonal de Ag2 con Cd2 y lanzar a3-b4 o f4.',
        visualArrows: [
          { from: 'd3', to: 'e4', brush: 'green' },
          { from: 'f3', to: 'd2', brush: 'blue' },
        ],
        visualSquares: [{ square: 'd3', brush: 'green' }],
      },
      16: {
        narracion:
          '9.Cd2! es la sutileza de Gran Maestro: despeja por completo la diagonal h1-a8 para el alfil de g2 y dirige el caballo hacia c4, donde presionará e5 y d6 mientras preparas a3-b4 o f4.',
        visualArrows: [
          { from: 'd2', to: 'c4', brush: 'blue' },
          { from: 'g2', to: 'c6', brush: 'green' },
        ],
        visualSquares: [
          { square: 'd2', brush: 'green' },
          { square: 'c4', brush: 'blue' },
        ],
      },
      17: {
        narracion:
          '9...Ad7 protege c6 para neutralizar la presión de Ag2 y prepara ...O-O y ...Tc8. Ahora puedes instalar Cc4 y elegir entre la palanca b4 en el flanco de dama o f4 en el de rey.',
        visualArrows: [
          { from: 'd7', to: 'c6', brush: 'yellow' },
          { from: 'd2', to: 'c4', brush: 'blue' },
        ],
        visualSquares: [{ square: 'd7', brush: 'yellow' }],
      },
    },
    planVisuals: {
      structureZones: [
        { square: 'c5', tone: 'yellow' },
        { square: 'e5', tone: 'yellow' },
        { square: 'd5', tone: 'blue' },
        { square: 'c4', tone: 'green' },
      ],
      structureHighlights: [
        { square: 'd5', brush: 'blue' },
        { square: 'c5', brush: 'yellow' },
      ],
      structureArrows: [
        { from: 'g2', to: 'c6', brush: 'green' },
        { from: 'd2', to: 'c4', brush: 'blue' },
      ],
      whiteArrows: [
        { from: 'd2', to: 'c4', brush: 'green' },
        { from: 'f2', to: 'f4', brush: 'blue' },
        { from: 'g2', to: 'c6', brush: 'green' },
      ],
      whiteHighlights: [
        { square: 'c4', brush: 'green' },
        { square: 'd5', brush: 'blue' },
      ],
      whiteZones: [
        { square: 'c4', tone: 'green' },
        { square: 'd5', tone: 'blue' },
        { square: 'f4', tone: 'blue' },
      ],
      blackArrows: [
        { from: 'e8', to: 'g8', brush: 'yellow' },
        { from: 'c7', to: 'e6', brush: 'yellow' },
      ],
      blackHighlights: [
        { square: 'e6', brush: 'yellow' },
        { square: 'd4', brush: 'red' },
      ],
      blackZones: [
        { square: 'd4', tone: 'red' },
        { square: 'e6', tone: 'yellow' },
      ],
      linkedPawnStructureLabel: 'Muro Maroczy Invertido (c5-e5 negro vs Ag2 y Cc4)',
      rememberSummary:
        'Mantén vivo tu alfil en g2; ante el muro ...c5-...e5, retira 9.Cd2 para abrir la diagonal, salta a c4 y prepara la doble palanca a3-b4 o f4.',
    },
  },

  // -------------------------------------------------------------------------
  // 3. CUATRO CABALLOS INGLESA
  // 1.c4 e5 2.Nc3 Nf6 3.Nf3 Nc6 4.d4 exd4 5.Nxd4 Bb4 6.Bg5 h6 7.Bh4 Bxc3+ 8.bxc3 Ne5 9.e3 Ng6
  // -------------------------------------------------------------------------
  'en-four-knights': {
    plies: {
      5: {
        narracion:
          '3...Cc6 completa los Cuatro Caballos Inglesa. Las Negras esperan una partida tranquila con 4.g3 o 4.e3, pero justo aquí 4.d4! golpea el centro antes de que consoliden.',
        visualArrows: [
          { from: 'c6', to: 'e5', brush: 'yellow' },
          { from: 'd2', to: 'd4', brush: 'blue' },
        ],
        visualSquares: [{ square: 'c6', brush: 'yellow' }],
      },
      6: {
        narracion:
          '4.d4! rompe el ritmo pausado de la Inglesa y cuestiona e5 de frente. Al abrir líneas antes de que las Negras saquen sus alfiles, obligas a un combate dinámico donde tus piezas menores salen primero.',
        realThreat: 'Amenaza 5.dxe5 ganando espacio y echando al caballo de f6.',
        visualArrows: [
          { from: 'd4', to: 'e5', brush: 'red' },
          { from: 'f3', to: 'd4', brush: 'green' },
        ],
        visualSquares: [
          { square: 'd4', brush: 'green' },
          { square: 'e5', brush: 'red' },
        ],
        sidelines: [
          {
            id: 'en-4k-rival-e4',
            kind: 'trap_punish',
            title: 'Desvío de club: 4...e4?! deja el peón de e4 aislado y vulnerable',
            deviator: 'b',
            triggerSan: 'e4',
            replacesMainPly: false,
            verdict: 'imprecisa',
            whyTempting:
              'Empujar ...e4 ataca el caballo de f3 y parece ganar espacio, pero ese peón avanzado queda sin soporte y expuesto a d5.',
            steps: [
              {
                san: 'Nd2',
                explanation:
                  '5.Cd2 ataca de inmediato el peón de e4; si las Negras no lo defienden bien, cae o pierden el centro.',
                arrows: [
                  { from: 'd2', to: 'e4', brush: 'red' },
                  { from: 'c3', to: 'e4', brush: 'red' },
                ],
                highlightSquares: [
                  { square: 'd2', brush: 'green' },
                  { square: 'e4', brush: 'red' },
                ],
              },
              {
                san: 'Nxd4',
                explanation:
                  'Si intentan compensar comiendo en d4, las Blancas capturan e4 con ganancia de tiempos y centro superior.',
                arrows: [{ from: 'd4', to: 'e2', brush: 'yellow' }],
                highlightSquares: [{ square: 'd4', brush: 'yellow' }],
              },
              {
                san: 'Ndxe4',
                explanation:
                  '6.Cdxe4 recupera el peón con amenaza sobre el caballo de d4 y sobre f6; las Blancas quedan con piezas muy activas.',
                arrows: [
                  { from: 'e4', to: 'f6', brush: 'red' },
                  { from: 'd1', to: 'd4', brush: 'green' },
                ],
                highlightSquares: [{ square: 'e4', brush: 'green' }],
              },
            ],
            memoryRule:
              'Contra 4.d4 e4?!, retira 5.Cd2 atacando e4 y prepara e3/d5 para desmoronar su cuña prematura.',
          },
        ],
      },
      8: {
        narracion:
          '5.Cxd4 centraliza el caballo con fuerza. Como ya no existe peón negro en e5, tus casillas centrales respiran y el negro debe responder activamente con ...Ab4 para no quedar sin espacio.',
        visualArrows: [
          { from: 'd4', to: 'c6', brush: 'green' },
          { from: 'd4', to: 'f5', brush: 'blue' },
        ],
        visualSquares: [{ square: 'd4', brush: 'green' }],
      },
      9: {
        narracion:
          '5...Ab4 clava el caballo de c3 y amenaza dañar tu estructura en la columna c. No debes temer los peones doblados: en esta línea la pareja de alfiles y el control de d4/d5 los compensan de sobra.',
        realThreat: 'Clava el caballo de c3 y amenaza 6...Axc3+ doblando peones.',
        visualArrows: [
          { from: 'b4', to: 'c3', brush: 'red' },
          { from: 'b4', to: 'e1', brush: 'yellow' },
        ],
        visualSquares: [
          { square: 'b4', brush: 'yellow' },
          { square: 'c3', brush: 'red' },
        ],
      },
      10: {
        narracion:
          '6.Ag5 es la réplica más incisiva: clava a f6, desarrolla sin miedo a ...Axc3+ y prepara e3 + Ad3. Aceptas el desequilibrio de pareja de alfiles contra estructura, confiando en tu rápida coordinación.',
        visualArrows: [
          { from: 'g5', to: 'f6', brush: 'red' },
          { from: 'g5', to: 'd8', brush: 'blue' },
        ],
        visualSquares: [
          { square: 'g5', brush: 'green' },
          { square: 'f6', brush: 'red' },
        ],
        sidelines: [
          {
            id: 'en-4k-trap-ne4',
            kind: 'trap_punish',
            title: 'Trampa táctica: 6...Cxe4?? cae en 7.Axd8 Cxc3 8.Cxc6!',
            deviator: 'b',
            triggerSan: 'Ne4',
            replacesMainPly: false,
            verdict: 'mala',
            whyTempting:
              'Las Negras creen que pueden desclavarse atacando c3 y g5 a la vez, pero olvidan que su dama de d8 queda sin defensa.',
            steps: [
              {
                san: 'Bxd8',
                explanation:
                  '7.Axd8! acepta la dama sin pestañear: aunque el negro coma en c3, tú puedes contraatacar o simplemente salvarte con ventaja decisiva.',
                arrows: [{ from: 'd8', to: 'c7', brush: 'red' }],
                highlightSquares: [{ square: 'd8', brush: 'green' }],
              },
              {
                san: 'Nxc3',
                explanation:
                  'Las Negras intentan recuperar la dama mediante un descubierto en c3.',
                arrows: [
                  { from: 'c3', to: 'd1', brush: 'red' },
                  { from: 'b4', to: 'e1', brush: 'red' },
                ],
                highlightSquares: [{ square: 'c3', brush: 'yellow' }],
              },
              {
                san: 'Nxc6',
                explanation:
                  '8.Cxc6! desarma la trampa: ataca el alfil de b4, libera d4 y tras 8...Cxd1+ 9.Cxb4 las Blancas quedan con pieza de más.',
                arrows: [
                  { from: 'c6', to: 'b4', brush: 'red' },
                  { from: 'd8', to: 'a5', brush: 'green' },
                ],
                highlightSquares: [{ square: 'c6', brush: 'green' }],
              },
            ],
            memoryRule:
              'Si tras 6.Ag5 el negro salta ...Ce4??, come la dama 7.Axd8 y ante ...Cxc3 responde 8.Cxc6! ganando pieza limpia.',
          },
        ],
      },
      12: {
        narracion:
          '7.Ah4 mantiene la clavada sin entregar tu valioso alfil de casillas oscuras. Conservar ambos alfiles es la clave estratégica cuando las Negras cambien en c3.',
        visualArrows: [{ from: 'h4', to: 'f6', brush: 'red' }],
        visualSquares: [{ square: 'h4', brush: 'green' }],
      },
      14: {
        narracion:
          '8.bxc3 consolida tu pareja de alfiles y abre la columna b. Aunque c4 y c3 están doblados, forman una coraza que controla d4 y d5 mientras preparas e3, Ad3 y O-O para poner el rey a salvo.',
        visualArrows: [
          { from: 'c3', to: 'd4', brush: 'green' },
          { from: 'c4', to: 'd5', brush: 'green' },
        ],
        visualSquares: [
          { square: 'c3', brush: 'green' },
          { square: 'c4', brush: 'green' },
        ],
        zoneSquares: [
          { square: 'c3', tone: 'blue' },
          { square: 'c4', tone: 'blue' },
          { square: 'b1', tone: 'green' },
          { square: 'b2', tone: 'green' },
        ],
      },
      15: {
        narracion:
          '8...Ce5 activa el caballo apuntando a c4 y prepara ...Cg6 para perseguir tu alfil de h4. Es la reacción más enérgica del negro para luchar contra tus dos alfiles.',
        realThreat: 'Ataca el peón de c4 y amenaza 9...Cg6 ganando tiempo sobre Ah4.',
        visualArrows: [
          { from: 'e5', to: 'c4', brush: 'red' },
          { from: 'e5', to: 'g6', brush: 'yellow' },
        ],
        visualSquares: [
          { square: 'e5', brush: 'yellow' },
          { square: 'c4', brush: 'red' },
        ],
      },
      16: {
        narracion:
          '9.e3 protege c4 indirectamente a través de Ad3/Ae2 y abre paso inmediato al enroque corto. Tu rey sigue en e1 en un centro semiabierto: enrocar pronto es vital antes de lanzar f4 o c5.',
        visualArrows: [
          { from: 'f1', to: 'e2', brush: 'blue' },
          { from: 'f1', to: 'd3', brush: 'blue' },
        ],
        visualSquares: [{ square: 'e3', brush: 'green' }],
      },
      17: {
        narracion:
          '9...Cg6 obliga a retirar el alfil a g3, donde permanecerá vivo apuntando a c7 y d6. Con Ae2 y O-O mantendrás tu pareja de alfiles y un centro sano para presionar en el medio juego.',
        realThreat: 'Ataca el alfil blanco de h4.',
        visualArrows: [
          { from: 'g6', to: 'h4', brush: 'red' },
          { from: 'h4', to: 'g3', brush: 'blue' },
        ],
        visualSquares: [
          { square: 'g6', brush: 'yellow' },
          { square: 'h4', brush: 'red' },
        ],
      },
    },
    planVisuals: {
      structureZones: [
        { square: 'c3', tone: 'blue' },
        { square: 'c4', tone: 'blue' },
        { square: 'd4', tone: 'green' },
        { square: 'd5', tone: 'green' },
      ],
      structureHighlights: [
        { square: 'c4', brush: 'yellow' },
        { square: 'h4', brush: 'green' },
      ],
      structureArrows: [
        { from: 'h4', to: 'g3', brush: 'blue' },
        { from: 'f1', to: 'e2', brush: 'green' },
      ],
      whiteArrows: [
        { from: 'h4', to: 'g3', brush: 'green' },
        { from: 'f1', to: 'e2', brush: 'blue' },
        { from: 'f2', to: 'f3', brush: 'blue' },
      ],
      whiteHighlights: [
        { square: 'g3', brush: 'green' },
        { square: 'd4', brush: 'green' },
      ],
      whiteZones: [
        { square: 'b1', tone: 'green' },
        { square: 'g3', tone: 'green' },
        { square: 'e2', tone: 'blue' },
      ],
      blackArrows: [
        { from: 'd7', to: 'd6', brush: 'yellow' },
        { from: 'g6', to: 'h4', brush: 'red' },
      ],
      blackHighlights: [
        { square: 'c4', brush: 'red' },
        { square: 'g6', brush: 'yellow' },
      ],
      blackZones: [
        { square: 'c4', tone: 'red' },
        { square: 'c5', tone: 'yellow' },
      ],
      linkedPawnStructureLabel: 'Pareja de alfiles blanca vs peones doblados c3-c4',
      rememberSummary:
        '4.d4! y 6.Ag5 aceptan peones doblados en c3 para ganar la pareja de alfiles; retira Ag3, enroca pronto con Ae2-O-O y evita que el negro bloquee tus alfiles en c5.',
    },
  },

  // -------------------------------------------------------------------------
  // 4. SISTEMA BOTVINNIK
  // 1.c4 e5 2.Nc3 Nc6 3.g3 g6 4.Bg2 Bg7 5.d3 d6 6.e4 f5 7.Nge2 Nf6 8.O-O O-O 9.Nd5 Nh5
  // -------------------------------------------------------------------------
  'en-botvinnik': {
    plies: {
      8: {
        narracion:
          '5.d3 construye la base del futuro triángulo Botvinnik (c4-d3-e4). Sostiene c4 y asegura que, cuando empujes e4, la estructura central sea un bloque compacto.',
        visualArrows: [
          { from: 'd3', to: 'c4', brush: 'green' },
          { from: 'e2', to: 'e4', brush: 'blue' },
        ],
        visualSquares: [{ square: 'd3', brush: 'green' }],
      },
      10: {
        narracion:
          '6.e4! sella el famoso triángulo Botvinnik (c4-d3-e4). Cedes d4 a cambio de prohibir d5 al negro por partida doble, despejar el camino para Cge2 y reservar dos rupturas letales: f4 en el flanco de rey o b4 en el de dama.',
        visualArrows: [
          { from: 'e4', to: 'd5', brush: 'green' },
          { from: 'c4', to: 'd5', brush: 'green' },
          { from: 'g1', to: 'e2', brush: 'blue' },
        ],
        visualSquares: [
          { square: 'e4', brush: 'green' },
          { square: 'd5', brush: 'blue' },
        ],
        zoneSquares: [
          { square: 'c4', tone: 'green' },
          { square: 'd3', tone: 'green' },
          { square: 'e4', tone: 'green' },
          { square: 'd5', tone: 'blue' },
        ],
      },
      11: {
        narracion:
          '6...f5 es la respuesta más combativa contra el Botvinnik: las Negras buscan abrir la columna f antes de que te acomodes y preparar ...f4 atacando tu fianchetto.',
        realThreat: 'Presiona e4 y prepara ...f4 para atacar el escudo de casillas claras.',
        visualArrows: [
          { from: 'f5', to: 'e4', brush: 'red' },
          { from: 'f5', to: 'f4', brush: 'yellow' },
        ],
        visualSquares: [{ square: 'f5', brush: 'yellow' }],
      },
      12: {
        narracion:
          '7.Cge2! es el corazón del esquema Botvinnik: a diferencia de Cf3, este caballo no tapa la diagonal de Ag2 ni bloquea la ruptura f4, y además vigila d4 y c3.',
        visualArrows: [
          { from: 'e2', to: 'd4', brush: 'green' },
          { from: 'e2', to: 'c3', brush: 'green' },
          { from: 'f2', to: 'f4', brush: 'blue' },
        ],
        visualSquares: [
          { square: 'e2', brush: 'green' },
          { square: 'd4', brush: 'blue' },
        ],
        sidelines: [
          {
            id: 'en-bot-avoid-early-f4',
            kind: 'trap_avoid',
            title: 'Trampa clásica: 7.f4? antes de enrocar pierde el enroque por ...Dh4+',
            deviator: 'w',
            triggerSan: 'f4',
            replacesMainPly: true,
            verdict: 'mala',
            whyTempting:
              'Responder de golpe con f4 parece chocar de frente contra ...f5, pero con el rey todavía en e1 y el peón en g3 abres la fatal diagonal e1-h4.',
            steps: [
              {
                san: 'exf4',
                explanation:
                  '7...exf4 abre la diagonal hacia tu rey y te obliga a decidir cómo recapturar con el rey sin resguardo.',
                arrows: [{ from: 'd8', to: 'h4', brush: 'red' }],
                highlightSquares: [
                  { square: 'f4', brush: 'red' },
                  { square: 'h4', brush: 'red' },
                ],
              },
              {
                san: 'gxf4',
                explanation:
                  'Si recapturas con peón (8.gxf4), deshaces el escudo del fianchetto y dejas abierta la diagonal e1-h4.',
                arrows: [{ from: 'd8', to: 'h4', brush: 'red' }],
                highlightSquares: [{ square: 'e1', brush: 'red' }],
              },
              {
                san: 'Qh4+',
                explanation:
                  '8...Dh4+! te obliga a mover el rey a f1 (9.Rf1), perdiendo el enroque para toda la partida y dejando tu rey indefenso.',
                arrows: [{ from: 'h4', to: 'e1', brush: 'red' }],
                highlightSquares: [
                  { square: 'h4', brush: 'red' },
                  { square: 'e1', brush: 'red' },
                ],
              },
            ],
            memoryRule:
              'En el Botvinnik, f4 solo se juega DESPUÉS de Cge2 y O-O; lanzarlo antes regala el enroque por ...Dh4+.',
          },
        ],
      },
      14: {
        narracion:
          '8.O-O asegura al rey detrás de f2-g3-h2 y el alfil de g2. Ahora sí desaparecen los temas de ...Dh4+ y tus torres quedan listas para apoyar f4 o exf5 según convenga.',
        visualArrows: [
          { from: 'f1', to: 'f5', brush: 'blue' },
          { from: 'c3', to: 'd5', brush: 'green' },
        ],
        visualSquares: [{ square: 'g1', brush: 'green' }],
        zoneSquares: [
          { square: 'f2', tone: 'green' },
          { square: 'g3', tone: 'green' },
          { square: 'h2', tone: 'green' },
          { square: 'g2', tone: 'green' },
        ],
      },
      16: {
        narracion:
          '9.Cd5! ocupa la casilla reina que preparó la pinza c4-e4. Desde d5 el caballo domina el tablero, incomoda a f6 y c7 y te permite responder a cualquier cambio en d5 retomando con peón para crear una cuña asfixiante.',
        visualArrows: [
          { from: 'd5', to: 'f6', brush: 'red' },
          { from: 'd5', to: 'c7', brush: 'red' },
          { from: 'e4', to: 'f5', brush: 'blue' },
        ],
        visualSquares: [
          { square: 'd5', brush: 'green' },
          { square: 'c7', brush: 'red' },
        ],
        sidelines: [
          {
            id: 'en-bot-rival-nxd5',
            kind: 'rival_alt',
            title: 'Desvío típico: 9...Cxd5 10.cxd5 expulsa al caballo de c6 y abre la columna c',
            deviator: 'b',
            triggerSan: 'Nxd5',
            replacesMainPly: false,
            verdict: 'imprecisa',
            whyTempting:
              'Eliminar el molesto caballo de d5 parece lógico, pero al recapturar 10.cxd5 las Blancas ganan espacio, echan al caballo de c6 y abren la columna c hacia c7.',
            steps: [
              {
                san: 'cxd5',
                explanation:
                  '10.cxd5! ataca el caballo de c6, abre la columna c para tu torre y convierte el peón de d5 en una cuña permanente.',
                arrows: [
                  { from: 'd5', to: 'c6', brush: 'red' },
                  { from: 'a1', to: 'c1', brush: 'blue' },
                ],
                highlightSquares: [
                  { square: 'd5', brush: 'green' },
                  { square: 'c6', brush: 'red' },
                ],
              },
              {
                san: 'Ne7',
                explanation:
                  'El caballo debe retirarse a e7, bloqueando al alfil y cediendo la iniciativa en el flanco de dama.',
                arrows: [{ from: 'e7', to: 'c6', brush: 'yellow' }],
                highlightSquares: [{ square: 'e7', brush: 'yellow' }],
              },
              {
                san: 'exf5',
                explanation:
                  '11.exf5 (seguido de Tc1 o f4) despeja la diagonal de tu alfil de g2 y presiona c7 con clara ventaja posicional.',
                arrows: [
                  { from: 'g2', to: 'c6', brush: 'green' },
                  { from: 'f5', to: 'g6', brush: 'red' },
                ],
                highlightSquares: [{ square: 'f5', brush: 'green' }],
              },
            ],
            memoryRule:
              'En el Botvinnik, si cambian en d5, recaptura casi siempre cxd5: ganas tiempo sobre c6 y abres la columna c.',
          },
        ],
      },
      17: {
        narracion:
          '9...Ch5 aparta el caballo para empujar ...f4 contra tu enroque. ¡Ojo a la seguridad del rey!: tu reacción precisa aquí es 10.exf5 gxf5 (o Axf5) y f4/Ae3 para que el negro nunca abra la columna g contra tu fianchetto.',
        realThreat: 'Prepara 10...f4 para atacar el escudo de peones de tu enroque.',
        visualArrows: [
          { from: 'f5', to: 'f4', brush: 'red' },
          { from: 'e4', to: 'f5', brush: 'green' },
        ],
        visualSquares: [
          { square: 'h5', brush: 'yellow' },
          { square: 'f4', brush: 'red' },
        ],
      },
    },
    planVisuals: {
      structureZones: [
        { square: 'c4', tone: 'green' },
        { square: 'd3', tone: 'green' },
        { square: 'e4', tone: 'green' },
        { square: 'd5', tone: 'blue' },
      ],
      structureHighlights: [
        { square: 'd5', brush: 'green' },
        { square: 'f5', brush: 'yellow' },
      ],
      structureArrows: [
        { from: 'e4', to: 'f5', brush: 'green' },
        { from: 'c1', to: 'e3', brush: 'blue' },
      ],
      whiteArrows: [
        { from: 'e4', to: 'f5', brush: 'green' },
        { from: 'c1', to: 'e3', brush: 'blue' },
        { from: 'f2', to: 'f4', brush: 'blue' },
      ],
      whiteHighlights: [
        { square: 'd5', brush: 'green' },
        { square: 'f5', brush: 'red' },
      ],
      whiteZones: [
        { square: 'd5', tone: 'green' },
        { square: 'f4', tone: 'blue' },
        { square: 'c4', tone: 'green' },
      ],
      blackArrows: [
        { from: 'f5', to: 'f4', brush: 'red' },
        { from: 'c6', to: 'd4', brush: 'yellow' },
      ],
      blackHighlights: [
        { square: 'f4', brush: 'red' },
        { square: 'd4', brush: 'yellow' },
      ],
      blackZones: [
        { square: 'f4', tone: 'red' },
        { square: 'g3', tone: 'red' },
      ],
      linkedPawnStructureLabel: 'Triángulo Botvinnik (c4-d3-e4 dominando d5)',
      rememberSummary:
        'Monta c4-d3-e4 con Cge2 y O-O antes de tocar f4; planta Cd5 y, si el negro juega ...Ch5 buscando ...f4, corta su ataque con exf5 y Ae3.',
    },
  },

  // -------------------------------------------------------------------------
  // 5. DRAGÓN INVERTIDO
  // 1.c4 e5 2.Nc3 Nf6 3.Nf3 Nc6 4.g3 d5 5.cxd5 Nxd5 6.Bg2 Nb6 7.O-O Be7 8.a3 O-O 9.b4 Be6
  // -------------------------------------------------------------------------
  'en-reversed-dragon': {
    plies: {
      6: {
        narracion:
          '4.g3 prepara el Dragón Invertido: invitas a las Negras a abrir el centro con ...d5, sabiendo que el alfil en g2 disparará sobre la diagonal h1-a8 con un tiempo de más respecto a una Siciliana Dragón.',
        visualArrows: [{ from: 'f1', to: 'g2', brush: 'blue' }],
        visualSquares: [{ square: 'g3', brush: 'green' }],
      },
      8: {
        narracion:
          '5.cxd5 cambia tu peón de flanco por el central de d5, dejando abierta tu columna c (para Tc1) y preparando la activación directa de Ag2.',
        visualArrows: [
          { from: 'f1', to: 'g2', brush: 'blue' },
          { from: 'c3', to: 'd5', brush: 'green' },
        ],
        visualSquares: [{ square: 'd5', brush: 'green' }],
      },
      10: {
        narracion:
          '6.Ag2 completa el Dragón Invertido: presiona de inmediato el caballo de d5 y la diagonal h1-a8. Además, protege el flanco de rey para tu inminente enroque.',
        realThreat: 'Amenaza ganar el caballo o el centro si el negro descuida d5 y c7.',
        visualArrows: [
          { from: 'g2', to: 'd5', brush: 'red' },
          { from: 'c3', to: 'd5', brush: 'red' },
        ],
        visualSquares: [
          { square: 'g2', brush: 'green' },
          { square: 'd5', brush: 'red' },
        ],
        sidelines: [
          {
            id: 'en-rd-trap-be6',
            kind: 'trap_punish',
            title: 'Trampa clásica: si el negro deja el caballo en d5 (6...Ae6 7.O-O Ae7), 8.d4! y Cb5',
            deviator: 'b',
            triggerSan: 'Be6',
            replacesMainPly: false,
            verdict: 'imprecisa',
            whyTempting:
              'Defender d5 con 6...Ae6 parece muy natural y evita retirar el caballo a b6, pero deja el caballo en la mira de una ruptura central d4.',
            steps: [
              {
                san: 'O-O',
                explanation:
                  '7.O-O asegura tu rey primero y deja lista la ruptura 8.d4! con la torre ya preparada para d1.',
                arrows: [{ from: 'd2', to: 'd4', brush: 'blue' }],
                highlightSquares: [{ square: 'g1', brush: 'green' }],
              },
              {
                san: 'Be7',
                explanation:
                  'Las Negras siguen sin retirar el caballo a b6, confiando en enrocar en la siguiente jugada.',
                arrows: [{ from: 'e8', to: 'g8', brush: 'yellow' }],
                highlightSquares: [{ square: 'd5', brush: 'red' }],
              },
              {
                san: 'd4',
                explanation:
                  '8.d4! golpea e5 y abre la diagonal de Ag2: tras 8...exd4 9.Cb5! tocas c7 y d4 a la vez con gran iniciativa.',
                arrows: [
                  { from: 'd4', to: 'e5', brush: 'red' },
                  { from: 'c3', to: 'b5', brush: 'blue' },
                ],
                highlightSquares: [
                  { square: 'd4', brush: 'green' },
                  { square: 'c7', brush: 'red' },
                ],
              },
            ],
            memoryRule:
              'En el Dragón Invertido, si el negro no retira el caballo a b6 y lo sostiene con ...Ae6, enroca y golpea con d4! + Cb5.',
          },
        ],
      },
      11: {
        narracion:
          '6...Cb6 es la retirada profiláctica correcta: evita quedar en la mira de d4 y Cb5, y vigila las casillas claras del flanco de dama (a4 y c4).',
        visualArrows: [
          { from: 'b6', to: 'c4', brush: 'yellow' },
          { from: 'b6', to: 'a4', brush: 'yellow' },
        ],
        visualSquares: [{ square: 'b6', brush: 'yellow' }],
      },
      12: {
        narracion:
          '7.O-O asegura tu rey detrás del fianchetto. Con el rey resguardado y la columna c semiabierta, ya puedes iniciar la ofensiva temática a3-b4 en el flanco de dama.',
        visualArrows: [
          { from: 'a2', to: 'a3', brush: 'blue' },
          { from: 'g2', to: 'c6', brush: 'green' },
        ],
        visualSquares: [{ square: 'g1', brush: 'green' }],
        zoneSquares: [
          { square: 'f2', tone: 'green' },
          { square: 'g3', tone: 'green' },
          { square: 'h2', tone: 'green' },
        ],
      },
      14: {
        narracion:
          '8.a3 frena cualquier salto molesto ...Cb4 y prepara el empuje 9.b4. Es la misma idea que ...a6-...b5 en la Siciliana, pero ejecutada con un tiempo extra de Blancas.',
        visualArrows: [
          { from: 'a3', to: 'b4', brush: 'green' },
          { from: 'b2', to: 'b4', brush: 'blue' },
        ],
        visualSquares: [
          { square: 'a3', brush: 'green' },
          { square: 'b4', brush: 'blue' },
        ],
      },
      16: {
        narracion:
          '9.b4! toma la iniciativa en el flanco de dama: amenaza b5 para desalojar al defensor de e5 (Cc6) y despeja la casilla b2 para tu alfil de casillas oscuras.',
        realThreat: 'Amenaza 10.b5 desalojando al caballo de c6 y debilitando el peón central de e5.',
        visualArrows: [
          { from: 'b4', to: 'b5', brush: 'red' },
          { from: 'c1', to: 'b2', brush: 'blue' },
        ],
        visualSquares: [
          { square: 'b4', brush: 'green' },
          { square: 'c6', brush: 'red' },
        ],
        sidelines: [
          {
            id: 'en-rd-avoid-early-d4',
            kind: 'trap_avoid',
            title: 'Imprecisión típica: 9.d4? sin preparar regala el peón central',
            deviator: 'w',
            triggerSan: 'd4',
            replacesMainPly: true,
            verdict: 'mala',
            whyTempting:
              'Abrir el centro con d4 parece natural porque ya enrocaste, pero tras ...exd4 el caballo de c6 y el alfil de e7 sostienen todo y tú pierdes un peón.',
            steps: [
              {
                san: 'exd4',
                explanation:
                  '9...exd4 gana un peón porque si 10.Cb5, las Negras sostienen d4 con ...Af6 o ...d3 sin sufrir problemas.',
                arrows: [{ from: 'd4', to: 'c3', brush: 'red' }],
                highlightSquares: [{ square: 'd4', brush: 'red' }],
              },
              {
                san: 'Nb5',
                explanation:
                  'Intentas recuperar d4 con el salto Cb5, pero ahora el caballo negro ya está seguro en b6 y las Negras tienen ...Af6.',
                arrows: [{ from: 'b5', to: 'd4', brush: 'blue' }],
                highlightSquares: [{ square: 'b5', brush: 'yellow' }],
              },
              {
                san: 'Bf6',
                explanation:
                  '10...Af6 defiende d4, activa el alfil en la gran diagonal y deja a las Negras con un peón limpio de ventaja.',
                arrows: [{ from: 'f6', to: 'd4', brush: 'yellow' }],
                highlightSquares: [{ square: 'f6', brush: 'yellow' }],
              },
            ],
            memoryRule:
              'Una vez el caballo negro se retiró a b6, no rompas con d4 sin apoyo: expande en el flanco de dama con a3-b4 y d3.',
          },
        ],
      },
      17: {
        narracion:
          '9...Ae6 frena la invasión en c4 y refuerza d5 antes de que empujes b5. Ahora sigues con d3, Ab2/Ce4 y Tc1 combinando presión sobre c6, c5 y el peón de e5.',
        visualArrows: [
          { from: 'e6', to: 'c4', brush: 'yellow' },
          { from: 'd2', to: 'd3', brush: 'blue' },
        ],
        visualSquares: [
          { square: 'e6', brush: 'yellow' },
          { square: 'c5', brush: 'blue' },
        ],
      },
    },
    planVisuals: {
      structureZones: [
        { square: 'c1', tone: 'green' },
        { square: 'c5', tone: 'blue' },
        { square: 'b4', tone: 'green' },
        { square: 'e5', tone: 'yellow' },
      ],
      structureHighlights: [
        { square: 'b4', brush: 'green' },
        { square: 'e5', brush: 'red' },
      ],
      structureArrows: [
        { from: 'g2', to: 'c6', brush: 'green' },
        { from: 'b4', to: 'b5', brush: 'blue' },
      ],
      whiteArrows: [
        { from: 'd2', to: 'd3', brush: 'blue' },
        { from: 'b4', to: 'b5', brush: 'green' },
        { from: 'a1', to: 'c1', brush: 'green' },
      ],
      whiteHighlights: [
        { square: 'c6', brush: 'red' },
        { square: 'c5', brush: 'blue' },
      ],
      whiteZones: [
        { square: 'b4', tone: 'green' },
        { square: 'b5', tone: 'green' },
        { square: 'c5', tone: 'blue' },
      ],
      blackArrows: [
        { from: 'f7', to: 'f6', brush: 'yellow' },
        { from: 'e6', to: 'c4', brush: 'yellow' },
      ],
      blackHighlights: [
        { square: 'e5', brush: 'yellow' },
        { square: 'c4', brush: 'yellow' },
      ],
      blackZones: [
        { square: 'e5', tone: 'yellow' },
        { square: 'd4', tone: 'yellow' },
      ],
      linkedPawnStructureLabel: 'Dragón Invertido (columna c + b4-b5 vs centro e5)',
      rememberSummary:
        'Si el caballo negro se queda en d5, castiga con d4! y Cb5; si huye a b6, cambia de plan y lanza a3, b4, d3 y Tc1 explotando la gran diagonal h1-a8.',
    },
  },

  // -------------------------------------------------------------------------
  // 6. DEFENSA AGINCOURT
  // 1.c4 e6 2.Nf3 d5 3.g3 Nf6 4.Bg2 Be7 5.O-O O-O 6.b3 c5 7.Bb2 Nc6 8.e3 b6 9.Nc3 Bb7
  // -------------------------------------------------------------------------
  'en-agincourt': {
    plies: {
      1: {
        narracion:
          '1...e6 (Defensa Agincourt) prepara ...d5 invitándote a jugar 2.d4 para transponer al Gambito de Dama. Con 2.Cf3 y 3.g3 mantienes el espíritu hipermoderno: atacas d5 a distancia sin definir aún tus peones centrales.',
        visualArrows: [
          { from: 'e6', to: 'd5', brush: 'yellow' },
          { from: 'g1', to: 'f3', brush: 'blue' },
        ],
        visualSquares: [{ square: 'e6', brush: 'yellow' }],
      },
      4: {
        narracion:
          '3.g3 orienta el juego hacia la Catalana/Reti pura: el alfil de g2 vigilará d5 y b7 y protegerá las casillas claras de tu enroque.',
        visualArrows: [{ from: 'f1', to: 'g2', brush: 'blue' }],
        visualSquares: [{ square: 'g3', brush: 'green' }],
      },
      6: {
        narracion:
          '4.Ag2 apunta directamente al peón central de d5. Aunque el caballo de f3 aún interpone su silueta, cualquier ruptura futura cxd5 o Ce5 despertará la diagonal entera.',
        visualArrows: [{ from: 'g2', to: 'd5', brush: 'green' }],
        visualSquares: [
          { square: 'g2', brush: 'green' },
          { square: 'd5', brush: 'yellow' },
        ],
      },
      8: {
        narracion:
          '5.O-O completa la fortaleza del rey detrás de f2-g3-h2 y Ag2 antes de abrir el flanco de dama con b3. Sin amenazas contra tu monarca, podrás maniobrar con total calma.',
        visualArrows: [{ from: 'b2', to: 'b3', brush: 'blue' }],
        visualSquares: [{ square: 'g1', brush: 'green' }],
        zoneSquares: [
          { square: 'f2', tone: 'green' },
          { square: 'g3', tone: 'green' },
          { square: 'h2', tone: 'green' },
          { square: 'g2', tone: 'green' },
        ],
      },
      10: {
        narracion:
          '6.b3 inaugura el doble fianchetto: el alfil de casillas oscuras saldrá a b2 para vigilar e5 y d4, creando un fuego cruzado sobre el centro que las Negras están construyendo.',
        visualArrows: [
          { from: 'c1', to: 'b2', brush: 'blue' },
          { from: 'b3', to: 'c4', brush: 'green' },
        ],
        visualSquares: [
          { square: 'b3', brush: 'green' },
          { square: 'b2', brush: 'blue' },
        ],
        sidelines: [
          {
            id: 'en-agi-rival-d4',
            kind: 'rival_alt',
            title: 'Desvío típico: 6...d4?! gana espacio pero entrega la casilla e4 y la gran diagonal',
            deviator: 'b',
            triggerSan: 'd4',
            replacesMainPly: false,
            verdict: 'imprecisa',
            whyTempting:
              'Empujar ...d4 parece cortar la diagonal de tu alfil de b2 antes de que salga, pero sin ...c5 detrás el peón avanzado queda colgado.',
            steps: [
              {
                san: 'e3',
                explanation:
                  '7.e3! golpea de inmediato la punta de lanza negra antes de que puedan sostenerla con ...c5.',
                arrows: [{ from: 'e3', to: 'd4', brush: 'red' }],
                highlightSquares: [
                  { square: 'e3', brush: 'green' },
                  { square: 'd4', brush: 'red' },
                ],
              },
              {
                san: 'c5',
                explanation:
                  'Las Negras intentan apuntalar d4 con ...c5, pero la diagonal h1-a8 ya queda debilitada.',
                arrows: [{ from: 'c5', to: 'd4', brush: 'yellow' }],
                highlightSquares: [{ square: 'd4', brush: 'yellow' }],
              },
              {
                san: 'exd4',
                explanation:
                  '8.exd4 cxd4 9.Ab2 Cc6 y ahora d3/Te1 o b4 minan el peón aislado de d4 con ventaja posicional blanca.',
                arrows: [
                  { from: 'g2', to: 'b7', brush: 'green' },
                  { from: 'c1', to: 'b2', brush: 'blue' },
                ],
                highlightSquares: [{ square: 'd4', brush: 'green' }],
              },
            ],
            memoryRule:
              'Si el negro avanza ...d4 antes de consolidar con ...c5, socava al instante con e3! y abre la gran diagonal para Ag2.',
          },
        ],
      },
      12: {
        narracion:
          '7.Ab2 completa el doble fianchetto. Observa la armonía: Ag2 presiona d5 y b7, mientras Ab2 domina e5 y f6, obligando al negro a jugar con mucho cuidado si abre el centro.',
        visualArrows: [
          { from: 'b2', to: 'f6', brush: 'green' },
          { from: 'g2', to: 'd5', brush: 'green' },
        ],
        visualSquares: [
          { square: 'b2', brush: 'green' },
          { square: 'g2', brush: 'green' },
        ],
      },
      14: {
        narracion:
          '8.e3 es una profilaxis esencial: frena la molesta expansión ...d4 (ahora responderías exd4 ganando la columna e) y abre la diagonal para De2 antes de traer las torres a c1 y d1.',
        visualArrows: [
          { from: 'e3', to: 'd4', brush: 'green' },
          { from: 'd1', to: 'e2', brush: 'blue' },
        ],
        visualSquares: [
          { square: 'e3', brush: 'green' },
          { square: 'd4', brush: 'green' },
        ],
        sidelines: [
          {
            id: 'en-agi-avoid-cxd5',
            kind: 'trap_avoid',
            title: 'Imprecisión común: 8.cxd5 exd5 9.d4? demasiado pronto libera al alfil de c8',
            deviator: 'w',
            triggerSan: 'cxd5',
            replacesMainPly: true,
            verdict: 'imprecisa',
            whyTempting:
              'Cambiar en d5 parece simplificar hacia peones colgantes negros, pero hecho antes de e3 y Cc3 permite al negro desarrollar cómodamente sin tensión.',
            steps: [
              {
                san: 'Nxd5',
                explanation:
                  '8...Cxd5! ni siquiera acepta peones colgantes: mantiene la diagonal limpia para su alfil de e7 y disputa el centro con piezas activas.',
                arrows: [{ from: 'd5', to: 'b4', brush: 'yellow' }],
                highlightSquares: [{ square: 'd5', brush: 'yellow' }],
              },
              {
                san: 'Nc3',
                explanation:
                  'Ahora si 9.Cc3, el negro cambia 9...Cxc3 10.Axc3 Af6 y neutraliza por completo tu alfil de b2.',
                arrows: [{ from: 'c3', to: 'd5', brush: 'blue' }],
                highlightSquares: [{ square: 'c3', brush: 'yellow' }],
              },
              {
                san: 'Bf6',
                explanation:
                  'Con 9...Af6 las Negras oponen su alfil en la gran diagonal y logran igualdad absoluta sin esfuerzo.',
                arrows: [{ from: 'f6', to: 'b2', brush: 'yellow' }],
                highlightSquares: [{ square: 'f6', brush: 'yellow' }],
              },
            ],
            memoryRule:
              'En la Agincourt mantén la tensión en c4 hasta completar e3, Cc3 y De2; cambiar pronto en d5 ayuda al negro a liberar sus piezas.',
          },
        ],
      },
      16: {
        narracion:
          '9.Cc3 añade presión sobre d5 y evita que el caballo quede pasivo en d2. Con todas las piezas menores activas, podrás elegir entre cxd5 + d4 o De2 + Tfd1 según la reacción negra.',
        visualArrows: [
          { from: 'c3', to: 'd5', brush: 'green' },
          { from: 'd1', to: 'e2', brush: 'blue' },
        ],
        visualSquares: [
          { square: 'c3', brush: 'green' },
          { square: 'd5', brush: 'red' },
        ],
      },
      17: {
        narracion:
          '9...Ab7 completa el desarrollo en espejo de los cuatro alfiles en fianchetto/diagonales. Aquí mandan los planes: cxd5 + d4 para crear peones colgantes negros en c5-d5, o De2 + Tfd1 aumentando la tensión.',
        visualArrows: [
          { from: 'b7', to: 'f3', brush: 'yellow' },
          { from: 'c4', to: 'd5', brush: 'blue' },
        ],
        visualSquares: [{ square: 'b7', brush: 'yellow' }],
      },
    },
    planVisuals: {
      structureZones: [
        { square: 'c5', tone: 'yellow' },
        { square: 'd5', tone: 'yellow' },
        { square: 'd4', tone: 'green' },
        { square: 'e5', tone: 'blue' },
      ],
      structureHighlights: [
        { square: 'd5', brush: 'red' },
        { square: 'c4', brush: 'green' },
      ],
      structureArrows: [
        { from: 'g2', to: 'd5', brush: 'green' },
        { from: 'b2', to: 'f6', brush: 'green' },
      ],
      whiteArrows: [
        { from: 'c4', to: 'd5', brush: 'blue' },
        { from: 'd1', to: 'e2', brush: 'green' },
        { from: 'f1', to: 'd1', brush: 'blue' },
      ],
      whiteHighlights: [
        { square: 'd5', brush: 'red' },
        { square: 'e2', brush: 'green' },
      ],
      whiteZones: [
        { square: 'd5', tone: 'red' },
        { square: 'd4', tone: 'green' },
        { square: 'c1', tone: 'blue' },
      ],
      blackArrows: [
        { from: 'd5', to: 'c4', brush: 'yellow' },
        { from: 'a8', to: 'c8', brush: 'yellow' },
      ],
      blackHighlights: [
        { square: 'c5', brush: 'yellow' },
        { square: 'd5', brush: 'yellow' },
      ],
      blackZones: [
        { square: 'c5', tone: 'yellow' },
        { square: 'd5', tone: 'yellow' },
      ],
      linkedPawnStructureLabel: 'Doble Fianchetto contra centro clásico (Agincourt)',
      rememberSummary:
        'Completa Ag2, O-O, Ab2, e3 y Cc3 sin cambiar pronto en d5; una vez que e3 frena ...d4, prepara De2, Tfd1 y cxd5 para presionar los peones colgantes negros.',
    },
  },
};

// ============================================================================
// 2. APERTURA RETI (reti) — 6 LÍNEAS
// ============================================================================

export const RETI_ENRICHMENT: RepertoireEnrichmentMap = {
  // -------------------------------------------------------------------------
  // 1. RETI CLÁSICA
  // 1.Nf3 d5 2.c4 e6 3.g3 Nf6 4.Bg2 Be7 5.O-O O-O 6.b3 c5 7.Bb2 Nc6 8.e3 b6 9.Nc3 Bb7
  // -------------------------------------------------------------------------
  're-classical': {
    plies: {
      0: {
        narracion:
          '1.Cf3 es el manifiesto hipermoderno de Richard Réti: no comprometes ningún peón central todavía, controlas d4 y e5 con pieza y dejas que el rival muestre primero sus cartas antes de elegir estructura.',
        visualArrows: [
          { from: 'f3', to: 'e5', brush: 'green' },
          { from: 'f3', to: 'd4', brush: 'green' },
        ],
        visualSquares: [
          { square: 'f3', brush: 'green' },
          { square: 'e5', brush: 'blue' },
        ],
      },
      2: {
        narracion:
          '2.c4 define la Apertura Réti: atacas el centro negro de d5 desde el flanco sin haber movido ni el peón de d ni el de e. Obligas a las Negras a definirse: ceder el centro (...dxc4), sobreextenderse (...d4) o encerrar su alfil (...e6).',
        realThreat: 'Cuestiona de inmediato el peón central d5 desde el flanco.',
        visualArrows: [{ from: 'c4', to: 'd5', brush: 'red' }],
        visualSquares: [
          { square: 'c4', brush: 'green' },
          { square: 'd5', brush: 'red' },
        ],
      },
      3: {
        narracion:
          '2...e6 sostiene d5 sólidamente, pero paga el peaje clásico de encerrar al alfil de c8 detrás de sus propios peones. Precisamente esa pasividad es la que tu doble fianchetto va a presionar.',
        visualArrows: [{ from: 'e6', to: 'd5', brush: 'yellow' }],
        visualSquares: [
          { square: 'e6', brush: 'yellow' },
          { square: 'c8', brush: 'red' },
        ],
      },
      6: {
        narracion:
          '4.Ag2 instala tu primer cañón diagonal hacia d5 y b7 y blinda las casillas claras del futuro enroque. En la Réti, el alfil de g2 es tanto un arma ofensiva como el pilar defensivo de tu rey.',
        visualArrows: [{ from: 'g2', to: 'd5', brush: 'green' }],
        visualSquares: [{ square: 'g2', brush: 'green' }],
        zoneSquares: [
          { square: 'f2', tone: 'green' },
          { square: 'g3', tone: 'green' },
          { square: 'h2', tone: 'green' },
        ],
      },
      8: {
        narracion:
          '5.O-O pone a salvo al rey detrás de la fortaleza del fianchetto antes de abrir el flanco de dama con b3. Con el rey protegido, las rupturas futuras en el centro nunca te pillarán descubierto.',
        visualArrows: [{ from: 'b2', to: 'b3', brush: 'blue' }],
        visualSquares: [{ square: 'g1', brush: 'green' }],
      },
      10: {
        narracion:
          '6.b3 evita transponer a la Catalana con 6.d4 y elige la Réti pura de doble fianchetto: el alfil irá a b2 para cruzar fuegos con Ag2 sobre las casillas centrales d5 y e5.',
        visualArrows: [
          { from: 'c1', to: 'b2', brush: 'blue' },
          { from: 'b3', to: 'c4', brush: 'green' },
        ],
        visualSquares: [
          { square: 'b3', brush: 'green' },
          { square: 'b2', brush: 'blue' },
        ],
        sidelines: [
          {
            id: 're-cl-rival-dxc4',
            kind: 'rival_alt',
            title: 'Desvío típico: 6...dxc4 7.bxc4 cede el centro y activa tu diagonal de dama',
            deviator: 'b',
            triggerSan: 'dxc4',
            replacesMainPly: false,
            verdict: 'imprecisa',
            whyTempting:
              'Cambiar en c4 parece ganar estructura al obligarte a recapturar con el peón de b, pero en realidad te entrega la columna b y un centro móvil con d4.',
            steps: [
              {
                san: 'bxc4',
                explanation:
                  '7.bxc4 refuerza d5, abre la columna b hacia b7 y te deja mayoría central para empujar d4 con facilidad.',
                arrows: [
                  { from: 'c4', to: 'd5', brush: 'green' },
                  { from: 'd2', to: 'd4', brush: 'blue' },
                ],
                highlightSquares: [
                  { square: 'c4', brush: 'green' },
                  { square: 'b7', brush: 'red' },
                ],
              },
              {
                san: 'c5',
                explanation:
                  'Las Negras intentan frenar d4 con 7...c5, pero tu torre ya amenaza invadir por b1.',
                arrows: [{ from: 'c5', to: 'd4', brush: 'yellow' }],
                highlightSquares: [{ square: 'b7', brush: 'red' }],
              },
              {
                san: 'Bb2',
                explanation:
                  '8.Ab2 completa el doble fianchetto con gran ventaja espacial: la columna b y ambos alfiles dominan el tablero.',
                arrows: [
                  { from: 'b2', to: 'f6', brush: 'green' },
                  { from: 'g2', to: 'b7', brush: 'green' },
                ],
                highlightSquares: [{ square: 'b2', brush: 'green' }],
              },
            ],
            memoryRule:
              'Si el negro captura ...dxc4 contra 6.b3, recaptura siempre bxc4: ganas mayoría central y la columna b abierta.',
          },
        ],
      },
      12: {
        narracion:
          '7.Ab2 completa el doble fianchetto clásico de Réti: ambos alfiles barren el tablero desde las esquinas apuntando directamente al corazón del dispositivo negro.',
        visualArrows: [
          { from: 'b2', to: 'f6', brush: 'green' },
          { from: 'g2', to: 'd5', brush: 'green' },
        ],
        visualSquares: [
          { square: 'b2', brush: 'green' },
          { square: 'g2', brush: 'green' },
        ],
      },
      14: {
        narracion:
          '8.e3 es profilaxis pura: frena ...d4 antes de que tape la diagonal de Ab2 y prepara De2 + Tfd1 o Cc3 para elegir el momento exacto de abrir el centro con cxd5 y d4.',
        visualArrows: [
          { from: 'e3', to: 'd4', brush: 'green' },
          { from: 'd1', to: 'e2', brush: 'blue' },
        ],
        visualSquares: [
          { square: 'e3', brush: 'green' },
          { square: 'd4', brush: 'green' },
        ],
        sidelines: [
          {
            id: 're-cl-avoid-d4',
            kind: 'trap_avoid',
            title: 'Imprecisión común: 8.d4?! antes de e3 permite ...cxd4 y simplificaciones cómodas',
            deviator: 'w',
            triggerSan: 'd4',
            replacesMainPly: true,
            verdict: 'imprecisa',
            whyTempting:
              'Empujar d4 en la jugada 8 parece tomar el centro por fin, pero tras ...cxd4 y ...dxc4 tus piezas del flanco de dama aún no están coordinadas.',
            steps: [
              {
                san: 'cxd4',
                explanation:
                  '8...cxd4 obliga a capturar con caballo dejando al alfil de b2 bloqueado momentáneamente o a entregar la tensión.',
                arrows: [{ from: 'd4', to: 'c3', brush: 'yellow' }],
                highlightSquares: [{ square: 'd4', brush: 'yellow' }],
              },
              {
                san: 'Nxd4',
                explanation:
                  '9.Cxd4 centraliza el caballo, pero permite al negro resolver toda su falta de espacio cambiando en d4.',
                arrows: [{ from: 'd4', to: 'c6', brush: 'blue' }],
                highlightSquares: [{ square: 'd4', brush: 'yellow' }],
              },
              {
                san: 'Nxd4',
                explanation:
                  'Tras 9...Cxd4 10.Dxd4 dxc4 11.Dxc4 Ab7 las Negras simplifican sin debilidades y neutralizan tus dos alfiles.',
                arrows: [{ from: 'd4', to: 'b3', brush: 'yellow' }],
                highlightSquares: [{ square: 'c4', brush: 'yellow' }],
              },
            ],
            memoryRule:
              'En la Réti Clásica juega primero e3, Cc3 y De2 antes de tocar d4; la fuerza está en mantener la tensión hasta que tus piezas pesadas lleguen.',
          },
        ],
      },
      16: {
        narracion:
          '9.Cc3 desarrolla el último caballo aumentando la presión sobre d5 y preparando De2 y Tfd1. Ningún peón se ha sobreextendido y todas tus piezas apuntan al centro.',
        visualArrows: [
          { from: 'c3', to: 'd5', brush: 'green' },
          { from: 'd1', to: 'e2', brush: 'blue' },
        ],
        visualSquares: [{ square: 'c3', brush: 'green' }],
      },
      17: {
        narracion:
          '9...Ab7 completa el duelo de alfiles. Ahora puedes fijar peones colgantes negros con cxd5 y d4, o jugar De2 + Tfd1 para mantener la tensión y apretar sobre c5 y d5.',
        visualArrows: [
          { from: 'b7', to: 'f3', brush: 'yellow' },
          { from: 'c4', to: 'd5', brush: 'blue' },
        ],
        visualSquares: [{ square: 'b7', brush: 'yellow' }],
      },
    },
    planVisuals: {
      structureZones: [
        { square: 'c5', tone: 'yellow' },
        { square: 'd5', tone: 'yellow' },
        { square: 'd4', tone: 'green' },
        { square: 'e5', tone: 'blue' },
      ],
      structureHighlights: [
        { square: 'd5', brush: 'red' },
        { square: 'c4', brush: 'green' },
      ],
      structureArrows: [
        { from: 'g2', to: 'd5', brush: 'green' },
        { from: 'b2', to: 'f6', brush: 'green' },
      ],
      whiteArrows: [
        { from: 'c4', to: 'd5', brush: 'blue' },
        { from: 'd1', to: 'e2', brush: 'green' },
        { from: 'f1', to: 'd1', brush: 'blue' },
      ],
      whiteHighlights: [
        { square: 'd5', brush: 'red' },
        { square: 'e5', brush: 'blue' },
      ],
      whiteZones: [
        { square: 'd5', tone: 'red' },
        { square: 'd4', tone: 'green' },
        { square: 'c1', tone: 'blue' },
      ],
      blackArrows: [
        { from: 'a8', to: 'c8', brush: 'yellow' },
        { from: 'd5', to: 'c4', brush: 'yellow' },
      ],
      blackHighlights: [
        { square: 'c5', brush: 'yellow' },
        { square: 'd5', brush: 'yellow' },
      ],
      blackZones: [
        { square: 'c5', tone: 'yellow' },
        { square: 'd5', tone: 'yellow' },
      ],
      linkedPawnStructureLabel: 'Doble Fianchetto Réti vs centro clásico c5-d5',
      rememberSummary:
        'Monta g3-Ag2-O-O y b3-Ab2-e3-Cc3 con paciencia; frena ...d4 con e3 y elige cxd5 + d4 solo cuando De2 y tus torres estén listas para apretar.',
    },
  },

  // -------------------------------------------------------------------------
  // 2. GAMBITO RETI
  // 1.Nf3 d5 2.c4 dxc4 3.Na3 c5 4.Nxc4 Nc6 5.g3 Nf6 6.Bg2 g6 7.O-O Bg7 8.d3 O-O 9.Bd2 Be6
  // -------------------------------------------------------------------------
  're-gambit': {
    plies: {
      3: {
        narracion:
          '2...dxc4 acepta el peón de flanco, pero cede el valioso peón central de d5. No hace falta correr con Da4+: el peón de c4 cae solo y el negro ha perdido su ancla central.',
        visualArrows: [{ from: 'c4', to: 'b3', brush: 'yellow' }],
        visualSquares: [
          { square: 'c4', brush: 'yellow' },
          { square: 'd5', brush: 'green' },
        ],
      },
      4: {
        narracion:
          '3.Ca3! es la recuperación hipermoderna: recoge c4 con el caballo para instalarlo en una casilla dominante (mirando e5 y b6) y dejar libre la diagonal de Ac1 sin encerrarlo con e3.',
        realThreat: 'Amenaza 4.Cxc4 recuperando el peón con ganancia de actividad.',
        visualArrows: [{ from: 'a3', to: 'c4', brush: 'green' }],
        visualSquares: [
          { square: 'a3', brush: 'green' },
          { square: 'c4', brush: 'red' },
        ],
        sidelines: [
          {
            id: 're-gam-avoid-e5-nxe5',
            kind: 'trap_avoid',
            title: 'Trampa clásica de Ca3: ante 3...e5, ¡NO comas 4.Cxe5? porque pierdes pieza!',
            deviator: 'b',
            triggerSan: 'e5',
            replacesMainPly: false,
            verdict: 'trampa',
            whyTempting:
              'Si las Negras golpean con 3...e5, el peón parece gratis para el caballo de f3, pero capturar 4.Cxe5? abre la fatal diagonal f8-a3 contra tu caballo de a3.',
            steps: [
              {
                san: 'Nxe5',
                explanation:
                  '4.Cxe5?? es el error codicioso que las Negras esperan: al abrir la diagonal f8-a3, el caballo de a3 queda completamente colgado.',
                arrows: [{ from: 'f8', to: 'a3', brush: 'red' }],
                highlightSquares: [
                  { square: 'e5', brush: 'red' },
                  { square: 'a3', brush: 'red' },
                ],
              },
              {
                san: 'Bxa3',
                explanation:
                  '4...Axa3! cobra el caballo. Tu único intento para recuperar el alfil es el doble con jaque 5.Da4+.',
                arrows: [{ from: 'a3', to: 'c1', brush: 'red' }],
                highlightSquares: [{ square: 'a3', brush: 'red' }],
              },
              {
                san: 'Qa4+',
                explanation:
                  '5.Da4+ ataca al rey y al alfil de a3, pero las Negras tienen un recurso ganador.',
                arrows: [
                  { from: 'a4', to: 'e8', brush: 'blue' },
                  { from: 'a4', to: 'a3', brush: 'blue' },
                ],
                highlightSquares: [{ square: 'a4', brush: 'yellow' }],
              },
              {
                san: 'Nd7',
                explanation:
                  '5...Cd7! tapa el jaque y ataca a la vez tu caballo de e5: si comes 6.Dxa3 pierdes el caballo de e5 con pieza de menos. Contra 3...e5, juega 4.Cxc4! atacando e5.',
                arrows: [{ from: 'd7', to: 'e5', brush: 'red' }],
                highlightSquares: [
                  { square: 'd7', brush: 'red' },
                  { square: 'e5', brush: 'red' },
                ],
              },
            ],
            memoryRule:
              'Tras 3.Ca3 e5, NUNCA captures 4.Cxe5? (pierde por 4...Axa3 5.Da4+ Cd7!): juega simplemente 4.Cxc4! atacando e5.',
          },
          {
            id: 're-gam-trap-b5',
            kind: 'trap_punish',
            title: 'Trampa clásica: defender el peón con 3...b5? permite 4.Cxb5 y destruye el flanco',
            deviator: 'b',
            triggerSan: 'b5',
            replacesMainPly: false,
            verdict: 'mala',
            whyTempting:
              'Las Negras intentan aferrarse al peón ganado con ...b5, olvidando que el caballo de a3 controla precisamente esa casilla.',
            steps: [
              {
                san: 'Nxb5',
                explanation:
                  '4.Cxb5! recupera el peón al instante dejando el peón de c4 aislado y el flanco de dama negro hecho trizas.',
                arrows: [
                  { from: 'b5', to: 'c7', brush: 'red' },
                  { from: 'b5', to: 'a7', brush: 'green' },
                ],
                highlightSquares: [
                  { square: 'b5', brush: 'green' },
                  { square: 'c4', brush: 'red' },
                ],
              },
              {
                san: 'c6',
                explanation:
                  'Aunque intenten echar el caballo con 4...c6, pierden otro tiempo mientras el peón de c4 sigue débil.',
                arrows: [{ from: 'c6', to: 'b5', brush: 'yellow' }],
                highlightSquares: [{ square: 'c6', brush: 'yellow' }],
              },
              {
                san: 'Na3',
                explanation:
                  '5.Ca3 vuelve a tocar c4 con doble ventaja: ya has ganado un peón de vuelta y la estructura negra quedó destrozada.',
                arrows: [{ from: 'a3', to: 'c4', brush: 'red' }],
                highlightSquares: [{ square: 'c4', brush: 'red' }],
              },
            ],
            memoryRule:
              'Si el rival intenta aferrarse al peón con 3...b5? contra 3.Ca3, cómetelo al instante con 4.Cxb5!.',
          },
        ],
      },
      6: {
        narracion:
          '4.Cxc4 instala el caballo en su casilla soñada: domina e5 y b6 y despeja el camino para el fianchetto g3-Ag2. El peón se recuperó sin conceder contrajuego.',
        visualArrows: [
          { from: 'c4', to: 'e5', brush: 'green' },
          { from: 'c4', to: 'b6', brush: 'green' },
        ],
        visualSquares: [{ square: 'c4', brush: 'green' }],
      },
      10: {
        narracion:
          '6.Ag2 completa el fianchetto. Sin un peón negro en d5 que estorbe, el alfil de g2 mira libremente hacia b7 y protege las casillas claras del enroque.',
        visualArrows: [
          { from: 'g2', to: 'b7', brush: 'green' },
          { from: 'g2', to: 'c6', brush: 'red' },
        ],
        visualSquares: [{ square: 'g2', brush: 'green' }],
        zoneSquares: [
          { square: 'f2', tone: 'green' },
          { square: 'g3', tone: 'green' },
          { square: 'h2', tone: 'green' },
        ],
      },
      12: {
        narracion:
          '7.O-O pone al rey a salvo y prepara d3, Ad2 y Tc1/Da4 para apretar el flanco de dama negro aprovechando tu ventaja de actividad en la gran diagonal.',
        visualArrows: [{ from: 'd2', to: 'd3', brush: 'blue' }],
        visualSquares: [{ square: 'g1', brush: 'green' }],
      },
      14: {
        narracion:
          '8.d3 consolida c4 y abre la diagonal de Ac1 sin comprometer el centro. Dejas abiertas tanto a4-a5 como Tc1 y b4 en el flanco de dama.',
        visualArrows: [
          { from: 'd3', to: 'c4', brush: 'green' },
          { from: 'c1', to: 'd2', brush: 'blue' },
        ],
        visualSquares: [{ square: 'd3', brush: 'green' }],
      },
      16: {
        narracion:
          '9.Ad2 conecta las torres, vigila la diagonal a5-e1 y prepara Ac3 (para disputar la gran diagonal al alfil negro de g7) o Tc1 + Da4.',
        visualArrows: [
          { from: 'd2', to: 'c3', brush: 'blue' },
          { from: 'a1', to: 'c1', brush: 'blue' },
        ],
        visualSquares: [{ square: 'd2', brush: 'green' }],
      },
      17: {
        narracion:
          '9...Ae6 intenta cuestionar tu fuerte caballo de c4. Tu respuesta estratégica será Tc1 y a4 (o Cfe5 para activar el alfil de g2) conservando presión sobre c5 y b7.',
        visualArrows: [
          { from: 'e6', to: 'c4', brush: 'red' },
          { from: 'f3', to: 'e5', brush: 'blue' },
        ],
        visualSquares: [
          { square: 'e6', brush: 'yellow' },
          { square: 'c4', brush: 'yellow' },
        ],
      },
    },
    planVisuals: {
      structureZones: [
        { square: 'c4', tone: 'green' },
        { square: 'e5', tone: 'blue' },
        { square: 'c5', tone: 'yellow' },
        { square: 'b7', tone: 'red' },
      ],
      structureHighlights: [
        { square: 'c4', brush: 'green' },
        { square: 'c5', brush: 'yellow' },
      ],
      structureArrows: [
        { from: 'g2', to: 'c6', brush: 'green' },
        { from: 'c4', to: 'e5', brush: 'green' },
      ],
      whiteArrows: [
        { from: 'a1', to: 'c1', brush: 'green' },
        { from: 'd2', to: 'c3', brush: 'blue' },
        { from: 'f3', to: 'e5', brush: 'green' },
      ],
      whiteHighlights: [
        { square: 'e5', brush: 'green' },
        { square: 'c6', brush: 'red' },
      ],
      whiteZones: [
        { square: 'c4', tone: 'green' },
        { square: 'e5', tone: 'green' },
        { square: 'c1', tone: 'blue' },
      ],
      blackArrows: [
        { from: 'e6', to: 'c4', brush: 'red' },
        { from: 'a8', to: 'c8', brush: 'yellow' },
      ],
      blackHighlights: [
        { square: 'c4', brush: 'red' },
        { square: 'd5', brush: 'yellow' },
      ],
      blackZones: [
        { square: 'd5', tone: 'yellow' },
        { square: 'c5', tone: 'yellow' },
      ],
      linkedPawnStructureLabel: 'Gambito Réti con Ca3-c4 y dominio de la diagonal h1-a8',
      rememberSummary:
        '3.Ca3 recupera el peón con ventaja de actividad, pero ante 3...e5 responde 4.Cxc4! (nunca 4.Cxe5?). Después fianchetta en g2, enroca y presiona c5 y b7 con Tc1 y Ac3.',
    },
  },

  // -------------------------------------------------------------------------
  // 3. RESPUESTA AVANCE
  // 1.Nf3 d5 2.c4 d4 3.g3 Nc6 4.Bg2 e5 5.d3 Nf6 6.O-O Be7 7.e3 O-O 8.exd4 exd4 9.Re1 h6
  // -------------------------------------------------------------------------
  're-advance': {
    plies: {
      3: {
        narracion:
          '2...d4 acepta el reto espacial: el negro ocupa el centro y restringe tu caballo de b1, pero convierte ese peón avanzado en el blanco directo de tu alfil de g2 y de tus rupturas e3 y b4.',
        visualArrows: [
          { from: 'd4', to: 'c3', brush: 'yellow' },
          { from: 'd4', to: 'e3', brush: 'yellow' },
        ],
        visualSquares: [{ square: 'd4', brush: 'yellow' }],
      },
      6: {
        narracion:
          '4.Ag2 apunta al flanco de dama negro y vigila la diagonal que se abrirá en cuanto destruyas el sostén de d4 con e3 o b4. Además blinda tu futuro enroque por las casillas claras.',
        visualArrows: [{ from: 'g2', to: 'c6', brush: 'green' }],
        visualSquares: [{ square: 'g2', brush: 'green' }],
      },
      8: {
        narracion:
          '5.d3 frena cualquier avance molesto ...e4 y asegura la casilla e4 como futura base para tus piezas menores una vez se abra la columna e.',
        visualArrows: [
          { from: 'd3', to: 'e4', brush: 'green' },
          { from: 'f3', to: 'e5', brush: 'blue' },
        ],
        visualSquares: [
          { square: 'd3', brush: 'green' },
          { square: 'e4', brush: 'blue' },
        ],
        sidelines: [
          {
            id: 're-adv-rival-e4',
            kind: 'trap_punish',
            title: 'Desvío prematuro: 5...e4? regala el peón central y abre la diagonal de Ag2',
            deviator: 'b',
            triggerSan: 'e4',
            replacesMainPly: false,
            verdict: 'mala',
            whyTempting:
              'Empujar ...e4 parece ganar espacio y atacar f3, pero sin desarrollo en el flanco de rey solo deja ambos peones avanzados colgando.',
            steps: [
              {
                san: 'dxe4',
                explanation:
                  '6.dxe4! captura un peón central limpio y deja indefenso el peón de d4.',
                arrows: [{ from: 'e4', to: 'd5', brush: 'green' }],
                highlightSquares: [
                  { square: 'e4', brush: 'green' },
                  { square: 'd4', brush: 'red' },
                ],
              },
              {
                san: 'Nf6',
                explanation:
                  'Si las Negras desarrollan buscando recuperar e4, simplemente enrocas y defiendes o empujas e5.',
                arrows: [{ from: 'f6', to: 'e4', brush: 'yellow' }],
                highlightSquares: [{ square: 'f6', brush: 'yellow' }],
              },
              {
                san: 'O-O',
                explanation:
                  '7.O-O pone el rey a salvo y prepara e5 o Cbd2 con un peón sano de ventaja y mejor desarrollo.',
                arrows: [{ from: 'e4', to: 'e5', brush: 'blue' }],
                highlightSquares: [{ square: 'g1', brush: 'green' }],
              },
            ],
            memoryRule:
              'Contra 2...d4, 5.d3 frena ...e4 por completo; si el negro lo empuja igual, captura 6.dxe4! y consolida el peón de más.',
          },
        ],
      },
      10: {
        narracion:
          '6.O-O resguarda el rey detrás de f2-g3-h2 y Ag2 y libera la torre de f1 para ocupar e1 justo cuando abras la columna con 7.e3.',
        visualArrows: [
          { from: 'e2', to: 'e3', brush: 'blue' },
          { from: 'f1', to: 'e1', brush: 'blue' },
        ],
        visualSquares: [{ square: 'g1', brush: 'green' }],
        zoneSquares: [
          { square: 'f2', tone: 'green' },
          { square: 'g3', tone: 'green' },
          { square: 'h2', tone: 'green' },
        ],
      },
      12: {
        narracion:
          '7.e3! es la ruptura clave de la Benoni Invertida: golpeas la base del peón de d4 ahora que tu rey ya está seguro y tu torre lista para adueñarse de la columna e.',
        realThreat: 'Amenaza 8.exd4 dejando a las Negras con un peón aislado en d4 y columna e para las Blancas.',
        visualArrows: [
          { from: 'e3', to: 'd4', brush: 'red' },
          { from: 'f1', to: 'e1', brush: 'blue' },
        ],
        visualSquares: [
          { square: 'e3', brush: 'green' },
          { square: 'd4', brush: 'red' },
        ],
        sidelines: [
          {
            id: 're-adv-avoid-b4-premature',
            kind: 'trap_avoid',
            title: 'Trampa táctica: 7.b4?! sin preparar permite 7...Axb4 y debes saber compensar',
            deviator: 'w',
            triggerSan: 'b4',
            replacesMainPly: true,
            verdict: 'imprecisa',
            whyTempting:
              'Sacrificar b4 estilo Gambito Benko invertido parece muy agresivo, pero si el negro captura con alfil y enroca rápido, sin e3 previo te quedas sin romper su centro.',
            steps: [
              {
                san: 'Bxb4',
                explanation:
                  '7...Axb4 toma el peón con tranquilidad; el alfil puede volver a e7 o d6 en cuanto lo ataques.',
                arrows: [{ from: 'b4', to: 'e1', brush: 'yellow' }],
                highlightSquares: [{ square: 'b4', brush: 'red' }],
              },
              {
                san: 'Nxe5',
                explanation:
                  'Si intentas recuperar tácticamente con 8.Cxe5 Cxe5 9.Da4+, las Negras tienen 9...Cc6! defendiendo todo.',
                arrows: [{ from: 'e5', to: 'c6', brush: 'blue' }],
                highlightSquares: [{ square: 'e5', brush: 'yellow' }],
              },
              {
                san: 'Nxe5',
                explanation:
                  'Tras 8...Cxe5 9.Da4+ Cc6 10.Axc6+ bxc6 11.Dxb4, las Negras recuperan la iniciativa con ...Ah3 sobre tus casillas claras debilitadas.',
                arrows: [{ from: 'e5', to: 'c6', brush: 'yellow' }],
                highlightSquares: [{ square: 'e5', brush: 'yellow' }],
              },
            ],
            memoryRule:
              'Primero golpea el centro con 7.e3! y abre la columna e; prepara b4 después con a3 y Ca3/Cbd2.',
          },
        ],
      },
      14: {
        narracion:
          '8.exd4 fija la estructura de Benoni Invertida: el centro se despeja, la columna e se abre por completo para tus torres y el peón de d4 queda aislado y vigilable.',
        visualArrows: [
          { from: 'f1', to: 'e1', brush: 'blue' },
          { from: 'g2', to: 'c6', brush: 'green' },
        ],
        visualSquares: [{ square: 'd4', brush: 'green' }],
      },
      16: {
        narracion:
          '9.Te1 se adueña de la columna e abierta ejerciendo rayos X sobre el alfil de e7. Con a3-b4 y Cbd2/Ca3 tendrás mayoría móvil en el flanco de dama y control total de la casilla e4.',
        visualArrows: [
          { from: 'e1', to: 'e7', brush: 'red' },
          { from: 'b1', to: 'd2', brush: 'blue' },
        ],
        visualSquares: [
          { square: 'e1', brush: 'green' },
          { square: 'e7', brush: 'red' },
        ],
        zoneSquares: [
          { square: 'e4', tone: 'green' },
          { square: 'e5', tone: 'green' },
          { square: 'e6', tone: 'green' },
        ],
      },
      17: {
        narracion:
          '9...h6 evita la clavada Ag5 sobre el caballo de f6. Ahora tu plan es cristalino: a3, b4, Ca3/Cbd2 y Ce4 para aprovechar la mayoría del flanco de dama y el dominio de la columna e.',
        visualArrows: [
          { from: 'h6', to: 'g5', brush: 'yellow' },
          { from: 'a2', to: 'a3', brush: 'blue' },
        ],
        visualSquares: [{ square: 'h6', brush: 'yellow' }],
      },
    },
    planVisuals: {
      structureZones: [
        { square: 'e4', tone: 'green' },
        { square: 'e5', tone: 'green' },
        { square: 'd4', tone: 'yellow' },
        { square: 'b4', tone: 'blue' },
      ],
      structureHighlights: [
        { square: 'd4', brush: 'yellow' },
        { square: 'e4', brush: 'green' },
      ],
      structureArrows: [
        { from: 'e1', to: 'e7', brush: 'green' },
        { from: 'g2', to: 'c6', brush: 'green' },
      ],
      whiteArrows: [
        { from: 'a2', to: 'a3', brush: 'blue' },
        { from: 'b1', to: 'd2', brush: 'blue' },
        { from: 'e1', to: 'e7', brush: 'green' },
      ],
      whiteHighlights: [
        { square: 'e4', brush: 'green' },
        { square: 'b4', brush: 'blue' },
      ],
      whiteZones: [
        { square: 'e4', tone: 'green' },
        { square: 'a3', tone: 'blue' },
        { square: 'b4', tone: 'blue' },
      ],
      blackArrows: [
        { from: 'f8', to: 'e8', brush: 'yellow' },
        { from: 'a7', to: 'a5', brush: 'yellow' },
      ],
      blackHighlights: [
        { square: 'd4', brush: 'yellow' },
        { square: 'e7', brush: 'red' },
      ],
      blackZones: [
        { square: 'd4', tone: 'yellow' },
        { square: 'e7', tone: 'red' },
      ],
      linkedPawnStructureLabel: 'Benoni Invertida (columna e y mayoría b4 vs peón d4)',
      rememberSummary:
        'Contra 2...d4 juega g3-Ag2-d3-O-O y golpea con 7.e3! para abrir la columna e; tras Te1, combina presión en e7 con la mayoría del flanco de dama (a3-b4).',
    },
  },

  // -------------------------------------------------------------------------
  // 4. ATAQUE INDIO DE REY
  // 1.Nf3 d5 2.g3 Nf6 3.Bg2 e6 4.O-O Be7 5.d3 O-O 6.Nbd2 c5 7.e4 Nc6 8.Re1 b6 9.e5 Nd7
  // -------------------------------------------------------------------------
  're-kia': {
    plies: {
      2: {
        narracion:
          '2.g3 elige el Ataque Indio de Rey (el arma favorita de Bobby Fischer contra esquemas tipo Francesa y Siciliana): no tocas c4 todavía porque vas a atacar el flanco de rey con d3, Cbd2, Te1 y e4-e5.',
        visualArrows: [{ from: 'f1', to: 'g2', brush: 'blue' }],
        visualSquares: [{ square: 'g3', brush: 'green' }],
      },
      6: {
        narracion:
          '4.O-O completa tu fortaleza del enroque. En el Ataque Indio de Rey el alfil de g2 protege el flanco de rey y, cuando lances el asalto con h4-h5, tu rey quedará más seguro mientras el centro esté cerrado con e5.',
        visualArrows: [{ from: 'd2', to: 'd3', brush: 'blue' }],
        visualSquares: [{ square: 'g1', brush: 'green' }],
        zoneSquares: [
          { square: 'f2', tone: 'green' },
          { square: 'g3', tone: 'green' },
          { square: 'h2', tone: 'green' },
        ],
      },
      8: {
        narracion:
          '5.d3 fija el esquema clásico del AIR: sostiene el futuro avance e4 y evita que las Negras puedan liquidar el centro cómodamente.',
        visualArrows: [
          { from: 'd3', to: 'e4', brush: 'green' },
          { from: 'b1', to: 'd2', brush: 'blue' },
        ],
        visualSquares: [{ square: 'd3', brush: 'green' }],
      },
      10: {
        narracion:
          '6.Cbd2 apoya e4 sin bloquear el peón de c (si hace falta jugar c3 contra ...d4) y prepara la célebre rotación de ataque Cf1-h2-g4.',
        visualArrows: [
          { from: 'd2', to: 'e4', brush: 'green' },
          { from: 'e2', to: 'e4', brush: 'blue' },
        ],
        visualSquares: [{ square: 'd2', brush: 'green' }],
      },
      12: {
        narracion:
          '7.e4! pone en marcha la maquinaria de Fischer: ganas espacio central y amenazas cerrar el tablero con e5 para aislar al rey negro de sus piezas del flanco de dama.',
        visualArrows: [
          { from: 'e4', to: 'e5', brush: 'blue' },
          { from: 'e4', to: 'd5', brush: 'green' },
        ],
        visualSquares: [
          { square: 'e4', brush: 'green' },
          { square: 'e5', brush: 'blue' },
        ],
        sidelines: [
          {
            id: 're-kia-rival-dxe4',
            kind: 'rival_alt',
            title: 'Desvío típico: 7...dxe4 8.dxe4 despeja la casilla c4 para tu caballo y la diagonal de Ag2',
            deviator: 'b',
            triggerSan: 'dxe4',
            replacesMainPly: false,
            verdict: 'imprecisa',
            whyTempting:
              'Cambiar en e4 busca evitar tu cuña e5, pero deja un centro simétrico donde tu caballo llega a c4 con enorme actividad y tu peón de e4 domina d5.',
            steps: [
              {
                san: 'dxe4',
                explanation:
                  '8.dxe4 abre la columna d, mantiene el control de d5 y prepara Cc4 + e5 o Af4.',
                arrows: [
                  { from: 'd2', to: 'c4', brush: 'blue' },
                  { from: 'e4', to: 'e5', brush: 'blue' },
                ],
                highlightSquares: [
                  { square: 'e4', brush: 'green' },
                  { square: 'c4', brush: 'blue' },
                ],
              },
              {
                san: 'Nc6',
                explanation:
                  'Las Negras desarrollan el caballo, pero ya no tienen la misma velocidad en el flanco de dama.',
                arrows: [{ from: 'c6', to: 'd4', brush: 'yellow' }],
                highlightSquares: [{ square: 'c6', brush: 'yellow' }],
              },
              {
                san: 'c3',
                explanation:
                  '9.c3 quita la casilla d4 al caballo negro y prepara Dc2 + Cc4 + Td1 con ventaja espacial muy cómoda.',
                arrows: [
                  { from: 'c3', to: 'd4', brush: 'green' },
                  { from: 'd1', to: 'c2', brush: 'blue' },
                ],
                highlightSquares: [{ square: 'c3', brush: 'green' }],
              },
            ],
            memoryRule:
              'Si el negro cambia ...dxe4, retoma dxe4, juega c3 para quitarle d4 y activa Cc4 + De2 + Td1.',
          },
        ],
      },
      14: {
        narracion:
          '8.Te1 prepara el empuje e5 y despeja la casilla f1 para la maniobra estrella del Ataque Indio de Rey: Cd2-f1-h2-g4 (o Ce3-g4) apuntando al enroque negro.',
        visualArrows: [
          { from: 'e1', to: 'e4', brush: 'green' },
          { from: 'd2', to: 'f1', brush: 'blue' },
        ],
        visualSquares: [
          { square: 'e1', brush: 'green' },
          { square: 'f1', brush: 'blue' },
        ],
      },
      16: {
        narracion:
          '9.e5! es el pistoletazo de salida del ataque de Fischer: desalojas al caballo de f6 (el mejor guardián de h7), partes el tablero en dos y abres paso a Cf1, h4, Af4 y Cg5/Dh5.',
        realThreat: 'Expulsa al caballo defensor de f6 e inicia la avalancha sobre el enroque negro.',
        visualArrows: [
          { from: 'e5', to: 'f6', brush: 'red' },
          { from: 'd2', to: 'f1', brush: 'blue' },
          { from: 'h2', to: 'h4', brush: 'blue' },
        ],
        visualSquares: [
          { square: 'e5', brush: 'green' },
          { square: 'f6', brush: 'red' },
        ],
        zoneSquares: [
          { square: 'f6', tone: 'red' },
          { square: 'g7', tone: 'red' },
          { square: 'h7', tone: 'red' },
        ],
        sidelines: [
          {
            id: 're-kia-avoid-exd5',
            kind: 'trap_avoid',
            title: 'Error estratégico: 9.exd5?! exd5 regala la iniciativa y libera al alfil de c8',
            deviator: 'w',
            triggerSan: 'exd5',
            replacesMainPly: true,
            verdict: 'imprecisa',
            whyTempting:
              'Cambiar en d5 parece abrir la columna e para tu torre, pero en realidad quita toda la fuerza al ataque al rey y deja que el alfil negro de c8 salga libremente.',
            steps: [
              {
                san: 'exd5',
                explanation:
                  '9...exd5 despeja el camino del alfil de c8 y deja a las Negras con un centro móvil y más espacio.',
                arrows: [{ from: 'c8', to: 'g4', brush: 'yellow' }],
                highlightSquares: [{ square: 'd5', brush: 'yellow' }],
              },
              {
                san: 'Nf1',
                explanation:
                  'Si ahora intentas maniobrar con Cf1, ya no existe la cuña en e5 que impedía al negro llevar defensores.',
                arrows: [{ from: 'f1', to: 'e3', brush: 'blue' }],
                highlightSquares: [{ square: 'f1', brush: 'yellow' }],
              },
              {
                san: 'Re8',
                explanation:
                  'Las Negras disputan la columna e al instante y disfrutan de una posición completamente igualada o superior.',
                arrows: [{ from: 'e8', to: 'e1', brush: 'yellow' }],
                highlightSquares: [{ square: 'e8', brush: 'yellow' }],
              },
            ],
            memoryRule:
              'En el Ataque Indio de Rey nunca cambies exd5 sin motivo táctico: tu ataque vive de cerrar con 9.e5! y echar al caballo de f6.',
          },
        ],
      },
      17: {
        narracion:
          '9...Cd7 retira el caballo dejando sin guardia directa a h7 y g5. Ahora inicia la secuencia de ataque clásica: 10.Cf1, 11.h4, 12.Af4 y 13.C1h2-g4 (mientras vigilas la ruptura negra ...f6 o ...b5).',
        visualArrows: [
          { from: 'd2', to: 'f1', brush: 'green' },
          { from: 'h2', to: 'h4', brush: 'blue' },
        ],
        visualSquares: [
          { square: 'd7', brush: 'yellow' },
          { square: 'h7', brush: 'red' },
        ],
      },
    },
    planVisuals: {
      structureZones: [
        { square: 'e5', tone: 'green' },
        { square: 'd3', tone: 'green' },
        { square: 'h7', tone: 'red' },
        { square: 'c5', tone: 'yellow' },
      ],
      structureHighlights: [
        { square: 'e5', brush: 'green' },
        { square: 'h7', brush: 'red' },
      ],
      structureArrows: [
        { from: 'd2', to: 'f1', brush: 'green' },
        { from: 'h2', to: 'h4', brush: 'blue' },
      ],
      whiteArrows: [
        { from: 'd2', to: 'f1', brush: 'green' },
        { from: 'h2', to: 'h4', brush: 'blue' },
        { from: 'c1', to: 'f4', brush: 'green' },
      ],
      whiteHighlights: [
        { square: 'e5', brush: 'green' },
        { square: 'h7', brush: 'red' },
      ],
      whiteZones: [
        { square: 'f6', tone: 'red' },
        { square: 'g7', tone: 'red' },
        { square: 'h7', tone: 'red' },
      ],
      blackArrows: [
        { from: 'b6', to: 'b5', brush: 'yellow' },
        { from: 'c8', to: 'a6', brush: 'yellow' },
      ],
      blackHighlights: [
        { square: 'd5', brush: 'yellow' },
        { square: 'b5', brush: 'yellow' },
      ],
      blackZones: [
        { square: 'b5', tone: 'yellow' },
        { square: 'c4', tone: 'yellow' },
      ],
      linkedPawnStructureLabel: 'Cuña e5 del Ataque Indio de Rey (ataque al rey vs ala de dama)',
      rememberSummary:
        'Monta g3-Ag2-O-O-d3-Cbd2-e4-Te1 y dispara 9.e5! para echar a Cf6; luego traslada tus fuerzas con Cf1, h4, Af4 y C1h2-g4 contra el enroque negro.',
    },
  },

  // -------------------------------------------------------------------------
  // 5. DOBLE FIANCHETTO
  // 1.Nf3 Nf6 2.g3 g6 3.b3 Bg7 4.Bb2 O-O 5.Bg2 d6 6.d4 Nbd7 7.O-O e5 8.c4 Re8 9.Nc3 c6
  // -------------------------------------------------------------------------
  're-double-fianchetto': {
    plies: {
      4: {
        narracion:
          '3.b3 prepara el doble fianchetto antes de que el negro coloque su alfil en g7: tu alfil de b2 disputará la gran diagonal a1-h8 de inmediato, frenando ...e5 fácil.',
        visualArrows: [{ from: 'c1', to: 'b2', brush: 'blue' }],
        visualSquares: [
          { square: 'b3', brush: 'green' },
          { square: 'b2', brush: 'blue' },
        ],
      },
      6: {
        narracion:
          '4.Ab2 neutraliza al instante al alfil indio de g7. Mientras ambos alfiles se miren, el negro no puede empujar ...e5 sin preparar bien el sostén de su centro.',
        visualArrows: [{ from: 'b2', to: 'g7', brush: 'green' }],
        visualSquares: [
          { square: 'b2', brush: 'green' },
          { square: 'g7', brush: 'yellow' },
        ],
      },
      8: {
        narracion:
          '5.Ag2 completa el doble fianchetto y protege tus casillas claras del enroque antes de reclamar el centro con d4 y c4.',
        visualArrows: [{ from: 'g2', to: 'd5', brush: 'green' }],
        visualSquares: [{ square: 'g2', brush: 'green' }],
        zoneSquares: [
          { square: 'f2', tone: 'green' },
          { square: 'g3', tone: 'green' },
          { square: 'h2', tone: 'green' },
        ],
      },
      10: {
        narracion:
          '6.d4 reclama el centro ahora que tus dos alfiles ya están en sus diagonales. Este orden evita las líneas agudas de la India de Rey con 6...c5 incómodo y te deja elegir c4 con calma.',
        visualArrows: [
          { from: 'd4', to: 'e5', brush: 'green' },
          { from: 'd4', to: 'c5', brush: 'green' },
        ],
        visualSquares: [{ square: 'd4', brush: 'green' }],
        sidelines: [
          {
            id: 're-df-rival-e5-early',
            kind: 'trap_punish',
            title: 'Trampa táctica: 6...e5? sin apoyo pierde un peón en el centro',
            deviator: 'b',
            triggerSan: 'e5',
            replacesMainPly: false,
            verdict: 'mala',
            whyTempting:
              'Las Negras intentan golpear de inmediato con 6...e5 creyendo que tras dxe5 dxe5 el cambio de damas lo iguala todo, pero olvidan que el alfil de b2 también apunta a e5.',
            steps: [
              {
                san: 'dxe5',
                explanation:
                  '7.dxe5! aprovecha que el alfil de b2 y el caballo de f3 dominan e5.',
                arrows: [
                  { from: 'b2', to: 'e5', brush: 'red' },
                  { from: 'f3', to: 'e5', brush: 'red' },
                ],
                highlightSquares: [{ square: 'e5', brush: 'green' }],
              },
              {
                san: 'Ng4',
                explanation:
                  'Si 7...dxe5 8.Dxd8 Txd8 9.Cxe5 gana un peón limpio; con 7...Cg4 intentan recuperarlo pero tu desarrollo ya manda.',
                arrows: [{ from: 'g4', to: 'e5', brush: 'yellow' }],
                highlightSquares: [{ square: 'g4', brush: 'yellow' }],
              },
              {
                san: 'O-O',
                explanation:
                  '8.O-O (o 8.Cc3 Cxe5 9.Cxe5 Axe5 10.O-O) mantiene ventaja espacial y un dominio absoluto de la diagonal a1-h8.',
                arrows: [{ from: 'b2', to: 'g7', brush: 'green' }],
                highlightSquares: [{ square: 'g1', brush: 'green' }],
              },
            ],
            memoryRule:
              'Con tu alfil en b2 y caballo en f3, si el negro juega ...e5 sin ...Cbd7 ni ...Te8 detrás, captura dxe5! ganando material o iniciativa.',
          },
        ],
      },
      12: {
        narracion:
          '7.O-O asegura tu rey detrás del escudo del fianchetto. Ahora sí estás listo para expandirte con c4 y Cc3 sin temor a descubiertos por la columna e.',
        visualArrows: [{ from: 'c2', to: 'c4', brush: 'blue' }],
        visualSquares: [{ square: 'g1', brush: 'green' }],
      },
      14: {
        narracion:
          '8.c4 consolida el centro clásico c4-d4 respaldado por tus dos alfiles fianchetados. La tensión entre d4 y e5 te favorece: puedes mantenerla con Cc3-Dc2-e4 o cerrarla con d5 si el negro se descuida.',
        visualArrows: [
          { from: 'c4', to: 'd5', brush: 'green' },
          { from: 'b1', to: 'c3', brush: 'blue' },
        ],
        visualSquares: [{ square: 'c4', brush: 'green' }],
      },
      16: {
        narracion:
          '9.Cc3 desarrolla con máxima flexibilidad: controlas d5 y e4 y preparas Dc2, Tad1 y e4 (o dxe5) con dos alfiles listos para dominar el medio juego.',
        visualArrows: [
          { from: 'c3', to: 'd5', brush: 'green' },
          { from: 'c3', to: 'e4', brush: 'green' },
        ],
        visualSquares: [{ square: 'c3', brush: 'green' }],
        sidelines: [
          {
            id: 're-df-avoid-d5-early',
            kind: 'trap_avoid',
            title: 'Imprecisión común: 9.d5?! demasiado pronto entierra a tu propio alfil de b2',
            deviator: 'w',
            triggerSan: 'd5',
            replacesMainPly: true,
            verdict: 'imprecisa',
            whyTempting:
              'Empujar d5 parece ganar espacio en el centro, pero cierra la diagonal del alfil de b2 y regala la casilla c5 al caballo negro.',
            steps: [
              {
                san: 'a5',
                explanation:
                  '9...a5 fija el flanco de dama y asegura la casilla c5 para el caballo negro de d7.',
                arrows: [{ from: 'd7', to: 'c5', brush: 'yellow' }],
                highlightSquares: [{ square: 'c5', brush: 'red' }],
              },
              {
                san: 'Nc3',
                explanation:
                  'Ahora tu alfil de b2 choca contra tu propio peón de d5 y le cuesta mucho entrar en juego.',
                arrows: [{ from: 'b2', to: 'd4', brush: 'yellow' }],
                highlightSquares: [{ square: 'b2', brush: 'red' }],
              },
              {
                san: 'Nc5',
                explanation:
                  'El caballo negro ocupa c5 con enorme comodidad mientras presiona e4 y fianchetta el resto de sus piezas.',
                arrows: [{ from: 'c5', to: 'e4', brush: 'yellow' }],
                highlightSquares: [{ square: 'c5', brush: 'yellow' }],
              },
            ],
            memoryRule:
              'En el Doble Fianchetto evita cerrar con d5 salvo que ganes espacio concreto: tu alfil de b2 necesita la diagonal abierta.',
          },
        ],
      },
      17: {
        narracion:
          '9...c6 sostiene d5 y frena tu caballo de c3. Ahora completas con 10.e4 (o 10.Dc2 y Tad1), conservando ventaja espacial, rey blindado y dos alfiles sumamente activos.',
        visualArrows: [
          { from: 'c6', to: 'd5', brush: 'yellow' },
          { from: 'd1', to: 'c2', brush: 'blue' },
        ],
        visualSquares: [{ square: 'c6', brush: 'yellow' }],
      },
    },
    planVisuals: {
      structureZones: [
        { square: 'c4', tone: 'green' },
        { square: 'd4', tone: 'green' },
        { square: 'e5', tone: 'yellow' },
        { square: 'd5', tone: 'blue' },
      ],
      structureHighlights: [
        { square: 'd4', brush: 'green' },
        { square: 'e5', brush: 'yellow' },
      ],
      structureArrows: [
        { from: 'b2', to: 'g7', brush: 'green' },
        { from: 'g2', to: 'd5', brush: 'green' },
      ],
      whiteArrows: [
        { from: 'e2', to: 'e4', brush: 'blue' },
        { from: 'd1', to: 'c2', brush: 'green' },
        { from: 'f1', to: 'd1', brush: 'blue' },
      ],
      whiteHighlights: [
        { square: 'd5', brush: 'blue' },
        { square: 'e4', brush: 'green' },
      ],
      whiteZones: [
        { square: 'c4', tone: 'green' },
        { square: 'd4', tone: 'green' },
        { square: 'e4', tone: 'blue' },
      ],
      blackArrows: [
        { from: 'e5', to: 'd4', brush: 'yellow' },
        { from: 'e5', to: 'e4', brush: 'red' },
      ],
      blackHighlights: [
        { square: 'e5', brush: 'yellow' },
        { square: 'd6', brush: 'yellow' },
      ],
      blackZones: [
        { square: 'e5', tone: 'yellow' },
        { square: 'e4', tone: 'red' },
      ],
      linkedPawnStructureLabel: 'Doble Fianchetto + centro c4-d4 contra esquema Indio',
      rememberSummary:
        'Fianchetta b3-Ab2 y g3-Ag2 antes de ocupar con d4 y c4; mantén la tensión central con Cc3, Dc2 y e4 en vez de encerrar tu propio alfil con d5.',
    },
  },

  // -------------------------------------------------------------------------
  // 6. CONTRA SISTEMA ESLAVO
  // 1.Nf3 d5 2.c4 c6 3.b3 Nf6 4.Bb2 Bf5 5.g3 e6 6.Bg2 h6 7.O-O Nbd7 8.d3 Be7 9.Nbd2 O-O
  // -------------------------------------------------------------------------
  're-vs-slav': {
    plies: {
      3: {
        narracion:
          '2...c6 sostiene d5 sin encerrar al alfil de c8, preparando una pirámide tipo Eslava/Londres invertido. En lugar de entrar en la Eslava con 3.d4, la Réti responde con el histórico doble fianchetto de Nueva York 1924.',
        visualArrows: [
          { from: 'c6', to: 'd5', brush: 'yellow' },
          { from: 'c8', to: 'f5', brush: 'yellow' },
        ],
        visualSquares: [{ square: 'c6', brush: 'yellow' }],
      },
      4: {
        narracion:
          '3.b3 inaugura el Sistema Nueva York de Richard Réti: defiendes c4 indirectamente y abres la gran diagonal a1-h8 para que tu alfil de b2 presione e5 y el futuro enroque negro.',
        visualArrows: [
          { from: 'c1', to: 'b2', brush: 'blue' },
          { from: 'b3', to: 'c4', brush: 'green' },
        ],
        visualSquares: [{ square: 'b3', brush: 'green' }],
        sidelines: [
          {
            id: 're-slav-avoid-early-e4',
            kind: 'trap_avoid',
            title: 'Trampa clásica: 3.e4? prematuro contra ...c6 regala el centro y el desarrollo',
            deviator: 'w',
            triggerSan: 'e4',
            replacesMainPly: true,
            verdict: 'mala',
            whyTempting:
              'La ruptura e4 es el objetivo estratégico contra la pirámide negra, pero jugarla en la jugada 3 sin fianchetto ni enroque regala un peón central limpio.',
            steps: [
              {
                san: 'dxe4',
                explanation:
                  '3...dxe4 captura el peón atacando tu caballo de f3 y abriendo la columna d mientras tu rey sigue en e1.',
                arrows: [{ from: 'e4', to: 'f3', brush: 'red' }],
                highlightSquares: [
                  { square: 'e4', brush: 'red' },
                  { square: 'f3', brush: 'red' },
                ],
              },
              {
                san: 'Ng5',
                explanation:
                  'El salto 4.Cg5 intenta recuperar e4 tocando f7, pero el negro simplemente desarrolla defendiendo todo.',
                arrows: [
                  { from: 'g5', to: 'e4', brush: 'blue' },
                  { from: 'g5', to: 'f7', brush: 'blue' },
                ],
                highlightSquares: [{ square: 'g5', brush: 'yellow' }],
              },
              {
                san: 'Nf6',
                explanation:
                  '4...Cf6 defiende e4, prepara ...Af5 y deja a las Negras con un peón extra sano y ventaja de desarrollo.',
                arrows: [
                  { from: 'f6', to: 'e4', brush: 'yellow' },
                  { from: 'c8', to: 'f5', brush: 'yellow' },
                ],
                highlightSquares: [{ square: 'f6', brush: 'yellow' }],
              },
            ],
            memoryRule:
              'Contra 2...c6, NUNCA rompas con 3.e4 sin piezas detrás: completa primero b3-Ab2, g3-Ag2, O-O, d3 y Cbd2, y solo entonces prepara e4.',
          },
        ],
      },
      6: {
        narracion:
          '4.Ab2 controla la gran diagonal hacia e5 y g7. Aunque la pirámide negra parece rocosa, cada vez que se abra el centro este alfil será la pieza más peligrosa del tablero.',
        visualArrows: [{ from: 'b2', to: 'f6', brush: 'green' }],
        visualSquares: [{ square: 'b2', brush: 'green' }],
      },
      7: {
        narracion:
          '4...Af5 saca el alfil fuera de la cadena antes de cerrar con ...e6. Este alfil controla e4 y d3: por eso tus rupturas futuras (e4 o Ch4) buscarán cuestionarlo o desplazarlo.',
        visualArrows: [
          { from: 'f5', to: 'e4', brush: 'yellow' },
          { from: 'f5', to: 'd3', brush: 'yellow' },
        ],
        visualSquares: [{ square: 'f5', brush: 'yellow' }],
      },
      10: {
        narracion:
          '6.Ag2 completa el doble fianchetto y prepara tu fortaleza de enroque. Observa cómo ambos alfiles apuntan ya al centro y al enroque que las Negras todavía no han completado.',
        visualArrows: [
          { from: 'g2', to: 'd5', brush: 'green' },
          { from: 'b2', to: 'f6', brush: 'green' },
        ],
        visualSquares: [{ square: 'g2', brush: 'green' }],
        zoneSquares: [
          { square: 'f2', tone: 'green' },
          { square: 'g3', tone: 'green' },
          { square: 'h2', tone: 'green' },
        ],
      },
      12: {
        narracion:
          '7.O-O pone el rey a salvo detrás del fianchetto antes de iniciar el reagrupamiento central d3, Cbd2, Tc1/Dc2 y la ruptura temática e4.',
        visualArrows: [{ from: 'd2', to: 'd3', brush: 'blue' }],
        visualSquares: [{ square: 'g1', brush: 'green' }],
      },
      14: {
        narracion:
          '8.d3 abre paso a Cbd2 y sostiene c4 mientras preparas e4. Al jugar d3 en vez de d4, dejas completamente libre la gran diagonal del alfil de g2 si el centro se liquida.',
        visualArrows: [
          { from: 'd3', to: 'e4', brush: 'green' },
          { from: 'd3', to: 'c4', brush: 'green' },
        ],
        visualSquares: [{ square: 'd3', brush: 'green' }],
      },
      16: {
        narracion:
          '9.Cbd2 completa la arquitectura del Sistema Nueva York: apoya e4 y c4 sin tapar la diagonal de Ab2. Ahora con Dc2, Tc1 o Te1 la ruptura e4 será imparable.',
        visualArrows: [
          { from: 'd2', to: 'e4', brush: 'green' },
          { from: 'e2', to: 'e4', brush: 'blue' },
        ],
        visualSquares: [
          { square: 'd2', brush: 'green' },
          { square: 'e4', brush: 'blue' },
        ],
        sidelines: [
          {
            id: 're-slav-rival-dxc4',
            kind: 'rival_alt',
            title: 'Desvío de club: 9...dxc4?! 10.Cxc4 te regala un caballo ideal y la gran diagonal',
            deviator: 'b',
            triggerSan: 'dxc4',
            replacesMainPly: false,
            verdict: 'imprecisa',
            whyTempting:
              'Cambiar en c4 parece ganar flexibilidad central, pero entrega el puesto avanzado de c4 a tu caballo y despeja la diagonal h1-a8 para tu alfil de g2.',
            steps: [
              {
                san: 'Nxc4',
                explanation:
                  '10.Cxc4! instala el caballo en una casilla espléndida mirando e5 y d6, y despierta por completo a tu alfil de g2.',
                arrows: [
                  { from: 'c4', to: 'e5', brush: 'green' },
                  { from: 'g2', to: 'b7', brush: 'green' },
                ],
                highlightSquares: [{ square: 'c4', brush: 'green' }],
              },
              {
                san: 'O-O',
                explanation:
                  'Las Negras enrocan, pero su estructura sin peón en d5 sufre la presión de tus dos alfiles.',
                arrows: [{ from: 'f8', to: 'e8', brush: 'yellow' }],
                highlightSquares: [{ square: 'g8', brush: 'yellow' }],
              },
              {
                san: 'e4',
                explanation:
                  '11.e4! gana tiempo sobre el alfil de f5 y toma espacio en el centro con clara ventaja blanca.',
                arrows: [{ from: 'e4', to: 'f5', brush: 'red' }],
                highlightSquares: [
                  { square: 'e4', brush: 'green' },
                  { square: 'f5', brush: 'red' },
                ],
              },
            ],
            memoryRule:
              'Si el negro cede la tensión con ...dxc4, retoma 10.Cxc4!: el caballo brilla en c4 y el alfil de g2 cobra vida.',
          },
        ],
      },
      17: {
        narracion:
          '9...O-O completa el dispositivo negro. Desde aquí el plan maestro de Réti es cristalino: Te1 (o Dc2 + Tac1) seguido de e4 para abrir el juego a tus dos alfiles fianchetados.',
        visualArrows: [
          { from: 'f1', to: 'e1', brush: 'blue' },
          { from: 'e2', to: 'e4', brush: 'green' },
        ],
        visualSquares: [
          { square: 'g8', brush: 'yellow' },
          { square: 'e4', brush: 'blue' },
        ],
      },
    },
    planVisuals: {
      structureZones: [
        { square: 'c6', tone: 'yellow' },
        { square: 'd5', tone: 'yellow' },
        { square: 'e6', tone: 'yellow' },
        { square: 'e4', tone: 'green' },
      ],
      structureHighlights: [
        { square: 'd5', brush: 'yellow' },
        { square: 'e4', brush: 'green' },
      ],
      structureArrows: [
        { from: 'b2', to: 'f6', brush: 'green' },
        { from: 'g2', to: 'd5', brush: 'green' },
      ],
      whiteArrows: [
        { from: 'f1', to: 'e1', brush: 'blue' },
        { from: 'e2', to: 'e4', brush: 'green' },
        { from: 'd1', to: 'c2', brush: 'blue' },
      ],
      whiteHighlights: [
        { square: 'e4', brush: 'green' },
        { square: 'f5', brush: 'red' },
      ],
      whiteZones: [
        { square: 'e4', tone: 'green' },
        { square: 'c4', tone: 'green' },
        { square: 'd5', tone: 'red' },
      ],
      blackArrows: [
        { from: 'f5', to: 'h7', brush: 'yellow' },
        { from: 'a7', to: 'a5', brush: 'yellow' },
      ],
      blackHighlights: [
        { square: 'f5', brush: 'yellow' },
        { square: 'd5', brush: 'yellow' },
      ],
      blackZones: [
        { square: 'd5', tone: 'yellow' },
        { square: 'e4', tone: 'yellow' },
      ],
      linkedPawnStructureLabel: 'Sistema Nueva York (doble fianchetto vs pirámide eslava)',
      rememberSummary:
        'Contra la pirámide ...c6-...d5-...Af5 nunca rompas con e4 en la jugada 3; completa b3-Ab2, g3-Ag2, O-O, d3 y Cbd2, y entonces lanza Te1 + e4 con todo detrás.',
    },
  },
};

// ============================================================================
// 3. APERTURA DE LOS CUATRO CABALLOS (four-knights) — 6 LÍNEAS
// ============================================================================

export const FOUR_KNIGHTS_ENRICHMENT: RepertoireEnrichmentMap = {
  // -------------------------------------------------------------------------
  // 1. ESCOCESA DE CUATRO CABALLOS
  // 1.e4 e5 2.Nf3 Nc6 3.Nc3 Nf6 4.d4 exd4 5.Nxd4 Bb4 6.Nxc6 bxc6 7.Bd3 d5 8.exd5 cxd5 9.O-O O-O
  // -------------------------------------------------------------------------
  'fk-scotch': {
    plies: {
      4: {
        narracion:
          '3.Cc3 entra en los Cuatro Caballos: defiendes e4 sólidamente, controlas d5 y preparas abrir el centro con 4.d4 o presionar con 4.Ab5 sin entrar en las largas líneas cerradas de la Española.',
        visualArrows: [
          { from: 'c3', to: 'e4', brush: 'green' },
          { from: 'c3', to: 'd5', brush: 'green' },
        ],
        visualSquares: [{ square: 'c3', brush: 'green' }],
      },
      6: {
        narracion:
          '4.d4! rompe la simetría al instante y abre las columnas centrales d y e. Cuando el centro se abre así, la velocidad de enroque y el control de la columna e pasan a primer plano.',
        realThreat: 'Ataca e5 y amenaza ganar espacio central tras 4...exd4 5.Cxd4.',
        visualArrows: [
          { from: 'd4', to: 'e5', brush: 'red' },
          { from: 'f3', to: 'd4', brush: 'green' },
        ],
        visualSquares: [
          { square: 'd4', brush: 'green' },
          { square: 'e5', brush: 'red' },
        ],
      },
      8: {
        narracion:
          '5.Cxd4 centraliza tu caballo atacando c6. El centro queda completamente despejado: el rey negro en e8 tendrá que vigilar la columna e abierta en cuanto enroques.',
        visualArrows: [
          { from: 'd4', to: 'c6', brush: 'red' },
          { from: 'd4', to: 'f5', brush: 'blue' },
        ],
        visualSquares: [{ square: 'd4', brush: 'green' }],
        sidelines: [
          {
            id: 'fk-sc-trap-nxd4',
            kind: 'trap_punish',
            title: 'Desvío de club: 5...Cxd4?! 6.Dxd4 deja tu dama intocable en el centro',
            deviator: 'b',
            triggerSan: 'Nxd4',
            replacesMainPly: false,
            verdict: 'imprecisa',
            whyTempting:
              'Cambiar caballos en d4 parece simplificar hacia una posición tranquila, pero al no haber caballo negro en c6 tu dama queda impune en d4 ganando espacio.',
            steps: [
              {
                san: 'Qxd4',
                explanation:
                  '6.Dxd4 centraliza la dama con amenazas inmediatas de e5 y Ag5; ninguna pieza menor negra puede echarla.',
                arrows: [
                  { from: 'd4', to: 'g7', brush: 'green' },
                  { from: 'e4', to: 'e5', brush: 'blue' },
                ],
                highlightSquares: [{ square: 'd4', brush: 'green' }],
              },
              {
                san: 'd6',
                explanation:
                  'Las Negras frenan e5 con 6...d6, pero su desarrollo queda pasivo.',
                arrows: [{ from: 'd6', to: 'e5', brush: 'yellow' }],
                highlightSquares: [{ square: 'd6', brush: 'yellow' }],
              },
              {
                san: 'Bf4',
                explanation:
                  '7.Af4 (o 7.Ac4) prepara O-O-O o O-O con gran ventaja de espacio y desarrollo.',
                arrows: [{ from: 'f4', to: 'd6', brush: 'green' }],
                highlightSquares: [{ square: 'f4', brush: 'green' }],
              },
            ],
            memoryRule:
              'Si el negro cambia 5...Cxd4?!, retoma 6.Dxd4 sin miedo: sin caballo en c6, tu dama manda en todo el tablero.',
          },
        ],
      },
      9: {
        narracion:
          '5...Ab4 clava tu caballo de c3 y amenaza 6...Cxe4 ganando el peón central. Por eso cambiar en c6 ahora es la jugada precisa que desactiva la presión sobre e4.',
        realThreat: 'Clava c3 y amenaza 6...Cxe4.',
        visualArrows: [
          { from: 'b4', to: 'c3', brush: 'red' },
          { from: 'f6', to: 'e4', brush: 'red' },
        ],
        visualSquares: [
          { square: 'b4', brush: 'yellow' },
          { square: 'e4', brush: 'red' },
        ],
      },
      10: {
        narracion:
          '6.Cxc6 dobla los peones negros en la columna c y elimina el caballo que presionaba d4. Tras 6...bxc6 tendrás una estructura sana para el final y podrás defender e4 con Ad3.',
        visualArrows: [{ from: 'c6', to: 'd8', brush: 'red' }],
        visualSquares: [{ square: 'c6', brush: 'green' }],
      },
      12: {
        narracion:
          '7.Ad3 defiende e4, apunta al futuro enroque negro en h7 y te prepara para enrocar de inmediato. El alfil en d3 es mucho más activo que defender pasivamente con f3.',
        visualArrows: [
          { from: 'd3', to: 'e4', brush: 'green' },
          { from: 'd3', to: 'h7', brush: 'blue' },
        ],
        visualSquares: [{ square: 'd3', brush: 'green' }],
        sidelines: [
          {
            id: 'fk-sc-trap-oo-e5',
            kind: 'trap_punish',
            title: 'Trampa táctica: 7...O-O? sin ...d5 deja al negro sin centro tras 8.e5!',
            deviator: 'b',
            triggerSan: 'O-O',
            replacesMainPly: false,
            verdict: 'imprecisa',
            whyTempting:
              'Enrocar antes de disputar el centro con ...d5 parece prudente, pero regala la iniciativa al avance 8.e5! y el ataque directo sobre h7.',
            steps: [
              {
                san: 'e5',
                explanation:
                  '8.e5! expulsa al caballo defensor de f6 con ganancia de tiempo y despeja la diagonal d3-h7 contra el enroque negro.',
                arrows: [
                  { from: 'e5', to: 'f6', brush: 'red' },
                  { from: 'd3', to: 'h7', brush: 'red' },
                ],
                highlightSquares: [
                  { square: 'e5', brush: 'green' },
                  { square: 'h7', brush: 'red' },
                ],
              },
              {
                san: 'Re8',
                explanation:
                  'Las Negras intentan clavar e5 por la columna e, pero ahora enrocas protegiendo todo y el caballo de f6 sigue atacado.',
                arrows: [{ from: 'e8', to: 'e5', brush: 'yellow' }],
                highlightSquares: [{ square: 'e8', brush: 'yellow' }],
              },
              {
                san: 'O-O',
                explanation:
                  '9.O-O! desclava el peón de e5 y deja el flanco de rey negro expuesto tras ...Txe5 10.Af4.',
                arrows: [
                  { from: 'c1', to: 'f4', brush: 'blue' },
                  { from: 'e5', to: 'f6', brush: 'red' },
                ],
                highlightSquares: [{ square: 'g1', brush: 'green' }],
              },
            ],
            memoryRule:
              'Si tras 7.Ad3 el negro enroca sin jugar ...d5, empuja 8.e5! de inmediato para abrir la diagonal de Ad3 hacia h7.',
          },
        ],
      },
      14: {
        narracion:
          '8.exd5 abre por completo la columna e antes de que el rey negro haya enrocado. Ahora tu prioridad es O-O para traer la torre a e1 con iniciativa.',
        visualArrows: [
          { from: 'e1', to: 'g1', brush: 'blue' },
          { from: 'c1', to: 'g5', brush: 'blue' },
        ],
        visualSquares: [{ square: 'd5', brush: 'green' }],
        zoneSquares: [
          { square: 'e1', tone: 'blue' },
          { square: 'e5', tone: 'blue' },
          { square: 'e8', tone: 'red' },
        ],
      },
      16: {
        narracion:
          '9.O-O asegura a tu rey y coloca tu torre lista para disparar por la columna e abierta. Con Ag5, Te1 y Df3 presionarás el flanco de rey y el vulnerable peón de d5.',
        visualArrows: [
          { from: 'f1', to: 'e1', brush: 'blue' },
          { from: 'c1', to: 'g5', brush: 'blue' },
        ],
        visualSquares: [{ square: 'g1', brush: 'green' }],
      },
      17: {
        narracion:
          '9...O-O saca al rey negro de la columna e abierta. Ahora puedes activar Ag5 clavando a f6, doblar presión con Te1 y golpear la base d5 con c4 en el momento exacto.',
        visualArrows: [
          { from: 'c1', to: 'g5', brush: 'green' },
          { from: 'f1', to: 'e1', brush: 'blue' },
        ],
        visualSquares: [
          { square: 'g8', brush: 'yellow' },
          { square: 'd5', brush: 'red' },
        ],
      },
    },
    planVisuals: {
      structureZones: [
        { square: 'e1', tone: 'green' },
        { square: 'e5', tone: 'green' },
        { square: 'd5', tone: 'yellow' },
        { square: 'c7', tone: 'yellow' },
      ],
      structureHighlights: [
        { square: 'd5', brush: 'red' },
        { square: 'f6', brush: 'red' },
      ],
      structureArrows: [
        { from: 'c1', to: 'g5', brush: 'green' },
        { from: 'f1', to: 'e1', brush: 'blue' },
      ],
      whiteArrows: [
        { from: 'c1', to: 'g5', brush: 'green' },
        { from: 'f1', to: 'e1', brush: 'blue' },
        { from: 'd1', to: 'f3', brush: 'blue' },
      ],
      whiteHighlights: [
        { square: 'f6', brush: 'red' },
        { square: 'd5', brush: 'red' },
      ],
      whiteZones: [
        { square: 'e1', tone: 'green' },
        { square: 'e4', tone: 'green' },
        { square: 'd5', tone: 'red' },
      ],
      blackArrows: [
        { from: 'c7', to: 'c6', brush: 'yellow' },
        { from: 'f8', to: 'e8', brush: 'yellow' },
      ],
      blackHighlights: [
        { square: 'd5', brush: 'yellow' },
        { square: 'c3', brush: 'red' },
      ],
      blackZones: [
        { square: 'd5', tone: 'yellow' },
        { square: 'b2', tone: 'yellow' },
      ],
      linkedPawnStructureLabel: 'Columna e abierta y mayoría sana blanca vs centro d5-c7',
      rememberSummary:
        'Tras 4.d4 exd4 5.Cxd4 Ab4, cambia 6.Cxc6 bxc6 y juega 7.Ad3 + O-O; luego domina la columna e con Te1, clava con Ag5 y mina d5.',
    },
  },

  // -------------------------------------------------------------------------
  // 2. ESPAÑOLA DE CUATRO CABALLOS
  // 1.e4 e5 2.Nf3 Nc6 3.Nc3 Nf6 4.Bb5 Bd6 5.O-O O-O 6.d3 Re8 7.Bg5 h6 8.Bh4 a6 9.Ba4 Be7
  // -------------------------------------------------------------------------
  'fk-spanish': {
    plies: {
      6: {
        narracion:
          '4.Ab5 une la solidez de los Cuatro Caballos con la presión de la Ruy López: atacas al defensor de e5 (Cc6) y despejas el enroque corto desde la cuarta jugada.',
        visualArrows: [
          { from: 'b5', to: 'c6', brush: 'red' },
          { from: 'e1', to: 'g1', brush: 'blue' },
        ],
        visualSquares: [
          { square: 'b5', brush: 'green' },
          { square: 'c6', brush: 'red' },
        ],
      },
      7: {
        narracion:
          '4...Ad6 es una defensa moderna y rocosa: sobreprotege e5 para quitar fuerza a Axc6, pero bloquea su propio peón de d7 y encierra temporalmente al alfil de c8.',
        visualArrows: [{ from: 'd6', to: 'e5', brush: 'yellow' }],
        visualSquares: [
          { square: 'd6', brush: 'yellow' },
          { square: 'd7', brush: 'red' },
        ],
      },
      8: {
        narracion:
          '5.O-O resguarda tu rey y prepara d3 + Ag5 (o Te1) aprovechando que el alfil negro de d6 obstruye el desarrollo natural del flanco de dama enemigo.',
        visualArrows: [{ from: 'd2', to: 'd3', brush: 'blue' }],
        visualSquares: [{ square: 'g1', brush: 'green' }],
      },
      10: {
        narracion:
          '6.d3 consolida e4 para liberar al caballo de c3 (que ya podrá saltar a d5) y abre la diagonal para la incómoda clavada 7.Ag5.',
        visualArrows: [
          { from: 'd3', to: 'e4', brush: 'green' },
          { from: 'c1', to: 'g5', brush: 'blue' },
        ],
        visualSquares: [{ square: 'd3', brush: 'green' }],
        sidelines: [
          {
            id: 'fk-sp-rival-nd4',
            kind: 'rival_alt',
            title: 'Desvío de club: 6...Cd4?! permite 7.Cxd4 exd4 8.Ce2 ganando iniciativa en el centro',
            deviator: 'b',
            triggerSan: 'Nd4',
            replacesMainPly: false,
            verdict: 'imprecisa',
            whyTempting:
              'Saltar a d4 parece molestar al alfil de b5 y aliviar la estrechez negra, pero deja un peón aislado en d4 tras el cambio de caballos.',
            steps: [
              {
                san: 'Nxd4',
                explanation:
                  '7.Cxd4 elimina el caballo activo y obliga a recapturar con peón.',
                arrows: [{ from: 'd4', to: 'f5', brush: 'green' }],
                highlightSquares: [{ square: 'd4', brush: 'green' }],
              },
              {
                san: 'exd4',
                explanation:
                  'El peón negro en d4 ataca c3, pero corta la defensa de sus propias piezas y se convierte en objetivo.',
                arrows: [{ from: 'd4', to: 'c3', brush: 'yellow' }],
                highlightSquares: [{ square: 'd4', brush: 'red' }],
              },
              {
                san: 'Ne2',
                explanation:
                  '8.Ce2! ataca d4 de inmediato y prepara f4 o Cxd4 con clara ventaja espacial y de desarrollo.',
                arrows: [
                  { from: 'e2', to: 'd4', brush: 'red' },
                  { from: 'f2', to: 'f4', brush: 'blue' },
                ],
                highlightSquares: [
                  { square: 'e2', brush: 'green' },
                  { square: 'd4', brush: 'red' },
                ],
              },
            ],
            memoryRule:
              'Ante un salto prematuro ...Cd4 en la Española de Cuatro Caballos, cambia Cxd4 y retira Ce2 atacando el peón de d4.',
          },
        ],
      },
      12: {
        narracion:
          '7.Ag5 clava al caballo de f6 (el defensor de d5) y prepara la invasión 8.Cd5. Como el rey negro ya está en g8, desclavarse empujando ...g5 debilitaría peligrosamente su enroque.',
        realThreat: 'Clava f6 y amenaza 8.Cd5 doblando presión sobre el caballo clavado.',
        visualArrows: [
          { from: 'g5', to: 'f6', brush: 'red' },
          { from: 'c3', to: 'd5', brush: 'blue' },
        ],
        visualSquares: [
          { square: 'g5', brush: 'green' },
          { square: 'f6', brush: 'red' },
        ],
      },
      14: {
        narracion:
          '8.Ah4 mantiene la clavada viva. Ahora si las Negras cometen el error típico de club 8...g5?, el sacrificio 9.Cxg5! hxg5 10.Axg5 destroza la cobertura de su rey.',
        visualArrows: [{ from: 'h4', to: 'f6', brush: 'red' }],
        visualSquares: [{ square: 'h4', brush: 'green' }],
        sidelines: [
          {
            id: 'fk-sp-trap-g5',
            kind: 'trap_punish',
            title: 'Trampa clásica: 8...g5?! rompe el enroque negro y cae ante 9.Cxg5!',
            deviator: 'b',
            triggerSan: 'g5',
            replacesMainPly: false,
            verdict: 'mala',
            whyTempting:
              'Romper la clavada a toda costa con ...g5 parece liberar al caballo de f6, pero desnuda por completo al rey enrocado en g8.',
            steps: [
              {
                san: 'Nxg5',
                explanation:
                  '9.Cxg5! sacrifica el caballo por dos peones y un ataque arrollador: la clavada sobre f6 sigue intacta y el rey negro queda sin escudo.',
                arrows: [
                  { from: 'g5', to: 'f7', brush: 'red' },
                  { from: 'h4', to: 'f6', brush: 'red' },
                ],
                highlightSquares: [
                  { square: 'g5', brush: 'green' },
                  { square: 'g8', brush: 'red' },
                ],
              },
              {
                san: 'hxg5',
                explanation:
                  'Si aceptan el caballo, el alfil retoma manteniendo la clavada letal y abriendo paso a Df3 y Cd5.',
                arrows: [{ from: 'g5', to: 'f4', brush: 'yellow' }],
                highlightSquares: [{ square: 'g5', brush: 'red' }],
              },
              {
                san: 'Bxg5',
                explanation:
                  '10.Axg5! ahora amenaza 11.Cd5 y 12.Df3 ganando el caballo clavado o dando mate al rey negro sin defensa.',
                arrows: [
                  { from: 'g5', to: 'f6', brush: 'red' },
                  { from: 'c3', to: 'd5', brush: 'blue' },
                ],
                highlightSquares: [{ square: 'f6', brush: 'red' }],
              },
            ],
            memoryRule:
              'Si el rival rompe tu clavada Ah4 empujando ...g5? con el rey ya en g8, sacrifica 9.Cxg5! hxg5 10.Axg5 seguido de Cd5 y Df3.',
          },
        ],
      },
      16: {
        narracion:
          '9.Aa4 conserva el alfil español vivo en la diagonal a4-e8 y obliga al negro a replegar su alfil a e7 para desclavar f6.',
        visualArrows: [{ from: 'a4', to: 'c6', brush: 'green' }],
        visualSquares: [{ square: 'a4', brush: 'green' }],
      },
      17: {
        narracion:
          '9...Ae7 rompe la clavada de forma segura (reconociendo que Ad6 bloqueaba su desarrollo). Ahora tus piezas dominan el centro: prepara Ab3, Te1 y Cd5 o d4 con clara ventaja de espacio.',
        visualArrows: [
          { from: 'e7', to: 'f6', brush: 'yellow' },
          { from: 'a4', to: 'b3', brush: 'blue' },
        ],
        visualSquares: [{ square: 'e7', brush: 'yellow' }],
      },
    },
    planVisuals: {
      structureZones: [
        { square: 'd5', tone: 'green' },
        { square: 'e4', tone: 'green' },
        { square: 'f6', tone: 'red' },
        { square: 'e5', tone: 'yellow' },
      ],
      structureHighlights: [
        { square: 'd5', brush: 'green' },
        { square: 'f6', brush: 'red' },
      ],
      structureArrows: [
        { from: 'h4', to: 'f6', brush: 'red' },
        { from: 'a4', to: 'b3', brush: 'blue' },
      ],
      whiteArrows: [
        { from: 'a4', to: 'b3', brush: 'blue' },
        { from: 'f1', to: 'e1', brush: 'blue' },
        { from: 'c3', to: 'd5', brush: 'green' },
      ],
      whiteHighlights: [
        { square: 'd5', brush: 'green' },
        { square: 'f7', brush: 'red' },
      ],
      whiteZones: [
        { square: 'd5', tone: 'green' },
        { square: 'b3', tone: 'blue' },
        { square: 'f7', tone: 'red' },
      ],
      blackArrows: [
        { from: 'b7', to: 'b5', brush: 'yellow' },
        { from: 'd7', to: 'd6', brush: 'yellow' },
      ],
      blackHighlights: [
        { square: 'e5', brush: 'yellow' },
        { square: 'b5', brush: 'yellow' },
      ],
      blackZones: [
        { square: 'e5', tone: 'yellow' },
        { square: 'd6', tone: 'yellow' },
      ],
      linkedPawnStructureLabel: 'Centro español cerrado (e4-d3 vs e5) con clavada Ah4',
      rememberSummary:
        'Contra 4...Ad6 enroca, consolida con d3 y clava con Ag5-Ah4; si rompen con ...g5? sacrifica Cxg5!, y si retroceden ...Ae7 activa Ab3, Te1 y Cd5.',
    },
  },

  // -------------------------------------------------------------------------
  // 3. CONTRAGAMBITO RUBINSTEIN
  // 1.e4 e5 2.Nf3 Nc6 3.Nc3 Nf6 4.Bb5 Nd4 5.Ba4 Bc5 6.Nxe5 O-O 7.Nd3 Bb6 8.e5 Ne8 9.O-O d6
  // -------------------------------------------------------------------------
  'fk-rubinstein': {
    plies: {
      7: {
        narracion:
          '4...Cd4 (Contragambito Rubinstein) contraataca el alfil de b5 y ofrece el peón de e5 buscando complicar el juego. Cuidado: capturar en e5 al instante (5.Cxe5?) cae en un truco clásico de dama.',
        realThreat: 'Ataca el alfil de b5 y tiende una celada si las Blancas comen en e5 sin retirar el alfil.',
        visualArrows: [
          { from: 'd4', to: 'b5', brush: 'red' },
          { from: 'd4', to: 'f3', brush: 'yellow' },
        ],
        visualSquares: [
          { square: 'd4', brush: 'yellow' },
          { square: 'b5', brush: 'red' },
        ],
      },
      8: {
        narracion:
          '5.Aa4! es la respuesta exacta: salvas el alfil español de casillas claras (que seguirá apuntando a d7/e8) y ahora SÍ amenazas de verdad 6.Cxe5 porque ya no existe la clavada ...De7 sobre el alfil.',
        realThreat: 'Amenaza 6.Cxe5 ganando un peón central limpio.',
        visualArrows: [
          { from: 'a4', to: 'd7', brush: 'green' },
          { from: 'f3', to: 'e5', brush: 'red' },
        ],
        visualSquares: [
          { square: 'a4', brush: 'green' },
          { square: 'e5', brush: 'red' },
        ],
        sidelines: [
          {
            id: 'fk-rub-avoid-nxe5-early',
            kind: 'trap_avoid',
            title: 'Trampa clásica: 5.Cxe5? antes de retirar el alfil permite 5...De7!',
            deviator: 'w',
            triggerSan: 'Nxe5',
            replacesMainPly: true,
            verdict: 'imprecisa',
            whyTempting:
              'Comer el peón de e5 parece ganar material gratis mientras tu alfil de b5 está defendido, pero 5...De7 ataca el caballo y amenaza comerse el alfil y el peón de e4.',
            steps: [
              {
                san: 'Qe7',
                explanation:
                  '5...De7! ataca el caballo de e5 y mira hacia e4 por la columna e abierta.',
                arrows: [
                  { from: 'e7', to: 'e5', brush: 'red' },
                  { from: 'e7', to: 'e4', brush: 'red' },
                ],
                highlightSquares: [
                  { square: 'e7', brush: 'red' },
                  { square: 'e5', brush: 'red' },
                ],
              },
              {
                san: 'Nf3',
                explanation:
                  'Si retiras el caballo, el negro captura en b5 y luego cobra e4 con jaque.',
                arrows: [{ from: 'f3', to: 'd4', brush: 'blue' }],
                highlightSquares: [{ square: 'f3', brush: 'yellow' }],
              },
              {
                san: 'Nxb5',
                explanation:
                  '6...Cxb5 7.Cxb5 Dxe4+! recupera el peón con jaque, pareja de alfiles y ventaja negra.',
                arrows: [{ from: 'b5', to: 'c3', brush: 'yellow' }],
                highlightSquares: [{ square: 'b5', brush: 'red' }],
              },
            ],
            memoryRule:
              'Contra 4...Cd4 retira SIEMPRE 5.Aa4! primero (o cambia 5.Cxd4); comer 5.Cxe5? de golpe cae en 5...De7!.',
          },
        ],
      },
      10: {
        narracion:
          '6.Cxe5! ahora sí cobra el peón ofrecido. Como el alfil está seguro en a4 y f7 queda vigilado, tu siguiente tarea es apartar el caballo de la columna e y enrocar antes de que el negro abra líneas contra e1.',
        visualArrows: [
          { from: 'e5', to: 'f7', brush: 'red' },
          { from: 'e5', to: 'd3', brush: 'blue' },
        ],
        visualSquares: [{ square: 'e5', brush: 'green' }],
        sidelines: [
          {
            id: 'fk-rub-trap-qe7',
            kind: 'trap_punish',
            title: 'Desvío de club: 6...De7?! pierde otro tiempo ante 7.Cd3 y consolidación',
            deviator: 'b',
            triggerSan: 'Qe7',
            replacesMainPly: false,
            verdict: 'imprecisa',
            whyTempting:
              'Las Negras intentan el mismo truco ...De7 esperando recuperar e4, pero como tu alfil ya está a salvo en a4 el caballo se retira a d3 atacando c5 y defendiendo todo.',
            steps: [
              {
                san: 'Nd3',
                explanation:
                  '7.Cd3! ataca el alfil negro de c5, bloquea la columna d y defiende el peón de e4 indirectamente.',
                arrows: [{ from: 'd3', to: 'c5', brush: 'red' }],
                highlightSquares: [
                  { square: 'd3', brush: 'green' },
                  { square: 'c5', brush: 'red' },
                ],
              },
              {
                san: 'Bb6',
                explanation:
                  'El alfil tiene que retirarse para no perderse, dejando a las Blancas tiempo de sobra para enrocar.',
                arrows: [{ from: 'b6', to: 'f2', brush: 'yellow' }],
                highlightSquares: [{ square: 'b6', brush: 'yellow' }],
              },
              {
                san: 'O-O',
                explanation:
                  '8.O-O pone al rey fuera de la columna e con un peón limpio de más y la jugada e5 lista.',
                arrows: [{ from: 'e4', to: 'e5', brush: 'blue' }],
                highlightSquares: [{ square: 'g1', brush: 'green' }],
              },
            ],
            memoryRule:
              'Una vez retiraste a 5.Aa4 y comiste 6.Cxe5, la respuesta universal contra ...O-O o ...De7 es 7.Cd3! atacando el alfil de c5.',
          },
        ],
      },
      12: {
        narracion:
          '7.Cd3! es la jugada técnica clave: sale de la peligrosa columna e (evitando ...Te8 con clavada sobre tu rey), ataca el alfil de c5 con ganancia de tiempo y defiende f2 contra sacrificios.',
        realThreat: 'Ataca el alfil de c5 y corta la presión negra sobre f2.',
        visualArrows: [
          { from: 'd3', to: 'c5', brush: 'red' },
          { from: 'd3', to: 'f2', brush: 'green' },
        ],
        visualSquares: [
          { square: 'd3', brush: 'green' },
          { square: 'c5', brush: 'red' },
        ],
      },
      14: {
        narracion:
          '8.e5! echa al caballo de f6 hacia la pasiva casilla e8, corta la comunicación de las piezas negras y te compra el tiempo exacto para enrocar con seguridad.',
        realThreat: 'Expulsa al caballo de f6 y gana espacio vital en el centro.',
        visualArrows: [
          { from: 'e5', to: 'f6', brush: 'red' },
          { from: 'e1', to: 'g1', brush: 'blue' },
        ],
        visualSquares: [
          { square: 'e5', brush: 'green' },
          { square: 'f6', brush: 'red' },
        ],
      },
      16: {
        narracion:
          '9.O-O saca finalmente al rey de la columna e abierta. Con un peón extra sano y tu rey seguro, el peligro táctico del Contragambito Rubinstein quedó neutralizado.',
        visualArrows: [
          { from: 'f1', to: 'e1', brush: 'blue' },
          { from: 'c3', to: 'e4', brush: 'blue' },
        ],
        visualSquares: [{ square: 'g1', brush: 'green' }],
        zoneSquares: [
          { square: 'f2', tone: 'green' },
          { square: 'g2', tone: 'green' },
          { square: 'h2', tone: 'green' },
        ],
      },
      17: {
        narracion:
          '9...d6 intenta minar tu cuña de e5 para reactivar el alfil de c8. Responde con 10.exd6 Cxd6 11.Ce4 (o 10.Te1) consolidando el peón de ventaja con piezas coordinadas.',
        realThreat: 'Ataca el peón de e5 buscando abrir líneas para los alfiles negros.',
        visualArrows: [
          { from: 'd6', to: 'e5', brush: 'red' },
          { from: 'e5', to: 'd6', brush: 'green' },
        ],
        visualSquares: [
          { square: 'd6', brush: 'yellow' },
          { square: 'e5', brush: 'red' },
        ],
      },
    },
    planVisuals: {
      structureZones: [
        { square: 'e5', tone: 'green' },
        { square: 'd3', tone: 'green' },
        { square: 'd4', tone: 'yellow' },
        { square: 'f2', tone: 'blue' },
      ],
      structureHighlights: [
        { square: 'e5', brush: 'green' },
        { square: 'd4', brush: 'yellow' },
      ],
      structureArrows: [
        { from: 'e5', to: 'd6', brush: 'green' },
        { from: 'f1', to: 'e1', brush: 'blue' },
      ],
      whiteArrows: [
        { from: 'e5', to: 'd6', brush: 'green' },
        { from: 'c3', to: 'e4', brush: 'blue' },
        { from: 'f1', to: 'e1', brush: 'blue' },
      ],
      whiteHighlights: [
        { square: 'e4', brush: 'blue' },
        { square: 'd6', brush: 'red' },
      ],
      whiteZones: [
        { square: 'e4', tone: 'blue' },
        { square: 'e5', tone: 'green' },
        { square: 'd3', tone: 'green' },
      ],
      blackArrows: [
        { from: 'd6', to: 'e5', brush: 'red' },
        { from: 'd8', to: 'h4', brush: 'red' },
      ],
      blackHighlights: [
        { square: 'd4', brush: 'yellow' },
        { square: 'e5', brush: 'red' },
      ],
      blackZones: [
        { square: 'd4', tone: 'yellow' },
        { square: 'f2', tone: 'red' },
      ],
      linkedPawnStructureLabel: 'Peón de ventaja consolidado con Cd3 y cuña e5',
      rememberSummary:
        'Contra 4...Cd4 juega 5.Aa4! (no 5.Cxe5?), cobra 6.Cxe5, retira 7.Cd3! atacando c5, empuja 8.e5! y enroca 9.O-O para consolidar tu peón limpio de más.',
    },
  },

  // -------------------------------------------------------------------------
  // 4. GAMBITO BELGRADO
  // 1.e4 e5 2.Nf3 Nc6 3.Nc3 Nf6 4.d4 exd4 5.Nd5 Nxe4 6.Qe2 f5 7.Ng5 d3 8.cxd3 Nd4 9.Qh5+ g6
  // -------------------------------------------------------------------------
  'fk-belgrade': {
    plies: {
      8: {
        narracion:
          '5.Cd5! lanza el fulminante Gambito Belgrado: ignoras el peón de d4 para plantar un caballo dominante en el centro y tentar al negro a capturar un segundo peón en e4 sobre la columna e abierta.',
        visualArrows: [
          { from: 'd5', to: 'f6', brush: 'red' },
          { from: 'd5', to: 'c7', brush: 'red' },
        ],
        visualSquares: [
          { square: 'd5', brush: 'green' },
          { square: 'e4', brush: 'yellow' },
        ],
        sidelines: [
          {
            id: 'fk-bel-rival-nxd5',
            kind: 'rival_alt',
            title: 'Desvío típico: 5...Cxd5 6.exd5 deja al caballo de c6 sin buenas casillas',
            deviator: 'b',
            triggerSan: 'Nxd5',
            replacesMainPly: false,
            verdict: 'imprecisa',
            whyTempting:
              'Eliminar el amenazante caballo de d5 parece sensato, pero 6.exd5 abre la columna e contra el rey negro todavía en e8.',
            steps: [
              {
                san: 'exd5',
                explanation:
                  '6.exd5! ataca el caballo de c6 y despeja la columna e para De2+ o O-O + Te1.',
                arrows: [
                  { from: 'd5', to: 'c6', brush: 'red' },
                  { from: 'd1', to: 'e2', brush: 'blue' },
                ],
                highlightSquares: [
                  { square: 'd5', brush: 'green' },
                  { square: 'c6', brush: 'red' },
                ],
              },
              {
                san: 'Nb4',
                explanation:
                  'Si el caballo intenta aferrarse a d4 desde b4, simplemente desarrollas y tocas d4 con piezas.',
                arrows: [{ from: 'b4', to: 'd5', brush: 'yellow' }],
                highlightSquares: [{ square: 'b4', brush: 'yellow' }],
              },
              {
                san: 'Bc4',
                explanation:
                  '7.Ac4 (seguido de O-O y Cxd4) te da una ventaja enorme de desarrollo con el rey negro atrapado en el centro.',
                arrows: [
                  { from: 'c4', to: 'f7', brush: 'red' },
                  { from: 'e1', to: 'g1', brush: 'blue' },
                ],
                highlightSquares: [{ square: 'c4', brush: 'green' }],
              },
            ],
            memoryRule:
              'Si el negro cambia 5...Cxd5 contra el Belgrado, retoma 6.exd5 y apunta rápido a la columna e con Ac4, O-O y Te1.',
          },
        ],
      },
      10: {
        narracion:
          '6.De2! es la clave táctica del Belgrado: clavas inmediatamente al caballo de e4 contra el rey negro de e8, forzando la debilitadora 6...f5 que abre la diagonal e8-h5.',
        realThreat: 'Clava el caballo de e4 contra el rey en e8 y amenaza 7.Dxe4+.',
        visualArrows: [
          { from: 'e2', to: 'e4', brush: 'red' },
          { from: 'e2', to: 'e8', brush: 'red' },
        ],
        visualSquares: [
          { square: 'e2', brush: 'green' },
          { square: 'e4', brush: 'red' },
        ],
        zoneSquares: [
          { square: 'e5', tone: 'red' },
          { square: 'e6', tone: 'red' },
          { square: 'e7', tone: 'red' },
          { square: 'e8', tone: 'red' },
        ],
      },
      11: {
        narracion:
          '6...f5 es la única manera de sostener el caballo clavado, pero debilita de forma drástica la diagonal h5-e8 junto al rey negro.',
        visualArrows: [{ from: 'f5', to: 'e4', brush: 'yellow' }],
        visualSquares: [
          { square: 'f5', brush: 'yellow' },
          { square: 'h5', brush: 'red' },
        ],
      },
      12: {
        narracion:
          '7.Cg5! suma otro atacante al caballo clavado de e4 y despeja el salto mortal Dh5+ sobre la diagonal que 6...f5 acaba de abrir.',
        realThreat: 'Amenaza 8.Cxe4 y 8.Dh5+ sobre el rey negro sin enrocar.',
        visualArrows: [
          { from: 'g5', to: 'e4', brush: 'red' },
          { from: 'e2', to: 'h5', brush: 'blue' },
        ],
        visualSquares: [
          { square: 'g5', brush: 'green' },
          { square: 'h5', brush: 'red' },
        ],
        sidelines: [
          {
            id: 'fk-bel-trap-be7',
            kind: 'trap_punish',
            title: 'Trampa mortal: 7...Ae7? cae en 8.Cxe4 fxe4 9.Dxe4 con ataque ganador',
            deviator: 'b',
            triggerSan: 'Be7',
            replacesMainPly: false,
            verdict: 'mala',
            whyTempting:
              'Intentar desclavar el rey con 7...Ae7 parece lógico para poder enrocar, pero cede el centro y deja el rey negro destrozado.',
            steps: [
              {
                san: 'Nxe4',
                explanation:
                  '8.Cxe4 elimina el caballo clave abriendo aún más la columna e y las diagonales.',
                arrows: [{ from: 'e4', to: 'c5', brush: 'green' }],
                highlightSquares: [{ square: 'e4', brush: 'green' }],
              },
              {
                san: 'fxe4',
                explanation:
                  'Al recapturar con peón, la dama blanca entra en e4 dominando todo el tablero.',
                arrows: [{ from: 'e4', to: 'd3', brush: 'yellow' }],
                highlightSquares: [{ square: 'e4', brush: 'yellow' }],
              },
              {
                san: 'Qxe4',
                explanation:
                  '9.Dxe4 seguido de Af4 o Ac4 y O-O-O deja al negro sin enroque seguro y bajo ataque letal.',
                arrows: [
                  { from: 'e4', to: 'e7', brush: 'red' },
                  { from: 'f1', to: 'c4', brush: 'blue' },
                ],
                highlightSquares: [{ square: 'e4', brush: 'green' }],
              },
            ],
            memoryRule:
              'Si el negro responde pasivamente 7...Ae7?, captura 8.Cxe4 fxe4 9.Dxe4 y ataca por las casillas claras y la columna e.',
          },
        ],
      },
      14: {
        narracion:
          '8.cxd3 captura el peón desviador abriendo la diagonal c1-h6 y manteniendo la clavada sobre e4. Debes calcular el contraataque ...Cd4 con sangre fría.',
        visualArrows: [{ from: 'd3', to: 'e4', brush: 'red' }],
        visualSquares: [
          { square: 'd3', brush: 'green' },
          { square: 'e4', brush: 'red' },
        ],
      },
      15: {
        narracion:
          '8...Cd4! es la única defensa táctica del negro: ataca tu dama de e2 y amenaza el doble mortal ...Cc2+ sobre rey y torre.',
        realThreat: 'Ataca la dama de e2 y amenaza 9...Cc2+.',
        visualArrows: [
          { from: 'd4', to: 'e2', brush: 'red' },
          { from: 'd4', to: 'c2', brush: 'red' },
        ],
        visualSquares: [
          { square: 'd4', brush: 'yellow' },
          { square: 'c2', brush: 'red' },
        ],
      },
      16: {
        narracion:
          '9.Dh5+! aparta la dama con jaque sobre la diagonal abierta por ...f5, obligando a las Negras a crear nuevas debilidades con 9...g6 antes de que retrocedas a d1 o h4 defendiendo c2.',
        realThreat: 'Jaque al rey negro en e8 obligando a debilitar todas las casillas oscuras con ...g6.',
        visualArrows: [{ from: 'h5', to: 'e8', brush: 'red' }],
        visualSquares: [
          { square: 'h5', brush: 'green' },
          { square: 'e8', brush: 'red' },
        ],
        zoneSquares: [
          { square: 'f7', tone: 'red' },
          { square: 'g6', tone: 'red' },
          { square: 'e8', tone: 'red' },
        ],
      },
      17: {
        narracion:
          '9...g6 tapa el jaque pero deja las casillas oscuras del rey negro en ruinas. Ahora tu jugada precisa es 10.Dh4 (o 10.Dd1) vigilando c2 y preparando dxe4 con una batalla táctica electrizante.',
        visualArrows: [
          { from: 'g6', to: 'h5', brush: 'red' },
          { from: 'h5', to: 'd1', brush: 'blue' },
        ],
        visualSquares: [
          { square: 'g6', brush: 'yellow' },
          { square: 'f6', brush: 'red' },
        ],
      },
    },
    planVisuals: {
      structureZones: [
        { square: 'e8', tone: 'red' },
        { square: 'f6', tone: 'red' },
        { square: 'e4', tone: 'red' },
        { square: 'c2', tone: 'yellow' },
      ],
      structureHighlights: [
        { square: 'e4', brush: 'red' },
        { square: 'c2', brush: 'yellow' },
      ],
      structureArrows: [
        { from: 'h5', to: 'd1', brush: 'blue' },
        { from: 'd3', to: 'e4', brush: 'green' },
      ],
      whiteArrows: [
        { from: 'h5', to: 'd1', brush: 'green' },
        { from: 'd3', to: 'e4', brush: 'green' },
        { from: 'c1', to: 'e3', brush: 'blue' },
      ],
      whiteHighlights: [
        { square: 'e4', brush: 'red' },
        { square: 'c2', brush: 'green' },
      ],
      whiteZones: [
        { square: 'f6', tone: 'red' },
        { square: 'e8', tone: 'red' },
        { square: 'e4', tone: 'red' },
      ],
      blackArrows: [
        { from: 'd4', to: 'c2', brush: 'red' },
        { from: 'e4', to: 'g5', brush: 'yellow' },
      ],
      blackHighlights: [
        { square: 'c2', brush: 'red' },
        { square: 'd4', brush: 'yellow' },
      ],
      blackZones: [
        { square: 'c2', tone: 'red' },
        { square: 'e1', tone: 'red' },
      ],
      linkedPawnStructureLabel: 'Tormenta táctica del Belgrado (rey negro sin escudo)',
      rememberSummary:
        'Tras 5.Cd5 Cxe4 6.De2 f5 7.Cg5 d3 8.cxd3 Cd4, da el jaque 9.Dh5+ g6 y vuelve con la dama a d1 para cubrir c2 y cobrar el caballo de e4.',
    },
  },

  // -------------------------------------------------------------------------
  // 5. VARIANTE SIMÉTRICA
  // 1.e4 e5 2.Nf3 Nc6 3.Nc3 Nf6 4.Bb5 Bb4 5.O-O O-O 6.d3 d6 7.Bg5 Bxc3 8.bxc3 Qe7 9.Re1 Nd8
  // -------------------------------------------------------------------------
  'fk-symmetrical': {
    plies: {
      7: {
        narracion:
          '4...Ab4 mantiene la simetría total. Como tú mueves primero, el juego se decide en el momento exacto en que rompes el espejo con 7.Ag5 amenazando Cd5.',
        visualArrows: [{ from: 'b4', to: 'c3', brush: 'yellow' }],
        visualSquares: [{ square: 'b4', brush: 'yellow' }],
      },
      10: {
        narracion:
          '6.d3 consolida e4 y despeja la diagonal para Ag5. Aunque parece tranquila, es el trampolín para desajustar la simetría en la siguiente jugada.',
        visualArrows: [
          { from: 'd3', to: 'e4', brush: 'green' },
          { from: 'c1', to: 'g5', brush: 'blue' },
        ],
        visualSquares: [{ square: 'd3', brush: 'green' }],
      },
      12: {
        narracion:
          '7.Ag5! rompe el espejo con veneno posicional: si el negro te copia con 7...Ag4?, 8.Cd5! gana material aprovechando que tu caballo llega primero a la clavada sobre f6.',
        realThreat: 'Clava f6 y amenaza 8.Cd5 destruyendo la estructura del enroque negro.',
        visualArrows: [
          { from: 'g5', to: 'f6', brush: 'red' },
          { from: 'c3', to: 'd5', brush: 'blue' },
        ],
        visualSquares: [
          { square: 'g5', brush: 'green' },
          { square: 'f6', brush: 'red' },
        ],
        sidelines: [
          {
            id: 'fk-sym-trap-bg4',
            kind: 'trap_punish',
            title: 'Trampa clásica del espejo: copiar 7...Ag4? pierde ante 8.Cd5!',
            deviator: 'b',
            triggerSan: 'Bg4',
            replacesMainPly: false,
            verdict: 'mala',
            whyTempting:
              'Seguir copiando al blanco con 7...Ag4 parece mantener la simetría intacta, pero tu tiempo de ventaja decide con el salto 8.Cd5.',
            steps: [
              {
                san: 'Nd5',
                explanation:
                  '8.Cd5! ataca el alfil de b4 y presiona al caballo clavado de f6 al mismo tiempo.',
                arrows: [
                  { from: 'd5', to: 'f6', brush: 'red' },
                  { from: 'd5', to: 'b4', brush: 'red' },
                ],
                highlightSquares: [
                  { square: 'd5', brush: 'green' },
                  { square: 'f6', brush: 'red' },
                ],
              },
              {
                san: 'Nd4',
                explanation:
                  'Si el negro sigue copiando con 8...Cd4, las Blancas rompen primero el enroque rival con 9.Cxb4 o 9.Axf6.',
                arrows: [{ from: 'd4', to: 'f3', brush: 'yellow' }],
                highlightSquares: [{ square: 'd4', brush: 'yellow' }],
              },
              {
                san: 'Bxf6',
                explanation:
                  '9.Axf6 gxf6 10.Cxb4 Cxb5 11.c3 deja al rey negro completamente abierto y al blanco con ventaja ganadora.',
                arrows: [{ from: 'f6', to: 'd8', brush: 'red' }],
                highlightSquares: [
                  { square: 'f6', brush: 'green' },
                  { square: 'g8', brush: 'red' },
                ],
              },
            ],
            memoryRule:
              'En la Cuatro Caballos Simétrica, si el negro te copia con 7...Ag4?, salta al instante 8.Cd5! para castigar el espejo.',
          },
        ],
      },
      14: {
        narracion:
          '8.bxc3 acepta peones doblados en c a cambio de dos grandes bazas: la pareja de alfiles y un control reforzado sobre d4 para preparar la ruptura central d4.',
        visualArrows: [
          { from: 'c3', to: 'd4', brush: 'green' },
          { from: 'd3', to: 'd4', brush: 'blue' },
        ],
        visualSquares: [
          { square: 'c3', brush: 'green' },
          { square: 'd4', brush: 'blue' },
        ],
      },
      15: {
        narracion:
          '8...De7 inicia la célebre Defensa Metger: la dama se aparta de la clavada y prepara ...Cd8-e6 para neutralizar tu alfil de g5 sin debilitar el enroque.',
        visualArrows: [
          { from: 'e7', to: 'f6', brush: 'yellow' },
          { from: 'c6', to: 'd8', brush: 'yellow' },
        ],
        visualSquares: [{ square: 'e7', brush: 'yellow' }],
      },
      16: {
        narracion:
          '9.Te1 refuerza el peón de e4 y prepara el golpe central 10.d4! antes de que las Negras terminen de reagrupar su caballo vía d8-e6.',
        visualArrows: [
          { from: 'e1', to: 'e4', brush: 'green' },
          { from: 'd3', to: 'd4', brush: 'blue' },
        ],
        visualSquares: [{ square: 'e1', brush: 'green' }],
        sidelines: [
          {
            id: 'fk-sym-avoid-early-d4',
            kind: 'trap_avoid',
            title: 'Imprecisión de orden: 9.d4? sin Te1 permite 9...Ag4 o 9...exd4 perdiendo control de e4',
            deviator: 'w',
            triggerSan: 'd4',
            replacesMainPly: true,
            verdict: 'imprecisa',
            whyTempting:
              'Empujar d4 de inmediato parece ahorrar el tiempo de Te1, pero deja tu peón de e4 sin el respaldo de la torre en cuanto cambien en d4.',
            steps: [
              {
                san: 'h6',
                explanation:
                  '9...h6 pregunta al alfil de g5 y si retiras Ah4, el negro prepara ...g5 o ...Ag4 contra tu centro recién abierto.',
                arrows: [{ from: 'h6', to: 'g5', brush: 'red' }],
                highlightSquares: [{ square: 'h6', brush: 'yellow' }],
              },
              {
                san: 'Bh4',
                explanation:
                  'Mantienes la clavada, pero ahora tu peón de e4 queda sensible tras ...g5 y ...Cxe4.',
                arrows: [{ from: 'h4', to: 'f6', brush: 'blue' }],
                highlightSquares: [{ square: 'e4', brush: 'red' }],
              },
              {
                san: 'exd4',
                explanation:
                  '10...exd4 11.cxd4 g5! 12.Ag3 Cxe4 gana el peón de e4 porque faltaba Te1.',
                arrows: [{ from: 'd4', to: 'c3', brush: 'yellow' }],
                highlightSquares: [{ square: 'e4', brush: 'red' }],
              },
            ],
            memoryRule:
              'Antes de romper con d4 en la Cuatro Caballos Simétrica, defiende siempre e4 con 9.Te1!',
          },
        ],
      },
      17: {
        narracion:
          '9...Cd8 ejecuta la maniobra de Metger rumbo a e6. Ahora es el momento exacto de empujar 10.d4! para abrir líneas a tu pareja de alfiles y presionar el centro negro.',
        visualArrows: [
          { from: 'd8', to: 'e6', brush: 'yellow' },
          { from: 'd3', to: 'd4', brush: 'green' },
        ],
        visualSquares: [
          { square: 'd8', brush: 'yellow' },
          { square: 'd4', brush: 'blue' },
        ],
      },
    },
    planVisuals: {
      structureZones: [
        { square: 'c3', tone: 'green' },
        { square: 'd4', tone: 'blue' },
        { square: 'e4', tone: 'green' },
        { square: 'e5', tone: 'yellow' },
      ],
      structureHighlights: [
        { square: 'd4', brush: 'green' },
        { square: 'f6', brush: 'red' },
      ],
      structureArrows: [
        { from: 'd3', to: 'd4', brush: 'green' },
        { from: 'g5', to: 'f6', brush: 'red' },
      ],
      whiteArrows: [
        { from: 'd3', to: 'd4', brush: 'green' },
        { from: 'b5', to: 'f1', brush: 'blue' },
        { from: 'g5', to: 'f6', brush: 'red' },
      ],
      whiteHighlights: [
        { square: 'd4', brush: 'green' },
        { square: 'f6', brush: 'red' },
      ],
      whiteZones: [
        { square: 'd4', tone: 'green' },
        { square: 'e4', tone: 'green' },
        { square: 'b1', tone: 'blue' },
      ],
      blackArrows: [
        { from: 'd8', to: 'e6', brush: 'yellow' },
        { from: 'h7', to: 'h6', brush: 'yellow' },
      ],
      blackHighlights: [
        { square: 'e6', brush: 'yellow' },
        { square: 'e5', brush: 'yellow' },
      ],
      blackZones: [
        { square: 'e6', tone: 'yellow' },
        { square: 'c5', tone: 'yellow' },
      ],
      linkedPawnStructureLabel: 'Pareja de alfiles + ruptura d4 contra Defensa Metger',
      rememberSummary:
        'Rompe el espejo con 7.Ag5! (si copian 7...Ag4?, 8.Cd5! gana); tras 7...Axc3 8.bxc3 De7, refuerza e4 con 9.Te1 y abre el centro con 10.d4!.',
    },
  },

  // -------------------------------------------------------------------------
  // 6. DOBLE ESPAÑOLA
  // 1.e4 e5 2.Nf3 Nc6 3.Nc3 Nf6 4.Bb5 Bb4 5.O-O O-O 6.Bxc6 dxc6 7.d3 Re8 8.h3 Nd7 9.Ne2 Nf8
  // -------------------------------------------------------------------------
  'fk-double-spanish': {
    plies: {
      10: {
        narracion:
          '6.Axc6 entra en el tratamiento estructural de la Doble Española: cedes la pareja de alfiles a cambio de doblar los peones negros en la columna c y lograr una mayoría sana en el flanco de rey.',
        visualArrows: [{ from: 'c6', to: 'e8', brush: 'blue' }],
        visualSquares: [{ square: 'c6', brush: 'green' }],
      },
      11: {
        narracion:
          '6...dxc6 es la recaptura precisa: abre la diagonal del alfil de c8 y defiende indirectamente e5 con recursos tácticos (por eso comer 7.Cxe5? ahora es un error típico).',
        visualArrows: [{ from: 'c8', to: 'g4', brush: 'yellow' }],
        visualSquares: [
          { square: 'c6', brush: 'yellow' },
          { square: 'e5', brush: 'yellow' },
        ],
      },
      12: {
        narracion:
          '7.d3! defiende e4 con solidez y evita la trampa de comerse e5 demasiado pronto. Desde aquí el plan es sencillo y muy instructivo: h3, Ce2-g3 y presión en el flanco de rey o c3-d4.',
        visualArrows: [
          { from: 'd3', to: 'e4', brush: 'green' },
          { from: 'c3', to: 'e2', brush: 'blue' },
        ],
        visualSquares: [{ square: 'd3', brush: 'green' }],
        sidelines: [
          {
            id: 'fk-ds-avoid-nxe5',
            kind: 'trap_avoid',
            title: 'Trampa clásica: 7.Cxe5?! no gana peón por 7...Axc3 y 8...Cxe4',
            deviator: 'w',
            triggerSan: 'Nxe5',
            replacesMainPly: true,
            verdict: 'imprecisa',
            whyTempting:
              'El peón de e5 parece indefenso tras 6...dxc6, pero las Negras tienen dos formas directas de recuperarlo con actividad superior.',
            steps: [
              {
                san: 'Re8',
                explanation:
                  '7...Te8! ataca el caballo de e5 y presiona e4 con la torre; el peón de e4 cae en la siguiente jugada con mejor posición negra.',
                arrows: [{ from: 'e8', to: 'e5', brush: 'red' }],
                highlightSquares: [
                  { square: 'e8', brush: 'red' },
                  { square: 'e5', brush: 'red' },
                ],
              },
              {
                san: 'Nf3',
                explanation:
                  'Al retirarte para salvar el caballo, el negro cambia en c3 y recupera e4.',
                arrows: [{ from: 'f3', to: 'e5', brush: 'blue' }],
                highlightSquares: [{ square: 'e4', brush: 'red' }],
              },
              {
                san: 'Bxc3',
                explanation:
                  '8...Axc3 9.bxc3 Cxe4 iguala con peones doblados también para las Blancas y las piezas negras más activas.',
                arrows: [{ from: 'c3', to: 'd2', brush: 'yellow' }],
                highlightSquares: [{ square: 'c3', brush: 'red' }],
              },
            ],
            memoryRule:
              'Tras 6.Axc6 dxc6, el peón de e5 está envenenado por ...Te8; juega primero 7.d3! y maniobra con calma.',
          },
        ],
      },
      14: {
        narracion:
          '8.h3 es profilaxis de libro: quita la casilla g4 al alfil negro de c8 y te da un respiro definitivo para el rey en el flanco de rey.',
        visualArrows: [{ from: 'h3', to: 'g4', brush: 'green' }],
        visualSquares: [
          { square: 'h3', brush: 'green' },
          { square: 'g4', brush: 'green' },
        ],
        zoneSquares: [
          { square: 'f2', tone: 'green' },
          { square: 'g2', tone: 'green' },
          { square: 'h3', tone: 'green' },
        ],
      },
      16: {
        narracion:
          '9.Ce2 inicia el reciclaje clásico hacia g3 y f5 (o libera el peón c para jugar c3 y expulsar al alfil de b4). Mantienes la estructura limpia mientras diriges tus caballos al rey negro.',
        visualArrows: [
          { from: 'e2', to: 'g3', brush: 'blue' },
          { from: 'c2', to: 'c3', brush: 'blue' },
        ],
        visualSquares: [
          { square: 'e2', brush: 'green' },
          { square: 'g3', brush: 'blue' },
        ],
        sidelines: [
          {
            id: 'fk-ds-rival-bc5',
            kind: 'rival_alt',
            title: 'Desvío típico: 9...Ac5 permite 10.Cg3 y 11.c3 preparando d4',
            deviator: 'b',
            triggerSan: 'Bc5',
            replacesMainPly: false,
            verdict: 'buena',
            whyTempting:
              'Retirar el alfil antes de que juegues c3 evita perder un tiempo, pero te permite ocupar g3 y preparar el golpe central d4 con total tranquilidad.',
            steps: [
              {
                san: 'Ng3',
                explanation:
                  '10.Cg3 ubica el caballo mirando f5 y h5, listo para apoyar el ataque en el flanco de rey.',
                arrows: [
                  { from: 'g3', to: 'f5', brush: 'green' },
                  { from: 'g3', to: 'h5', brush: 'blue' },
                ],
                highlightSquares: [{ square: 'g3', brush: 'green' }],
              },
              {
                san: 'Nf8',
                explanation:
                  'Las Negras traen su caballo hacia e6/g6 para custodiar f5.',
                arrows: [{ from: 'f8', to: 'g6', brush: 'yellow' }],
                highlightSquares: [{ square: 'f8', brush: 'yellow' }],
              },
              {
                san: 'c3',
                explanation:
                  '11.c3 prepara d4 ganando centro y limitando el alcance del alfil negro de c5.',
                arrows: [
                  { from: 'c3', to: 'd4', brush: 'green' },
                  { from: 'd3', to: 'd4', brush: 'blue' },
                ],
                highlightSquares: [{ square: 'c3', brush: 'green' }],
              },
            ],
            memoryRule:
              'Tras 9.Ce2, continúa con Cg3 y c3: limitas el alfil de casillas oscuras y preparas tanto Cf5 como d4.',
          },
        ],
      },
      17: {
        narracion:
          '9...Cf8 dirige el caballo negro a g6 o e6 para vigilar la casilla crítica f5. Tu continuación natural es 10.Cg3, 11.c3 y 12.Ae3/d4 luchando por consolidar tu ventaja estructural.',
        visualArrows: [
          { from: 'f8', to: 'g6', brush: 'yellow' },
          { from: 'e2', to: 'g3', brush: 'green' },
        ],
        visualSquares: [
          { square: 'f8', brush: 'yellow' },
          { square: 'f5', brush: 'blue' },
        ],
      },
    },
    planVisuals: {
      structureZones: [
        { square: 'c6', tone: 'yellow' },
        { square: 'c7', tone: 'yellow' },
        { square: 'f5', tone: 'green' },
        { square: 'd4', tone: 'blue' },
      ],
      structureHighlights: [
        { square: 'c6', brush: 'yellow' },
        { square: 'f5', brush: 'green' },
      ],
      structureArrows: [
        { from: 'e2', to: 'g3', brush: 'green' },
        { from: 'c2', to: 'c3', brush: 'blue' },
      ],
      whiteArrows: [
        { from: 'e2', to: 'g3', brush: 'green' },
        { from: 'c2', to: 'c3', brush: 'blue' },
        { from: 'c1', to: 'e3', brush: 'blue' },
      ],
      whiteHighlights: [
        { square: 'g3', brush: 'green' },
        { square: 'f5', brush: 'blue' },
      ],
      whiteZones: [
        { square: 'g3', tone: 'green' },
        { square: 'f5', tone: 'blue' },
        { square: 'd4', tone: 'blue' },
      ],
      blackArrows: [
        { from: 'f8', to: 'g6', brush: 'yellow' },
        { from: 'b4', to: 'd6', brush: 'yellow' },
      ],
      blackHighlights: [
        { square: 'e5', brush: 'yellow' },
        { square: 'f5', brush: 'yellow' },
      ],
      blackZones: [
        { square: 'f5', tone: 'yellow' },
        { square: 'c6', tone: 'yellow' },
      ],
      linkedPawnStructureLabel: 'Estructura Variante del Cambio (mayoría rey vs pareja alfiles)',
      rememberSummary:
        'Tras 6.Axc6 dxc6 no muerdas e5 (7...Te8!); juega 7.d3, 8.h3 y 9.Ce2-g3 seguido de c3 y d4 para hacer valer tu mejor estructura.',
    },
  },
};


// ============================================================================
// 4. APERTURA DEL ALFIL (bishop-opening) — 6 LÍNEAS ENRIQUECIDAS + TRAMPAS
// ============================================================================

export const BISHOP_OPENING_ENRICHMENT: RepertoireEnrichmentMap = {
  // 4.1 Defensa Berlín (bo-berlin)
  // 0:e4 1:e5 2:Bc4 3:Nf6 4:d3 5:c6 6:Nf3 7:d5 8:Bb3 9:Bd6 10:Nc3 11:dxe4 12:Ng5 13:O-O 14:Ncxe4 15:Nxe4 16:Nxe4 17:Be7
  'bo-berlin': {
    plies: {
      2: {
        narracion:
          '2.Ac4 inaugura la Apertura del Alfil: priorizas el golpe inmediato sobre la casilla f7 —solo defendida por el rey— mientras mantienes libre el avance f4 o c3 según responda el rival.',
        visualArrows: [{ from: 'c4', to: 'f7', brush: 'green' }],
        visualSquares: [{ square: 'f7', brush: 'red' }],
      },
      4: {
        narracion:
          '3.d3 sostiene e4 sin compromisos y evita el Gambito Urusov ni la Petroff clásica: es una estructura elástica donde conservas opciones de f4, Cc3 o Cf3.',
        visualArrows: [{ from: 'd3', to: 'e4', brush: 'green' }],
        visualSquares: [{ square: 'e4', brush: 'green' }],
        sidelines: [
          {
            id: 'bo-berlin-trap-xe4',
            kind: 'rival_alt',
            title: 'Trampa de club: 3...Cxe4? 4.dxe4 no entrega nada',
            deviator: 'b',
            triggerSan: 'Nxe4',
            replacesMainPly: false,
            verdict: 'mala',
            whyTempting:
              'Algunos jugadores creen que 3...Cxe4 seguido de ...d5 recupera la pieza, igual que en la Petrov con Cf3.',
            steps: [
              {
                san: 'dxe4',
                explanation:
                  '4.dxe4! simplemente captura el caballo: aquí no existe ningún peón en e4 que responda a ...d5 porque tu caballo sigue en g1.',
                arrows: [{ from: 'c4', to: 'f7', brush: 'red' }],
                highlightSquares: [{ square: 'e4', brush: 'green' }],
              },
              {
                san: 'd5',
                explanation:
                  'Si el negro intenta recuperar la pieza con ...d5, basta cambiar en d5 sin ningún problema.',
                arrows: [{ from: 'e4', to: 'd5', brush: 'green' }],
              },
              {
                san: 'exd5',
                explanation:
                  '5.exd5 deja a las Blancas con una pieza entera de ventaja y la posición completamente ganada.',
                arrows: [{ from: 'c4', to: 'f7', brush: 'green' }],
                highlightSquares: [{ square: 'd5', brush: 'green' }],
              },
            ],
            memoryRule:
              'Tras 1.e4 e5 2.Ac4 Cf6 3.d3, ...Cxe4?? simplemente regala el caballo: captura 4.dxe4 y ante ...d5 juega 5.exd5.',
          },
        ],
      },
      7: {
        narracion:
          '4...d5 golpea el centro y al alfil de c4 aprovechando el apoyo previo de ...c6. Es la réplica más ambiciosa para quitarle espacio a tu alfil.',
        realThreat: 'Ataca el alfil de c4 y e4 buscando un centro amplio.',
        visualArrows: [
          { from: 'd5', to: 'c4', brush: 'red' },
          { from: 'd5', to: 'e4', brush: 'red' },
        ],
        visualSquares: [{ square: 'd5', brush: 'yellow' }],
      },
      12: {
        narracion:
          '7.Cg5! ignora la recaptura inmediata en e4 para lanzar un asedio directo sobre f7. El caballo y el alfil de b3 coordinan una batería mortal contra el enroque negro.',
        realThreat: 'Amenaza capturar en f7 o recuperar en e4 con doble ataque.',
        visualArrows: [
          { from: 'g5', to: 'f7', brush: 'red' },
          { from: 'b3', to: 'f7', brush: 'red' },
        ],
        visualSquares: [{ square: 'f7', brush: 'red' }],
        sidelines: [
          {
            id: 'bo-berlin-trap-exd3',
            kind: 'trap_punish',
            title: 'Codicia castigada: 7...exd3?? abre la diagonal de mate en f7',
            deviator: 'b',
            triggerSan: 'exd3',
            replacesMainPly: false,
            verdict: 'mala',
            whyTempting:
              'Las Negras comen otro peón olvidando que su punto f7 está siendo atacado por dos piezas y que el alfil de b3 mantiene la clavada.',
            steps: [
              {
                san: 'Bxf7+',
                explanation:
                  '8.Axf7+! desbarata el enroque negro y obliga al rey a salir al centro.',
                arrows: [{ from: 'f7', to: 'e8', brush: 'red' }],
                highlightSquares: [{ square: 'f7', brush: 'green' }],
              },
              {
                san: 'Kd7',
                explanation:
                  'El rey queda expuesto en plena columna d y las piezas negras no coordinan.',
                arrows: [{ from: 'g5', to: 'e6', brush: 'red' }],
              },
              {
                san: 'Qxd3',
                explanation:
                  '9.Dxd3 prepara Ce6 y Te1 con un ataque ganador sobre el rey varado en d7.',
                arrows: [{ from: 'd3', to: 'd7', brush: 'red' }],
                highlightSquares: [{ square: 'd3', brush: 'green' }],
              },
            ],
            memoryRule:
              'Cuando 7.Cg5 presione f7 junto a Ab3, prioriza O-O: si el rival se entretiene comiendo ...exd3??, castiga con Axf7+.',
          },
        ],
      },
      14: {
        narracion:
          '8.Ccxe4 activa el segundo caballo y conserva la presión sobre d6 y f7. Tras los cambios en e4, tus piezas quedan más ágiles y el enroque negro pierde un defensor natural si cede el alfil.',
        visualArrows: [
          { from: 'e4', to: 'd6', brush: 'red' },
          { from: 'e4', to: 'f6', brush: 'red' },
        ],
        visualSquares: [{ square: 'e4', brush: 'green' }],
      },
      17: {
        narracion:
          '9...Ae7 resuelve la tensión y prepara ...h6 para expulsar el alfil o el caballo. Con el rey negro ya enrocado tras ...O-O y sin el alfil de casillas oscuras como posible atacante, el blanco conserva un juego limpio y cómodo gracias a la diagonal b3-g8 y a la pareja de torres libre.',
        visualArrows: [
          { from: 'e7', to: 'g5', brush: 'yellow' },
          { from: 'e1', to: 'g1', brush: 'blue' },
        ],
        visualSquares: [{ square: 'e7', brush: 'yellow' }],
      },
    },
    planVisuals: {
      linkedPawnStructureLabel: 'Centro Abierto tras ...dxe4',
      whiteArrows: [
        { from: 'e1', to: 'g1', brush: 'green' },
        { from: 'b3', to: 'f7', brush: 'blue' },
      ],
      blackArrows: [
        { from: 'h7', to: 'h6', brush: 'yellow' },
        { from: 'c8', to: 'f5', brush: 'blue' },
      ],
      structureZones: [
        { square: 'f7', tone: 'red' },
        { square: 'e4', tone: 'green' },
      ],
      rememberSummary:
        'Mantén el alfil en la diagonal b3-f7, golpea con Cg5 antes de enrocar si el negro adelanta ...dxe4 y aprovecha la actividad de tus caballos.',
    },
  },

  // 4.2 Gambito Urusov (bo-urusov)
  // 0:e4 1:e5 2:Bc4 3:Nf6 4:d4 5:exd4 6:Nf3 7:Nxe4 8:Qxd4 9:Nf6 10:Bg5 11:Be7 12:Nc3 13:c6 14:O-O-O 15:d5 16:Rhe1 17:Be6
  'bo-urusov': {
    plies: {
      4: {
        narracion:
          '3.d4! es el Gambito Urusov: sacrificas un peón central para abrir las dos diagonales de los alfiles y la columna d con ventaja explosiva de desarrollo.',
        realThreat: 'Ofrece un peón a cambio de abrir líneas contra un rey negro aún en e8.',
        visualArrows: [
          { from: 'd4', to: 'e5', brush: 'red' },
          { from: 'c1', to: 'g5', brush: 'blue' },
        ],
        visualSquares: [{ square: 'd4', brush: 'green' }],
      },
      7: {
        narracion:
          '4...Cxe4 es la aceptación golosa del gambito: las Negras ganan el peón de e4, pero dejan la casilla f6 desprotegida y regalan tiempos valiosos frente a Dxd4 y O-O-O.',
        visualArrows: [{ from: 'd1', to: 'd4', brush: 'blue' }],
        visualSquares: [{ square: 'e4', brush: 'yellow' }],
        sidelines: [
          {
            id: 'bo-urusov-trap-d5',
            kind: 'rival_alt',
            title: 'Alternativa sólida rival: 4...d5 evita la caída de f7',
            deviator: 'b',
            triggerSan: 'd5',
            replacesMainPly: true,
            verdict: 'buena',
            whyTempting:
              'Las Negras devuelven el peón para neutralizar tu alfil de c4 y desarrollar rápido.',
            steps: [
              {
                san: 'exd5',
                explanation:
                  'Capturas con jaque latente en e1 y mantienes la iniciativa central.',
                arrows: [{ from: 'd5', to: 'c6', brush: 'green' }],
              },
              {
                san: 'Bb4+',
                explanation:
                  'El negro intercala este jaque para ganar un tiempo en el desarrollo del flanco de rey.',
                arrows: [{ from: 'b4', to: 'e1', brush: 'red' }],
              },
              {
                san: 'c3',
                explanation:
                  '6.c3 fuerza al alfil a definirse y mantiene vivas tus opciones dinámicas tras ...dxc3 bxc3.',
                arrows: [{ from: 'c3', to: 'b4', brush: 'red' }],
                highlightSquares: [{ square: 'c3', brush: 'green' }],
              },
            ],
            memoryRule:
              'Si contra el Urusov el negro devuelve el peón con 4...d5, captura 5.exd5 y ante 5...Ab4+ cubre activo con 6.c3.',
          },
        ],
      },
      8: {
        narracion:
          '5.Dxd4 recupera un peón y ataca el caballo de e4 con la dama centralizada. A cambio del peón de menos todavía pendiente, las Blancas tienen un desarrollo feroz.',
        visualArrows: [{ from: 'd4', to: 'e4', brush: 'red' }],
        visualSquares: [{ square: 'd4', brush: 'green' }],
      },
      10: {
        narracion:
          '6.Ag5 clava el caballo de f6 y evita el rápido ...d5 mientras preparas enroque largo (O-O-O) para alinear la torre contra el rey negro.',
        visualArrows: [{ from: 'g5', to: 'f6', brush: 'red' }],
        visualSquares: [{ square: 'g5', brush: 'green' }],
      },
      14: {
        narracion:
          '8.O-O-O coloca al rey blanco a salvo en c1 (siempre que c3 no se abra con ...b5-...a5) y mete la torre en la columna d semiabierta directamente frente al rey rival en e8.',
        visualArrows: [{ from: 'd1', to: 'd8', brush: 'red' }],
        visualSquares: [{ square: 'c1', brush: 'green' }],
        zoneSquares: [{ square: 'e8', tone: 'red' }],
        sidelines: [
          {
            id: 'bo-urusov-trap-h6',
            kind: 'trap_punish',
            title: 'Error de impaciencia: 8...O-O? deja la columna e abierta al asalto',
            deviator: 'b',
            triggerSan: 'O-O',
            replacesMainPly: false,
            verdict: 'imprecisa',
            whyTempting:
              'Enrocar en corto parece poner a salvo el rey negro, pero sin ...d5 ni ...Ae6 deja a las Blancas lanzar h4 y The1 con ataque directo.',
            steps: [
              {
                san: 'Rhe1',
                explanation:
                  '9.The1 presiona al alfil de e7 y amenaza desmantelar el enroque con Txe7 seguido de Axf6.',
                arrows: [{ from: 'e1', to: 'e7', brush: 'red' }],
                highlightSquares: [{ square: 'e1', brush: 'green' }],
              },
              {
                san: 'd5',
                explanation:
                  'El negro intenta tapar la columna d y atacar tu alfil de c4.',
                arrows: [{ from: 'd5', to: 'c4', brush: 'red' }],
              },
              {
                san: 'Bd3',
                explanation:
                  '10.Ad3 apunta como un láser a h7: con enroques opuestos, tu ataque por la columna e y la diagonal d3-h7 llega primero.',
                arrows: [{ from: 'd3', to: 'h7', brush: 'red' }],
                highlightSquares: [{ square: 'h7', brush: 'red' }],
              },
            ],
            memoryRule:
              'En el Urusov con enroques opuestos, lleva The1 y Ad3 hacia h7; tu ataque siempre suele ir más rápido que la defensa negra.',
          },
        ],
      },
      16: {
        narracion:
          '9.The1 completa una coordinación de libro: cada pieza blanca participa en la presión sobre e7 y d5. Aunque el rey negro busque enrocarse, tu ataque directo en e7 y las casillas claras compensa de sobra el peón.',
        visualArrows: [
          { from: 'e1', to: 'e7', brush: 'red' },
          { from: 'c4', to: 'd5', brush: 'yellow' },
        ],
        visualSquares: [{ square: 'e1', brush: 'green' }],
      },
    },
    planVisuals: {
      linkedPawnStructureLabel: 'Centro Abierto con Enroques Opuestos',
      whiteArrows: [
        { from: 'e1', to: 'e7', brush: 'red' },
        { from: 'c4', to: 'd5', brush: 'blue' },
      ],
      blackArrows: [
        { from: 'e8', to: 'g8', brush: 'yellow' },
        { from: 'e6', to: 'c4', brush: 'yellow' },
      ],
      structureZones: [
        { square: 'e7', tone: 'red' },
        { square: 'e8', tone: 'red' },
      ],
      rememberSummary:
        'En el Gambito Urusov nunca pares a recuperar material despacio: mete Ag5, O-O-O y The1 contra el rey central negro.',
    },
  },

  // 4.3 Defensa Clásica (bo-classical)
  // 0:e4 1:e5 2:Bc4 3:Bc5 4:c3 5:Nf6 6:d4 7:exd4 8:e5 9:d5 10:Bb5+ 11:Bd7 12:Bxd7+ 13:Nfxd7 14:cxd4 15:Bb4+ 16:Nc3 17:O-O
  'bo-classical': {
    plies: {
      4: {
        narracion:
          '3.c3 prepara golpear el centro con d4 ganando un tiempo sobre el alfil de c5, con un esquema primo hermano de la Italiana pero sin haber comprometido todavía tu caballo de g1.',
        visualArrows: [{ from: 'd2', to: 'd4', brush: 'blue' }],
        visualSquares: [{ square: 'c3', brush: 'green' }],
      },
      6: {
        narracion:
          '4.d4 golpea al alfil y al peón de e5 simultáneamente para abrir líneas mientras el negro aún no enroca.',
        realThreat: 'Ataca el alfil de c5 y e5.',
        visualArrows: [
          { from: 'd4', to: 'c5', brush: 'red' },
          { from: 'd4', to: 'e5', brush: 'red' },
        ],
        visualSquares: [{ square: 'd4', brush: 'green' }],
      },
      8: {
        narracion:
          '5.e5! es la punta aguda: ataca al caballo de f6 y fuerza la clásica respuesta 5...d5 para contraatacar a tu alfil de c4.',
        visualArrows: [{ from: 'e5', to: 'f6', brush: 'red' }],
        visualSquares: [{ square: 'e5', brush: 'green' }],
        sidelines: [
          {
            id: 'bo-classical-trap-ne4',
            kind: 'rival_alt',
            title: 'Imprecisión rival: 5...Ce4? permite 6.Ad5 atacando el caballo',
            deviator: 'b',
            triggerSan: 'Ne4',
            replacesMainPly: false,
            verdict: 'imprecisa',
            whyTempting:
              'Parece centralizar el caballo a una casilla activa sin abrir ...d5.',
            steps: [
              {
                san: 'Bd5',
                explanation:
                  '6.Ad5 ataca el caballo de e4 y amenaza ganar pieza si no reacciona rápido.',
                arrows: [{ from: 'd5', to: 'e4', brush: 'red' }],
                highlightSquares: [{ square: 'd5', brush: 'green' }],
              },
              {
                san: 'Nxf2',
                explanation:
                  'El sacrificio desesperado en f2 no basta porque el rey blanco captura y luego recuperas la pieza.',
                arrows: [{ from: 'e1', to: 'f2', brush: 'red' }],
              },
              {
                san: 'Kxf2',
                explanation:
                  '7.Rxf2 deja al blanco con una pieza entera de más y total control del centro.',
                arrows: [{ from: 'd5', to: 'f7', brush: 'green' }],
                highlightSquares: [{ square: 'f2', brush: 'green' }],
              },
            ],
            memoryRule:
              'Si ante 5.e5 el negro salta ...Ce4? en vez de ...d5, clava y caza el caballo con 6.Ad5!.',
          },
        ],
      },
      10: {
        narracion:
          '6.Ab5+ es la jugada intermedia precisa: evitas perder el alfil y obligas al negro a definir cómo cubre el jaque (normalmente ...Ad7).',
        visualArrows: [{ from: 'b5', to: 'e8', brush: 'red' }],
        visualSquares: [{ square: 'b5', brush: 'green' }],
        sidelines: [
          {
            id: 'bo-classical-trap-c6',
            kind: 'trap_avoid',
            title: 'Cuidado con el truco 6.exf6? dxc4: pierdes el hilo táctico',
            deviator: 'w',
            triggerSan: 'exf6',
            replacesMainPly: true,
            verdict: 'imprecisa',
            whyTempting:
              'Comer el caballo parece ganar pieza, pero el negro responde comiendo tu alfil de c4 dejando tu enroque y estructura comprometidos.',
            steps: [
              {
                san: 'dxc4',
                explanation:
                  'Las Negras recuperan al instante la pieza y abren la columna d sobre tu rey.',
                arrows: [{ from: 'd8', to: 'd1', brush: 'yellow' }],
              },
              {
                san: 'fxg7',
                explanation:
                  'Capturar en g7 abre la columna g para la torre negra en lugar de ayudarte.',
                arrows: [{ from: 'h8', to: 'g8', brush: 'red' }],
              },
              {
                san: 'Rg8',
                explanation:
                  'El peón de g7 cae pronto y el rey blanco sigue sin enrocar en medio de un tablero abierto.',
                arrows: [{ from: 'g8', to: 'g7', brush: 'red' }],
                highlightSquares: [{ square: 'g7', brush: 'red' }],
              },
            ],
            memoryRule:
              'Tras 5.e5 d5, intercala siempre 6.Ab5+ antes de recapturar nada para mantener intacto el orden táctico.',
          },
        ],
      },
      14: {
        narracion:
          '8.cxd4 recupera el peón dejando un centro móvil en d4 y e5. El cambio de los alfiles de casillas claras hace que ahora el control de las casillas negras alrededor de d5 y f6 cobre gran importancia.',
        visualArrows: [{ from: 'd4', to: 'c5', brush: 'red' }],
        visualSquares: [{ square: 'd4', brush: 'green' }],
      },
      16: {
        narracion:
          '9.Cc3 cubre el jaque con desarrollo natural y amenaza consolidar con Cf3 y O-O manteniendo el peón avanzado de e5 que resta espacio al caballo negro.',
        visualArrows: [{ from: 'g1', to: 'f3', brush: 'blue' }],
        visualSquares: [{ square: 'c3', brush: 'green' }],
      },
    },
    planVisuals: {
      linkedPawnStructureLabel: 'Centro d4-e5 con Ventaja de Espacio',
      whiteArrows: [
        { from: 'g1', to: 'e2', brush: 'blue' },
        { from: 'e1', to: 'g1', brush: 'green' },
      ],
      blackArrows: [
        { from: 'c7', to: 'c5', brush: 'yellow' },
        { from: 'f7', to: 'f6', brush: 'red' },
      ],
      structureZones: [
        { square: 'e5', tone: 'green' },
        { square: 'd4', tone: 'green' },
      ],
      rememberSummary:
        'Contra 3...Ac5 golpea c3-d4-e5; si el negro replica ...d5, salva tu alfil con 6.Ab5+ antes de recuperar en d4.',
    },
  },

  // 4.4 Transposición Vienesa (bo-vienna-transposition)
  // 0:e4 1:e5 2:Bc4 3:Nf6 4:d3 5:Nc6 6:Nc3 7:Bc5 8:f4 9:d6 10:Nf3 11:a6 12:f5 13:Na5 14:Bb3 15:Nxb3 16:axb3 17:h6
  'bo-vienna-transposition': {
    plies: {
      6: {
        narracion:
          '4.Cc3 transpone directamente al sistema de la Vienesa con Ac4: controlas d5, sostienes e4 y preparas el golpe lateral 5.f4 sin exponer tu rey.',
        visualArrows: [{ from: 'f2', to: 'f4', brush: 'blue' }],
        visualSquares: [{ square: 'c3', brush: 'green' }],
      },
      8: {
        narracion:
          '5.f4 es la ruptura estratégica que convierte una posición tranquila en un ataque en el flanco de rey: desafías e5 y abres la columna f para la futura torre enrocada.',
        visualArrows: [
          { from: 'f4', to: 'e5', brush: 'red' },
          { from: 'c4', to: 'f7', brush: 'green' },
        ],
        visualSquares: [{ square: 'f4', brush: 'green' }],
        sidelines: [
          {
            id: 'bo-vienna-avoid-fxe5',
            kind: 'rival_alt',
            title: 'Desvío rival: 5...exf4? cede el centro tras 6.Axf4 o 6.Cf3',
            deviator: 'b',
            triggerSan: 'exf4',
            replacesMainPly: false,
            verdict: 'imprecisa',
            whyTempting:
              'Abrir la columna f comiendo en f4 parece activo, pero libera por completo tu alfil de c1 y te deja un gran centro d3-e4.',
            steps: [
              {
                san: 'Nf3',
                explanation:
                  '6.Cf3 evita cualquier molesto ...Dh4+ y prepara recuperar el peón con Axf4 o d4.',
                arrows: [{ from: 'c1', to: 'f4', brush: 'green' }],
                highlightSquares: [{ square: 'f3', brush: 'green' }],
              },
              {
                san: 'O-O',
                explanation:
                  'Si el negro enroca rápido, el peón de f4 cae o te da tiempo para d4 con centro abrumador.',
                arrows: [{ from: 'd3', to: 'd4', brush: 'green' }],
              },
              {
                san: 'Bxf4',
                explanation:
                  'Recuperas el peón desarrollando el alfil en una gran diagonal con ventaja de espacio y columnas abiertas.',
                arrows: [{ from: 'f4', to: 'd6', brush: 'green' }],
                highlightSquares: [{ square: 'f4', brush: 'green' }],
              },
            ],
            memoryRule:
              'Ante ...exf4 en esquemas de Vienesa con d3, saca primero Cf3 para bloquear Dh4+ y recupera con Axf4.',
          },
        ],
      },
      12: {
        narracion:
          '7.f5! cierra la tensión en el flanco de rey para fijar un garrote de espacio: encierras el alfil de c8 detrás de d6 y te aseguras la columna g/h para una avalancha con h3-g4 o Ag5.',
        visualArrows: [
          { from: 'f5', to: 'e6', brush: 'green' },
          { from: 'f5', to: 'g6', brush: 'green' },
        ],
        visualSquares: [{ square: 'f5', brush: 'green' }],
        sidelines: [
          {
            id: 'bo-vienna-trap-na5',
            kind: 'own_alt',
            title: 'Idea clave: si 6...O-O, f5 gana aún más espacio antes de ...a6',
            deviator: 'b',
            triggerSan: 'O-O',
            replacesMainPly: false,
            verdict: 'buena',
            whyTempting:
              'Las Negras aseguran su rey rápido sin gastar ...a6.',
            steps: [
              {
                san: 'Bg5',
                explanation:
                  '8.Ag5 clava al caballo de f6 y refuerza el dominio blanco en el flanco de rey.',
                arrows: [{ from: 'g5', to: 'f6', brush: 'red' }],
              },
              {
                san: 'h6',
                explanation:
                  'El negro intenta impedir Ag5, pero debilita g6 como futuro punto de ruptura.',
                arrows: [{ from: 'g2', to: 'g4', brush: 'blue' }],
              },
              {
                san: 'Bh4',
                explanation:
                  '9.Ah4 mantiene la clavada lista para lanzar g4-g5 en cuanto completes el desarrollo.',
                arrows: [{ from: 'g2', to: 'g4', brush: 'red' }],
                highlightSquares: [{ square: 'h4', brush: 'green' }],
              },
            ],
            memoryRule:
              'Cuando clavas f5 contra un enroque corto, usa el gancho ...h6 para acelerar g4-g5.',
          },
        ],
      },
      16: {
        narracion:
          '9.axb3 recaptura hacia afuera pero abre la columna a para tu torre de a1 y mantiene blindado el centro con peones en b3, c2, d3 y e4.',
        visualArrows: [{ from: 'a1', to: 'a7', brush: 'blue' }],
        visualSquares: [{ square: 'b3', brush: 'green' }],
      },
    },
    planVisuals: {
      linkedPawnStructureLabel: 'Cuña f5 y Columna a Semiabierta',
      whiteArrows: [
        { from: 'c1', to: 'g5', brush: 'blue' },
        { from: 'g2', to: 'g4', brush: 'red' },
      ],
      blackArrows: [
        { from: 'c7', to: 'c6', brush: 'yellow' },
        { from: 'd6', to: 'd5', brush: 'yellow' },
      ],
      structureZones: [
        { square: 'f5', tone: 'green' },
        { square: 'g6', tone: 'red' },
      ],
      rememberSummary:
        'Al cerrar con f5 encierras al alfil de c8; no dudes en retomar axb3 abriendo la columna a y prepara la ruptura g4-g5.',
    },
  },

  // 4.5 Esquema Philidor (bo-philidor)
  // 0:e4 1:e5 2:Bc4 3:c6 4:d4 5:d5 6:exd5 7:cxd5 8:Bb5+ 9:Bd7 10:Bxd7+ 11:Nxd7 12:dxe5 13:Nxe5 14:Nf3 15:Nxf3+ 16:Qxf3 17:Nf6
  'bo-philidor': {
    plies: {
      4: {
        narracion:
          '3.d4! golpea inmediatamente el centro ante la lenta 2...c6: como el negro no ha desarrollado ninguna pieza, abrir el juego ahora castiga su retraso.',
        visualArrows: [{ from: 'd4', to: 'e5', brush: 'red' }],
        visualSquares: [{ square: 'd4', brush: 'green' }],
      },
      8: {
        narracion:
          '5.Ab5+ es la respuesta exacta a ...d5: evitas retroceder pasivamente y fuerzas el cambio de alfiles para dejar aislado el peón negro de d5.',
        visualArrows: [{ from: 'b5', to: 'e8', brush: 'red' }],
        visualSquares: [{ square: 'b5', brush: 'green' }],
        sidelines: [
          {
            id: 'bo-philidor-trap-nc6',
            kind: 'rival_alt',
            title: 'Desvío rival: 5...Cc6 deja un peón de d5 fácil de presionar',
            deviator: 'b',
            triggerSan: 'Nc6',
            replacesMainPly: false,
            verdict: 'imprecisa',
            whyTempting:
              'Cubrir de caballo evita cambiar alfiles, pero clava al caballo contra el rey en e8.',
            steps: [
              {
                san: 'Nf3',
                explanation:
                  '6.Cf3 añade presión sobre e5 y amenaza capturar el peón indefenso aprovechando la clavada.',
                arrows: [{ from: 'f3', to: 'e5', brush: 'red' }],
                highlightSquares: [{ square: 'f3', brush: 'green' }],
              },
              {
                san: 'e4',
                explanation:
                  'Si el negro avanza ...e4 tratando de ahuyentar el caballo, se debilita aún más d4 y d5.',
                arrows: [{ from: 'e4', to: 'f3', brush: 'yellow' }],
              },
              {
                san: 'Ne5',
                explanation:
                  '7.Ce5! acumula ataque mortal sobre el caballo clavado de c6 y prepara O-O o c4.',
                arrows: [{ from: 'e5', to: 'c6', brush: 'red' }],
                highlightSquares: [{ square: 'e5', brush: 'green' }],
              },
            ],
            memoryRule:
              'Si ante 5.Ab5+ el negro cubre con ...Cc6, ataca sin piedad la clavada con Cf3-Ce5.',
          },
        ],
      },
      12: {
        narracion:
          '7.dxe5 simplifica el centro y deja a las Negras con un peón aislado en d5 que será tu objetivo estratégico durante todo el medio juego.',
        visualArrows: [{ from: 'e5', to: 'f6', brush: 'yellow' }],
        visualSquares: [{ square: 'd5', brush: 'red' }],
        sidelines: [
          {
            id: 'bo-philidor-trap-nf3',
            kind: 'own_alt',
            title: 'Alternativa blanca: 7.Cf3 permite 7...dxe4 dejando tensión central',
            deviator: 'w',
            triggerSan: 'Nf3',
            replacesMainPly: true,
            verdict: 'buena',
            whyTempting:
              'Desarrollar antes de comer en e5 mantiene más piezas, aunque permite ...dxe4 o ...e4.',
            steps: [
              {
                san: 'e4',
                explanation:
                  'Las Negras avanzan ganando un tiempo sobre tu caballo de f3.',
                arrows: [{ from: 'e4', to: 'f3', brush: 'red' }],
              },
              {
                san: 'Ne5',
                explanation:
                  'Puedes saltar activo manteniendo presión central sobre c6 y f7.',
                arrows: [{ from: 'e5', to: 'f7', brush: 'red' }],
              },
              {
                san: 'Ngf6',
                explanation:
                  'Las Negras igualan cómodo; por eso 7.dxe5 suele ser más incisiva para fijar el aislado de d5.',
                arrows: [{ from: 'f6', to: 'd5', brush: 'green' }],
                highlightSquares: [{ square: 'd5', brush: 'yellow' }],
              },
            ],
            memoryRule:
              'Recuerda el patrón estructural: tras Ab5+ Ad7 Axd7+ ...Cxd7, captura dxe5 para fijar un peón aislado en d5.',
          },
        ],
      },
      16: {
        narracion:
          '9.Dxf3 coloca la dama en la gran diagonal mirando simultáneamente d5 y b7 mientras despejas la vía para O-O, Cc3 y Ag5 contra el aislado.',
        visualArrows: [
          { from: 'f3', to: 'd5', brush: 'red' },
          { from: 'f3', to: 'b7', brush: 'blue' },
        ],
        visualSquares: [{ square: 'f3', brush: 'green' }],
      },
    },
    planVisuals: {
      linkedPawnStructureLabel: 'Peón Aislado de Dama Negro (d5)',
      whiteArrows: [
        { from: 'e1', to: 'g1', brush: 'green' },
        { from: 'c1', to: 'g5', brush: 'red' },
      ],
      blackArrows: [
        { from: 'f8', to: 'e7', brush: 'yellow' },
        { from: 'e8', to: 'g8', brush: 'blue' },
      ],
      structureZones: [
        { square: 'd5', tone: 'red' },
        { square: 'd4', tone: 'green' },
      ],
      rememberSummary:
        'Contra la Philidor temprana (2...c6), abre el centro con d4, cambia alfiles con Ab5+ y asedia el peón aislado de d5.',
    },
  },

  // 4.6 Variante Boi (bo-boi)
  // 0:e4 1:e5 2:Bc4 3:Bc5 4:Qe2 5:Nf6 6:d3 7:Nc6 8:c3 9:O-O 10:Nf3 11:d6 12:Bb3 13:a6 14:Nbd2 15:Ba7 16:O-O 17:Be6
  'bo-boi': {
    plies: {
      4: {
        narracion:
          '3.De2 (Variante Boi) apunta a mantener una estructura elástica sin compromisos prematuros: apoya e4, prepara f4 o d3 y vigila la diagonal hacia h5/f7.',
        visualArrows: [{ from: 'e2', to: 'e4', brush: 'green' }],
        visualSquares: [{ square: 'e2', brush: 'green' }],
        sidelines: [
          {
            id: 'bo-boi-trap-d6',
            kind: 'own_alt',
            title: 'Celada táctica clásica: 3...d6 4.Axf7+?? no funciona aquí, usa 4.d3',
            deviator: 'b',
            triggerSan: 'd6',
            replacesMainPly: false,
            verdict: 'buena',
            whyTempting:
              'Un jugador impaciente recuerda trucos de mate y se lanza a sacrificar en f7 demasiado pronto.',
            steps: [
              {
                san: 'Bxf7+',
                explanation:
                  'Si entregas el alfil sin apoyo de caballo ni dama en f3, no hay mate tras ...Rxf7.',
                arrows: [{ from: 'f7', to: 'e8', brush: 'red' }],
              },
              {
                san: 'Kxf7',
                explanation:
                  'El rey negro simplemente captura el alfil y luego ...Cf6-...Tf8 encuentra refugio seguro.',
                arrows: [{ from: 'g8', to: 'f6', brush: 'blue' }],
              },
              {
                san: 'Qc4+',
                explanation:
                  'El jaque en c4 recupera el alfil? ¡No! basta 5...Ae6! defendiendo el rey y manteniendo la pieza de ventaja.',
                arrows: [{ from: 'c8', to: 'e6', brush: 'green' }],
                highlightSquares: [{ square: 'e6', brush: 'red' }],
              },
            ],
            memoryRule:
              'Tras 3.De2 construye con calma (c3, d3, Cf3, O-O); no busques sacrificios en f7 sin piezas de apoyo.',
          },
        ],
      },
      8: {
        narracion:
          '5.c3 reserva la casilla c2 para el alfil de c4 y frena cualquier salto incómodo ...Cd4 contra tu dama en e2.',
        visualArrows: [{ from: 'c3', to: 'd4', brush: 'green' }],
        visualSquares: [{ square: 'c3', brush: 'green' }],
      },
      12: {
        narracion:
          '7.Ab3 retira preventivamente el alfil antes de que ...Ca5 te obligue a entregar la pareja de alfiles, manteniendo viva la diagonal a2-g8.',
        visualArrows: [{ from: 'b3', to: 'f7', brush: 'blue' }],
        visualSquares: [{ square: 'b3', brush: 'green' }],
        sidelines: [
          {
            id: 'bo-boi-rival-d5',
            kind: 'rival_alt',
            title: 'Desvío rival: 7...d5 prematuro abre líneas hacia el rey negro',
            deviator: 'b',
            triggerSan: 'd5',
            replacesMainPly: false,
            verdict: 'imprecisa',
            whyTempting:
              'Golpear el centro parece igualar de inmediato, pero tu dama y tu alfil ya dominan e4 y d5.',
            steps: [
              {
                san: 'exd5',
                explanation:
                  'Capturas el peón dejando el centro abierto y atacando e5.',
                arrows: [{ from: 'e4', to: 'd5', brush: 'green' }],
              },
              {
                san: 'Nxd5',
                explanation:
                  'El caballo negro queda expuesto en d5 justo en la columna de tu dama.',
                arrows: [{ from: 'e2', to: 'e5', brush: 'yellow' }],
              },
              {
                san: 'Nxe5',
                explanation:
                  '8.Cxe5! aprovecha la clavada latente y gana un peón limpio.',
                arrows: [{ from: 'e5', to: 'c6', brush: 'red' }],
                highlightSquares: [{ square: 'e5', brush: 'green' }],
              },
            ],
            memoryRule:
              'En la Variante Boi vigila siempre la columna e: si el rival abre con ...d5 Cxd5, tu dama en e2 sostiene el golpe Cxe5.',
          },
        ],
      },
      16: {
        narracion:
          '9.O-O completa la maniobra italiana de la Boi: el rey queda resguardado en g1 detrás de f2-g2-h2 y ahora tus torres pueden pasar a e1 y d1 para iniciar el plan estratégico h3 + Cd2-f1-g3.',
        visualArrows: [
          { from: 'd2', to: 'f1', brush: 'blue' },
          { from: 'f1', to: 'e1', brush: 'blue' },
        ],
        visualSquares: [{ square: 'g1', brush: 'green' }],
      },
    },
    planVisuals: {
      linkedPawnStructureLabel: 'Estructura Italiana Maniobrera (c3-d3-e4)',
      whiteArrows: [
        { from: 'd2', to: 'f1', brush: 'blue' },
        { from: 'f1', to: 'e1', brush: 'green' },
      ],
      blackArrows: [
        { from: 'd6', to: 'd5', brush: 'yellow' },
        { from: 'c6', to: 'e7', brush: 'blue' },
      ],
      structureZones: [
        { square: 'd4', tone: 'green' },
        { square: 'f5', tone: 'blue' },
      ],
      rememberSummary:
        'La Boi es un Giuoco Pianissimo flexible: frena ...Cd4 con c3, salva el alfil en b3 y maniobra el caballo Cbd2-f1-g3.',
    },
  },
};
