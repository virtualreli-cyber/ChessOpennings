import type { RepertoireEnrichmentMap } from '../enrichmentLoader';

/**
 * Curated, non-generic explanations, 1:1 synchronized legal visuals,
 * authentic club traps/sidelines, nuanced king-safety notes, and strategic
 * planVisuals for ALL 30 lines of Lote B2:
 *   1. Defensa Alekhine (alekhine) — 6 lines
 *   2. Defensa Pirc (pirc) — 6 lines
 *   3. Defensa Eslava (slav) — 6 lines
 *   4. Apertura Catalana (catalan) — 6 lines
 *   5. Defensa India de Rey (kings-indian) — 6 lines
 */

// ============================================================================
// 1. DEFENSA ALEKHINE (B02–B05)
// ============================================================================

export const ALEKHINE_ENRICHMENT: RepertoireEnrichmentMap = {
  // --------------------------------------------------------------------------
  // 1.1 VARIANTE MODERNA
  // 1.e4 Nf6 2.e5 Nd5 3.d4 d6 4.Nf3 Bg4 5.Be2 e6 6.O-O Be7 7.c4 Nb6 8.exd6 cxd6
  // --------------------------------------------------------------------------
  'alekhine-modern': {
    plies: {
      1: {
        narracion:
          '1...Cf6 es la provocación hipermoderna de Alekhine: en vez de disputar e4 con un peón, lo atacas con el caballo para tentar al blanco a avanzar sus peones sin respaldo de piezas y convertirlos en futuros blancos.',
        realThreat: 'Ataca directamente el peón indefenso de e4.',
        visualArrows: [
          { from: 'f6', to: 'e4', brush: 'red' },
          { from: 'e4', to: 'e5', brush: 'yellow' },
        ],
        visualSquares: [
          { square: 'f6', brush: 'green' },
          { square: 'e4', brush: 'red' },
        ],
      },
      3: {
        narracion:
          '2...Cd5 centraliza el caballo en la casilla que e4 acaba de dejar de controlar. Desde d5 bloquea temporalmente el centro y te permite atacar inmediatamente la punta e5 con 3...d6.',
        visualArrows: [
          { from: 'd7', to: 'd6', brush: 'blue' },
          { from: 'd5', to: 'c3', brush: 'green' },
          { from: 'd5', to: 'f4', brush: 'green' },
        ],
        visualSquares: [{ square: 'd5', brush: 'green' }],
      },
      5: {
        narracion:
          '3...d6 golpea de raíz la cuña blanca de e5 antes de que las Blancas consoliden su centro con c4 y Cc3. Además despeja la diagonal c8-h3 para sacar el alfil antes de cerrar con ...e6.',
        realThreat: 'Presiona el peón de e5 y prepara la salida del alfil de c8 a g4.',
        visualArrows: [
          { from: 'd6', to: 'e5', brush: 'red' },
          { from: 'c8', to: 'g4', brush: 'blue' },
        ],
        visualSquares: [
          { square: 'd6', brush: 'green' },
          { square: 'e5', brush: 'red' },
        ],
      },
      7: {
        narracion:
          '4...Ag4 es el sello de la Variante Moderna: sacas el alfil de casillas claras fuera de la cadena antes de jugar ...e6 y clavas al principal defensor del peón d4 y del centro blanco.',
        realThreat: 'Clava al caballo de f3 y aumenta la presión indirecta sobre d4.',
        visualArrows: [
          { from: 'g4', to: 'f3', brush: 'red' },
          { from: 'g4', to: 'd1', brush: 'yellow' },
          { from: 'e7', to: 'e6', brush: 'blue' },
        ],
        visualSquares: [
          { square: 'g4', brush: 'green' },
          { square: 'f3', brush: 'red' },
        ],
        sidelines: [
          {
            id: 'alekhine-modern-trap-kengis-f7',
            kind: 'trap_avoid',
            title: 'Trampa clásica de f7: tras 4...dxe5 5.Cxe5, nunca juegues 5...Cd7??',
            deviator: 'b',
            triggerSan: 'dxe5',
            replacesMainPly: true,
            verdict: 'trampa',
            whyTempting:
              'Cambiar en e5 (línea Kengis) es jugable si sigues con 5...c6, pero muchos jugadores de club ofrecen el cambio del molesto caballo con 5...Cd7?? y caen en el sacrificio mortal Cxf7!.',
            steps: [
              {
                san: 'Nxe5',
                explanation:
                  'El caballo se instala en e5 mirando directamente a f7. Aquí la única jugada sana es 5...c6 asegurando d5 y la diagonal de la dama.',
                arrows: [{ from: 'e5', to: 'f7', brush: 'red' }],
                highlightSquares: [
                  { square: 'e5', brush: 'yellow' },
                  { square: 'f7', brush: 'red' },
                ],
              },
              {
                san: 'Nd7',
                explanation:
                  'El error clásico: 5...Cd7?? encierra a la dama y al alfil de c8, dejando la casilla f7 defendida únicamente por el rey.',
                arrows: [{ from: 'd7', to: 'e5', brush: 'yellow' }],
                highlightSquares: [{ square: 'f7', brush: 'red' }],
              },
              {
                san: 'Nxf7',
                explanation:
                  '¡6.Cxf7!! sacrificio demoledor: ataca a la dama en d8 y a la torre en h8, obligando al rey negro a salir al descampado.',
                arrows: [
                  { from: 'f7', to: 'd8', brush: 'red' },
                  { from: 'f7', to: 'h8', brush: 'red' },
                ],
                highlightSquares: [{ square: 'f7', brush: 'red' }],
              },
              {
                san: 'Kxf7',
                explanation:
                  'Tras 6...Rxf7 viene 7.Dh5+ Re6 8.c4!: el rey negro queda cazado en pleno centro con todas las piezas blancas entrando con jaques.',
                arrows: [
                  { from: 'd1', to: 'h5', brush: 'red' },
                  { from: 'c2', to: 'c4', brush: 'yellow' },
                ],
                highlightSquares: [{ square: 'f7', brush: 'red' }],
                zoneSquares: [
                  { square: 'e6', tone: 'red' },
                  { square: 'f7', tone: 'red' },
                ],
              },
            ],
            memoryRule:
              'Si eliges 4...dxe5 5.Cxe5, responde SIEMPRE 5...c6 (nunca 5...Cd7??) para evitar el sacrificio 6.Cxf7!!.',
          },
        ],
      },
      9: {
        narracion:
          '5...e6 blinda el caballo de d5 y la casilla f7, evitando cualquier sacrificio táctico prematuro, y abre la diagonal para que tu alfil de f8 salga a e7 y prepares un enroque corto limpio.',
        visualArrows: [
          { from: 'e6', to: 'd5', brush: 'green' },
          { from: 'f8', to: 'e7', brush: 'blue' },
        ],
        visualSquares: [{ square: 'e6', brush: 'green' }],
      },
      10: {
        narracion:
          '6.O-O pone al rey blanco bajo escudo intacto (f2-g2-h2) y activa la torre hacia la futura columna e. Aún no avanzan c4 porque primero quieren evitar cualquier jaque o táctica con el rey en e1.',
        visualArrows: [{ from: 'f1', to: 'e1', brush: 'yellow' }],
        visualSquares: [{ square: 'g1', brush: 'yellow' }],
        zoneSquares: [
          { square: 'f2', tone: 'yellow' },
          { square: 'g2', tone: 'yellow' },
          { square: 'h2', tone: 'yellow' },
        ],
        sidelines: [
          {
            id: 'alekhine-modern-rival-ng5',
            kind: 'trap_punish',
            title: 'Castigo al salto impaciente 6.Cg5?',
            deviator: 'w',
            triggerSan: 'Ng5',
            replacesMainPly: true,
            verdict: 'imprecisa',
            whyTempting:
              'Muchos jugadores de club saltan a g5 buscando atacar el alfil de g4 y presionar f7 antes de enrocar, pero descuidan el centro d4-e5.',
            steps: [
              {
                san: 'Bxe2',
                explanation:
                  'Cambias de inmediato al alfil defensor de las casillas claras sin perder tiempos retirando el tuyo.',
                arrows: [{ from: 'e2', to: 'd1', brush: 'green' }],
                highlightSquares: [{ square: 'e2', brush: 'green' }],
              },
              {
                san: 'Qxe2',
                explanation:
                  'La dama recaptura, pero el caballo blanco de g5 queda suelto y sin apoyo mientras el centro blanco tiembla.',
                arrows: [{ from: 'd6', to: 'e5', brush: 'blue' }],
                highlightSquares: [{ square: 'g5', brush: 'yellow' }],
              },
              {
                san: 'dxe5',
                explanation:
                  'Abres el centro antes de que el blanco enroque: tras 7...dxe5 8.dxe5 Cc6 el peón de e5 y el caballo de g5 quedan bajo presión constante.',
                arrows: [{ from: 'b8', to: 'c6', brush: 'blue' }],
                highlightSquares: [{ square: 'e5', brush: 'green' }],
              },
            ],
            memoryRule:
              'Si el blanco salta pronto con Cg5, cambia en e2 y golpea 7...dxe5 para dejar su caballo fuera de juego.',
          },
        ],
      },
      11: {
        narracion:
          '6...Ae7 cubre el flanco de rey (defiende g5 y f6) y prepara el enroque corto: a diferencia de los esquemas de fianchetto, aquí tu rey descansará tras un escudo sólido sin huecos en casillas oscuras.',
        visualArrows: [
          { from: 'e7', to: 'g5', brush: 'green' },
          { from: 'e8', to: 'g8', brush: 'blue' },
        ],
        visualSquares: [{ square: 'e7', brush: 'green' }],
      },
      12: {
        narracion:
          '7.c4 expulsa al caballo centralizado de d5 ahora que el rey blanco ya está seguro. Sin embargo, al avanzar c4 las Blancas dejan de defender la casilla d4 con un peón y debilitan d4/c4 a largo plazo.',
        realThreat: 'Ataca al caballo negro en d5.',
        visualArrows: [
          { from: 'c4', to: 'd5', brush: 'red' },
          { from: 'd5', to: 'b6', brush: 'blue' },
        ],
        visualSquares: [
          { square: 'c4', brush: 'yellow' },
          { square: 'd5', brush: 'red' },
        ],
      },
      13: {
        narracion:
          '7...Cb6 es la retirada más elástica: esquiva el ataque, vigila de inmediato el peón de c4 y deja libre la columna d para tu dama y torres.',
        visualArrows: [
          { from: 'b6', to: 'c4', brush: 'green' },
          { from: 'b6', to: 'd5', brush: 'blue' },
        ],
        visualSquares: [{ square: 'b6', brush: 'green' }],
      },
      15: {
        narracion:
          '¡Recaptura obligatoria 8...cxd6! Mantiene un sólido centro d6-e6 con la ruptura ...d5 siempre lista, defiende b5 y evita el gravísimo tenedor táctico que sufrirías tras 8...Axd6?.',
        visualArrows: [
          { from: 'd6', to: 'c5', brush: 'green' },
          { from: 'd6', to: 'd5', brush: 'blue' },
          { from: 'b8', to: 'c6', brush: 'blue' },
        ],
        visualSquares: [
          { square: 'd6', brush: 'green' },
          { square: 'd4', brush: 'yellow' },
        ],
        zoneSquares: [
          { square: 'd6', tone: 'green' },
          { square: 'e6', tone: 'green' },
          { square: 'd4', tone: 'red' },
        ],
        sidelines: [
          {
            id: 'alekhine-modern-trap-bxd6',
            kind: 'trap_avoid',
            title: 'Error táctico típico: 8...Axd6? cae en el tenedor 9.c5!',
            deviator: 'b',
            triggerSan: 'Bxd6',
            replacesMainPly: true,
            verdict: 'mala',
            whyTempting:
              'Recapturar con el alfil parece ganar un tiempo de desarrollo y evitar doblar o aislar peones, pero olvida que el caballo de b6 y el alfil de d6 quedan alineados en la sexta fila.',
            steps: [
              {
                san: 'c5',
                explanation:
                  '¡9.c5! es un tenedor mortal de peón que ataca al alfil de d6 y al caballo de b6 a la vez.',
                arrows: [
                  { from: 'c5', to: 'd6', brush: 'red' },
                  { from: 'c5', to: 'b6', brush: 'red' },
                ],
                highlightSquares: [
                  { square: 'c5', brush: 'red' },
                  { square: 'd6', brush: 'red' },
                  { square: 'b6', brush: 'red' },
                ],
              },
              {
                san: 'Bxf3',
                explanation:
                  'Intentas salvar una pieza cambiando en f3, pero tras la recaptura blanca el tenedor sigue vivo sobre tus dos piezas.',
                arrows: [{ from: 'e2', to: 'f3', brush: 'yellow' }],
                highlightSquares: [{ square: 'f3', brush: 'yellow' }],
              },
              {
                san: 'Bxf3',
                explanation:
                  'Las Blancas recapturan defendiendo todo y además amenazan Axb7: pierdes material limpio sin compensación.',
                arrows: [
                  { from: 'f3', to: 'b7', brush: 'red' },
                  { from: 'c5', to: 'd6', brush: 'red' },
                ],
                highlightSquares: [{ square: 'b7', brush: 'red' }],
              },
            ],
            memoryRule:
              'Cuando el blanco cambia exd6 con tu caballo en b6 y su peón en c4, recaptura SIEMPRE con peón (8...cxd6) para no sufrir el tenedor 9.c5!.',
          },
        ],
      },
    },
    planVisuals: {
      structureZones: [
        { square: 'c4', tone: 'yellow' },
        { square: 'd4', tone: 'yellow' },
        { square: 'd6', tone: 'green' },
        { square: 'e6', tone: 'green' },
      ],
      structureHighlights: [
        { square: 'd4', brush: 'red' },
        { square: 'd6', brush: 'green' },
      ],
      structureArrows: [
        { from: 'd6', to: 'd5', brush: 'green' },
        { from: 'b6', to: 'c4', brush: 'blue' },
      ],
      whiteArrows: [
        { from: 'b1', to: 'c3', brush: 'yellow' },
        { from: 'c1', to: 'e3', brush: 'yellow' },
        { from: 'f1', to: 'e1', brush: 'blue' },
      ],
      whiteHighlights: [
        { square: 'd4', brush: 'yellow' },
        { square: 'd6', brush: 'red' },
      ],
      whiteZones: [
        { square: 'c4', tone: 'yellow' },
        { square: 'd4', tone: 'yellow' },
      ],
      blackArrows: [
        { from: 'e8', to: 'g8', brush: 'green' },
        { from: 'b8', to: 'c6', brush: 'green' },
        { from: 'e7', to: 'f6', brush: 'blue' },
        { from: 'd6', to: 'd5', brush: 'blue' },
      ],
      blackHighlights: [
        { square: 'd4', brush: 'red' },
        { square: 'c4', brush: 'red' },
      ],
      blackZones: [
        { square: 'd4', tone: 'red' },
        { square: 'd5', tone: 'green' },
      ],
      linkedPawnStructureLabel: 'Centro móvil Alekhine (c4-d4 vs d6-e6)',
      rememberSummary:
        'Saca 4...Ag4 antes de ...e6, nunca comas 8...Axd6? por el tenedor 9.c5!, enroca y bombardea d4 con ...Cc6, ...Af6 y ...d5.',
    },
  },

  // --------------------------------------------------------------------------
  // 1.2 VARIANTE DEL CAMBIO
  // 1.e4 Nf6 2.e5 Nd5 3.d4 d6 4.c4 Nb6 5.exd6 cxd6 6.Nc3 g6 7.Be3 Bg7 8.Rc1 O-O
  // --------------------------------------------------------------------------
  'alekhine-exchange': {
    plies: {
      6: {
        narracion:
          '4.c4 desaloja ya al caballo antes de sacar Cf3. En la Variante del Cambio las Blancas eligen un plan técnico: cambiarán en d6 para quedarse con un centro compacto c4-d4 y mayor libertad de piezas.',
        realThreat: 'Ataca al caballo negro de d5.',
        visualArrows: [
          { from: 'c4', to: 'd5', brush: 'red' },
          { from: 'd5', to: 'b6', brush: 'blue' },
        ],
        visualSquares: [{ square: 'c4', brush: 'yellow' }],
      },
      7: {
        narracion:
          '4...Cb6 retira el caballo a su casilla clásica donde presiona c4 y evita estorbar a tus peones centrales ni al alfil de c8.',
        visualArrows: [{ from: 'b6', to: 'c4', brush: 'green' }],
        visualSquares: [{ square: 'b6', brush: 'green' }],
      },
      9: {
        narracion:
          '¡Decisión ambiciosa 5...cxd6! Al recapturar hacia el centro rompes la simetría, abres la columna c para tu torre y preparas un fianchetto tipo Grünfeld (...g6 y ...Ag7) que apuntará directo a d4.',
        visualArrows: [
          { from: 'g7', to: 'g6', brush: 'blue' },
          { from: 'd6', to: 'd5', brush: 'blue' },
        ],
        visualSquares: [{ square: 'd6', brush: 'green' }],
        zoneSquares: [
          { square: 'c8', tone: 'green' },
          { square: 'd6', tone: 'green' },
          { square: 'e7', tone: 'green' },
        ],
        sidelines: [
          {
            id: 'alekhine-exchange-alt-exd6',
            kind: 'own_alt',
            title: 'Alternativa sólida: 5...exd6 busca actividad rápida en la columna e',
            deviator: 'b',
            triggerSan: 'exd6',
            replacesMainPly: true,
            verdict: 'buena',
            whyTempting:
              'Si prefieres un desarrollo ultra-rápido con ...Ae7, ...O-O y ...Te8 en lugar de un fianchetto desequilibrado, 5...exd6 es totalmente jugable.',
            steps: [
              {
                san: 'Nc3',
                explanation:
                  'Las Blancas desarrollan de forma natural apuntando a d5 y preparando Cf3 y Ae2.',
                arrows: [{ from: 'c3', to: 'd5', brush: 'yellow' }],
                highlightSquares: [{ square: 'c3', brush: 'yellow' }],
              },
              {
                san: 'Be7',
                explanation:
                  'El alfil sale rápido preparando ...O-O y ...Te8 para disputar la columna e abierta.',
                arrows: [{ from: 'e8', to: 'g8', brush: 'blue' }],
                highlightSquares: [{ square: 'e7', brush: 'green' }],
              },
              {
                san: 'Nf3',
                explanation:
                  'Tras 7.Cf3 Ag4 8.Ae2 O-O la estructura es simétrica y tranquila, con menos chances de victoria para el negro que con 5...cxd6.',
                arrows: [{ from: 'c8', to: 'g4', brush: 'blue' }],
                highlightSquares: [{ square: 'f3', brush: 'yellow' }],
              },
            ],
            memoryRule:
              'Usa 5...cxd6 cuando quieras desequilibrio y lucha a ganar con ...Ag7; usa 5...exd6 si buscas solidez pura.',
          },
        ],
      },
      11: {
        narracion:
          '6...g6 inicia el fianchetto de rey. Al mover este peón debilitas las casillas oscuras f6 y h6, pero mientras conserves el alfil en g7 ese escudo será blindado y a la vez castigará d4.',
        visualArrows: [
          { from: 'f8', to: 'g7', brush: 'blue' },
          { from: 'g6', to: 'h5', brush: 'green' },
        ],
        visualSquares: [{ square: 'g6', brush: 'green' }],
        zoneSquares: [
          { square: 'f6', tone: 'purple' },
          { square: 'h6', tone: 'purple' },
        ],
      },
      12: {
        narracion:
          '7.Ae3 sobreprotege d4 y vigila c5. Es la jugada profiláctica correcta de las Blancas: evita empujar c5 demasiado pronto y prepara Tc1 o Dd2.',
        visualArrows: [
          { from: 'e3', to: 'd4', brush: 'yellow' },
          { from: 'e3', to: 'c5', brush: 'yellow' },
        ],
        visualSquares: [{ square: 'e3', brush: 'yellow' }],
        sidelines: [
          {
            id: 'alekhine-exchange-trap-c5',
            kind: 'trap_punish',
            title: 'Castigo al avance prematuro 7.c5?',
            deviator: 'w',
            triggerSan: 'c5',
            replacesMainPly: true,
            verdict: 'mala',
            whyTempting:
              'Expulsar al caballo de b6 y ganar espacio en el flanco de dama parece agresivo, pero el rey blanco sigue en e1 y la columna d se abre a favor del negro.',
            steps: [
              {
                san: 'dxc5',
                explanation:
                  '¡No retires el caballo! Abres de inmediato la columna d enfrentando a las damas mientras el rey blanco no ha enrocado.',
                arrows: [{ from: 'd8', to: 'd1', brush: 'green' }],
                highlightSquares: [{ square: 'c5', brush: 'green' }],
              },
              {
                san: 'dxc5',
                explanation:
                  'El blanco recaptura atacando b6, pero deja la dama expuesta en d1.',
                arrows: [{ from: 'c5', to: 'b6', brush: 'yellow' }],
                highlightSquares: [{ square: 'd1', brush: 'red' }],
              },
              {
                san: 'Qxd1+',
                explanation:
                  'El cambio de damas obliga a recapturar de rey o caballo, descoordinando por completo el flanco de dama blanco.',
                arrows: [{ from: 'e1', to: 'd1', brush: 'yellow' }],
                highlightSquares: [{ square: 'd1', brush: 'green' }],
              },
              {
                san: 'Kxd1',
                explanation:
                  'Tras 9...C6d7 (o 9...N8d7) el peón adelantado de c5 cae o queda aislado y tu alfil de g7 domina el tablero.',
                arrows: [{ from: 'b6', to: 'd7', brush: 'blue' }],
                highlightSquares: [{ square: 'c5', brush: 'red' }],
              },
            ],
            memoryRule:
              'Si el blanco empuja c5 sin haber enrocado ni defendido d1, responde 7...dxc5! y 8...Dxd1+.',
          },
        ],
      },
      13: {
        narracion:
          '7...Ag7 coloca tu pieza estrella en la gran diagonal: ejerce presión directa sobre d4, protege las casillas oscuras del enroque (f6 y h6) y frena el desarrollo cómodo del flanco de rey blanco.',
        realThreat: 'Apunta a d4 y prepara ...O-O seguido de ...Cc6 multiplicando el fuego sobre el centro.',
        visualArrows: [
          { from: 'g7', to: 'd4', brush: 'red' },
          { from: 'g7', to: 'b2', brush: 'blue' },
        ],
        visualSquares: [
          { square: 'g7', brush: 'green' },
          { square: 'd4', brush: 'red' },
        ],
      },
      14: {
        narracion:
          '8.Tc1 disputa la columna c recién abierta y apoya un futuro b3 o c5 cuando el desarrollo blanco esté completo. También quita la torre de los rayos X del alfil de g7.',
        visualArrows: [
          { from: 'c1', to: 'c4', brush: 'yellow' },
          { from: 'b2', to: 'b3', brush: 'yellow' },
        ],
        visualSquares: [{ square: 'c1', brush: 'yellow' }],
        sidelines: [
          {
            id: 'alekhine-exchange-rival-qd2',
            kind: 'rival_alt',
            title: 'Plan agresivo rival: 8.Dd2 busca Ah6 para quitar tu escudo de g7',
            deviator: 'w',
            triggerSan: 'Qd2',
            replacesMainPly: true,
            verdict: 'buena',
            whyTempting:
              'La batería Ae3-Dd2 apunta a cambiar tu precioso alfil de g7 con Ah6 y atacar las casillas oscuras f6/h6 de tu rey.',
            steps: [
              {
                san: 'O-O',
                explanation:
                  'Enrocas sin miedo porque el rey blanco todavía está en el centro y el cambio en g7 le cuesta dos tiempos valiosos.',
                arrows: [{ from: 'b8', to: 'c6', brush: 'blue' }],
                highlightSquares: [{ square: 'g8', brush: 'green' }],
              },
              {
                san: 'Bh6',
                explanation:
                  'Si el blanco cambia tu alfil fianchettado, tus casillas f6 y h6 quedan sin su defensor natural: debes reaccionar rápido en el centro.',
                arrows: [{ from: 'h6', to: 'g7', brush: 'red' }],
                highlightSquares: [{ square: 'g7', brush: 'red' }],
                zoneSquares: [
                  { square: 'f6', tone: 'red' },
                  { square: 'h6', tone: 'red' },
                ],
              },
              {
                san: 'Bxh6',
                explanation:
                  'Aceptas el cambio para ganar un tiempo de desarrollo mientras la dama blanca se desvía a h6.',
                arrows: [{ from: 'd2', to: 'h6', brush: 'yellow' }],
                highlightSquares: [{ square: 'h6', brush: 'yellow' }],
              },
              {
                san: 'Qxh6',
                explanation:
                  'Ahora 10...Cc6! ataca d4 al instante: como el blanco tardó en desarrollar su ala de rey, tu contrajuego central llega antes que su ataque con h4-h5.',
                arrows: [{ from: 'b8', to: 'c6', brush: 'green' }],
                highlightSquares: [{ square: 'd4', brush: 'red' }],
              },
            ],
            memoryRule:
              'Si el blanco cambia tu alfil de g7 con Dd2-Ah6, golpea d4 de inmediato con ...Cc6 y ...e5 antes de que lance h4-h5.',
          },
        ],
      },
      15: {
        narracion:
          '8...O-O resguarda al rey bajo el escudo del fianchetto (f7-g6-h7 + Ag7). Ahora ya estás listo para lanzar ...Cc6, ...Ag4 o ...e5 y poner el centro blanco d4 bajo asedio.',
        visualArrows: [
          { from: 'b8', to: 'c6', brush: 'blue' },
          { from: 'c8', to: 'g4', brush: 'blue' },
          { from: 'g7', to: 'd4', brush: 'green' },
        ],
        visualSquares: [{ square: 'g8', brush: 'green' }],
        zoneSquares: [
          { square: 'f7', tone: 'green' },
          { square: 'g6', tone: 'green' },
          { square: 'h7', tone: 'green' },
        ],
      },
    },
    planVisuals: {
      structureZones: [
        { square: 'c4', tone: 'yellow' },
        { square: 'd4', tone: 'red' },
        { square: 'd6', tone: 'green' },
        { square: 'e7', tone: 'green' },
      ],
      structureHighlights: [
        { square: 'd4', brush: 'red' },
        { square: 'g7', brush: 'green' },
      ],
      structureArrows: [
        { from: 'g7', to: 'd4', brush: 'green' },
        { from: 'e7', to: 'e5', brush: 'blue' },
      ],
      whiteArrows: [
        { from: 'g1', to: 'f3', brush: 'yellow' },
        { from: 'f1', to: 'e2', brush: 'yellow' },
        { from: 'b2', to: 'b3', brush: 'blue' },
      ],
      whiteHighlights: [
        { square: 'd4', brush: 'yellow' },
        { square: 'c4', brush: 'yellow' },
      ],
      whiteZones: [
        { square: 'c4', tone: 'yellow' },
        { square: 'd4', tone: 'yellow' },
      ],
      blackArrows: [
        { from: 'b8', to: 'c6', brush: 'green' },
        { from: 'g7', to: 'd4', brush: 'red' },
        { from: 'e7', to: 'e5', brush: 'blue' },
        { from: 'c8', to: 'g4', brush: 'blue' },
      ],
      blackHighlights: [
        { square: 'd4', brush: 'red' },
        { square: 'g7', brush: 'green' },
      ],
      blackZones: [
        { square: 'd4', tone: 'red' },
        { square: 'c8', tone: 'green' },
      ],
      linkedPawnStructureLabel: 'Estructura asimétrica Alekhine-Grünfeld (c4-d4 vs d6-e7)',
      rememberSummary:
        'Con 5...cxd6 creas desequilibrio real: instala ...Ag7 contra d4, castiga c5 prematuro con ...dxc5 y prepara ...Cc6 + ...e5.',
    },
  },

  // --------------------------------------------------------------------------
  // 1.3 ATAQUE DE LOS DOS PEONES
  // 1.e4 Nf6 2.e5 Nd5 3.c4 Nb6 4.c5 Nd5 5.Nc3 e6 6.Nxd5 exd5 7.d4 d6 8.cxd6 cxd6
  // --------------------------------------------------------------------------
  'alekhine-two-pawns': {
    plies: {
      4: {
        narracion:
          '3.c4 inicia la persecución inmediata al caballo antes de jugar d4. Parece agresivo, pero el blanco gasta jugadas de peón sin desarrollar ninguna pieza menor.',
        realThreat: 'Ataca al caballo negro en d5.',
        visualArrows: [
          { from: 'c4', to: 'd5', brush: 'red' },
          { from: 'd5', to: 'b6', brush: 'blue' },
        ],
        visualSquares: [{ square: 'c4', brush: 'yellow' }],
      },
      6: {
        narracion:
          '4.c5 lleva la persecución al extremo. Al sobreextender el peón hasta la quinta fila, las Blancas abandonan el control de la casilla central d5, que ahora vuelve a pertenecerte gratis.',
        realThreat: 'Expulsa al caballo de b6.',
        visualArrows: [
          { from: 'c5', to: 'b6', brush: 'red' },
          { from: 'b6', to: 'd5', brush: 'green' },
        ],
        visualSquares: [
          { square: 'c5', brush: 'yellow' },
          { square: 'd5', brush: 'green' },
        ],
      },
      7: {
        narracion:
          '4...Cd5 regresa triunfal a la casilla central que 4.c5 dejó desierta. Desde aquí bloqueas el centro mientras el peón de c5 queda adelantado y listo para ser demolido con ...d6.',
        visualArrows: [
          { from: 'e7', to: 'e6', brush: 'blue' },
          { from: 'd7', to: 'd6', brush: 'blue' },
        ],
        visualSquares: [{ square: 'd5', brush: 'green' }],
        zoneSquares: [{ square: 'c5', tone: 'red' }],
      },
      8: {
        narracion:
          '5.Cc3 desafía finalmente al caballo de d5 y desarrolla la primera pieza blanca. Es clave responder con calma sin ayudar al blanco a desarrollar gratis.',
        realThreat: 'Amenaza capturar el caballo negro en d5.',
        visualArrows: [{ from: 'c3', to: 'd5', brush: 'red' }],
        visualSquares: [{ square: 'c3', brush: 'yellow' }],
        sidelines: [
          {
            id: 'alekhine-two-pawns-rival-bc4',
            kind: 'rival_alt',
            title: 'Desvío de club: 5.Ac4 atacando d5 con alfil',
            deviator: 'w',
            triggerSan: 'Bc4',
            replacesMainPly: true,
            verdict: 'imprecisa',
            whyTempting:
              'Desarrollar atacando el caballo de d5 parece ganar un tiempo, pero te permite blindar d5 con ...e6 y golpear luego con ...d6 igualando sin esfuerzo.',
            steps: [
              {
                san: 'e6',
                explanation:
                  'Refuerzas d5 con serenidad y abres el paso a tu alfil de f8.',
                arrows: [{ from: 'e6', to: 'd5', brush: 'green' }],
                highlightSquares: [{ square: 'e6', brush: 'green' }],
              },
              {
                san: 'Bxd5',
                explanation:
                  'Si el blanco cambia su buen alfil de casillas claras por tu caballo, te regala la pareja de alfiles.',
                arrows: [{ from: 'e6', to: 'd5', brush: 'green' }],
                highlightSquares: [{ square: 'd5', brush: 'yellow' }],
              },
              {
                san: 'exd5',
                explanation:
                  'Recapturas abriendo la diagonal c8-h3 y preparas 7...d6 o 7...Axc5 con posición excelente.',
                arrows: [
                  { from: 'f8', to: 'c5', brush: 'blue' },
                  { from: 'd7', to: 'd6', brush: 'blue' },
                ],
                highlightSquares: [{ square: 'd5', brush: 'green' }],
              },
            ],
            memoryRule:
              'Contra 5.Ac4 no huyas ni captures: juega 5...e6 firme y deja que el peón de c5 caiga tras ...d6.',
          },
        ],
      },
      9: {
        narracion:
          '5...e6 es profilaxis y desarrollo en uno: sostiene d5 para que si el blanco cambia tengas una recaptura sólida de peón, y amenaza ya comerse el peón de c5 con ...Axc5 si se descuidan.',
        visualArrows: [
          { from: 'e6', to: 'd5', brush: 'green' },
          { from: 'f8', to: 'c5', brush: 'blue' },
        ],
        visualSquares: [{ square: 'e6', brush: 'green' }],
        sidelines: [
          {
            id: 'alekhine-two-pawns-avoid-nxc3',
            kind: 'trap_avoid',
            title: 'Evita 5...Cxc3?: ayudas gratis al desarrollo blanco',
            deviator: 'b',
            triggerSan: 'Nxc3',
            replacesMainPly: true,
            verdict: 'imprecisa',
            whyTempting:
              'Cambiar el caballo centralizado parece simplificar, pero en realidad abre las diagonales del blanco y fija su ventaja de espacio en c5.',
            steps: [
              {
                san: 'dxc3',
                explanation:
                  'El blanco recaptura abriendo de golpe la columna d y la diagonal del alfil de c1.',
                arrows: [
                  { from: 'c1', to: 'f4', brush: 'red' },
                  { from: 'd1', to: 'd8', brush: 'yellow' },
                ],
                highlightSquares: [{ square: 'c3', brush: 'yellow' }],
              },
              {
                san: 'e6',
                explanation:
                  'Ahora tu alfil de f8 no captura en c5 por Ae3 o Dd4, y el blanco te quita aire en el flanco de dama.',
                arrows: [{ from: 'c1', to: 'e3', brush: 'red' }],
                highlightSquares: [{ square: 'e6', brush: 'yellow' }],
              },
              {
                san: 'Be3',
                explanation:
                  'El blanco defiende c5 desarrollando y toma ventaja de espacio duradera sin ningún esfuerzo.',
                arrows: [{ from: 'e3', to: 'c5', brush: 'red' }],
                highlightSquares: [{ square: 'c5', brush: 'red' }],
              },
            ],
            memoryRule:
              'Con el caballo en d5, sostén con 5...e6 y haz que sea el blanco quien gaste el tiempo en cambiar.',
          },
        ],
      },
      11: {
        narracion:
          '6...exd5 despeja la columna e y la diagonal del alfil de c8. Aunque el peón de d5 parece adelantado, en la siguiente jugada lo apuntalarás demoliendo c5 con ...d6.',
        visualArrows: [
          { from: 'd7', to: 'd6', brush: 'blue' },
          { from: 'f8', to: 'c5', brush: 'blue' },
        ],
        visualSquares: [{ square: 'd5', brush: 'green' }],
      },
      13: {
        narracion:
          '7...d6! ataca simultáneamente la cuña de e5 y el peón sobreextendido de c5. El intento blanco de encerrarte se desarma en una sola jugada.',
        realThreat: 'Ataca los peones blancos de c5 y e5.',
        visualArrows: [
          { from: 'd6', to: 'c5', brush: 'red' },
          { from: 'd6', to: 'e5', brush: 'red' },
        ],
        visualSquares: [
          { square: 'd6', brush: 'green' },
          { square: 'c5', brush: 'red' },
          { square: 'e5', brush: 'red' },
        ],
      },
      15: {
        narracion:
          '¡8...cxd6! Jugada exacta que completa la liquidación del ataque blanco e iguala por completo. Protege el peón de d5, abre la columna c y evita el gravísimo descuido 8...Axd6??.',
        visualArrows: [
          { from: 'd6', to: 'e5', brush: 'green' },
          { from: 'b8', to: 'c6', brush: 'blue' },
          { from: 'f8', to: 'e7', brush: 'blue' },
        ],
        visualSquares: [{ square: 'd6', brush: 'green' }],
        zoneSquares: [
          { square: 'd5', tone: 'green' },
          { square: 'd6', tone: 'green' },
        ],
        sidelines: [
          {
            id: 'alekhine-two-pawns-trap-bxd6',
            kind: 'trap_avoid',
            title: 'Blunder fatal de club: 8...Axd6?? regala el alfil entero',
            deviator: 'b',
            triggerSan: 'Bxd6',
            replacesMainPly: true,
            verdict: 'mala',
            whyTempting:
              'Ver la captura en d6 y querer recapturar con el alfil para evitar peones doblados es un reflejo automático... que ignora al peón blanco de e5.',
            steps: [
              {
                san: 'exd6',
                explanation:
                  '¡9.exd6! El peón blanco de e5 se come tu alfil gratis de una sola jugada.',
                arrows: [{ from: 'd6', to: 'e7', brush: 'red' }],
                highlightSquares: [{ square: 'd6', brush: 'red' }],
              },
              {
                san: 'O-O',
                explanation:
                  'Aunque intentes recuperar algo de desarrollo enrocando, tienes una pieza menor limpia de menos.',
                arrows: [{ from: 'd8', to: 'd6', brush: 'yellow' }],
                highlightSquares: [{ square: 'g8', brush: 'yellow' }],
              },
              {
                san: 'Nf3',
                explanation:
                  'El blanco desarrolla tranquilo con pieza de ventaja y partida ganada.',
                arrows: [{ from: 'f1', to: 'e2', brush: 'yellow' }],
                highlightSquares: [{ square: 'f3', brush: 'red' }],
              },
            ],
            memoryRule:
              'Tras 7...d6 8.cxd6, revisa siempre el peón blanco de e5: recaptura 8...cxd6, ¡JAMÁS 8...Axd6??!',
          },
        ],
      },
    },
    planVisuals: {
      structureZones: [
        { square: 'd4', tone: 'yellow' },
        { square: 'e5', tone: 'yellow' },
        { square: 'd5', tone: 'green' },
        { square: 'd6', tone: 'green' },
      ],
      structureHighlights: [
        { square: 'd6', brush: 'green' },
        { square: 'e5', brush: 'yellow' },
      ],
      structureArrows: [
        { from: 'd6', to: 'e5', brush: 'green' },
        { from: 'e5', to: 'd6', brush: 'yellow' },
      ],
      whiteArrows: [
        { from: 'g1', to: 'f3', brush: 'yellow' },
        { from: 'f1', to: 'd3', brush: 'yellow' },
        { from: 'e5', to: 'd6', brush: 'blue' },
      ],
      whiteHighlights: [
        { square: 'd6', brush: 'red' },
        { square: 'd5', brush: 'yellow' },
      ],
      whiteZones: [
        { square: 'd4', tone: 'yellow' },
        { square: 'e5', tone: 'yellow' },
      ],
      blackArrows: [
        { from: 'b8', to: 'c6', brush: 'green' },
        { from: 'f8', to: 'e7', brush: 'green' },
        { from: 'c8', to: 'f5', brush: 'blue' },
      ],
      blackHighlights: [
        { square: 'd6', brush: 'green' },
        { square: 'e5', brush: 'red' },
      ],
      blackZones: [
        { square: 'd5', tone: 'green' },
        { square: 'd6', tone: 'green' },
      ],
      linkedPawnStructureLabel: 'Centro simplificado tras liquidar c5 (d4-e5 vs d5-d6)',
      rememberSummary:
        'Ante la persecución c4-c5 vuelve sereno a d5, blinda con 5...e6, golpea con 7...d6 y recaptura SIEMPRE 8...cxd6.',
    },
  },

  // --------------------------------------------------------------------------
  // 1.4 VARIANTE ESCANDINAVA
  // 1.e4 Nf6 2.Nc3 d5 3.exd5 Nxd5 4.Bc4 Nb6 5.Bb3 Nc6 6.Nf3 Bf5 7.O-O e6
  // --------------------------------------------------------------------------
  'alekhine-scandinavian': {
    plies: {
      2: {
        narracion:
          '2.Cc3 defiende e4 de forma conservadora evitando la lucha teórica de 2.e5. Al poner el caballo en c3, las Blancas ya no podrán jugar c4 para expulsar tu caballo del centro.',
        visualArrows: [{ from: 'c3', to: 'e4', brush: 'yellow' }],
        visualSquares: [{ square: 'c3', brush: 'yellow' }],
      },
      3: {
        narracion:
          '¡2...d5! Aprovechas al instante la pasividad blanca para reclamar el centro. Si juegas 2...e5 entrarías en una Vienesa que el blanco sí conoce; con 2...d5 impones tu propio terreno.',
        realThreat: 'Ataca e4 y amenaza ganar espacio central con ...d4.',
        visualArrows: [
          { from: 'd5', to: 'e4', brush: 'red' },
          { from: 'd5', to: 'd4', brush: 'blue' },
        ],
        visualSquares: [
          { square: 'd5', brush: 'green' },
          { square: 'e4', brush: 'red' },
        ],
        sidelines: [
          {
            id: 'alekhine-scand-rival-e5',
            kind: 'rival_alt',
            title: 'Si el blanco empuja tarde 3.e5: responde 3...d4!',
            deviator: 'w',
            triggerSan: 'e5',
            replacesMainPly: false,
            verdict: 'imprecisa',
            whyTempting:
              'Empujar e5 atacando f6 parece recuperar la iniciativa, pero tu peón ya está en d5 y te permite un contragolpe inmediato sobre c3.',
            steps: [
              {
                san: 'd4',
                explanation:
                  '¡3...d4! Contraatacas al caballo de c3 en vez de retirar pasivamente el caballo de f6.',
                arrows: [{ from: 'd4', to: 'c3', brush: 'red' }],
                highlightSquares: [
                  { square: 'd4', brush: 'green' },
                  { square: 'c3', brush: 'red' },
                ],
              },
              {
                san: 'exf6',
                explanation:
                  'Si el blanco acepta el intercambio de caballos, el peón negro de d4 arrasa el flanco de dama blanco.',
                arrows: [{ from: 'd4', to: 'c3', brush: 'green' }],
                highlightSquares: [{ square: 'f6', brush: 'yellow' }],
              },
              {
                san: 'dxc3',
                explanation:
                  'Abres la posición y, tras 5.fxg7 cxd2+ 6.Axd2 Axg7, tu alfil de g7 domina toda la gran diagonal.',
                arrows: [{ from: 'c3', to: 'd2', brush: 'red' }],
                highlightSquares: [{ square: 'c3', brush: 'green' }],
              },
            ],
            memoryRule:
              'Contra 2.Cc3 d5 3.e5, no retrocedas pasivo: contraataca con 3...d4!.',
          },
        ],
      },
      5: {
        narracion:
          '3...Cxd5 centraliza el caballo con total comodidad. Como el blanco no tiene el golpe c4 disponible, tendrá que usar piezas para desalojarte.',
        visualArrows: [
          { from: 'd5', to: 'c3', brush: 'green' },
          { from: 'd5', to: 'f4', brush: 'blue' },
        ],
        visualSquares: [{ square: 'd5', brush: 'green' }],
      },
      6: {
        narracion:
          '4.Ac4 desarrolla con ganancia de tiempo atacando el caballo de d5 y mirando de reojo al punto f7. Requiere una retirada limpia sin caer en la trampa de 4...Cxc3?.',
        realThreat: 'Ataca al caballo centralizado de d5.',
        visualArrows: [
          { from: 'c4', to: 'd5', brush: 'red' },
          { from: 'c4', to: 'f7', brush: 'yellow' },
        ],
        visualSquares: [{ square: 'c4', brush: 'yellow' }],
      },
      7: {
        narracion:
          '4...Cb6 es la jugada exacta: esquiva el cambio que activaría a la dama blanca, ataca de inmediato el alfil de c4 y evita que el blanco lance amenazas rápidas sobre f7.',
        realThreat: 'Ataca al alfil blanco en c4 obligándolo a retroceder.',
        visualArrows: [{ from: 'b6', to: 'c4', brush: 'red' }],
        visualSquares: [
          { square: 'b6', brush: 'green' },
          { square: 'c4', brush: 'red' },
        ],
        sidelines: [
          {
            id: 'alekhine-scand-trap-nxc3',
            kind: 'trap_avoid',
            title: 'Trampa mortal de f7: nunca cambies 4...Cxc3?',
            deviator: 'b',
            triggerSan: 'Nxc3',
            replacesMainPly: true,
            verdict: 'mala',
            whyTempting:
              'Cambiar caballos parece doblar los peones blancos en la columna c, pero la dama blanca entra en f3 con doble amenaza de mate en f7 y captura en c3.',
            steps: [
              {
                san: 'Qf3',
                explanation:
                  '¡5.Df3! Jugada intermedia fulminante: amenaza mate en f7 (Dxf7#) y a la vez ataca tu caballo de c3.',
                arrows: [
                  { from: 'f3', to: 'f7', brush: 'red' },
                  { from: 'f3', to: 'c3', brush: 'red' },
                ],
                highlightSquares: [
                  { square: 'f3', brush: 'red' },
                  { square: 'f7', brush: 'red' },
                ],
              },
              {
                san: 'e6',
                explanation:
                  'Te ves forzado a bloquear la diagonal con ...e6, encerrando a tu propio alfil de c8.',
                arrows: [{ from: 'c4', to: 'f7', brush: 'red' }],
                highlightSquares: [{ square: 'e6', brush: 'yellow' }],
              },
              {
                san: 'dxc3',
                explanation:
                  'Las Blancas recapturan abriendo todas sus líneas con enorme ventaja de desarrollo y ataque sobre tu rey sin enrocar.',
                arrows: [{ from: 'c1', to: 'f4', brush: 'red' }],
                highlightSquares: [{ square: 'c3', brush: 'red' }],
              },
            ],
            memoryRule:
              'Ante 4.Ac4 retira siempre 4...Cb6; jamás cambies 4...Cxc3? porque 5.Df3! te ata a defender f7.',
          },
        ],
      },
      9: {
        narracion:
          '5...Cc6 desarrolla con naturalidad dominando e5 y d4, dejando libre la diagonal para sacar el alfil de c8 a f5 antes de cerrar con ...e6.',
        visualArrows: [
          { from: 'c6', to: 'd4', brush: 'green' },
          { from: 'c6', to: 'e5', brush: 'green' },
          { from: 'c8', to: 'f5', brush: 'blue' },
        ],
        visualSquares: [{ square: 'c6', brush: 'green' }],
      },
      10: {
        narracion:
          '6.Cf3 desarrolla y prepara el enroque corto, aunque sin peón en d4 el centro sigue abierto y tus piezas menores ocuparán casillas activas sin resistencia.',
        visualArrows: [
          { from: 'f3', to: 'd4', brush: 'yellow' },
          { from: 'e1', to: 'g1', brush: 'yellow' },
        ],
        visualSquares: [{ square: 'f3', brush: 'yellow' }],
        sidelines: [
          {
            id: 'alekhine-scand-trap-qf3',
            kind: 'trap_punish',
            title: 'Desvío de club: 6.Df3? buscando ataque barato a f7',
            deviator: 'w',
            triggerSan: 'Qf3',
            replacesMainPly: true,
            verdict: 'imprecisa',
            whyTempting:
              'Muchos jugadores de club intentan repetir el patrón de mate pastor con Ab3 + Df3 apuntando a f7.',
            steps: [
              {
                san: 'e6',
                explanation:
                  '6...e6 corta en seco la diagonal del alfil de b3 y amenaza ganar un tiempo sobre la dama con ...Cd4.',
                arrows: [{ from: 'c6', to: 'd4', brush: 'blue' }],
                highlightSquares: [{ square: 'e6', brush: 'green' }],
              },
              {
                san: 'Nge2',
                explanation:
                  'La dama en f3 estorba al caballo de g1, obligando al blanco a un desarrollo menos activo.',
                arrows: [{ from: 'e2', to: 'g3', brush: 'yellow' }],
                highlightSquares: [{ square: 'f3', brush: 'yellow' }],
              },
              {
                san: 'Be7',
                explanation:
                  'Enrocas tranquilo y preparas ...O-O y ...Cd4 o ...Ca5 cazando el alfil blanco de b3.',
                arrows: [
                  { from: 'e8', to: 'g8', brush: 'green' },
                  { from: 'c6', to: 'd4', brush: 'blue' },
                ],
                highlightSquares: [{ square: 'e7', brush: 'green' }],
              },
            ],
            memoryRule:
              'Si el blanco intenta Df3 contra f7, cierra con ...e6 y usa ...Cd4 o ...Ca5 para castigar la dama expuesta.',
          },
        ],
      },
      11: {
        narracion:
          '6...Af5 saca tu alfil de casillas claras a una diagonal óptima antes de jugar ...e6: controla e4 y c2, evitando quedar con un alfil malo encerrado.',
        visualArrows: [
          { from: 'f5', to: 'c2', brush: 'green' },
          { from: 'f5', to: 'e4', brush: 'green' },
        ],
        visualSquares: [{ square: 'f5', brush: 'green' }],
      },
      13: {
        narracion:
          '7...e6 sella la diagonal del alfil blanco de b3 sobre f7, refuerza el centro y te deja a un solo paso de ...Ae7 y ...O-O con igualdad total y rey blindado.',
        visualArrows: [
          { from: 'f8', to: 'e7', brush: 'blue' },
          { from: 'e6', to: 'f5', brush: 'green' },
        ],
        visualSquares: [{ square: 'e6', brush: 'green' }],
        zoneSquares: [
          { square: 'f7', tone: 'green' },
          { square: 'e6', tone: 'green' },
        ],
      },
    },
    planVisuals: {
      structureZones: [
        { square: 'd4', tone: 'green' },
        { square: 'e5', tone: 'green' },
        { square: 'e6', tone: 'green' },
      ],
      structureHighlights: [
        { square: 'f5', brush: 'green' },
        { square: 'b3', brush: 'yellow' },
      ],
      structureArrows: [
        { from: 'f5', to: 'c2', brush: 'green' },
        { from: 'd2', to: 'd4', brush: 'yellow' },
      ],
      whiteArrows: [
        { from: 'd2', to: 'd4', brush: 'yellow' },
        { from: 'f1', to: 'e1', brush: 'blue' },
        { from: 'c1', to: 'f4', brush: 'yellow' },
      ],
      whiteHighlights: [
        { square: 'd4', brush: 'yellow' },
        { square: 'e5', brush: 'yellow' },
      ],
      whiteZones: [
        { square: 'd4', tone: 'yellow' },
        { square: 'e5', tone: 'yellow' },
      ],
      blackArrows: [
        { from: 'f8', to: 'e7', brush: 'green' },
        { from: 'c6', to: 'a5', brush: 'blue' },
        { from: 'd8', to: 'd7', brush: 'blue' },
      ],
      blackHighlights: [
        { square: 'f5', brush: 'green' },
        { square: 'b3', brush: 'red' },
      ],
      blackZones: [
        { square: 'e6', tone: 'green' },
        { square: 'f7', tone: 'green' },
      ],
      linkedPawnStructureLabel: 'Centro abierto simétrico (sin peones en columnas d/e blancas)',
      rememberSummary:
        'Ante 2.Cc3 golpea al instante con 2...d5!; retira 4...Cb6 (nunca 4...Cxc3?), saca 6...Af5 antes de 7...e6 y enroca cómodo.',
    },
  },

  // --------------------------------------------------------------------------
  // 1.5 ATAQUE DE LOS CUATRO PEONES
  // 1.e4 Nf6 2.e5 Nd5 3.d4 d6 4.c4 Nb6 5.f4 dxe5 6.fxe5 Nc6 7.Be3 Bf5 8.Nc3 e6
  // --------------------------------------------------------------------------
  'alekhine-four-pawns': {
    plies: {
      8: {
        narracion:
          '5.f4 levanta el temible muro de cuatro peones (c4-d4-e5-f4). Su precio es altísimo: cero piezas blancas desarrolladas y un debilitamiento serio de la diagonal a7-g1 hacia el rey blanco en e1.',
        visualArrows: [
          { from: 'f4', to: 'e5', brush: 'yellow' },
          { from: 'd6', to: 'e5', brush: 'blue' },
        ],
        visualSquares: [{ square: 'f4', brush: 'yellow' }],
        zoneSquares: [
          { square: 'c4', tone: 'yellow' },
          { square: 'd4', tone: 'yellow' },
          { square: 'e5', tone: 'yellow' },
          { square: 'f4', tone: 'yellow' },
          { square: 'e1', tone: 'red' },
        ],
      },
      9: {
        narracion:
          '5...dxe5! quita inmediatamente un ladrillo a la muralla antes de que las Blancas puedan sostenerla con Cf3 y Ae3. Obligas al blanco a definir su estructura mientras sigue sin desarrollo.',
        realThreat: 'Obliga a recapturar en e5 dejando vulnerable la base d4.',
        visualArrows: [
          { from: 'f4', to: 'e5', brush: 'yellow' },
          { from: 'b8', to: 'c6', brush: 'blue' },
        ],
        visualSquares: [
          { square: 'e5', brush: 'green' },
          { square: 'd4', brush: 'red' },
        ],
      },
      10: {
        narracion:
          '6.fxe5 es la única recaptura coherente: conserva el peón en e5, abre la columna f para la torre de h1 y evita un cambio temprano de damas que dejaría al rey blanco sin enroque.',
        visualArrows: [{ from: 'f1', to: 'd3', brush: 'yellow' }],
        visualSquares: [{ square: 'e5', brush: 'yellow' }],
        sidelines: [
          {
            id: 'alekhine-four-pawns-trap-dxe5',
            kind: 'trap_punish',
            title: 'Error de club: 6.dxe5? cede el enroque y el control central',
            deviator: 'w',
            triggerSan: 'dxe5',
            replacesMainPly: true,
            verdict: 'mala',
            whyTempting:
              'Recapturar con el peón de d parece mantener intactos los peones del flanco de rey, pero abre la columna d directo contra la dama y el rey blanco.',
            steps: [
              {
                san: 'Qxd1+',
                explanation:
                  'Cambias damas de inmediato arrancándole el enroque al rey blanco.',
                arrows: [{ from: 'e1', to: 'd1', brush: 'yellow' }],
                highlightSquares: [{ square: 'd1', brush: 'green' }],
              },
              {
                san: 'Kxd1',
                explanation:
                  'El rey queda atrapado en el centro mientras todas tus piezas salen con ganancia de tiempo.',
                arrows: [{ from: 'b8', to: 'c6', brush: 'blue' }],
                highlightSquares: [{ square: 'd1', brush: 'red' }],
              },
              {
                san: 'Nc6',
                explanation:
                  'Atacas e5 y preparas ...Af5 o ...Ag4+ y ...O-O-O: la muralla de cuatro peones se ha convertido en ruinas.',
                arrows: [
                  { from: 'c6', to: 'e5', brush: 'red' },
                  { from: 'c8', to: 'g4', brush: 'blue' },
                ],
                highlightSquares: [{ square: 'e5', brush: 'red' }],
              },
            ],
            memoryRule:
              'Si el blanco recaptura 6.dxe5? en los Cuatro Peones, cambia damas 6...Dxd1+ y despliega ...Cc6 y ...Ag4+.',
          },
        ],
      },
      11: {
        narracion:
          '6...Cc6 inicia el asedio sobre la base d4 y mira también a e5. Cada pieza negra que desarrollas ataca un punto débil del centro sobreextendido blanco.',
        realThreat: 'Ataca directamente el peón central blanco de d4.',
        visualArrows: [
          { from: 'c6', to: 'd4', brush: 'red' },
          { from: 'c6', to: 'e5', brush: 'green' },
        ],
        visualSquares: [
          { square: 'c6', brush: 'green' },
          { square: 'd4', brush: 'red' },
        ],
      },
      12: {
        narracion:
          '7.Ae3 es prácticamente forzada para apuntalar la base d4 antes de desarrollar los caballos. Si el blanco intenta defender d4 solo con Cf3, la clavada ...Ag4 derrumba el centro.',
        visualArrows: [{ from: 'e3', to: 'd4', brush: 'yellow' }],
        visualSquares: [{ square: 'e3', brush: 'yellow' }],
        sidelines: [
          {
            id: 'alekhine-four-pawns-trap-nf3',
            kind: 'trap_punish',
            title: 'Castigo a 7.Cf3?: la clavada 7...Ag4! derrumba d4',
            deviator: 'w',
            triggerSan: 'Nf3',
            replacesMainPly: true,
            verdict: 'imprecisa',
            whyTempting:
              'Desarrollar el caballo para defender d4 parece más natural que 7.Ae3, pero deja al caballo vulnerable a una clavada demoledora.',
            steps: [
              {
                san: 'Bg4',
                explanation:
                  '¡7...Ag4! Clava al único defensor del peón de d4 y amenaza liquidarlo de inmediato.',
                arrows: [
                  { from: 'g4', to: 'f3', brush: 'red' },
                  { from: 'c6', to: 'd4', brush: 'red' },
                ],
                highlightSquares: [
                  { square: 'g4', brush: 'green' },
                  { square: 'd4', brush: 'red' },
                ],
              },
              {
                san: 'Be3',
                explanation:
                  'El blanco acude tarde a defender d4, permitiendo que destroces su flanco de rey.',
                arrows: [{ from: 'e3', to: 'd4', brush: 'yellow' }],
                highlightSquares: [{ square: 'e3', brush: 'yellow' }],
              },
              {
                san: 'Bxf3',
                explanation:
                  'Cambias en f3 para obligar a 9.gxf3 (destrozando el escudo del rey blanco) o a 9.Dxf3 Cxd4! ganando un peón central.',
                arrows: [{ from: 'c6', to: 'd4', brush: 'red' }],
                highlightSquares: [{ square: 'f3', brush: 'green' }],
              },
              {
                san: 'gxf3',
                explanation:
                  'El blanco tiene peones doblados en f y el rey sin refugio seguro: 9...e6 y ...Dh4+ o ...Ab4 te dan ventaja clara.',
                arrows: [{ from: 'd8', to: 'h4', brush: 'blue' }],
                highlightSquares: [{ square: 'f3', brush: 'red' }],
                zoneSquares: [
                  { square: 'f2', tone: 'red' },
                  { square: 'f3', tone: 'red' },
                ],
              },
            ],
            memoryRule:
              'En los Cuatro Peones, si el blanco defiende d4 con Cf3 antes de Ae3, clava de inmediato con ...Ag4!.',
          },
        ],
      },
      13: {
        narracion:
          '7...Af5 coloca tu alfil de casillas claras en una diagonal dominante antes de cerrar con ...e6. Controla c2 y prepara tanto ...Dd7 y ...O-O-O como la molesta clavada ...Ab4.',
        visualArrows: [
          { from: 'f5', to: 'c2', brush: 'green' },
          { from: 'd8', to: 'd7', brush: 'blue' },
        ],
        visualSquares: [{ square: 'f5', brush: 'green' }],
      },
      15: {
        narracion:
          '8...e6 abre el paso al alfil de f8 hacia b4 o e7 y asegura la diagonal a7-g1. Como 5.f4 dejó al rey blanco sin escudo en la columna f, pronto elegirás entre ...Ab4 y ...O-O-O para golpear d4.',
        visualArrows: [
          { from: 'f8', to: 'b4', brush: 'blue' },
          { from: 'd8', to: 'd7', brush: 'blue' },
          { from: 'c6', to: 'd4', brush: 'red' },
        ],
        visualSquares: [{ square: 'e6', brush: 'green' }],
        zoneSquares: [
          { square: 'd4', tone: 'red' },
          { square: 'e5', tone: 'yellow' },
        ],
        sidelines: [
          {
            id: 'alekhine-four-pawns-avoid-nb4',
            kind: 'trap_avoid',
            title: 'No te precipites con 8...Cb4?: el caballo queda sin retirada buena',
            deviator: 'b',
            triggerSan: 'Nb4',
            replacesMainPly: true,
            verdict: 'imprecisa',
            whyTempting:
              'Amenazar el tenedor ...Cc2+ sobre rey y torre parece un golpe ganador instantáneo, pero se detiene con una sola jugada útil.',
            steps: [
              {
                san: 'Rc1',
                explanation:
                  '9.Tc1 defiende c2 y coloca la torre en la columna c de manera activa.',
                arrows: [{ from: 'c1', to: 'c2', brush: 'yellow' }],
                highlightSquares: [{ square: 'c1', brush: 'yellow' }],
              },
              {
                san: 'e6',
                explanation:
                  'Ahora tienes que volver a jugar ...e6 igualmente, pero tu caballo de b4 está expuesto a a3.',
                arrows: [{ from: 'a2', to: 'a3', brush: 'red' }],
                highlightSquares: [{ square: 'b4', brush: 'red' }],
              },
              {
                san: 'a3',
                explanation:
                  'El blanco expulsa el caballo con ganancia de tiempo y toma el control del centro con Cf3 y Ae2.',
                arrows: [{ from: 'a3', to: 'b4', brush: 'red' }],
                highlightSquares: [{ square: 'a3', brush: 'red' }],
              },
            ],
            memoryRule:
              'Juega 8...e6 sólido antes de lanzarte sobre c2; no regales tiempos con un 8...Cb4? prematuro.',
          },
        ],
      },
    },
    planVisuals: {
      structureZones: [
        { square: 'c4', tone: 'yellow' },
        { square: 'd4', tone: 'red' },
        { square: 'e5', tone: 'red' },
        { square: 'e6', tone: 'green' },
      ],
      structureHighlights: [
        { square: 'd4', brush: 'red' },
        { square: 'f5', brush: 'green' },
      ],
      structureArrows: [
        { from: 'c6', to: 'd4', brush: 'red' },
        { from: 'f7', to: 'f6', brush: 'blue' },
      ],
      whiteArrows: [
        { from: 'g1', to: 'f3', brush: 'yellow' },
        { from: 'f1', to: 'e2', brush: 'yellow' },
        { from: 'd4', to: 'd5', brush: 'blue' },
      ],
      whiteHighlights: [
        { square: 'd4', brush: 'yellow' },
        { square: 'e5', brush: 'yellow' },
      ],
      whiteZones: [
        { square: 'c4', tone: 'yellow' },
        { square: 'd4', tone: 'yellow' },
        { square: 'e5', tone: 'yellow' },
      ],
      blackArrows: [
        { from: 'f8', to: 'b4', brush: 'green' },
        { from: 'd8', to: 'd7', brush: 'green' },
        { from: 'f7', to: 'f6', brush: 'blue' },
        { from: 'c6', to: 'd4', brush: 'red' },
      ],
      blackHighlights: [
        { square: 'd4', brush: 'red' },
        { square: 'c3', brush: 'red' },
      ],
      blackZones: [
        { square: 'd4', tone: 'red' },
        { square: 'e1', tone: 'red' },
      ],
      linkedPawnStructureLabel: 'Muralla de Cuatro Peones (c4-d4-e5 vs asedio de piezas)',
      rememberSummary:
        'Corta en 5...dxe5, presiona d4 con 6...Cc6 y 7...Af5, juega 8...e6 antes de saltar y prepara ...Ab4 / ...Dd7 / ...O-O-O.',
    },
  },

  // --------------------------------------------------------------------------
  // 1.6 VARIANTE ALBURT
  // 1.e4 Nf6 2.e5 Nd5 3.d4 d6 4.Nf3 g6 5.Bc4 Nb6 6.Bb3 Bg7 7.O-O O-O 8.Qe2 Nc6
  // --------------------------------------------------------------------------
  'alekhine-alburt': {
    plies: {
      7: {
        narracion:
          '4...g6 es la incisiva Variante Alburt: en lugar de clavar con 4...Ag4, fianchettas el alfil para bombardear e5 y d4 desde g7. A cambio de aceptar sensibilidad en f6/h6, ganas máxima dinámica.',
        visualArrows: [
          { from: 'f8', to: 'g7', brush: 'blue' },
          { from: 'g6', to: 'f5', brush: 'green' },
        ],
        visualSquares: [{ square: 'g6', brush: 'green' }],
        zoneSquares: [
          { square: 'f6', tone: 'purple' },
          { square: 'h6', tone: 'purple' },
        ],
      },
      8: {
        narracion:
          '5.Ac4 desarrolla atacando el caballo de d5 y apuntando a la casilla sensible f7 antes de que hayas cerrado la diagonal. Como tu rey aún está en e8, la retirada precisa es clave.',
        realThreat: 'Ataca al caballo de d5 y apunta a f7.',
        visualArrows: [
          { from: 'c4', to: 'd5', brush: 'red' },
          { from: 'c4', to: 'f7', brush: 'yellow' },
        ],
        visualSquares: [{ square: 'c4', brush: 'yellow' }],
      },
      9: {
        narracion:
          '5...Cb6 rechaza el alfil con ganancia de tiempo. Ahora el blanco debe elegir entre retirarlo a b3 (conservando la diagonal a2-g8) o cederlo más adelante ante un eventual ...Ca5.',
        realThreat: 'Ataca al alfil blanco en c4.',
        visualArrows: [{ from: 'b6', to: 'c4', brush: 'red' }],
        visualSquares: [{ square: 'b6', brush: 'green' }],
      },
      11: {
        narracion:
          '6...Ag7 completa el fianchetto: tu alfil defiende las casillas oscuras del futuro enroque (f6 y h6) y al mismo tiempo apunta con rayos X al peón de e5 y a la base d4.',
        realThreat: 'Aumenta la presión indirecta sobre e5 y prepara el enroque rápido.',
        visualArrows: [
          { from: 'g7', to: 'e5', brush: 'green' },
          { from: 'e8', to: 'g8', brush: 'blue' },
        ],
        visualSquares: [{ square: 'g7', brush: 'green' }],
      },
      12: {
        narracion:
          '7.O-O pone a salvo al rey blanco antes de abrir el centro. Aquí muchos jugadores de club se tientan con el asalto directo 7.Cg5 contra f7, que tiene una refutación de libro.',
        visualArrows: [{ from: 'f1', to: 'e1', brush: 'yellow' }],
        visualSquares: [{ square: 'g1', brush: 'yellow' }],
        sidelines: [
          {
            id: 'alekhine-alburt-trap-ng5',
            kind: 'trap_punish',
            title: 'Castigo a 7.Cg5?: 7...d5! cierra en seco la diagonal de f7',
            deviator: 'w',
            triggerSan: 'Ng5',
            replacesMainPly: true,
            verdict: 'imprecisa',
            whyTempting:
              'Combinar Ab3 + Cg5 apuntando a f7 recuerda al Ataque Fegatello y tienta a atacar antes de que enroques.',
            steps: [
              {
                san: 'd5',
                explanation:
                  '¡7...d5! Cierra de golpe la diagonal a2-g8 del alfil de b3, neutraliza f7 y deja al caballo blanco de g5 ridículamente fuera de juego.',
                arrows: [{ from: 'd5', to: 'c4', brush: 'green' }],
                highlightSquares: [
                  { square: 'd5', brush: 'green' },
                  { square: 'g5', brush: 'red' },
                ],
              },
              {
                san: 'O-O',
                explanation:
                  'El blanco enroca, pero su caballo de g5 ya no tiene amenazas y será expulsado con ...h6.',
                arrows: [{ from: 'h7', to: 'h6', brush: 'blue' }],
                highlightSquares: [{ square: 'g5', brush: 'red' }],
              },
              {
                san: 'O-O',
                explanation:
                  'Tu rey queda seguro, el alfil blanco de b3 choca contra el muro d5 y luego golpearás el centro con ...c5 o ...f6.',
                arrows: [
                  { from: 'c7', to: 'c5', brush: 'blue' },
                  { from: 'f7', to: 'f6', brush: 'blue' },
                ],
                highlightSquares: [{ square: 'g8', brush: 'green' }],
              },
            ],
            memoryRule:
              'Si el blanco ataca f7 con Ab3 + Cg5 en la Alburt, cierra el portón con 7...d5! y su caballo queda en fuera de juego.',
          },
        ],
      },
      13: {
        narracion:
          '7...O-O resguarda tu rey bajo la fortaleza del fianchetto (f7-g6-h7 + Ag7). Recuerda no permitir un cambio gratuito de tu alfil de g7 sin obtener fuerte contrajuego central.',
        visualArrows: [{ from: 'g7', to: 'e5', brush: 'green' }],
        visualSquares: [{ square: 'g8', brush: 'green' }],
        zoneSquares: [
          { square: 'f7', tone: 'green' },
          { square: 'g6', tone: 'green' },
          { square: 'h7', tone: 'green' },
        ],
      },
      14: {
        narracion:
          '8.De2 es la jugada más incisiva: sobreprotege el peón de e5, despeja d1 para una torre y mantiene la tensión central para no liberar fácilmente a tu alfil de g7.',
        visualArrows: [
          { from: 'e2', to: 'e5', brush: 'yellow' },
          { from: 'f1', to: 'd1', brush: 'yellow' },
        ],
        visualSquares: [{ square: 'e2', brush: 'yellow' }],
        sidelines: [
          {
            id: 'alekhine-alburt-rival-exd6',
            kind: 'rival_alt',
            title: 'Desvío tranquilo rival: 8.exd6 cede la tensión del centro',
            deviator: 'w',
            triggerSan: 'exd6',
            replacesMainPly: true,
            verdict: 'buena',
            whyTempting:
              'Simplificar el peón de e5 parece quitar problemas tácticos, pero libera de golpe tu estructura y la diagonal de g7.',
            steps: [
              {
                san: 'cxd6',
                explanation:
                  'Recapturas hacia el centro abriendo la columna c y reforzando el control de d5.',
                arrows: [{ from: 'b8', to: 'c6', brush: 'blue' }],
                highlightSquares: [{ square: 'd6', brush: 'green' }],
              },
              {
                san: 'Re1',
                explanation:
                  'El blanco ocupa la columna e, pero ya no ejerce restricción espacial sobre tu posición.',
                arrows: [{ from: 'e1', to: 'e7', brush: 'yellow' }],
                highlightSquares: [{ square: 'e1', brush: 'yellow' }],
              },
              {
                san: 'Nc6',
                explanation:
                  'Desarrollas atacando d4 y preparando ...Ag4 con igualdad sumamente cómoda.',
                arrows: [
                  { from: 'c6', to: 'd4', brush: 'red' },
                  { from: 'c8', to: 'g4', brush: 'blue' },
                ],
                highlightSquares: [{ square: 'c6', brush: 'green' }],
              },
            ],
            memoryRule:
              'Si el blanco libera la tensión con exd6 en la Alburt, retoma ...cxd6 y activa ...Cc6 + ...Ag4 contra d4.',
          },
        ],
      },
      15: {
        narracion:
          '8...Cc6 multiplica la presión sobre el centro blanco (d4 y e5) y prepara tanto ...Ag4 como la caza del alfil de b3 mediante ...Ca5. Tu contrajuego hipermoderno ya está a pleno rendimiento.',
        realThreat: 'Presiona d4 y e5, y prepara ...Ag4 o ...Ca5.',
        visualArrows: [
          { from: 'c6', to: 'd4', brush: 'red' },
          { from: 'c6', to: 'e5', brush: 'red' },
          { from: 'c6', to: 'a5', brush: 'blue' },
        ],
        visualSquares: [
          { square: 'c6', brush: 'green' },
          { square: 'e5', brush: 'red' },
          { square: 'd4', brush: 'red' },
        ],
        sidelines: [
          {
            id: 'alekhine-alburt-avoid-a5',
            kind: 'trap_avoid',
            title: 'No persigas al alfil con 8...a5? antes de desarrollar',
            deviator: 'b',
            triggerSan: 'a5',
            replacesMainPly: true,
            verdict: 'imprecisa',
            whyTempting:
              'Amenazar ...a4 para encerrar el alfil de b3 suena ingenioso, pero el blanco frena ...a4 con una jugada útil y te deja el flanco de dama agujereado.',
            steps: [
              {
                san: 'a4',
                explanation:
                  '9.a4 frena ...a4 para siempre y deja la casilla b5 debilitada en tu campo.',
                arrows: [{ from: 'a4', to: 'b5', brush: 'yellow' }],
                highlightSquares: [
                  { square: 'a4', brush: 'yellow' },
                  { square: 'b5', brush: 'red' },
                ],
              },
              {
                san: 'dxe5',
                explanation:
                  'Si intentas abrir ahora el centro sin haber desarrollado Cc6, las torres blancas llegan primero a la columna d.',
                arrows: [{ from: 'd4', to: 'e5', brush: 'yellow' }],
                highlightSquares: [{ square: 'e5', brush: 'yellow' }],
              },
              {
                san: 'dxe5',
                explanation:
                  'El blanco prepara Td1 con iniciativa fuerte sobre la columna d mientras tu caballo de b8 sigue sin salir.',
                arrows: [{ from: 'f1', to: 'd1', brush: 'red' }],
                highlightSquares: [{ square: 'd1', brush: 'red' }],
              },
            ],
            memoryRule:
              'En la Alburt presiona el centro primero con 8...Cc6; reserva ...Ca5 para cazar al alfil sin debilitar el flanco con ...a5.',
          },
        ],
      },
    },
    planVisuals: {
      structureZones: [
        { square: 'd4', tone: 'yellow' },
        { square: 'e5', tone: 'red' },
        { square: 'd6', tone: 'green' },
        { square: 'g6', tone: 'green' },
      ],
      structureHighlights: [
        { square: 'g7', brush: 'green' },
        { square: 'e5', brush: 'red' },
      ],
      structureArrows: [
        { from: 'g7', to: 'e5', brush: 'green' },
        { from: 'c6', to: 'd4', brush: 'red' },
      ],
      whiteArrows: [
        { from: 'f1', to: 'd1', brush: 'yellow' },
        { from: 'h2', to: 'h3', brush: 'blue' },
        { from: 'c1', to: 'f4', brush: 'yellow' },
      ],
      whiteHighlights: [
        { square: 'e5', brush: 'yellow' },
        { square: 'b3', brush: 'yellow' },
      ],
      whiteZones: [
        { square: 'd4', tone: 'yellow' },
        { square: 'e5', tone: 'yellow' },
      ],
      blackArrows: [
        { from: 'c8', to: 'g4', brush: 'green' },
        { from: 'c6', to: 'a5', brush: 'blue' },
        { from: 'd6', to: 'e5', brush: 'blue' },
      ],
      blackHighlights: [
        { square: 'e5', brush: 'red' },
        { square: 'd4', brush: 'red' },
      ],
      blackZones: [
        { square: 'g6', tone: 'green' },
        { square: 'd4', tone: 'red' },
      ],
      linkedPawnStructureLabel: 'Fianchetto Alburt contra centro e5-d4',
      rememberSummary:
        'Mantén vivo tu alfil de g7, castiga 7.Cg5 con 7...d5! y acumula presión sobre e5/d4 con 8...Cc6, ...Ag4 y ...Ca5.',
    },
  },
};

