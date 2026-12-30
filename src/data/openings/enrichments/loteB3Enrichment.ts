import type { RepertoireEnrichmentMap } from '../enrichmentLoader';

/**
 * Curated, non-generic explanations, 1:1 synchronized legal visuals,
 * verified inline traps/sidelines, and strategic planVisuals for Lote B3:
 * - Defensa Nimzoindia (`nimzo-indian`, 6 lines)
 * - Defensa Grünfeld (`grunfeld`, 6 lines)
 * - Defensa Benoni Moderna (`benoni`, 6 lines)
 * - Defensa Holandesa (`dutch`, 6 lines)
 * - Ataque Trompowsky (`trompowsky`, 6 lines)
 */

// ============================================================================
// 1. DEFENSA NIMZOINDIA (nimzo-indian)
// ============================================================================
export const NIMZO_INDIAN_ENRICHMENT: RepertoireEnrichmentMap = {
  // --------------------------------------------------------------------------
  // 1.1 Sistema Rubinstein (nimzo-rubinstein)
  // 1.d4 Nf6 2.c4 e6 3.Nc3 Bb4 4.e3 O-O 5.Bd3 d5 6.Nf3 c5 7.O-O dxc4 8.Bxc4 cxd4
  // --------------------------------------------------------------------------
  'nimzo-rubinstein': {
    plies: {
      5: {
        narracion:
          '3...Ab4 es el manifiesto de Nimzowitsch: en vez de pelear por el centro con peones, clavas al caballo de c3 para impedir 4.e4 y dejas lista la amenaza posicional de doblar los peones blancos en c3.',
        realThreat: 'Clava al caballo de c3 contra el rey en e1 y domina la casilla clave e4.',
        visualArrows: [
          { from: 'b4', to: 'c3', brush: 'red' },
          { from: 'b4', to: 'e1', brush: 'yellow' },
          { from: 'f6', to: 'e4', brush: 'green' },
        ],
        visualSquares: [
          { square: 'b4', brush: 'green' },
          { square: 'e4', brush: 'blue' },
        ],
        zoneSquares: [{ square: 'e4', tone: 'blue' }],
      },
      6: {
        narracion:
          'Con 4.e3 (Sistema Rubinstein), las Blancas renuncian a forzar el centro todavía: consolidan d4, liberan el alfil de f1 y aceptan que el alfil de c1 quede temporalmente detrás de la cadena a cambio de desarrollo limpio.',
        visualArrows: [
          { from: 'e3', to: 'd4', brush: 'yellow' },
          { from: 'f1', to: 'd3', brush: 'yellow' },
        ],
        visualSquares: [
          { square: 'e3', brush: 'yellow' },
          { square: 'c1', brush: 'red' },
        ],
      },
      7: {
        narracion:
          '4...O-O es una jugada de orden maestro: pones el rey a salvo ANTES de comprometer el centro con ...d5 o ...c5. Así quitas cualquier táctica sobre la diagonal a4-e8 y dejas la torre lista para la columna e.',
        visualArrows: [
          { from: 'b4', to: 'c3', brush: 'green' },
          { from: 'd7', to: 'd5', brush: 'blue' },
        ],
        visualSquares: [{ square: 'g8', brush: 'green' }],
        zoneSquares: [
          { square: 'f7', tone: 'green' },
          { square: 'g7', tone: 'green' },
          { square: 'h7', tone: 'green' },
        ],
      },
      8: {
        narracion:
          '5.Ad3 desarrolla el alfil a su diagonal más activa mirando a h7 y prepara Cge2 o Cf3. Precisamente ese alfil será el blanco de tu golpe diferido ...dxc4 para hacerle perder un tiempo.',
        visualArrows: [
          { from: 'd3', to: 'h7', brush: 'red' },
          { from: 'd3', to: 'e4', brush: 'yellow' },
        ],
        visualSquares: [
          { square: 'd3', brush: 'yellow' },
          { square: 'h7', brush: 'red' },
        ],
      },
      9: {
        narracion:
          'Ahora sí, con el rey ya seguro, 5...d5 reclama tu cuota del centro y frena e4. Mantienes la tensión contra c4 sin cambiar todavía: esperas a que el alfil de d3 ya haya movido para hacerle mover dos veces.',
        visualArrows: [
          { from: 'd5', to: 'c4', brush: 'green' },
          { from: 'd5', to: 'e4', brush: 'green' },
          { from: 'c7', to: 'c5', brush: 'blue' },
        ],
        visualSquares: [
          { square: 'd5', brush: 'green' },
          { square: 'e4', brush: 'blue' },
        ],
      },
      10: {
        narracion:
          '6.Cf3 desarrolla de forma clásica y evita que 6...c5 desestabilice d4 sin defensa. A diferencia de 6.Cge2, aquí las Blancas ya no pueden retomar en c3 con caballo si decides cambiar.',
        visualArrows: [
          { from: 'f3', to: 'd4', brush: 'yellow' },
          { from: 'f3', to: 'e5', brush: 'yellow' },
        ],
        visualSquares: [{ square: 'f3', brush: 'yellow' }],
        sidelines: [
          {
            id: 'nimzo-rub-premature-a3',
            kind: 'trap_punish',
            title: 'Error de orden rival: 6.a3? regala los peones doblados sin ganar e4',
            deviator: 'w',
            triggerSan: 'a3',
            replacesMainPly: true,
            verdict: 'imprecisa',
            whyTempting:
              'Muchos jugadores de club preguntan al alfil con a3 por puro reflejo, pero una vez que ya jugaste ...d5 y las Blancas jugaron e3, echar al alfil les deja con peones doblados en c3 sin poder montar el centro e4 de la Sämisch.',
            steps: [
              {
                san: 'Bxc3+',
                explanation:
                  '6...Axc3+ cobra el favor de inmediato: doblas los peones blancos de la columna c ahora que ya no tienen compensación central.',
                arrows: [
                  { from: 'c3', to: 'e1', brush: 'red' },
                  { from: 'c5', to: 'c4', brush: 'blue' },
                ],
                highlightSquares: [{ square: 'c3', brush: 'green' }],
              },
              {
                san: 'bxc3',
                explanation:
                  'Las Blancas deben recapturar con peón; sus peones en c3 y c4 quedan fijos y listos para ser atacados.',
                arrows: [{ from: 'd5', to: 'c4', brush: 'blue' }],
                highlightSquares: [
                  { square: 'c3', brush: 'red' },
                  { square: 'c4', brush: 'red' },
                ],
              },
              {
                san: 'dxc4',
                explanation:
                  '7...dxc4! hace perder un tiempo al alfil de d3 y deja la estructura blanca sin flexibilidad.',
                arrows: [
                  { from: 'c4', to: 'd3', brush: 'red' },
                  { from: 'c7', to: 'c5', brush: 'blue' },
                ],
                highlightSquares: [{ square: 'c4', brush: 'green' }],
              },
              {
                san: 'Bxc4',
                explanation:
                  'Tras 8...c5 las Negras golpean d4 con desarrollo fluido, rey seguro y objetivos claros en c3 y d4.',
                arrows: [{ from: 'c7', to: 'c5', brush: 'green' }],
                highlightSquares: [{ square: 'd4', brush: 'yellow' }],
              },
            ],
            memoryRule:
              'En la Rubinstein, si el blanco juega a3? después de e3 y ...d5, cambia siempre en c3 y toma en c4: le regalas peones doblados sin centro.',
          },
        ],
      },
      11: {
        narracion:
          '6...c5 es el golpe que define el sistema Karpov contra la Rubinstein: atacas la base d4 y preparas liquidar el centro para dejar a las Blancas con un peón de dama aislado que bloquearás desde d5.',
        realThreat: 'Presiona d4 y amenaza liquidar la estructura central blanca.',
        visualArrows: [
          { from: 'c5', to: 'd4', brush: 'red' },
          { from: 'd5', to: 'c4', brush: 'blue' },
        ],
        visualSquares: [
          { square: 'c5', brush: 'green' },
          { square: 'd4', brush: 'red' },
        ],
        sidelines: [
          {
            id: 'nimzo-rub-avoid-b6-early',
            kind: 'trap_avoid',
            title: 'No retrasar ...c5 con 6...b6?: pierdes la lucha por d4',
            deviator: 'b',
            triggerSan: 'b6',
            replacesMainPly: true,
            verdict: 'imprecisa',
            whyTempting:
              'Fianchettar pronto parece armonioso, pero sin la presión inmediata de ...c5 las Blancas cambian en d5 y dominan el centro cómodamente.',
            steps: [
              {
                san: 'cxd5',
                explanation:
                  '7.cxd5 aprovecha que no jugaste ...c5: te obliga a recapturar ...exd5 cerrando la diagonal del alfil que acabas de preparar en b7.',
                arrows: [{ from: 'd5', to: 'e6', brush: 'red' }],
                highlightSquares: [{ square: 'd5', brush: 'red' }],
              },
              {
                san: 'exd5',
                explanation:
                  'El peón en d5 bloquea la futura diagonal a8-h1 de tu propio alfil de b7.',
                arrows: [{ from: 'c8', to: 'b7', brush: 'yellow' }],
                highlightSquares: [{ square: 'd5', brush: 'yellow' }],
              },
              {
                san: 'O-O',
                explanation:
                  'Las Blancas enrocan con ventaja de espacio y planes cómodos de Ce5 y f4, mientras tu alfil de b7 choca contra el muro de d5.',
                arrows: [
                  { from: 'f3', to: 'e5', brush: 'red' },
                  { from: 'd3', to: 'h7', brush: 'red' },
                ],
                highlightSquares: [{ square: 'e5', brush: 'red' }],
              },
            ],
            memoryRule:
              'En la Rubinstein juega siempre 6...c5 ANTES de ...b6 para que cxd5 nunca tape tu diagonal a8-h1.',
          },
        ],
      },
      13: {
        narracion:
          '¡Timing quirúrgico! Esperaste a 7.O-O para jugar 7...dxc4, obligando al alfil de d3 a mover por segunda vez mientras abres líneas y preparas la transformación al peón aislado.',
        visualArrows: [
          { from: 'c4', to: 'd3', brush: 'red' },
          { from: 'c5', to: 'd4', brush: 'blue' },
        ],
        visualSquares: [{ square: 'c4', brush: 'green' }],
      },
      15: {
        narracion:
          '8...cxd4 remata la obra estratégica: tras 9.exd4 las Blancas quedan con un peón aislado en d4. No has ganado material, pero has creado una debilidad fija y el trono eterno de bloqueo en d5 para tus piezas.',
        visualArrows: [
          { from: 'd4', to: 'c3', brush: 'red' },
          { from: 'b7', to: 'b6', brush: 'blue' },
        ],
        visualSquares: [
          { square: 'd4', brush: 'red' },
          { square: 'd5', brush: 'green' },
        ],
        zoneSquares: [
          { square: 'd5', tone: 'green' },
          { square: 'd4', tone: 'red' },
        ],
      },
    },
    planVisuals: {
      structureZones: [
        { square: 'd5', tone: 'green' },
        { square: 'd4', tone: 'red' },
        { square: 'c5', tone: 'blue' },
      ],
      structureHighlights: [
        { square: 'd4', brush: 'red' },
        { square: 'd5', brush: 'green' },
      ],
      structureArrows: [
        { from: 'e3', to: 'd4', brush: 'yellow' },
        { from: 'b7', to: 'b6', brush: 'green' },
      ],
      whiteArrows: [
        { from: 'f3', to: 'e5', brush: 'yellow' },
        { from: 'c4', to: 'b3', brush: 'blue' },
      ],
      whiteZones: [
        { square: 'e5', tone: 'yellow' },
        { square: 'h7', tone: 'red' },
      ],
      blackArrows: [
        { from: 'b7', to: 'b6', brush: 'green' },
        { from: 'b8', to: 'c6', brush: 'green' },
        { from: 'f6', to: 'd5', brush: 'blue' },
      ],
      blackZones: [
        { square: 'd5', tone: 'green' },
        { square: 'b7', tone: 'blue' },
      ],
      linkedPawnStructureLabel: 'Peón de dama aislado blanco (d4) bloqueado desde d5',
      rememberSummary:
        'Contra la Rubinstein (4.e3): enroca primero, luego ...d5, ...c5, ...dxc4 (haciendo perder tiempo a Ad3) y ...cxd4 para aislar d4, fianchettar ...Ab7 y bloquear d5.',
    },
  },

  // --------------------------------------------------------------------------
  // 1.2 Variante Clásica (nimzo-classical)
  // 1.d4 Nf6 2.c4 e6 3.Nc3 Bb4 4.Qc2 O-O 5.a3 Bxc3+ 6.Qxc3 b6 7.Bg5 Bb7 8.e3 d6
  // --------------------------------------------------------------------------
  'nimzo-classical': {
    plies: {
      6: {
        narracion:
          '4.Dc2 (Variante Clásica o Capablanca) defiende c3 con la dama para evitar peones doblados y conquistar la pareja de alfiles. El precio que pagan las Blancas son tiempos de desarrollo con la dama.',
        visualArrows: [
          { from: 'c2', to: 'c3', brush: 'yellow' },
          { from: 'c2', to: 'e4', brush: 'yellow' },
        ],
        visualSquares: [
          { square: 'c2', brush: 'yellow' },
          { square: 'c3', brush: 'yellow' },
        ],
      },
      7: {
        narracion:
          '4...O-O es sangre fría: NO cambies en c3 por reflejo cuando todavía nadie te ha preguntado. Enrocas primero, aseguras al rey y obligas a las Blancas a gastar otro tiempo con 5.a3 si quieren tu alfil.',
        visualArrows: [
          { from: 'b4', to: 'c3', brush: 'green' },
          { from: 'f6', to: 'e4', brush: 'green' },
        ],
        visualSquares: [{ square: 'g8', brush: 'green' }],
        sidelines: [
          {
            id: 'nimzo-class-avoid-instant-bxc3',
            kind: 'trap_avoid',
            title: 'Evitar 4...Axc3+? sin provocar a3: regalas un tiempo entero',
            deviator: 'b',
            triggerSan: 'Bxc3+',
            replacesMainPly: true,
            verdict: 'imprecisa',
            whyTempting:
              'Parece igual que la línea principal, pero cambiar sin forzar a3 ahorra a las Blancas un tiempo valioso que invierten al instante en dominar e4.',
            steps: [
              {
                san: 'Qxc3',
                explanation:
                  'Las Blancas retoman con la dama sin haber gastado jugada en a3, listas para jugar e4 o Cf3 con un tiempo limpio de regalo.',
                arrows: [
                  { from: 'c3', to: 'g7', brush: 'red' },
                  { from: 'e2', to: 'e4', brush: 'red' },
                ],
                highlightSquares: [{ square: 'c3', brush: 'red' }],
              },
              {
                san: 'b6',
                explanation:
                  'Intentas el mismo fianchetto ...b6-...Ab7 para frenar e4, pero ahora vas un tiempo por detrás.',
                arrows: [{ from: 'c8', to: 'b7', brush: 'yellow' }],
              },
              {
                san: 'f3',
                explanation:
                  '5.f3! prepara e4 imparable con la pareja de alfiles y desarrollo adelantado; con 4...O-O y esperando a3 eso no funciona igual.',
                arrows: [
                  { from: 'f3', to: 'e4', brush: 'red' },
                  { from: 'e2', to: 'e4', brush: 'red' },
                ],
                highlightSquares: [{ square: 'e4', brush: 'red' }],
              },
            ],
            memoryRule:
              'Contra 4.Dc2 nunca cambies en c3 por reflejo: enroca primero y obliga a las Blancas a pagar el peaje de 5.a3.',
          },
        ],
      },
      8: {
        narracion:
          '5.a3 exige al alfil definirse. Ahora sí has cobrado el peaje en tiempos: las Blancas han movido dama y peón a mientras tu rey ya descansa en g8.',
        visualArrows: [{ from: 'a3', to: 'b4', brush: 'red' }],
        visualSquares: [{ square: 'a3', brush: 'yellow' }],
        sidelines: [
          {
            id: 'nimzo-class-punish-early-e4',
            kind: 'rival_alt',
            title: 'Desvío ambicioso: 5.e4 directo sin a3 se castiga con 5...d5!',
            deviator: 'w',
            triggerSan: 'e4',
            replacesMainPly: true,
            verdict: 'buena',
            whyTempting:
              'Si las Blancas omiten a3 para ocupar todo el centro de golpe con 5.e4, el rey blanco sigue en e1 y tu contraataque central explota la clavada.',
            steps: [
              {
                san: 'd5',
                explanation:
                  '5...d5! golpea el centro en el acto aprovechando que tu rey ya enrocó y el caballo de c3 sigue clavado.',
                arrows: [
                  { from: 'd5', to: 'e4', brush: 'red' },
                  { from: 'b4', to: 'c3', brush: 'green' },
                ],
                highlightSquares: [{ square: 'd5', brush: 'green' }],
              },
              {
                san: 'e5',
                explanation:
                  'Si cierran con 6.e5 buscando echar tu caballo, el salto a e4 activa todas tus piezas.',
                arrows: [{ from: 'e5', to: 'f6', brush: 'yellow' }],
              },
              {
                san: 'Ne4',
                explanation:
                  '6...Ce4! se instala en la casilla soñada de la Nimzoindia atacando c3 y preparando ...c5 para volar la base d4.',
                arrows: [
                  { from: 'e4', to: 'c3', brush: 'red' },
                  { from: 'c7', to: 'c5', brush: 'blue' },
                ],
                highlightSquares: [{ square: 'e4', brush: 'green' }],
              },
            ],
            memoryRule:
              'Si contra 4.Dc2 O-O las Blancas se lanzan con 5.e4 sin jugar a3, golpea de inmediato con 5...d5! y salta a e4.',
          },
        ],
      },
      9: {
        narracion:
          '5...Axc3+ entrega la pareja de alfiles a cambio de ventaja de desarrollo y control de las casillas negras. La dama blanca en c3 quedará expuesta a futuros ataques con ...Ce4 o ...c5.',
        visualArrows: [{ from: 'c3', to: 'e1', brush: 'red' }],
        visualSquares: [{ square: 'c3', brush: 'green' }],
      },
      11: {
        narracion:
          '6...b6 inaugura el plan de casillas claras: en cuanto tu alfil aterrice en b7, apuntará como un láser sobre e4 y sobre el futuro enroque blanco en g2.',
        visualArrows: [
          { from: 'c8', to: 'b7', brush: 'blue' },
          { from: 'f6', to: 'e4', brush: 'green' },
        ],
        visualSquares: [
          { square: 'b6', brush: 'green' },
          { square: 'b7', brush: 'blue' },
        ],
      },
      12: {
        narracion:
          '7.Ag5 intenta clavar tu caballo de f6 para recuperar el control de e4. Mantén la calma: tu rey está seguro y luego podrás elegir entre ...h6 o ...d6 + ...Cbd7 sin debilitar tu enroque.',
        realThreat: 'Clava el caballo de f6 contra la dama de d8.',
        visualArrows: [{ from: 'g5', to: 'd8', brush: 'red' }],
        visualSquares: [{ square: 'g5', brush: 'yellow' }],
      },
      13: {
        narracion:
          '7...Ab7 corona el fianchetto: el nuevo alfil controla e4 a distancia y neutraliza la ambición blanca de abrir el centro para su pareja de alfiles.',
        visualArrows: [
          { from: 'b7', to: 'e4', brush: 'green' },
          { from: 'b7', to: 'g2', brush: 'blue' },
        ],
        visualSquares: [
          { square: 'b7', brush: 'green' },
          { square: 'e4', brush: 'blue' },
        ],
        zoneSquares: [{ square: 'e4', tone: 'green' }],
      },
      15: {
        narracion:
          '8...d6 sella las casillas negras centrales (e5 y c5) y prepara ...Cbd7, ...De7 y ...c5 o ...h6. La pareja de alfiles blanca carece de diagonales abiertas mientras tú ya dominas el ritmo.',
        visualArrows: [
          { from: 'd6', to: 'e5', brush: 'green' },
          { from: 'b8', to: 'd7', brush: 'blue' },
          { from: 'c7', to: 'c5', brush: 'blue' },
        ],
        visualSquares: [
          { square: 'd6', brush: 'green' },
          { square: 'e5', brush: 'blue' },
        ],
      },
    },
    planVisuals: {
      structureZones: [
        { square: 'e4', tone: 'green' },
        { square: 'd6', tone: 'green' },
        { square: 'e6', tone: 'green' },
        { square: 'd4', tone: 'yellow' },
      ],
      structureHighlights: [
        { square: 'e4', brush: 'green' },
        { square: 'b7', brush: 'green' },
      ],
      structureArrows: [
        { from: 'b7', to: 'e4', brush: 'green' },
        { from: 'c7', to: 'c5', brush: 'blue' },
      ],
      whiteArrows: [
        { from: 'f2', to: 'f3', brush: 'yellow' },
        { from: 'g5', to: 'f6', brush: 'red' },
      ],
      whiteZones: [
        { square: 'e4', tone: 'yellow' },
        { square: 'f6', tone: 'red' },
      ],
      blackArrows: [
        { from: 'b8', to: 'd7', brush: 'green' },
        { from: 'h7', to: 'h6', brush: 'blue' },
        { from: 'c7', to: 'c5', brush: 'blue' },
      ],
      blackZones: [
        { square: 'e4', tone: 'green' },
        { square: 'c5', tone: 'blue' },
      ],
      linkedPawnStructureLabel: 'Bloqueo negro de casillas claras (...b6, ...Ab7, ...d6) vs pareja de alfiles',
      rememberSummary:
        'Contra 4.Dc2 enroca primero, espera 5.a3 antes de tomar en c3 y cobra tus tiempos de desarrollo con ...b6, ...Ab7, ...d6 y ...Cbd7/...c5 controlando e4.',
    },
  },

  // --------------------------------------------------------------------------
  // 1.3 Variante Kasparov / Fianchetto (nimzo-kasparov)
  // 1.d4 Nf6 2.c4 e6 3.Nc3 Bb4 4.Nf3 c5 5.g3 cxd4 6.Nxd4 O-O 7.Bg2 d5 8.cxd5 Nxd5
  // --------------------------------------------------------------------------
  'nimzo-kasparov': {
    plies: {
      6: {
        narracion:
          '4.Cf3 (Variante Kasparov) evita comprometer la estructura todavía y prepara el fianchetto g3-Ag2 para presionar la gran diagonal y tu flanco de dama.',
        visualArrows: [
          { from: 'f3', to: 'd4', brush: 'yellow' },
          { from: 'g2', to: 'g3', brush: 'yellow' },
        ],
        visualSquares: [{ square: 'f3', brush: 'yellow' }],
      },
      7: {
        narracion:
          '4...c5! es el golpe energético que desbarata el plan cómodo blanco: atacas d4 al instante. Si el rival se tienta con 5.dxc5?, doblas sus peones en c3 y recuperas c5 con ganancia de tiempos.',
        realThreat: 'Presiona d4 y prepara abrir el centro antes de que el alfil blanco llegue a g2.',
        visualArrows: [
          { from: 'c5', to: 'd4', brush: 'red' },
          { from: 'b4', to: 'c3', brush: 'green' },
        ],
        visualSquares: [
          { square: 'c5', brush: 'green' },
          { square: 'd4', brush: 'red' },
        ],
      },
      8: {
        narracion:
          '5.g3 acepta la tensión en d4 y prepara Ag2. Es la respuesta más sólida, porque capturar 5.dxc5? cae en la celada más frecuente de partidas rápidas contra la Nimzoindia.',
        visualArrows: [{ from: 'f1', to: 'g2', brush: 'yellow' }],
        visualSquares: [{ square: 'g3', brush: 'yellow' }],
        sidelines: [
          {
            id: 'nimzo-kasp-trap-dxc5',
            kind: 'trap_punish',
            title: 'Trampa clásica de bullet: 5.dxc5? arruina la estructura blanca',
            deviator: 'w',
            triggerSan: 'dxc5',
            replacesMainPly: true,
            verdict: 'imprecisa',
            whyTempting:
              'Tomar en c5 parece ganar un peón gratis y abrir la columna d, pero la clavada en b4 hace que las Negras destrocen los peones blancos y recuperen c5 con iniciativa.',
            steps: [
              {
                san: 'Bxc3+',
                explanation:
                  '5...Axc3+! dobla primero los peones blancos en c3 y deja c5 completamente aislado.',
                arrows: [{ from: 'c3', to: 'e1', brush: 'red' }],
                highlightSquares: [{ square: 'c3', brush: 'green' }],
              },
              {
                san: 'bxc3',
                explanation:
                  'Ahora las Blancas tienen tres peones débiles en la columna c y a2 aislado.',
                arrows: [{ from: 'd8', to: 'a5', brush: 'blue' }],
                highlightSquares: [
                  { square: 'c3', brush: 'red' },
                  { square: 'c5', brush: 'red' },
                ],
              },
              {
                san: 'Qa5',
                explanation:
                  '6...Da5! ataca simultáneamente los peones débiles de c3 y c5; uno cae sin compensación y tu estructura queda intacta.',
                arrows: [
                  { from: 'a5', to: 'c3', brush: 'red' },
                  { from: 'a5', to: 'c5', brush: 'red' },
                ],
                highlightSquares: [
                  { square: 'a5', brush: 'green' },
                  { square: 'c3', brush: 'red' },
                ],
              },
            ],
            memoryRule:
              'Si contra 4.Cf3 c5 las Blancas comen 5.dxc5?, castiga siempre con 5...Axc3+ 6.bxc3 Da5! atacando c3 y c5 a la vez.',
          },
          {
            id: 'nimzo-kasp-trap-d5-early',
            kind: 'trap_punish',
            title: 'Empuje prematuro 5.d5?: el caballo salta a e4 y c3 cruje',
            deviator: 'w',
            triggerSan: 'd5',
            replacesMainPly: true,
            verdict: 'imprecisa',
            whyTempting:
              'Cerrar con 5.d5 parece ganar espacio tipo Benoni, pero con el caballo de c3 clavado y sin e3 jugado, las Negras explotan la diagonal a5-e1.',
            steps: [
              {
                san: 'Ne4',
                explanation:
                  '5...Ce4! ataca de inmediato al caballo clavado de c3 aprovechando que las Blancas no consolidaron su centro.',
                arrows: [
                  { from: 'e4', to: 'c3', brush: 'red' },
                  { from: 'b4', to: 'c3', brush: 'red' },
                ],
                highlightSquares: [{ square: 'e4', brush: 'green' }],
              },
              {
                san: 'Bd2',
                explanation:
                  'Las Blancas deben defender c3 pasivamente con Ad2 o Dc2 perdiendo coordinación.',
                arrows: [{ from: 'd2', to: 'c3', brush: 'yellow' }],
              },
              {
                san: 'Nxd2',
                explanation:
                  '6...Cxd2 cobra la pareja de alfiles y tras 7.Dxd2 exd5 las Negras quedan con posición abierta, dos alfiles y cero debilidades.',
                arrows: [
                  { from: 'e6', to: 'd5', brush: 'blue' },
                  { from: 'b4', to: 'c3', brush: 'green' },
                ],
                highlightSquares: [{ square: 'd2', brush: 'green' }],
              },
            ],
            memoryRule:
              'Si las Blancas empujan 5.d5? sin proteger c3, salta 5...Ce4! presionando la clavada y ganando la pareja de alfiles.',
          },
        ],
      },
      9: {
        narracion:
          '5...cxd4 desvía al caballo de f3 hacia d4 (alejándolo de e5) y despeja el escenario para tu gran ruptura central ...d5 antes de que el alfil de g2 entre en acción.',
        visualArrows: [{ from: 'f3', to: 'd4', brush: 'yellow' }],
        visualSquares: [{ square: 'd4', brush: 'green' }],
      },
      11: {
        narracion:
          '6...O-O pone a tu rey en seguridad absoluta antes de volar el centro con ...d5. Cuando abras las columnas centrales en la siguiente jugada, tu rey ya estará protegido mientras el rey blanco sigue en e1.',
        visualArrows: [{ from: 'd7', to: 'd5', brush: 'blue' }],
        visualSquares: [{ square: 'g8', brush: 'green' }],
      },
      13: {
        narracion:
          '7...d5! golpea el corazón del tablero en el instante exacto: tu rey está enrocado, el rey blanco no, y cuestionas tanto c4 como el caballo centralizado de d4.',
        realThreat: 'Ataca c4 y amenaza ...e5 echando al caballo blanco del centro.',
        visualArrows: [
          { from: 'd5', to: 'c4', brush: 'red' },
          { from: 'e6', to: 'e5', brush: 'blue' },
        ],
        visualSquares: [
          { square: 'd5', brush: 'green' },
          { square: 'c4', brush: 'red' },
        ],
      },
      15: {
        narracion:
          '8...Cxd5 planta tu caballo en el trono central de la Nimzoindia amenazando ...Cxc3 doblando peones y dejando lista la salida activa ...Da5 o ...Cc6 con desarrollo superior.',
        realThreat: 'Amenaza 9...Cxc3 10.bxc3 Axc3+ ganando la torre de a1 si las Blancas se duermen.',
        visualArrows: [
          { from: 'd5', to: 'c3', brush: 'red' },
          { from: 'b4', to: 'c3', brush: 'red' },
          { from: 'd8', to: 'a5', brush: 'blue' },
        ],
        visualSquares: [
          { square: 'd5', brush: 'green' },
          { square: 'c3', brush: 'red' },
        ],
        zoneSquares: [{ square: 'd5', tone: 'green' }],
      },
    },
    planVisuals: {
      structureZones: [
        { square: 'd5', tone: 'green' },
        { square: 'c3', tone: 'red' },
        { square: 'e5', tone: 'blue' },
      ],
      structureHighlights: [
        { square: 'd5', brush: 'green' },
        { square: 'c3', brush: 'red' },
      ],
      structureArrows: [
        { from: 'd5', to: 'c3', brush: 'red' },
        { from: 'b4', to: 'c3', brush: 'green' },
      ],
      whiteArrows: [
        { from: 'c1', to: 'd2', brush: 'yellow' },
        { from: 'e1', to: 'g1', brush: 'yellow' },
      ],
      whiteZones: [
        { square: 'g2', tone: 'yellow' },
        { square: 'c1', tone: 'yellow' },
      ],
      blackArrows: [
        { from: 'b8', to: 'c6', brush: 'green' },
        { from: 'd8', to: 'a5', brush: 'blue' },
      ],
      blackZones: [
        { square: 'd5', tone: 'green' },
        { square: 'c4', tone: 'blue' },
      ],
      linkedPawnStructureLabel: 'Centro abierto con caballo dominante en d5 y presión en c3',
      rememberSummary:
        'Contra 4.Cf3 golpea ya con 4...c5!, cambia ...cxd4, enroca y lanza 7...d5! para instalar tu caballo en el trono de d5 atacando c3.',
    },
  },

  // --------------------------------------------------------------------------
  // 1.4 Sistema Hübner (nimzo-hubner)
  // 1.d4 Nf6 2.c4 e6 3.Nc3 Bb4 4.e3 c5 5.Bd3 Nc6 6.Nf3 Bxc3+ 7.bxc3 d6 8.e4 e5
  // --------------------------------------------------------------------------
  'nimzo-hubner': {
    plies: {
      7: {
        narracion:
          '4...c5 inicia la Muralla de Hübner: en vez de jugar ...d5, fijas el peón de c4 y te preparas para doblar los peones blancos en c3 y sellar todo el centro en casillas oscuras.',
        visualArrows: [
          { from: 'c5', to: 'd4', brush: 'green' },
          { from: 'b4', to: 'c3', brush: 'blue' },
        ],
        visualSquares: [
          { square: 'c5', brush: 'green' },
          { square: 'c4', brush: 'yellow' },
        ],
      },
      9: {
        narracion:
          '5...Cc6 aumenta la presión sobre d4 para que las Blancas definan su flanco de rey (Cf3 o Cge2). Todavía NO enrocas: en el Hübner el rey negro espera a ver si el blanco abre la columna f.',
        visualArrows: [
          { from: 'c6', to: 'd4', brush: 'red' },
          { from: 'c6', to: 'e5', brush: 'green' },
        ],
        visualSquares: [
          { square: 'c6', brush: 'green' },
          { square: 'd4', brush: 'red' },
        ],
        sidelines: [
          {
            id: 'nimzo-hub-punish-a3',
            kind: 'trap_punish',
            title: 'Desvío rival: 6.a3? en vez de Cf3 desperdicia un tiempo clave',
            deviator: 'w',
            triggerSan: 'a3',
            replacesMainPly: false,
            verdict: 'imprecisa',
            whyTempting:
              'Las Blancas intentan ahorrar el cambio en condiciones cómodas, pero tú YA ibas a cambiar en c3 de todas formas: 6.a3 simplemente te regala una jugada gratis.',
            steps: [
              {
                san: 'Bxc3+',
                explanation:
                  '6...Axc3+ dobla los peones blancos justo como querías, ahora con el peón de a3 sin utilidad real.',
                arrows: [{ from: 'c3', to: 'e1', brush: 'red' }],
                highlightSquares: [{ square: 'c3', brush: 'green' }],
              },
              {
                san: 'bxc3',
                explanation:
                  'Los peones de c3 y c4 quedan fijos y el peón de c4 será tu objetivo permanente.',
                arrows: [{ from: 'd7', to: 'd6', brush: 'blue' }],
                highlightSquares: [{ square: 'c4', brush: 'red' }],
              },
              {
                san: 'd6',
                explanation:
                  '7...d6 prepara ...e5 sellando el centro y luego ...b6-...Aa6-...Ca5 contra c4 con un tiempo limpio de ventaja.',
                arrows: [
                  { from: 'e6', to: 'e5', brush: 'blue' },
                  { from: 'b7', to: 'b6', brush: 'blue' },
                ],
                highlightSquares: [{ square: 'd6', brush: 'green' }],
              },
            ],
            memoryRule:
              'En el Hübner, si las Blancas gastan un tiempo en a3?, acepta encantado con ...Axc3+, ...d6 y ...e5: te regalan un tiempo para cercar c4.',
          },
        ],
      },
      11: {
        narracion:
          '6...Axc3+ es el corazón estratégico del Sistema Hübner: cedes la pareja de alfiles a cambio de peones doblados permanentes en la columna c y un centro cerrado donde los alfiles blancos no respiran.',
        visualArrows: [
          { from: 'c3', to: 'e1', brush: 'red' },
          { from: 'd7', to: 'd6', brush: 'blue' },
        ],
        visualSquares: [
          { square: 'c3', brush: 'green' },
          { square: 'c4', brush: 'red' },
        ],
        sidelines: [
          {
            id: 'nimzo-hub-avoid-early-o-o',
            kind: 'trap_avoid',
            title: 'Evitar 6...d5? aquí: pierdes el bloqueo y activas los alfiles blancos',
            deviator: 'b',
            triggerSan: 'd5',
            replacesMainPly: true,
            verdict: 'imprecisa',
            whyTempting:
              'Golpear el centro con ...d5 parece natural, pero tras 7.cxd5 exd5 8.dxc5! el centro se abre y la pareja de alfiles blanca cobra vida.',
            steps: [
              {
                san: 'cxd5',
                explanation:
                  '7.cxd5 obliga a abrir líneas centrales justo cuando tu alfil de b4 aún no ha fijado la debilidad en c4.',
                arrows: [{ from: 'd5', to: 'e6', brush: 'red' }],
                highlightSquares: [{ square: 'd5', brush: 'red' }],
              },
              {
                san: 'exd5',
                explanation:
                  'El peón de c5 queda sin defensa de peón y la columna c y la diagonal a3-f8 quedan vulnerables.',
                arrows: [{ from: 'd4', to: 'c5', brush: 'red' }],
              },
              {
                san: 'O-O',
                explanation:
                  'Las Blancas enrocan con estructura sana (sin peones doblados!) y fuerte iniciativa sobre d5 y el flanco de rey.',
                arrows: [
                  { from: 'd3', to: 'h7', brush: 'red' },
                  { from: 'd4', to: 'c5', brush: 'red' },
                ],
                highlightSquares: [{ square: 'g1', brush: 'red' }],
              },
            ],
            memoryRule:
              'En el Hübner (tras 4...c5 y 5...Cc6), juega 6...Axc3+ seguido de ...d6 y ...e5: nunca abras el centro con ...d5 antes de fijar los doblados.',
          },
        ],
      },
      13: {
        narracion:
          '7...d6 fija el peón de c5, controla e5 y construye el primer ladrillo de la muralla de casillas oscuras. Observa que tus peones en c5 y d6 ya dejan al alfil blanco de d3 mirando una pared.',
        visualArrows: [
          { from: 'd6', to: 'e5', brush: 'green' },
          { from: 'e6', to: 'e5', brush: 'blue' },
        ],
        visualSquares: [
          { square: 'd6', brush: 'green' },
          { square: 'c5', brush: 'green' },
        ],
      },
      14: {
        narracion:
          '8.e4 busca justificar los peones doblados ganando espacio central y amenazando e5 o d5. Es el momento clave para frenar en seco esa avalancha.',
        realThreat: 'Amenaza 9.e5 abriendo diagonales para su pareja de alfiles.',
        visualArrows: [
          { from: 'e4', to: 'e5', brush: 'red' },
          { from: 'e4', to: 'd5', brush: 'yellow' },
        ],
        visualSquares: [{ square: 'e4', brush: 'yellow' }],
      },
      15: {
        narracion:
          '8...e5! sella la Muralla de Hübner: paralizas e4-e5, dejas al alfil de d3 chocando contra granito y mantienes el rey flexible (si 9.d5 Ce7, el centro queda cerrado y tu rey puede esperar o enrocar según el ritmo de f4).',
        visualArrows: [
          { from: 'e5', to: 'd4', brush: 'green' },
          { from: 'c6', to: 'e7', brush: 'blue' },
          { from: 'b7', to: 'b6', brush: 'blue' },
        ],
        visualSquares: [
          { square: 'e5', brush: 'green' },
          { square: 'c4', brush: 'red' },
        ],
        zoneSquares: [
          { square: 'c5', tone: 'green' },
          { square: 'd6', tone: 'green' },
          { square: 'e5', tone: 'green' },
          { square: 'c4', tone: 'red' },
        ],
      },
    },
    planVisuals: {
      structureZones: [
        { square: 'c5', tone: 'green' },
        { square: 'd6', tone: 'green' },
        { square: 'e5', tone: 'green' },
        { square: 'c4', tone: 'red' },
        { square: 'c3', tone: 'red' },
      ],
      structureHighlights: [
        { square: 'c4', brush: 'red' },
        { square: 'e5', brush: 'green' },
      ],
      structureArrows: [
        { from: 'e5', to: 'd4', brush: 'green' },
        { from: 'd4', to: 'd5', brush: 'yellow' },
      ],
      whiteArrows: [
        { from: 'd4', to: 'd5', brush: 'yellow' },
        { from: 'e1', to: 'g1', brush: 'yellow' },
      ],
      whiteZones: [
        { square: 'f4', tone: 'yellow' },
        { square: 'a3', tone: 'yellow' },
      ],
      blackArrows: [
        { from: 'b7', to: 'b6', brush: 'green' },
        { from: 'c6', to: 'a5', brush: 'blue' },
        { from: 'c8', to: 'a6', brush: 'blue' },
      ],
      blackZones: [
        { square: 'c4', tone: 'red' },
        { square: 'a5', tone: 'green' },
      ],
      linkedPawnStructureLabel: 'Muralla Hübner (c5-d6-e5) bloqueando peones doblados c3/c4',
      rememberSummary:
        'En el Hübner: 4...c5, 5...Cc6, 6...Axc3+, 7...d6 y 8...e5! cierran el centro dejando sin diagonales a la pareja de alfiles; luego cerca c4 con ...b6, ...Aa6 y ...Ca5.',
    },
  },

  // --------------------------------------------------------------------------
  // 1.5 Variante Sämisch (nimzo-samisch)
  // 1.d4 Nf6 2.c4 e6 3.Nc3 Bb4 4.a3 Bxc3+ 5.bxc3 c5 6.e3 Nc6 7.Bd3 O-O 8.Ne2 b6
  // --------------------------------------------------------------------------
  'nimzo-samisch': {
    plies: {
      6: {
        narracion:
          '4.a3 (Variante Sämisch) es el reto más directo: las Blancas aceptan doblarse los peones desde la jugada 4 para ganar la pareja de alfiles y montar una apisonadora central con f3 y e4.',
        visualArrows: [
          { from: 'a3', to: 'b4', brush: 'red' },
          { from: 'e2', to: 'e4', brush: 'yellow' },
        ],
        visualSquares: [{ square: 'a3', brush: 'yellow' }],
      },
      7: {
        narracion:
          '4...Axc3+ acepta el trato de inmediato: el alfil no tiene por qué retroceder cuando puede infligir un daño estructural permanente en la columna c.',
        visualArrows: [{ from: 'c3', to: 'e1', brush: 'red' }],
        visualSquares: [{ square: 'c3', brush: 'green' }],
      },
      9: {
        narracion:
          '5...c5! es la jugada más importante contra la Sämisch: inmoviliza el peón doblado de c4 impidiendo c4-c5 y te asegura un objetivo fijo para el resto de la partida. Jamás regales la tensión con ...cxd4.',
        visualArrows: [
          { from: 'c5', to: 'd4', brush: 'green' },
          { from: 'b8', to: 'c6', brush: 'blue' },
        ],
        visualSquares: [
          { square: 'c5', brush: 'green' },
          { square: 'c4', brush: 'red' },
        ],
        zoneSquares: [{ square: 'c4', tone: 'red' }],
        sidelines: [
          {
            id: 'nimzo-sam-avoid-d6',
            kind: 'trap_avoid',
            title: 'Evitar la pasiva 5...d6?: dejas construir f3-e4-f4 sin presión en d4',
            deviator: 'b',
            triggerSan: 'd6',
            replacesMainPly: true,
            verdict: 'imprecisa',
            whyTempting:
              'Jugar ...d6 y ...e5 parece sólido, pero sin ...c5 fijando c4 las Blancas levantan f3 y e4 sin ninguna contrapresión sobre su flanco de dama.',
            steps: [
              {
                san: 'f3',
                explanation:
                  '6.f3 prepara e4 de inmediato porque no hay peón negro en c5 presionando d4 ni fijando c4.',
                arrows: [
                  { from: 'f3', to: 'e4', brush: 'red' },
                  { from: 'e2', to: 'e4', brush: 'red' },
                ],
                highlightSquares: [{ square: 'e4', brush: 'red' }],
              },
              {
                san: 'e5',
                explanation:
                  'Aunque frenes el centro con ...e5, las Blancas conservan c4 móvil y toda la pareja de alfiles libre.',
                arrows: [{ from: 'e5', to: 'd4', brush: 'yellow' }],
              },
              {
                san: 'e4',
                explanation:
                  'Tras 7.e4 las Blancas disfrutan de centro completo, pareja de alfiles y planes libres de c5 o f4.',
                arrows: [
                  { from: 'c4', to: 'c5', brush: 'red' },
                  { from: 'f1', to: 'd3', brush: 'red' },
                ],
                highlightSquares: [{ square: 'e4', brush: 'red' }],
              },
            ],
            memoryRule:
              'Contra la Sämisch (4.a3 Axc3+ 5.bxc3), fija SIEMPRE el peón de c4 con 5...c5 antes de cualquier otra cosa.',
          },
        ],
      },
      10: {
        narracion:
          '6.e3 protege d4 y desarrolla el flanco de rey con prudencia. Cuidado si las Blancas se lanzan con 6.f3? y luego intentan comer en c5: regalan el peón y el enorme puesto avanzado de e3.',
        visualArrows: [
          { from: 'e3', to: 'd4', brush: 'yellow' },
          { from: 'f1', to: 'd3', brush: 'yellow' },
        ],
        visualSquares: [{ square: 'e3', brush: 'yellow' }],
        sidelines: [
          {
            id: 'nimzo-sam-trap-f3-dxc5',
            kind: 'trap_punish',
            title: 'Trampa Sämisch: 6.f3 y codicia con cxd5/dxc5 regala la casilla e3',
            deviator: 'w',
            triggerSan: 'f3',
            replacesMainPly: true,
            verdict: 'buena',
            whyTempting:
              'Las Blancas quieren e4 directo con 6.f3, pero eso debilita e3 y retrasa el desarrollo; debes golpear al instante con 6...d5! para explotar su rey en el centro.',
            steps: [
              {
                san: 'd5',
                explanation:
                  '6...d5! golpea el centro en el acto antes de que e4 pueda consolidarse.',
                arrows: [
                  { from: 'd5', to: 'c4', brush: 'red' },
                  { from: 'd5', to: 'e4', brush: 'green' },
                ],
                highlightSquares: [{ square: 'd5', brush: 'green' }],
              },
              {
                san: 'cxd5',
                explanation:
                  'Si las Blancas se tientan a abrir el centro buscando ganar en c5, caen en la trampa de desarrollo.',
                arrows: [{ from: 'd5', to: 'e6', brush: 'yellow' }],
              },
              {
                san: 'Nxd5',
                explanation:
                  '7...Cxd5! ataca c3 y apunta directo a la casilla e3 que 6.f3 dejó sin guardia.',
                arrows: [
                  { from: 'd5', to: 'c3', brush: 'red' },
                  { from: 'd5', to: 'e3', brush: 'blue' },
                ],
                highlightSquares: [{ square: 'd5', brush: 'green' }],
              },
              {
                san: 'dxc5',
                explanation:
                  'Si 8.dxc5? creyendo ganar un peón, 8...Da5! (o 8...Cxc3) recupera todo con ventaja aplastante mientras tu caballo amenaza entrar en e3.',
                arrows: [
                  { from: 'd8', to: 'a5', brush: 'green' },
                  { from: 'd5', to: 'e3', brush: 'blue' },
                ],
                highlightSquares: [{ square: 'e3', brush: 'red' }],
              },
            ],
            memoryRule:
              'Contra 6.f3 en la Sämisch, responde 6...d5!: si el rival come en d5 y c5, tu caballo en d5 y tu dama en a5 destrozan c3 y la casilla e3.',
          },
        ],
      },
      11: {
        narracion:
          '6...Cc6 presiona d4 y deja lista la ruta clásica ...Ca5 atacando c4 una vez que el alfil de c8 salga a a6.',
        visualArrows: [
          { from: 'c6', to: 'd4', brush: 'green' },
          { from: 'c6', to: 'a5', brush: 'blue' },
        ],
        visualSquares: [{ square: 'c6', brush: 'green' }],
      },
      13: {
        narracion:
          '7...O-O asegura a tu rey antes de comenzar la maniobra de cerco en el flanco de dama. Un rey seguro te permite enfrentarte sin miedo a un futuro e4-f4 blanco.',
        visualArrows: [{ from: 'b7', to: 'b6', brush: 'blue' }],
        visualSquares: [{ square: 'g8', brush: 'green' }],
      },
      14: {
        narracion:
          '8.Ce2 es el plan maestro blanco en la Sämisch: evita tapar al peón de f2 para poder lanzar e4 y f4 en ataque al flanco de rey.',
        visualArrows: [
          { from: 'e2', to: 'g3', brush: 'yellow' },
          { from: 'e3', to: 'e4', brush: 'yellow' },
        ],
        visualSquares: [{ square: 'e2', brush: 'yellow' }],
      },
      15: {
        narracion:
          '8...b6 abre la diagonal a6-f1 para instalar el alfil en a6 y comenzar el célebre asedio de Nimzowitsch sobre c4 (...Aa6, ...Ca5, ...Tc8). El blanco tendrá que decidir si sacrifica c4 por ataque o queda atado.',
        realThreat: 'Prepara 9...Aa6 y 10...Ca5 atacando dos veces el peón indefenso de c4.',
        visualArrows: [
          { from: 'c8', to: 'a6', brush: 'green' },
          { from: 'c6', to: 'a5', brush: 'blue' },
        ],
        visualSquares: [
          { square: 'b6', brush: 'green' },
          { square: 'a6', brush: 'blue' },
          { square: 'c4', brush: 'red' },
        ],
        zoneSquares: [
          { square: 'c4', tone: 'red' },
          { square: 'a6', tone: 'green' },
        ],
      },
    },
    planVisuals: {
      structureZones: [
        { square: 'c4', tone: 'red' },
        { square: 'c3', tone: 'red' },
        { square: 'c5', tone: 'green' },
        { square: 'd4', tone: 'yellow' },
      ],
      structureHighlights: [
        { square: 'c4', brush: 'red' },
        { square: 'a6', brush: 'green' },
      ],
      structureArrows: [
        { from: 'c8', to: 'a6', brush: 'green' },
        { from: 'c6', to: 'a5', brush: 'blue' },
      ],
      whiteArrows: [
        { from: 'e3', to: 'e4', brush: 'yellow' },
        { from: 'e1', to: 'g1', brush: 'yellow' },
      ],
      whiteZones: [
        { square: 'e4', tone: 'yellow' },
        { square: 'f4', tone: 'red' },
      ],
      blackArrows: [
        { from: 'c8', to: 'a6', brush: 'green' },
        { from: 'c6', to: 'a5', brush: 'green' },
        { from: 'd7', to: 'd6', brush: 'blue' },
      ],
      blackZones: [
        { square: 'c4', tone: 'red' },
        { square: 'a5', tone: 'green' },
      ],
      linkedPawnStructureLabel: 'Asedio Nimzowitsch (...Aa6 + ...Ca5) contra el peón doblado de c4',
      rememberSummary:
        'Contra la Sämisch (4.a3 Axc3+ 5.bxc3): fija c4 con 5...c5, desarrolla ...Cc6, enroca y lanza ...b6, ...Aa6 y ...Ca5 sobre c4 sin jamás abrirles líneas con ...cxd4.',
    },
  },

  // --------------------------------------------------------------------------
  // 1.6 Variante Kmoch (nimzo-kmoch)
  // 1.d4 Nf6 2.c4 e6 3.Nc3 Bb4 4.f3 d5 5.a3 Bxc3+ 6.bxc3 c5 7.cxd5 Nxd5 8.dxc5 Qa5
  // --------------------------------------------------------------------------
  'nimzo-kmoch': {
    plies: {
      6: {
        narracion:
          '4.f3 (Variante Kmoch) anuncia sin rodeos 5.e4 para construir un centro gigantesco. El precio táctico es altísimo: debilita la diagonal e1-h4, le quita la casilla f3 al caballo de g1 y retrasa el enroque blanco.',
        visualArrows: [
          { from: 'f3', to: 'e4', brush: 'yellow' },
          { from: 'e2', to: 'e4', brush: 'yellow' },
        ],
        visualSquares: [
          { square: 'f3', brush: 'red' },
          { square: 'e1', brush: 'red' },
        ],
        zoneSquares: [
          { square: 'e1', tone: 'red' },
          { square: 'h4', tone: 'red' },
        ],
      },
      7: {
        narracion:
          '4...d5! castiga el retraso de desarrollo blanco antes de que e4 se consolide. Como el caballo de c3 está clavado, las Blancas ni siquiera pueden responder 5.e4? sin perder un peón central.',
        realThreat: 'Frena e4 y amenaza abrir el centro contra el rey blanco sin enrocar.',
        visualArrows: [
          { from: 'd5', to: 'e4', brush: 'green' },
          { from: 'd5', to: 'c4', brush: 'green' },
        ],
        visualSquares: [
          { square: 'd5', brush: 'green' },
          { square: 'e4', brush: 'blue' },
        ],
      },
      8: {
        narracion:
          '5.a3 busca deshacerse de la clavada para retomar el plan e4, aunque a costa de fracturar su flanco de dama.',
        visualArrows: [{ from: 'a3', to: 'b4', brush: 'red' }],
        visualSquares: [{ square: 'a3', brush: 'yellow' }],
        sidelines: [
          {
            id: 'nimzo-kmoch-punish-5e4',
            kind: 'trap_punish',
            title: 'Trampa táctica: 5.e4? directo pierde el peón central por la clavada',
            deviator: 'w',
            triggerSan: 'e4',
            replacesMainPly: true,
            verdict: 'mala',
            whyTempting:
              'Las Blancas jugaron 4.f3 precisamente para hacer e4 y creen que el caballo de c3 defiende el peón; olvidan que está clavado al rey.',
            steps: [
              {
                san: 'dxe4',
                explanation:
                  '5...dxe4! abre la columna d y obliga al peón de f3 a recapturear dejando e4 sin soporte real.',
                arrows: [{ from: 'e4', to: 'f3', brush: 'red' }],
                highlightSquares: [{ square: 'e4', brush: 'green' }],
              },
              {
                san: 'fxe4',
                explanation:
                  'Ahora la diagonal e1-h4 está completamente abierta y el caballo de c3 no puede moverse por la clavada de b4.',
                arrows: [{ from: 'b4', to: 'e1', brush: 'red' }],
                highlightSquares: [{ square: 'e4', brush: 'red' }],
              },
              {
                san: 'Nxe4',
                explanation:
                  '6...Cxe4! gana un peón limpio atacando c3 dos veces y amenazando ...Dh4+ devastador.',
                arrows: [
                  { from: 'e4', to: 'c3', brush: 'red' },
                  { from: 'd8', to: 'h4', brush: 'blue' },
                ],
                highlightSquares: [{ square: 'e4', brush: 'green' }],
              },
            ],
            memoryRule:
              'En la Kmoch tras 4.f3 d5, si el blanco juega 5.e4? sin desclavarse, come 5...dxe4 6.fxe4 Cxe4! aprovechando la clavada en c3.',
          },
        ],
      },
      9: {
        narracion:
          '5...Axc3+ acepta el cambio para dejar a las Blancas con una isla de peones débiles en la columna c que golpearás al instante con ...c5.',
        visualArrows: [{ from: 'c3', to: 'e1', brush: 'red' }],
        visualSquares: [{ square: 'c3', brush: 'green' }],
      },
      11: {
        narracion:
          '6...c5! abre fuego sobre el centro antes de que el blanco haya sacado ni una sola pieza del flanco de rey. Con c5 presionando d4 y el rey rival en e1, cada cambio favorece a tus piezas activas.',
        realThreat: 'Presiona d4 y prepara ...Da5 atacando el flanco de dama blanco fracturado.',
        visualArrows: [
          { from: 'c5', to: 'd4', brush: 'red' },
          { from: 'd8', to: 'a5', brush: 'blue' },
        ],
        visualSquares: [
          { square: 'c5', brush: 'green' },
          { square: 'c3', brush: 'red' },
        ],
      },
      13: {
        narracion:
          '7...Cxd5 centraliza el caballo con ganancia de tiempo: amenaza ...Cxc3 doblando aún más y presiona e3, la casilla que 4.f3 dejó sin guardián.',
        realThreat: 'Amenaza 8...Cxc3 atacando la dama blanca y destruyendo el flanco de dama.',
        visualArrows: [
          { from: 'd5', to: 'c3', brush: 'red' },
          { from: 'd5', to: 'e3', brush: 'blue' },
        ],
        visualSquares: [
          { square: 'd5', brush: 'green' },
          { square: 'c3', brush: 'red' },
        ],
      },
      14: {
        narracion:
          '8.dxc5 intenta cobrar el peón de c5 para despejar líneas, pero deja un archipiélago de peones aislados (a3, c3 y c5) con el rey blanco aún sin enrocar.',
        visualArrows: [{ from: 'd1', to: 'd4', brush: 'yellow' }],
        visualSquares: [
          { square: 'c5', brush: 'red' },
          { square: 'c3', brush: 'red' },
        ],
        sidelines: [
          {
            id: 'nimzo-kmoch-punish-8e4',
            kind: 'trap_punish',
            title: 'Desvío ambicioso: 8.e4? deja caer c3 con ganancia de tiempos',
            deviator: 'w',
            triggerSan: 'e4',
            replacesMainPly: true,
            verdict: 'mala',
            whyTempting:
              'Empujar 8.e4 parece echar al caballo de d5 y coronar el plan de 4.f3, pero el caballo simplemente se come el peón de c3 atacando la dama blanca.',
            steps: [
              {
                san: 'Nxc3',
                explanation:
                  '8...Cxc3! captura el peón atacando la dama de d1 y obligando a las Blancas a retirarse en desorden.',
                arrows: [
                  { from: 'c3', to: 'd1', brush: 'red' },
                  { from: 'd8', to: 'd4', brush: 'blue' },
                ],
                highlightSquares: [{ square: 'c3', brush: 'green' }],
              },
              {
                san: 'Qd2',
                explanation:
                  'Si 9.Dd2 defendiendo el centro, abres el tablero contra el rey blanco.',
                arrows: [{ from: 'd2', to: 'c3', brush: 'yellow' }],
              },
              {
                san: 'Qxd4',
                explanation:
                  '9...Dxd4! gana un segundo peón central (si 10.Dxd4 cxd4 el caballo de c3 queda sano y tienes dos peones limpios de ventaja).',
                arrows: [{ from: 'd4', to: 'a1', brush: 'red' }],
                highlightSquares: [{ square: 'd4', brush: 'green' }],
              },
            ],
            memoryRule:
              'En la Kmoch, tras 7.cxd5 Cxd5, si las Blancas juegan 8.e4? olvidando c3, castiga al instante con 8...Cxc3! y ...Dxd4.',
          },
        ],
      },
      15: {
        narracion:
          '8...Da5! es el remate clásico de la Kmoch: doble ataque sobre c3 y c5 mientras vigilas al rey en e1. Las Blancas están obligadas a defender pasivamente mientras tú enrocas y dominas todas las columnas.',
        realThreat: 'Ataca simultáneamente los peones débiles de c3 (con jaque potencial) y c5.',
        visualArrows: [
          { from: 'a5', to: 'c3', brush: 'red' },
          { from: 'a5', to: 'c5', brush: 'red' },
          { from: 'd5', to: 'c3', brush: 'red' },
        ],
        visualSquares: [
          { square: 'a5', brush: 'green' },
          { square: 'c3', brush: 'red' },
          { square: 'c5', brush: 'red' },
        ],
        zoneSquares: [
          { square: 'c3', tone: 'red' },
          { square: 'c5', tone: 'red' },
          { square: 'e1', tone: 'red' },
        ],
      },
    },
    planVisuals: {
      structureZones: [
        { square: 'c3', tone: 'red' },
        { square: 'c5', tone: 'red' },
        { square: 'a3', tone: 'red' },
        { square: 'd5', tone: 'green' },
      ],
      structureHighlights: [
        { square: 'c3', brush: 'red' },
        { square: 'd5', brush: 'green' },
      ],
      structureArrows: [
        { from: 'a5', to: 'c3', brush: 'red' },
        { from: 'a5', to: 'c5', brush: 'green' },
      ],
      whiteArrows: [
        { from: 'c1', to: 'd2', brush: 'yellow' },
        { from: 'e2', to: 'e4', brush: 'yellow' },
      ],
      whiteZones: [
        { square: 'e1', tone: 'red' },
        { square: 'e4', tone: 'yellow' },
      ],
      blackArrows: [
        { from: 'a5', to: 'c5', brush: 'green' },
        { from: 'e8', to: 'g8', brush: 'green' },
        { from: 'b8', to: 'd7', brush: 'blue' },
      ],
      blackZones: [
        { square: 'c3', tone: 'red' },
        { square: 'e3', tone: 'blue' },
      ],
      linkedPawnStructureLabel: 'Flanco de dama blanco fracturado (a3-c3-c5) vs piezas activas negras',
      rememberSummary:
        'Contra la Kmoch (4.f3), golpea ya con 4...d5!, dobla en c3 tras 5.a3, rompe con 6...c5 y usa 7...Cxd5 + 8...Da5! para cazar sus peones débiles antes de que enroque.',
    },
  },
};