// ============================================================================
// 2. DEFENSA PIRC (B07–B09)
// ============================================================================

export const PIRC_ENRICHMENT: RepertoireEnrichmentMap = {
  // --------------------------------------------------------------------------
  // 2.1 SISTEMA CLÁSICO
  // 1.e4 d6 2.d4 Nf6 3.Nc3 g6 4.Nf3 Bg7 5.Be2 O-O 6.O-O c6 7.a4 a5 8.h3 Na6
  // --------------------------------------------------------------------------
  'pirc-classical': {
    plies: {
      1: {
        narracion:
          '1...d6 anuncia la Defensa Pirc: cedes temporalmente el centro clásico para evitar el avance molesto e5 y preparar un contraataque elástico sobre la estructura blanca con ...Ag7, ...c6 o ...e5.',
        visualArrows: [
          { from: 'd6', to: 'e5', brush: 'green' },
          { from: 'g8', to: 'f6', brush: 'blue' },
        ],
        visualSquares: [{ square: 'd6', brush: 'green' }],
      },
      5: {
        narracion:
          '3...g6 prepara el fianchetto del alfil en g7, alma de la Pirc. Este movimiento crea sensibilidad en f6 y h6, pero mientras el alfil viva en g7 protegerá tu enroque y bombardeará d4 a distancia.',
        visualArrows: [{ from: 'f8', to: 'g7', brush: 'blue' }],
        visualSquares: [{ square: 'g6', brush: 'green' }],
        zoneSquares: [
          { square: 'f6', tone: 'purple' },
          { square: 'h6', tone: 'purple' },
        ],
      },
      7: {
        narracion:
          '4...Ag7 corona el fianchetto: refuerza las casillas oscuras del futuro enroque, mira con rayos X al centro blanco en d4 y te deja listo para enrocar sin conceder objetivos.',
        visualArrows: [
          { from: 'g7', to: 'd4', brush: 'green' },
          { from: 'e8', to: 'g8', brush: 'blue' },
        ],
        visualSquares: [{ square: 'g7', brush: 'green' }],
      },
      8: {
        narracion:
          '5.Ae2 es el enfoque posicional del Sistema Clásico: prioriza el enroque rápido y un centro sin debilidades en lugar de ataques directos. Aquí es fundamental conocer el truco táctico si el blanco prefiere 5.Ac4.',
        visualArrows: [
          { from: 'e1', to: 'g1', brush: 'yellow' },
          { from: 'e2', to: 'g4', brush: 'yellow' },
        ],
        visualSquares: [{ square: 'e2', brush: 'yellow' }],
        sidelines: [
          {
            id: 'pirc-classical-trap-bc4',
            kind: 'trap_punish',
            title: 'Truco táctico contra 5.Ac4: el tenedor central ...Cxe4 y ...d5!',
            deviator: 'w',
            triggerSan: 'Bc4',
            replacesMainPly: true,
            verdict: 'buena',
            whyTempting:
              '5.Ac4 apunta a f7 y seduce a muchos jugadores de club, pero deja al alfil expuesto en la cuarta fila al clásico golpe táctico del centro.',
            steps: [
              {
                san: 'O-O',
                explanation:
                  'Enrocas tranquilo: si el blanco enroca mecánicamente en la siguiente jugada, cae en el golpe táctico central.',
                arrows: [{ from: 'f6', to: 'e4', brush: 'blue' }],
                highlightSquares: [{ square: 'g8', brush: 'green' }],
              },
              {
                san: 'O-O',
                explanation:
                  'La jugada rutinaria que permite la táctica; las Blancas debían jugar 6.De2 para proteger e4.',
                arrows: [{ from: 'f6', to: 'e4', brush: 'red' }],
                highlightSquares: [{ square: 'e4', brush: 'red' }],
              },
              {
                san: 'Nxe4',
                explanation:
                  '¡6...Cxe4! Sacrificio temporal de caballo para atraer el caballo blanco a e4 y lanzar el tenedor de peón.',
                arrows: [{ from: 'd6', to: 'd5', brush: 'blue' }],
                highlightSquares: [{ square: 'e4', brush: 'green' }],
              },
              {
                san: 'Nxe4',
                explanation:
                  'Ahora 7...d5! hace un doble letal al alfil de c4 y al caballo de e4: recuperas la pieza con mejor centro y pareja de alfiles.',
                arrows: [
                  { from: 'd6', to: 'd5', brush: 'green' },
                  { from: 'd5', to: 'c4', brush: 'red' },
                ],
                highlightSquares: [
                  { square: 'c4', brush: 'red' },
                  { square: 'e4', brush: 'red' },
                ],
              },
            ],
            memoryRule:
              'Contra 5.Ac4 O-O 6.O-O?, golpea SIEMPRE con 6...Cxe4! 7.Cxe4 d5! desarmando el centro blanco.',
          },
        ],
      },
      9: {
        narracion:
          '5...O-O asegura a tu rey detrás del fianchetto intacto (f7-g6-h7 + Ag7). Como el blanco jugó 5.Ae2 y no montó la batería Ae3-Dd2, aquí enrocar pronto es completamente seguro.',
        visualArrows: [{ from: 'c7', to: 'c6', brush: 'blue' }],
        visualSquares: [{ square: 'g8', brush: 'green' }],
        zoneSquares: [
          { square: 'f7', tone: 'green' },
          { square: 'g6', tone: 'green' },
          { square: 'h7', tone: 'green' },
        ],
      },
      11: {
        narracion:
          '6...c6 es la jugada elástica por excelencia en la Pirc Clásica: quita d5 a las piezas blancas, habilita la salida ...Dc7 o ...Db6 y amenaza expandirse con ...b5 en el flanco de dama.',
        visualArrows: [
          { from: 'c6', to: 'd5', brush: 'green' },
          { from: 'b7', to: 'b5', brush: 'blue' },
        ],
        visualSquares: [{ square: 'c6', brush: 'green' }],
        sidelines: [
          {
            id: 'pirc-classical-avoid-nc6',
            kind: 'trap_avoid',
            title: 'Evita 6...Cc6? bloqueando tu peón c: 7.d5! te encoge',
            deviator: 'b',
            triggerSan: 'Nc6',
            replacesMainPly: true,
            verdict: 'imprecisa',
            whyTempting:
              'Sacar el caballo a su casilla natural c6 parece rápido, pero obstruye ...c6/...c5 y entrega un tiempo gratis al avance central d5.',
            steps: [
              {
                san: 'd5',
                explanation:
                  '7.d5! gana espacio central de golpe y expulsa al caballo negro a una casilla pasiva.',
                arrows: [{ from: 'd5', to: 'c6', brush: 'red' }],
                highlightSquares: [
                  { square: 'd5', brush: 'red' },
                  { square: 'c6', brush: 'red' },
                ],
              },
              {
                san: 'Nb8',
                explanation:
                  'El caballo debe regresar a b8 (o ir al borde en a5), perdiendo dos tiempos valiosos.',
                arrows: [{ from: 'b8', to: 'd7', brush: 'yellow' }],
                highlightSquares: [{ square: 'b8', brush: 'red' }],
              },
              {
                san: 'Re1',
                explanation:
                  'Las Blancas disfrutan de ventaja espacial gratis y un centro inexpugnable.',
                arrows: [{ from: 'e1', to: 'e4', brush: 'yellow' }],
                highlightSquares: [{ square: 'e1', brush: 'yellow' }],
              },
            ],
            memoryRule:
              'En la Pirc Clásica juega 6...c6 (o ...Ag4) antes de mover el caballo de b8 para no regalar 7.d5! con tiempo.',
          },
        ],
      },
      12: {
        narracion:
          '7.a4 es profilaxis clásica contra ...b5, pero a cambio deja permanentemente debilitada la casilla b4, que tu caballo de b8 aprovechará enseguida mediante ...Ca6.',
        visualArrows: [{ from: 'a4', to: 'b5', brush: 'yellow' }],
        visualSquares: [
          { square: 'a4', brush: 'yellow' },
          { square: 'b4', brush: 'green' },
        ],
      },
      13: {
        narracion:
          '7...a5 detiene el avance blanco a5 (que fijaría b7) y despeja la casilla b4 para tu caballo vía ...Ca6-b4. Es un equilibrio preciso de casillas en el flanco de dama.',
        visualArrows: [
          { from: 'b8', to: 'a6', brush: 'blue' },
          { from: 'a5', to: 'b4', brush: 'green' },
        ],
        visualSquares: [
          { square: 'a5', brush: 'green' },
          { square: 'b4', brush: 'green' },
        ],
        sidelines: [
          {
            id: 'pirc-classical-alt-nbd7',
            kind: 'own_alt',
            title: 'Alternativa central: 7...Cbd7 apunta rápido a ...e5',
            deviator: 'b',
            triggerSan: 'Nbd7',
            replacesMainPly: true,
            verdict: 'buena',
            whyTempting:
              'Si prefieres luchar enseguida por el centro con ...e5 en lugar de maniobrar por b4, 7...Cbd7 es muy sólida.',
            steps: [
              {
                san: 'a5',
                explanation:
                  'Las Blancas ganan espacio en el ala de dama fijando el peón de b7.',
                arrows: [{ from: 'a5', to: 'b6', brush: 'yellow' }],
                highlightSquares: [{ square: 'a5', brush: 'yellow' }],
              },
              {
                san: 'e5',
                explanation:
                  'Compensas de inmediato reclamando tu parte del centro y abriendo la diagonal del alfil de c8.',
                arrows: [{ from: 'e5', to: 'd4', brush: 'green' }],
                highlightSquares: [{ square: 'e5', brush: 'green' }],
              },
              {
                san: 'Be3',
                explanation:
                  'La partida entra en una rica batalla posicional tipo India de Rey con planes claros para ambos bandos.',
                arrows: [{ from: 'd8', to: 'e7', brush: 'blue' }],
                highlightSquares: [{ square: 'e3', brush: 'yellow' }],
              },
            ],
            memoryRule:
              'Elige 7...a5 + 8...Ca6 para explotar b4, o 7...Cbd7 + ...e5 si prefieres un duelo central clásico.',
          },
        ],
      },
      15: {
        narracion:
          '8...Ca6 es la maniobra moderna de la Pirc: esquiva estorbar al alfil de c8 y te da dos rutas valiosas, saltar a b4 (aprovechando 7.a4) o reciclar a c7 para apoyar las rupturas centrales ...e5 o ...d5.',
        visualArrows: [
          { from: 'a6', to: 'b4', brush: 'green' },
          { from: 'a6', to: 'c7', brush: 'blue' },
          { from: 'e7', to: 'e5', brush: 'blue' },
        ],
        visualSquares: [
          { square: 'a6', brush: 'green' },
          { square: 'b4', brush: 'green' },
        ],
      },
    },
    planVisuals: {
      structureZones: [
        { square: 'd4', tone: 'yellow' },
        { square: 'e4', tone: 'yellow' },
        { square: 'c6', tone: 'green' },
        { square: 'd6', tone: 'green' },
        { square: 'b4', tone: 'green' },
      ],
      structureHighlights: [
        { square: 'b4', brush: 'green' },
        { square: 'd4', brush: 'yellow' },
      ],
      structureArrows: [
        { from: 'a6', to: 'b4', brush: 'green' },
        { from: 'e7', to: 'e5', brush: 'blue' },
      ],
      whiteArrows: [
        { from: 'c1', to: 'e3', brush: 'yellow' },
        { from: 'f1', to: 'e1', brush: 'yellow' },
        { from: 'd1', to: 'd2', brush: 'blue' },
      ],
      whiteHighlights: [
        { square: 'e4', brush: 'yellow' },
        { square: 'd4', brush: 'yellow' },
      ],
      whiteZones: [
        { square: 'd4', tone: 'yellow' },
        { square: 'e4', tone: 'yellow' },
      ],
      blackArrows: [
        { from: 'a6', to: 'b4', brush: 'green' },
        { from: 'a6', to: 'c7', brush: 'blue' },
        { from: 'e7', to: 'e5', brush: 'green' },
      ],
      blackHighlights: [
        { square: 'b4', brush: 'green' },
        { square: 'e4', brush: 'red' },
      ],
      blackZones: [
        { square: 'g6', tone: 'green' },
        { square: 'b4', tone: 'green' },
      ],
      linkedPawnStructureLabel: 'Estructura Pirc compacta (d6-c6-a5 vs centro d4-e4)',
      rememberSummary:
        'Contra 5.Ac4 busca el truco ...Cxe4 y ...d5!; contra 5.Ae2 juega 6...c6, fija con 7...a5 y maniobra 8...Ca6 hacia b4 o c7 + ...e5.',
    },
  },

  // --------------------------------------------------------------------------
  // 2.2 ATAQUE 150
  // 1.e4 d6 2.d4 Nf6 3.Nc3 g6 4.Be3 Bg7 5.Qd2 c6 6.f3 b5 7.O-O-O Nbd7 8.Kb1 Nb6
  // --------------------------------------------------------------------------
  'pirc-150-attack': {
    plies: {
      6: {
        narracion:
          '4.Ae3 enciende las alarmas del Ataque 150: las Blancas planean Dd2, f3, O-O-O, Ah6 para eliminar tu alfil fianchettado y la avalancha h4-h5. En cuanto veas Ae3, prepara contrajuego antes de enrocar.',
        visualArrows: [
          { from: 'd1', to: 'd2', brush: 'yellow' },
          { from: 'e3', to: 'h6', brush: 'red' },
        ],
        visualSquares: [
          { square: 'e3', brush: 'yellow' },
          { square: 'h6', brush: 'red' },
        ],
      },
      8: {
        narracion:
          '5.Dd2 completa la batería Ae3-Dd2 apuntando a h6 y despeja el enroque largo. La regla de seguridad real aquí es oro puro: NO metas a tu rey voluntariamente en g8 bajo esta batería.',
        realThreat: 'Prepara Ah6 para cambiar al defensor de casillas oscuras y O-O-O.',
        visualArrows: [
          { from: 'e3', to: 'h6', brush: 'red' },
          { from: 'e1', to: 'c1', brush: 'yellow' },
        ],
        visualSquares: [{ square: 'd2', brush: 'yellow' }],
      },
      9: {
        narracion:
          '¡5...c6! Jugada maestra de seguridad y contraataque: retrasas ...O-O para que el ataque blanco en el flanco de rey golpee al vacío, y lanzas de inmediato ...b5-b4 contra su futuro rey en c1/b1.',
        visualArrows: [
          { from: 'b7', to: 'b5', brush: 'green' },
          { from: 'd8', to: 'a5', brush: 'blue' },
        ],
        visualSquares: [{ square: 'c6', brush: 'green' }],
        zoneSquares: [
          { square: 'b5', tone: 'green' },
          { square: 'c1', tone: 'red' },
        ],
        sidelines: [
          {
            id: 'pirc-150-trap-oo-early',
            kind: 'trap_avoid',
            title: 'Error típico de club: 5...O-O? regala un blanco fijo a la avalancha h4-h5',
            deviator: 'b',
            triggerSan: 'O-O',
            replacesMainPly: true,
            verdict: 'imprecisa',
            whyTempting:
              'Enrocar por inercia parece seguro, pero sin el alfil de g7 tras Ah6, las casillas oscuras f6/h6 y la columna h quedan expuestas a un ataque rapidísimo.',
            steps: [
              {
                san: 'Bh6',
                explanation:
                  'El blanco ejecuta su plan soñado: cambia el alfil de g7 que era el único escudo real de tus casillas oscuras.',
                arrows: [{ from: 'h6', to: 'g7', brush: 'red' }],
                highlightSquares: [{ square: 'h6', brush: 'red' }],
                zoneSquares: [
                  { square: 'f6', tone: 'red' },
                  { square: 'h6', tone: 'red' },
                ],
              },
              {
                san: 'Bxh6',
                explanation:
                  'Al desaparecer el alfil de g7, la dama blanca entra en h6 y el peón de h2 ya amenaza correr hasta h5.',
                arrows: [{ from: 'd2', to: 'h6', brush: 'red' }],
                highlightSquares: [{ square: 'h6', brush: 'yellow' }],
              },
              {
                san: 'Qxh6',
                explanation:
                  'Con h4-h5 y O-O-O en camino, el ataque blanco sobre tu rey llega mucho antes que tu contrajuego en el ala de dama.',
                arrows: [{ from: 'h2', to: 'h4', brush: 'red' }],
                highlightSquares: [{ square: 'h6', brush: 'red' }],
              },
            ],
            memoryRule:
              'Contra el Ataque 150 (Ae3 + Dd2), retrasa ...O-O y contraataca primero con 5...c6 y 6...b5!.',
          },
        ],
      },
      10: {
        narracion:
          '6.f3 es la profilaxis obligatoria del Ataque 150: refuerza e4 y, sobre todo, quita la casilla g4 a tu caballo antes de intentar Ah6. Saltarse f3 permite un castigo táctico inmediato.',
        visualArrows: [
          { from: 'f3', to: 'g4', brush: 'yellow' },
          { from: 'f3', to: 'e4', brush: 'yellow' },
        ],
        visualSquares: [{ square: 'f3', brush: 'yellow' }],
        sidelines: [
          {
            id: 'pirc-150-trap-bh6-no-f3',
            kind: 'trap_punish',
            title: 'Castigo a 6.Ah6? sin f3: 7...Db6 y ...Cg4 destrozan la posición',
            deviator: 'w',
            triggerSan: 'Bh6',
            replacesMainPly: true,
            verdict: 'imprecisa',
            whyTempting:
              'Muchos rivales apresuran 6.Ah6 creyendo que cambiar el alfil de g7 siempre es bueno, olvidando proteger g4 y b2.',
            steps: [
              {
                san: 'Bxh6',
                explanation:
                  'Cambias con calma porque tu rey sigue en e8 y la dama blanca queda desviada lejos del flanco de dama.',
                arrows: [{ from: 'd8', to: 'b6', brush: 'blue' }],
                highlightSquares: [{ square: 'h6', brush: 'green' }],
              },
              {
                san: 'Qxh6',
                explanation:
                  'La dama blanca entra en h6, pero deja el punto b2 y la casilla g4 totalmente desatendidos.',
                arrows: [{ from: 'd8', to: 'b6', brush: 'green' }],
                highlightSquares: [{ square: 'b2', brush: 'red' }],
              },
              {
                san: 'Qb6',
                explanation:
                  '¡7...Db6! Ataca simultáneamente b2 y d4 aprovechando que la dama blanca está en la otra punta del tablero.',
                arrows: [
                  { from: 'b6', to: 'b2', brush: 'red' },
                  { from: 'b6', to: 'd4', brush: 'red' },
                ],
                highlightSquares: [
                  { square: 'b6', brush: 'green' },
                  { square: 'b2', brush: 'red' },
                ],
              },
              {
                san: 'O-O-O',
                explanation:
                  'Ahora 8...Cg4! (posible porque faltó f3) hace un doble letal a la dama en h6 y al peón de f2.',
                arrows: [
                  { from: 'f6', to: 'g4', brush: 'green' },
                  { from: 'g4', to: 'h6', brush: 'red' },
                ],
                highlightSquares: [{ square: 'g4', brush: 'green' }],
              },
            ],
            memoryRule:
              'Si el blanco juega Ah6 sin haber jugado f3, cambia en h6 y castiga con ...Db6! y ...Cg4!.',
          },
        ],
      },
      11: {
        narracion:
          '6...b5 inicia la carrera en flancos opuestos con ganancia de iniciativa: amenaza ...b4 echando al caballo de c3 y te permite preparar un asalto devastador si las Blancas enrocan largo.',
        realThreat: 'Prepara ...b4 atacando c3 y despeja la columna b contra el enroque largo.',
        visualArrows: [
          { from: 'b5', to: 'b4', brush: 'green' },
          { from: 'b8', to: 'd7', brush: 'blue' },
        ],
        visualSquares: [{ square: 'b5', brush: 'green' }],
      },
      12: {
        narracion:
          '7.O-O-O declara formalmente la guerra en flancos opuestos. Ahora el rey blanco ya tiene domicilio fijo en el ala de dama mientras el tuyo sigue flexible en e8: tu ataque llegará con máxima fuerza.',
        visualArrows: [{ from: 'c1', to: 'b1', brush: 'yellow' }],
        visualSquares: [{ square: 'c1', brush: 'yellow' }],
        zoneSquares: [
          { square: 'a2', tone: 'red' },
          { square: 'b2', tone: 'red' },
          { square: 'c2', tone: 'red' },
        ],
        sidelines: [
          {
            id: 'pirc-150-rival-bh6',
            kind: 'rival_alt',
            title: 'Desvío rival: 7.Ah6 antes de enrocar recibe 7...Axh6 y ...b4',
            deviator: 'w',
            triggerSan: 'Bh6',
            replacesMainPly: true,
            verdict: 'buena',
            whyTempting:
              'Las Blancas intentan eliminar ya el alfil de g7 para desanimar tu futuro enroque corto.',
            steps: [
              {
                san: 'Bxh6',
                explanation:
                  'No hay drama en cambiar: tu rey no está en g8 y tu ataque en el ala de dama corre más rápido.',
                arrows: [{ from: 'b5', to: 'b4', brush: 'blue' }],
                highlightSquares: [{ square: 'h6', brush: 'green' }],
              },
              {
                san: 'Qxh6',
                explanation:
                  'La dama blanca evita ...O-O, pero su propio rey todavía está en e1 y tu peón b avanza con furia.',
                arrows: [{ from: 'b5', to: 'b4', brush: 'green' }],
                highlightSquares: [{ square: 'h6', brush: 'yellow' }],
              },
              {
                san: 'Qa5',
                explanation:
                  '7...Da5 (o ...b4) prepara ...b4 y presiona a2/c3 con gran contrajuego antes de que el blanco coordine sus torres.',
                arrows: [
                  { from: 'a5', to: 'a2', brush: 'red' },
                  { from: 'b5', to: 'b4', brush: 'green' },
                ],
                highlightSquares: [{ square: 'a5', brush: 'green' }],
              },
            ],
            memoryRule:
              'Si tu rey sigue en e8, 7.Ah6 no asusta: cambia y acelera el contrajuego con ...Da5 y ...b4.',
          },
        ],
      },
      13: {
        narracion:
          '7...Cbd7 inicia la ruta temática hacia b6 y c4, desde donde tu caballo atacará al alfil de e3, abrirá la diagonal del alfil de c8 y apoyará ...a5 y ...b4 contra el rey blanco.',
        visualArrows: [
          { from: 'd7', to: 'b6', brush: 'green' },
          { from: 'd8', to: 'a5', brush: 'blue' },
        ],
        visualSquares: [{ square: 'd7', brush: 'green' }],
      },
      15: {
        narracion:
          '8...Cb6 es el resorte del contraataque negro: apunta directamente a la casilla invasora c4 (atacando Ae3 y b2), despeja la salida del alfil de c8 y prepara la avalancha ...b4 + ...a5 sobre Rb1.',
        realThreat: 'Amenaza ...Cc4 atacando Ae3 y b2, además de ...b4 abriendo el enroque largo.',
        visualArrows: [
          { from: 'b6', to: 'c4', brush: 'red' },
          { from: 'b5', to: 'b4', brush: 'green' },
          { from: 'a7', to: 'a5', brush: 'blue' },
        ],
        visualSquares: [
          { square: 'b6', brush: 'green' },
          { square: 'c4', brush: 'red' },
        ],
        zoneSquares: [
          { square: 'b1', tone: 'red' },
          { square: 'c4', tone: 'green' },
        ],
      },
    },
    planVisuals: {
      structureZones: [
        { square: 'a2', tone: 'red' },
        { square: 'b2', tone: 'red' },
        { square: 'c2', tone: 'red' },
        { square: 'b5', tone: 'green' },
        { square: 'c6', tone: 'green' },
      ],
      structureHighlights: [
        { square: 'b1', brush: 'red' },
        { square: 'c4', brush: 'green' },
      ],
      structureArrows: [
        { from: 'b6', to: 'c4', brush: 'green' },
        { from: 'b5', to: 'b4', brush: 'red' },
      ],
      whiteArrows: [
        { from: 'e3', to: 'h6', brush: 'yellow' },
        { from: 'h2', to: 'h4', brush: 'yellow' },
        { from: 'g2', to: 'g4', brush: 'blue' },
      ],
      whiteHighlights: [
        { square: 'h6', brush: 'yellow' },
        { square: 'e8', brush: 'red' },
      ],
      whiteZones: [
        { square: 'g6', tone: 'yellow' },
        { square: 'h6', tone: 'yellow' },
      ],
      blackArrows: [
        { from: 'b6', to: 'c4', brush: 'green' },
        { from: 'b5', to: 'b4', brush: 'green' },
        { from: 'a7', to: 'a5', brush: 'blue' },
        { from: 'd8', to: 'a5', brush: 'blue' },
      ],
      blackHighlights: [
        { square: 'c4', brush: 'green' },
        { square: 'b1', brush: 'red' },
      ],
      blackZones: [
        { square: 'b1', tone: 'red' },
        { square: 'b5', tone: 'green' },
      ],
      linkedPawnStructureLabel: 'Carrera de enroques opuestos (ataque ...b5-...Cb6 vs h4-Ah6)',
      rememberSummary:
        'Contra el Ataque 150 retrasa ...O-O, lanza 5...c6 y 6...b5, castiga 6.Ah6 sin f3 con ...Db6/...Cg4, y lleva el caballo a b6-c4.',
    },
  },

  // --------------------------------------------------------------------------
  // 2.3 VARIANTE FIANCHETTO
  // 1.e4 d6 2.d4 Nf6 3.Nc3 g6 4.g3 Bg7 5.Bg2 O-O 6.Nge2 e5 7.O-O c6 8.a4 Nbd7
  // --------------------------------------------------------------------------
  'pirc-fianchetto': {
    plies: {
      6: {
        narracion:
          '4.g3 anuncia la Variante Fianchetto: el blanco renuncia al ataque salvaje al rey y apuesta por un escudo espejo en g2 que protege su propio enroque y presiona la gran diagonal a8-h1.',
        visualArrows: [{ from: 'f1', to: 'g2', brush: 'yellow' }],
        visualSquares: [{ square: 'g3', brush: 'yellow' }],
      },
      9: {
        narracion:
          '5...O-O es aquí totalmente seguro: como las Blancas ya comprometieron su alfil en g2 y no pueden montar el Ataque 150, tu rey queda protegido detrás de f7-g6-h7 + Ag7.',
        visualArrows: [{ from: 'e7', to: 'e5', brush: 'blue' }],
        visualSquares: [{ square: 'g8', brush: 'green' }],
        zoneSquares: [
          { square: 'f7', tone: 'green' },
          { square: 'g6', tone: 'green' },
          { square: 'h7', tone: 'green' },
        ],
      },
      10: {
        narracion:
          '6.Cge2 desarrolla sin tapar la gran diagonal del alfil de g2 y reserva la opción de expandir con h3, Ae3 o f4. Como el caballo en e2 no presiona e5, te abre la puerta a golpear el centro.',
        visualArrows: [
          { from: 'g2', to: 'b7', brush: 'yellow' },
          { from: 'e1', to: 'g1', brush: 'yellow' },
        ],
        visualSquares: [{ square: 'e2', brush: 'yellow' }],
      },
      11: {
        narracion:
          '¡6...e5! El momento exacto para reclamar el centro: atacas d4 antes de que el blanco fije el tablero con h3/Ae3, y abres las diagonales para tu alfil de c8 y tu dama.',
        realThreat: 'Presiona d4 y obliga a las Blancas a decidir si mantienen tensión o cambian.',
        visualArrows: [
          { from: 'e5', to: 'd4', brush: 'red' },
          { from: 'c7', to: 'c6', brush: 'blue' },
        ],
        visualSquares: [{ square: 'e5', brush: 'green' }],
        sidelines: [
          {
            id: 'pirc-fianchetto-avoid-nc6',
            kind: 'trap_avoid',
            title: 'Evita 6...Cc6?: deja que 7.d5 te quite espacio central',
            deviator: 'b',
            triggerSan: 'Nc6',
            replacesMainPly: true,
            verdict: 'imprecisa',
            whyTempting:
              'Desarrollar el caballo hacia el centro parece activo, pero al no tener peón en e5 ni c5, 7.d5 gana espacio central gratis.',
            steps: [
              {
                san: 'd5',
                explanation:
                  '7.d5 empuja tu caballo y cierra la diagonal del alfil de g7 en condiciones favorables al blanco.',
                arrows: [{ from: 'd5', to: 'c6', brush: 'red' }],
                highlightSquares: [{ square: 'd5', brush: 'red' }],
              },
              {
                san: 'Ne5',
                explanation:
                  'Aunque saltes a e5, el blanco te desalojará pronto con h3 y f4 ganando tiempos en ambos flancos.',
                arrows: [{ from: 'f2', to: 'f4', brush: 'red' }],
                highlightSquares: [{ square: 'e5', brush: 'yellow' }],
              },
              {
                san: 'h3',
                explanation:
                  'El blanco frena ...Ag4 y prepara f4 con una ventaja de espacio muy cómoda.',
                arrows: [{ from: 'f2', to: 'f4', brush: 'yellow' }],
                highlightSquares: [{ square: 'h3', brush: 'yellow' }],
              },
            ],
            memoryRule:
              'Ante 6.Cge2 en la Fianchetto, ocupa el centro con 6...e5! antes de desarrollar el caballo de b8.',
          },
        ],
      },
      12: {
        narracion:
          '7.O-O mantiene la tensión central y guarda al rey blanco tras un sólido fianchetto (f2-g3-h2 + Ag2). Gracias a este doble escudo, aquí ambos bandos luchan por casillas centrales más que por ataques directos al rey.',
        visualArrows: [{ from: 'h2', to: 'h3', brush: 'yellow' }],
        visualSquares: [{ square: 'g1', brush: 'yellow' }],
        zoneSquares: [
          { square: 'f2', tone: 'yellow' },
          { square: 'g3', tone: 'yellow' },
          { square: 'h2', tone: 'yellow' },
        ],
        sidelines: [
          {
            id: 'pirc-fianchetto-rival-dxe5',
            kind: 'rival_alt',
            title: 'Desvío simplificador: 7.dxe5 dxe5 8.Dxd8 Txd8 iguala al instante',
            deviator: 'w',
            triggerSan: 'dxe5',
            replacesMainPly: true,
            verdict: 'buena',
            whyTempting:
              'Muchos jugadores cambian damas buscando un final cómodo, pero tus piezas salen más rápido y tomas la columna d.',
            steps: [
              {
                san: 'dxe5',
                explanation:
                  'Recapturas tranquilo: la columna d queda abierta para tu torre de f8.',
                arrows: [{ from: 'f8', to: 'd8', brush: 'blue' }],
                highlightSquares: [{ square: 'e5', brush: 'green' }],
              },
              {
                san: 'Qxd8',
                explanation:
                  'El blanco simplifica damas buscando jugar contra la casilla d5.',
                arrows: [{ from: 'f8', to: 'd8', brush: 'green' }],
                highlightSquares: [{ square: 'd8', brush: 'yellow' }],
              },
              {
                san: 'Rxd8',
                explanation:
                  'Capturas con la torre ganando control inmediato de la columna d abierta; tras ...c6 y ...Ca6-c5 igualas sobrado.',
                arrows: [
                  { from: 'd8', to: 'd1', brush: 'green' },
                  { from: 'b8', to: 'a6', brush: 'blue' },
                ],
                highlightSquares: [{ square: 'd8', brush: 'green' }],
              },
            ],
            memoryRule:
              'Si el blanco liquida con 7.dxe5 y cambia damas, retoma ...Txd8 y adueñate de la columna d.',
          },
        ],
      },
      13: {
        narracion:
          '7...c6 protege la casilla d5 contra Cd5, despeja la salida ...Dc7 o ...Db6 y te deja abierta la expansión ...b5 si el blanco descuida el flanco de dama.',
        visualArrows: [
          { from: 'c6', to: 'd5', brush: 'green' },
          { from: 'b7', to: 'b5', brush: 'blue' },
        ],
        visualSquares: [{ square: 'c6', brush: 'green' }],
      },
      14: {
        narracion:
          '8.a4 frena ...b5 y gana espacio en el flanco de dama. Como en el Sistema Clásico, esto tiene una pequeña contrapartida: debilita b4 y te permite maniobrar con libertad en el centro.',
        visualArrows: [{ from: 'a4', to: 'b5', brush: 'yellow' }],
        visualSquares: [{ square: 'a4', brush: 'yellow' }],
        sidelines: [
          {
            id: 'pirc-fianchetto-rival-h3',
            kind: 'rival_alt',
            title: 'Si el blanco juega 8.h3 sin frenar el ala: expande con 8...b5!',
            deviator: 'w',
            triggerSan: 'h3',
            replacesMainPly: true,
            verdict: 'buena',
            whyTempting:
              '8.h3 es una jugada profiláctica muy común contra ...Ag4, pero te deja libre el avance ...b5.',
            steps: [
              {
                san: 'b5',
                explanation:
                  'Aprovechas al instante para ganar terreno en el flanco de dama y amenazar ...b4.',
                arrows: [
                  { from: 'b5', to: 'b4', brush: 'green' },
                  { from: 'c8', to: 'b7', brush: 'blue' },
                ],
                highlightSquares: [{ square: 'b5', brush: 'green' }],
              },
              {
                san: 'a3',
                explanation:
                  'El blanco debe frenar ...b4 a la defensiva.',
                arrows: [{ from: 'a3', to: 'b4', brush: 'yellow' }],
                highlightSquares: [{ square: 'a3', brush: 'yellow' }],
              },
              {
                san: 'Nbd7',
                explanation:
                  'Completas el desarrollo con ventaja de espacio en el flanco de dama y excelente coordinación.',
                arrows: [{ from: 'c8', to: 'b7', brush: 'blue' }],
                highlightSquares: [{ square: 'd7', brush: 'green' }],
              },
            ],
            memoryRule:
              'Si el blanco omite a4 en la Fianchetto y juega h3, toma espacio en el ala de dama con 8...b5!.',
          },
        ],
      },
      15: {
        narracion:
          '8...Cbd7 refuerza el punto central e5 sin bloquear c6 ni al alfil de g7. Tu plan de medio juego está cristalino: ...Te8, ...a5 y en el momento preciso ...exd4 seguido de ...Cc5 presionando e4.',
        visualArrows: [
          { from: 'd7', to: 'e5', brush: 'green' },
          { from: 'd7', to: 'c5', brush: 'blue' },
          { from: 'f8', to: 'e8', brush: 'blue' },
        ],
        visualSquares: [
          { square: 'd7', brush: 'green' },
          { square: 'e5', brush: 'green' },
        ],
      },
    },
    planVisuals: {
      structureZones: [
        { square: 'd4', tone: 'yellow' },
        { square: 'e4', tone: 'yellow' },
        { square: 'e5', tone: 'green' },
        { square: 'd6', tone: 'green' },
        { square: 'c6', tone: 'green' },
      ],
      structureHighlights: [
        { square: 'e5', brush: 'green' },
        { square: 'd4', brush: 'yellow' },
      ],
      structureArrows: [
        { from: 'e5', to: 'd4', brush: 'green' },
        { from: 'd7', to: 'c5', brush: 'blue' },
      ],
      whiteArrows: [
        { from: 'h2', to: 'h3', brush: 'yellow' },
        { from: 'c1', to: 'e3', brush: 'yellow' },
        { from: 'd4', to: 'd5', brush: 'blue' },
      ],
      whiteHighlights: [
        { square: 'd4', brush: 'yellow' },
        { square: 'g2', brush: 'yellow' },
      ],
      whiteZones: [
        { square: 'f2', tone: 'yellow' },
        { square: 'g3', tone: 'yellow' },
      ],
      blackArrows: [
        { from: 'f8', to: 'e8', brush: 'green' },
        { from: 'a7', to: 'a5', brush: 'blue' },
        { from: 'e5', to: 'd4', brush: 'green' },
        { from: 'd7', to: 'c5', brush: 'blue' },
      ],
      blackHighlights: [
        { square: 'e4', brush: 'red' },
        { square: 'c5', brush: 'green' },
      ],
      blackZones: [
        { square: 'e5', tone: 'green' },
        { square: 'g6', tone: 'green' },
      ],
      linkedPawnStructureLabel: 'Centro elástico estilo India de Rey (e5-d6-c6 vs d4-e4-g3)',
      rememberSummary:
        'Contra la Fianchetto reclama el centro con 6...e5!, asegura d5 con 7...c6 y prepara ...Te8, ...exd4 y ...Cc5 sobre e4.',
    },
  },

  // --------------------------------------------------------------------------
  // 2.4 VARIANTE BYRNE
  // 1.e4 d6 2.d4 Nf6 3.Nc3 g6 4.Bg5 c6 5.Qd2 b5 6.Bd3 Nbd7 7.Nf3 Bg7 8.O-O O-O
  // --------------------------------------------------------------------------
  'pirc-byrne': {
    plies: {
      6: {
        narracion:
          '4.Ag5 es la incisiva Variante Byrne: el alfil prepara Dd2 y Ah6 o un rápido e5 molestando al caballo de f6. Igual que contra el Ataque 150, no debes regalar tu rey en g8 antes de crear contrajuego.',
        visualArrows: [
          { from: 'g5', to: 'f6', brush: 'red' },
          { from: 'd1', to: 'd2', brush: 'yellow' },
        ],
        visualSquares: [{ square: 'g5', brush: 'yellow' }],
      },
      7: {
        narracion:
          '¡4...c6! Orden moderno y muy astuto: en vez de sacar mecánicamente ...Ag7 y ...O-O, preparas la expansión inmediata 5...b5 para disuadir el enroque largo blanco y amenazar ...b4.',
        visualArrows: [
          { from: 'b7', to: 'b5', brush: 'green' },
          { from: 'c6', to: 'd5', brush: 'green' },
        ],
        visualSquares: [{ square: 'c6', brush: 'green' }],
        sidelines: [
          {
            id: 'pirc-byrne-avoid-bg7-oo',
            kind: 'trap_avoid',
            title: 'Cuidado con enrocar pronto tras 4...Ag7 5.Dd2 O-O?: entregas el alfil sin contrajuego',
            deviator: 'b',
            triggerSan: 'Bg7',
            replacesMainPly: true,
            verdict: 'buena',
            whyTempting:
              '4...Ag7 es jugable solo si luego juegas 5...c6, pero muchos aficionados completan 5...O-O? por rutina y sufren el ataque Ah6 + h4.',
            steps: [
              {
                san: 'Qd2',
                explanation:
                  'Las Blancas alinean la batería hacia h6; aquí lo correcto sería frenar y jugar 5...c6 o 5...h6.',
                arrows: [{ from: 'g5', to: 'h6', brush: 'red' }],
                highlightSquares: [{ square: 'd2', brush: 'yellow' }],
              },
              {
                san: 'O-O',
                explanation:
                  'Enrocar sin haber lanzado ...c6/...b5 entrega un objetivo inmóvil al plan blanco.',
                arrows: [{ from: 'g5', to: 'h6', brush: 'red' }],
                highlightSquares: [{ square: 'g8', brush: 'red' }],
              },
              {
                san: 'Bh6',
                explanation:
                  'El blanco cambia tu alfil defensor de g7 gratis, dejando f6/h6 débiles y con O-O-O + h4 listos.',
                arrows: [
                  { from: 'h6', to: 'g7', brush: 'red' },
                  { from: 'h2', to: 'h4', brush: 'red' },
                ],
                highlightSquares: [{ square: 'h6', brush: 'red' }],
              },
            ],
            memoryRule:
              'En la Byrne usa el orden 4...c6 y 5...b5! para enfriar el enroque largo antes de definir tu propio rey.',
          },
        ],
      },
      9: {
        narracion:
          '5...b5 gana espacio en el ala de dama con veneno táctico: ya amenaza ...b4 desviando al caballo de c3 que defiende el peón central e4.',
        realThreat: 'Amenaza 6...b4 expulsando al defensor de e4.',
        visualArrows: [
          { from: 'b5', to: 'b4', brush: 'red' },
          { from: 'f6', to: 'e4', brush: 'green' },
        ],
        visualSquares: [
          { square: 'b5', brush: 'green' },
          { square: 'e4', brush: 'red' },
        ],
      },
      10: {
        narracion:
          '6.Ad3 es la respuesta prudente y correcta de las Blancas: sobreprotege e4 para que ...b4 ya no gane el peón central y prepara Cf3 y O-O en vez de arriesgarse con O-O-O.',
        visualArrows: [{ from: 'd3', to: 'e4', brush: 'yellow' }],
        visualSquares: [{ square: 'd3', brush: 'yellow' }],
        sidelines: [
          {
            id: 'pirc-byrne-trap-ooo',
            kind: 'trap_punish',
            title: 'Castigo al enroque largo temerario 6.O-O-O?: 6...b4! gana el peón de e4',
            deviator: 'w',
            triggerSan: 'O-O-O',
            replacesMainPly: true,
            verdict: 'mala',
            whyTempting:
              'El jugador de Byrne que enroca largo por costumbre ignora que el peón de e4 solo está defendido por el caballo de c3.',
            steps: [
              {
                san: 'b4',
                explanation:
                  '¡6...b4! Expulsas de inmediato al único defensor del peón central e4.',
                arrows: [
                  { from: 'b4', to: 'c3', brush: 'red' },
                  { from: 'f6', to: 'e4', brush: 'green' },
                ],
                highlightSquares: [
                  { square: 'b4', brush: 'green' },
                  { square: 'c3', brush: 'red' },
                ],
              },
              {
                san: 'Nce2',
                explanation:
                  'El caballo huye dejando indefenso e4 y atascando el desarrollo del flanco de rey blanco.',
                arrows: [{ from: 'f6', to: 'e4', brush: 'red' }],
                highlightSquares: [{ square: 'e4', brush: 'red' }],
              },
              {
                san: 'Nxe4',
                explanation:
                  '¡7...Cxe4! Ganas el peón central atacando a la vez a la dama en d2 y al alfil en g5.',
                arrows: [
                  { from: 'e4', to: 'd2', brush: 'red' },
                  { from: 'e4', to: 'g5', brush: 'red' },
                ],
                highlightSquares: [{ square: 'e4', brush: 'green' }],
              },
            ],
            memoryRule:
              'Si el blanco juega O-O-O sin reforzar e4 ante ...b5, golpea al instante con 6...b4! y 7...Cxe4!.',
          },
        ],
      },
      11: {
        narracion:
          '6...Cbd7 desarrolla controlando e5, apoya un eventual ...e5 o ...c5 y mantiene abierta la gran diagonal para el alfil de c8 hacia b7.',
        visualArrows: [
          { from: 'd7', to: 'e5', brush: 'green' },
          { from: 'c8', to: 'b7', brush: 'blue' },
        ],
        visualSquares: [{ square: 'd7', brush: 'green' }],
      },
      12: {
        narracion:
          '7.Cf3 refuerza el centro d4-e5 y prepara el enroque corto. Fíjate en el logro de 4...c6 y 5...b5: has convencido al blanco de renunciar al ataque de enroques opuestos.',
        visualArrows: [
          { from: 'f3', to: 'e5', brush: 'yellow' },
          { from: 'e1', to: 'g1', brush: 'yellow' },
        ],
        visualSquares: [{ square: 'f3', brush: 'yellow' }],
        sidelines: [
          {
            id: 'pirc-byrne-rival-bh6',
            kind: 'rival_alt',
            title: 'Si el blanco juega 7.Ah6: cambia y golpea el centro con 8...e5!',
            deviator: 'w',
            triggerSan: 'Bh6',
            replacesMainPly: true,
            verdict: 'buena',
            whyTempting:
              'Aprovechar que el alfil sigue en f8 para forzar el cambio en h6 parece impedir tu enroque.',
            steps: [
              {
                san: 'Bxh6',
                explanation:
                  'Aceptas el cambio sin miedo porque tu rey todavía no se comprometió en g8.',
                arrows: [{ from: 'e7', to: 'e5', brush: 'blue' }],
                highlightSquares: [{ square: 'h6', brush: 'green' }],
              },
              {
                san: 'Qxh6',
                explanation:
                  'La dama blanca ocupa h6, pero el rey blanco sigue en el centro y el flanco de rey blanco está sin desarrollar.',
                arrows: [{ from: 'e7', to: 'e5', brush: 'green' }],
                highlightSquares: [{ square: 'h6', brush: 'yellow' }],
              },
              {
                san: 'e5',
                explanation:
                  'Reclamas el centro al instante, despejas e7 para la dama o el rey y preparas ...Ab7 con excelente actividad.',
                arrows: [{ from: 'e5', to: 'd4', brush: 'red' }],
                highlightSquares: [{ square: 'e5', brush: 'green' }],
              },
            ],
            memoryRule:
              'Si el blanco cambia en h6 antes de desarrollar Cf3, responde 7...Axh6 8.Dxh6 e5! tomando el centro.',
          },
        ],
      },
      13: {
        narracion:
          '7...Ag7 completa finalmente el fianchetto cuando el ataque blanco sobre h6 ya perdió fuerza al no haber enroque largo.',
        visualArrows: [
          { from: 'g7', to: 'd4', brush: 'green' },
          { from: 'e8', to: 'g8', brush: 'blue' },
        ],
        visualSquares: [{ square: 'g7', brush: 'green' }],
      },
      15: {
        narracion:
          '8...O-O cierra una apertura impecable: tu rey está seguro tras f7-g6-h7 + Ag7, tu flanco de dama ya ganó terreno con ...c6 y ...b5, y ahora puedes romper el centro con ...e5 o ...c5.',
        visualArrows: [
          { from: 'e7', to: 'e5', brush: 'blue' },
          { from: 'c6', to: 'c5', brush: 'blue' },
          { from: 'c8', to: 'b7', brush: 'green' },
        ],
        visualSquares: [{ square: 'g8', brush: 'green' }],
        zoneSquares: [
          { square: 'f7', tone: 'green' },
          { square: 'g6', tone: 'green' },
          { square: 'h7', tone: 'green' },
        ],
      },
    },
    planVisuals: {
      structureZones: [
        { square: 'c6', tone: 'green' },
        { square: 'b5', tone: 'green' },
        { square: 'd4', tone: 'yellow' },
        { square: 'e4', tone: 'yellow' },
      ],
      structureHighlights: [
        { square: 'b5', brush: 'green' },
        { square: 'e4', brush: 'red' },
      ],
      structureArrows: [
        { from: 'b5', to: 'b4', brush: 'green' },
        { from: 'e7', to: 'e5', brush: 'blue' },
      ],
      whiteArrows: [
        { from: 'a2', to: 'a4', brush: 'yellow' },
        { from: 'f1', to: 'e1', brush: 'yellow' },
        { from: 'g5', to: 'h6', brush: 'blue' },
      ],
      whiteHighlights: [
        { square: 'b5', brush: 'red' },
        { square: 'e4', brush: 'yellow' },
      ],
      whiteZones: [
        { square: 'd4', tone: 'yellow' },
        { square: 'e4', tone: 'yellow' },
      ],
      blackArrows: [
        { from: 'e7', to: 'e5', brush: 'green' },
        { from: 'c8', to: 'b7', brush: 'green' },
        { from: 'b5', to: 'b4', brush: 'blue' },
      ],
      blackHighlights: [
        { square: 'b5', brush: 'green' },
        { square: 'e4', brush: 'red' },
      ],
      blackZones: [
        { square: 'b5', tone: 'green' },
        { square: 'g6', tone: 'green' },
      ],
      linkedPawnStructureLabel: 'Expansión de flanco de dama (...c6/...b5) contra centro d4-e4',
      rememberSummary:
        'Contra 4.Ag5 usa 4...c6 y 5...b5! para frenar O-O-O (que pierde e4 tras ...b4!) y solo enroca cuando el blanco ya enrocó corto.',
    },
  },

  // --------------------------------------------------------------------------
  // 2.5 ATAQUE AUSTRIACO
  // 1.e4 d6 2.d4 Nf6 3.Nc3 g6 4.f4 Bg7 5.Nf3 c5 6.dxc5 Qa5 7.Bd3 Qxc5 8.Qe2 O-O
  // --------------------------------------------------------------------------
  'pirc-austrian': {
    plies: {
      6: {
        narracion:
          '4.f4 es el temido Ataque Austriaco: las Blancas construyen el frente d4-e4-f4 para arrollar con e5. Su debilidad oculta es la diagonal a7-g1 hacia el rey en e1, que explotarás con ...c5 y ...Da5-c5.',
        visualArrows: [
          { from: 'e4', to: 'e5', brush: 'yellow' },
          { from: 'f4', to: 'e5', brush: 'yellow' },
        ],
        visualSquares: [{ square: 'f4', brush: 'yellow' }],
        zoneSquares: [
          { square: 'd4', tone: 'yellow' },
          { square: 'e4', tone: 'yellow' },
          { square: 'f4', tone: 'yellow' },
          { square: 'g1', tone: 'red' },
        ],
      },
      8: {
        narracion:
          '5.Cf3 sostiene d4 y prepara el avance e5 en condiciones sanas. Si las Blancas se impacientan y lanzan 5.e5 sin haber desarrollado Cf3, el centro se les deshace en las manos.',
        visualArrows: [
          { from: 'f3', to: 'd4', brush: 'yellow' },
          { from: 'f3', to: 'e5', brush: 'yellow' },
        ],
        visualSquares: [{ square: 'f3', brush: 'yellow' }],
        sidelines: [
          {
            id: 'pirc-austrian-trap-e5-early',
            kind: 'trap_punish',
            title: 'Trampa del Austriaco: 5.e5? prematuro regala la casilla d5',
            deviator: 'w',
            triggerSan: 'e5',
            replacesMainPly: true,
            verdict: 'imprecisa',
            whyTempting:
              'Empujar 5.e5 de inmediato parece echar al caballo de f6 y apoderarse del tablero, pero sin piezas que lo respalden el centro blanco se desmorona.',
            steps: [
              {
                san: 'dxe5',
                explanation:
                  'Rompes la cadena al instante abriendo la columna d hacia la dama blanca.',
                arrows: [{ from: 'f6', to: 'd5', brush: 'blue' }],
                highlightSquares: [{ square: 'e5', brush: 'green' }],
              },
              {
                san: 'fxe5',
                explanation:
                  'El blanco recaptura atacando f6, pero ha cedido por completo el control de la casilla d5.',
                arrows: [{ from: 'f6', to: 'd5', brush: 'green' }],
                highlightSquares: [{ square: 'd5', brush: 'green' }],
              },
              {
                san: 'Nd5',
                explanation:
                  '¡6...Cd5! Tu caballo se instala en el corazón del tablero; tras 7.Cf3 Cxc3 8.bxc3 c5 el centro blanco queda destrozado.',
                arrows: [
                  { from: 'd5', to: 'c3', brush: 'red' },
                  { from: 'c7', to: 'c5', brush: 'blue' },
                ],
                highlightSquares: [{ square: 'd5', brush: 'green' }],
              },
            ],
            memoryRule:
              'Si el rival lanza 5.e5? antes de Cf3 en el Austriaco, captura 5...dxe5 y planta el caballo en 6...Cd5!.',
          },
        ],
      },
      9: {
        narracion:
          '¡5...c5! El contragolpe de élite contra el Austriaco: atacas la base d4 de inmediato antes de enrocar para impedir que las Blancas consoliden su centro de tres peones.',
        realThreat: 'Ataca d4 y amenaza desarticular el centro con ...cxd4 o ...Da5 tras dxc5.',
        visualArrows: [
          { from: 'c5', to: 'd4', brush: 'red' },
          { from: 'd8', to: 'a5', brush: 'blue' },
        ],
        visualSquares: [
          { square: 'c5', brush: 'green' },
          { square: 'd4', brush: 'red' },
        ],
      },
      10: {
        narracion:
          '6.dxc5 acepta el reto abriendo la columna d y obligándote a recuperar el peón tácticamente con ...Da5. Es la prueba principal frente al jaque lateral 6.Ab5+.',
        visualArrows: [{ from: 'c5', to: 'd6', brush: 'yellow' }],
        visualSquares: [{ square: 'c5', brush: 'yellow' }],
        sidelines: [
          {
            id: 'pirc-austrian-rival-bb5',
            kind: 'rival_alt',
            title: 'Desvío agudo rival: 6.Ab5+ buscando complicaciones con e5',
            deviator: 'w',
            triggerSan: 'Bb5+',
            replacesMainPly: true,
            verdict: 'buena',
            whyTempting:
              '6.Ab5+ es la otra gran línea teórica del Austriaco: molesta a tu desarrollo y busca abrir el centro con e5.',
            steps: [
              {
                san: 'Bd7',
                explanation:
                  'Cubres el jaque desarrollando y proponiendo el cambio del molesto alfil blanco.',
                arrows: [{ from: 'd7', to: 'b5', brush: 'green' }],
                highlightSquares: [{ square: 'd7', brush: 'green' }],
              },
              {
                san: 'e5',
                explanation:
                  'El blanco aprovecha la tensión para atacar tu caballo de f6.',
                arrows: [{ from: 'e5', to: 'f6', brush: 'red' }],
                highlightSquares: [{ square: 'e5', brush: 'yellow' }],
              },
              {
                san: 'Ng4',
                explanation:
                  '¡7...Cg4! Contraatacas sobre e5 y el centro blanco: tras 8.Axd7+ Dxd7 el peón de e5 queda bajo fuego.',
                arrows: [{ from: 'g4', to: 'e5', brush: 'red' }],
                highlightSquares: [{ square: 'g4', brush: 'green' }],
              },
            ],
            memoryRule:
              'Ante 6.Ab5+ Ad7 7.e5, salta activo con 7...Cg4! atacando e5 en lugar de replegarte pasivo.',
          },
        ],
      },
      11: {
        narracion:
          '6...Da5! Jugada clave que clava al caballo de c3, ataca el peón de c5 y mira de reojo a e4. Como el blanco avanzó f4, no puede defender c5 con b4 sin derrumbar la gran diagonal de tu alfil de g7.',
        realThreat: 'Clava c3, amenaza ...Dxc5 y vigila ...Cxe4 aprovechando la clavada.',
        visualArrows: [
          { from: 'a5', to: 'c5', brush: 'red' },
          { from: 'a5', to: 'e1', brush: 'yellow' },
          { from: 'f6', to: 'e4', brush: 'blue' },
        ],
        visualSquares: [
          { square: 'a5', brush: 'green' },
          { square: 'c3', brush: 'red' },
        ],
      },
      12: {
        narracion:
          '7.Ad3 defiende e4 para impedir ...Cxe4 y se prepara para enrocar. Sería un error blanco intentar aferrarse al peón con 7.cxd6?.',
        visualArrows: [{ from: 'd3', to: 'e4', brush: 'yellow' }],
        visualSquares: [{ square: 'd3', brush: 'yellow' }],
        sidelines: [
          {
            id: 'pirc-austrian-trap-cxd6',
            kind: 'trap_punish',
            title: 'Castigo a la codicia 7.cxd6?: 7...Cxe4! aprovecha la clavada en c3',
            deviator: 'w',
            triggerSan: 'cxd6',
            replacesMainPly: true,
            verdict: 'mala',
            whyTempting:
              'Comerse un segundo peón parece tentador, pero ignora que el caballo de c3 está clavado al rey en e1 y ya no defiende e4.',
            steps: [
              {
                san: 'Nxe4',
                explanation:
                  '¡7...Cxe4! Aprovechas la clavada sobre c3 para devorar el peón central y amenazar ...Cxc3 ganando pieza o calidad.',
                arrows: [
                  { from: 'e4', to: 'c3', brush: 'red' },
                  { from: 'a5', to: 'c3', brush: 'red' },
                ],
                highlightSquares: [
                  { square: 'e4', brush: 'green' },
                  { square: 'c3', brush: 'red' },
                ],
              },
              {
                san: 'Bd2',
                explanation:
                  'El blanco debe desclavar a la defensiva y ceder la iniciativa.',
                arrows: [{ from: 'd2', to: 'c3', brush: 'yellow' }],
                highlightSquares: [{ square: 'd2', brush: 'yellow' }],
              },
              {
                san: 'Nxd6',
                explanation:
                  'Recuperas el peón con una posición arrolladora, piezas activas y el rey blanco todavía en el centro.',
                arrows: [{ from: 'g7', to: 'c3', brush: 'blue' }],
                highlightSquares: [{ square: 'd6', brush: 'green' }],
              },
            ],
            memoryRule:
              'Con la dama en a5 clavando c3, si el blanco se come d6 responde al instante 7...Cxe4!.',
          },
        ],
      },
      13: {
        narracion:
          '7...Dxc5 recupera el peón y convierte la debilidad de 4.f4 en un problema real: tu dama corta la diagonal a7-g1 e impide el enroque corto blanco de momento.',
        realThreat: 'Impide O-O controlando g1 y prepara ...O-O + ...Cc6.',
        visualArrows: [
          { from: 'c5', to: 'g1', brush: 'red' },
          { from: 'e8', to: 'g8', brush: 'blue' },
        ],
        visualSquares: [
          { square: 'c5', brush: 'green' },
          { square: 'g1', brush: 'red' },
        ],
        zoneSquares: [
          { square: 'd4', tone: 'green' },
          { square: 'e3', tone: 'green' },
          { square: 'f2', tone: 'red' },
          { square: 'g1', tone: 'red' },
        ],
      },
      15: {
        narracion:
          '8...O-O pone a tu rey a salvo bajo el escudo intacto de g7 mientras el rey blanco sigue atascado en e1 por la acción de tu dama en c5. Con ...Cc6 y ...Ag4 tomarás contrajuego excelente.',
        visualArrows: [
          { from: 'b8', to: 'c6', brush: 'blue' },
          { from: 'c8', to: 'g4', brush: 'blue' },
          { from: 'c5', to: 'g1', brush: 'green' },
        ],
        visualSquares: [{ square: 'g8', brush: 'green' }],
        zoneSquares: [
          { square: 'f7', tone: 'green' },
          { square: 'g6', tone: 'green' },
          { square: 'h7', tone: 'green' },
          { square: 'e1', tone: 'red' },
        ],
      },
    },
    planVisuals: {
      structureZones: [
        { square: 'e4', tone: 'yellow' },
        { square: 'f4', tone: 'yellow' },
        { square: 'g1', tone: 'red' },
        { square: 'd6', tone: 'green' },
      ],
      structureHighlights: [
        { square: 'c5', brush: 'green' },
        { square: 'e1', brush: 'red' },
      ],
      structureArrows: [
        { from: 'c5', to: 'g1', brush: 'green' },
        { from: 'e4', to: 'e5', brush: 'yellow' },
      ],
      whiteArrows: [
        { from: 'c1', to: 'e3', brush: 'yellow' },
        { from: 'e1', to: 'g1', brush: 'blue' },
        { from: 'e4', to: 'e5', brush: 'yellow' },
      ],
      whiteHighlights: [
        { square: 'c5', brush: 'red' },
        { square: 'e3', brush: 'yellow' },
      ],
      whiteZones: [
        { square: 'e4', tone: 'yellow' },
        { square: 'f4', tone: 'yellow' },
      ],
      blackArrows: [
        { from: 'b8', to: 'c6', brush: 'green' },
        { from: 'c8', to: 'g4', brush: 'green' },
        { from: 'c5', to: 'a5', brush: 'blue' },
        { from: 'f8', to: 'd8', brush: 'blue' },
      ],
      blackHighlights: [
        { square: 'c5', brush: 'green' },
        { square: 'e1', brush: 'red' },
      ],
      blackZones: [
        { square: 'g6', tone: 'green' },
        { square: 'g1', tone: 'red' },
      ],
      linkedPawnStructureLabel: 'Centro Austriaco mutilado (e4-f4 sin d4, diagonal a7-g1 abierta)',
      rememberSummary:
        'Contra el Austriaco golpea 5...c5! y 6...Da5-Dxc5 para impedir O-O; castiga 5.e5? con 5...dxe5 y 6...Cd5!.',
    },
  },

  // --------------------------------------------------------------------------
  // 2.6 SISTEMA CHINO
  // 1.e4 d6 2.d4 Nf6 3.Nc3 g6 4.Be2 Bg7 5.g4 h6 6.h4 c5 7.d5 e6 8.dxe6 Bxe6
  // --------------------------------------------------------------------------
  'pirc-chinese': {
    plies: {
      8: {
        narracion:
          '5.g4 es el ultra-agresivo Sistema Chino (Ataque Bayoneta): el blanco lanza sus peones del ala de rey desde la jugada 5 para echar a tu caballo. Al hacerlo destruye su propio refugio de enroque corto.',
        realThreat: 'Amenaza 6.g5 desalojando al caballo de f6.',
        visualArrows: [
          { from: 'g4', to: 'g5', brush: 'red' },
          { from: 'h2', to: 'h4', brush: 'yellow' },
        ],
        visualSquares: [{ square: 'g4', brush: 'yellow' }],
        zoneSquares: [
          { square: 'f4', tone: 'red' },
          { square: 'g4', tone: 'yellow' },
          { square: 'g1', tone: 'red' },
        ],
      },
      9: {
        narracion:
          '¡5...h6! Profilaxis impecable que frena 6.g5 (ahora pierde el peón tras ...hxg5) sin comprometer todavía a tu rey en g8. Preparas la respuesta clásica a todo ataque prematuro de flanco: dinamitar el centro.',
        visualArrows: [
          { from: 'h6', to: 'g5', brush: 'green' },
          { from: 'c7', to: 'c5', brush: 'blue' },
        ],
        visualSquares: [
          { square: 'h6', brush: 'green' },
          { square: 'g5', brush: 'green' },
        ],
        sidelines: [
          {
            id: 'pirc-chinese-trap-oo',
            kind: 'trap_avoid',
            title: 'No enroques 5...O-O? en la boca del lobo',
            deviator: 'b',
            triggerSan: 'O-O',
            replacesMainPly: true,
            verdict: 'imprecisa',
            whyTempting:
              'Enrocar por rutina parece natural, pero le regalas al blanco un objetivo perfecto para lanzar g5 y h4-h5 con ganancia de tiempos.',
            steps: [
              {
                san: 'g5',
                explanation:
                  '6.g5 echa a tu caballo defensor de f6 con ganancia de tiempo inmediata.',
                arrows: [{ from: 'g5', to: 'f6', brush: 'red' }],
                highlightSquares: [{ square: 'g5', brush: 'red' }],
              },
              {
                san: 'Nfd7',
                explanation:
                  'El caballo retrocede bloqueando al alfil de c8 mientras la avalancha blanca ya corre hacia tu rey.',
                arrows: [{ from: 'h2', to: 'h4', brush: 'red' }],
                highlightSquares: [{ square: 'd7', brush: 'yellow' }],
              },
              {
                san: 'h4',
                explanation:
                  'Con h4-h5 el blanco abre la columna h directo contra tu enroque antes de que tu contrajuego arranque.',
                arrows: [{ from: 'h4', to: 'h5', brush: 'red' }],
                highlightSquares: [{ square: 'h4', brush: 'red' }],
              },
            ],
            memoryRule:
              'Contra 5.g4 frena primero con 5...h6 y golpea el centro (...c5, ...e6) antes de pensar en enrocar corto.',
          },
        ],
      },
      10: {
        narracion:
          '6.h4 insiste en preparar g5, pero ya ha movido dos peones de su propio enroque corto dejando la casilla g4 sin sostén y a su rey sin ningún flanco cómodo donde esconderse.',
        visualArrows: [{ from: 'g4', to: 'g5', brush: 'yellow' }],
        visualSquares: [{ square: 'h4', brush: 'yellow' }],
      },
      11: {
        narracion:
          '6...c5! Aplica la ley de oro de Steinitz: a un ataque prematuro de flanco se responde rompiendo el centro. Atacas d4 y abres la diagonal para ...Da5 mientras el rey blanco está indefenso en e1.',
        realThreat: 'Ataca el centro d4 aprovechando el retraso de desarrollo blanco.',
        visualArrows: [
          { from: 'c5', to: 'd4', brush: 'red' },
          { from: 'd8', to: 'a5', brush: 'blue' },
        ],
        visualSquares: [
          { square: 'c5', brush: 'green' },
          { square: 'd4', brush: 'red' },
        ],
      },
      12: {
        narracion:
          '7.d5 intenta cerrar el centro para que el ataque de flanco tenga sentido. Abrir el tablero con 7.dxc5? sería suicida porque las piezas negras caerían sobre el rey blanco en e1.',
        visualArrows: [{ from: 'd5', to: 'c6', brush: 'yellow' }],
        visualSquares: [{ square: 'd5', brush: 'yellow' }],
        sidelines: [
          {
            id: 'pirc-chinese-trap-dxc5',
            kind: 'trap_punish',
            title: 'Castigo a 7.dxc5?: 7...Da5! desmantela el centro blanco',
            deviator: 'w',
            triggerSan: 'dxc5',
            replacesMainPly: true,
            verdict: 'mala',
            whyTempting:
              'Ganar el peón de c5 parece castigar tu avance, pero abre líneas directas contra el caballo de c3 y el rey blanco sin enrocar.',
            steps: [
              {
                san: 'Qa5',
                explanation:
                  '¡7...Da5! Clava el caballo de c3, ataca c5 y amenaza ...Cxe4 aprovechando la clavada.',
                arrows: [
                  { from: 'a5', to: 'c5', brush: 'red' },
                  { from: 'a5', to: 'e1', brush: 'yellow' },
                ],
                highlightSquares: [
                  { square: 'a5', brush: 'green' },
                  { square: 'c3', brush: 'red' },
                ],
              },
              {
                san: 'Bd2',
                explanation:
                  'El blanco debe desclavar pasivamente en lugar de seguir atacando.',
                arrows: [{ from: 'd2', to: 'c3', brush: 'yellow' }],
                highlightSquares: [{ square: 'd2', brush: 'yellow' }],
              },
              {
                san: 'Qxc5',
                explanation:
                  'Recuperas el peón con una posición dominante: tu dama, ...Ag7 y ...Cc6 bombardean la desordenada posición blanca.',
                arrows: [{ from: 'b8', to: 'c6', brush: 'blue' }],
                highlightSquares: [{ square: 'c5', brush: 'green' }],
              },
            ],
            memoryRule:
              'Si el blanco cambia 7.dxc5? en el Sistema Chino, clava al instante con 7...Da5!.',
          },
        ],
      },
      13: {
        narracion:
          '¡7...e6! Segundo martillazo central consecutivo: impides que el blanco mantenga el centro cerrado y amenazas abrir la columna e directa sobre el rey de e1.',
        realThreat: 'Ataca d5 y amenaza abrir la columna e contra el rey blanco.',
        visualArrows: [
          { from: 'e6', to: 'd5', brush: 'red' },
          { from: 'c8', to: 'e6', brush: 'blue' },
        ],
        visualSquares: [
          { square: 'e6', brush: 'green' },
          { square: 'd5', brush: 'red' },
        ],
      },
      14: {
        narracion:
          '8.dxe6 libera la presión pero activa gratis tu alfil de casillas claras. Empujar 8.g5 sin atender el centro tampoco salva al blanco porque el tablero estalla con su rey en el medio.',
        visualArrows: [{ from: 'c8', to: 'e6', brush: 'green' }],
        visualSquares: [{ square: 'e6', brush: 'yellow' }],
        sidelines: [
          {
            id: 'pirc-chinese-rival-g5',
            kind: 'rival_alt',
            title: 'Si el blanco insiste con 8.g5: abre las líneas centrales y castiga a Re1',
            deviator: 'w',
            triggerSan: 'g5',
            replacesMainPly: true,
            verdict: 'imprecisa',
            whyTempting:
              'Seguir adelante con el plan del flanco ignorando ...e6 parece valiente, pero deja todas las piezas negras listas para invadir el centro.',
            steps: [
              {
                san: 'hxg5',
                explanation:
                  'Cambias peones abriendo también la columna h contra el flanco de rey blanco.',
                arrows: [{ from: 'h8', to: 'h1', brush: 'green' }],
                highlightSquares: [{ square: 'g5', brush: 'green' }],
              },
              {
                san: 'Bxg5',
                explanation:
                  'El alfil recaptura clavando f6, pero el rey blanco sigue desnudo en e1.',
                arrows: [{ from: 'e6', to: 'd5', brush: 'blue' }],
                highlightSquares: [{ square: 'g5', brush: 'yellow' }],
              },
              {
                san: 'exd5',
                explanation:
                  'Abres la columna e mientras las piezas blancas del flanco de rey están sin desarrollar: tras ...Cc6 y ...Da5 el blanco sufre mucho.',
                arrows: [
                  { from: 'b8', to: 'c6', brush: 'blue' },
                  { from: 'd8', to: 'a5', brush: 'blue' },
                ],
                highlightSquares: [{ square: 'd5', brush: 'green' }],
              },
            ],
            memoryRule:
              'Si el blanco ignora ...e6 y empuja 8.g5, abre la columna h con ...hxg5 y el centro con ...exd5.',
          },
        ],
      },
      15: {
        narracion:
          '8...Axe6 desarrolla con armonía y deja a las Negras incluso mejor: dominas el centro y la gran diagonal, tienes lista la maniobra ...Cc6 y ...d5 (o ...Da5), mientras el rey blanco no tiene refugio seguro en ningún flanco.',
        visualArrows: [
          { from: 'b8', to: 'c6', brush: 'green' },
          { from: 'e6', to: 'g4', brush: 'red' },
          { from: 'd6', to: 'd5', brush: 'blue' },
        ],
        visualSquares: [
          { square: 'e6', brush: 'green' },
          { square: 'g4', brush: 'red' },
        ],
        zoneSquares: [
          { square: 'e1', tone: 'red' },
          { square: 'g4', tone: 'red' },
          { square: 'd5', tone: 'green' },
        ],
      },
    },
    planVisuals: {
      structureZones: [
        { square: 'g4', tone: 'red' },
        { square: 'h4', tone: 'red' },
        { square: 'e1', tone: 'red' },
        { square: 'c5', tone: 'green' },
        { square: 'd6', tone: 'green' },
      ],
      structureHighlights: [
        { square: 'g4', brush: 'red' },
        { square: 'e6', brush: 'green' },
      ],
      structureArrows: [
        { from: 'e6', to: 'g4', brush: 'red' },
        { from: 'd6', to: 'd5', brush: 'green' },
      ],
      whiteArrows: [
        { from: 'g4', to: 'g5', brush: 'yellow' },
        { from: 'g1', to: 'h3', brush: 'blue' },
        { from: 'c1', to: 'f4', brush: 'yellow' },
      ],
      whiteHighlights: [
        { square: 'd6', brush: 'yellow' },
        { square: 'e1', brush: 'red' },
      ],
      whiteZones: [
        { square: 'g4', tone: 'red' },
        { square: 'h4', tone: 'red' },
      ],
      blackArrows: [
        { from: 'b8', to: 'c6', brush: 'green' },
        { from: 'd8', to: 'a5', brush: 'green' },
        { from: 'd6', to: 'd5', brush: 'blue' },
      ],
      blackHighlights: [
        { square: 'g4', brush: 'red' },
        { square: 'e1', brush: 'red' },
      ],
      blackZones: [
        { square: 'd5', tone: 'green' },
        { square: 'e1', tone: 'red' },
      ],
      linkedPawnStructureLabel: 'Ataque de flanco sobreextendido (g4-h4) demolido en el centro',
      rememberSummary:
        'Ante 5.g4 frena con 5...h6 (no ...O-O?) y golpea el centro con 6...c5! y 7...e6! explotando el rey blanco sin refugio.',
    },
  },
};