// ============================================================================
// 2. DEFENSA GRÜNFELD (grunfeld)
// ============================================================================
export const GRUNFELD_ENRICHMENT: RepertoireEnrichmentMap = {
  // --------------------------------------------------------------------------
  // 2.1 Variante del Cambio Clásica (grunfeld-exchange)
  // 1.d4 Nf6 2.c4 g6 3.Nc3 d5 4.cxd5 Nxd5 5.e4 Nxc3 6.bxc3 Bg7 7.Nf3 c5 8.Rb1 O-O 9.Be2 Nc6
  // --------------------------------------------------------------------------
  'grunfeld-exchange-classical': {
    plies: {
      5: {
        narracion:
          '3...d5! define el pacto hipermoderno de la Grünfeld: en vez de ceder el centro en silencio como en la India de Rey, provocas 4.cxd5 y 5.e4 para levantar un blanco enorme en d4 que luego bombardearás con ...Ag7, ...c5 y ...Cc6.',
        realThreat: 'Desafía d4 y c4 al instante, obligando a las Blancas a definir el centro.',
        visualArrows: [
          { from: 'd5', to: 'c4', brush: 'red' },
          { from: 'f6', to: 'd5', brush: 'green' },
        ],
        visualSquares: [{ square: 'd5', brush: 'green' }],
      },
      8: {
        narracion:
          '5.e4 construye el centro soñado de las Blancas atacando tu caballo de d5. No te asustes por ese muro: precisamente por ser tan ancho tendrá que defenderse cada jugada de tu fuego cruzado.',
        realThreat: 'Ataca al caballo negro en d5 y amenaza consolidar d4-e4.',
        visualArrows: [
          { from: 'e4', to: 'd5', brush: 'red' },
          { from: 'd4', to: 'c5', brush: 'yellow' },
        ],
        visualSquares: [
          { square: 'e4', brush: 'yellow' },
          { square: 'd4', brush: 'yellow' },
        ],
      },
      9: {
        narracion:
          '5...Cxc3 es obligatoria y precisa: cambias el caballo antes de retirarlo para no regalar tiempos y creas una mayoría negra de 2 contra 1 en el flanco de dama (a7-b7 frente a a2) que será tu arma ganadora en el final.',
        visualArrows: [
          { from: 'c3', to: 'd1', brush: 'yellow' },
          { from: 'f8', to: 'g7', brush: 'blue' },
        ],
        visualSquares: [{ square: 'c3', brush: 'green' }],
      },
      11: {
        narracion:
          '6...Ag7 coloca al gran protagonista de la Grünfeld en su trono: este alfil cumple una doble misión vital — bombardea d4 a lo largo de la gran diagonal Y blinda todas las casillas oscuras (f8-g7-h6) alrededor de tu futuro enroque.',
        visualArrows: [
          { from: 'g7', to: 'd4', brush: 'green' },
          { from: 'g7', to: 'c3', brush: 'blue' },
        ],
        visualSquares: [{ square: 'g7', brush: 'green' }],
        zoneSquares: [
          { square: 'f8', tone: 'green' },
          { square: 'g7', tone: 'green' },
          { square: 'h6', tone: 'green' },
          { square: 'd4', tone: 'red' },
        ],
      },
      12: {
        narracion:
          '7.Cf3 refuerza d4 y evita tácticas tempranas, preparando Ae2 o Tb1. Observa cómo el caballo en f3 ya se expone a una futura clavada con ...Ag4 que debilitará todavía más la defensa de d4.',
        visualArrows: [{ from: 'f3', to: 'd4', brush: 'yellow' }],
        visualSquares: [{ square: 'f3', brush: 'yellow' }],
        sidelines: [
          {
            id: 'grun-ex-trap-qa4',
            kind: 'trap_punish',
            title: 'Desvío tentador: 7.Da4+? intentando ganar tiempos choca con ...Ad7 y ...Ac6',
            deviator: 'w',
            triggerSan: 'Qa4+',
            replacesMainPly: true,
            verdict: 'imprecisa',
            whyTempting:
              'Un jaque en a4 parece molestar al rey negro y retrasar su desarrollo, pero en realidad ayuda a las Negras a desarrollar su alfil de c8 hacia c6 apuntando a e4.',
            steps: [
              {
                san: 'Bd7',
                explanation:
                  '7...Ad7! tapa el jaque ganando un tiempo sobre la dama y despejando el camino para ...c5 o ...Ac6.',
                arrows: [{ from: 'd7', to: 'a4', brush: 'red' }],
                highlightSquares: [{ square: 'd7', brush: 'green' }],
              },
              {
                san: 'Qa3',
                explanation:
                  'Si 8.Da3 (o 8.Db3), la dama blanca ya ha perdido dos tiempos mientras tu flanco de dama vuela.',
                arrows: [{ from: 'a3', to: 'c5', brush: 'yellow' }],
              },
              {
                san: 'O-O',
                explanation:
                  '8...O-O asegura al rey antes de golpear con ...c5! y ...Cc6 con una enorme ventaja de desarrollo sobre el centro blanco.',
                arrows: [{ from: 'c7', to: 'c5', brush: 'blue' }],
                highlightSquares: [{ square: 'g8', brush: 'green' }],
              },
            ],
            memoryRule:
              'Si en la Variante del Cambio te dan el jaque 7.Da4+?, responde tranquilo 7...Ad7!, enroca y golpea con ...c5: la dama blanca solo pierde tiempos.',
          },
        ],
      },
      13: {
        narracion:
          '7...c5! es el golpe que jamás puede esperar: atacas la base d4 y despejas la gran diagonal para que tu alfil de g7 apunte hasta b2 y a1. En la Grünfeld nunca dejas que el blanco consolide sin tensión.',
        realThreat: 'Ataca d4 y amenaza ...cxd4 dejando muy expuestos d4 y c3.',
        visualArrows: [
          { from: 'c5', to: 'd4', brush: 'red' },
          { from: 'g7', to: 'd4', brush: 'red' },
        ],
        visualSquares: [
          { square: 'c5', brush: 'green' },
          { square: 'd4', brush: 'red' },
        ],
      },
      14: {
        narracion:
          '8.Tb1 es pura profilaxis moderna: saca la torre de la peligrosa diagonal a1-h8 y defiende b2 de golpe. El matiz táctico es que ahora el peón de a2 queda sin protección, invitando a tu futura salida ...Da5.',
        visualArrows: [
          { from: 'b1', to: 'b2', brush: 'yellow' },
          { from: 'b1', to: 'b7', brush: 'yellow' },
        ],
        visualSquares: [
          { square: 'b1', brush: 'yellow' },
          { square: 'a2', brush: 'red' },
        ],
      },
      15: {
        narracion:
          '8...O-O resguarda a tu rey detrás de su guardián natural en g7 (fianchetto intacto = cero grietas en casillas oscuras) y habilita la entrada inmediata de tus piezas mayores y ...Cc6.',
        visualArrows: [
          { from: 'g7', to: 'd4', brush: 'green' },
          { from: 'b8', to: 'c6', brush: 'blue' },
        ],
        visualSquares: [{ square: 'g8', brush: 'green' }],
      },
      16: {
        narracion:
          '9.Ae2 prioriza el enroque rápido para sostener el centro. Si las Blancas se impacientan empujando 9.d5? antes de enrocar, la gran diagonal h8-a1 castiga el descuido al instante.',
        visualArrows: [{ from: 'e1', to: 'g1', brush: 'yellow' }],
        visualSquares: [{ square: 'e2', brush: 'yellow' }],
        sidelines: [
          {
            id: 'grun-ex-trap-9d5',
            kind: 'trap_punish',
            title: 'Trampa mortal de la diagonal: 9.d5? cuelga c3 con jaque',
            deviator: 'w',
            triggerSan: 'd5',
            replacesMainPly: true,
            verdict: 'trampa',
            whyTempting:
              'Empujar d5 parece ganar espacio y bloquear al alfil de g7, pero con el rey blanco todavía en e1 el peón de c3 queda colgado con jaque.',
            steps: [
              {
                san: 'Bxc3+',
                explanation:
                  '9...Axc3+! gana un peón central con jaque y quita el derecho de enroque o fuerza 10.Ad2.',
                arrows: [{ from: 'c3', to: 'e1', brush: 'red' }],
                highlightSquares: [{ square: 'c3', brush: 'green' }],
              },
              {
                san: 'Bd2',
                explanation:
                  'Si 10.Ad2 buscando cambiar tu poderoso alfil, simplificas con un peón sano de ventaja.',
                arrows: [{ from: 'd2', to: 'c3', brush: 'yellow' }],
              },
              {
                san: 'Bxd2+',
                explanation:
                  '10...Axd2+ 11.Dxd2 e6! destruye el peón avanzado de d5 y las Negras se quedan con un peón de más y ataque sobre el rey rival.',
                arrows: [
                  { from: 'd2', to: 'e1', brush: 'red' },
                  { from: 'e7', to: 'e6', brush: 'blue' },
                ],
                highlightSquares: [{ square: 'd2', brush: 'green' }],
              },
            ],
            memoryRule:
              'En la Grünfeld del Cambio, cada vez que el blanco avance d5 antes de proteger c3 y enrocar, revisa siempre ...Axc3+!.',
          },
        ],
      },
      17: {
        narracion:
          '9...Cc6 completa el trío de asedio contra d4 (peón c5, alfil g7 y caballo c6). Ahora obligas al blanco a elegir entre 10.d5 (cediendo e5 y la diagonal) o tolerar ...cxd4 y ...Ag4.',
        realThreat: 'Ataca d4 tres veces y amenaza 10...cxd4 11.cxd4 Cxd4 ganando el peón central.',
        visualArrows: [
          { from: 'c6', to: 'd4', brush: 'red' },
          { from: 'c5', to: 'd4', brush: 'red' },
          { from: 'g7', to: 'd4', brush: 'red' },
        ],
        visualSquares: [
          { square: 'c6', brush: 'green' },
          { square: 'd4', brush: 'red' },
        ],
        zoneSquares: [
          { square: 'd4', tone: 'red' },
          { square: 'a7', tone: 'green' },
          { square: 'b7', tone: 'green' },
        ],
      },
    },
    planVisuals: {
      structureZones: [
        { square: 'd4', tone: 'red' },
        { square: 'e4', tone: 'yellow' },
        { square: 'c3', tone: 'red' },
        { square: 'a7', tone: 'green' },
        { square: 'b7', tone: 'green' },
      ],
      structureHighlights: [
        { square: 'd4', brush: 'red' },
        { square: 'g7', brush: 'green' },
      ],
      structureArrows: [
        { from: 'c5', to: 'd4', brush: 'red' },
        { from: 'g7', to: 'd4', brush: 'green' },
      ],
      whiteArrows: [
        { from: 'e1', to: 'g1', brush: 'yellow' },
        { from: 'd4', to: 'd5', brush: 'yellow' },
      ],
      whiteZones: [
        { square: 'd5', tone: 'yellow' },
        { square: 'e5', tone: 'yellow' },
      ],
      blackArrows: [
        { from: 'c5', to: 'd4', brush: 'green' },
        { from: 'c8', to: 'g4', brush: 'blue' },
        { from: 'd8', to: 'a5', brush: 'blue' },
      ],
      blackZones: [
        { square: 'd4', tone: 'red' },
        { square: 'a2', tone: 'blue' },
      ],
      linkedPawnStructureLabel: 'Gran centro blanco (c3-d4-e4) vs fuego cruzado (...Ag7, ...c5, ...Cc6) y mayoría 2v1 negra',
      rememberSummary:
        'En la Grünfeld del Cambio no temas el centro d4-e4: protege tu rey con ...Ag7 + ...O-O y bombea presión sobre d4 con ...c5, ...Cc6, ...Ag4 y ...cxd4.',
    },
  },

  // --------------------------------------------------------------------------
  // 2.2 Cambio con Alfil c4 (grunfeld-exchange-bc4)
  // 1.d4 Nf6 2.c4 g6 3.Nc3 d5 4.cxd5 Nxd5 5.e4 Nxc3 6.bxc3 Bg7 7.Bc4 c5 8.Ne2 Nc6 9.Be3 O-O
  // --------------------------------------------------------------------------
  'grunfeld-exchange-bc4': {
    plies: {
      11: {
        narracion:
          '6...Ag7 activa tu alfil maestro en la gran diagonal mientras crea la jaula defensiva de casillas oscuras para tu futuro enroque frente al inminente esquema atacante Ac4-Ce2.',
        visualArrows: [{ from: 'g7', to: 'd4', brush: 'green' }],
        visualSquares: [{ square: 'g7', brush: 'green' }],
      },
      12: {
        narracion:
          '7.Ac4 es el tratamiento clásico más agresivo de la Variante del Cambio: apunta a f7, evita clavar un caballo en f3 (porque el caballo saldrá por e2) y prepara un rápido ataque en el ala de rey si te duermes.',
        realThreat: 'Apunta a f7 y prepara Ce2-O-O-f4 contra tu enroque.',
        visualArrows: [
          { from: 'c4', to: 'f7', brush: 'red' },
          { from: 'g1', to: 'e2', brush: 'yellow' },
        ],
        visualSquares: [
          { square: 'c4', brush: 'yellow' },
          { square: 'f7', brush: 'red' },
        ],
      },
      13: {
        narracion:
          '7...c5! golpea de inmediato antes de enrocar: además de atacar d4, prepara la maniobra clave ...Cc6-a5 que acosará al expuesto alfil blanco de c4.',
        realThreat: 'Ataca d4 y prepara ...Cc6 + ...Ca5 ganando tiempos sobre el alfil de c4.',
        visualArrows: [
          { from: 'c5', to: 'd4', brush: 'red' },
          { from: 'g7', to: 'd4', brush: 'green' },
        ],
        visualSquares: [
          { square: 'c5', brush: 'green' },
          { square: 'c4', brush: 'yellow' },
        ],
      },
      14: {
        narracion:
          '8.Ce2 es el complemento obligatorio de Ac4: defiende d4 sin permitir la molesta clavada ...Ag4 sobre f3 y despeja el peón de f2 para futuros avances de ataque.',
        visualArrows: [{ from: 'e2', to: 'd4', brush: 'yellow' }],
        visualSquares: [{ square: 'e2', brush: 'yellow' }],
        sidelines: [
          {
            id: 'grun-bc4-punish-8nf3',
            kind: 'rival_alt',
            title: 'Desvío de club: 8.Cf3? en vez de Ce2 cae de lleno en la clavada 8...Ag4!',
            deviator: 'w',
            triggerSan: 'Nf3',
            replacesMainPly: true,
            verdict: 'imprecisa',
            whyTempting:
              'Desarrollar el caballo a f3 parece más natural que a e2, pero permite que las Negras eliminen al único defensor estable de d4.',
            steps: [
              {
                san: 'Bg4',
                explanation:
                  '8...Ag4! clava al caballo de f3 contra la dama blanca y amenaza directamente ganar el peón central de d4.',
                arrows: [
                  { from: 'g4', to: 'd1', brush: 'red' },
                  { from: 'c5', to: 'd4', brush: 'red' },
                ],
                highlightSquares: [{ square: 'g4', brush: 'green' }],
              },
              {
                san: 'Be3',
                explanation:
                  'Las Blancas intentan sostener d4, pero ahora el centro ya sufre de verdad.',
                arrows: [{ from: 'e3', to: 'd4', brush: 'yellow' }],
              },
              {
                san: 'Nc6',
                explanation:
                  '9...Cc6! acumula presión máxima sobre d4 (si 10.O-O cxd4 11.cxd4 Axf3 12.Dxf3 Cxd4 gana el peón central).',
                arrows: [
                  { from: 'c6', to: 'd4', brush: 'red' },
                  { from: 'g4', to: 'f3', brush: 'blue' },
                ],
                highlightSquares: [{ square: 'd4', brush: 'red' }],
              },
            ],
            memoryRule:
              'Si contra Ac4 las Blancas juegan 8.Cf3? en lugar de 8.Ce2, clava al instante con 8...Ag4! y remata la presión sobre d4 con ...Cc6.',
          },
        ],
      },
      15: {
        narracion:
          '8...Cc6 suma una tercera pieza contra d4 (forzando 9.Ae3) y abre la amenaza táctica ...Ca5 o ...cxd4 seguida de ...Ag4.',
        realThreat: 'Ataca d4 tres veces y amenaza 9...cxd4 10.cxd4 Cxd4.',
        visualArrows: [
          { from: 'c6', to: 'd4', brush: 'red' },
          { from: 'c6', to: 'a5', brush: 'blue' },
        ],
        visualSquares: [
          { square: 'c6', brush: 'green' },
          { square: 'd4', brush: 'red' },
        ],
      },
      16: {
        narracion:
          '9.Ae3 sostiene d4 de forma sólida y prepara O-O y Tc1. Por el contrario, intentar ganar espacio rápido con 9.d5? regala la casilla e5 y deja al alfil de c4 encerrado.',
        visualArrows: [{ from: 'e3', to: 'd4', brush: 'yellow' }],
        visualSquares: [{ square: 'e3', brush: 'yellow' }],
        sidelines: [
          {
            id: 'grun-bc4-punish-9d5',
            kind: 'trap_punish',
            title: 'Empuje prematuro 9.d5?: tu caballo salta a e5 y caza el alfil de c4',
            deviator: 'w',
            triggerSan: 'd5',
            replacesMainPly: true,
            verdict: 'imprecisa',
            whyTempting:
              'Avanzar 9.d5 ataca al caballo de c6 y parece ganar espacio, pero regala un puesto central espléndido en e5 con ganancia de tiempo sobre Ac4.',
            steps: [
              {
                san: 'Ne5',
                explanation:
                  '9...Ce5! aterriza en el corazón del tablero atacando el alfil blanco de c4 y liberando toda la diagonal de g7.',
                arrows: [
                  { from: 'e5', to: 'c4', brush: 'red' },
                  { from: 'g7', to: 'a1', brush: 'blue' },
                ],
                highlightSquares: [{ square: 'e5', brush: 'green' }],
              },
              {
                san: 'Bb3',
                explanation:
                  'El alfil debe retirarse a b3 (si 10.Ab5+ Ad7 las Negras simplifican cómodamente).',
                arrows: [{ from: 'b3', to: 'f7', brush: 'yellow' }],
              },
              {
                san: 'c4',
                explanation:
                  '10...c4! entierra al alfil de b3, gana la casilla d3 para el caballo de e5 y deja a las Negras con ventaja estratégica.',
                arrows: [
                  { from: 'c4', to: 'b3', brush: 'red' },
                  { from: 'e5', to: 'd3', brush: 'blue' },
                ],
                highlightSquares: [
                  { square: 'c4', brush: 'green' },
                  { square: 'd3', brush: 'blue' },
                ],
              },
            ],
            memoryRule:
              'Si en la línea Ac4-Ce2 las Blancas empujan 9.d5?, responde 9...Ce5! atacando el alfil y sigue con ...c4 para invadir d3.',
          },
        ],
      },
      17: {
        narracion:
          '9...O-O asegura tu rey bajo la bóveda de casillas oscuras de Ag7 y te deja listo para las clásicas rupturas de la Variante del Cambio: ...Ag4, ...Ca5 y ...cxd4 contra c4 y d4.',
        visualArrows: [
          { from: 'c8', to: 'g4', brush: 'blue' },
          { from: 'c6', to: 'a5', brush: 'blue' },
          { from: 'c5', to: 'd4', brush: 'green' },
        ],
        visualSquares: [{ square: 'g8', brush: 'green' }],
        zoneSquares: [
          { square: 'g7', tone: 'green' },
          { square: 'd4', tone: 'red' },
          { square: 'c4', tone: 'yellow' },
        ],
      },
    },
    planVisuals: {
      structureZones: [
        { square: 'd4', tone: 'red' },
        { square: 'c3', tone: 'red' },
        { square: 'c4', tone: 'yellow' },
        { square: 'g7', tone: 'green' },
      ],
      structureHighlights: [
        { square: 'd4', brush: 'red' },
        { square: 'c4', brush: 'yellow' },
      ],
      structureArrows: [
        { from: 'c5', to: 'd4', brush: 'red' },
        { from: 'c6', to: 'a5', brush: 'green' },
      ],
      whiteArrows: [
        { from: 'e1', to: 'g1', brush: 'yellow' },
        { from: 'f2', to: 'f4', brush: 'yellow' },
      ],
      whiteZones: [
        { square: 'f7', tone: 'red' },
        { square: 'd4', tone: 'yellow' },
      ],
      blackArrows: [
        { from: 'c6', to: 'a5', brush: 'green' },
        { from: 'c8', to: 'g4', brush: 'blue' },
        { from: 'c5', to: 'd4', brush: 'red' },
      ],
      blackZones: [
        { square: 'c4', tone: 'red' },
        { square: 'd4', tone: 'red' },
      ],
      linkedPawnStructureLabel: 'Centro blanco (c3-d4-e4) + Ac4 vs asedio negro (...c5, ...Cc6-a5, ...Ag4)',
      rememberSummary:
        'Contra 7.Ac4 y 8.Ce2 golpea ya con 7...c5, 8...Cc6 y 9...O-O; luego hostiga el alfil de c4 con ...Ca5 y demuele d4 con ...Ag4 y ...cxd4.',
    },
  },

  // --------------------------------------------------------------------------
  // 2.3 Sistema Ruso (grunfeld-russian)
  // 1.d4 Nf6 2.c4 g6 3.Nc3 d5 4.Nf3 Bg7 5.Qb3 dxc4 6.Qxc4 O-O 7.e4 a6 8.Be2 b5
  // --------------------------------------------------------------------------
  'grunfeld-russian': {
    plies: {
      7: {
        narracion:
          '4...Ag7 mantiene la tensión en d5 y activa tu alfil de fianchetto antes de definir el centro, dejando al blanco la carga de demostrar cómo evitar que tu diagonal domine el tablero.',
        visualArrows: [{ from: 'g7', to: 'd4', brush: 'green' }],
        visualSquares: [{ square: 'g7', brush: 'green' }],
      },
      8: {
        narracion:
          '5.Db3 (Sistema Ruso) evita la Variante del Cambio y presiona d5 y b7 al mismo tiempo para construir un centro e4-d4 sin peones doblados. El precio: su dama sale temprano y será el blanco de tu contraataque.',
        realThreat: 'Presiona d5 y mira a b7 buscando forzar ...dxc4 o ...c6.',
        visualArrows: [
          { from: 'b3', to: 'd5', brush: 'red' },
          { from: 'b3', to: 'b7', brush: 'yellow' },
        ],
        visualSquares: [
          { square: 'b3', brush: 'yellow' },
          { square: 'd5', brush: 'red' },
        ],
      },
      9: {
        narracion:
          '5...dxc4 atrae la dama blanca a la expuesta casilla c4. No defiendas pasivamente d5 con ...c6: en la Grünfeld entregas d5 temporalmente para ganar tiempos valiosos acosando a la dama blanca.',
        visualArrows: [{ from: 'b3', to: 'c4', brush: 'yellow' }],
        visualSquares: [{ square: 'c4', brush: 'green' }],
      },
      11: {
        narracion:
          '6...O-O es sangre fría de manual: aseguras al rey ANTES de lanzar el contraataque húngaro ...a6 y ...b5. Evita la tentadora 6...Ae6? que permite a las Blancas enredar tu flanco de dama con 7.Db5+.',
        visualArrows: [{ from: 'a7', to: 'a6', brush: 'blue' }],
        visualSquares: [{ square: 'g8', brush: 'green' }],
        sidelines: [
          {
            id: 'grun-rus-avoid-be6',
            kind: 'trap_avoid',
            title: 'Evitar 6...Ae6? antes de enrocar: 7.Db5+ castiga b7 y c6',
            deviator: 'b',
            triggerSan: 'Be6',
            replacesMainPly: true,
            verdict: 'imprecisa',
            whyTempting:
              'Atacar la dama blanca con ganancia de tiempo parece estupendo, pero sin haber enrocado todavía dejas libre el jaque molesto en b5 atacando b7.',
            steps: [
              {
                san: 'Qb5+',
                explanation:
                  '7.Db5+! ataca rey y peón b7 al mismo tiempo obligando a las Negras a tapar de forma incómoda.',
                arrows: [
                  { from: 'b5', to: 'e8', brush: 'red' },
                  { from: 'b5', to: 'b7', brush: 'red' },
                ],
                highlightSquares: [{ square: 'b5', brush: 'red' }],
              },
              {
                san: 'Bd7',
                explanation:
                  'El alfil que acababas de mover a e6 debe retroceder a d7 si no quieres perder b7 o regalar tiempos.',
                arrows: [{ from: 'd7', to: 'b5', brush: 'yellow' }],
              },
              {
                san: 'Qxb7',
                explanation:
                  'Las Blancas pueden incluso cobrar b7 (o jugar 8.Db3 consolidando todo el centro con dos tiempos gratis). Con 6...O-O jamás existe este problema.',
                arrows: [{ from: 'b7', to: 'a8', brush: 'red' }],
                highlightSquares: [{ square: 'b7', brush: 'red' }],
              },
            ],
            memoryRule:
              'En el Sistema Ruso (5.Db3 dxc4 6.Dxc4) enroca SIEMPRE 6...O-O primero; evita 6...Ae6? por el doble jaque 7.Db5+.',
          },
        ],
      },
      12: {
        narracion:
          '7.e4 corona el plan blanco del Sistema Ruso: centro perfecto d4-e4 sin debilidades estructurales. Sin embargo, el rey blanco sigue en e1 y la dama en c4 es un imán para tus peones.',
        visualArrows: [
          { from: 'e4', to: 'd5', brush: 'yellow' },
          { from: 'e4', to: 'f5', brush: 'yellow' },
        ],
        visualSquares: [{ square: 'e4', brush: 'yellow' }],
      },
      13: {
        narracion:
          '7...a6! inicia la Variante Húngara: preparas 8...b5 ganando un tiempo de oro sobre la dama blanca para desplegar el doble fianchetto (...Ab7) apuntando directamente al corazón del centro en e4.',
        visualArrows: [
          { from: 'b7', to: 'b5', brush: 'blue' },
          { from: 'c8', to: 'b7', brush: 'blue' },
        ],
        visualSquares: [
          { square: 'a6', brush: 'green' },
          { square: 'b5', brush: 'blue' },
        ],
      },
      14: {
        narracion:
          '8.Ae2 prepara el enroque rápido para poner al rey a cubierto antes de que se abra la posición. Lanzar 8.e5? sin desarrollar deja al caballo negro saltar hacia d5 con gran actividad.',
        visualArrows: [{ from: 'e1', to: 'g1', brush: 'yellow' }],
        visualSquares: [{ square: 'e2', brush: 'yellow' }],
        sidelines: [
          {
            id: 'grun-rus-punish-8e5',
            kind: 'trap_punish',
            title: 'Desvío precipitado: 8.e5? sobreextiende el centro y activa ...Ae6 y ...Cd5',
            deviator: 'w',
            triggerSan: 'e5',
            replacesMainPly: true,
            verdict: 'imprecisa',
            whyTempting:
              'Empujar e5 parece arrollar al caballo de f6, pero en realidad libera la magnífica casilla d5 para tus piezas y deja la dama blanca atrapada en c4.',
            steps: [
              {
                san: 'b5',
                explanation:
                  '8...b5! intermedia brutal: atacas primero a la dama blanca ganando espacio y rompiendo la coordinación enemiga.',
                arrows: [{ from: 'b5', to: 'c4', brush: 'red' }],
                highlightSquares: [{ square: 'b5', brush: 'green' }],
              },
              {
                san: 'Qb3',
                explanation:
                  'La dama tiene que huir a b3 o d3 dejando su centro sin apoyo real.',
                arrows: [{ from: 'b3', to: 'f7', brush: 'yellow' }],
              },
              {
                san: 'Nfd7',
                explanation:
                  '9...Cfd7! apunta a ...c5 demoliendo d4 y e5 al instante mientras el rey blanco sigue sin enrocar.',
                arrows: [
                  { from: 'c7', to: 'c5', brush: 'blue' },
                  { from: 'd7', to: 'e5', brush: 'red' },
                ],
                highlightSquares: [{ square: 'd7', brush: 'green' }],
              },
            ],
            memoryRule:
              'Si en la Húngara el blanco se lanza con 8.e5?, golpea primero con 8...b5! echando la dama y luego mina el centro con ...Cfd7 y ...c5.',
          },
        ],
      },
      15: {
        narracion:
          '8...b5! desaloja la dama blanca con ganancia de tiempo, asegura la casilla b7 para tu segundo alfil y prepara la ruptura ...c5. Ambos alfiles negros en b7 y g7 cruzarán fuego mortal sobre d4 y e4.',
        realThreat: 'Ataca a la dama en c4 y prepara ...Ab7 + ...c5 contra el centro blanco.',
        visualArrows: [
          { from: 'b5', to: 'c4', brush: 'red' },
          { from: 'c8', to: 'b7', brush: 'blue' },
          { from: 'c7', to: 'c5', brush: 'blue' },
        ],
        visualSquares: [
          { square: 'b5', brush: 'green' },
          { square: 'c4', brush: 'red' },
          { square: 'b7', brush: 'blue' },
        ],
      },
    },
    planVisuals: {
      structureZones: [
        { square: 'd4', tone: 'red' },
        { square: 'e4', tone: 'red' },
        { square: 'b5', tone: 'green' },
        { square: 'a6', tone: 'green' },
      ],
      structureHighlights: [
        { square: 'b5', brush: 'green' },
        { square: 'e4', brush: 'red' },
      ],
      structureArrows: [
        { from: 'b5', to: 'c4', brush: 'red' },
        { from: 'c7', to: 'c5', brush: 'blue' },
      ],
      whiteArrows: [
        { from: 'c4', to: 'd3', brush: 'yellow' },
        { from: 'e1', to: 'g1', brush: 'yellow' },
      ],
      whiteZones: [
        { square: 'c5', tone: 'yellow' },
        { square: 'e4', tone: 'yellow' },
      ],
      blackArrows: [
        { from: 'c8', to: 'b7', brush: 'green' },
        { from: 'c7', to: 'c5', brush: 'green' },
        { from: 'g7', to: 'd4', brush: 'blue' },
      ],
      blackZones: [
        { square: 'b7', tone: 'green' },
        { square: 'e4', tone: 'red' },
      ],
      linkedPawnStructureLabel: 'Centro blanco intacto (d4-e4) vs doble fianchetto húngaro (...a6, ...b5, ...Ab7, ...c5)',
      rememberSummary:
        'Contra el Sistema Ruso (5.Db3): toma 5...dxc4, enroca 6...O-O primero (sin caer en ...Ae6?), y cobra tiempos sobre la dama con 7...a6, 8...b5, ...Ab7 y ...c5.',
    },
  },

  // --------------------------------------------------------------------------
  // 2.4 Variante del Fianchetto (grunfeld-fianchetto)
  // 1.d4 Nf6 2.c4 g6 3.g3 Bg7 4.Bg2 d5 5.Nf3 O-O 6.O-O c6 7.cxd5 cxd5 8.Nc3 Ne4
  // --------------------------------------------------------------------------
  'grunfeld-fianchetto': {
    plies: {
      5: {
        narracion:
          '3...Ag7 desarrolla el alfil por la gran diagonal antes de definir el centro, dejando abiertas tanto la Grünfeld (4...d5) como estructuras flexibles.',
        visualArrows: [{ from: 'g7', to: 'd4', brush: 'green' }],
        visualSquares: [{ square: 'g7', brush: 'green' }],
      },
      7: {
        narracion:
          '4...d5 reta al fianchetto blanco de frente: ahora que Ag2 ya está instalado, las Blancas esperan que captures mal en d5 con el caballo. Tu plan es distinto: sostener d5 con peones (...c6) y quitarle toda mordida a Ag2.',
        visualArrows: [
          { from: 'd5', to: 'c4', brush: 'green' },
          { from: 'c7', to: 'c6', brush: 'blue' },
        ],
        visualSquares: [{ square: 'd5', brush: 'green' }],
      },
      9: {
        narracion:
          '5...O-O asegura primero tu rey en la misma configuración simétrica de fianchetto: ambos reyes quedan blindados, por lo que la batalla girará en torno al control de la columna c y de la casilla e4.',
        visualArrows: [{ from: 'c7', to: 'c6', brush: 'blue' }],
        visualSquares: [{ square: 'g8', brush: 'green' }],
      },
      11: {
        narracion:
          '6...c6 (Neo-Grünfeld) es la clave estratégica y táctica de la línea: blinda d5 con un peón para que nunca caigas en el error letal de retomar con caballo en la línea de fuego de Ag2.',
        visualArrows: [
          { from: 'c6', to: 'd5', brush: 'green' },
          { from: 'g2', to: 'd5', brush: 'red' },
        ],
        visualSquares: [
          { square: 'c6', brush: 'green' },
          { square: 'd5', brush: 'green' },
        ],
        sidelines: [
          {
            id: 'grun-fian-avoid-nc6-trap',
            kind: 'trap_avoid',
            title: 'Trampa clásica del fianchetto: no regales d5 en la diagonal de Ag2',
            deviator: 'b',
            triggerSan: 'Nc6',
            replacesMainPly: true,
            verdict: 'imprecisa',
            whyTempting:
              'Desarrollar el caballo a c6 parece muy activo, pero tras 7.cxd5 Cxd5? el alfil de g2 dispara a lo largo de la diagonal y las Blancas toman el centro con e4.',
            steps: [
              {
                san: 'cxd5',
                explanation:
                  '7.cxd5! aprovecha que no jugaste ...c6 para obligarte a retomar con pieza bajo el fuego de Ag2.',
                arrows: [
                  { from: 'g2', to: 'd5', brush: 'red' },
                  { from: 'd5', to: 'c6', brush: 'red' },
                ],
                highlightSquares: [{ square: 'd5', brush: 'red' }],
              },
              {
                san: 'Nxd5',
                explanation:
                  'Al recapturar con caballo en la diagonal de Ag2, el peón blanco de e2 avanza ganando un tiempo demoledor.',
                arrows: [{ from: 'e2', to: 'e4', brush: 'red' }],
              },
              {
                san: 'e4',
                explanation:
                  '8.e4! echa tu caballo de d5 y deja al blanco con un centro poderoso e4-d4 sin ningún peón doblado.',
                arrows: [
                  { from: 'e4', to: 'd5', brush: 'red' },
                  { from: 'd4', to: 'd5', brush: 'red' },
                ],
                highlightSquares: [{ square: 'e4', brush: 'red' }],
              },
            ],
            memoryRule:
              'En la Grünfeld del Fianchetto (Ag2), protege SIEMPRE d5 con 6...c6 para retomar ...cxd5 y jamás exponerte a e4 sobre tu caballo.',
          },
        ],
      },
      13: {
        narracion:
          '7...cxd5 consolida un peón central de granito en d5, despeja la casilla c6 para tu caballo de dama y abre la columna c para disputar de igual a igual con ...Cc6 y ...Tc8.',
        visualArrows: [
          { from: 'd5', to: 'e4', brush: 'green' },
          { from: 'b8', to: 'c6', brush: 'blue' },
        ],
        visualSquares: [
          { square: 'd5', brush: 'green' },
          { square: 'e4', brush: 'blue' },
        ],
      },
      15: {
        narracion:
          '8...Ce4! es el salto preciso que iguala de golpe: apoyado por el sólido peón de d5, atacas c3, cuestionas el control de la gran diagonal y si te comen en e4 abres una columna favorable atacando d4.',
        realThreat: 'Ataca al caballo de c3 y amenaza doblar peones blancos con ...Cxc3.',
        visualArrows: [
          { from: 'e4', to: 'c3', brush: 'red' },
          { from: 'd5', to: 'e4', brush: 'green' },
        ],
        visualSquares: [
          { square: 'e4', brush: 'green' },
          { square: 'c3', brush: 'red' },
        ],
        sidelines: [
          {
            id: 'grun-fian-punish-nxe4',
            kind: 'rival_alt',
            title: 'Si el blanco captura 9.Cxe4: retomas ...dxe4 y d4 queda bajo fuego',
            deviator: 'w',
            triggerSan: 'Nxe4',
            replacesMainPly: false,
            verdict: 'buena',
            whyTempting:
              'Quitarse de encima el caballo molesto de e4 parece simple, pero tras 9...dxe4 el peón negro ataca al caballo de f3 y descubre toda la diagonal del alfil de g7 sobre d4.',
            steps: [
              {
                san: 'dxe4',
                explanation:
                  '9...dxe4! ataca al caballo de f3 y abre de par en par la diagonal del alfil de g7 contra d4.',
                arrows: [
                  { from: 'e4', to: 'f3', brush: 'red' },
                  { from: 'g7', to: 'd4', brush: 'red' },
                ],
                highlightSquares: [
                  { square: 'e4', brush: 'green' },
                  { square: 'd4', brush: 'red' },
                ],
              },
              {
                san: 'Ng5',
                explanation:
                  'Si 10.Cg5 intentando recuperar en e4, el peón central blanco de d4 queda colgado.',
                arrows: [{ from: 'g5', to: 'e4', brush: 'yellow' }],
              },
              {
                san: 'Qxd4',
                explanation:
                  '10...Dxd4! (o 10...Dxd4 11.Dxd4 Axd4 12.Cxe4 Cc6) deja a las Negras con excelente actividad en la gran diagonal y sin debilidades.',
                arrows: [{ from: 'd4', to: 'b2', brush: 'green' }],
                highlightSquares: [{ square: 'd4', brush: 'green' }],
              },
            ],
            memoryRule:
              'Tras 8...Ce4, si el blanco toma 9.Cxe4, retoma 9...dxe4!: atacas f3 y descubres al alfil de g7 directamente sobre d4.',
          },
        ],
      },
    },
    planVisuals: {
      structureZones: [
        { square: 'd5', tone: 'green' },
        { square: 'e4', tone: 'green' },
        { square: 'd4', tone: 'yellow' },
        { square: 'c6', tone: 'blue' },
      ],
      structureHighlights: [
        { square: 'd5', brush: 'green' },
        { square: 'e4', brush: 'green' },
      ],
      structureArrows: [
        { from: 'e4', to: 'c3', brush: 'red' },
        { from: 'b8', to: 'c6', brush: 'green' },
      ],
      whiteArrows: [
        { from: 'c1', to: 'f4', brush: 'yellow' },
        { from: 'd1', to: 'b3', brush: 'yellow' },
      ],
      whiteZones: [
        { square: 'c1', tone: 'yellow' },
        { square: 'b7', tone: 'yellow' },
      ],
      blackArrows: [
        { from: 'b8', to: 'c6', brush: 'green' },
        { from: 'e4', to: 'c3', brush: 'blue' },
        { from: 'c8', to: 'f5', brush: 'blue' },
      ],
      blackZones: [
        { square: 'e4', tone: 'green' },
        { square: 'c4', tone: 'blue' },
      ],
      linkedPawnStructureLabel: 'Simetría Neo-Grünfeld (d5 vs d4) con columna c abierta y salto activo ...Ce4',
      rememberSummary:
        'Contra el Fianchetto (g3-Ag2), blinda d5 con 6...c6 (nunca retomes con caballo en la diagonal de Ag2), recaptura 7...cxd5 y salta 8...Ce4 para igualar cómodamente.',
    },
  },

  // --------------------------------------------------------------------------
  // 2.5 Línea Alfil f4 (grunfeld-bf4)
  // 1.d4 Nf6 2.c4 g6 3.Nc3 d5 4.Nf3 Bg7 5.Bf4 O-O 6.e3 c5 7.dxc5 Qa5 8.Rc1 dxc4
  // --------------------------------------------------------------------------
  'grunfeld-bf4': {
    plies: {
      8: {
        narracion:
          '5.Af4 desarrolla el alfil fuera de la cadena antes de jugar e3. Su punto ciego táctico es inmediato: al abandonar c1, deja el peón de b2 sin defensor y tu futura salida ...Da5 ganará veneno.',
        visualArrows: [{ from: 'f4', to: 'c7', brush: 'yellow' }],
        visualSquares: [
          { square: 'f4', brush: 'yellow' },
          { square: 'b2', brush: 'red' },
        ],
      },
      9: {
        narracion:
          '5...O-O asegura tu rey de inmediato para poder golpear el centro con ...c5 mientras el rey blanco sigue atrapado en e1.',
        visualArrows: [{ from: 'c7', to: 'c5', brush: 'blue' }],
        visualSquares: [{ square: 'g8', brush: 'green' }],
      },
      11: {
        narracion:
          '6...c5! es el golpe instantáneo contra el sistema tranquilo 6.e3: aprovechas tu ventaja de desarrollo y el alfil alejado en f4 para detonar la tensión central.',
        realThreat: 'Presiona d4 y amenaza ...Da5 explotando la vulnerabilidad de c3 y b2.',
        visualArrows: [
          { from: 'c5', to: 'd4', brush: 'red' },
          { from: 'g7', to: 'd4', brush: 'green' },
        ],
        visualSquares: [
          { square: 'c5', brush: 'green' },
          { square: 'd4', brush: 'red' },
        ],
      },
      12: {
        narracion:
          '7.dxc5 acepta el reto abriendo la gran diagonal h8-a1. Sin embargo, si las Blancas jugaran aquí el error de club 7.cxd5? Cxd5! tu presión sobre c3 y b2 se vuelve insoportable.',
        visualArrows: [{ from: 'g7', to: 'c3', brush: 'red' }],
        visualSquares: [{ square: 'c5', brush: 'yellow' }],
        sidelines: [
          {
            id: 'grun-bf4-punish-7cxd5',
            kind: 'trap_punish',
            title: 'Desvío táctico: 7.cxd5? Cxd5! castiga el centro con la diagonal de Ag7',
            deviator: 'w',
            triggerSan: 'cxd5',
            replacesMainPly: true,
            verdict: 'imprecisa',
            whyTempting:
              'Cambiar en d5 parece ganar espacio central, pero abre la gran diagonal justo cuando Af4 dejó indefenso el flanco de dama blanco.',
            steps: [
              {
                san: 'Nxd5',
                explanation:
                  '7...Cxd5! ataca c3 y f4 al mismo tiempo, aprovechando que el alfil de g7 apoya todo por rayos X.',
                arrows: [
                  { from: 'd5', to: 'c3', brush: 'red' },
                  { from: 'd5', to: 'f4', brush: 'red' },
                ],
                highlightSquares: [{ square: 'd5', brush: 'green' }],
              },
              {
                san: 'Nxd5',
                explanation:
                  'Si 8.Cxd5 Dxd5, tu dama domina el centro y presiona a2 y c4 con desarrollo abrumador.',
                arrows: [{ from: 'd5', to: 'e7', brush: 'yellow' }],
              },
              {
                san: 'Qxd5',
                explanation:
                  '8...Dxd5 deja a las Negras con fuerte ataque sobre a2 y ...cxd4 o ...Cc6 con plena iniciativa.',
                arrows: [
                  { from: 'd5', to: 'a2', brush: 'red' },
                  { from: 'c5', to: 'd4', brush: 'blue' },
                ],
                highlightSquares: [{ square: 'd5', brush: 'green' }],
              },
            ],
            memoryRule:
              'Ante 6.e3 c5, si el blanco toma 7.cxd5?, retoma 7...Cxd5! atacando c3 y f4 con toda la fuerza del alfil de g7.',
          },
        ],
      },
      13: {
        narracion:
          '7...Da5! es la jugada estrella de la Grünfeld contra Af4: clava al caballo de c3 contra el rey blanco, amenaza 8...Ce4 ganando material y apunta directamente al peón adelantado de c5.',
        realThreat: 'Clava c3 al rey en e1, amenaza 8...Ce4 y ataca el peón de c5.',
        visualArrows: [
          { from: 'a5', to: 'e1', brush: 'red' },
          { from: 'a5', to: 'c5', brush: 'green' },
          { from: 'f6', to: 'e4', brush: 'blue' },
        ],
        visualSquares: [
          { square: 'a5', brush: 'green' },
          { square: 'c3', brush: 'red' },
        ],
      },
      14: {
        narracion:
          '8.Tc1 es la única defensa ordenada para sostener c3 y esquivar la diagonal. Si el rival se lanza con el truco barato 8.Cb5? buscando Cc7, lo castigas con absoluta calma.',
        visualArrows: [{ from: 'c1', to: 'c3', brush: 'yellow' }],
        visualSquares: [{ square: 'c1', brush: 'yellow' }],
        sidelines: [
          {
            id: 'grun-bf4-punish-a3',
            kind: 'trap_punish',
            title: 'Error táctico rival: 8.a3? ignora la clavada de c3 y cae ante 8...Ce4!',
            deviator: 'w',
            triggerSan: 'a3',
            replacesMainPly: true,
            verdict: 'mala',
            whyTempting:
              'El blanco intenta proteger b4 y ganar espacio, olvidando que el caballo de c3 está clavado al rey en e1 por tu dama en a5.',
            steps: [
              {
                san: 'Ne4',
                explanation:
                  '8...Ce4! ataca el caballo clavado de c3 aprovechando también la presión de tu alfil de g7.',
                arrows: [
                  { from: 'e4', to: 'c3', brush: 'red' },
                  { from: 'a5', to: 'e1', brush: 'red' },
                ],
                highlightSquares: [{ square: 'c3', brush: 'red' }],
              },
              {
                san: 'b4',
                explanation:
                  'Intentar expulsar la dama llega tarde porque ...Axc3+ remata con jaque.',
                arrows: [{ from: 'g7', to: 'c3', brush: 'red' }],
                highlightSquares: [{ square: 'b4', brush: 'yellow' }],
              },
              {
                san: 'Bxc3+',
                explanation:
                  '9...Axc3+! gana pieza y desmantela el flanco de dama blanco con jaque.',
                arrows: [{ from: 'c3', to: 'e1', brush: 'red' }],
                highlightSquares: [{ square: 'c3', brush: 'green' }],
              },
            ],
            memoryRule:
              'Con la dama negra en a5 clavando c3 al rey en e1, cualquier jugada lenta como a3? se castiga al instante con ...Ce4!.',
          },
        ],
      },
      15: {
        narracion:
          '8...dxc4 abre la columna d para tu torre (amenazando ...Td8 sobre la dama blanca), obliga al alfil de f1 a mover para recuperar c4 y te garantiza recuperar c5 con un desarrollo arrasador.',
        realThreat: 'Abre la columna d y prepara ...Dxc5 o ...Ae6 con ventaja de desarrollo.',
        visualArrows: [
          { from: 'f8', to: 'd8', brush: 'blue' },
          { from: 'a5', to: 'c5', brush: 'green' },
        ],
        visualSquares: [
          { square: 'c4', brush: 'green' },
          { square: 'c5', brush: 'red' },
        ],
      },
    },
    planVisuals: {
      structureZones: [
        { square: 'c5', tone: 'red' },
        { square: 'c3', tone: 'red' },
        { square: 'd8', tone: 'green' },
        { square: 'g7', tone: 'green' },
      ],
      structureHighlights: [
        { square: 'a5', brush: 'green' },
        { square: 'c5', brush: 'red' },
      ],
      structureArrows: [
        { from: 'a5', to: 'c5', brush: 'green' },
        { from: 'f8', to: 'd8', brush: 'blue' },
      ],
      whiteArrows: [
        { from: 'f1', to: 'c4', brush: 'yellow' },
        { from: 'e1', to: 'g1', brush: 'yellow' },
      ],
      whiteZones: [
        { square: 'c4', tone: 'yellow' },
        { square: 'e1', tone: 'red' },
      ],
      blackArrows: [
        { from: 'a5', to: 'c5', brush: 'green' },
        { from: 'f8', to: 'd8', brush: 'green' },
        { from: 'b8', to: 'c6', brush: 'blue' },
      ],
      blackZones: [
        { square: 'c3', tone: 'red' },
        { square: 'd8', tone: 'green' },
      ],
      linkedPawnStructureLabel: 'Centro abierto con presión en la gran diagonal y columna d contra el rey sin enrocar',
      rememberSummary:
        'Contra 5.Af4 y 6.e3 enroca y golpea enseguida con 6...c5!, 7...Da5! y 8...dxc4: la doble presión sobre c3 y c5 te da iniciativa inmediata.',
    },
  },

  // --------------------------------------------------------------------------
  // 2.6 Anti-Grünfeld 3.f3 (grunfeld-anti)
  // 1.d4 Nf6 2.c4 g6 3.f3 d5 4.cxd5 Nxd5 5.e4 Nb6 6.Nc3 Bg7 7.Be3 O-O 8.Qd2 Nc6
  // --------------------------------------------------------------------------
  'grunfeld-anti': {
    plies: {
      4: {
        narracion:
          '3.f3 (Anti-Grünfeld) busca impedir ...Cxc3 y montar un centro enorme con e4. El precio oculto es real: debilita las diagonales del rey blanco (e1-h4 y a7-g1) y deja al caballo de g1 sin su mejor casilla.',
        visualArrows: [{ from: 'f3', to: 'e4', brush: 'yellow' }],
        visualSquares: [
          { square: 'f3', brush: 'red' },
          { square: 'e4', brush: 'yellow' },
        ],
      },
      5: {
        narracion:
          '3...d5! responde fiel al ADN Grünfeld: en vez de dejar que el blanco arme e4 con calma, golpeas el centro ya aprovechando que su desarrollo está atrasado.',
        realThreat: 'Ataca c4 e impide que las Blancas construyan e4 sin resistencia.',
        visualArrows: [
          { from: 'd5', to: 'c4', brush: 'red' },
          { from: 'd5', to: 'e4', brush: 'green' },
        ],
        visualSquares: [{ square: 'd5', brush: 'green' }],
      },
      6: {
        narracion:
          '4.cxd5 acepta la batalla central para ganar un tiempo con 5.e4. Si el rival intenta saltarse el cambio con 4.e4?, demueles su centro al instante.',
        visualArrows: [{ from: 'f6', to: 'd5', brush: 'green' }],
        visualSquares: [{ square: 'd5', brush: 'yellow' }],
        sidelines: [
          {
            id: 'grun-anti-punish-4e4',
            kind: 'trap_punish',
            title: 'Desvío ambicioso: 4.e4? sin cambiar primero cae ante 4...dxe4 y ...e5!',
            deviator: 'w',
            triggerSan: 'e4',
            replacesMainPly: true,
            verdict: 'imprecisa',
            whyTempting:
              'Ocupar todo el centro de golpe parece temible, pero deja al rey blanco desnudo en e1 mientras tus piezas abren las líneas centrales.',
            steps: [
              {
                san: 'dxe4',
                explanation:
                  '4...dxe4! obliga a las Blancas a recapturar con el peón de f3 abriendo la diagonal e1-h4.',
                arrows: [{ from: 'e4', to: 'f3', brush: 'red' }],
                highlightSquares: [{ square: 'e4', brush: 'green' }],
              },
              {
                san: 'fxe4',
                explanation:
                  'Ahora el peón de e4 está sobrecargado y el rey blanco todavía no puede enrocar.',
                arrows: [{ from: 'e4', to: 'd5', brush: 'yellow' }],
              },
              {
                san: 'e5',
                explanation:
                  '5...e5! golpea d4 de inmediato (si 6.dxe5? Dxd1+ 7.Rxd1 Cg4 ganando el peón e5 con ventaja enorme).',
                arrows: [
                  { from: 'e5', to: 'd4', brush: 'red' },
                  { from: 'd8', to: 'h4', brush: 'blue' },
                ],
                highlightSquares: [{ square: 'e5', brush: 'green' }],
              },
            ],
            memoryRule:
              'En la Anti-Grünfeld 3.f3 d5, si el blanco empuja 4.e4? sin cambiar en d5, responde 4...dxe4 5.fxe4 e5! volando su centro.',
          },
        ],
      },
      9: {
        narracion:
          '5...Cb6 es la retirada más venenosa: a diferencia de ...Cf6, el caballo no bloquea al alfil de g7 y vigila la casilla c4 para invadirla si las Blancas avanzan d5.',
        visualArrows: [
          { from: 'b6', to: 'c4', brush: 'blue' },
          { from: 'f8', to: 'g7', brush: 'blue' },
        ],
        visualSquares: [
          { square: 'b6', brush: 'green' },
          { square: 'c4', brush: 'blue' },
        ],
      },
      11: {
        narracion:
          '6...Ag7 instala tu alfil de fianchetto apuntando directamente a d4 y protegiendo tu futuro enroque frente al plan blanco de enroque largo (Dd2, O-O-O y Ah6).',
        visualArrows: [{ from: 'g7', to: 'd4', brush: 'green' }],
        visualSquares: [{ square: 'g7', brush: 'green' }],
      },
      13: {
        narracion:
          '7...O-O completa la seguridad de tu rey. Mientras el blanco todavía necesita Dd2 y O-O-O (o desarrollar el flanco de rey bloqueado por f3), tú ya estás listo para golpear d4.',
        visualArrows: [{ from: 'b8', to: 'c6', brush: 'blue' }],
        visualSquares: [{ square: 'g8', brush: 'green' }],
      },
      15: {
        narracion:
          '8...Cc6 ataca d4 y prepara el golpe temático 9...e5! demoliendo el centro blanco mientras su rey aún sigue en e1. Si las Blancas cierran con 9.d5?, tu caballo salta a e5 rumbo a la casilla soñada c4.',
        realThreat: 'Presiona d4 y amenaza 9...e5! abriendo el centro contra el rey blanco.',
        visualArrows: [
          { from: 'c6', to: 'd4', brush: 'red' },
          { from: 'g7', to: 'd4', brush: 'red' },
          { from: 'e7', to: 'e5', brush: 'blue' },
        ],
        visualSquares: [
          { square: 'c6', brush: 'green' },
          { square: 'd4', brush: 'red' },
        ],
        sidelines: [
          {
            id: 'grun-anti-punish-9d5',
            kind: 'rival_alt',
            title: 'Si el blanco cierra con 9.d5: tu caballo viaja a e5 y c4 paralizando el flanco',
            deviator: 'w',
            triggerSan: 'd5',
            replacesMainPly: false,
            verdict: 'buena',
            whyTempting:
              'Ganar espacio expulsando al caballo de c6 parece muy cómodo, pero concede las casillas negras e5 y c4 a tus caballos y abre toda la diagonal de Ag7.',
            steps: [
              {
                san: 'Ne5',
                explanation:
                  '9...Ce5! ocupa el puesto central recién regalado y amenaza saltar al instante a c4 atacando la dama y el alfil de e3.',
                arrows: [
                  { from: 'e5', to: 'c4', brush: 'red' },
                  { from: 'g7', to: 'c3', brush: 'blue' },
                ],
                highlightSquares: [
                  { square: 'e5', brush: 'green' },
                  { square: 'c4', brush: 'red' },
                ],
              },
              {
                san: 'b3',
                explanation:
                  'Las Blancas deben gastar un tiempo en b3 para frenar ...Cc4, debilitando la gran diagonal oscura.',
                arrows: [{ from: 'b3', to: 'c4', brush: 'yellow' }],
              },
              {
                san: 'e6',
                explanation:
                  '10...e6! golpea la punta d5 antes de que el blanco enroque, logrando un contrajuego espléndido en toda la posición.',
                arrows: [{ from: 'e6', to: 'd5', brush: 'red' }],
                highlightSquares: [{ square: 'e6', brush: 'green' }],
              },
            ],
            memoryRule:
              'En la Anti-Grünfeld, si tras 8...Cc6 el blanco cierra con 9.d5, salta 9...Ce5! apuntando a c4 y mina el centro con ...e6.',
          },
        ],
      },
    },
    planVisuals: {
      structureZones: [
        { square: 'd4', tone: 'red' },
        { square: 'e4', tone: 'yellow' },
        { square: 'f3', tone: 'red' },
        { square: 'c4', tone: 'green' },
      ],
      structureHighlights: [
        { square: 'd4', brush: 'red' },
        { square: 'e5', brush: 'green' },
      ],
      structureArrows: [
        { from: 'e7', to: 'e5', brush: 'green' },
        { from: 'g7', to: 'd4', brush: 'red' },
      ],
      whiteArrows: [
        { from: 'e1', to: 'c1', brush: 'yellow' },
        { from: 'e3', to: 'h6', brush: 'red' },
      ],
      whiteZones: [
        { square: 'h6', tone: 'red' },
        { square: 'd5', tone: 'yellow' },
      ],
      blackArrows: [
        { from: 'e7', to: 'e5', brush: 'green' },
        { from: 'b6', to: 'c4', brush: 'blue' },
        { from: 'c6', to: 'd4', brush: 'red' },
      ],
      blackZones: [
        { square: 'e5', tone: 'green' },
        { square: 'c4', tone: 'blue' },
      ],
      linkedPawnStructureLabel: 'Centro blanco f3-e4-d4 sin desarrollo real vs golpe negro ...e5 y control de c4',
      rememberSummary:
        'Contra la Anti-Grünfeld (3.f3), golpea igual con 3...d5!, retira el caballo a b6 (vigilando c4), enroca y bombardea d4 con 8...Cc6 y ...e5!.',
    },
  },
};

// ============================================================================
// 3. DEFENSA BENONI MODERNA (benoni)
// ============================================================================
export const BENONI_ENRICHMENT: RepertoireEnrichmentMap = {
  // --------------------------------------------------------------------------
  // 3.1 Benoni Clásica (benoni-classical)
  // 1.d4 Nf6 2.c4 c5 3.d5 e6 4.Nc3 exd5 5.cxd5 d6 6.e4 g6 7.Nf3 Bg7 8.Be2 O-O 9.O-O Re8
  // --------------------------------------------------------------------------
  'benoni-classical': {
    plies: {
      5: {
        narracion:
          '3...e6 inaugura la Benoni Moderna: provocas el cambio en d5 para abrir la columna e, despejar la gran diagonal a tu futuro alfil de g7 y forjar una estructura profundamente asimétrica para jugar a ganar con Negras.',
        visualArrows: [
          { from: 'e6', to: 'd5', brush: 'red' },
          { from: 'c5', to: 'd4', brush: 'green' },
        ],
        visualSquares: [
          { square: 'e6', brush: 'green' },
          { square: 'd5', brush: 'yellow' },
        ],
      },
      9: {
        narracion:
          '5...d6 fija la estructura Benoni definitiva: aceptas un peón retrasado en d6 a cambio de la columna semiabierta e, la casilla e5 para tus piezas y una mayoría móvil 3 contra 2 en el flanco de dama (...a6 y ...b5).',
        visualArrows: [
          { from: 'd6', to: 'e5', brush: 'green' },
          { from: 'g7', to: 'g6', brush: 'blue' },
        ],
        visualSquares: [
          { square: 'd6', brush: 'yellow' },
          { square: 'e5', brush: 'blue' },
        ],
        zoneSquares: [
          { square: 'a7', tone: 'green' },
          { square: 'b7', tone: 'green' },
          { square: 'c5', tone: 'green' },
          { square: 'd6', tone: 'yellow' },
        ],
      },
      11: {
        narracion:
          '6...g6 prepara el fianchetto del gran motor de la Benoni: el alfil de g7. Protege las casillas oscuras de tu rey Y dispara a lo largo de toda la diagonal hacia c3 y b2.',
        visualArrows: [{ from: 'f8', to: 'g7', brush: 'blue' }],
        visualSquares: [{ square: 'g6', brush: 'green' }],
      },
      13: {
        narracion:
          '7...Ag7 completa el fianchetto: ahora el alfil de g7 y tu futura torre en e8 forman una tenaza que frena e4-e5 y hace temblar la diagonal larga blanca.',
        visualArrows: [
          { from: 'g7', to: 'c3', brush: 'green' },
          { from: 'g7', to: 'b2', brush: 'blue' },
        ],
        visualSquares: [{ square: 'g7', brush: 'green' }],
      },
      15: {
        narracion:
          '8...O-O pone a tu rey bajo el escudo de g7 y libera inmediatamente la torre de f8 para ocupar la columna semiabierta e.',
        visualArrows: [{ from: 'f8', to: 'e8', brush: 'blue' }],
        visualSquares: [{ square: 'g8', brush: 'green' }],
      },
      17: {
        narracion:
          '9...Te8! es la jugada clave de la Benoni Clásica: atacas e4 al instante obligando a las Blancas a defenderlo con 10.Cd2 (tapando temporalmente su alfil de c1) mientras tú preparas ...Ca6-c7, ...a6 y la ruptura ...b5.',
        realThreat: 'Ataca directamente el peón central de e4 en la columna semiabierta.',
        visualArrows: [
          { from: 'e8', to: 'e4', brush: 'red' },
          { from: 'b8', to: 'a6', brush: 'blue' },
          { from: 'a7', to: 'a6', brush: 'blue' },
        ],
        visualSquares: [
          { square: 'e8', brush: 'green' },
          { square: 'e4', brush: 'red' },
        ],
        sidelines: [
          {
            id: 'ben-class-punish-10e5',
            kind: 'trap_punish',
            title: 'Ruptura prematura rival: 10.e5? sin apoyo regala el peón central',
            deviator: 'w',
            triggerSan: 'e5',
            replacesMainPly: false,
            verdict: 'mala',
            whyTempting:
              'Empujar e5 es el plan soñado del blanco en la Benoni, pero hacerlo aquí sin Te1 ni Cd2 de respaldo simplemente cuelga el peón central en la columna e.',
            steps: [
              {
                san: 'dxe5',
                explanation:
                  '10...dxe5! captura el peón con ganancia de espacio y abre tu alfil de c8 y la casilla d6.',
                arrows: [{ from: 'e5', to: 'f4', brush: 'green' }],
                highlightSquares: [{ square: 'e5', brush: 'green' }],
              },
              {
                san: 'd6',
                explanation:
                  'Si 11.d6 buscando crear una cuña molesta, ese peón avanzado queda completamente aislado y sin defensores.',
                arrows: [{ from: 'd6', to: 'c7', brush: 'yellow' }],
              },
              {
                san: 'Nc6',
                explanation:
                  '11...Cc6 rodea el peón de d6 y domina la casilla d4; las Negras tienen un peón limpio de más y piezas súper activas.',
                arrows: [
                  { from: 'c6', to: 'd4', brush: 'green' },
                  { from: 'e5', to: 'e4', brush: 'blue' },
                ],
                highlightSquares: [{ square: 'd6', brush: 'red' }],
              },
            ],
            memoryRule:
              'En la Benoni Clásica, si el blanco empuja 10.e5? antes de respaldarlo con Cd2/Te1, come 10...dxe5 y rodea la falsa cuña.',
          },
          {
            id: 'ben-class-avoid-nxe4',
            kind: 'trap_avoid',
            title: 'Evitar 9...Cxe4?? sin haber desviado al caballo de c3',
            deviator: 'b',
            triggerSan: 'Nxe4',
            replacesMainPly: true,
            verdict: 'mala',
            whyTempting:
              'El peón de e4 parece tentador cuando la diagonal de g7 apunta a c3, pero sin haber desviado al caballo de c3 (como en la Variante Moderna con ...b5), pierdes pieza.',
            steps: [
              {
                san: 'Nxe4',
                explanation:
                  '10.Cxe4 captura limpiamente porque tu alfil de g7 no tiene ningún golpe táctico suficiente contra la posición blanca ya enrocada.',
                arrows: [{ from: 'e4', to: 'd6', brush: 'red' }],
                highlightSquares: [{ square: 'e4', brush: 'red' }],
              },
              {
                san: 'Re8',
                explanation:
                  'Si intentas clavar el caballo con 10...Te8 buscando recuperarlo, el blanco defiende e4 con total facilidad.',
                arrows: [{ from: 'e8', to: 'e4', brush: 'yellow' }],
              },
              {
                san: 'Bd3',
                explanation:
                  '11.Ad3 sostiene el caballo de e4 sin problemas y las Blancas conservan una pieza limpia de ventaja.',
                arrows: [{ from: 'd3', to: 'e4', brush: 'red' }],
                highlightSquares: [{ square: 'e4', brush: 'red' }],
              },
            ],
            memoryRule:
              'En la Benoni, ...Cxe4 solo funciona cuando ...b5 desvía primero al caballo de c3; de lo contrario juega siempre 9...Te8.',
          },
        ],
      },
    },
    planVisuals: {
      structureZones: [
        { square: 'a7', tone: 'green' },
        { square: 'b7', tone: 'green' },
        { square: 'c5', tone: 'green' },
        { square: 'd5', tone: 'yellow' },
        { square: 'e4', tone: 'red' },
      ],
      structureHighlights: [
        { square: 'e4', brush: 'red' },
        { square: 'd6', brush: 'yellow' },
      ],
      structureArrows: [
        { from: 'e8', to: 'e4', brush: 'red' },
        { from: 'b7', to: 'b5', brush: 'green' },
      ],
      whiteArrows: [
        { from: 'f3', to: 'd2', brush: 'yellow' },
        { from: 'a2', to: 'a4', brush: 'yellow' },
      ],
      whiteZones: [
        { square: 'e5', tone: 'yellow' },
        { square: 'c4', tone: 'yellow' },
      ],
      blackArrows: [
        { from: 'b8', to: 'a6', brush: 'green' },
        { from: 'a7', to: 'a6', brush: 'blue' },
        { from: 'e8', to: 'e4', brush: 'red' },
      ],
      blackZones: [
        { square: 'b5', tone: 'green' },
        { square: 'e5', tone: 'blue' },
      ],
      linkedPawnStructureLabel: 'Asimetría Benoni: mayoría blanca central (d5-e4) vs mayoría negra en el ala de dama (a7-b7-c5)',
      rememberSummary:
        'En la Benoni Clásica presiona e4 con 9...Te8, recoloca tu caballo por ...Ca6-c7 (o ...Cbd7-e5) y prepara la ruptura ...a6 + ...b5 sin temer el centro blanco.',
    },
  },

  // --------------------------------------------------------------------------
  // 3.2 Variante del Fianchetto (benoni-fianchetto)
  // 1.d4 Nf6 2.c4 c5 3.d5 e6 4.Nc3 exd5 5.cxd5 d6 6.Nf3 g6 7.g3 Bg7 8.Bg2 O-O 9.O-O Re8
  // --------------------------------------------------------------------------
  'benoni-fianchetto': {
    plies: {
      10: {
        narracion:
          '6.Cf3 omite e4 y anuncia la Variante del Fianchetto: las Blancas prefieren un duelo posicional sobre la gran diagonal h1-a8 antes de comprometer su peón e.',
        visualArrows: [{ from: 'g2', to: 'g3', brush: 'yellow' }],
        visualSquares: [{ square: 'f3', brush: 'yellow' }],
      },
      12: {
        narracion:
          '7.g3 prepara Ag2 para contrarrestar tu estrella de g7 y blinda el enroque blanco. Sin el peón en e4, el peligro de una ruptura blanca rápida e5 desaparece por completo.',
        visualArrows: [{ from: 'f1', to: 'g2', brush: 'yellow' }],
        visualSquares: [{ square: 'g3', brush: 'yellow' }],
      },
      13: {
        narracion:
          '7...Ag7 acepta el duelo directo de alfiles en las grandes diagonales mientras deja el camino listo para enrocar y lanzar tu expansión en el ala de dama.',
        visualArrows: [{ from: 'g7', to: 'c3', brush: 'green' }],
        visualSquares: [{ square: 'g7', brush: 'green' }],
      },
      15: {
        narracion:
          '8...O-O pone a salvo a tu rey en una fortaleza de fianchetto muy segura; aquí ningún bando tiene ataque directo al rey, así que mandan la columna e y la carrera entre c4-a4 y ...b5.',
        visualArrows: [{ from: 'f8', to: 'e8', brush: 'blue' }],
        visualSquares: [{ square: 'g8', brush: 'green' }],
      },
      17: {
        narracion:
          '9...Te8 toma la columna semiabierta e con máxima precisión: frenas el cómodo avance blanco e4 y preparas ...a6, ...Cbd7 y ...Tb8 para imponer tu ruptura ...b5.',
        visualArrows: [
          { from: 'e8', to: 'e4', brush: 'green' },
          { from: 'a7', to: 'a6', brush: 'blue' },
          { from: 'b8', to: 'd7', brush: 'blue' },
        ],
        visualSquares: [
          { square: 'e8', brush: 'green' },
          { square: 'e4', brush: 'blue' },
        ],
        sidelines: [
          {
            id: 'ben-fian-punish-10e4',
            kind: 'rival_alt',
            title: 'Si el blanco juega 10.e4 sin frenar ...b5: golpeas con 10...b5!',
            deviator: 'w',
            triggerSan: 'e4',
            replacesMainPly: false,
            verdict: 'imprecisa',
            whyTempting:
              'Ocupar el centro con e4 parece tentador, pero sin a4 previo ni apoyo suficiente sobre e4, la ruptura negra ...b5 desborda el flanco de dama.',
            steps: [
              {
                san: 'b5',
                explanation:
                  '10...b5! explota que el alfil está en g2 (no defendiendo b5) y amenaza ...b4 echando al defensor de e4.',
                arrows: [
                  { from: 'b5', to: 'b4', brush: 'red' },
                  { from: 'e8', to: 'e4', brush: 'red' },
                ],
                highlightSquares: [{ square: 'b5', brush: 'green' }],
              },
              {
                san: 'Re1',
                explanation:
                  'Las Blancas deben defender e4 (si 11.Cxb5? Cxe4 deja al negro con piezas súper activas y presión sobre f2).',
                arrows: [{ from: 'e1', to: 'e4', brush: 'yellow' }],
              },
              {
                san: 'b4',
                explanation:
                  '11...b4! gana espacio masivo en el ala de dama y desaloja al caballo de c3 mientras tu alfil de g7 domina toda la diagonal.',
                arrows: [
                  { from: 'b4', to: 'c3', brush: 'red' },
                  { from: 'c8', to: 'a6', brush: 'blue' },
                ],
                highlightSquares: [{ square: 'b4', brush: 'green' }],
              },
            ],
            memoryRule:
              'En la Benoni del Fianchetto tras 9...Te8, si el blanco juega 10.e4 sin a4 previo, responde 10...b5! ganando el flanco de dama.',
          },
          {
            id: 'ben-fian-avoid-a6-first',
            kind: 'own_alt',
            title: 'Alternativa de orden: 9...a6 permite 10.a4 frenando ...b5',
            deviator: 'b',
            triggerSan: 'a6',
            replacesMainPly: true,
            verdict: 'buena',
            whyTempting:
              'Preparar ...b5 de inmediato con 9...a6 es jugable, pero avisa demasiado pronto y las Blancas responden con la profilaxis 10.a4 antes de que tu torre controle e4.',
            steps: [
              {
                san: 'a4',
                explanation:
                  '10.a4! congela b5 de golpe y reserva Cd2-c4 atacando el peón retrasado de d6.',
                arrows: [
                  { from: 'a4', to: 'b5', brush: 'red' },
                  { from: 'f3', to: 'd2', brush: 'yellow' },
                ],
                highlightSquares: [{ square: 'b5', brush: 'red' }],
              },
              {
                san: 'Re8',
                explanation:
                  'Tienes que jugar 10...Te8 igualmente, solo que ahora 11.Cd2 ya apunta a c4 con comodidad.',
                arrows: [{ from: 'e8', to: 'e4', brush: 'green' }],
              },
              {
                san: 'Nd2',
                explanation:
                  'El caballo blanco llega a c4 con gran presión sobre d6; jugar 9...Te8 primero mantiene más presión y flexibilidad.',
                arrows: [{ from: 'd2', to: 'c4', brush: 'red' }],
                highlightSquares: [{ square: 'c4', brush: 'red' }],
              },
            ],
            memoryRule:
              'En la Benoni del Fianchetto coloca primero 9...Te8 vigilando e4 y solo después prepara ...Cbd7, ...a6 y ...b5.',
          },
        ],
      },
    },
    planVisuals: {
      structureZones: [
        { square: 'b5', tone: 'green' },
        { square: 'e5', tone: 'green' },
        { square: 'd6', tone: 'yellow' },
        { square: 'c4', tone: 'red' },
      ],
      structureHighlights: [
        { square: 'e5', brush: 'green' },
        { square: 'd6', brush: 'yellow' },
      ],
      structureArrows: [
        { from: 'b7', to: 'b5', brush: 'green' },
        { from: 'e8', to: 'e4', brush: 'blue' },
      ],
      whiteArrows: [
        { from: 'a2', to: 'a4', brush: 'yellow' },
        { from: 'f3', to: 'd2', brush: 'yellow' },
      ],
      whiteZones: [
        { square: 'c4', tone: 'yellow' },
        { square: 'd6', tone: 'red' },
      ],
      blackArrows: [
        { from: 'b8', to: 'd7', brush: 'green' },
        { from: 'a7', to: 'a6', brush: 'blue' },
        { from: 'a8', to: 'b8', brush: 'blue' },
      ],
      blackZones: [
        { square: 'e5', tone: 'green' },
        { square: 'b5', tone: 'green' },
      ],
      linkedPawnStructureLabel: 'Benoni posicional sin e4: lucha estratégica por c4, e5 y la ruptura ...b5',
      rememberSummary:
        'Contra la Benoni del Fianchetto (g3-Ag2) no temas e5: toma la columna con 9...Te8, instala un caballo en e5 y prepara ...a6, ...Tb8 y ...b5.',
    },
  },

  // --------------------------------------------------------------------------
  // 3.3 Sistema Moderno / Flick-Knife (benoni-modern)
  // 1.d4 Nf6 2.c4 c5 3.d5 e6 4.Nc3 exd5 5.cxd5 d6 6.e4 g6 7.Nf3 Bg7 8.h3 O-O 9.Bd3 b5
  // --------------------------------------------------------------------------
  'benoni-modern': {
    plies: {
      10: {
        narracion:
          '6.e4 marca la ambición blanca de dominar el centro y preparar e5. Tu respuesta ...g6 y ...Ag7 convierte toda la diagonal oscura en tu lanzadera táctica.',
        visualArrows: [{ from: 'e4', to: 'e5', brush: 'yellow' }],
        visualSquares: [{ square: 'e4', brush: 'yellow' }],
      },
      14: {
        narracion:
          '8.h3 es una profilaxis moderna contra ...Ag4 para desarrollar el alfil a d3 sin clavadas. El coste de tiempo es clave: el rey blanco sigue en e1, lo que prepara el golpe táctico ...b5!.',
        visualArrows: [{ from: 'h3', to: 'g4', brush: 'yellow' }],
        visualSquares: [
          { square: 'h3', brush: 'yellow' },
          { square: 'e1', brush: 'red' },
        ],
      },
      15: {
        narracion:
          '8...O-O asegura a tu rey ANTES de encender la mecha en el flanco de dama. Como tu rey ya está a salvo y el blanco aún no ha enrocado, el sacrificio temático 9...b5! funcionará con precisión de reloj.',
        visualArrows: [{ from: 'b7', to: 'b5', brush: 'blue' }],
        visualSquares: [{ square: 'g8', brush: 'green' }],
      },
      16: {
        narracion:
          '9.Ad3 coloca el alfil mirando hacia h7 y defiende e4, pero deja al rey blanco un turno más en el centro y abre la puerta al célebre truco táctico de la Benoni Moderna.',
        visualArrows: [
          { from: 'd3', to: 'h7', brush: 'red' },
          { from: 'd3', to: 'e4', brush: 'yellow' },
        ],
        visualSquares: [{ square: 'd3', brush: 'yellow' }],
      },
      17: {
        narracion:
          '¡9...b5! es el sacrificio táctico más famoso de toda la Benoni: parece que cuelgas un peón, pero si 10.Axb5? cae en 10...Cxe4! 11.Cxe4 Da5+! recuperando la pieza con centro destrozado, y si 10.Cxb5? desvías al defensor de e4.',
        realThreat: 'Amenaza 10...c4 encerrando el alfil de d3 o 10...b4 desviando al defensor de e4.',
        visualArrows: [
          { from: 'b5', to: 'b4', brush: 'blue' },
          { from: 'c5', to: 'c4', brush: 'red' },
          { from: 'f6', to: 'e4', brush: 'green' },
        ],
        visualSquares: [
          { square: 'b5', brush: 'green' },
          { square: 'e4', brush: 'red' },
        ],
        zoneSquares: [
          { square: 'e1', tone: 'red' },
          { square: 'b5', tone: 'green' },
        ],
        sidelines: [
          {
            id: 'ben-mod-trap-bxb5',
            kind: 'trap_punish',
            title: 'Trampa mortal: 10.Axb5? pierde el centro ante 10...Cxe4! y 11...Da5+!',
            deviator: 'w',
            triggerSan: 'Bxb5',
            replacesMainPly: false,
            verdict: 'mala',
            whyTempting:
              'Comer el peón de b5 con el alfil parece ganar material limpio y mantener el control de e4; en realidad desprotege e4 y deja al alfil de b5 expuesto a un doble de dama.',
            steps: [
              {
                san: 'Nxe4',
                explanation:
                  '10...Cxe4! captura el peón central aprovechando que el alfil de d3 acaba de abandonar su defensa.',
                arrows: [
                  { from: 'e4', to: 'c3', brush: 'red' },
                  { from: 'd8', to: 'a5', brush: 'blue' },
                ],
                highlightSquares: [{ square: 'e4', brush: 'green' }],
              },
              {
                san: 'Nxe4',
                explanation:
                  'Si las Blancas retoman el caballo en e4, se activa el ataque doble decisivo sobre el rey sin enrocar y el alfil de b5.',
                arrows: [{ from: 'e4', to: 'd6', brush: 'yellow' }],
              },
              {
                san: 'Qa5+',
                explanation:
                  '11...Da5+! jaque al rey en e1 y ataque directo al alfil sin defensa de b5: recuperas la pieza con un peón central extra y posición ganadora.',
                arrows: [
                  { from: 'a5', to: 'e1', brush: 'red' },
                  { from: 'a5', to: 'b5', brush: 'red' },
                ],
                highlightSquares: [
                  { square: 'a5', brush: 'green' },
                  { square: 'b5', brush: 'red' },
                ],
              },
            ],
            memoryRule:
              'Tras 9.Ad3 b5!, si el rival muerde 10.Axb5?, castiga de memoria con 10...Cxe4! 11.Cxe4 Da5+! ganando el alfil y el centro.',
          },
          {
            id: 'ben-mod-trap-nxb5',
            kind: 'rival_alt',
            title: 'Captura con caballo 10.Cxb5: desvías al defensor de e4 y activas ...Te8!',
            deviator: 'w',
            triggerSan: 'Nxb5',
            replacesMainPly: false,
            verdict: 'buena',
            whyTempting:
              'Comer con caballo evita el doble en b5, pero desvía al caballo de c3 que protegía e4 y abre la puerta al contragolpe ...Te8 y ...Cxe4.',
            steps: [
              {
                san: 'Re8',
                explanation:
                  '10...Te8! clava la presión sobre e4 aprovechando que el caballo ya no defiende desde c3 y el rey blanco sigue en e1.',
                arrows: [
                  { from: 'e8', to: 'e4', brush: 'red' },
                  { from: 'f6', to: 'e4', brush: 'red' },
                ],
                highlightSquares: [
                  { square: 'e8', brush: 'green' },
                  { square: 'e4', brush: 'red' },
                ],
              },
              {
                san: 'O-O',
                explanation:
                  'Si el blanco enroca confiando en que d3 sostiene e4, ahora sí llega la captura táctica.',
                arrows: [{ from: 'd3', to: 'e4', brush: 'yellow' }],
              },
              {
                san: 'Nxe4',
                explanation:
                  '11...Cxe4! recupera el peón con enorme actividad (si 12.Axe4 Txe4 tienes pareja de alfiles y toda la iniciativa).',
                arrows: [
                  { from: 'e4', to: 'f2', brush: 'red' },
                  { from: 'g7', to: 'b2', brush: 'blue' },
                ],
                highlightSquares: [{ square: 'e4', brush: 'green' }],
              },
            ],
            memoryRule:
              'Si tras 9...b5! las Blancas capturan 10.Cxb5, responde 10...Te8! y recupera en e4 con piezas súper activas.',
          },
        ],
      },
    },
    planVisuals: {
      structureZones: [
        { square: 'b5', tone: 'green' },
        { square: 'c5', tone: 'green' },
        { square: 'e4', tone: 'red' },
        { square: 'e1', tone: 'red' },
      ],
      structureHighlights: [
        { square: 'b5', brush: 'green' },
        { square: 'e4', brush: 'red' },
      ],
      structureArrows: [
        { from: 'c5', to: 'c4', brush: 'green' },
        { from: 'b5', to: 'b4', brush: 'blue' },
      ],
      whiteArrows: [
        { from: 'e1', to: 'g1', brush: 'yellow' },
        { from: 'c3', to: 'b5', brush: 'yellow' },
      ],
      whiteZones: [
        { square: 'e4', tone: 'red' },
        { square: 'd6', tone: 'yellow' },
      ],
      blackArrows: [
        { from: 'c5', to: 'c4', brush: 'green' },
        { from: 'f8', to: 'e8', brush: 'green' },
        { from: 'b8', to: 'd7', brush: 'blue' },
      ],
      blackZones: [
        { square: 'c4', tone: 'green' },
        { square: 'e4', tone: 'red' },
      ],
      linkedPawnStructureLabel: 'Sacrificio táctico ...b5 aprovechando el rey blanco sin enrocar y el defensor sobrecargado de e4',
      rememberSummary:
        'Contra 8.h3 y 9.Ad3 enroca y lanza 9...b5!: si 10.Axb5? castiga con 10...Cxe4! y 11...Da5+; si 10.Cxb5 responde 10...Te8 y ...Cxe4.',
    },
  },

  // --------------------------------------------------------------------------
  // 3.4 Ataque Taimanov (benoni-taimanov)
  // 1.d4 Nf6 2.c4 c5 3.d5 e6 4.Nc3 exd5 5.cxd5 d6 6.e4 g6 7.f4 Bg7 8.Bb5+ Nfd7
  // --------------------------------------------------------------------------
  'benoni-taimanov': {
    plies: {
      10: {
        narracion:
          '6.e4 construye el frente central antes de la tormenta de los cuatro peones. En la Benoni, tu velocidad de contraataque decide si sobrevives al empuje e5.',
        visualArrows: [{ from: 'f2', to: 'f4', brush: 'yellow' }],
        visualSquares: [{ square: 'e4', brush: 'yellow' }],
      },
      12: {
        narracion:
          '7.f4 (Ataque Taimanov / Cuatro Peones) lanza la ofensiva más feroz contra la Benoni: amenaza 8.Ab5+ y un letal 9.e5. Pero 7.f4 también deja un punto débil permanente: la diagonal e1-h4 y las casillas oscuras.',
        realThreat: 'Prepara 8.Ab5+ y 9.e5 buscando barrer tu centro antes de que enroques.',
        visualArrows: [
          { from: 'f4', to: 'e5', brush: 'red' },
          { from: 'f1', to: 'b5', brush: 'red' },
        ],
        visualSquares: [
          { square: 'f4', brush: 'yellow' },
          { square: 'e1', brush: 'red' },
        ],
        zoneSquares: [
          { square: 'e1', tone: 'red' },
          { square: 'h4', tone: 'blue' },
        ],
      },
      13: {
        narracion:
          '7...Ag7 mantiene la calma y controla firmemente e5 desde la gran diagonal. Tu alfil de g7 será vital tanto para frenar e5 como para defender el rey cuando se abra el centro.',
        visualArrows: [{ from: 'g7', to: 'e5', brush: 'green' }],
        visualSquares: [{ square: 'g7', brush: 'green' }],
      },
      14: {
        narracion:
          '8.Ab5+ es la prueba de fuego del Taimanov: busca forzarte a tapar mal con 8...Ad7? para destrozarte con 9.e5!. Aquí es donde un solo error de concepto cuesta la partida entera.',
        realThreat: 'Jaque al rey en e8 preparando 9.e5 sobre el centro negro.',
        visualArrows: [
          { from: 'b5', to: 'e8', brush: 'red' },
          { from: 'e4', to: 'e5', brush: 'red' },
        ],
        visualSquares: [{ square: 'b5', brush: 'yellow' }],
      },
      15: {
        narracion:
          '8...Cfd7! es la única respuesta de gran maestro: conservas tu precioso alfil de c8, refuerzas la casilla crítica e5, despejas la diagonal d8-h4 para un eventual ...Dh4+ contra la debilidad de 7.f4 y preparas ...a6 + ...O-O.',
        visualArrows: [
          { from: 'd7', to: 'e5', brush: 'green' },
          { from: 'd8', to: 'h4', brush: 'blue' },
          { from: 'a7', to: 'a6', brush: 'blue' },
        ],
        visualSquares: [
          { square: 'd7', brush: 'green' },
          { square: 'e5', brush: 'blue' },
        ],
        sidelines: [
          {
            id: 'ben-taim-avoid-bd7',
            kind: 'trap_avoid',
            title: 'Trampa mortal de la Taimanov: NUNCA tapes con 8...Ad7? (9.e5! destruye el centro)',
            deviator: 'b',
            triggerSan: 'Bd7',
            replacesMainPly: true,
            verdict: 'mala',
            whyTempting:
              'Tapar el jaque con el alfil parece lógico porque desarrolla una pieza y ofrece el cambio de alfiles, pero deja el alfil clavado y tu caballo de f6 sin buenas casillas tras 9.e5!.',
            steps: [
              {
                san: 'e5',
                explanation:
                  '9.e5! revienta el centro de inmediato aprovechando que tu alfil en d7 corta la retirada del caballo y tu rey sigue en e8.',
                arrows: [
                  { from: 'e5', to: 'f6', brush: 'red' },
                  { from: 'e5', to: 'd6', brush: 'red' },
                ],
                highlightSquares: [{ square: 'e5', brush: 'red' }],
              },
              {
                san: 'dxe5',
                explanation:
                  'Si capturas en e5, el peón f blanco retoma echando tu caballo con un ataque imparable.',
                arrows: [{ from: 'e5', to: 'f4', brush: 'yellow' }],
              },
              {
                san: 'fxe5',
                explanation:
                  '10.fxe5! ataca al caballo de f6 y tras 10...Axb5 11.exf6 Axf6 12.Cxb5 las Blancas quedan con pieza y ataque decisivo.',
                arrows: [
                  { from: 'e5', to: 'f6', brush: 'red' },
                  { from: 'b5', to: 'd7', brush: 'red' },
                ],
                highlightSquares: [{ square: 'f6', brush: 'red' }],
              },
            ],
            memoryRule:
              'Contra el Ataque Taimanov (8.Ab5+) JAMÁS tapes con 8...Ad7?: juega siempre 8...Cfd7! reforzando e5 y despejando ...Dh4+.',
          },
          {
            id: 'ben-taim-punish-9e5',
            kind: 'rival_alt',
            title: 'Si el blanco se precipita con 9.e5?: simplificas con 9...dxe5 y enrocas con ventaja',
            deviator: 'w',
            triggerSan: 'e5',
            replacesMainPly: false,
            verdict: 'imprecisa',
            whyTempting:
              'Las Blancas insisten en romper con 9.e5 de inmediato, pero ahora tu caballo en d7 y tu alfil de g7 controlan perfectamente la casilla e5.',
            steps: [
              {
                san: 'dxe5',
                explanation:
                  '9...dxe5! elimina la tensión ahora que tu caballo de d7 ya no está atacado en f6.',
                arrows: [{ from: 'd7', to: 'e5', brush: 'green' }],
                highlightSquares: [{ square: 'e5', brush: 'green' }],
              },
              {
                san: 'fxe5',
                explanation:
                  'El peón blanco en e5 queda colgado y la diagonal d8-h4 arde contra el rey blanco.',
                arrows: [{ from: 'e5', to: 'd6', brush: 'yellow' }],
              },
              {
                san: 'O-O',
                explanation:
                  '10...O-O! asegura al rey y amenaza ganar limpiamente el peón avanzado de e5 con ...Cxe5 y ...Axe5.',
                arrows: [
                  { from: 'd7', to: 'e5', brush: 'red' },
                  { from: 'g7', to: 'e5', brush: 'red' },
                ],
                highlightSquares: [
                  { square: 'g8', brush: 'green' },
                  { square: 'e5', brush: 'red' },
                ],
              },
            ],
            memoryRule:
              'Con tu caballo ya en d7, si el blanco se lanza con 9.e5? demasiado pronto, come 9...dxe5 y enroca 10...O-O: el peón de e5 caerá solo.',
          },
        ],
      },
    },
    planVisuals: {
      structureZones: [
        { square: 'e5', tone: 'green' },
        { square: 'd5', tone: 'yellow' },
        { square: 'e4', tone: 'yellow' },
        { square: 'f4', tone: 'red' },
      ],
      structureHighlights: [
        { square: 'd7', brush: 'green' },
        { square: 'e5', brush: 'blue' },
      ],
      structureArrows: [
        { from: 'd7', to: 'e5', brush: 'green' },
        { from: 'a7', to: 'a6', brush: 'blue' },
      ],
      whiteArrows: [
        { from: 'a2', to: 'a4', brush: 'yellow' },
        { from: 'g1', to: 'f3', brush: 'yellow' },
      ],
      whiteZones: [
        { square: 'e5', tone: 'red' },
        { square: 'h4', tone: 'red' },
      ],
      blackArrows: [
        { from: 'a7', to: 'a6', brush: 'green' },
        { from: 'e8', to: 'g8', brush: 'green' },
        { from: 'd8', to: 'h4', brush: 'blue' },
      ],
      blackZones: [
        { square: 'e5', tone: 'green' },
        { square: 'h4', tone: 'blue' },
      ],
      linkedPawnStructureLabel: 'Tormenta blanca f4-e4-d5 vs bloqueo preciso 8...Cfd7 controlando e5 y ...Dh4+',
      rememberSummary:
        'Contra el Taimanov (7.f4 Ag7 8.Ab5+) tapa SIEMPRE con 8...Cfd7! (nunca ...Ad7?), luego expulsa el alfil con ...a6, enroca y vigila el golpe ...Dh4+.',
    },
  },

  // --------------------------------------------------------------------------
  // 3.5 Ataque de los Cuatro Peones (benoni-four-pawns)
  // 1.d4 Nf6 2.c4 c5 3.d5 e6 4.Nc3 exd5 5.cxd5 d6 6.e4 g6 7.f4 Bg7 8.Nf3 O-O 9.Be2 Re8
  // --------------------------------------------------------------------------
  'benoni-four-pawns': {
    plies: {
      12: {
        narracion:
          '7.f4 levanta la muralla de los cuatro peones buscando abrir el tablero con e5. Como toda expansión temprana con f4, cuesta un tiempo vital de desarrollo que ahora vas a castigar sobre la columna e.',
        visualArrows: [
          { from: 'f4', to: 'e5', brush: 'red' },
          { from: 'e4', to: 'e5', brush: 'yellow' },
        ],
        visualSquares: [{ square: 'f4', brush: 'yellow' }],
      },
      14: {
        narracion:
          '8.Cf3 omite el jaque Ab5+ para enrocar rápido y consolidar el rodillo central. Al no molestarte en b5, te concede el tiempo exacto que necesitabas para enrocar y disparar contra e4.',
        visualArrows: [{ from: 'f3', to: 'e5', brush: 'yellow' }],
        visualSquares: [{ square: 'f3', brush: 'yellow' }],
      },
      15: {
        narracion:
          '8...O-O te adelanta en la carrera de seguridad del rey: tu rey queda a salvo detrás de Ag7 mientras el rey blanco sigue en e1 y tu torre de f8 ya apunta hacia e8.',
        visualArrows: [{ from: 'f8', to: 'e8', brush: 'blue' }],
        visualSquares: [{ square: 'g8', brush: 'green' }],
      },
      16: {
        narracion:
          '9.Ae2 prepara el enroque corto blanco, pero comete un desliz temporal: el peón central de e4 queda defendido solo por el caballo de c3 mientras tu torre y tu caballo se abalanzan sobre él.',
        visualArrows: [{ from: 'e1', to: 'g1', brush: 'yellow' }],
        visualSquares: [
          { square: 'e2', brush: 'yellow' },
          { square: 'e4', brush: 'red' },
        ],
      },
      17: {
        narracion:
          '9...Te8! es el contragolpe de precisión quirúrgica: ataca e4 dos veces (torre y caballo) impidiendo que las Blancas enroquen sin perder el peón central y obligándolas a jugar 10.e5 o 10.Cd2 bajo enorme presión.',
        realThreat: 'Ataca dos veces el peón de e4: si 10.O-O?? cae e4 al instante.',
        visualArrows: [
          { from: 'e8', to: 'e4', brush: 'red' },
          { from: 'f6', to: 'e4', brush: 'red' },
          { from: 'b7', to: 'b5', brush: 'blue' },
        ],
        visualSquares: [
          { square: 'e8', brush: 'green' },
          { square: 'e4', brush: 'red' },
        ],
        sidelines: [
          {
            id: 'ben-4p-punish-10oo',
            kind: 'trap_punish',
            title: 'Trampa clásica: enrocar por reflejo (10.O-O??) cuelga el peón central de e4',
            deviator: 'w',
            triggerSan: 'O-O',
            replacesMainPly: false,
            verdict: 'trampa',
            whyTempting:
              'Después de 9.Ae2, enrocar en la jugada 10 es el reflejo más natural del mundo; el blanco olvida que 9...Te8 acaba de atacar e4 por segunda vez.',
            steps: [
              {
                san: 'Nxe4',
                explanation:
                  '10...Cxe4! gana el peón central limpiamente porque la torre de e8 respalda al caballo.',
                arrows: [
                  { from: 'e4', to: 'c3', brush: 'red' },
                  { from: 'e8', to: 'e4', brush: 'green' },
                ],
                highlightSquares: [{ square: 'e4', brush: 'green' }],
              },
              {
                san: 'Nxe4',
                explanation:
                  'Si el blanco cambia caballos, tu torre irrumpe en la cuarta fila con iniciativa feroz.',
                arrows: [{ from: 'e8', to: 'e4', brush: 'green' }],
              },
              {
                san: 'Rxe4',
                explanation:
                  '11...Txe4 deja a las Negras con un peón central limpio de más y la diagonal del alfil de g7 completamente abierta.',
                arrows: [
                  { from: 'e4', to: 'd4', brush: 'green' },
                  { from: 'g7', to: 'b2', brush: 'blue' },
                ],
                highlightSquares: [{ square: 'e4', brush: 'green' }],
              },
            ],
            memoryRule:
              'En los Cuatro Peones sin Ab5+, 9...Te8! clava la vista en e4: si el blanco enroca por reflejo 10.O-O??, cómete 10...Cxe4!.',
          },
          {
            id: 'ben-4p-punish-10e5',
            kind: 'rival_alt',
            title: 'Si el blanco rompe 10.e5: responde 10...dxe5 11.fxe5 Cg4! atacando e5',
            deviator: 'w',
            triggerSan: 'e5',
            replacesMainPly: false,
            verdict: 'buena',
            whyTempting:
              'Empujar 10.e5 parece la reacción natural para no perder el peón, pero con el rey blanco todavía en e1 el centro sobreextendido queda bajo fuego cruzado.',
            steps: [
              {
                san: 'dxe5',
                explanation:
                  '10...dxe5! abre la posición de inmediato mientras tu rey ya está seguro y el blanco sigue en e1.',
                arrows: [{ from: 'e8', to: 'e5', brush: 'green' }],
                highlightSquares: [{ square: 'e5', brush: 'green' }],
              },
              {
                san: 'fxe5',
                explanation:
                  'El caballo de f6 queda atacado, pero precisamente esa retirada te regala un contraataque tremendo sobre e5.',
                arrows: [{ from: 'e5', to: 'f6', brush: 'red' }],
              },
              {
                san: 'Ng4',
                explanation:
                  '11...Cg4! ataca el peón de e5 tres veces (caballo, alfil y torre) y amenaza ...Cxe5 con plena iniciativa negra.',
                arrows: [
                  { from: 'g4', to: 'e5', brush: 'red' },
                  { from: 'g7', to: 'e5', brush: 'red' },
                  { from: 'e8', to: 'e5', brush: 'red' },
                ],
                highlightSquares: [
                  { square: 'g4', brush: 'green' },
                  { square: 'e5', brush: 'red' },
                ],
              },
            ],
            memoryRule:
              'Si tras 9...Te8 el blanco empuja 10.e5, come 10...dxe5 y salta 11...Cg4! atacando tres veces el peón de e5.',
          },
        ],
      },
    },
    planVisuals: {
      structureZones: [
        { square: 'e4', tone: 'red' },
        { square: 'f4', tone: 'red' },
        { square: 'd5', tone: 'yellow' },
        { square: 'e8', tone: 'green' },
      ],
      structureHighlights: [
        { square: 'e4', brush: 'red' },
        { square: 'e8', brush: 'green' },
      ],
      structureArrows: [
        { from: 'e8', to: 'e4', brush: 'red' },
        { from: 'f6', to: 'e4', brush: 'red' },
      ],
      whiteArrows: [
        { from: 'e4', to: 'e5', brush: 'yellow' },
        { from: 'f3', to: 'd2', brush: 'yellow' },
      ],
      whiteZones: [
        { square: 'e5', tone: 'yellow' },
        { square: 'e1', tone: 'red' },
      ],
      blackArrows: [
        { from: 'e8', to: 'e4', brush: 'red' },
        { from: 'c5', to: 'c4', brush: 'blue' },
        { from: 'b7', to: 'b5', brush: 'green' },
      ],
      blackZones: [
        { square: 'e4', tone: 'red' },
        { square: 'b5', tone: 'green' },
      ],
      linkedPawnStructureLabel: 'Cuatro Peones blancos sin enrocar vs presión directa ...Te8 + ...Cf6 sobre e4',
      rememberSummary:
        'Contra los Cuatro Peones sin Ab5+ (8.Cf3 O-O 9.Ae2), golpea al instante con 9...Te8!: si 10.O-O?? gana 10...Cxe4, y ante 10.e5 responde ...dxe5 y ...Cg4!.',
    },
  },

  // --------------------------------------------------------------------------
  // 3.6 Gambito Benko (benoni-benko)
  // 1.d4 Nf6 2.c4 c5 3.d5 b5 4.cxb5 a6 5.bxa6 Bxa6 6.Nc3 d6 7.e4 Bxf1 8.Kxf1 g6
  // --------------------------------------------------------------------------
  'benoni-benko': {
    plies: {
      5: {
        narracion:
          '3...b5! es el legendario Gambito Benko (Volga): sacrificas un peón de flanco NO para dar mate en diez jugadas, sino para comprar presión posicional eterna por las columnas a y b y la gran diagonal hasta el final de partida.',
        realThreat: 'Ofrece el peón de b5 para abrir las columnas a y b contra a2 y b2.',
        visualArrows: [
          { from: 'b5', to: 'c4', brush: 'red' },
          { from: 'a7', to: 'a6', brush: 'blue' },
        ],
        visualSquares: [{ square: 'b5', brush: 'green' }],
      },
      7: {
        narracion:
          '4...a6 completa el sacrificio posicional: si el blanco captura 5.bxa6, abres de golpe las dos columnas del flanco de dama y activas tu alfil de c8 hacia a6 con enorme potencia.',
        visualArrows: [
          { from: 'a6', to: 'b5', brush: 'red' },
          { from: 'c8', to: 'a6', brush: 'blue' },
        ],
        visualSquares: [{ square: 'a6', brush: 'green' }],
        sidelines: [
          {
            id: 'ben-benko-punish-5nc3',
            kind: 'rival_alt',
            title: 'Desvío rival: 5.Cc3 rechazando con caballo deja caer el ala de dama tras 5...axb5',
            deviator: 'w',
            triggerSan: 'Nc3',
            replacesMainPly: false,
            verdict: 'imprecisa',
            whyTempting:
              'Muchos jugadores de Blancas temen abrir la columna a con bxa6 y desarrollan 5.Cc3, pero tras 5...axb5 6.Cxb5? cae un doble inmediato en a5.',
            steps: [
              {
                san: 'axb5',
                explanation:
                  '5...axb5! recupera el peón con ganancia de espacio y abre la columna a para tu torre de a8.',
                arrows: [
                  { from: 'a8', to: 'a2', brush: 'green' },
                  { from: 'b5', to: 'b4', brush: 'blue' },
                ],
                highlightSquares: [{ square: 'b5', brush: 'green' }],
              },
              {
                san: 'Nxb5',
                explanation:
                  'Si el blanco se tienta a comerse el peón con el caballo creyendo que está defendido...',
                arrows: [{ from: 'b5', to: 'd6', brush: 'yellow' }],
              },
              {
                san: 'Qa5+',
                explanation:
                  '6...Da5+! jaque al rey en e1 y ataque doble al caballo de b5: el caballo vuelve a c3 y has ganado la iniciativa total gratis.',
                arrows: [
                  { from: 'a5', to: 'e1', brush: 'red' },
                  { from: 'a5', to: 'b5', brush: 'red' },
                ],
                highlightSquares: [
                  { square: 'a5', brush: 'green' },
                  { square: 'b5', brush: 'red' },
                ],
              },
            ],
            memoryRule:
              'En el Benko tras 4...a6, si el blanco juega 5.Cc3? en vez de bxa6, come 5...axb5 y castiga 6.Cxb5? con el doble 6...Da5+!.',
          },
        ],
      },
      9: {
        narracion:
          '5...Axa6 instala tu alfil en la diagonal a6-f1 clavando la vista en el rey blanco: impedirás el enroque corto enemigo y obligarás a las Blancas a maniobrar artificialmente con g3 y Rg2.',
        realThreat: 'Apunta directamente a f1 impidiendo el enroque corto blanco.',
        visualArrows: [
          { from: 'a6', to: 'f1', brush: 'red' },
          { from: 'a8', to: 'a2', brush: 'blue' },
        ],
        visualSquares: [
          { square: 'a6', brush: 'green' },
          { square: 'f1', brush: 'red' },
        ],
      },
      11: {
        narracion:
          '6...d6 controla e5 y frena cualquier salto táctico rápido antes de ejecutar el cambio decisivo en f1.',
        visualArrows: [{ from: 'd6', to: 'e5', brush: 'green' }],
        visualSquares: [{ square: 'd6', brush: 'green' }],
      },
      13: {
        narracion:
          '7...Axf1! quita al rey blanco su derecho al enroque y elimina al buen alfil blanco de casillas claras. A cambio de un peón, la torre blanca de h1 quedará encerrada varios turnos mientras tú invades las columnas a y b.',
        visualArrows: [
          { from: 'f1', to: 'a6', brush: 'red' },
          { from: 'g7', to: 'g6', brush: 'blue' },
        ],
        visualSquares: [
          { square: 'f1', brush: 'green' },
          { square: 'h1', brush: 'red' },
        ],
      },
      14: {
        narracion:
          '8.Rxf1 es forzada: el rey blanco perdió el enroque y necesitará el plan artificial g3-Rg2 para conectar sus torres. Si las Blancas se impacientan atacando en el centro sin proteger a su rey, el contrajuego negro arrasa.',
        visualArrows: [{ from: 'g2', to: 'g3', brush: 'yellow' }],
        visualSquares: [
          { square: 'f1', brush: 'red' },
          { square: 'h1', brush: 'red' },
        ],
      },
      15: {
        narracion:
          '8...g6 prepara el monstruo de la gran diagonal (...Ag7) junto con ...O-O, ...Cbd7, ...Da5 y ...Tfb8. Aunque se cambien damas, el asedio sobre a2 y b2 te garantiza una compensación duradera.',
        visualArrows: [
          { from: 'f8', to: 'g7', brush: 'blue' },
          { from: 'd8', to: 'a5', brush: 'blue' },
          { from: 'b8', to: 'd7', brush: 'blue' },
        ],
        visualSquares: [{ square: 'g6', brush: 'green' }],
        zoneSquares: [
          { square: 'a2', tone: 'red' },
          { square: 'b2', tone: 'red' },
          { square: 'f1', tone: 'red' },
        ],
        sidelines: [
          {
            id: 'ben-benko-punish-9f4',
            kind: 'trap_punish',
            title: 'Sobreextensión rival: 9.f4? con el rey en f1 deja el ala de rey en llamas',
            deviator: 'w',
            triggerSan: 'f4',
            replacesMainPly: false,
            verdict: 'imprecisa',
            whyTempting:
              'Lanzar f4 y e5 para arrollar el centro parece agresivo, pero con el rey blanco todavía en f1 y sin g3-Rg2, debilita la diagonal a7-g1 y cede la casilla g4.',
            steps: [
              {
                san: 'Bg7',
                explanation:
                  '9...Ag7! apunta directo al corazón del flanco de dama blanco (c3 y b2) y prepara ...O-O mientras el rey blanco sufre en f1.',
                arrows: [
                  { from: 'g7', to: 'c3', brush: 'red' },
                  { from: 'g7', to: 'b2', brush: 'red' },
                ],
                highlightSquares: [{ square: 'g7', brush: 'green' }],
              },
              {
                san: 'Nf3',
                explanation:
                  'Si 10.Cf3 buscando consolidar e5, el negro enroca y lanza su caballería y torres por las columnas abiertas.',
                arrows: [{ from: 'f3', to: 'e5', brush: 'yellow' }],
              },
              {
                san: 'O-O',
                explanation:
                  '10...O-O deja al rey negro blindado y listo para ...Cbd7, ...Da5 y ...Tfb8 con ataque abrumador contra un rey blanco atrapado en f1.',
                arrows: [
                  { from: 'd8', to: 'a5', brush: 'blue' },
                  { from: 'f8', to: 'b8', brush: 'blue' },
                ],
                highlightSquares: [
                  { square: 'g8', brush: 'green' },
                  { square: 'f1', brush: 'red' },
                ],
              },
            ],
            memoryRule:
              'En el Benko tras 8.Rxf1 g6, no te asustes por 9.f4?: completa tranquilo ...Ag7, ...O-O y ...Da5/...Tfb8 castigando al rey atrapado en f1.',
          },
        ],
      },
    },
    planVisuals: {
      structureZones: [
        { square: 'a2', tone: 'red' },
        { square: 'b2', tone: 'red' },
        { square: 'a8', tone: 'green' },
        { square: 'b8', tone: 'green' },
        { square: 'f1', tone: 'red' },
      ],
      structureHighlights: [
        { square: 'a2', brush: 'red' },
        { square: 'b2', brush: 'red' },
      ],
      structureArrows: [
        { from: 'f8', to: 'g7', brush: 'green' },
        { from: 'd8', to: 'a5', brush: 'blue' },
      ],
      whiteArrows: [
        { from: 'g2', to: 'g3', brush: 'yellow' },
        { from: 'g1', to: 'f3', brush: 'yellow' },
      ],
      whiteZones: [
        { square: 'g2', tone: 'yellow' },
        { square: 'e5', tone: 'yellow' },
      ],
      blackArrows: [
        { from: 'f8', to: 'g7', brush: 'green' },
        { from: 'b8', to: 'd7', brush: 'green' },
        { from: 'd8', to: 'a5', brush: 'blue' },
      ],
      blackZones: [
        { square: 'a2', tone: 'red' },
        { square: 'b2', tone: 'red' },
        { square: 'c4', tone: 'green' },
      ],
      linkedPawnStructureLabel: 'Gambito Benko: un peón de menos por columnas a/b abiertas, ...Ag7 y rey blanco sin enroque',
      rememberSummary:
        'En el Benko (3...b5 4.cxb5 a6 5.bxa6 Axa6) quita el enroque con 7...Axf1 y luego fianchetta ...Ag7, enroca y bombardea a2 y b2 con ...Da5 y ...Tfb8.',
    },
  },
};