// ============================================================================
// 3. DEFENSA ESLAVA (D10–D19)
// ============================================================================

export const SLAV_ENRICHMENT: RepertoireEnrichmentMap = {
  // --------------------------------------------------------------------------
  // 3.1 VARIANTE DEL CAMBIO
  // 1.d4 d5 2.c4 c6 3.cxd5 cxd5 4.Nc3 Nf6 5.Nf3 Nc6 6.Bf4 Bf5 7.e3 e6 8.Bb5 Nd7
  // --------------------------------------------------------------------------
  'slav-exchange': {
    plies: {
      3: {
        narracion:
          '2...c6 funda la Defensa Eslava: defiendes el centro d5 con un peón sin encerrar al alfil de c8, a diferencia del Gambito de Dama Declinado (2...e6). Esta libertad del alfil de casillas claras define toda la apertura.',
        visualArrows: [
          { from: 'c6', to: 'd5', brush: 'green' },
          { from: 'c8', to: 'f5', brush: 'blue' },
        ],
        visualSquares: [{ square: 'c6', brush: 'green' }],
      },
      5: {
        narracion:
          '3...cxd5 mantiene la simetría central y te regala de golpe la casilla ideal c6 para tu caballo de dama. Aunque la Variante del Cambio busca tablas cómodas para el blanco, debes vigilar el truco Ab5-Ce5.',
        visualArrows: [
          { from: 'b8', to: 'c6', brush: 'blue' },
          { from: 'a8', to: 'c8', brush: 'blue' },
        ],
        visualSquares: [{ square: 'd5', brush: 'green' }],
      },
      9: {
        narracion:
          '5...Cc6 desarrolla con máxima armonía dominando e5 y d4. Tu ventaja respecto a una Francesa o un Gambito Declinado es evidente: tus dos caballos salen a sus casillas naturales sin estorbar a nadie.',
        visualArrows: [
          { from: 'c6', to: 'd4', brush: 'green' },
          { from: 'c6', to: 'e5', brush: 'green' },
        ],
        visualSquares: [{ square: 'c6', brush: 'green' }],
      },
      11: {
        narracion:
          '6...Af5 cumple la regla de oro de la Eslava: sacar el alfil de casillas claras ANTES de cerrar con ...e6. Controlas la diagonal b1-h7 y frenas el cómodo Ad3 blanco.',
        visualArrows: [
          { from: 'f5', to: 'b1', brush: 'green' },
          { from: 'e7', to: 'e6', brush: 'blue' },
        ],
        visualSquares: [{ square: 'f5', brush: 'green' }],
        sidelines: [
          {
            id: 'slav-exchange-avoid-e6-early',
            kind: 'trap_avoid',
            title: 'No encierres tu alfil: 6...e6? cede iniciativa posicional gratis',
            deviator: 'b',
            triggerSan: 'e6',
            replacesMainPly: true,
            verdict: 'imprecisa',
            whyTempting:
              'Cerrar rápido con ...e6 parece prudente, pero renuncia al sentido principal de la Eslava y deja al alfil de c8 pasivo tras tus propios peones.',
            steps: [
              {
                san: 'e3',
                explanation:
                  'Las Blancas desarrollan su alfil de f1 con comodidad mientras el tuyo quedó atrapado en c8.',
                arrows: [{ from: 'f1', to: 'd3', brush: 'yellow' }],
                highlightSquares: [{ square: 'c8', brush: 'red' }],
              },
              {
                san: 'Bd6',
                explanation:
                  'Intentas cambiar el activo alfil blanco de f4, pero ya perdiste armonía en el flanco de dama.',
                arrows: [{ from: 'd6', to: 'f4', brush: 'yellow' }],
                highlightSquares: [{ square: 'd6', brush: 'yellow' }],
              },
              {
                san: 'Bxd6',
                explanation:
                  'Tras 8.Axd6 Dxd6 9.Ad3 O-O 10.O-O las Blancas presionan sin riesgos en la columna c.',
                arrows: [{ from: 'a1', to: 'c1', brush: 'blue' }],
                highlightSquares: [{ square: 'd6', brush: 'yellow' }],
              },
            ],
            memoryRule:
              'En la Eslava del Cambio saca SIEMPRE 6...Af5 antes de jugar 7...e6.',
          },
        ],
      },
      13: {
        narracion:
          '7...e6 ahora sí es perfecta: apunta a d5, protege f7 y abre paso a ...Ae7 o ...Ab4 para enrocar pronto con el rey completamente seguro.',
        visualArrows: [
          { from: 'e6', to: 'd5', brush: 'green' },
          { from: 'f8', to: 'e7', brush: 'blue' },
        ],
        visualSquares: [{ square: 'e6', brush: 'green' }],
      },
      14: {
        narracion:
          '8.Ab5 es la única jugada con veneno de la Variante del Cambio: clava al caballo de c6 y prepara Ce5 para multiplicar el ataque sobre c6. Por eso tu respuesta siguiente debe ser exacta.',
        realThreat: 'Clava al caballo de c6 y amenaza 9.Ce5 ganando presión táctica.',
        visualArrows: [
          { from: 'b5', to: 'e8', brush: 'red' },
          { from: 'f3', to: 'e5', brush: 'yellow' },
        ],
        visualSquares: [
          { square: 'b5', brush: 'yellow' },
          { square: 'c6', brush: 'red' },
        ],
        sidelines: [
          {
            id: 'slav-exchange-rival-qb3',
            kind: 'rival_alt',
            title: 'Si el rival presiona b7 con 8.Db3: responde 8...Ab4!',
            deviator: 'w',
            triggerSan: 'Qb3',
            replacesMainPly: true,
            verdict: 'buena',
            whyTempting:
              'Atacar b7 con 8.Db3 es muy popular en partidas de club esperando que juegues la pasiva 8...Db6.',
            steps: [
              {
                san: 'Bb4',
                explanation:
                  '¡8...Ab4! Ignoras b7 tácticamente (si 9.Dxb7?? O-O y ...Tc8 castigan a la dama blanca) y clavas c3.',
                arrows: [
                  { from: 'b4', to: 'c3', brush: 'green' },
                  { from: 'e8', to: 'g8', brush: 'blue' },
                ],
                highlightSquares: [{ square: 'b4', brush: 'green' }],
              },
              {
                san: 'Bb5',
                explanation:
                  'El blanco responde con simetría clavando también en c6.',
                arrows: [{ from: 'b5', to: 'c6', brush: 'yellow' }],
                highlightSquares: [{ square: 'b5', brush: 'yellow' }],
              },
              {
                san: 'O-O',
                explanation:
                  'Enrocas con total seguridad; tras 10.O-O De7 o 10...Tc8 las Negras están igualadas y activas.',
                arrows: [{ from: 'a8', to: 'c8', brush: 'blue' }],
                highlightSquares: [{ square: 'g8', brush: 'green' }],
              },
            ],
            memoryRule:
              'Ante 8.Db3 en la Eslava del Cambio, responde activo con 8...Ab4! y enroca rápido.',
          },
        ],
      },
      15: {
        narracion:
          '¡8...Cd7! Profilaxis de Gran Maestro: rompes de raíz la clavada blanca sobre c6 al defender e5 y evitar Ce5, mientras despejas ...Ae7, ...O-O y ...Tc8 con igualdad absoluta.',
        visualArrows: [
          { from: 'd7', to: 'e5', brush: 'green' },
          { from: 'f8', to: 'e7', brush: 'blue' },
          { from: 'a8', to: 'c8', brush: 'blue' },
        ],
        visualSquares: [
          { square: 'd7', brush: 'green' },
          { square: 'e5', brush: 'green' },
        ],
        sidelines: [
          {
            id: 'slav-exchange-trap-bb4',
            kind: 'trap_avoid',
            title: 'Error de simetría: 8...Ab4? permite el golpe 9.Ce5!',
            deviator: 'b',
            triggerSan: 'Bb4',
            replacesMainPly: true,
            verdict: 'imprecisa',
            whyTempting:
              'Copiar al rival sacando el alfil a b4 parece mantener la simetría, pero las Blancas juegan primero y golpean tu caballo clavado en c6.',
            steps: [
              {
                san: 'Ne5',
                explanation:
                  '¡9.Ce5! Ataca dos veces al caballo clavado de c6 (con Ab5 y Ce5) aprovechando que tu rey sigue en e8.',
                arrows: [
                  { from: 'e5', to: 'c6', brush: 'red' },
                  { from: 'b5', to: 'c6', brush: 'red' },
                ],
                highlightSquares: [
                  { square: 'e5', brush: 'red' },
                  { square: 'c6', brush: 'red' },
                ],
              },
              {
                san: 'Rc8',
                explanation:
                  'Te ves forzado a defender c6 pasivamente con la torre.',
                arrows: [{ from: 'c8', to: 'c6', brush: 'yellow' }],
                highlightSquares: [{ square: 'c8', brush: 'yellow' }],
              },
              {
                san: 'Qa4',
                explanation:
                  '10.Da4! ataca a la vez el alfil de b4, el caballo de c6 y el peón de a7: tu posición sufre serias pérdidas.',
                arrows: [
                  { from: 'a4', to: 'b4', brush: 'red' },
                  { from: 'a4', to: 'c6', brush: 'red' },
                  { from: 'a4', to: 'a7', brush: 'red' },
                ],
                highlightSquares: [{ square: 'a4', brush: 'red' }],
              },
            ],
            memoryRule:
              'Ante 8.Ab5 en la Eslava del Cambio, NO imites con 8...Ab4?: juega 8...Cd7! frenando 9.Ce5.',
          },
        ],
      },
    },
    planVisuals: {
      structureZones: [
        { square: 'c1', tone: 'blue' },
        { square: 'c8', tone: 'blue' },
        { square: 'd4', tone: 'yellow' },
        { square: 'd5', tone: 'green' },
      ],
      structureHighlights: [
        { square: 'e5', brush: 'green' },
        { square: 'c6', brush: 'yellow' },
      ],
      structureArrows: [
        { from: 'd7', to: 'e5', brush: 'green' },
        { from: 'a8', to: 'c8', brush: 'blue' },
      ],
      whiteArrows: [
        { from: 'e1', to: 'g1', brush: 'yellow' },
        { from: 'a1', to: 'c1', brush: 'yellow' },
        { from: 'd1', to: 'a4', brush: 'blue' },
      ],
      whiteHighlights: [
        { square: 'c6', brush: 'red' },
        { square: 'e5', brush: 'yellow' },
      ],
      whiteZones: [
        { square: 'c1', tone: 'yellow' },
        { square: 'd4', tone: 'yellow' },
      ],
      blackArrows: [
        { from: 'f8', to: 'e7', brush: 'green' },
        { from: 'a8', to: 'c8', brush: 'green' },
        { from: 'e8', to: 'g8', brush: 'blue' },
      ],
      blackHighlights: [
        { square: 'f5', brush: 'green' },
        { square: 'e5', brush: 'green' },
      ],
      blackZones: [
        { square: 'c8', tone: 'green' },
        { square: 'd5', tone: 'green' },
      ],
      linkedPawnStructureLabel: 'Estructura simétrica de columna c abierta (d4 vs d5)',
      rememberSummary:
        'Saca 6...Af5 antes de 7...e6, y ante 8.Ab5 frena SIEMPRE 9.Ce5 con la profilaxis exacta 8...Cd7!.',
    },
  },

  // --------------------------------------------------------------------------
  // 3.2 ESLAVA CLÁSICA
  // 1.d4 d5 2.c4 c6 3.Nf3 Nf6 4.Nc3 dxc4 5.a4 Bf5 6.e3 e6 7.Bxc4 Bb4 8.O-O O-O
  // --------------------------------------------------------------------------
  'slav-classical': {
    plies: {
      7: {
        narracion:
          '¡4...dxc4! El momento exacto para capturar: solo cuando ya liquidaste la tensión de d5 puedes sacar tu alfil a f5 sin temer el doble golpe cxd5 + Db3 sobre b7 y d5.',
        visualArrows: [
          { from: 'b7', to: 'b5', brush: 'blue' },
          { from: 'c8', to: 'f5', brush: 'blue' },
        ],
        visualSquares: [{ square: 'c4', brush: 'green' }],
        sidelines: [
          {
            id: 'slav-classical-trap-bf5-early',
            kind: 'trap_avoid',
            title: 'Trampa clásica de la Eslava: 4...Af5? sin capturar antes pierde ante Db3!',
            deviator: 'b',
            triggerSan: 'Bf5',
            replacesMainPly: true,
            verdict: 'mala',
            whyTempting:
              'Sacar el alfil a f5 cuanto antes parece seguir la regla de la Eslava, pero al abandonar b7 mientras d5 sigue en tensión, 5.cxd5 y 6.Db3 ganan material.',
            steps: [
              {
                san: 'cxd5',
                explanation:
                  'Las Blancas liquidan la base c6 para dejar al peón de d5 expuesto al ataque conjunto de Cc3 y Db3.',
                arrows: [{ from: 'd1', to: 'b3', brush: 'red' }],
                highlightSquares: [{ square: 'd5', brush: 'red' }],
              },
              {
                san: 'cxd5',
                explanation:
                  'Recapturas forzado (5...Cxd5 6.Cd2 y 7.e4 le regalan el centro entero al blanco).',
                arrows: [{ from: 'd1', to: 'b3', brush: 'red' }],
                highlightSquares: [{ square: 'd5', brush: 'yellow' }],
              },
              {
                san: 'Qb3',
                explanation:
                  '¡6.Db3! Ataque doble demoledor sobre el peón indefenso de b7 y el punto central d5.',
                arrows: [
                  { from: 'b3', to: 'b7', brush: 'red' },
                  { from: 'b3', to: 'd5', brush: 'red' },
                ],
                highlightSquares: [
                  { square: 'b7', brush: 'red' },
                  { square: 'd5', brush: 'red' },
                ],
              },
              {
                san: 'Qb6',
                explanation:
                  'Si defiendes ambos con 6...Db6, 7.Cxd5 Cxd5 8.Dxd5 gana un peón central limpio atacando además tu alfil de f5.',
                arrows: [{ from: 'c3', to: 'd5', brush: 'red' }],
                highlightSquares: [{ square: 'd5', brush: 'red' }],
              },
            ],
            memoryRule:
              'En la Eslava Clásica captura PRIMERO 4...dxc4 y SOLO DESPUÉS saca el alfil con 5...Af5.',
          },
        ],
      },
      8: {
        narracion:
          '5.a4 es la profilaxis obligada del blanco para frenar ...b5 y poder recuperar c4 con limpieza. Su pequeña concesión: debilita la casilla b4, que tu alfil de f8 ocupará pronto.',
        visualArrows: [{ from: 'a4', to: 'b5', brush: 'yellow' }],
        visualSquares: [
          { square: 'a4', brush: 'yellow' },
          { square: 'b4', brush: 'green' },
        ],
      },
      9: {
        narracion:
          '5...Af5! Ahora sí es impecable: el alfil sale fuera de la cadena controlando la casilla estratégica e4. Nunca intentes aferrarte al peón de c4 con 5...b5? tras 5.a4.',
        visualArrows: [
          { from: 'f5', to: 'e4', brush: 'green' },
          { from: 'f5', to: 'b1', brush: 'green' },
        ],
        visualSquares: [
          { square: 'f5', brush: 'green' },
          { square: 'e4', brush: 'green' },
        ],
        sidelines: [
          {
            id: 'slav-classical-trap-b5-greed',
            kind: 'trap_avoid',
            title: 'No defiendas c4 tras 5.a4: 5...b5? destroza tu flanco de dama',
            deviator: 'b',
            triggerSan: 'b5',
            replacesMainPly: true,
            verdict: 'mala',
            whyTempting:
              'Aferrarte al peón extra con ...b5 parece posible porque c6 lo apoya, pero tras axb5 y Cxb5 tu estructura desaparece.',
            steps: [
              {
                san: 'axb5',
                explanation:
                  'Las Blancas rompen tu cadena abriendo la columna a para su torre.',
                arrows: [{ from: 'a1', to: 'a8', brush: 'red' }],
                highlightSquares: [{ square: 'b5', brush: 'red' }],
              },
              {
                san: 'cxb5',
                explanation:
                  'Si recapturas en b5, tu caballo ni tus piezas pueden defender el peón adelantado.',
                arrows: [{ from: 'c3', to: 'b5', brush: 'red' }],
                highlightSquares: [{ square: 'b5', brush: 'red' }],
              },
              {
                san: 'Nxb5',
                explanation:
                  'Las Blancas recuperan el peón con amenaza sobre a7 y c4, dejando tu ala de dama en ruinas y tu rey sin desarrollo.',
                arrows: [
                  { from: 'b5', to: 'a7', brush: 'red' },
                  { from: 'f1', to: 'c4', brush: 'yellow' },
                ],
                highlightSquares: [{ square: 'b5', brush: 'red' }],
              },
            ],
            memoryRule:
              'Cuando el blanco frena con 5.a4, devuelve el peón de c4 de buen grado y desarrolla 5...Af5!.',
          },
        ],
      },
      10: {
        narracion:
          '6.e3 es la línea clásica sólida: prepara Axc4 sin complicaciones. Si el blanco busca el camino táctico agresivo, elegirá el Ataque Krause con 6.Ce5.',
        visualArrows: [{ from: 'f1', to: 'c4', brush: 'yellow' }],
        visualSquares: [{ square: 'e3', brush: 'yellow' }],
        sidelines: [
          {
            id: 'slav-classical-rival-ne5',
            kind: 'rival_alt',
            title: 'Desvío agudo rival: 6.Ce5 (Ataque Krause) busca f3 y e4',
            deviator: 'w',
            triggerSan: 'Ne5',
            replacesMainPly: true,
            verdict: 'buena',
            whyTempting:
              '6.Ce5 despeja f3-e4 para levantar un centro masivo y castigar la salida temprana del alfil a f5.',
            steps: [
              {
                san: 'e6',
                explanation:
                  'Aseguras el desarrollo del alfil de f8 hacia b4 para clavar c3.',
                arrows: [{ from: 'f8', to: 'b4', brush: 'blue' }],
                highlightSquares: [{ square: 'e6', brush: 'green' }],
              },
              {
                san: 'f3',
                explanation:
                  'El blanco prepara el empuje central e4, pero debilita la diagonal e1-h4.',
                arrows: [{ from: 'e2', to: 'e4', brush: 'yellow' }],
                highlightSquares: [{ square: 'f3', brush: 'yellow' }],
              },
              {
                san: 'Bb4',
                explanation:
                  'Clavas c3 y preparas el sacrificio táctico ...Axe4! si avanzan 8.e4 (estudiado a fondo en la Eslava Moderna).',
                arrows: [
                  { from: 'b4', to: 'c3', brush: 'green' },
                  { from: 'f5', to: 'e4', brush: 'red' },
                ],
                highlightSquares: [{ square: 'b4', brush: 'green' }],
              },
            ],
            memoryRule:
              'Ante 6.Ce5 responde 6...e6 y 7...Ab4, listo para golpear con ...Axe4! si empujan 8.e4.',
            transposesToLineId: 'slav-modern',
          },
        ],
      },
      11: {
        narracion:
          '6...e6 construye el muro compacto c6-e6 una vez que el alfil ya está fuera en f5. Protege d5/f7 y abre la salida activa del segundo alfil hacia b4.',
        visualArrows: [{ from: 'f8', to: 'b4', brush: 'blue' }],
        visualSquares: [{ square: 'e6', brush: 'green' }],
      },
      13: {
        narracion:
          '7...Ab4 explota la casilla debilitada por 5.a4 y clava al caballo de c3, impidiendo que las Blancas lancen e4 cómodamente mientras preparas un enroque corto rapidísimo.',
        realThreat: 'Clava al caballo de c3 para frenar la ruptura blanca e4.',
        visualArrows: [
          { from: 'b4', to: 'c3', brush: 'green' },
          { from: 'f5', to: 'e4', brush: 'green' },
        ],
        visualSquares: [
          { square: 'b4', brush: 'green' },
          { square: 'e4', brush: 'green' },
        ],
      },
      15: {
        narracion:
          '8...O-O resguarda a tu rey tras un escudo limpio y sin debilidades (f7-g7-h7 + Cf6). Ahora el plan negro es clarísimo: ...Cbd7, ...De7 y romper en el momento oportuno con ...c5 o ...e5.',
        visualArrows: [
          { from: 'b8', to: 'd7', brush: 'blue' },
          { from: 'c6', to: 'c5', brush: 'blue' },
          { from: 'e6', to: 'e5', brush: 'blue' },
        ],
        visualSquares: [{ square: 'g8', brush: 'green' }],
        zoneSquares: [
          { square: 'f7', tone: 'green' },
          { square: 'g7', tone: 'green' },
          { square: 'h7', tone: 'green' },
        ],
      },
    },
    planVisuals: {
      structureZones: [
        { square: 'c6', tone: 'green' },
        { square: 'e6', tone: 'green' },
        { square: 'd4', tone: 'yellow' },
        { square: 'e3', tone: 'yellow' },
      ],
      structureHighlights: [
        { square: 'e4', brush: 'green' },
        { square: 'f5', brush: 'green' },
      ],
      structureArrows: [
        { from: 'f5', to: 'e4', brush: 'green' },
        { from: 'c6', to: 'c5', brush: 'blue' },
      ],
      whiteArrows: [
        { from: 'd1', to: 'e2', brush: 'yellow' },
        { from: 'e3', to: 'e4', brush: 'yellow' },
        { from: 'f1', to: 'd1', brush: 'blue' },
      ],
      whiteHighlights: [
        { square: 'e4', brush: 'yellow' },
        { square: 'd4', brush: 'yellow' },
      ],
      whiteZones: [
        { square: 'd4', tone: 'yellow' },
        { square: 'e4', tone: 'yellow' },
      ],
      blackArrows: [
        { from: 'b8', to: 'd7', brush: 'green' },
        { from: 'd8', to: 'e7', brush: 'blue' },
        { from: 'c6', to: 'c5', brush: 'green' },
      ],
      blackHighlights: [
        { square: 'e4', brush: 'green' },
        { square: 'f5', brush: 'green' },
      ],
      blackZones: [
        { square: 'c6', tone: 'green' },
        { square: 'e6', tone: 'green' },
      ],
      linkedPawnStructureLabel: 'Muralla Eslava Clásica (c6-e6 vs centro d4-e3)',
      rememberSummary:
        'Captura 4...dxc4 ANTES de sacar 5...Af5 (evitas Db3!), ignora ...b5 tras 5.a4, clava con 7...Ab4 y rompe luego con ...c5 o ...e5.',
    },
  },

  // --------------------------------------------------------------------------
  // 3.3 SISTEMA CHEBANENKO
  // 1.d4 d5 2.c4 c6 3.Nf3 Nf6 4.Nc3 a6 5.e3 b5 6.b3 Bg4 7.Be2 e6 8.O-O Nbd7
  // --------------------------------------------------------------------------
  'slav-chebanenko': {
    plies: {
      7: {
        narracion:
          '4...a6 es la firma camaleónica del Sistema Chebanenko: mantiene la tensión en d5, cubre b5 y amenaza seriamente jugar ...dxc4 seguido de ...b5 conservando el peón de más.',
        realThreat: 'Amenaza 5...dxc4 seguido de 6...b5 aferrándose al peón extra.',
        visualArrows: [
          { from: 'a6', to: 'b5', brush: 'green' },
          { from: 'd5', to: 'c4', brush: 'blue' },
        ],
        visualSquares: [
          { square: 'a6', brush: 'green' },
          { square: 'b5', brush: 'green' },
        ],
      },
      8: {
        narracion:
          '5.e3 es el enfoque sólido de las Blancas: defiende c4 con el alfil para que ...dxc4 no gane material. Si las Blancas prefieren ganar espacio cerrando con 5.c5, tu contrajuego pasa por ...Cbd7 y ...e5.',
        visualArrows: [{ from: 'f1', to: 'c4', brush: 'yellow' }],
        visualSquares: [{ square: 'e3', brush: 'yellow' }],
        sidelines: [
          {
            id: 'slav-chebanenko-rival-c5',
            kind: 'rival_alt',
            title: 'Desvío rival: 5.c5 cierra el flanco de dama y te invita a preparar ...e5',
            deviator: 'w',
            triggerSan: 'c5',
            replacesMainPly: true,
            verdict: 'buena',
            whyTempting:
              'Cerrar con 5.c5 busca ahogar tu ala de dama y dejar a6 sin sentido, pero cede por completo la presión sobre d5.',
            steps: [
              {
                san: 'Nbd7',
                explanation:
                  'Apoyas de inmediato la futura ruptura liberadora ...e5.',
                arrows: [{ from: 'e7', to: 'e5', brush: 'blue' }],
                highlightSquares: [{ square: 'd7', brush: 'green' }],
              },
              {
                san: 'Bf4',
                explanation:
                  'Las Blancas intentan vigilar e5 con el alfil de casillas oscuras.',
                arrows: [{ from: 'f4', to: 'e5', brush: 'yellow' }],
                highlightSquares: [{ square: 'f4', brush: 'yellow' }],
              },
              {
                san: 'g6',
                explanation:
                  'Preparas ...Ag7, ...O-O y ...Ch5 o ...e5: como no hay presión sobre d5, tu plan central fluye con total comodidad.',
                arrows: [
                  { from: 'f8', to: 'g7', brush: 'blue' },
                  { from: 'f6', to: 'h5', brush: 'blue' },
                ],
                highlightSquares: [{ square: 'g6', brush: 'green' }],
              },
            ],
            memoryRule:
              'Si el blanco cierra con 5.c5 contra la Chebanenko, prepara ...Cbd7, ...g6-...Ag7 y la ruptura ...e5.',
          },
        ],
      },
      9: {
        narracion:
          '5...b5 toma espacio de golpe en el flanco de dama y cuestiona la estabilidad del peón blanco de c4. Obligas al blanco a definir ya su estructura en el ala de dama.',
        realThreat: 'Presiona c4 y amenaza ...b4 si las piezas blancas no se coordinan.',
        visualArrows: [
          { from: 'b5', to: 'c4', brush: 'red' },
          { from: 'c8', to: 'g4', brush: 'blue' },
        ],
        visualSquares: [{ square: 'b5', brush: 'green' }],
      },
      10: {
        narracion:
          '6.b3 sostiene c4 y evita doblar peones o ceder espacio. Tanto cerrar con 6.c5 como cambiar 6.cxb5 te dan contrajuego inmediato y cristalino.',
        visualArrows: [{ from: 'b3', to: 'c4', brush: 'yellow' }],
        visualSquares: [{ square: 'b3', brush: 'yellow' }],
        sidelines: [
          {
            id: 'slav-chebanenko-rival-c5-late',
            kind: 'rival_alt',
            title: 'Si el blanco empuja 6.c5 tras 5...b5: dinamita el centro con ...e5!',
            deviator: 'w',
            triggerSan: 'c5',
            replacesMainPly: true,
            verdict: 'buena',
            whyTempting:
              'Cerrar ahora el flanco busca fijar tu estructura, pero deja a las Negras libres para golpear el centro sin contratiempos.',
            steps: [
              {
                san: 'Nbd7',
                explanation:
                  'Preparas la ruptura temática ...e5 en la jugada siguiente.',
                arrows: [{ from: 'e7', to: 'e5', brush: 'blue' }],
                highlightSquares: [{ square: 'd7', brush: 'green' }],
              },
              {
                san: 'Bd3',
                explanation:
                  'El blanco desarrolla mirando e4, pero ya no puede frenar tu contrajuego central.',
                arrows: [{ from: 'd3', to: 'e4', brush: 'yellow' }],
                highlightSquares: [{ square: 'd3', brush: 'yellow' }],
              },
              {
                san: 'e5',
                explanation:
                  '¡7...e5! Amenaza el tenedor ...e4 sobre el alfil y el caballo, abriendo la posición con gran actividad negra.',
                arrows: [
                  { from: 'e5', to: 'd4', brush: 'red' },
                  { from: 'e5', to: 'e4', brush: 'green' },
                ],
                highlightSquares: [{ square: 'e5', brush: 'green' }],
              },
            ],
            memoryRule:
              'Cuando el blanco cierra con c5 tras ...b5, golpea al instante con ...Cbd7 y ...e5!.',
          },
          {
            id: 'slav-chebanenko-trap-cxb5',
            kind: 'trap_punish',
            title: 'Si el blanco cambia 6.cxb5: 6...axb5 te regala la columna a',
            deviator: 'w',
            triggerSan: 'cxb5',
            replacesMainPly: true,
            verdict: 'imprecisa',
            whyTempting:
              'Liquidar la tensión de inmediato parece simple, pero activa tu torre de a8 gratis manteniendo intacto el sólido muro c6-d5.',
            steps: [
              {
                san: 'axb5',
                explanation:
                  'Recapturas abriendo la columna a para tu torre y conservando el peón de c6 defendiendo d5.',
                arrows: [{ from: 'a8', to: 'a2', brush: 'green' }],
                highlightSquares: [{ square: 'b5', brush: 'green' }],
              },
              {
                san: 'Bd3',
                explanation:
                  'El blanco desarrolla normal, pero tu desarrollo es comodísimo.',
                arrows: [{ from: 'c8', to: 'g4', brush: 'blue' }],
                highlightSquares: [{ square: 'd3', brush: 'yellow' }],
              },
              {
                san: 'Bg4',
                explanation:
                  'Sacas el alfil fuera de la cadena antes de ...e6 con excelente actividad en el ala de dama y el centro.',
                arrows: [{ from: 'g4', to: 'f3', brush: 'green' }],
                highlightSquares: [{ square: 'g4', brush: 'green' }],
              },
            ],
            memoryRule:
              'Ante 6.cxb5 retoma 6...axb5 para activar la torre de a8 sin romper tu muralla c6-d5.',
          },
        ],
      },
      11: {
        narracion:
          '6...Ag4 saca tu alfil de casillas claras fuera de la cadena antes de cerrar con ...e6 y clava al caballo de f3, presionando indirectamente el centro d4.',
        realThreat: 'Clava al caballo de f3 y prepara ...e6 sin encerrar el alfil.',
        visualArrows: [
          { from: 'g4', to: 'f3', brush: 'red' },
          { from: 'e7', to: 'e6', brush: 'blue' },
        ],
        visualSquares: [{ square: 'g4', brush: 'green' }],
      },
      13: {
        narracion:
          '7...e6 solidifica d5 y despeja el desarrollo del alfil de f8 hacia d6 o e7 para completar un enroque corto seguro y sin agujeros.',
        visualArrows: [
          { from: 'e6', to: 'd5', brush: 'green' },
          { from: 'f8', to: 'd6', brush: 'blue' },
        ],
        visualSquares: [{ square: 'e6', brush: 'green' }],
      },
      15: {
        narracion:
          '8...Cbd7 coordina el caballo apoyando las dos rupturas clave (...c5 y ...e5) sin estorbar a tu estructura. Tras ...Ad6 y ...O-O tendrás una posición sólida, elástica y muy dinámica.',
        visualArrows: [
          { from: 'f8', to: 'd6', brush: 'green' },
          { from: 'c6', to: 'c5', brush: 'blue' },
          { from: 'e6', to: 'e5', brush: 'blue' },
        ],
        visualSquares: [{ square: 'd7', brush: 'green' }],
        zoneSquares: [
          { square: 'a6', tone: 'green' },
          { square: 'b5', tone: 'green' },
          { square: 'c6', tone: 'green' },
        ],
      },
    },
    planVisuals: {
      structureZones: [
        { square: 'a6', tone: 'green' },
        { square: 'b5', tone: 'green' },
        { square: 'c6', tone: 'green' },
        { square: 'd5', tone: 'green' },
        { square: 'c4', tone: 'yellow' },
        { square: 'd4', tone: 'yellow' },
      ],
      structureHighlights: [
        { square: 'b5', brush: 'green' },
        { square: 'c4', brush: 'red' },
      ],
      structureArrows: [
        { from: 'b5', to: 'c4', brush: 'green' },
        { from: 'c6', to: 'c5', brush: 'blue' },
      ],
      whiteArrows: [
        { from: 'c1', to: 'b2', brush: 'yellow' },
        { from: 'a2', to: 'a4', brush: 'blue' },
        { from: 'f3', to: 'e5', brush: 'yellow' },
      ],
      whiteHighlights: [
        { square: 'b5', brush: 'red' },
        { square: 'e5', brush: 'yellow' },
      ],
      whiteZones: [
        { square: 'c4', tone: 'yellow' },
        { square: 'd4', tone: 'yellow' },
      ],
      blackArrows: [
        { from: 'f8', to: 'd6', brush: 'green' },
        { from: 'c6', to: 'c5', brush: 'green' },
        { from: 'e6', to: 'e5', brush: 'blue' },
      ],
      blackHighlights: [
        { square: 'b5', brush: 'green' },
        { square: 'g4', brush: 'green' },
      ],
      blackZones: [
        { square: 'a6', tone: 'green' },
        { square: 'b5', tone: 'green' },
      ],
      linkedPawnStructureLabel: 'Frente camaleón Chebanenko (a6-b5-c6-d5 vs b3-c4-d4)',
      rememberSummary:
        '4...a6 y 5...b5 ganan espacio en el ala de dama; saca 6...Ag4 antes de ...e6, y si cierran con c5 responde siempre ...Cbd7 + ...e5!.',
    },
  },

  // --------------------------------------------------------------------------
  // 3.4 SEMIESLAVA MERANO
  // 1.d4 d5 2.c4 c6 3.Nf3 Nf6 4.Nc3 e6 5.e3 Nbd7 6.Bd3 dxc4 7.Bxc4 b5 8.Bd3 Bb7 9.O-O a6
  // --------------------------------------------------------------------------
  'slav-meran': {
    plies: {
      7: {
        narracion:
          '4...e6 construye el sólido triángulo Semieslavo (c6-d5-e6). Aceptas encerrar temporalmente al alfil de c8 porque planeas liberarlo con explosiva ganancia de tiempos mediante ...dxc4, ...b5 y ...Ab7.',
        visualArrows: [
          { from: 'e6', to: 'd5', brush: 'green' },
          { from: 'b8', to: 'd7', brush: 'blue' },
        ],
        visualSquares: [{ square: 'e6', brush: 'green' }],
        zoneSquares: [
          { square: 'c6', tone: 'green' },
          { square: 'd5', tone: 'green' },
          { square: 'e6', tone: 'green' },
        ],
      },
      9: {
        narracion:
          '5...Cbd7 desarrolla controlando e5 y c5, manteniendo intacta la tensión central hasta que el alfil blanco de f1 se comprometa en d3.',
        visualArrows: [
          { from: 'd7', to: 'e5', brush: 'green' },
          { from: 'd5', to: 'c4', brush: 'blue' },
        ],
        visualSquares: [{ square: 'd7', brush: 'green' }],
      },
      11: {
        narracion:
          '¡6...dxc4! El golpe exacto de la Merano: esperaste justo a que el blanco moviera 6.Ad3 para obligarlo a mover ese mismo alfil dos veces seguidas mientras tú lanzas 7...b5 con ganancia de tiempo.',
        realThreat: 'Fuerza 7.Axc4 para ganar un tiempo inmediato con 7...b5.',
        visualArrows: [
          { from: 'b7', to: 'b5', brush: 'green' },
          { from: 'd3', to: 'c4', brush: 'yellow' },
        ],
        visualSquares: [{ square: 'c4', brush: 'green' }],
        sidelines: [
          {
            id: 'slav-meran-avoid-bd6',
            kind: 'own_alt',
            title: 'Alternativa pasiva: 6...Ad6 cede la iniciativa central tras 8.e4',
            deviator: 'b',
            triggerSan: 'Bd6',
            replacesMainPly: true,
            verdict: 'imprecisa',
            whyTempting:
              'Desarrollar rápido el alfil y enrocar parece seguro, pero sin 6...dxc4 permites al blanco preparar e4 con comodidad.',
            steps: [
              {
                san: 'O-O',
                explanation:
                  'Las Blancas enrocan listas para romper con e4 en cuanto tú no presiones el centro.',
                arrows: [{ from: 'e3', to: 'e4', brush: 'yellow' }],
                highlightSquares: [{ square: 'g1', brush: 'yellow' }],
              },
              {
                san: 'O-O',
                explanation:
                  'Tu rey está a salvo, pero el alfil de c8 sigue sin salida clara.',
                arrows: [{ from: 'e3', to: 'e4', brush: 'red' }],
                highlightSquares: [{ square: 'c8', brush: 'red' }],
              },
              {
                san: 'e4',
                explanation:
                  '8.e4! amenaza el tenedor e5 y deja a las Blancas con ventaja espacial cómoda.',
                arrows: [{ from: 'e4', to: 'e5', brush: 'red' }],
                highlightSquares: [{ square: 'e4', brush: 'red' }],
              },
            ],
            memoryRule:
              'En la Semieslava Merano, en cuanto el blanco juegue 6.Ad3 captura al instante 6...dxc4! y empuja 7...b5.',
          },
        ],
      },
      13: {
        narracion:
          '7...b5 ataca el alfil blanco con ganancia de tiempo, conquista terreno en el flanco de dama y abre la gran diagonal a8-h1 para transformar tu alfil malo de c8 en un cañón en b7.',
        realThreat: 'Expulsa al alfil blanco de c4 y despeja b7.',
        visualArrows: [
          { from: 'b5', to: 'c4', brush: 'red' },
          { from: 'c8', to: 'b7', brush: 'blue' },
        ],
        visualSquares: [{ square: 'b5', brush: 'green' }],
      },
      14: {
        narracion:
          '8.Ad3 conserva el alfil apuntando al centro e4 y a tu futuro enroque corto (h7). Es más ambiciosa que 8.Ab3 porque mantiene viva la ruptura central e4-e5.',
        visualArrows: [
          { from: 'd3', to: 'e4', brush: 'yellow' },
          { from: 'd3', to: 'h7', brush: 'yellow' },
        ],
        visualSquares: [{ square: 'd3', brush: 'yellow' }],
        sidelines: [
          {
            id: 'slav-meran-rival-bb3',
            kind: 'rival_alt',
            title: 'Desvío rival: 8.Ab3 evita c5 con ganancia de tiempo pero pierde presión sobre e4',
            deviator: 'w',
            triggerSan: 'Bb3',
            replacesMainPly: true,
            verdict: 'buena',
            whyTempting:
              'Retirar a b3 mantiene la diagonal a2-g8 mirando a e6/f7 y evita que ...c5 toque al alfil.',
            steps: [
              {
                san: 'Bb7',
                explanation:
                  'Instalas igualmente tu gran alfil en b7 controlando e4.',
                arrows: [{ from: 'b7', to: 'e4', brush: 'green' }],
                highlightSquares: [{ square: 'b7', brush: 'green' }],
              },
              {
                san: 'O-O',
                explanation:
                  'El blanco enroca buscando presionar con Te1 y e4.',
                arrows: [{ from: 'e3', to: 'e4', brush: 'yellow' }],
                highlightSquares: [{ square: 'g1', brush: 'yellow' }],
              },
              {
                san: 'a6',
                explanation:
                  'Aseguras b5 y juegas 10...c5 a la siguiente con igualdad total y excelente actividad negra.',
                arrows: [{ from: 'c6', to: 'c5', brush: 'blue' }],
                highlightSquares: [{ square: 'a6', brush: 'green' }],
              },
            ],
            memoryRule:
              'Contra 8.Ab3 tu receta no cambia: ...Ab7, ...a6 y la ruptura liberadora ...c5.',
          },
        ],
      },
      15: {
        narracion:
          '8...Ab7 resuelve de un plumazo el problema del alfil de c8: apunta directo a e4 y f3, listo para cobrar vida demoledora en cuanto empujes ...c5.',
        visualArrows: [
          { from: 'b7', to: 'e4', brush: 'green' },
          { from: 'b7', to: 'f3', brush: 'green' },
        ],
        visualSquares: [{ square: 'b7', brush: 'green' }],
      },
      17: {
        narracion:
          '9...a6 es profilaxis y preparación pura: blinda b5 frente a un eventual Cxb5 y deja completamente lista la ruptura liberadora 10...c5, evitando debilitarte con un 9...b4? precipitado.',
        visualArrows: [
          { from: 'a6', to: 'b5', brush: 'green' },
          { from: 'c6', to: 'c5', brush: 'blue' },
        ],
        visualSquares: [{ square: 'a6', brush: 'green' }],
        sidelines: [
          {
            id: 'slav-meran-trap-b4-early',
            kind: 'trap_avoid',
            title: 'No apresures 9...b4?: dejas huecos y tu rey atrapado tras 10.Ce4',
            deviator: 'b',
            triggerSan: 'b4',
            replacesMainPly: true,
            verdict: 'imprecisa',
            whyTempting:
              'Ganar más espacio echando al caballo de c3 parece dinámico, pero el caballo salta felizmente a e4 y debilitas c4 y la diagonal a4-e8.',
            steps: [
              {
                san: 'Ne4',
                explanation:
                  '10.Ce4 centraliza el caballo con fuerza mirando a f6 y c5.',
                arrows: [{ from: 'e4', to: 'f6', brush: 'red' }],
                highlightSquares: [{ square: 'e4', brush: 'yellow' }],
              },
              {
                san: 'c5',
                explanation:
                  'Si intentas romper ahora con el rey aún en e8, las tácticas favorecen al blanco.',
                arrows: [{ from: 'c5', to: 'd4', brush: 'yellow' }],
                highlightSquares: [{ square: 'c5', brush: 'yellow' }],
              },
              {
                san: 'Nxf6+',
                explanation:
                  'El blanco simplifica con jaque para abrir líneas contra tu rey en e8.',
                arrows: [{ from: 'f6', to: 'e8', brush: 'red' }],
                highlightSquares: [{ square: 'f6', brush: 'red' }],
              },
              {
                san: 'Nxf6',
                explanation:
                  'Ahora 12.Ab5+! te incomoda muchísimo en la diagonal a4-e8 mientras el blanco ya está enrocado.',
                arrows: [{ from: 'd3', to: 'b5', brush: 'red' }],
                highlightSquares: [{ square: 'b5', brush: 'red' }],
              },
            ],
            memoryRule:
              'En la Merano juega SIEMPRE 9...a6 tranquilo antes de lanzar 10...c5; no te apresures con 9...b4?.',
          },
        ],
      },
    },
    planVisuals: {
      structureZones: [
        { square: 'a6', tone: 'green' },
        { square: 'b5', tone: 'green' },
        { square: 'c6', tone: 'green' },
        { square: 'd4', tone: 'yellow' },
        { square: 'e3', tone: 'yellow' },
      ],
      structureHighlights: [
        { square: 'c5', brush: 'green' },
        { square: 'e4', brush: 'yellow' },
      ],
      structureArrows: [
        { from: 'c6', to: 'c5', brush: 'green' },
        { from: 'e3', to: 'e4', brush: 'yellow' },
      ],
      whiteArrows: [
        { from: 'e3', to: 'e4', brush: 'yellow' },
        { from: 'd1', to: 'e2', brush: 'yellow' },
        { from: 'f1', to: 'd1', brush: 'blue' },
      ],
      whiteHighlights: [
        { square: 'e4', brush: 'yellow' },
        { square: 'd4', brush: 'yellow' },
      ],
      whiteZones: [
        { square: 'd4', tone: 'yellow' },
        { square: 'e4', tone: 'yellow' },
      ],
      blackArrows: [
        { from: 'c6', to: 'c5', brush: 'green' },
        { from: 'b7', to: 'f3', brush: 'green' },
        { from: 'f8', to: 'e7', brush: 'blue' },
      ],
      blackHighlights: [
        { square: 'b7', brush: 'green' },
        { square: 'd4', brush: 'red' },
      ],
      blackZones: [
        { square: 'a6', tone: 'green' },
        { square: 'b5', tone: 'green' },
      ],
      linkedPawnStructureLabel: 'Estructura Merano clásica (mayoría a6-b5-c6 vs centro d4-e3)',
      rememberSummary:
        'Espera 6.Ad3 para tomar 6...dxc4!, gana tiempos con 7...b5 y 8...Ab7, consolida con 9...a6 y libera toda tu posición con 10...c5.',
    },
  },

  // --------------------------------------------------------------------------
  // 3.5 ESLAVA MODERNA (ATAQUE KRAUSE)
  // 1.d4 d5 2.c4 c6 3.Nf3 Nf6 4.Nc3 dxc4 5.a4 Bf5 6.Ne5 e6 7.f3 Bb4 8.e4 Bxe4 9.fxe4 Nxe4
  // --------------------------------------------------------------------------
  'slav-modern': {
    plies: {
      10: {
        narracion:
          '6.Ce5 es el filo táctico del Ataque Krause: el blanco renuncia al tranquilo 6.e3 para despejar la avalancha f3 + e4. Si le dejas construir ese centro sin contragolpe, quedarás aplastado.',
        realThreat: 'Prepara 7.f3 y 8.e4 con dominio espacial masivo en el centro.',
        visualArrows: [
          { from: 'f2', to: 'f3', brush: 'yellow' },
          { from: 'e5', to: 'c4', brush: 'yellow' },
        ],
        visualSquares: [{ square: 'e5', brush: 'yellow' }],
      },
      11: {
        narracion:
          '6...e6 es la respuesta moderna más venenosa: abre paso a ...Ab4 para clavar al caballo de c3 y preparar el brillante sacrificio de pieza en e4.',
        visualArrows: [{ from: 'f8', to: 'b4', brush: 'blue' }],
        visualSquares: [{ square: 'e6', brush: 'green' }],
        sidelines: [
          {
            id: 'slav-modern-alt-nbd7',
            kind: 'own_alt',
            title: 'Alternativa clásica: 6...Cbd7 desafía al caballo de e5 y prepara ...e5',
            deviator: 'b',
            triggerSan: 'Nbd7',
            replacesMainPly: true,
            verdict: 'buena',
            whyTempting:
              'Si prefieres un juego estratégico sin sacrificar pieza en e4, 6...Cbd7 seguido de ...Dc7 y ...e5 es la línea principal clásica.',
            steps: [
              {
                san: 'Nxc4',
                explanation:
                  'Las Blancas recuperan el peón de c4 manteniendo el centro flexible.',
                arrows: [{ from: 'f2', to: 'f3', brush: 'yellow' }],
                highlightSquares: [{ square: 'c4', brush: 'yellow' }],
              },
              {
                san: 'Qc7',
                explanation:
                  'Vigilas e5 preparando la ruptura liberadora ...e5 en la siguiente jugada.',
                arrows: [{ from: 'e7', to: 'e5', brush: 'blue' }],
                highlightSquares: [{ square: 'c7', brush: 'green' }],
              },
              {
                san: 'g3',
                explanation:
                  'Tras 8.g3 e5! las Negras igualan dinámicamente luchando de frente por el centro.',
                arrows: [{ from: 'e7', to: 'e5', brush: 'green' }],
                highlightSquares: [{ square: 'g3', brush: 'yellow' }],
              },
            ],
            memoryRule:
              'Contra 6.Ce5 elige 6...e6 + 7...Ab4 para el sacrificio táctico ...Axe4!, o 6...Cbd7 + ...Dc7 + ...e5 para juego clásico.',
          },
        ],
      },
      12: {
        narracion:
          '7.f3 apunta a construir el muro d4-e4-f3, pero paga un peaje grave en seguridad real: debilita la diagonal e1-h4 (...Dh4+) justo cuando el rey blanco sigue sin enrocar en e1.',
        visualArrows: [
          { from: 'e2', to: 'e4', brush: 'yellow' },
          { from: 'd8', to: 'h4', brush: 'red' },
        ],
        visualSquares: [
          { square: 'f3', brush: 'yellow' },
          { square: 'h4', brush: 'red' },
        ],
        zoneSquares: [
          { square: 'e1', tone: 'red' },
          { square: 'f2', tone: 'red' },
          { square: 'g3', tone: 'red' },
          { square: 'h4', tone: 'red' },
        ],
      },
      13: {
        narracion:
          '¡7...Ab4! Clava al caballo de c3, desactivándolo como defensor de e4, y deja cargado el sacrificio ...Axe4! si el blanco cumple su amenaza 8.e4.',
        realThreat: 'Clava c3 y deja listo el golpe 8...Axe4! contra 8.e4.',
        visualArrows: [
          { from: 'b4', to: 'e1', brush: 'red' },
          { from: 'f5', to: 'e4', brush: 'green' },
        ],
        visualSquares: [
          { square: 'b4', brush: 'green' },
          { square: 'c3', brush: 'red' },
        ],
      },
      14: {
        narracion:
          '8.e4 recoge el guante atacando tu alfil de f5. La retirada 8.Cxc4 sería mucho más prudente y tranquila, pero las Blancas aquí te desafían a demostrar la táctica.',
        realThreat: 'Ataca al alfil negro de f5.',
        visualArrows: [{ from: 'e4', to: 'f5', brush: 'red' }],
        visualSquares: [{ square: 'e4', brush: 'yellow' }],
        sidelines: [
          {
            id: 'slav-modern-rival-nxc4',
            kind: 'rival_alt',
            title: 'Desvío prudente rival: 8.Cxc4 evita el sacrificio táctico',
            deviator: 'w',
            triggerSan: 'Nxc4',
            replacesMainPly: true,
            verdict: 'buena',
            whyTempting:
              'Recuperar c4 antes de empujar e4 evita el caótico sacrificio ...Axe4! y mantiene al rey blanco más seguro.',
            steps: [
              {
                san: 'O-O',
                explanation:
                  'Enrocas tranquilo y preparas contragolpear el centro blanco con ...c5.',
                arrows: [{ from: 'c6', to: 'c5', brush: 'blue' }],
                highlightSquares: [{ square: 'g8', brush: 'green' }],
              },
              {
                san: 'e4',
                explanation:
                  'Ahora 9.e4 ya sí amenaza al alfil porque e4 está respaldado y tu presión táctica cambió.',
                arrows: [{ from: 'e4', to: 'f5', brush: 'red' }],
                highlightSquares: [{ square: 'e4', brush: 'yellow' }],
              },
              {
                san: 'Bg6',
                explanation:
                  'El alfil se retira a salvo manteniendo la diagonal y pronto rompes el centro con ...c5.',
                arrows: [{ from: 'c6', to: 'c5', brush: 'blue' }],
                highlightSquares: [{ square: 'g6', brush: 'green' }],
              },
            ],
            memoryRule:
              'Si el blanco frena con 8.Cxc4 en vez de 8.e4, enroca 8...O-O y prepara la ruptura ...c5.',
          },
        ],
      },
      15: {
        narracion:
          '¡8...Axe4! El sacrificio emblemático de la Eslava Moderna: entregas el alfil por dos peones centrales y un ataque feroz aprovechando la clavada en c3 y el rey blanco indefenso en e1.',
        realThreat: 'Destruye el centro blanco preparando 9...Cxe4 y el jaque ...Dh4+.',
        visualArrows: [
          { from: 'f6', to: 'e4', brush: 'green' },
          { from: 'd8', to: 'h4', brush: 'blue' },
        ],
        visualSquares: [{ square: 'e4', brush: 'green' }],
        sidelines: [
          {
            id: 'slav-modern-avoid-bg6',
            kind: 'trap_avoid',
            title: 'No te acobardes con 8...Ag6?: regalas un centro monstruoso',
            deviator: 'b',
            triggerSan: 'Bg6',
            replacesMainPly: true,
            verdict: 'imprecisa',
            whyTempting:
              'Retirar el alfil parece prudente si temes sacrificar pieza, pero tras 9.Axc4 el blanco se queda con todo el centro y un desarrollo imparable.',
            steps: [
              {
                san: 'Bxc4',
                explanation:
                  'Las Blancas recuperan c4 con un centro d4-e4-f3 intacto y sin contrajuego negro.',
                arrows: [{ from: 'e1', to: 'g1', brush: 'yellow' }],
                highlightSquares: [{ square: 'c4', brush: 'yellow' }],
              },
              {
                san: 'Nbd7',
                explanation:
                  'Intentas cambiar el caballo de e5, pero tu alfil en g6 queda pasivo y fuera de juego.',
                arrows: [{ from: 'd7', to: 'e5', brush: 'yellow' }],
                highlightSquares: [{ square: 'g6', brush: 'red' }],
              },
              {
                san: 'O-O',
                explanation:
                  'Con rey seguro, ventaja de espacio central y la pareja de alfiles, las Blancas tienen clara ventaja.',
                arrows: [{ from: 'c1', to: 'e3', brush: 'yellow' }],
                highlightSquares: [{ square: 'g1', brush: 'yellow' }],
              },
            ],
            memoryRule:
              'Cuando juegas 7...Ab4 contra 7.f3, hazlo con valentía: ante 8.e4 golpea SIEMPRE 8...Axe4!.',
          },
        ],
      },
      17: {
        narracion:
          '9...Cxe4 completa la voladura del centro blanco: tienes dos peones (y conservas c4), atacas al caballo clavado de c3 y amenazas el devastador ...Dh4+ o ...Dd5 aprovechando el agujero que dejó 7.f3.',
        realThreat: 'Ataca al caballo clavado de c3 y amenaza 10...Dh4+ o 10...Cxc3.',
        visualArrows: [
          { from: 'e4', to: 'c3', brush: 'red' },
          { from: 'b4', to: 'c3', brush: 'red' },
          { from: 'd8', to: 'h4', brush: 'blue' },
        ],
        visualSquares: [
          { square: 'e4', brush: 'green' },
          { square: 'c3', brush: 'red' },
        ],
        zoneSquares: [
          { square: 'e1', tone: 'red' },
          { square: 'h4', tone: 'red' },
          { square: 'c4', tone: 'green' },
        ],
      },
    },
    planVisuals: {
      structureZones: [
        { square: 'c4', tone: 'green' },
        { square: 'c6', tone: 'green' },
        { square: 'e1', tone: 'red' },
        { square: 'h4', tone: 'red' },
      ],
      structureHighlights: [
        { square: 'c3', brush: 'red' },
        { square: 'e4', brush: 'green' },
      ],
      structureArrows: [
        { from: 'e4', to: 'c3', brush: 'red' },
        { from: 'd8', to: 'h4', brush: 'blue' },
      ],
      whiteArrows: [
        { from: 'c1', to: 'd2', brush: 'yellow' },
        { from: 'd1', to: 'f3', brush: 'yellow' },
        { from: 'f1', to: 'c4', brush: 'blue' },
      ],
      whiteHighlights: [
        { square: 'c3', brush: 'red' },
        { square: 'f7', brush: 'yellow' },
      ],
      whiteZones: [
        { square: 'e1', tone: 'red' },
        { square: 'd4', tone: 'yellow' },
      ],
      blackArrows: [
        { from: 'd8', to: 'h4', brush: 'green' },
        { from: 'd8', to: 'd5', brush: 'blue' },
        { from: 'e4', to: 'c3', brush: 'red' },
      ],
      blackHighlights: [
        { square: 'c3', brush: 'red' },
        { square: 'e1', brush: 'red' },
      ],
      blackZones: [
        { square: 'c4', tone: 'green' },
        { square: 'e1', tone: 'red' },
      ],
      linkedPawnStructureLabel: 'Centro dinamitado por sacrificio táctico (8...Axe4! y 9...Cxe4)',
      rememberSummary:
        'Contra 6.Ce5 + 7.f3 responde 6...e6 y 7...Ab4; si empujan 8.e4, sacrifica con convicción 8...Axe4! y 9...Cxe4 explotando c3 y ...Dh4+.',
    },
  },

  // --------------------------------------------------------------------------
  // 3.6 GAMBITO ANTI-MOSCÚ
  // 1.d4 d5 2.c4 c6 3.Nf3 Nf6 4.Nc3 e6 5.Bg5 h6 6.Bh4 dxc4 7.e4 g5 8.Bg3 b5 9.Be2 Bb7
  // --------------------------------------------------------------------------
  'slav-anti-moscow': {
    plies: {
      9: {
        narracion:
          '5...h6 plantea la pregunta decisiva al alfil blanco: o cambia en f6 cediéndote la pareja de alfiles (Variante Moscú), o mantiene la clavada en h4 permitiendo el feroz Gambito Anti-Moscú.',
        realThreat: 'Ataca al alfil blanco de g5 obligándolo a definirse.',
        visualArrows: [{ from: 'h6', to: 'g5', brush: 'red' }],
        visualSquares: [{ square: 'h6', brush: 'green' }],
      },
      10: {
        narracion:
          '6.Ah4 es el desafío de élite: las Blancas sacrifican el peón de c4 a cambio de un centro enorme y ataque al flanco de rey debilitado por ...h6/...g5.',
        visualArrows: [{ from: 'h4', to: 'f6', brush: 'yellow' }],
        visualSquares: [{ square: 'h4', brush: 'yellow' }],
        sidelines: [
          {
            id: 'slav-antimoscow-rival-bxf6',
            kind: 'rival_alt',
            title: 'Alternativa sólida rival: 6.Axf6 (Variante Moscú) evita el caos',
            deviator: 'w',
            triggerSan: 'Bxf6',
            replacesMainPly: true,
            verdict: 'buena',
            whyTempting:
              'Cambiar en f6 evita sacrificar peón y mantiene una estructura sólida, aunque te cede gratis la pareja de alfiles.',
            steps: [
              {
                san: 'Qxf6',
                explanation:
                  'Recapturas de dama conservando una estructura intacta y la pareja de alfiles.',
                arrows: [{ from: 'b8', to: 'd7', brush: 'blue' }],
                highlightSquares: [{ square: 'f6', brush: 'green' }],
              },
              {
                san: 'e3',
                explanation:
                  'El blanco construye un esquema seguro intentando restringir tus alfiles.',
                arrows: [{ from: 'f1', to: 'd3', brush: 'yellow' }],
                highlightSquares: [{ square: 'e3', brush: 'yellow' }],
              },
              {
                san: 'Nd7',
                explanation:
                  'Sigues con ...g6, ...Ag7 y ...O-O (o ...dxc4 y ...e5): posición comodísima con pareja de alfiles.',
                arrows: [{ from: 'g7', to: 'g6', brush: 'blue' }],
                highlightSquares: [{ square: 'd7', brush: 'green' }],
              },
            ],
            memoryRule:
              'Si el blanco huye del gambito con 6.Axf6, retoma 6...Dxf6 y disfruta de tu pareja de alfiles.',
          },
        ],
      },
      11: {
        narracion:
          '6...dxc4! Recoges el guante del Gambito Anti-Moscú: ganas un peón real y estás listo para defenderlo con ...g5 y ...b5, asumiendo una batalla de cálculo agudo.',
        visualArrows: [
          { from: 'g7', to: 'g5', brush: 'blue' },
          { from: 'b7', to: 'b5', brush: 'blue' },
        ],
        visualSquares: [{ square: 'c4', brush: 'green' }],
      },
      13: {
        narracion:
          '¡7...g5! Jugada valiente e imprescindible ANTES de ...b5: rompes la clavada sobre f6 para que 8.e5 no te haga pedazos. Al abrir tu propio flanco de rey, tu rey ya NO enrocará corto: quedará en el centro o irá a c8.',
        realThreat: 'Expulsa al alfil de h4 y desclava f6 para blindar c4 con ...b5.',
        visualArrows: [
          { from: 'g5', to: 'h4', brush: 'red' },
          { from: 'b7', to: 'b5', brush: 'blue' },
        ],
        visualSquares: [{ square: 'g5', brush: 'green' }],
        zoneSquares: [
          { square: 'f6', tone: 'green' },
          { square: 'g5', tone: 'yellow' },
          { square: 'h6', tone: 'yellow' },
        ],
        sidelines: [
          {
            id: 'slav-antimoscow-trap-b5-early',
            kind: 'trap_avoid',
            title: 'Orden mortal: 7...b5? antes de ...g5 cae en 8.e5!',
            deviator: 'b',
            triggerSan: 'b5',
            replacesMainPly: true,
            verdict: 'mala',
            whyTempting:
              'Defender ya el peón de c4 sin debilitar el ala de rey parece más prudente, pero deja a tu caballo de f6 clavado e indefenso.',
            steps: [
              {
                san: 'e5',
                explanation:
                  '¡8.e5! Ataca al caballo clavado de f6: tu estructura se desmorona al instante.',
                arrows: [
                  { from: 'e5', to: 'f6', brush: 'red' },
                  { from: 'h4', to: 'f6', brush: 'red' },
                ],
                highlightSquares: [
                  { square: 'e5', brush: 'red' },
                  { square: 'f6', brush: 'red' },
                ],
              },
              {
                san: 'g5',
                explanation:
                  'Intentas romper tarde la clavada, pero ya existe un sacrificio ganador en g5.',
                arrows: [{ from: 'f3', to: 'g5', brush: 'red' }],
                highlightSquares: [{ square: 'g5', brush: 'red' }],
              },
              {
                san: 'Nxg5',
                explanation:
                  '¡9.Cxg5! Destroza tu escudo: tras 9...hxg5 10.Axg5 el caballo clavado de f6 cae y tu rey queda en llamas.',
                arrows: [{ from: 'h4', to: 'g5', brush: 'red' }],
                highlightSquares: [{ square: 'g5', brush: 'red' }],
              },
            ],
            memoryRule:
              'En el Anti-Moscú juega SIEMPRE 7...g5 ANTES de 8...b5 para que 8.e5 no atrape tu caballo clavado en f6.',
          },
        ],
      },
      15: {
        narracion:
          '8...b5 consolida finalmente tu peón extra en c4 y crea una poderosa masa de tres peones en el ala de dama (c6-b5-c4) mientras despeja la gran diagonal para ...Ab7.',
        visualArrows: [
          { from: 'b5', to: 'c4', brush: 'green' },
          { from: 'c8', to: 'b7', brush: 'blue' },
        ],
        visualSquares: [
          { square: 'b5', brush: 'green' },
          { square: 'c4', brush: 'green' },
        ],
      },
      16: {
        narracion:
          '9.Ae2 es la jugada teórica paciente de las Blancas: prepara el enroque corto y h4/Ce5 antes de abrir el tablero. Caer en la codicia de 9.Cxb5? cuesta una pieza limpia.',
        visualArrows: [
          { from: 'e1', to: 'g1', brush: 'yellow' },
          { from: 'f3', to: 'e5', brush: 'yellow' },
        ],
        visualSquares: [{ square: 'e2', brush: 'yellow' }],
        sidelines: [
          {
            id: 'slav-antimoscow-trap-nxb5',
            kind: 'trap_punish',
            title: 'Castigo a la codicia 9.Cxb5?: pierde pieza limpia al instante',
            deviator: 'w',
            triggerSan: 'Nxb5',
            replacesMainPly: true,
            verdict: 'mala',
            whyTempting:
              'Ver la cadena b5-c4 y querer romperla con un sacrificio intuitivo de caballo es un espejismo típico de club.',
            steps: [
              {
                san: 'cxb5',
                explanation:
                  'Capturas el caballo gratis: no hay ningún ataque de mate ni recuperación táctica para el blanco.',
                arrows: [{ from: 'f6', to: 'e4', brush: 'blue' }],
                highlightSquares: [{ square: 'b5', brush: 'green' }],
              },
              {
                san: 'Be2',
                explanation:
                  'El blanco intenta desarrollar, pero tiene una pieza completa de menos y además e4 está indefenso.',
                arrows: [{ from: 'f6', to: 'e4', brush: 'red' }],
                highlightSquares: [{ square: 'e4', brush: 'red' }],
              },
              {
                san: 'Nxe4',
                explanation:
                  'Ganas también el peón central de e4 atacando al alfil de g3: partida técnicamente ganada.',
                arrows: [{ from: 'e4', to: 'g3', brush: 'red' }],
                highlightSquares: [{ square: 'e4', brush: 'green' }],
              },
            ],
            memoryRule:
              'Si el rival intenta romper tu cadena con 9.Cxb5?, come limpio 9...cxb5 y luego devora e4 con ...Cxe4.',
          },
        ],
      },
      17: {
        narracion:
          '9...Ab7 apunta directamente al corazón del centro blanco en e4 y despeja la octava fila. Con el ala de rey ya abierta por ...g5, mantendrás a tu rey flexible (en el centro o ...O-O-O tras ...Cbd7 y ...Db6) mientras haces valer el peón de más.',
        realThreat: 'Presiona el peón central de e4 y coordina ...Cbd7 + ...Db6.',
        visualArrows: [
          { from: 'b7', to: 'e4', brush: 'red' },
          { from: 'b8', to: 'd7', brush: 'blue' },
          { from: 'd8', to: 'b6', brush: 'blue' },
        ],
        visualSquares: [
          { square: 'b7', brush: 'green' },
          { square: 'e4', brush: 'red' },
        ],
        zoneSquares: [
          { square: 'b5', tone: 'green' },
          { square: 'c4', tone: 'green' },
          { square: 'g5', tone: 'yellow' },
        ],
      },
    },
    planVisuals: {
      structureZones: [
        { square: 'b5', tone: 'green' },
        { square: 'c4', tone: 'green' },
        { square: 'd4', tone: 'yellow' },
        { square: 'e4', tone: 'red' },
        { square: 'g5', tone: 'yellow' },
      ],
      structureHighlights: [
        { square: 'c4', brush: 'green' },
        { square: 'e4', brush: 'red' },
      ],
      structureArrows: [
        { from: 'b7', to: 'e4', brush: 'red' },
        { from: 'h2', to: 'h4', brush: 'yellow' },
      ],
      whiteArrows: [
        { from: 'e1', to: 'g1', brush: 'yellow' },
        { from: 'f3', to: 'e5', brush: 'yellow' },
        { from: 'h2', to: 'h4', brush: 'red' },
      ],
      whiteHighlights: [
        { square: 'g5', brush: 'red' },
        { square: 'e5', brush: 'yellow' },
      ],
      whiteZones: [
        { square: 'd4', tone: 'yellow' },
        { square: 'e4', tone: 'yellow' },
      ],
      blackArrows: [
        { from: 'b8', to: 'd7', brush: 'green' },
        { from: 'd8', to: 'b6', brush: 'green' },
        { from: 'b7', to: 'e4', brush: 'red' },
      ],
      blackHighlights: [
        { square: 'c4', brush: 'green' },
        { square: 'b7', brush: 'green' },
      ],
      blackZones: [
        { square: 'b5', tone: 'green' },
        { square: 'c4', tone: 'green' },
      ],
      linkedPawnStructureLabel: 'Gambito Anti-Moscú (peón extra c4-b5 vs centro d4-e4)',
      rememberSummary:
        'Tras 6.Ah4 dxc4 7.e4 desclava SIEMPRE primero con 7...g5! (nunca 7...b5?), consolida con 8...b5 y activa 9...Ab7 contra e4.',
    },
  },
};


// ============================================================================
// 4. APERTURA CATALANA (catalan) — 6 LÍNEAS ENRIQUECIDAS + TRAMPAS
// ============================================================================

export const CATALAN_ENRICHMENT: RepertoireEnrichmentMap = {
  // 4.1 Catalana Abierta (ca-open)
  // 0:d4 1:Nf6 2:c4 3:e6 4:g3 5:d5 6:Bg2 7:dxc4 8:Nf3 9:c5 10:O-O 11:Nc6 12:Qa4 13:Bd7 14:Qxc4 15:cxd4 16:Nxd4 17:Rc8
  'ca-open': {
    plies: {
      4: {
        narracion:
          '3.g3 inaugura la Apertura Catalana: fusionas el Gambito de Dama con el fianchetto de rey para presionar durante toda la partida sobre d5 y el flanco de dama negro por la gran diagonal h1-a8.',
        visualArrows: [{ from: 'f1', to: 'g2', brush: 'green' }],
        visualSquares: [{ square: 'g3', brush: 'green' }],
      },
      7: {
        narracion:
          '4...dxc4 abre la diagonal de tu alfil de g2 de par en par: a cambio de un peón provisional, tu monstruo en g2 ya dispara hacia b7 y c6 y podrás recuperar en c4 cuando te convenga.',
        visualArrows: [{ from: 'g2', to: 'b7', brush: 'red' }],
        visualSquares: [{ square: 'c4', brush: 'yellow' }],
      },
      12: {
        narracion:
          '7.Da4! es el golpe típico de la Catalana Abierta: clava el caballo de c6 contra el rey en e8, presiona c4 y fuerza ...Ad7 antes de recuperar el peón con Dxc4.',
        realThreat: 'Recupera en c4 y aprovecha la clavada de c6 sobre e8.',
        visualArrows: [
          { from: 'a4', to: 'e8', brush: 'red' },
          { from: 'a4', to: 'c4', brush: 'green' },
        ],
        visualSquares: [{ square: 'a4', brush: 'green' }],
        sidelines: [
          {
            id: 'ca-open-trap-cxd4',
            kind: 'rival_alt',
            title: 'Error táctico rival: 7...cxd4? olvida la clavada de c6 tras 8.Cxd4!',
            deviator: 'b',
            triggerSan: 'cxd4',
            replacesMainPly: false,
            verdict: 'imprecisa',
            whyTempting:
              'Comer el peón central d4 parece gratis, pero tu caballo de c6 sigue clavado al rey en e8 por Da4.',
            steps: [
              {
                san: 'Nxd4',
                explanation:
                  '8.Cxd4! aprovecha la clavada de c6 y la diagonal h1-a8 para atacar c6 por tres lados.',
                arrows: [
                  { from: 'g2', to: 'c6', brush: 'red' },
                  { from: 'd4', to: 'c6', brush: 'red' },
                ],
                highlightSquares: [{ square: 'c6', brush: 'red' }],
              },
              {
                san: 'Bd7',
                explanation:
                  'El negro intenta desclavar defendiendo c6 con el alfil.',
                arrows: [{ from: 'd7', to: 'c6', brush: 'yellow' }],
              },
              {
                san: 'Nxc6',
                explanation:
                  '9.Cxc6 mantiene ventaja material/posicional intacta con tu alfil de g2 dominando el tablero.',
                arrows: [{ from: 'c6', to: 'e7', brush: 'red' }],
                highlightSquares: [{ square: 'c6', brush: 'green' }],
              },
            ],
            memoryRule:
              'En la Catalana Abierta con Da4, recuerda la clavada de c6: tras 7...cxd4? responde 8.Cxd4! sumando la gran diagonal.',
          },
        ],
      },
      14: {
        narracion:
          '8.Dxc4 recupera el peón con armonía mientras tu alfil de g2 apunta a b7. Cuidado ahora con la columna c: el negro ya prepara ...Tc8.',
        visualArrows: [{ from: 'g2', to: 'b7', brush: 'red' }],
        visualSquares: [{ square: 'c4', brush: 'green' }],
      },
      16: {
        narracion:
          '9.Cxd4 recaptura hacia el centro manteniendo la diagonal del alfil de g2 abierta. El enroque corto en g1 con Ag2 intacto es mucho más seguro que el del negro todavía sin enrocar en e8.',
        visualArrows: [
          { from: 'g2', to: 'c6', brush: 'red' },
          { from: 'd4', to: 'c6', brush: 'red' },
        ],
        visualSquares: [{ square: 'd4', brush: 'green' }],
        sidelines: [
          {
            id: 'ca-open-trap-rc8',
            kind: 'trap_avoid',
            title: 'Ojo táctico: tras 9...Tc8, NO dejes tu dama alineada en c4',
            deviator: 'b',
            triggerSan: 'Rc8',
            replacesMainPly: false,
            verdict: 'buena',
            whyTempting:
              '9...Tc8 es la jugada de libro que amenaza la descubierta ...Cxd4 atacando tu dama.',
            steps: [
              {
                san: 'Nxc6',
                explanation:
                  '10.Cxc6! desactiva cualquier descubierta y simplifica manteniendo presión sobre b7.',
                arrows: [{ from: 'c6', to: 'e7', brush: 'red' }],
                highlightSquares: [{ square: 'c6', brush: 'green' }],
              },
              {
                san: 'Bxc6',
                explanation:
                  'El negro intenta neutralizar tu alfil de g2 cambiando en g2.',
                arrows: [{ from: 'c6', to: 'g2', brush: 'red' }],
              },
              {
                san: 'Bxc6+',
                explanation:
                  '11.Axc6+ Txc6 12.Db3/Da4 deja al negro con un peón en b7 y a7 permanentemente vulnerables.',
                arrows: [{ from: 'c6', to: 'e8', brush: 'red' }],
                highlightSquares: [{ square: 'c6', brush: 'green' }],
              },
            ],
            memoryRule:
              'Cuando aparezca ...Tc8 frente a tu dama en c4, comprueba primero si 10.Cxc6 Axc6 11.Axc6+ te elimina el truco.',
          },
        ],
      },
    },
    planVisuals: {
      linkedPawnStructureLabel: 'Centro Despejado con Monstruo en g2',
      whiteArrows: [
        { from: 'c1', to: 'f4', brush: 'blue' },
        { from: 'f1', to: 'd1', brush: 'green' },
      ],
      blackArrows: [
        { from: 'c8', to: 'c4', brush: 'red' },
        { from: 'e8', to: 'g8', brush: 'green' },
      ],
      structureZones: [
        { square: 'c6', tone: 'red' },
        { square: 'b7', tone: 'red' },
      ],
      rememberSummary:
        'En la Catalana Abierta prioriza O-O, recupera con Da4-Dxc4 y ante ...Tc8 elimina la descubierta con Cxc6.',
    },
  },

  // 4.2 Catalana Cerrada (ca-closed)
  // 0:d4 1:Nf6 2:c4 3:e6 4:g3 5:d5 6:Bg2 7:Be7 8:Nf3 9:O-O 10:O-O 11:c6 12:Qc2 13:b6 14:Nbd2 15:Bb7 16:e4 17:Na6
  'ca-closed': {
    plies: {
      11: {
        narracion:
          '6...c6 inaugura la Catalana Cerrada: el negro construye un muro triangular c6-d5-e6 para neutralizar a tu alfil de g2 y evitar ceder el centro.',
        visualArrows: [{ from: 'c6', to: 'd5', brush: 'green' }],
        visualSquares: [{ square: 'c6', brush: 'yellow' }],
      },
      12: {
        narracion:
          '7.Dc2 apoya la ruptura temática e4 y vigila las casillas e4 y c4 para impedir ...dxc4 cómodo.',
        visualArrows: [{ from: 'c2', to: 'e4', brush: 'green' }],
        visualSquares: [{ square: 'c2', brush: 'green' }],
      },
      14: {
        narracion:
          '8.Cbd2 prepara la ruptura e4 sin bloquear la columna c ni dejar el caballo expuesto a clavadas.',
        visualArrows: [{ from: 'd2', to: 'e4', brush: 'blue' }],
        visualSquares: [{ square: 'd2', brush: 'green' }],
      },
      16: {
        narracion:
          '9.e4! es la gran ruptura que justifica toda tu maniobra en la Catalana Cerrada: aprovechas el peón en b6 para abrir el centro y desatar la pareja de alfiles.',
        realThreat: 'Amenaza ganar espacio con e5 o abrir la diagonal de g2.',
        visualArrows: [
          { from: 'e4', to: 'd5', brush: 'red' },
          { from: 'e4', to: 'e5', brush: 'green' },
        ],
        visualSquares: [{ square: 'e4', brush: 'green' }],
        sidelines: [
          {
            id: 'ca-closed-trap-dxe4',
            kind: 'rival_alt',
            title: 'Desvío rival: 9...dxe4 10.Cxe4 deja al blanco con mando central',
            deviator: 'b',
            triggerSan: 'dxe4',
            replacesMainPly: false,
            verdict: 'buena',
            whyTempting:
              'Cambiar en e4 busca simplificar y activar el alfil de b7.',
            steps: [
              {
                san: 'Nxe4',
                explanation:
                  '10.Cxe4 activa tu caballo de forma ideal mirando a f6, c5 y d6.',
                arrows: [{ from: 'e4', to: 'f6', brush: 'red' }],
                highlightSquares: [{ square: 'e4', brush: 'green' }],
              },
              {
                san: 'c5',
                explanation:
                  'El negro intenta contraatacar en el centro abriendo la diagonal de b7.',
                arrows: [{ from: 'c5', to: 'd4', brush: 'red' }],
              },
              {
                san: 'Nxf6+',
                explanation:
                  '11.Cxf6+ Axf6 12.Cg5! amenaza mate en h7 y ataca al alfil de b7 a la vez.',
                arrows: [{ from: 'f6', to: 'd7', brush: 'red' }],
                highlightSquares: [{ square: 'f6', brush: 'green' }],
              },
            ],
            memoryRule:
              'Tras 9.e4 dxe4 10.Cxe4, vigila siempre el truco típico Cxf6+ seguido de Cg5! mirando h7 y b7.',
          },
        ],
      },
    },
    planVisuals: {
      linkedPawnStructureLabel: 'Centro d4-e4 vs Muro c6-d5-e6',
      whiteArrows: [
        { from: 'f1', to: 'd1', brush: 'green' },
        { from: 'c1', to: 'f4', brush: 'blue' },
      ],
      blackArrows: [
        { from: 'c6', to: 'c5', brush: 'yellow' },
        { from: 'a6', to: 'c7', brush: 'blue' },
      ],
      structureZones: [
        { square: 'e4', tone: 'green' },
        { square: 'd5', tone: 'red' },
      ],
      rememberSummary:
        'Contra el muro cerrado ...c6-...b6 coloca Dc2 y Cbd2 para lanzar la ruptura liberadora 9.e4!.',
    },
  },

  // 4.3 Línea Clásica (ca-classical)
  // 0:d4 1:Nf6 2:c4 3:e6 4:g3 5:d5 6:Bg2 7:Be7 8:Nf3 9:O-O 10:O-O 11:dxc4 12:Qc2 13:a6 14:a4 15:Bd7 16:Qxc4 17:Bc6
  'ca-classical': {
    plies: {
      11: {
        narracion:
          '6...dxc4 abre la Catalana Clásica: ahora el negro planea ...a6 seguido de ...b5 para aferrarse al peón de más o ganar espacio en el ala de dama.',
        visualArrows: [{ from: 'a7', to: 'a6', brush: 'yellow' }],
        visualSquares: [{ square: 'c4', brush: 'yellow' }],
      },
      12: {
        narracion:
          '7.Dc2 apunta a recuperar el peón de c4 de forma natural mientras vigila e4 y prepara Rd1.',
        visualArrows: [{ from: 'c2', to: 'c4', brush: 'green' }],
        visualSquares: [{ square: 'c2', brush: 'green' }],
      },
      14: {
        narracion:
          '8.a4! es la jugada profiláctica obligatoria: frena para siempre la expansión negra ...b5 y deja fijo el hueco b6 en el flanco de dama rival.',
        realThreat: 'Impide ...b5 y asegura la recuperación tranquila en c4.',
        visualArrows: [{ from: 'a4', to: 'b5', brush: 'green' }],
        visualSquares: [{ square: 'a4', brush: 'green' }],
        sidelines: [
          {
            id: 'ca-classical-trap-b5',
            kind: 'trap_avoid',
            title: 'Error de pasividad: ignorar ...a6 dejando entrar 8...b5 entrega el flanco',
            deviator: 'w',
            triggerSan: 'Qxc4',
            replacesMainPly: true,
            verdict: 'imprecisa',
            whyTempting:
              'Recuperar de inmediato el peón parece obvio, pero concede ...b5 con ganancia de tiempo sobre tu dama.',
            steps: [
              {
                san: 'b5',
                explanation:
                  '8...b5! ataca tu dama y gana espacio brutal en el ala de dama.',
                arrows: [{ from: 'b5', to: 'c4', brush: 'red' }],
                highlightSquares: [{ square: 'b5', brush: 'green' }],
              },
              {
                san: 'Qc2',
                explanation:
                  'Tu dama debe retroceder exactamente adonde ya estaba.',
                arrows: [{ from: 'c2', to: 'c4', brush: 'yellow' }],
              },
              {
                san: 'Bb7',
                explanation:
                  'El negro resuelve su alfil malo de c8 sin esfuerzo y tiene ventaja de espacio.',
                arrows: [{ from: 'b7', to: 'e4', brush: 'green' }],
                highlightSquares: [{ square: 'b7', brush: 'green' }],
              },
            ],
            memoryRule:
              'Cuando el negro juegue ...a6 en la Catalana Clásica, frena SIEMPRE ...b5 primero con 8.a4! antes de capturar en c4.',
          },
        ],
      },
      16: {
        narracion:
          '9.Dxc4 recupera el peón con la debilidad b6 ya creada en el campo negro y con tu rey protegido en g1 detrás de un intacto alfil de g2.',
        visualArrows: [{ from: 'g2', to: 'b7', brush: 'green' }],
        visualSquares: [{ square: 'c4', brush: 'green' }],
      },
    },
    planVisuals: {
      linkedPawnStructureLabel: 'Flanco de Dama Frenado con a4',
      whiteArrows: [
        { from: 'c1', to: 'g5', brush: 'blue' },
        { from: 'b1', to: 'c3', brush: 'green' },
      ],
      blackArrows: [
        { from: 'c6', to: 'd5', brush: 'yellow' },
        { from: 'b8', to: 'd7', brush: 'blue' },
      ],
      structureZones: [
        { square: 'b5', tone: 'green' },
        { square: 'b6', tone: 'red' },
      ],
      rememberSummary:
        'Contra ...dxc4 + ...a6 frena primero con 8.a4! y luego recupera 9.Dxc4 conservando control posicional de la diagonal.',
    },
  },

  // 4.4 Jaque en b4 (ca-bb4-check)
  // 0:d4 1:Nf6 2:c4 3:e6 4:g3 5:d5 6:Bg2 7:Bb4+ 8:Bd2 9:Be7 10:Nf3 11:O-O 12:O-O 13:c6 14:Qc2 15:b6 16:Bf4 17:Bb7
  'ca-bb4-check': {
    plies: {
      7: {
        narracion:
          '4...Ab4+ busca provocar un bloqueo incómodo de tu caballo o alfil de dama. Responder con 5.Ad2 es la manera limpia de cuestionar el viaje del alfil.',
        visualArrows: [{ from: 'b4', to: 'e1', brush: 'red' }],
        visualSquares: [{ square: 'b4', brush: 'yellow' }],
      },
      8: {
        narracion:
          '5.Ad2 defiende el jaque ofreciendo un cambio que da ventaja a tu estructura: si el negro vuelve a e7, ha perdido un tiempo respecto a la Catalana Cerrada.',
        visualArrows: [{ from: 'd2', to: 'b4', brush: 'green' }],
        visualSquares: [{ square: 'd2', brush: 'green' }],
        sidelines: [
          {
            id: 'ca-bb4-trap-c5',
            kind: 'rival_alt',
            title: 'Desvío táctico rival: 5...c5? regala pieza o peón ante 6.Axb4 cxb4 7.Da4+',
            deviator: 'b',
            triggerSan: 'c5',
            replacesMainPly: false,
            verdict: 'mala',
            whyTempting:
              'Golpear el centro con ...c5 es una idea habitual de la Catalana, pero aquí el alfil de b4 queda en el aire frente a un jaque doble.',
            steps: [
              {
                san: 'Bxb4',
                explanation:
                  '6.Axb4 fuerza la recaptura de peón y deja sin sostén la casilla b4.',
                arrows: [{ from: 'b4', to: 'c5', brush: 'yellow' }],
              },
              {
                san: 'cxb4',
                explanation:
                  'Ahora tu dama entra con jaque en a4.',
                arrows: [{ from: 'd1', to: 'a4', brush: 'red' }],
              },
              {
                san: 'Qa4+',
                explanation:
                  '7.Da4+! da jaque al rey en e8 y captura b4 con ganancia clara de peón.',
                arrows: [
                  { from: 'a4', to: 'e8', brush: 'red' },
                  { from: 'a4', to: 'b4', brush: 'red' },
                ],
                highlightSquares: [{ square: 'a4', brush: 'green' }],
              },
            ],
            memoryRule:
              'Con el alfil negro en b4 y el rey aún en e8, vigila siempre el doble Da4+ tras Axb4 cxb4.',
          },
        ],
      },
      16: {
        narracion:
          '9.Af4 recoloca tu alfil fuera de la cadena de peones apuntando a c7 y d6 (ya que ...Ae7 perdió el tiempo extra de 4...Ab4+).',
        visualArrows: [{ from: 'f4', to: 'c7', brush: 'red' }],
        visualSquares: [{ square: 'f4', brush: 'green' }],
      },
    },
    planVisuals: {
      linkedPawnStructureLabel: 'Estructura Sólida con Tiempo Ganado por Ad2',
      whiteArrows: [
        { from: 'b1', to: 'c3', brush: 'blue' },
        { from: 'f1', to: 'd1', brush: 'green' },
      ],
      blackArrows: [
        { from: 'c6', to: 'c5', brush: 'yellow' },
        { from: 'b8', to: 'd7', brush: 'blue' },
      ],
      structureZones: [
        { square: 'c7', tone: 'red' },
        { square: 'e5', tone: 'green' },
      ],
      rememberSummary:
        'Ante 4...Ab4+ cubre con 5.Ad2: si retira ...Ae7 ganas un tiempo gratis para instalar Af4 y dominar c7.',
    },
  },

  // 4.5 Cambio en d2 (ca-bxd2)
  // 0:d4 1:Nf6 2:c4 3:e6 4:g3 5:d5 6:Bg2 7:Bb4+ 8:Bd2 9:Bxd2+ 10:Nxd2 11:O-O 12:Ngf3 13:b6 14:O-O 15:Bb7 16:Rc1 17:Nbd7
  'ca-bxd2': {
    plies: {
      9: {
        narracion:
          '5...Axd2+ cede voluntariamente la pareja de alfiles esperando entrar en una estructura cerrada donde sus caballos y el alfil de b7 compensen.',
        visualArrows: [{ from: 'd2', to: 'e1', brush: 'red' }],
        visualSquares: [{ square: 'd2', brush: 'yellow' }],
      },
      10: {
        narracion:
          '6.Cxd2 recaptura manteniendo la dama libre y preparando la columna c y e4. Como ya desaparecieron los alfiles de casillas oscuras, tus casillas negras alrededor del centro requieren atención, pero tu dominio de la columna c compensa.',
        visualArrows: [{ from: 'd2', to: 'e4', brush: 'blue' }],
        visualSquares: [{ square: 'd2', brush: 'green' }],
        sidelines: [
          {
            id: 'ca-bxd2-rival-dxc4',
            kind: 'rival_alt',
            title: 'Alternativa rival: 6...dxc4 abre la gran diagonal y te devuelve 7.Cxc4',
            deviator: 'b',
            triggerSan: 'dxc4',
            replacesMainPly: false,
            verdict: 'buena',
            whyTempting:
              'Las Negras intentan ganar un peón o provocar concesiones antes de enrocar.',
            steps: [
              {
                san: 'Nxc4',
                explanation:
                  '7.Cxc4 recupera el peón al instante dejando un caballo centralizado muy activo.',
                arrows: [{ from: 'c4', to: 'e5', brush: 'green' }],
                highlightSquares: [{ square: 'c4', brush: 'green' }],
              },
              {
                san: 'O-O',
                explanation:
                  'El negro asegura su rey, pero tu alfil de g2 ya apunta sin obstáculos hacia b7.',
                arrows: [{ from: 'g2', to: 'b7', brush: 'red' }],
              },
              {
                san: 'Nf3',
                explanation:
                  '8.Cf3 completa desarrollo con presión duradera por la columna c y la diagonal h1-a8.',
                arrows: [{ from: 'g1', to: 'f3', brush: 'green' }],
              },
            ],
            memoryRule:
              'Tras ...Axd2+ Cxd2, si el rival abre con ...dxc4, retoma activo con Cxc4: activas caballo y Ag2 a la vez.',
          },
        ],
      },
      16: {
        narracion:
          '9.Tc1 toma la columna c directamente frente a las piezas negras, preparando cxd5 y una presión duradera sobre c7.',
        visualArrows: [{ from: 'c1', to: 'c7', brush: 'red' }],
        visualSquares: [{ square: 'c1', brush: 'green' }],
      },
    },
    planVisuals: {
      linkedPawnStructureLabel: 'Presión por la Columna c sin Alfiles Oscuros',
      whiteArrows: [
        { from: 'c4', to: 'd5', brush: 'red' },
        { from: 'c1', to: 'c7', brush: 'red' },
      ],
      blackArrows: [
        { from: 'c7', to: 'c5', brush: 'yellow' },
        { from: 'a8', to: 'c8', brush: 'blue' },
      ],
      structureZones: [
        { square: 'c7', tone: 'red' },
        { square: 'c5', tone: 'yellow' },
      ],
      rememberSummary:
        'Tras ...Axd2+ Cxd2 pon tu torre en c1 y usa cxd5 para convertir la columna c en una autopista de ataque.',
    },
  },

  // 4.6 Sistema Bogo-Catalán (ca-bogo-catalan)
  // 0:d4 1:Nf6 2:c4 3:e6 4:g3 5:Bb4+ 6:Bd2 7:Qe7 8:Bg2 9:Nc6 10:Nf3 11:Bxd2+ 12:Nbxd2 13:d6 14:O-O 15:O-O 16:e4 17:e5
  'ca-bogo-catalan': {
    plies: {
      7: {
        narracion:
          '4...De7 defiende el alfil de b4 para evitar perder tiempos y prepara ...Axd2+ y ...d6-...e5, un esquema tipo Bogo-India dentro de la Catalana.',
        visualArrows: [{ from: 'e7', to: 'b4', brush: 'green' }],
        visualSquares: [{ square: 'e7', brush: 'yellow' }],
      },
      12: {
        narracion:
          '7.Cbxd2 recaptura manteniendo al caballo de f3 en su casilla natural y preparando e4 para reclamar espacio central.',
        visualArrows: [{ from: 'e2', to: 'e4', brush: 'blue' }],
        visualSquares: [{ square: 'd2', brush: 'green' }],
      },
      16: {
        narracion:
          '9.e4 levanta el centro ideal d4-e4: si el negro bloquea con 9...e5, cierras con 10.d5 ganando espacio y abriendo juego en el flanco de dama con c5.',
        visualArrows: [
          { from: 'd4', to: 'd5', brush: 'green' },
          { from: 'e4', to: 'e5', brush: 'yellow' },
        ],
        visualSquares: [{ square: 'e4', brush: 'green' }],
        sidelines: [
          {
            id: 'ca-bogo-punish-d5',
            kind: 'own_alt',
            title: 'Continuación natural tras 9...e5: 10.d5 gana espacio sobre el caballo',
            deviator: 'b',
            triggerSan: 'e5',
            replacesMainPly: false,
            verdict: 'buena',
            whyTempting:
              'Las Negras bloquean el centro para limitar a tu alfil de g2.',
            steps: [
              {
                san: 'd5',
                explanation:
                  '10.d5 expulsa al caballo de c6 con ganancia de tiempo y define un centro de India de Rey muy favorable.',
                arrows: [{ from: 'd5', to: 'c6', brush: 'red' }],
                highlightSquares: [{ square: 'd5', brush: 'green' }],
              },
              {
                san: 'Nb8',
                explanation:
                  'El caballo regresa pasivo rumbo a d7/a6.',
                arrows: [{ from: 'b8', to: 'd7', brush: 'yellow' }],
              },
              {
                san: 'c5',
                explanation:
                  '11.c5! golpea el flanco de dama abriendo columnas mientras las piezas negras siguen encerradas.',
                arrows: [{ from: 'c5', to: 'd6', brush: 'red' }],
                highlightSquares: [{ square: 'c5', brush: 'green' }],
              },
            ],
            memoryRule:
              'En el Bogo-Catalán, si el rival cierra con ...e5, gana tiempo con d5 y ataca el flanco de dama con b4/c5.',
          },
        ],
      },
    },
    planVisuals: {
      linkedPawnStructureLabel: 'Centro Móvil d4-e4 / Cuña d5',
      whiteArrows: [
        { from: 'd4', to: 'd5', brush: 'green' },
        { from: 'b2', to: 'b4', brush: 'blue' },
      ],
      blackArrows: [
        { from: 'a7', to: 'a5', brush: 'yellow' },
        { from: 'f6', to: 'd7', brush: 'blue' },
      ],
      structureZones: [
        { square: 'd5', tone: 'green' },
        { square: 'c5', tone: 'blue' },
      ],
      rememberSummary:
        'Mantén el dúo d4-e4 contra la Bogo-India; ante ...e5 gana espacio con d5 y prepara c5 en el ala de dama.',
    },
  },
};