// ============================================================================
// 4. DEFENSA HOLANDESA (dutch) — 6 LÍNEAS ENRIQUECIDAS + TRAMPAS
// ============================================================================

export const DUTCH_ENRICHMENT: RepertoireEnrichmentMap = {
  // 4.1 Muro de Piedra (dutch-stonewall)
  // 0:d4 1:f5 2:g3 3:Nf6 4:Bg2 5:e6 6:Nf3 7:d5 8:O-O 9:Bd6 10:c4 11:c6 12:b3 13:Qe7 14:Bb2 15:O-O
  'dutch-stonewall': {
    plies: {
      1: {
        narracion:
          '1...f5 inaugura la ambiciosa Defensa Holandesa: disputas e4 desde la jugada 1 buscando asimetría y ataque en el flanco de rey, aceptando que la diagonal h5-e8 exige atención.',
        visualArrows: [{ from: 'f5', to: 'e4', brush: 'green' }],
        visualSquares: [{ square: 'f5', brush: 'green' }],
      },
      7: {
        narracion:
          '4...d5 construye la famosa Muralla Stonewall: fijas un control férreo sobre la casilla e4 para instalar tu caballo y lanzar después el ataque al rey blanco.',
        visualArrows: [
          { from: 'd5', to: 'e4', brush: 'green' },
          { from: 'f5', to: 'e4', brush: 'green' },
        ],
        visualSquares: [{ square: 'd5', brush: 'green' }],
        zoneSquares: [{ square: 'e5', tone: 'red' }],
      },
      11: {
        narracion:
          '6...c6 completa el triángulo c6-d5-e6-f5. Tu debilidad estratégica permanente es la casilla e5 (donde podría instalarse un caballo blanco), por eso debes vigilar e5 con el alfil de d6, el caballo de b8-d7 y la dama en e7.',
        visualArrows: [{ from: 'c6', to: 'd5', brush: 'green' }],
        visualSquares: [{ square: 'e5', brush: 'red' }],
      },
      13: {
        narracion:
          '7...De7 es la jugada fina moderna contra 7.b3: impide el molesto cambio de tu buen alfil de casillas oscuras con Aa3!',
        realThreat: 'Frena Aa3 evitando que el blanco cambie tu alfil atacante de d6.',
        visualArrows: [{ from: 'e7', to: 'a3', brush: 'green' }],
        visualSquares: [{ square: 'e7', brush: 'green' }],
        sidelines: [
          {
            id: 'dutch-sw-trap-aa3',
            kind: 'trap_avoid',
            title: 'Error estratégico: permitir 8.Aa3 cambia tu mejor pieza defensora',
            deviator: 'b',
            triggerSan: 'O-O',
            replacesMainPly: true,
            verdict: 'imprecisa',
            whyTempting:
              'Enrocar de inmediato parece natural, pero permite a las Blancas intercambiar tu alfil de casillas oscuras dejando e5 y d6 aún más débiles.',
            steps: [
              {
                san: 'Ba3',
                explanation:
                  '8.Aa3! clava y fuerza el cambio de tu mejor alfil, el único que cubre las casillas oscuras alrededor de tu rey.',
                arrows: [{ from: 'a3', to: 'd6', brush: 'red' }],
                highlightSquares: [{ square: 'a3', brush: 'green' }],
              },
              {
                san: 'Bxa3',
                explanation:
                  'Al ceder el alfil bueno te quedas con el alfil encerrado de c8 contra toda la diagonal blanca.',
                arrows: [{ from: 'c8', to: 'f5', brush: 'yellow' }],
              },
              {
                san: 'Nxa3',
                explanation:
                  'Las Blancas preparan Cc2-e1-d3 y Ce5 dominando por completo las casillas oscuras.',
                arrows: [{ from: 'f3', to: 'e5', brush: 'red' }],
                highlightSquares: [{ square: 'e5', brush: 'red' }],
              },
            ],
            memoryRule:
              'En el Muro de Piedra con b3, intercala 7...De7! antes de enrocar para impedir Aa3 y proteger tu alfil de d6.',
          },
        ],
      },
      15: {
        narracion:
          '8...O-O termina la preparación: el escudo en f5-e6-d5 deja vulnerable la casilla e5, así que tu seguridad real depende de conservar el alfil de d6 y preparar la maniobra ...Ce4 / ...Cd7 / ...Tf6-h6.',
        visualArrows: [
          { from: 'f6', to: 'e4', brush: 'red' },
          { from: 'b8', to: 'd7', brush: 'blue' },
        ],
        visualSquares: [{ square: 'g8', brush: 'green' }],
      },
    },
    planVisuals: {
      linkedPawnStructureLabel: 'Muralla Stonewall Negra (c6-d5-e6-f5)',
      whiteArrows: [
        { from: 'b2', to: 'a3', brush: 'red' },
        { from: 'f3', to: 'e5', brush: 'red' },
      ],
      blackArrows: [
        { from: 'f6', to: 'e4', brush: 'green' },
        { from: 'f8', to: 'f6', brush: 'red' },
      ],
      structureZones: [
        { square: 'e4', tone: 'green' },
        { square: 'e5', tone: 'red' },
      ],
      rememberSummary:
        'Evita Aa3 con 7...De7!, ancla un caballo en e4 y traslada la torre vía f6 hacia h6 o g6.',
    },
  },

  // 4.2 Sistema Leningrado (dutch-leningrad)
  // 0:d4 1:f5 2:g3 3:Nf6 4:Bg2 5:g6 6:Nf3 7:Bg7 8:O-O 9:O-O 10:c4 11:d6 12:Nc3 13:Qe8 14:d5 15:Na6
  'dutch-leningrad': {
    plies: {
      5: {
        narracion:
          '3...g6 anuncia la Holandesa Leningrado: un cruce agresivo entre Holandesa e India de Rey donde preparas ...Ag7, ...d6 y la ruptura central ...e5.',
        visualArrows: [{ from: 'f8', to: 'g7', brush: 'green' }],
        visualSquares: [{ square: 'g6', brush: 'green' }],
      },
      13: {
        narracion:
          '7...De8 es la jugada insignia del Leningrado: apoya la ruptura ...e5 y deja lista la dama para saltar al ataque por h5 o g6.',
        visualArrows: [
          { from: 'e7', to: 'e5', brush: 'red' },
          { from: 'e8', to: 'h5', brush: 'blue' },
        ],
        visualSquares: [{ square: 'e8', brush: 'green' }],
      },
      14: {
        narracion:
          '8.d5 intenta frenar tu ruptura ...e5 y ganar espacio central. Tu respuesta moderna 8...Ca6 apunta a c5 o b4 y prepara ...c6/...Cc5.',
        visualArrows: [{ from: 'd5', to: 'e6', brush: 'yellow' }],
        visualSquares: [{ square: 'd5', brush: 'yellow' }],
      },
      15: {
        narracion:
          '8...Ca6 recicla el caballo hacia c5 (presionando e4 y vigilando a4/b3) o c7 para empujar ...b5. En cuanto al rey: tu alfil de g7 es irremplazable para cubrir g6 y h6 tras ...f5.',
        visualArrows: [
          { from: 'a6', to: 'c5', brush: 'green' },
          { from: 'a6', to: 'c7', brush: 'blue' },
        ],
        visualSquares: [{ square: 'a6', brush: 'green' }],
        sidelines: [
          {
            id: 'dutch-len-trap-e5',
            kind: 'trap_avoid',
            title: 'Impaciencia táctica: 8...e5?? deja caer un peón por 9.dxe6 al paso',
            deviator: 'b',
            triggerSan: 'e5',
            replacesMainPly: true,
            verdict: 'imprecisa',
            whyTempting:
              'Jugar ...e5 parece la idea automática de la Leningrado, pero el peón blanco en d5 captura al paso abriendo la posición sobre tu dama en e8.',
            steps: [
              {
                san: 'dxe6',
                explanation:
                  '9.dxe6 captura al paso atacando tu estructura y abriendo la columna d.',
                arrows: [{ from: 'e6', to: 'd7', brush: 'red' }],
              },
              {
                san: 'Bxe6',
                explanation:
                  'Al recapturar de alfil queda suelto el peón de b7 bajo el fuego del alfil de g2.',
                arrows: [{ from: 'g2', to: 'b7', brush: 'red' }],
              },
              {
                san: 'Nd4',
                explanation:
                  '10.Cd4! golpea b7 y tu alfil de e6 simultáneamente con ventaja clara blanca.',
                arrows: [
                  { from: 'd4', to: 'e6', brush: 'red' },
                  { from: 'g2', to: 'b7', brush: 'red' },
                ],
                highlightSquares: [{ square: 'd4', brush: 'green' }],
              },
            ],
            memoryRule:
              'En la Leningrado tras 8.d5, NO juegues 8...e5? directo por dxe6 y Cd4; maniobra primero ...Ca6-c5 y ...c6.',
          },
        ],
      },
    },
    planVisuals: {
      linkedPawnStructureLabel: 'Holandesa Leningrado contra d5',
      whiteArrows: [
        { from: 'a1', to: 'b1', brush: 'blue' },
        { from: 'f3', to: 'd4', brush: 'red' },
      ],
      blackArrows: [
        { from: 'a6', to: 'c5', brush: 'green' },
        { from: 'c8', to: 'd7', brush: 'blue' },
      ],
      structureZones: [
        { square: 'c5', tone: 'green' },
        { square: 'b7', tone: 'red' },
      ],
      rememberSummary:
        'Arma ...Ag7, ...d6 y ...De8; tras 8.d5 maniobra ...Ca6-c5 y ...c6 (¡evita 8...e5 directo por dxe6 al paso!).',
    },
  },

  // 4.3 Holandesa Clásica (dutch-classical)
  // 0:d4 1:f5 2:g3 3:Nf6 4:Bg2 5:e6 6:Nf3 7:Be7 8:O-O 9:O-O 10:c4 11:d6 12:Nc3 13:Qe8 14:Qc2 15:Qh5
  'dutch-classical': {
    plies: {
      7: {
        narracion:
          '4...Ae7 anuncia la Holandesa Clásica: sólida, elegante y con el peligroso traslado de la dama vía e8 hacia h5 apuntando directamente al enroque blanco.',
        visualArrows: [{ from: 'd8', to: 'e8', brush: 'blue' }],
        visualSquares: [{ square: 'e7', brush: 'green' }],
      },
      13: {
        narracion:
          '7...De8 activa la famosa maniobra ...De8-h5. Desde h5 la dama vigila g4, apoya ...Cg4 y prepara el asalto silencioso al flanco de rey.',
        visualArrows: [{ from: 'e8', to: 'h5', brush: 'red' }],
        visualSquares: [{ square: 'e8', brush: 'green' }],
      },
      15: {
        narracion:
          '8...Dh5 culmina la idea: ahora planeas ...Cc6, ...e5 y ...f4 (o ...Cg4) creando una tormenta real sobre h2. Mientras el blanco busque romper en el centro con e4, cuida no dejar tu flanco de dama dormido.',
        visualArrows: [
          { from: 'e6', to: 'e5', brush: 'red' },
          { from: 'f6', to: 'g4', brush: 'red' },
        ],
        visualSquares: [{ square: 'h5', brush: 'green' }],
        sidelines: [
          {
            id: 'dutch-classical-trap-e4',
            kind: 'rival_alt',
            title: 'Plan crítico rival: 9.e4?! abre el juego mientras tu dama ya está en h5',
            deviator: 'w',
            triggerSan: 'e4',
            replacesMainPly: false,
            verdict: 'buena',
            whyTempting:
              'Golpear el centro con e4 es la reacción clásica contra el ataque de flanco negro.',
            steps: [
              {
                san: 'fxe4',
                explanation:
                  '9...fxe4 abre la columna f directamente hacia el caballo blanco de f3.',
                arrows: [{ from: 'f8', to: 'f3', brush: 'red' }],
              },
              {
                san: 'Nxe4',
                explanation:
                  'Si el blanco retoma de caballo, ganas un tiempo muy molesto atacando el caballo o simplificando.',
                arrows: [{ from: 'f6', to: 'e4', brush: 'red' }],
              },
              {
                san: 'Nxe4',
                explanation:
                  'Tras ...Cxe4 y ...e5 tienes una posición muy activa apuntando hacia h2 con tu dama y tu alfil de c8.',
                arrows: [{ from: 'c8', to: 'h3', brush: 'red' }],
                highlightSquares: [{ square: 'h3', brush: 'green' }],
              },
            ],
            memoryRule:
              'Con la dama instalada en h5, responde a 9.e4 con ...fxe4 y ...Cxe4 para abrir la columna f y la diagonal c8-h3.',
          },
        ],
      },
    },
    planVisuals: {
      linkedPawnStructureLabel: 'Holandesa Clásica con Dama en h5',
      whiteArrows: [
        { from: 'e2', to: 'e4', brush: 'yellow' },
        { from: 'b2', to: 'b4', brush: 'blue' },
      ],
      blackArrows: [
        { from: 'e6', to: 'e5', brush: 'red' },
        { from: 'c8', to: 'h3', brush: 'red' },
      ],
      structureZones: [
        { square: 'h2', tone: 'red' },
        { square: 'e5', tone: 'green' },
      ],
      rememberSummary:
        'Completa ...Ae7, ...d6, ...De8-h5 y prepara ...Cc6-...e5-...f4 para atacar h2 antes de que el blanco abra el ala de dama.',
    },
  },

  // 4.4 Contra Gambito Staunton (dutch-staunton)
  // 0:d4 1:f5 2:e4 3:fxe4 4:Nc3 5:Nf6 6:Bg5 7:Nc6 8:d5 9:Ne5 10:Qd4 11:Nf7 12:Bxf6 13:exf6 14:Nxe4 15:f5
  'dutch-staunton': {
    plies: {
      2: {
        narracion:
          '2.e4! es el agresivo Gambito Staunton: las Blancas sacrifican un peón para explotar de inmediato la debilidad de tu diagonal h5-e8.',
        visualArrows: [{ from: 'd1', to: 'h5', brush: 'red' }],
        visualSquares: [{ square: 'e4', brush: 'red' }],
      },
      7: {
        narracion:
          '4...Cc6 es el recurso moderno contra el Staunton: desarrollas atacando d4 y evitas la clavada pasiva de ...e6 sin entregar la iniciativa.',
        visualArrows: [{ from: 'c6', to: 'd4', brush: 'red' }],
        visualSquares: [{ square: 'c6', brush: 'green' }],
      },
      11: {
        narracion:
          '6...Cf7! es la retirada táctica exacta: atacas al alfil de g5, cubres d6 y e5 y te preparas para recapturar ...exf6 manteniendo tu pareja de alfiles.',
        visualArrows: [{ from: 'f7', to: 'g5', brush: 'red' }],
        visualSquares: [{ square: 'f7', brush: 'green' }],
        sidelines: [
          {
            id: 'dutch-staunton-trap-g6',
            kind: 'trap_avoid',
            title: 'Error de principiante: 6...Cg6? permite 7.Axf6 exf6 8.Cxe4 con ataque feroz',
            deviator: 'b',
            triggerSan: 'Ng6',
            replacesMainPly: true,
            verdict: 'imprecisa',
            whyTempting:
              'Parece llevar el caballo a una casilla tranquila, pero abandona el ataque al alfil de g5.',
            steps: [
              {
                san: 'Bxf6',
                explanation:
                  'El blanco elimina tu mejor defensor y estropea tu enroque.',
                arrows: [{ from: 'f6', to: 'e7', brush: 'yellow' }],
              },
              {
                san: 'exf6',
                explanation:
                  'Debes retomar de peón abriendo la columna e contra tu propio rey.',
                arrows: [{ from: 'd4', to: 'e4', brush: 'red' }],
              },
              {
                san: 'O-O-O',
                explanation:
                  'Las Blancas enrocan largo con un ataque demoledor y tu caballo perdido en g6.',
                arrows: [{ from: 'd4', to: 'e4', brush: 'red' }],
                highlightSquares: [{ square: 'c1', brush: 'green' }],
              },
            ],
            memoryRule:
              'Ante el Staunton con 6.Dd4, retira el caballo a f7 (no a g6): atacas al alfil de g5 y preparas ...f5.',
          },
        ],
      },
      15: {
        narracion:
          '8...f5! expulsa al caballo blanco de e4 con ganancia de tiempo y libera tu alfil de f8. Aunque tu rey sigue en e8, la pareja de alfiles y el control de e4 te dan una posición muy rica.',
        visualArrows: [{ from: 'f5', to: 'e4', brush: 'red' }],
        visualSquares: [{ square: 'f5', brush: 'green' }],
      },
    },
    planVisuals: {
      linkedPawnStructureLabel: 'Pareja de Alfiles Negra vs Rey en Centro',
      whiteArrows: [
        { from: 'e1', to: 'c1', brush: 'red' },
        { from: 'e4', to: 'g3', brush: 'blue' },
      ],
      blackArrows: [
        { from: 'f8', to: 'e7', brush: 'green' },
        { from: 'e8', to: 'g8', brush: 'green' },
      ],
      structureZones: [
        { square: 'e4', tone: 'green' },
        { square: 'e8', tone: 'red' },
      ],
      rememberSummary:
        'Contra el Gambito Staunton acepta 2...fxe4, responde 4...Cc6, retira 6...Cf7! y expulsa al caballo con ...f5.',
    },
  },

  // 4.5 Línea Alfil g5 (dutch-bg5)
  // 0:d4 1:f5 2:Bg5 3:g6 4:Nc3 5:Bg7 6:e4 7:fxe4 8:Nxe4 9:d5 10:Nc3 11:Nf6 12:Nf3 13:O-O 14:Be2 15:c5
  'dutch-bg5': {
    plies: {
      3: {
        narracion:
          '2...g6 es la respuesta más elástica contra el molesto 2.Ag5 (que amenaza e4 o exf6): dejas lista la salida del alfil a g7 y evitas 2...h6 3.Ah4 g5? prematuro.',
        visualArrows: [{ from: 'f8', to: 'g7', brush: 'green' }],
        visualSquares: [{ square: 'g6', brush: 'green' }],
      },
      9: {
        narracion:
          '5...d5! golpea al caballo de e4 con ganancia de tiempo y toma el centro justo cuando las Blancas intentaban acelerar con e4.',
        visualArrows: [{ from: 'd5', to: 'e4', brush: 'red' }],
        visualSquares: [{ square: 'd5', brush: 'green' }],
        sidelines: [
          {
            id: 'dutch-bg5-punish-nd2',
            kind: 'rival_alt',
            title: 'Despiste rival: 6.Cd2? bloquea a la dama y deja caer d4 tras 6...Axd4',
            deviator: 'w',
            triggerSan: 'Nd2',
            replacesMainPly: false,
            verdict: 'mala',
            whyTempting:
              'El blanco retira el caballo hacia d2 para reciclarlo a f3, olvidando que bloquea la única defensa de su peón de d4.',
            steps: [
              {
                san: 'Bxd4',
                explanation:
                  '6...Axd4! captura un peón central gratis y activa tu alfil de g7 como un rayo.',
                arrows: [{ from: 'd4', to: 'f2', brush: 'red' }],
                highlightSquares: [{ square: 'd4', brush: 'green' }],
              },
              {
                san: 'c3',
                explanation:
                  'Intentar expulsar el alfil solo te devuelve la iniciativa en la diagonal.',
                arrows: [{ from: 'c3', to: 'd4', brush: 'yellow' }],
              },
              {
                san: 'Bg7',
                explanation:
                  '7...Ag7 regresa sano y salvo con un peón central de ventaja limpia.',
                arrows: [{ from: 'g7', to: 'c3', brush: 'green' }],
                highlightSquares: [{ square: 'g7', brush: 'green' }],
              },
            ],
            memoryRule:
              'Con tu alfil en g7 y peón en d5, comprueba siempre si el caballo blanco obstruye la defensa de d4.',
          },
        ],
      },
      15: {
        narracion:
          '8...c5! aprovecha tu sólida estructura y el alfil activo en g7 para minar el centro d4 antes de que las Blancas consoliden. Al haber mantenido ...g6 y ...Ag7 intactos, tu rey en g8 tiene una defensa armónica frente a Ag5.',
        visualArrows: [{ from: 'c5', to: 'd4', brush: 'red' }],
        visualSquares: [{ square: 'c5', brush: 'green' }],
      },
    },
    planVisuals: {
      linkedPawnStructureLabel: 'Centro Dinámico d5-c5 con Ag7',
      whiteArrows: [
        { from: 'e1', to: 'g1', brush: 'green' },
        { from: 'd4', to: 'c5', brush: 'yellow' },
      ],
      blackArrows: [
        { from: 'c5', to: 'd4', brush: 'red' },
        { from: 'b8', to: 'c6', brush: 'blue' },
      ],
      structureZones: [
        { square: 'd4', tone: 'red' },
        { square: 'e4', tone: 'green' },
      ],
      rememberSummary:
        'Ante 2.Ag5 evita debilitar con ...g5 temprano: juega 2...g6, ...Ag7, golpea 5...d5! y rompe con ...c5.',
    },
  },

  // 4.6 Esquema Posicional (dutch-positional)
  // 0:d4 1:f5 2:c4 3:Nf6 4:Nc3 5:e6 6:Nf3 7:Bb4 8:Qc2 9:O-O 10:a3 11:Bxc3+ 12:Qxc3 13:b6 14:g3 15:Bb7
  'dutch-positional': {
    plies: {
      7: {
        narracion:
          '4...Ab4 da un aire Nimzo-India a la Holandesa: combates la ruptura central e4 clavando al caballo de c3 antes de definir tus peones centrales.',
        visualArrows: [{ from: 'b4', to: 'c3', brush: 'red' }],
        visualSquares: [{ square: 'b4', brush: 'green' }],
      },
      11: {
        narracion:
          '6...Axc3+ cede la pareja de alfiles a cambio de un control absoluto sobre la casilla central e4 (donde pronto entrará tu caballo o el alfil de b7).',
        visualArrows: [{ from: 'f6', to: 'e4', brush: 'green' }],
        visualSquares: [{ square: 'c3', brush: 'yellow' }],
        sidelines: [
          {
            id: 'dutch-pos-avoid-be7',
            kind: 'trap_avoid',
            title: 'Error de pasividad: 6...Ae7? regala 7.e4! y pierde el sentido de ...Ab4',
            deviator: 'b',
            triggerSan: 'Be7',
            replacesMainPly: true,
            verdict: 'imprecisa',
            whyTempting:
              'Retirar el alfil evita cambiar la pareja de alfiles, pero desperdicias dos tiempos y entregas el centro.',
            steps: [
              {
                san: 'e4',
                explanation:
                  '7.e4! rompe tu control central justo porque ya no clavas el caballo de c3.',
                arrows: [{ from: 'e4', to: 'f5', brush: 'red' }],
                highlightSquares: [{ square: 'e4', brush: 'green' }],
              },
              {
                san: 'fxe4',
                explanation:
                  'Abrir la columna f aquí solo ayuda a las piezas blancas mejor desarrolladas.',
                arrows: [{ from: 'c3', to: 'e4', brush: 'yellow' }],
              },
              {
                san: 'Nxe4',
                explanation:
                  '8.Cxe4 deja al blanco dominando el centro y el ritmo de la partida.',
                arrows: [{ from: 'e4', to: 'f6', brush: 'red' }],
                highlightSquares: [{ square: 'e4', brush: 'green' }],
              },
            ],
            memoryRule:
              'Si juegas ...Ab4 en la Holandesa, ante a3 cambia ...Axc3+! (no retrocedas ...Ae7 regalando e4).',
          },
        ],
      },
      15: {
        narracion:
          '8...Ab7 completa el trío de fuego sobre e4 (f5 + Cf6 + Ab7): ¡el blanco difícilmente podrá jugar e4 nunca! El precio de ceder tu alfil de casillas oscuras se compensa con el monstruo en b7 y el puesto avanzado de e4.',
        visualArrows: [
          { from: 'b7', to: 'e4', brush: 'green' },
          { from: 'f6', to: 'e4', brush: 'green' },
        ],
        visualSquares: [{ square: 'b7', brush: 'green' }],
      },
    },
    planVisuals: {
      linkedPawnStructureLabel: 'Tenaza Negra sobre e4 (f5 + Cf6 + Ab7)',
      whiteArrows: [
        { from: 'f1', to: 'g2', brush: 'green' },
        { from: 'c3', to: 'c2', brush: 'blue' },
      ],
      blackArrows: [
        { from: 'd7', to: 'd6', brush: 'blue' },
        { from: 'f6', to: 'e4', brush: 'green' },
      ],
      structureZones: [
        { square: 'e4', tone: 'green' },
        { square: 'f5', tone: 'yellow' },
      ],
      rememberSummary:
        'Ante 2.c4 responde con ...Ab4, cambia en c3 si llega a3 y fianchetta ...Ab7 para adueñarte para siempre de e4.',
    },
  },
};