// ============================================================================
// 5. DEFENSA INDIA DE REY (kings-indian) — 6 LÍNEAS ENRIQUECIDAS + TRAMPAS
// ============================================================================

export const KINGS_INDIAN_ENRICHMENT: RepertoireEnrichmentMap = {
  // 5.1 Clásica Mar del Plata (kid-mar-del-plata)
  // 0:d4 1:Nf6 2:c4 3:g6 4:Nc3 5:Bg7 6:e4 7:d6 8:Nf3 9:O-O 10:Be2 11:e5 12:O-O 13:Nc6 14:d5 15:Ne7 16:Ne1 17:Nd7
  'kid-mar-del-plata': {
    plies: {
      5: {
        narracion:
          '3...Ag7 coloca tu joya estratégica en la gran diagonal: aunque de momento las Blancas dominan el centro con e4-d4, tu alfil se prepara para disparar cuando se abra la partida o sostener la avalancha ...f5.',
        visualArrows: [{ from: 'g7', to: 'd4', brush: 'green' }],
        visualSquares: [{ square: 'g7', brush: 'green' }],
      },
      11: {
        narracion:
          '6...e5 es el alma de la India de Rey: desafías el centro blanco y preparas una lucha explosiva de cadenas cerradas tras d5 o cambios en e4.',
        visualArrows: [{ from: 'e5', to: 'd4', brush: 'red' }],
        visualSquares: [{ square: 'e5', brush: 'green' }],
      },
      14: {
        narracion:
          '8.d5 cierra el centro y dispara la carrera clásica de flancos: las Blancas atacarán en el ala de dama (c5) y tú atacarás al rey blanco en el ala de rey (f5-f4-g5-g4).',
        visualArrows: [{ from: 'c4', to: 'c5', brush: 'yellow' }],
        visualSquares: [{ square: 'd5', brush: 'yellow' }],
        sidelines: [
          {
            id: 'kid-mdp-trap-exd5',
            kind: 'rival_alt',
            title: 'Desvío rival: 8.dxe5? dxe5 entrega d4 y la casilla f4 sin lucha',
            deviator: 'w',
            triggerSan: 'dxe5',
            replacesMainPly: true,
            verdict: 'imprecisa',
            whyTempting:
              'Cambiar en e5 parece abrir la columna d para cambiar damas y lograr un final fácil.',
            steps: [
              {
                san: 'dxe5',
                explanation:
                  'Si el blanco cambia damas 9.Dxd8 Txd8, tú controlas el hueco eterno de d4 para tu caballo.',
                arrows: [{ from: 'c6', to: 'd4', brush: 'green' }],
              },
              {
                san: 'Qxd8',
                explanation:
                  'El cambio de damas te deja libre para activar tu torre de inmediato.',
                arrows: [{ from: 'f8', to: 'd8', brush: 'green' }],
              },
              {
                san: 'Rxd8',
                explanation:
                  'Las Negras dominan d4 y f4 con una posición igualadísima o ligeramente cómoda.',
                arrows: [{ from: 'd8', to: 'd4', brush: 'green' }],
                highlightSquares: [{ square: 'd4', brush: 'green' }],
              },
            ],
            memoryRule:
              'En la India de Rey Clásica, si el blanco abre con dxe5 dxe5 Dxd8 Txd8, ¡tuyo es el agujero d4!.',
          },
        ],
      },
      15: {
        narracion:
          '8...Ce7 despeja el camino para ...f5 mientras conserva la posibilidad de reciclar el caballo vía g6 o g8.',
        visualArrows: [{ from: 'f7', to: 'f5', brush: 'green' }],
        visualSquares: [{ square: 'e7', brush: 'green' }],
      },
      17: {
        narracion:
          '9...Cd7 libera el peón f para lanzarte con ...f5 y ...f4 al asalto directo del enroque blanco. Seguridad del rey: ambos bandos están enrocados corto, pero la estructura cerrada e5-d5 te permite avanzar tus peones de g y f; vigila no cambiar tu alfil de casillas claras ni abrir b4/c5 antes de que tu ataque llegue.',
        visualArrows: [
          { from: 'f7', to: 'f5', brush: 'red' },
          { from: 'f5', to: 'f4', brush: 'red' },
        ],
        visualSquares: [{ square: 'd7', brush: 'green' }],
      },
    },
    planVisuals: {
      linkedPawnStructureLabel: 'Cadenas Cerradas Mar del Plata (Carrera de Flancos)',
      whiteArrows: [
        { from: 'c4', to: 'c5', brush: 'yellow' },
        { from: 'e1', to: 'd3', brush: 'blue' },
      ],
      blackArrows: [
        { from: 'f7', to: 'f5', brush: 'red' },
        { from: 'g6', to: 'g5', brush: 'red' },
      ],
      structureZones: [
        { square: 'f4', tone: 'green' },
        { square: 'c5', tone: 'red' },
      ],
      rememberSummary:
        'Tras 8.d5 Ce7, retira ...Cd7 y lanza la avalancha temática ...f5, ...f4, ...g5, ...Cg6 y ...g4 contra el enroque blanco.',
    },
  },

  // 5.2 Variante del Fianchetto (kid-fianchetto)
  // 0:d4 1:Nf6 2:c4 3:g6 4:Nf3 5:Bg7 6:g3 7:O-O 8:Bg2 9:d6 10:O-O 11:Nbd7 12:Nc3 13:e5 14:e4 15:c6
  'kid-fianchetto': {
    plies: {
      11: {
        narracion:
          '6...Cbd7 es el orden flexible contra el Fianchetto blanco: evita que las Blancas cambien damas cómodamente tras ...e5 d5 o te permite jugar ...e5 apoyado.',
        visualArrows: [{ from: 'e7', to: 'e5', brush: 'blue' }],
        visualSquares: [{ square: 'd7', brush: 'green' }],
      },
      13: {
        narracion:
          '7...e5 disputa el centro aprovechando que el alfil de g2 ya no presiona d5 con tanta dureza como en la Catalana.',
        visualArrows: [{ from: 'e5', to: 'd4', brush: 'red' }],
        visualSquares: [{ square: 'e5', brush: 'green' }],
      },
      15: {
        narracion:
          '8...c6 es la jugada de roca (Línea Gallagher/Karpov): prepara ...exd4, ...Db6 y ...a5 o ...Te8. Como el enroque blanco incluye g3 y Ag2, la diagonal g1-a7 es menos vulnerable que el ataque directo sobre h7, así que tu pelea será central.',
        visualArrows: [
          { from: 'd8', to: 'b6', brush: 'blue' },
          { from: 'c6', to: 'd5', brush: 'green' },
        ],
        visualSquares: [{ square: 'c6', brush: 'green' }],
        sidelines: [
          {
            id: 'kid-fianchetto-trap-d5',
            kind: 'rival_alt',
            title: 'Empuje rival: ante 9.d5? puedes jugar 9...Cc5! atacando e4',
            deviator: 'w',
            triggerSan: 'd5',
            replacesMainPly: false,
            verdict: 'buena',
            whyTempting:
              'Cerrar el centro en d5 deja un agujero en c5 para tu caballo de d7.',
            steps: [
              {
                san: 'Nc5',
                explanation:
                  '9...Cc5! salta directo a una casilla de oro atacando e4 y apoyando ...a5.',
                arrows: [{ from: 'c5', to: 'e4', brush: 'red' }],
                highlightSquares: [{ square: 'c5', brush: 'green' }],
              },
              {
                san: 'Re1',
                explanation:
                  'Si el blanco sostiene e4 con torre, fijas el flanco de dama con ...a5.',
                arrows: [{ from: 'a7', to: 'a5', brush: 'green' }],
              },
              {
                san: 'a5',
                explanation:
                  'Mantienes un caballo monstruoso en c5 bloqueando toda expansión blanca b4.',
                arrows: [{ from: 'a5', to: 'b4', brush: 'green' }],
                highlightSquares: [{ square: 'a5', brush: 'green' }],
              },
            ],
            memoryRule:
              'Contra el Fianchetto blanco tras ...c6, salta ...Cc5 si cierran con d5 y asegura el puesto con ...a5.',
          },
        ],
      },
    },
    planVisuals: {
      linkedPawnStructureLabel: 'Estructura Fianchetto vs Ruptura Central e5/c6',
      whiteArrows: [
        { from: 'h2', to: 'h3', brush: 'blue' },
        { from: 'c1', to: 'e3', brush: 'green' },
      ],
      blackArrows: [
        { from: 'e5', to: 'd4', brush: 'red' },
        { from: 'd7', to: 'c5', brush: 'green' },
      ],
      structureZones: [
        { square: 'c5', tone: 'green' },
        { square: 'e4', tone: 'red' },
      ],
      rememberSummary:
        'En el Fianchetto olvida la avalancha ciega ...f5: usa ...c6, ...Te8 y ...Cc5/Db6 para combatir en el centro.',
    },
  },

  // 5.3 Sistema Gligorić (kid-gligoric)
  // 0:d4 1:Nf6 2:c4 3:g6 4:Nc3 5:Bg7 6:e4 7:d6 8:Nf3 9:O-O 10:Be2 11:e5 12:Be3 13:exd4 14:Nxd4 15:Re8 16:f3 17:c6
  'kid-gligoric': {
    plies: {
      12: {
        narracion:
          '7.Ae3 (Sistema Gligorić) mantiene abierta la tensión central esperando tu decisión: cambiar en d4 es la respuesta más activa para presionar el peón blanco de e4.',
        visualArrows: [{ from: 'e3', to: 'd4', brush: 'green' }],
        visualSquares: [{ square: 'e3', brush: 'yellow' }],
      },
      15: {
        narracion:
          '8...Te8 apunta de lleno al peón central de e4 obligando al blanco a debilitar su enroque/casillas claras con 9.f3.',
        realThreat: 'Ataca directamente el peón de e4.',
        visualArrows: [{ from: 'e8', to: 'e4', brush: 'red' }],
        visualSquares: [{ square: 'e8', brush: 'green' }],
      },
      17: {
        narracion:
          '9...c6 prepara tu golpe central liberador ...d5! Aprovecha la debilidad creada por 9.f3: la diagonal a7-g1 y el rey blanco en e1 todavía sin enrocar sufren si logras abrir el centro con ...d5.',
        visualArrows: [{ from: 'd6', to: 'd5', brush: 'red' }],
        visualSquares: [{ square: 'c6', brush: 'green' }],
        sidelines: [
          {
            id: 'kid-gligoric-trap-oo',
            kind: 'rival_alt',
            title: 'Plan de contragolpe: si 10.O-O, ejecuta al instante 10...d5!',
            deviator: 'w',
            triggerSan: 'O-O',
            replacesMainPly: false,
            verdict: 'buena',
            whyTempting:
              'Las Blancas quieren poner a salvo su rey antes de que llegue ...d5.',
            steps: [
              {
                san: 'd5',
                explanation:
                  '10...d5! golpea la cadena blanca justo por el centro mientras e4 está atado por tu torre.',
                arrows: [{ from: 'd5', to: 'e4', brush: 'red' }],
                highlightSquares: [{ square: 'd5', brush: 'green' }],
              },
              {
                san: 'cxd5',
                explanation:
                  'Si el blanco abre la columna c, tu caballo recaptura con enorme actividad.',
                arrows: [{ from: 'f6', to: 'd5', brush: 'green' }],
              },
              {
                san: 'Nxd5',
                explanation:
                  'Atacas al alfil de e3 y al caballo de c3: ¡el alfil de g7 entra como un rayo!',
                arrows: [
                  { from: 'd5', to: 'e3', brush: 'red' },
                  { from: 'g7', to: 'd4', brush: 'green' },
                ],
                highlightSquares: [{ square: 'd5', brush: 'green' }],
              },
            ],
            memoryRule:
              'En el Gligorić con ...exd4 y ...Te8, tu meta es preparar ...c6 y disparar ...d5! demoliendo e4.',
          },
        ],
      },
    },
    planVisuals: {
      linkedPawnStructureLabel: 'Ataque contra e4 y Ruptura ...d5',
      whiteArrows: [
        { from: 'd1', to: 'd2', brush: 'blue' },
        { from: 'e1', to: 'g1', brush: 'green' },
      ],
      blackArrows: [
        { from: 'd6', to: 'd5', brush: 'red' },
        { from: 'e8', to: 'e4', brush: 'red' },
      ],
      structureZones: [
        { square: 'e4', tone: 'red' },
        { square: 'd5', tone: 'green' },
      ],
      rememberSummary:
        'Contra 7.Ae3 responde 7...exd4 8.Cxd4 Te8; una vez el rival juegue f3, prepara ...c6 y golpea con ...d5!.',
    },
  },

  // 5.4 Ataque Sämisch (kid-samisch)
  // 0:d4 1:Nf6 2:c4 3:g6 4:Nc3 5:Bg7 6:e4 7:d6 8:f3 9:O-O 10:Be3 11:c5 12:Nge2 13:Nc6 14:d5 15:Ne5
  'kid-samisch': {
    plies: {
      8: {
        narracion:
          '5.f3 inaugura el feroz Ataque Sämisch: blinda e4 y anuncia Dd2, O-O-O y un asalto con g4-h4 contra tu rey. A cambio, f3 retrasa el desarrollo blanco y abre casillas claras en la diagonal a7-g1.',
        visualArrows: [{ from: 'g2', to: 'g4', brush: 'red' }],
        visualSquares: [{ square: 'f3', brush: 'yellow' }],
      },
      11: {
        narracion:
          '6...c5! es el contragolpe moderno que ataca el centro antes de que las Blancas terminen su desarrollo para enrocarse largo.',
        visualArrows: [{ from: 'c5', to: 'd4', brush: 'red' }],
        visualSquares: [{ square: 'c5', brush: 'green' }],
      },
      15: {
        narracion:
          '8...Ce5! es un salto excelente: ataca el peón de c4 y obliga al blanco a defenderlo pasivamente (b3 o Cg3) debilitando su flanco de dama justo cuando planea enrocar largo.',
        realThreat: 'Ataca directamente el peón blanco de c4.',
        visualArrows: [{ from: 'e5', to: 'c4', brush: 'red' }],
        visualSquares: [{ square: 'e5', brush: 'green' }],
        sidelines: [
          {
            id: 'kid-samisch-trap-ng3',
            kind: 'rival_alt',
            title: 'Cuidado táctico: 9.Cg3 sostiene c4? ¡NO, deja caer e5!',
            deviator: 'w',
            triggerSan: 'b3',
            replacesMainPly: false,
            verdict: 'buena',
            whyTempting:
              'b3 es la forma sólida de proteger c4, pero deja muy débiles las casillas c3 y a1 en la gran diagonal de tu Ag7.',
            steps: [
              {
                san: 'a6',
                explanation:
                  '9...a6 prepara ...b5 para abrir líneas de golpe contra el flanco donde se va a refugiar el rey blanco.',
                arrows: [{ from: 'b7', to: 'b5', brush: 'red' }],
              },
              {
                san: 'Ng3',
                explanation:
                  'El blanco completa desarrollo rumbo al flanco de rey.',
                arrows: [{ from: 'g3', to: 'f5', brush: 'blue' }],
              },
              {
                san: 'e6',
                explanation:
                  '10...e6! golpea la cadena blanca en d5 para abrir la diagonal de g7 y la columna e.',
                arrows: [{ from: 'e6', to: 'd5', brush: 'red' }],
                highlightSquares: [{ square: 'e6', brush: 'green' }],
              },
            ],
            memoryRule:
              'Contra el Sämisch, usa ...c5, ...Cc6-e5 (atacando c4) y prepara ...e6 / ...b5 antes de que su ataque h4-h5 tome velocidad.',
          },
        ],
      },
    },
    planVisuals: {
      linkedPawnStructureLabel: 'Estructura Benoni/Sämisch con Caballo en e5',
      whiteArrows: [
        { from: 'e1', to: 'c1', brush: 'blue' },
        { from: 'h2', to: 'h4', brush: 'red' },
      ],
      blackArrows: [
        { from: 'e5', to: 'c4', brush: 'red' },
        { from: 'e7', to: 'e6', brush: 'red' },
      ],
      structureZones: [
        { square: 'c4', tone: 'red' },
        { square: 'e5', tone: 'green' },
      ],
      rememberSummary:
        'Contra 5.f3 responde 6...c5! y tras d5 salta ...Ce5! atacando c4; prepara ...e6 y ...b5 para abrir el rey blanco.',
    },
  },

  // 5.5 Variante Averbakh (kid-averbakh)
  // 0:d4 1:Nf6 2:c4 3:g6 4:Nc3 5:Bg7 6:e4 7:d6 8:Be2 9:O-O 10:Bg5 11:c5 12:d5 13:h6 14:Be3 15:e6
  'kid-averbakh': {
    plies: {
      10: {
        narracion:
          '6.Ag5 (Variante Averbakh) impide temporalmente ...e5 (porque tras 6...e5?? 7.dxe5 dxe5 8.Dxd8 Txd8 9.Cd5 cae f6/c7). Por eso tu ruptura correcta contra la Averbakh es 6...c5!.',
        visualArrows: [{ from: 'g5', to: 'f6', brush: 'red' }],
        visualSquares: [{ square: 'g5', brush: 'yellow' }],
      },
      11: {
        narracion:
          '6...c5! esquiva la celada de ...e5 y convierte la posición en una Benoni muy activa donde el alfil de g5 resulta algo incómodo.',
        visualArrows: [{ from: 'c5', to: 'd4', brush: 'red' }],
        visualSquares: [{ square: 'c5', brush: 'green' }],
      },
      13: {
        narracion:
          '7...h6 obliga al alfil blanco a definirse: al retirarse a e3 queda un gancho útil para defender tu flanco de rey o jugar ...g5 en caso extremo.',
        visualArrows: [{ from: 'h6', to: 'g5', brush: 'red' }],
        visualSquares: [{ square: 'h6', brush: 'green' }],
      },
      15: {
        narracion:
          '8...e6 golpea la base d5 en el momento exacto: tras ...exd5 cxd5, tu torre irá a e8 y el alfil de g7 dominará toda la diagonal.',
        visualArrows: [{ from: 'e6', to: 'd5', brush: 'red' }],
        visualSquares: [{ square: 'e6', brush: 'green' }],
        sidelines: [
          {
            id: 'kid-averbakh-trap-dxe6',
            kind: 'rival_alt',
            title: 'Error blanco: 9.dxe6? entrega una actividad inmensa con 9...Axe6',
            deviator: 'w',
            triggerSan: 'dxe6',
            replacesMainPly: false,
            verdict: 'imprecisa',
            whyTempting:
              'Cambiar en e6 busca dejar aislado tu peón de d6.',
            steps: [
              {
                san: 'Bxe6',
                explanation:
                  '9...Axe6 activa tu alfil de casillas claras sobre c4 y prepara ...Cc6.',
                arrows: [{ from: 'e6', to: 'c4', brush: 'red' }],
                highlightSquares: [{ square: 'e6', brush: 'green' }],
              },
              {
                san: 'Qd2',
                explanation:
                  'Si el blanco ataca h6, lo defiendes fácil con ...Rh7 o ...g5.',
                arrows: [{ from: 'd2', to: 'h6', brush: 'red' }],
              },
              {
                san: 'Nc6',
                explanation:
                  'Tu desarrollo es explosivo y dominas la casilla d4 con toda naturalidad.',
                arrows: [{ from: 'c6', to: 'd4', brush: 'green' }],
                highlightSquares: [{ square: 'd4', brush: 'green' }],
              },
            ],
            memoryRule:
              'Contra la Averbakh (6.Ag5) evita ...e5 inmediato: rompe siempre con 6...c5!, 7...h6 y 8...e6!.',
          },
        ],
      },
    },
    planVisuals: {
      linkedPawnStructureLabel: 'Estructura Benoni tras ...c5 y ...e6',
      whiteArrows: [
        { from: 'd1', to: 'd2', brush: 'red' },
        { from: 'g1', to: 'f3', brush: 'green' },
      ],
      blackArrows: [
        { from: 'e6', to: 'd5', brush: 'red' },
        { from: 'b7', to: 'b5', brush: 'blue' },
      ],
      structureZones: [
        { square: 'd5', tone: 'red' },
        { square: 'c4', tone: 'green' },
      ],
      rememberSummary:
        'Ante 6.Ag5 no juegues 6...e5 (permite dxe5 y Cd5): golpea primero con 6...c5!, ...h6 y ...e6!.',
    },
  },

  // 5.6 Ataque de los Cuatro Peones (kid-four-pawns)
  // 0:d4 1:Nf6 2:c4 3:g6 4:Nc3 5:Bg7 6:e4 7:d6 8:f4 9:O-O 10:Nf3 11:c5 12:d5 13:e6 14:Be2 15:exd5 16:cxd5 17:Re8
  'kid-four-pawns': {
    plies: {
      8: {
        narracion:
          '5.f4 lanza el Ataque de los Cuatro Peones: espacio máximo a cambio de un centro potencialmente sobreextendido y vulnerable a golpes de peón.',
        visualArrows: [{ from: 'e4', to: 'e5', brush: 'red' }],
        visualSquares: [{ square: 'f4', brush: 'yellow' }],
      },
      11: {
        narracion:
          '6...c5! es el dinamita inmediata para demoler la avalancha blanca antes de que coordine e5.',
        visualArrows: [{ from: 'c5', to: 'd4', brush: 'red' }],
        visualSquares: [{ square: 'c5', brush: 'green' }],
      },
      13: {
        narracion:
          '7...e6 mina la punta de d5 y prepara abrir la columna e directamente sobre el rey blanco que sigue en e1.',
        visualArrows: [{ from: 'e6', to: 'd5', brush: 'red' }],
        visualSquares: [{ square: 'e6', brush: 'green' }],
      },
      17: {
        narracion:
          '9...Te8! presiona como un martillo sobre e4 y desvela el peligro real de 5.f4: con los peones tan avanzados, el rey blanco en e1 ha perdido toda protección natural en las diagonales f2-a7 y e1-h4.',
        realThreat: 'Amenaza ...Cxe4 aprovechando el rey aún sin enrocar en e1.',
        visualArrows: [
          { from: 'e8', to: 'e4', brush: 'red' },
          { from: 'f6', to: 'e4', brush: 'red' },
        ],
        visualSquares: [{ square: 'e4', brush: 'red' }],
        zoneSquares: [{ square: 'e1', tone: 'red' }],
        sidelines: [
          {
            id: 'kid-4p-trap-e5',
            kind: 'rival_alt',
            title: 'Error blanco: 10.e5? abre el centro con su rey en e1',
            deviator: 'w',
            triggerSan: 'e5',
            replacesMainPly: false,
            verdict: 'imprecisa',
            whyTempting:
              'Empujar e5 parece cumplir el sueño de los cuatro peones atacando tu caballo.',
            steps: [
              {
                san: 'dxe5',
                explanation:
                  'Abres de inmediato la columna e y la diagonal a7-g1.',
                arrows: [{ from: 'e8', to: 'e1', brush: 'red' }],
              },
              {
                san: 'fxe5',
                explanation:
                  'El centro blanco queda colgando sin apoyo de piezas menores.',
                arrows: [{ from: 'f6', to: 'g4', brush: 'red' }],
              },
              {
                san: 'Ng4',
                explanation:
                  '11...Cg4! ataca e5 por tercera vez y prepara ...Cd7 con demolición total.',
                arrows: [{ from: 'g4', to: 'e5', brush: 'red' }],
                highlightSquares: [{ square: 'g4', brush: 'green' }],
              },
            ],
            memoryRule:
              'Contra los Cuatro Peones golpea ...c5, ...e6 y ...Te8: cuanto más avancen sus peones, más fácil será demoler e4-e5.',
          },
        ],
      },
    },
    planVisuals: {
      linkedPawnStructureLabel: 'Demolición del Centro Sobreextendido e4-f4',
      whiteArrows: [
        { from: 'e1', to: 'g1', brush: 'green' },
        { from: 'e4', to: 'e5', brush: 'red' },
      ],
      blackArrows: [
        { from: 'c8', to: 'g4', brush: 'red' },
        { from: 'e8', to: 'e4', brush: 'red' },
      ],
      structureZones: [
        { square: 'e4', tone: 'red' },
        { square: 'e1', tone: 'red' },
      ],
      rememberSummary:
        'Ante 5.f4 no te encojas: golpea con 6...c5!, 7...e6! y 9...Te8! demoliendo e4 mientras el rey blanco sigue en e1.',
    },
  },
};