// ============================================================================
// 5. ATAQUE TROMPOWSKY (trompowsky) — 6 LÍNEAS ENRIQUECIDAS + TRAMPAS
// ============================================================================

export const TROMPOWSKY_ENRICHMENT: RepertoireEnrichmentMap = {
  // 5.1 Respuesta Caballo e4 (tr-ne4)
  // 0:d4 1:Nf6 2:Bg5 3:Ne4 4:Bf4 5:d5 6:e3 7:c5 8:Bd3 9:Nf6 10:c3 11:Nc6 12:Nd2 13:e6 14:Ngf3 15:Bd6 16:Bg3 17:O-O
  'tr-ne4': {
    plies: {
      2: {
        narracion:
          '2.Ag5 es el Ataque Trompowsky: evita toda la teoría de la Nimzo-India, Grunfeld e India de Rey amenazando 3.Axf6 doblando los peones del rival desde la jugada 3.',
        visualArrows: [{ from: 'g5', to: 'f6', brush: 'red' }],
        visualSquares: [{ square: 'g5', brush: 'green' }],
      },
      4: {
        narracion:
          '3.Af4 retira el alfil conservando la pareja y ganando tiempos en caso de que el negro haya desplazado su caballo demasiado pronto a e4.',
        visualArrows: [{ from: 'f4', to: 'c7', brush: 'blue' }],
        visualSquares: [{ square: 'f4', brush: 'green' }],
      },
      8: {
        narracion:
          '5.Ad3 cuestiona directamente el caballo de e4: si el negro vuelve a f6, habrá gastado dos tiempos en balde; si sostiene con ...cxd4 ...Cc6, entras en una lucha muy dinámica.',
        visualArrows: [{ from: 'd3', to: 'e4', brush: 'red' }],
        visualSquares: [{ square: 'd3', brush: 'green' }],
      },
      16: {
        narracion:
          '9.Ag3! es el secreto posicional contra ...Ad6: si el negro cambia ...Axg3, recapturas 10.hxg3 abriendo la columna h para tu torre de h1 directamente hacia el enroque corto negro.',
        visualArrows: [{ from: 'h1', to: 'h7', brush: 'red' }],
        visualSquares: [{ square: 'g3', brush: 'green' }],
        sidelines: [
          {
            id: 'tr-ne4-trap-bxg3',
            kind: 'rival_alt',
            title: 'Trampa posicional: si 9...Axg3, 10.hxg3 abre la columna h gratis',
            deviator: 'b',
            triggerSan: 'Bxg3',
            replacesMainPly: false,
            verdict: 'buena',
            whyTempting:
              'Doblar los peones g blancos parece dañar la estructura del rey blanco.',
            steps: [
              {
                san: 'hxg3',
                explanation:
                  '¡Tu torre de h1 entra sola en juego! En el Londres/Trompowsky este cambio casi siempre beneficia al blanco.',
                arrows: [{ from: 'h1', to: 'h7', brush: 'red' }],
                highlightSquares: [{ square: 'h1', brush: 'green' }],
              },
              {
                san: 'h6',
                explanation:
                  'El negro intenta frenar un posible Ce5 y Cg5/Cg4.',
                arrows: [{ from: 'h6', to: 'g5', brush: 'yellow' }],
              },
              {
                san: 'Ne5',
                explanation:
                  '11.Ce5 instala tu caballo en el trono central con presión directa en g6 y f7.',
                arrows: [{ from: 'e5', to: 'c6', brush: 'red' }],
                highlightSquares: [{ square: 'e5', brush: 'green' }],
              },
            ],
            memoryRule:
              'No temas ...Axg3 en el Trompowsky/Londres: retoma hxg3 y usa la columna h abierta con tu torre sin mover.',
          },
        ],
      },
    },
    planVisuals: {
      linkedPawnStructureLabel: 'Estructura Londres/Trompowsky (c3-d4-e3)',
      whiteArrows: [
        { from: 'f3', to: 'e5', brush: 'green' },
        { from: 'h1', to: 'h7', brush: 'red' },
      ],
      blackArrows: [
        { from: 'c5', to: 'd4', brush: 'yellow' },
        { from: 'e6', to: 'e5', brush: 'red' },
      ],
      structureZones: [
        { square: 'e5', tone: 'green' },
        { square: 'h7', tone: 'red' },
      ],
      rememberSummary:
        'Contra 2...Ce4 retira 3.Af4, cuestiona con Ad3 y ante ...Ad6 retrocede Ag3 sin temer hxg3 (abre la columna h).',
    },
  },

  // 5.2 Respuesta Central (tr-d5)
  // 0:d4 1:Nf6 2:Bg5 3:d5 4:Bxf6 5:exf6 6:e3 7:Bd6 8:c4 9:dxc4 10:Bxc4 11:O-O 12:Nc3 13:c6 14:Nf3 15:Nd7 16:O-O 17:f5
  'tr-d5': {
    plies: {
      4: {
        narracion:
          '3.Axf6 es el motivo directo del Trompowsky: si el negro responde ...d5, aceptas ceder la pareja de alfiles para estropearle la estructura de peones en el flanco de rey.',
        visualArrows: [{ from: 'f6', to: 'e7', brush: 'red' }],
        visualSquares: [{ square: 'f6', brush: 'green' }],
      },
      8: {
        narracion:
          '5.c4 ataca d5 de inmediato aprovechando que el peón de e7 ya no existe (tuvo que recapturar en f6).',
        visualArrows: [{ from: 'c4', to: 'd5', brush: 'red' }],
        visualSquares: [{ square: 'c4', brush: 'green' }],
        sidelines: [
          {
            id: 'tr-d5-rival-oo',
            kind: 'rival_alt',
            title: 'Desvío rival: 5...O-O permite 6.c5! ganando espacio sobre el alfil',
            deviator: 'b',
            triggerSan: 'O-O',
            replacesMainPly: false,
            verdict: 'imprecisa',
            whyTempting:
              'Enrocar rápido parece seguro, pero deja que tu peón de c4 empuje a c5 desalojando al alfil de d6.',
            steps: [
              {
                san: 'c5',
                explanation:
                  '6.c5! expulsa el alfil con ganancia de tiempo y asegura mayoría en el flanco de dama.',
                arrows: [{ from: 'c5', to: 'd6', brush: 'red' }],
                highlightSquares: [{ square: 'c5', brush: 'green' }],
              },
              {
                san: 'Be7',
                explanation:
                  'El alfil negro queda relegado a una diagonal pasiva.',
                arrows: [{ from: 'f1', to: 'd3', brush: 'blue' }],
              },
              {
                san: 'Bd3',
                explanation:
                  '7.Ad3 prepara Ce2 y O-O con una clara ventaja de espacio posicional.',
                arrows: [{ from: 'd3', to: 'h7', brush: 'green' }],
                highlightSquares: [{ square: 'd3', brush: 'green' }],
              },
            ],
            memoryRule:
              'En el Trompowsky contra 2...d5, si el negro enroca antes de cambiar ...dxc4, empuja c5! ganando espacio gratis.',
          },
        ],
      },
      10: {
        narracion:
          '6.Axc4 activa el alfil de casillas claras sobre f7 mientras tu estructura sana de cuatro contra tres en el flanco de dama promete un excelente final.',
        visualArrows: [{ from: 'c4', to: 'f7', brush: 'green' }],
        visualSquares: [{ square: 'c4', brush: 'green' }],
      },
      16: {
        narracion:
          '9.O-O pone tu rey a salvo frente al intento negro ...f5: al haber doblado f6-f7 sin alfil de casillas claras en c8 defendiendo f5 todavía, el peón negro de f5 deja un agujero en e5 para tus caballos.',
        visualArrows: [{ from: 'f3', to: 'e5', brush: 'blue' }],
        visualSquares: [{ square: 'g1', brush: 'green' }],
      },
    },
    planVisuals: {
      linkedPawnStructureLabel: 'Peones Doblados Negros f7/f5 vs Estructura Sana',
      whiteArrows: [
        { from: 'c3', to: 'e4', brush: 'blue' },
        { from: 'd1', to: 'c2', brush: 'green' },
      ],
      blackArrows: [
        { from: 'f5', to: 'f4', brush: 'red' },
        { from: 'd7', to: 'f6', brush: 'blue' },
      ],
      structureZones: [
        { square: 'e5', tone: 'green' },
        { square: 'f6', tone: 'red' },
      ],
      rememberSummary:
        'Tras 2...d5 cambia 3.Axf6 exf6 y ataca el centro con 5.c4; en el largo plazo tu mayoría sana en el flanco de dama decide.',
    },
  },

  // 5.3 Contra c5 (tr-c5)
  // 0:d4 1:Nf6 2:Bg5 3:c5 4:Bxf6 5:gxf6 6:d5 7:Qb6 8:Qc1 9:f5 10:c4 11:Bg7 12:Nc3 13:d6 14:e3 15:Nd7 16:Nf3 17:Ne5
  'tr-c5': {
    plies: {
      4: {
        narracion:
          '3.Axf6 destroza la estructura negra antes de que puedan estabilizar ...c5: con ...gxf6 el rey negro perderá su escudo en corto.',
        visualArrows: [{ from: 'f6', to: 'g7', brush: 'red' }],
        visualSquares: [{ square: 'f6', brush: 'green' }],
      },
      6: {
        narracion:
          '4.d5! gana espacio central clave negando c6 y e6 al caballo y encerrando al alfil de g7.',
        visualArrows: [{ from: 'd5', to: 'c6', brush: 'green' }],
        visualSquares: [{ square: 'd5', brush: 'green' }],
      },
      8: {
        narracion:
          '5.Dc1 (defensa moderna de Hodgsón/Rapport) protege b2 sin debilitar las casillas oscuras con b3 y mantiene la dama lista para f4 o g5.',
        visualArrows: [{ from: 'c1', to: 'b2', brush: 'green' }],
        visualSquares: [{ square: 'c1', brush: 'green' }],
        sidelines: [
          {
            id: 'tr-c5-trap-qxb2',
            kind: 'rival_alt',
            title: 'Error de piloto automático: 5...Dxb2?? cuelga la dama ante 6.Dxb2',
            deviator: 'b',
            triggerSan: 'Qxb2',
            replacesMainPly: false,
            verdict: 'mala',
            whyTempting:
              'Muchos jugadores comen b2 por reflejo tras ...Db6, olvidando que tu retirada 5.Dc1 defiende exactamente b2.',
            steps: [
              {
                san: 'Qxb2',
                explanation:
                  '6.Dxb2! captura la dama negra limpia: la variante Dc1 está diseñada justamente para vigilar b2.',
                arrows: [{ from: 'b2', to: 'b8', brush: 'red' }],
                highlightSquares: [{ square: 'b2', brush: 'green' }],
              },
              {
                san: 'f5',
                explanation:
                  'El negro intenta buscar contrajuego con su estructura rota.',
                arrows: [{ from: 'b1', to: 'c3', brush: 'blue' }],
              },
              {
                san: 'Nc3',
                explanation:
                  'Con dama de ventaja limpia, basta completar el desarrollo para ganar fácil.',
                arrows: [{ from: 'c3', to: 'b5', brush: 'green' }],
              },
            ],
            memoryRule:
              'La retirada 5.Dc1 es el escudo exacto contra ...Db6: si el rival se despista comiendo b2, cobra la dama.',
          },
        ],
      },
      10: {
        narracion:
          '6.c4 blinda d5 de forma permanente. Observa la seguridad del rey: las Negras tienen su columna g abierta y peones doblados en f6/f5, de modo que si enrocan corto su rey queda mucho más expuesto que el tuyo.',
        visualArrows: [{ from: 'c4', to: 'd5', brush: 'green' }],
        visualSquares: [{ square: 'c4', brush: 'green' }],
      },
    },
    planVisuals: {
      linkedPawnStructureLabel: 'Cuña d5-c4 vs Peones Doblados f5/f6 Negros',
      whiteArrows: [
        { from: 'f1', to: 'd3', brush: 'blue' },
        { from: 'e1', to: 'g1', brush: 'green' },
      ],
      blackArrows: [
        { from: 'g7', to: 'c3', brush: 'red' },
        { from: 'e5', to: 'g4', brush: 'red' },
      ],
      structureZones: [
        { square: 'b2', tone: 'yellow' },
        { square: 'd5', tone: 'green' },
      ],
      rememberSummary:
        'Contra 2...c5 golpea 3.Axf6 gxf6 4.d5!; defiende b2 tranquilo con 5.Dc1 y cimenta d5 con c4.',
    },
  },

  // 5.4 Respuesta Sólida (tr-e6)
  // 0:d4 1:Nf6 2:Bg5 3:e6 4:e4 5:h6 6:Bxf6 7:Qxf6 8:c3 9:d6 10:Bd3 11:e5 12:Ne2 13:g6 14:O-O 15:Bg7 16:Nd2 17:O-O
  'tr-e6': {
    plies: {
      4: {
        narracion:
          '3.e4! es la ventaja oculta del Trompowsky contra 2...e6: aprovechando la clavada sobre f6, levantas un centro ideal d4-e4 sin oposición.',
        visualArrows: [{ from: 'e4', to: 'e5', brush: 'red' }],
        visualSquares: [{ square: 'e4', brush: 'green' }],
        sidelines: [
          {
            id: 'tr-e6-rival-be7',
            kind: 'rival_alt',
            title: 'Desvío rival: 3...Ae7 cede iniciativa ante 4.e5 Cd5 5.Axe7',
            deviator: 'b',
            triggerSan: 'Be7',
            replacesMainPly: false,
            verdict: 'imprecisa',
            whyTempting:
              'Desclavar rápido con ...Ae7 parece prudente, pero regala el avance central e5 con ganancia de tiempo.',
            steps: [
              {
                san: 'e5',
                explanation:
                  '4.e5! expulsa el caballo de f6 y te asegura ventaja espacial permanente.',
                arrows: [{ from: 'e5', to: 'f6', brush: 'red' }],
                highlightSquares: [{ square: 'e5', brush: 'green' }],
              },
              {
                san: 'Nd5',
                explanation:
                  'El caballo salta al centro, pero ahora liquidas su mejor defensor de casillas oscuras.',
                arrows: [{ from: 'g5', to: 'e7', brush: 'red' }],
              },
              {
                san: 'Bxe7',
                explanation:
                  '5.Axe7 obliga a recapturar de dama o caballo preparando c4 con enorme comodidad blanca.',
                arrows: [{ from: 'c2', to: 'c4', brush: 'blue' }],
              },
            ],
            memoryRule:
              'Si ante 3.e4 el negro evita ...h6 y juega 3...Ae7, empuja 4.e5! y simplifica en e7 para tomar espacio.',
          },
        ],
      },
      8: {
        narracion:
          '5.c3 sostiene d4 para mantener un centro intacto e impedir que la dama negra en f6 genere presión sobre d4.',
        visualArrows: [{ from: 'c3', to: 'd4', brush: 'green' }],
        visualSquares: [{ square: 'c3', brush: 'green' }],
      },
      12: {
        narracion:
          '7.Ce2 (más flexible que Cf3) te permite preparar f4 rompiendo el centro y evitando cualquier clavada molesta de ...Ag4.',
        visualArrows: [{ from: 'f2', to: 'f4', brush: 'red' }],
        visualSquares: [{ square: 'e2', brush: 'green' }],
      },
      16: {
        narracion:
          '9.Cd2 completa tu desarrollo armónico: ahora tienes el camino libre para 10.f4! abriendo la columna f hacia el rey negro en g8.',
        visualArrows: [{ from: 'f2', to: 'f4', brush: 'red' }],
        visualSquares: [{ square: 'd2', brush: 'green' }],
      },
    },
    planVisuals: {
      linkedPawnStructureLabel: 'Centro Sólido d4-e4 con Ruptura f4',
      whiteArrows: [
        { from: 'f2', to: 'f4', brush: 'red' },
        { from: 'd2', to: 'c4', brush: 'blue' },
      ],
      blackArrows: [
        { from: 'b8', to: 'd7', brush: 'blue' },
        { from: 'c7', to: 'c5', brush: 'yellow' },
      ],
      structureZones: [
        { square: 'f4', tone: 'green' },
        { square: 'e5', tone: 'red' },
      ],
      rememberSummary:
        'Contra 2...e6 reclama el centro con 3.e4!, sostén d4 con c3 y prepara el ataque temático Ce2 + O-O + f4!.',
    },
  },

  // 5.5 Variante Raptor (tr-raptor)
  // 0:d4 1:Nf6 2:Bg5 3:Ne4 4:h4 5:c5 6:d5 7:Qb6 8:Nd2 9:Nxd2 10:Bxd2 11:Qxb2 12:e4 13:g6 14:Nf3 15:Bg7 16:Rb1 17:Qxa2
  'tr-raptor': {
    plies: {
      4: {
        narracion:
          '3.h4! es la espectacular Variante Raptor (creada por Julian Hodgson): ofreces el peón de g5 o b2 para cazar tiempos y abrir la columna h contra el rey negro.',
        visualArrows: [{ from: 'h4', to: 'g5', brush: 'green' }],
        visualSquares: [{ square: 'h4', brush: 'green' }],
        sidelines: [
          {
            id: 'tr-raptor-rival-nxg5',
            kind: 'rival_alt',
            title: 'Aceptación arriesgada: 3...Cxg5? 4.hxg5 abre tu columna h gratis',
            deviator: 'b',
            triggerSan: 'Nxg5',
            replacesMainPly: false,
            verdict: 'imprecisa',
            whyTempting:
              'Ganar la pareja de alfiles parece tentador, pero entrega la columna h abierta a tu torre de h1.',
            steps: [
              {
                san: 'hxg5',
                explanation:
                  '4.hxg5! activa tu torre de h1 sin moverla y amenaza la futura invasión g6.',
                arrows: [{ from: 'h1', to: 'h7', brush: 'red' }],
                highlightSquares: [{ square: 'g5', brush: 'green' }],
              },
              {
                san: 'e6',
                explanation:
                  'El negro intenta bloquear la diagonal antes de enrocar.',
                arrows: [{ from: 'g1', to: 'f3', brush: 'blue' }],
              },
              {
                san: 'Nf3',
                explanation:
                  '5.Cf3 prepara Dd3/g6 con un ataque directo muy peligroso sobre el flanco de rey negro.',
                arrows: [{ from: 'd1', to: 'd3', brush: 'blue' }],
              },
            ],
            memoryRule:
              'En la Raptor (3.h4!), si el rival come en g5, retoma hxg5: tu torre de h1 ya dispara hacia h7.',
          },
        ],
      },
      12: {
        narracion:
          '7.e4 ignora el robo en b2 para levantar un centro demoledor y acelerar el desarrollo mientras la dama negra pierde tiempos comiendo peones.',
        visualArrows: [{ from: 'a1', to: 'b1', brush: 'red' }],
        visualSquares: [{ square: 'e4', brush: 'green' }],
      },
      16: {
        narracion:
          '9.Tb1! gana un tiempo vital sobre la dama negra y toma la columna b abierta. A cambio de dos peones de flanco, todas tus piezas están activas y el rey negro sigue sin enrocar.',
        realThreat: 'Amenaza atrapar o expulsar la dama negra con Tb3/Tc1 o e5.',
        visualArrows: [{ from: 'b1', to: 'b2', brush: 'red' }],
        visualSquares: [{ square: 'b1', brush: 'green' }],
      },
    },
    planVisuals: {
      linkedPawnStructureLabel: 'Gambito Raptor — Desarrollo Masivo vs Peones',
      whiteArrows: [
        { from: 'e4', to: 'e5', brush: 'red' },
        { from: 'f1', to: 'c4', brush: 'blue' },
      ],
      blackArrows: [
        { from: 'a2', to: 'a3', brush: 'yellow' },
        { from: 'd7', to: 'd6', brush: 'green' },
      ],
      structureZones: [
        { square: 'b1', tone: 'green' },
        { square: 'a2', tone: 'red' },
      ],
      rememberSummary:
        'En la Raptor nunca defiendas b2 pasivo: entrega el peón, domina e4 y castiga el viaje de la dama con Tb1! y h5.',
    },
  },

  // 5.6 Esquema Fianchetto (tr-fianchetto)
  // 0:d4 1:Nf6 2:Bg5 3:g6 4:Bxf6 5:exf6 6:e3 7:Bg7 8:g3 9:O-O 10:Bg2 11:d5 12:Ne2 13:c6 14:O-O 15:Nd7 16:Nd2 17:f5
  'tr-fianchetto': {
    plies: {
      4: {
        narracion:
          '3.Axf6 dobla los peones del rival en la columna f antes de que pueda construir una India de Rey clásica.',
        visualArrows: [{ from: 'f6', to: 'e7', brush: 'red' }],
        visualSquares: [{ square: 'f6', brush: 'green' }],
      },
      10: {
        narracion:
          '6.Ag2 instala el fianchetto mirando directamente al peón de d5 negro: en esta estructura de peones doblados, tu plan estratégico principal es romper con c4.',
        visualArrows: [{ from: 'g2', to: 'd5', brush: 'green' }],
        visualSquares: [{ square: 'g2', brush: 'green' }],
        sidelines: [
          {
            id: 'tr-fianchetto-rival-f5',
            kind: 'rival_alt',
            title: 'Plan típico rival: si 6...f5 temprano, ataca d5 con Ce2 y c4',
            deviator: 'b',
            triggerSan: 'f5',
            replacesMainPly: false,
            verdict: 'buena',
            whyTempting:
              'Avanzar el peón doblado ...f5 busca ganar espacio en el ala de rey, pero deja debilidades en e5.',
            steps: [
              {
                san: 'Ne2',
                explanation:
                  '7.Ce2 prepara Cf4 o c4 sin bloquear la diagonal de tu alfil de g2.',
                arrows: [{ from: 'e2', to: 'f4', brush: 'blue' }],
              },
              {
                san: 'd5',
                explanation:
                  'El negro ocupa el centro fijando el objetivo de tu ruptura c4.',
                arrows: [{ from: 'd5', to: 'c4', brush: 'yellow' }],
              },
              {
                san: 'c4',
                explanation:
                  '8.c4! mina d5 al instante y abre líneas para tu alfil de g2 y tus caballos.',
                arrows: [{ from: 'c4', to: 'd5', brush: 'red' }],
                highlightSquares: [{ square: 'c4', brush: 'green' }],
              },
            ],
            memoryRule:
              'Ante los peones doblados f6/f5 en el Trompowsky fianchetto, mantén libre g2 y golpea con c4.',
          },
        ],
      },
      16: {
        narracion:
          '9.Cd2 prepara la ruptura c4 (para abrir la diagonal de tu alfil de g2) y la maniobra posicional b4-b5 o Tc1. El peón negro de f5 deja el hueco de e5 libre para tus piezas.',
        visualArrows: [
          { from: 'c2', to: 'c4', brush: 'red' },
          { from: 'd2', to: 'f3', brush: 'blue' },
        ],
        visualSquares: [{ square: 'c4', brush: 'yellow' }],
      },
    },
    planVisuals: {
      linkedPawnStructureLabel: 'Peones Doblados Negros f7/f5 vs Presión c4',
      whiteArrows: [
        { from: 'c2', to: 'c4', brush: 'red' },
        { from: 'b2', to: 'b4', brush: 'blue' },
      ],
      blackArrows: [
        { from: 'd7', to: 'f6', brush: 'blue' },
        { from: 'f6', to: 'e4', brush: 'green' },
      ],
      structureZones: [
        { square: 'c4', tone: 'green' },
        { square: 'e5', tone: 'green' },
      ],
      rememberSummary:
        'Tras 2...g6 3.Axf6 exf6, fianchetta g3-Ag2 y prepara la ruptura c4 para explotar tus peones sanos en el ala de dama.',
    },
  },
};
