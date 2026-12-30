import type { RepertoireEnrichmentMap } from '../enrichmentLoader';

export const LONDON_ENRICHMENT: RepertoireEnrichmentMap = {
  // ==========================================================================
  // 1. ESQUEMA CLÁSICO — PIRÁMIDE (lo-classic-solid)
  // 1.d4 d5 2.Bf4 Nf6 3.e3 e6 4.Nf3 c5 5.c3 Nc6 6.Nbd2 Bd6 7.Bg3 O-O
  // 8.Bd3 g6 9.O-O Bxg3 10.hxg3 b6 11.Qe2 Bb7 12.Bb5 Qe7 13.Rfd1 Rad8
  // ==========================================================================
  'lo-classic-solid': {
    plies: {
      2: {
        narracion:
          'El orden exacto que define al Sistema Londres: sacas el alfil a f4 ANTES de empujar e3. Si cerraras primero con e3, este alfil quedaría encerrado tras tus propios peones como en un Colle; ahora vigila c7 y d6 desde fuera, aunque deja sin defensa al peón de b2.',
        visualArrows: [
          { from: 'c1', to: 'f4', brush: 'green' },
          { from: 'f4', to: 'c7', brush: 'blue' },
        ],
        visualSquares: [
          { square: 'f4', brush: 'green' },
          { square: 'b2', brush: 'yellow' },
        ],
        zoneSquares: [
          { square: 'e5', tone: 'blue' },
          { square: 'c7', tone: 'blue' },
        ],
        sidelines: [
          {
            id: 'lo-classic-f6-e5-trap',
            kind: 'trap_punish',
            title: 'Echar al alfil con ...f6? y ...e5?',
            deviator: 'b',
            triggerSan: 'f6',
            replacesMainPly: false,
            verdict: 'trampa',
            whyTempting:
              'Muchos rivales odian el alfil en f4 e intentan expulsarlo a golpes de peón preparando ...e5, pero debilitan fatalmente la diagonal e8-h5 hacia su propio rey.',
            steps: [
              {
                san: 'e3',
                explanation:
                  'No huyas con el alfil: sigue construyendo tu esquema con calma. Si las Negras lanzan ...e5, la táctica castiga la diagonal abierta.',
                arrows: [
                  { from: 'e2', to: 'e3', brush: 'green' },
                  { from: 'd1', to: 'h5', brush: 'blue' },
                ],
                highlightSquares: [{ square: 'h5', brush: 'yellow' }],
              },
              {
                san: 'e5',
                explanation:
                  'Las Negras empujan el golpe que buscaban atacando d4 y f4 a la vez, pero acaban de vaciar la diagonal mortal d1-h5.',
                arrows: [
                  { from: 'e7', to: 'e5', brush: 'red' },
                  { from: 'd1', to: 'h5', brush: 'green' },
                ],
                highlightSquares: [{ square: 'e5', brush: 'red' }],
              },
              {
                san: 'dxe5',
                explanation:
                  'Capturas en e5 sin mover el alfil de f4. El peón de f6 queda forzado a recapturar abriendo por completo el pasillo hacia e8.',
                arrows: [{ from: 'd4', to: 'e5', brush: 'green' }],
                highlightSquares: [{ square: 'e5', brush: 'green' }],
              },
              {
                san: 'fxe5',
                explanation:
                  'Al recapturar con el peón de f, la diagonal e8-h5 queda desnuda y el rey negro ya no tiene escudo.',
                arrows: [{ from: 'f6', to: 'e5', brush: 'yellow' }],
                highlightSquares: [{ square: 'e8', brush: 'red' }],
              },
              {
                san: 'Qh5+',
                explanation:
                  '¡Jaque decisivo! Tras 5...g6 cae 6.Dxe5+ ganando peón y atacando la torre de h8; si el rey se mueve, queda destrozado en el centro.',
                arrows: [
                  { from: 'd1', to: 'h5', brush: 'green' },
                  { from: 'h5', to: 'e5', brush: 'red' },
                  { from: 'h5', to: 'e8', brush: 'red' },
                ],
                highlightSquares: [
                  { square: 'h5', brush: 'green' },
                  { square: 'e5', brush: 'red' },
                  { square: 'h8', brush: 'red' },
                ],
              },
            ],
            memoryRule:
              'Nunca temas ...f6 y ...e5 contra Af4: responde e3, come dxe5 y entra con Dh5+ cobrando e5 y amenazando la torre de h8.',
          },
        ],
      },
      4: {
        narracion:
          'Solo ahora que el alfil ya está fuera de la cadena juegas 3.e3. Refuerzas d4 de manera sólida y abres la diagonal f1-a6 para que el alfil de casillas claras apunte pronto hacia h7 desde d3.',
        visualArrows: [
          { from: 'e2', to: 'e3', brush: 'green' },
          { from: 'e3', to: 'd4', brush: 'green' },
          { from: 'f1', to: 'd3', brush: 'blue' },
        ],
        visualSquares: [{ square: 'd4', brush: 'green' }],
      },
      8: {
        narracion:
          'El ladrillo que cierra la pirámide c3-d4-e3 justo después de 4...c5. Ahora d4 queda blindado por dos peones y, lo más importante, liberas la casilla b3 para responder con Db3 si la dama negra viene a b6 a por tu peón de b2.',
        visualArrows: [
          { from: 'c2', to: 'c3', brush: 'green' },
          { from: 'c3', to: 'd4', brush: 'green' },
          { from: 'd1', to: 'b3', brush: 'blue' },
        ],
        visualSquares: [
          { square: 'c3', brush: 'green' },
          { square: 'd4', brush: 'green' },
          { square: 'e3', brush: 'green' },
        ],
        zoneSquares: [
          { square: 'c3', tone: 'green' },
          { square: 'd4', tone: 'green' },
          { square: 'e3', tone: 'green' },
        ],
        sidelines: [
          {
            id: 'lo-classic-qb6-detour',
            kind: 'rival_alt',
            title: 'Desvío típico: 5...Db6 atacando b2',
            deviator: 'b',
            triggerSan: 'Qb6',
            replacesMainPly: false,
            verdict: 'buena',
            whyTempting:
              'La jugada más molesta en torneos de club: la dama negra sale a b6 atacando inmediatamente el peón de b2 que dejó libre tu alfil de f4.',
            steps: [
              {
                san: 'Qb3',
                explanation:
                  'Nada de defender b2 con la pasiva Tb1 ni a3: enfrentas damas en b3. Si las Negras cambian ...Dxb3, recapturas axb3 abriendo tu columna a gratis.',
                arrows: [
                  { from: 'd1', to: 'b3', brush: 'green' },
                  { from: 'b3', to: 'b6', brush: 'blue' },
                ],
                highlightSquares: [{ square: 'b3', brush: 'green' }],
              },
              {
                san: 'c4',
                explanation:
                  'Las Negras evitan abrirte la columna a cerrando el flanco de dama y expulsando a tu dama.',
                arrows: [{ from: 'c5', to: 'c4', brush: 'yellow' }],
                highlightSquares: [{ square: 'c4', brush: 'yellow' }],
              },
              {
                san: 'Qc2',
                explanation:
                  'Retrocedes a c2 protegiendo b2 de forma elástica, mirando a h7 y dejando listo el contraataque b3 para romper la cuña c4.',
                arrows: [
                  { from: 'b3', to: 'c2', brush: 'green' },
                  { from: 'b2', to: 'b3', brush: 'blue' },
                ],
                highlightSquares: [{ square: 'c2', brush: 'green' }],
              },
            ],
            memoryRule:
              'Contra ...Db6, nunca juegues Tb1 ni b3 prematuro: responde Db3 y, ante ...c4, retira a Dc2 preparando b3.',
            transposesToLineId: 'lo-vs-qb6',
          },
        ],
      },
      10: {
        narracion:
          'El caballo sale por d2 en lugar de c3 para no tapar tu peón de c3 ni romper la pirámide. Desde d2 controla e4 (preparando la futura ruptura central) y respalda a su compañero de f3.',
        visualArrows: [
          { from: 'b1', to: 'd2', brush: 'green' },
          { from: 'd2', to: 'e4', brush: 'blue' },
        ],
        visualSquares: [{ square: 'e4', brush: 'blue' }],
      },
      12: {
        narracion:
          'La retirada profiláctica firma del Londres: ante 6...Ad6 nunca capturas en d6 (eso regalaría un desarrollo gratis a la dama negra). Te retiras a g3: si las Negras comen en g3 tras enrocar, hxg3 abre la columna h directo contra su rey.',
        visualArrows: [
          { from: 'f4', to: 'g3', brush: 'green' },
          { from: 'h2', to: 'g3', brush: 'blue' },
        ],
        visualSquares: [
          { square: 'g3', brush: 'green' },
          { square: 'h1', brush: 'blue' },
        ],
        zoneSquares: [
          { square: 'h1', tone: 'blue' },
          { square: 'h7', tone: 'red' },
        ],
      },
      14: {
        narracion:
          'El alfil de casillas claras ocupa su casilla ideal d3 apuntando directamente a h7 y controlando e4. Ahora cualquier captura negra ...Axg3 será todavía más peligrosa porque tu batería Ad3 + columna h ya está lista.',
        visualArrows: [
          { from: 'f1', to: 'd3', brush: 'green' },
          { from: 'd3', to: 'h7', brush: 'red' },
        ],
        visualSquares: [{ square: 'h7', brush: 'red' }],
      },
      15: {
        narracion:
          'Profilaxis muy inteligente de las Negras: empujan 8...g6 antes de cambiar en g3 para cortar la diagonal del alfil de d3 hacia h7 y quitar fuerza a la futura apertura de la columna h.',
        visualArrows: [{ from: 'g7', to: 'g6', brush: 'yellow' }],
        visualSquares: [
          { square: 'g6', brush: 'yellow' },
          { square: 'h7', brush: 'green' },
        ],
        sidelines: [
          {
            id: 'lo-classic-bxg3-too-early',
            kind: 'trap_punish',
            title: 'Comer ...Axg3? sin ...g6 abre la columna h',
            deviator: 'b',
            triggerSan: 'Bxg3',
            replacesMainPly: true,
            verdict: 'mala',
            whyTempting:
              'Un error posicional de club muy frecuente: eliminar el molesto alfil de g3 con el rey negro ya en g8 y sin haber bloqueado la diagonal d3-h7.',
            steps: [
              {
                san: 'hxg3',
                explanation:
                  'Recapturas siempre con el peón de h. Sin mover la torre de h1, acabas de abrir una autopista directa hacia h7 combinada con tu alfil en d3.',
                arrows: [
                  { from: 'h2', to: 'g3', brush: 'green' },
                  { from: 'h1', to: 'h7', brush: 'red' },
                  { from: 'd3', to: 'h7', brush: 'red' },
                ],
                highlightSquares: [{ square: 'h7', brush: 'red' }],
              },
              {
                san: 'Qc7',
                explanation:
                  'Las Negras intentan vigilar h7 y buscar contrajuego con ...e5 antes de que caiga el flanco de rey.',
                arrows: [{ from: 'd8', to: 'c7', brush: 'yellow' }],
                highlightSquares: [{ square: 'c7', brush: 'yellow' }],
              },
              {
                san: 'Ne5',
                explanation:
                  'Plantas el caballo en e5 despejando la diagonal d1-h5 para la dama y apretando h7 con torre, alfil y caballo. La iniciativa blanca es duradera.',
                arrows: [
                  { from: 'f3', to: 'e5', brush: 'green' },
                  { from: 'd1', to: 'h5', brush: 'blue' },
                ],
                highlightSquares: [
                  { square: 'e5', brush: 'green' },
                  { square: 'h7', brush: 'red' },
                ],
              },
            ],
            memoryRule:
              'Si el rival cambia ...Axg3 con su rey ya en g8, come hxg3 sin enrocar todavía y lanza Ce5 + presión por la columna h.',
          },
        ],
      },
      18: {
        narracion:
          'Aunque ya enrocaste, recapturas igualmente con hxg3: la estructura queda súper sana, controlas f4 y el peón de g3 frena cualquier contraataque en casillas oscuras mientras las torres se centralizan.',
        visualArrows: [
          { from: 'h2', to: 'g3', brush: 'green' },
          { from: 'g3', to: 'f4', brush: 'blue' },
        ],
        visualSquares: [{ square: 'g3', brush: 'green' }],
      },
      20: {
        narracion:
          'La dama sale a e2 para conectar las torres y apoyar el avance temático e4, despejando d1 para que la torre vigile el centro.',
        visualArrows: [
          { from: 'd1', to: 'e2', brush: 'green' },
          { from: 'e3', to: 'e4', brush: 'blue' },
        ],
        visualSquares: [{ square: 'e4', brush: 'blue' }],
      },
      22: {
        narracion:
          'Una sutileza posicional excelente: el alfil de d3 chocaba contra la barrera ...g6, así que lo reubicas en b5 para presionar c6 y neutralizar el contrajuego negro sobre d4.',
        realThreat: 'Presiona el caballo de c6 y amenaza doblar la estructura negra en el flanco de dama.',
        visualArrows: [
          { from: 'd3', to: 'b5', brush: 'green' },
          { from: 'b5', to: 'c6', brush: 'red' },
        ],
        visualSquares: [{ square: 'c6', brush: 'yellow' }],
      },
      24: {
        narracion:
          'La torre de f1 entra en la columna d para respaldar tu peón central y preparar la ruptura e4 o un oportuno dxc5.',
        visualArrows: [
          { from: 'f1', to: 'd1', brush: 'green' },
          { from: 'd1', to: 'd5', brush: 'blue' },
        ],
        visualSquares: [{ square: 'd4', brush: 'green' }],
      },
    },
    planVisuals: {
      structureZones: [
        { square: 'c3', tone: 'green' },
        { square: 'd4', tone: 'green' },
        { square: 'e3', tone: 'green' },
        { square: 'e5', tone: 'blue' },
        { square: 'd5', tone: 'yellow' },
        { square: 'c5', tone: 'yellow' },
      ],
      structureHighlights: [
        { square: 'c3', brush: 'green' },
        { square: 'd4', brush: 'green' },
        { square: 'e3', brush: 'green' },
      ],
      structureArrows: [
        { from: 'c3', to: 'd4', brush: 'green' },
        { from: 'e3', to: 'd4', brush: 'green' },
      ],
      whiteArrows: [
        { from: 'e3', to: 'e4', brush: 'green' },
        { from: 'f3', to: 'e5', brush: 'green' },
        { from: 'b5', to: 'c6', brush: 'blue' },
      ],
      whiteZones: [
        { square: 'e4', tone: 'green' },
        { square: 'e5', tone: 'green' },
      ],
      blackArrows: [
        { from: 'c5', to: 'd4', brush: 'yellow' },
        { from: 'e6', to: 'e5', brush: 'red' },
      ],
      blackZones: [
        { square: 'd4', tone: 'yellow' },
        { square: 'e5', tone: 'red' },
      ],
      linkedPawnStructureLabel: 'Pirámide Londres c3-d4-e3 vs tensión central ...c5/...d5',
      rememberSummary:
        'Alfil a f4 antes de e3, pirámide c3-d4-e3 completa, Ag3 sin miedo ante ...Ad6 y rompe en el centro con e4 o Ce5 solo con todas tus piezas coordinadas.',
    },
  },

  // ==========================================================================
  // 2. CONTRA RUPTURA TEMPRANA DEL CENTRO (lo-vs-c5-e6)
  // 1.d4 d5 2.Bf4 c5 3.e3 Nc6 4.c3 Nf6 5.Nd2 e6 6.Ngf3 Bd6 7.Bg3 c4
  // 8.a4 O-O 9.b3 cxb3 10.Qxb3 Bxg3 11.hxg3 Qc7 12.Bd3 e5 13.dxe5 Nxe5
  // ==========================================================================
  'lo-vs-c5-e6': {
    plies: {
      3: {
        narracion:
          'Las Negras golpean tu centro de inmediato con 2...c5 antes de sacar el caballo de rey. Quieren castigar cualquier piloto automático blanco acumulando presión sobre d4 y b2.',
        realThreat: 'Presiona d4 y abre la diagonal d8-a5 para un posible ...Db6 tocando b2.',
        visualArrows: [
          { from: 'c7', to: 'c5', brush: 'yellow' },
          { from: 'c5', to: 'd4', brush: 'red' },
        ],
        visualSquares: [
          { square: 'd4', brush: 'yellow' },
          { square: 'b2', brush: 'red' },
        ],
      },
      5: {
        narracion:
          'Con 3...Cc6 las Negras suman otro atacante sobre d4 y vigilan e5. Antes de sacar tu caballo de rey a f3, debes blindar la pirámide y seguir el orden moderno.',
        visualArrows: [
          { from: 'b8', to: 'c6', brush: 'yellow' },
          { from: 'c6', to: 'd4', brush: 'red' },
        ],
        visualSquares: [{ square: 'd4', brush: 'yellow' }],
        sidelines: [
          {
            id: 'lo-c5-poisoned-b2',
            kind: 'trap_punish',
            title: 'El peón envenenado de b2 (3...Db6?!)',
            deviator: 'b',
            triggerSan: 'Qb6',
            replacesMainPly: true,
            verdict: 'trampa',
            whyTempting:
              'Como aún no jugaste c3 ni Cd2, las Negras creen poder robar el peón indefenso de b2 al instante con 3...Db6, sin ver que su dama quedará atrapada mientras desarrollas con tiempos.',
            steps: [
              {
                san: 'Nc3',
                explanation:
                  '¡No defiendas b2! Saca el caballo a c3 preparando el salto letal Cb5 hacia c7. Si la dama come en b2, se encierra sola.',
                arrows: [
                  { from: 'b1', to: 'c3', brush: 'green' },
                  { from: 'c3', to: 'b5', brush: 'blue' },
                ],
                highlightSquares: [
                  { square: 'b5', brush: 'blue' },
                  { square: 'c7', brush: 'red' },
                ],
              },
              {
                san: 'Qxb2',
                explanation:
                  'Las Negras pican el cebo y atacan la torre de a1, pero su dama está en la esquina sin vías limpias de regreso.',
                arrows: [{ from: 'b6', to: 'b2', brush: 'red' }],
                highlightSquares: [{ square: 'b2', brush: 'red' }],
              },
              {
                san: 'Nb5',
                explanation:
                  '¡Golpe maestro! Amenazas el doble real-torre Cc7+ (apoyado por el alfil de f4) y cierras la casilla a3 de escape.',
                arrows: [
                  { from: 'c3', to: 'b5', brush: 'green' },
                  { from: 'b5', to: 'c7', brush: 'red' },
                  { from: 'f4', to: 'c7', brush: 'red' },
                ],
                highlightSquares: [
                  { square: 'b5', brush: 'green' },
                  { square: 'c7', brush: 'red' },
                ],
              },
              {
                san: 'Na6',
                explanation:
                  'Única jugada para evitar la horquilla en c7, pero el caballo queda horrible en el borde y tras 6.Tb1 Dxa2 7.Ta1 las Blancas arrollan por desarrollo.',
                arrows: [
                  { from: 'b8', to: 'a6', brush: 'yellow' },
                  { from: 'a1', to: 'b1', brush: 'blue' },
                ],
                highlightSquares: [{ square: 'a6', brush: 'red' }],
              },
            ],
            memoryRule:
              'Si el rival juega ...Db6 antes de que tú hagas c3, entrega b2 con 4.Cc3! y castiga ...Dxb2 con 5.Cb5! amenazando Cc7+.',
          },
        ],
      },
      8: {
        narracion:
          'El orden moderno 5.Cd2 antes que Cgf3 es pura profilaxis: despeja la casilla b1 para la dama blanca (clave táctica si las Negras intentan ...Db6 y ...Af5) y controla e4 sin estorbar al peón de c3.',
        visualArrows: [
          { from: 'b1', to: 'd2', brush: 'green' },
          { from: 'd2', to: 'e4', brush: 'blue' },
        ],
        visualSquares: [
          { square: 'b1', brush: 'blue' },
          { square: 'e4', brush: 'blue' },
        ],
      },
      9: {
        narracion:
          'Las Negras abren camino a su alfil hacia d6 para retar a tu alfil de f4, asumiendo el precio clásico del Londres: su propio alfil de c8 queda encerrado detrás de la cadena.',
        visualArrows: [
          { from: 'e7', to: 'e6', brush: 'yellow' },
          { from: 'f8', to: 'd6', brush: 'blue' },
        ],
        visualSquares: [{ square: 'c8', brush: 'red' }],
        sidelines: [
          {
            id: 'lo-c5-qb6-bf5-trap',
            kind: 'trap_punish',
            title: 'Celada mortal con 5...Db6 y ...Af5??',
            deviator: 'b',
            triggerSan: 'Qb6',
            replacesMainPly: true,
            verdict: 'buena',
            whyTempting:
              'Las Negras salen a por b2 con 5...Db6. Si tras 6.Db3 c4 7.Dc2 se confían y atacan tu dama con 7...Af5??, el orden moderno con Cd2 ya hecho les cuesta una pieza limpia.',
            steps: [
              {
                san: 'Qb3',
                explanation:
                  'Enfrentas damas inmediatamente defendiendo b2 sin deformar tus peones.',
                arrows: [
                  { from: 'd1', to: 'b3', brush: 'green' },
                  { from: 'b3', to: 'b6', brush: 'blue' },
                ],
                highlightSquares: [{ square: 'b3', brush: 'green' }],
              },
              {
                san: 'c4',
                explanation:
                  'Las Negras ganan espacio y obligan a retirar la dama.',
                arrows: [{ from: 'c5', to: 'c4', brush: 'yellow' }],
                highlightSquares: [{ square: 'c4', brush: 'yellow' }],
              },
              {
                san: 'Qc2',
                explanation:
                  'Te retiras a c2 preparando b3... y tendiendo la celada si las Negras cometen el error natural 7...Af5??.',
                arrows: [
                  { from: 'b3', to: 'c2', brush: 'green' },
                  { from: 'c2', to: 'f5', brush: 'blue' },
                ],
                highlightSquares: [{ square: 'c2', brush: 'green' }],
              },
              {
                san: 'Bf5',
                explanation:
                  '¡El error de club! Parece ganar un tiempo sobre tu dama, pero olvida que b1 está libre gracias a 5.Cd2.',
                arrows: [{ from: 'c8', to: 'f5', brush: 'red' }],
                highlightSquares: [{ square: 'f5', brush: 'red' }],
              },
              {
                san: 'Qxf5',
                explanation:
                  '¡Capturas el alfil gratis! Si 8...Dxb2, juegas 9.Db1! encerrando y forzando el cambio de la dama negra con pieza de más (9...Dxb1+ 10.Txb1).',
                arrows: [
                  { from: 'c2', to: 'f5', brush: 'green' },
                  { from: 'f5', to: 'b1', brush: 'blue' },
                ],
                highlightSquares: [
                  { square: 'f5', brush: 'green' },
                  { square: 'b1', brush: 'blue' },
                ],
              },
            ],
            memoryRule:
              'Con el caballo ya en d2 (b1 libre), tras Db3 c4 Dc2 si el rival juega ...Af5?? cómete el alfil con Dxf5 y responde a ...Dxb2 con Db1!.',
          },
        ],
      },
      12: {
        narracion:
          'Vuelves a aplicar la regla de oro del Londres: 7.Ag3 mantiene vivo tu alfil y disuade ...Axg3 por la apertura de la columna h.',
        visualArrows: [
          { from: 'f4', to: 'g3', brush: 'green' },
          { from: 'h2', to: 'g3', brush: 'blue' },
        ],
        visualSquares: [{ square: 'g3', brush: 'green' }],
        sidelines: [
          {
            id: 'lo-c5-avoid-bxd6',
            kind: 'trap_avoid',
            title: 'Evitar 7.Axd6? regalando actividad gratis',
            deviator: 'w',
            triggerSan: 'Bxd6',
            replacesMainPly: true,
            verdict: 'imprecisa',
            whyTempting:
              'Muchos jugadores cambian en d6 por miedo a doblarse los peones, sin darse cuenta de que cambian su mejor pieza y activan gratis la dama negra.',
            steps: [
              {
                san: 'Qxd6',
                explanation:
                  'La dama negra recaptura en d6 dominando el centro y preparando el golpe liberador ...e5 sin ningún esfuerzo.',
                arrows: [
                  { from: 'd8', to: 'd6', brush: 'red' },
                  { from: 'd6', to: 'e5', brush: 'red' },
                ],
                highlightSquares: [{ square: 'd6', brush: 'red' }],
              },
              {
                san: 'Bd3',
                explanation:
                  'Aunque las Blancas desarrollen rápido, ya no controlan la casilla e5 con el alfil de casillas oscuras.',
                arrows: [{ from: 'f1', to: 'd3', brush: 'yellow' }],
              },
              {
                san: 'e5',
                explanation:
                  '¡Ruptura instantánea! Las Negras liberan su alfil de c8 y toman la iniciativa central.',
                arrows: [{ from: 'e6', to: 'e5', brush: 'red' }],
                highlightSquares: [{ square: 'e5', brush: 'red' }],
              },
            ],
            memoryRule:
              'Ante ...Ad6 nunca cambies tú con Axd6: retira siempre a Ag3 y haz que sean las Negras quienes paguen el precio de abrir tu columna h.',
          },
        ],
      },
      14: {
        narracion:
          'Ante la expansión negra 7...c4, no te dejes ahogar: 8.a4 frena en seco ...b5 y prepara la ruptura inmediata 9.b3 para desmantelar la cadena negra y abrir la columna a.',
        visualArrows: [
          { from: 'a2', to: 'a4', brush: 'green' },
          { from: 'b2', to: 'b3', brush: 'blue' },
        ],
        visualSquares: [
          { square: 'b5', brush: 'blue' },
          { square: 'c4', brush: 'yellow' },
        ],
      },
      16: {
        narracion:
          '¡Golpe posicional exacto! 9.b3 ataca la punta de la cadena negra en c4; como 8.a4 impidió ...b5, las Negras no pueden sostenerla y te ceden el control del flanco de dama.',
        realThreat: 'Amenaza bxc4 ganando espacio y deshaciendo la cuña de peones negra.',
        visualArrows: [
          { from: 'b2', to: 'b3', brush: 'green' },
          { from: 'b3', to: 'c4', brush: 'red' },
        ],
        visualSquares: [{ square: 'c4', brush: 'red' }],
      },
      20: {
        narracion:
          'Con 11.hxg3 abres la columna h justo antes de definir tu enroque. Tu rey todavía está seguro en el centro o listo para ir al flanco de dama si conviene, mientras la torre de h1 ya mira hacia h7.',
        visualArrows: [
          { from: 'h2', to: 'g3', brush: 'green' },
          { from: 'h1', to: 'h7', brush: 'blue' },
        ],
        visualSquares: [{ square: 'h7', brush: 'red' }],
      },
      22: {
        narracion:
          'Desarrollas el alfil a d3 apuntando a h7 y defendiendo e4; ahora las Negras se ven forzadas a buscar contrajuego inmediato con 12...e5 antes de quedarse sin espacio.',
        visualArrows: [
          { from: 'f1', to: 'd3', brush: 'green' },
          { from: 'd3', to: 'h7', brush: 'red' },
        ],
        visualSquares: [{ square: 'h7', brush: 'red' }],
      },
    },
    planVisuals: {
      structureZones: [
        { square: 'c3', tone: 'green' },
        { square: 'e3', tone: 'green' },
        { square: 'g3', tone: 'green' },
        { square: 'd5', tone: 'yellow' },
        { square: 'h7', tone: 'red' },
      ],
      structureHighlights: [
        { square: 'h1', brush: 'green' },
        { square: 'd5', brush: 'yellow' },
        { square: 'h7', brush: 'red' },
      ],
      structureArrows: [
        { from: 'h1', to: 'h7', brush: 'green' },
        { from: 'd3', to: 'h7', brush: 'red' },
      ],
      whiteArrows: [
        { from: 'd3', to: 'e4', brush: 'green' },
        { from: 'h1', to: 'h7', brush: 'red' },
        { from: 'b3', to: 'd5', brush: 'blue' },
      ],
      whiteZones: [
        { square: 'h7', tone: 'red' },
        { square: 'd5', tone: 'blue' },
      ],
      blackArrows: [
        { from: 'e5', to: 'd3', brush: 'yellow' },
        { from: 'c8', to: 'e6', brush: 'blue' },
      ],
      blackZones: [
        { square: 'd3', tone: 'yellow' },
        { square: 'c4', tone: 'blue' },
      ],
      linkedPawnStructureLabel: 'Columna h abierta + centro abierto contra peón d5 aislado potencial',
      rememberSummary:
        'Ante ...c5 temprano mantén el orden Cd2 antes de Cgf3; si las Negras cierran con ...c4, rómpeles la cadena con a4 y b3 sin perder nunca la presión sobre h7.',
    },
  },

  // ==========================================================================
  // 3. ATAQUE AL FLANCO DE REY (lo-ne5-attack)
  // 1.d4 d5 2.Bf4 Nf6 3.e3 e6 4.Nd2 Bd6 5.Bg3 O-O 6.Ngf3 b6
  // 7.Bd3 Bb7 8.Ne5 c5 9.c3 Qc7 10.O-O Nc6 11.Nxc6 Bxc6 12.Bxd6 Qxd6 13.f4 b5
  // ==========================================================================
  'lo-ne5-attack': {
    plies: {
      6: {
        narracion:
          'Al omitir ...c5 las Negras, juegas 4.Cd2 con total tranquilidad: reservas la pirámide c3-d4-e3 para más adelante y preparas el salto Ce5 respaldado por ambos caballos y el alfil de f4.',
        visualArrows: [
          { from: 'b1', to: 'd2', brush: 'green' },
          { from: 'd2', to: 'f3', brush: 'blue' },
        ],
        visualSquares: [{ square: 'e5', brush: 'blue' }],
      },
      8: {
        narracion:
          '5.Ag3 mantiene el alfil vivo en la diagonal h2-b8: en cuanto tu caballo salte a e5, este alfil y el peón de d4 serán los cimientos del ataque al enroque.',
        visualArrows: [
          { from: 'f4', to: 'g3', brush: 'green' },
          { from: 'h2', to: 'g3', brush: 'blue' },
        ],
        visualSquares: [{ square: 'g3', brush: 'green' }],
      },
      11: {
        narracion:
          'En lugar de golpear el centro con ...c5, las Negras optan por el lento fianchetto 6...b6 para liberar su alfil de c8. Esa demora te entrega el control absoluto de e5.',
        visualArrows: [
          { from: 'b7', to: 'b6', brush: 'yellow' },
          { from: 'c8', to: 'b7', brush: 'yellow' },
        ],
        visualSquares: [{ square: 'e5', brush: 'green' }],
        sidelines: [
          {
            id: 'lo-ne5-bxg3-hfile',
            kind: 'trap_punish',
            title: 'Si 6...Axg3? la columna h se cobra sola',
            deviator: 'b',
            triggerSan: 'Bxg3',
            replacesMainPly: true,
            verdict: 'mala',
            whyTempting:
              'Las Negras eliminan tu alfil de g3 esperando simplificar, pero ya tienen el rey en g8 y acaban de encender un ataque directo por la columna h.',
            steps: [
              {
                san: 'hxg3',
                explanation:
                  'Recapturas con el peón de h abriendo la columna h para tu torre sin gastar ni un tiempo.',
                arrows: [
                  { from: 'h2', to: 'g3', brush: 'green' },
                  { from: 'h1', to: 'h7', brush: 'red' },
                ],
                highlightSquares: [{ square: 'h7', brush: 'red' }],
              },
              {
                san: 'Nbd7',
                explanation:
                  'Las Negras buscan desarrollar rápido y preparar ...c5 o ...e5 para distraerte.',
                arrows: [{ from: 'b8', to: 'd7', brush: 'yellow' }],
              },
              {
                san: 'Ne5',
                explanation:
                  'Ocupas e5 abriendo la diagonal d1-h5 para tu dama y preparando Ad3 o g4-g5 con ataque arrollador al enroque.',
                arrows: [
                  { from: 'f3', to: 'e5', brush: 'green' },
                  { from: 'd1', to: 'h5', brush: 'blue' },
                ],
                highlightSquares: [
                  { square: 'e5', brush: 'green' },
                  { square: 'h7', brush: 'red' },
                ],
              },
            ],
            memoryRule:
              'Jamás enroques antes de tiempo si el rival puede comer ...Axg3: tras hxg3, tu torre en h1 y Ce5 lanzan un ataque inmediato sobre h7.',
          },
        ],
      },
      14: {
        narracion:
          '¡El salto temático 8.Ce5! Ocupas el puesto avanzado central antes de que las Negras puedan impedirlo, despejas la diagonal d1-h5 para tu dama y preparas f4 para sellar el dominio sobre el flanco de rey.',
        realThreat: 'Abre camino a Df3/Dh5 y prepara f4 cementando el puesto avanzado en e5.',
        visualArrows: [
          { from: 'f3', to: 'e5', brush: 'green' },
          { from: 'f2', to: 'f4', brush: 'blue' },
          { from: 'd1', to: 'h5', brush: 'blue' },
        ],
        visualSquares: [{ square: 'e5', brush: 'green' }],
        zoneSquares: [
          { square: 'e5', tone: 'green' },
          { square: 'h7', tone: 'red' },
        ],
        sidelines: [
          {
            id: 'lo-ne5-avoid-premature-e4',
            kind: 'trap_avoid',
            title: 'No romper con 8.e4?? antes de tiempo',
            deviator: 'w',
            triggerSan: 'e4',
            replacesMainPly: true,
            verdict: 'mala',
            whyTempting:
              'Con Ad3 y Cd2 ya puestos, 8.e4?? parece la ruptura soñada del Londres, pero las Negras tienen tres piezas controlando e4 (d5, Cf6 y Ab7) y te ganan una pieza limpia.',
            steps: [
              {
                san: 'dxe4',
                explanation:
                  'Las Negras abren la gran diagonal de su alfil de b7 justo sobre e4.',
                arrows: [
                  { from: 'd5', to: 'e4', brush: 'red' },
                  { from: 'b7', to: 'e4', brush: 'red' },
                ],
                highlightSquares: [{ square: 'e4', brush: 'red' }],
              },
              {
                san: 'Nxe4',
                explanation:
                  'Si recapturas con caballo intentando sostener el centro, empiezas una cascada de cambios perdedora.',
                arrows: [{ from: 'd2', to: 'e4', brush: 'yellow' }],
              },
              {
                san: 'Nxe4',
                explanation:
                  'Las Negras eliminan tu caballo y destapan al alfil de b7.',
                arrows: [{ from: 'f6', to: 'e4', brush: 'red' }],
              },
              {
                san: 'Bxe4',
                explanation:
                  'Si comes con alfil, 10...Axe4 gana pieza limpia porque el alfil de b7 estaba esperando al final de la diagonal.',
                arrows: [{ from: 'b7', to: 'e4', brush: 'red' }],
                highlightSquares: [{ square: 'e4', brush: 'red' }],
              },
            ],
            memoryRule:
              'Cuando el rival ya tiene alfil en b7 mirando a e4, olvida e4: clava el caballo en e5 (8.Ce5!) y ataca por el flanco de rey.',
          },
        ],
      },
      15: {
        narracion:
          'Las Negras reaccionan por fin con 8...c5 buscando contrajuego central antes de quedar asfixiadas por f4 y Df3.',
        visualArrows: [
          { from: 'c7', to: 'c5', brush: 'yellow' },
          { from: 'c5', to: 'd4', brush: 'red' },
        ],
        sidelines: [
          {
            id: 'lo-ne5-bxe5-blunder',
            kind: 'trap_punish',
            title: 'Cambiar 8...Axe5? desnuda el enroque negro',
            deviator: 'b',
            triggerSan: 'Bxe5',
            replacesMainPly: true,
            verdict: 'mala',
            whyTempting:
              'Muchos jugadores no aguantan el caballo en e5 y lo eliminan con 8...Axe5?, pero al entregar su alfil defensor de casillas oscuras reciben una cuña imparable en e5.',
            steps: [
              {
                san: 'dxe5',
                explanation:
                  'Recapturas con peón expulsando al caballo de f6, el principal guardián de h7.',
                arrows: [
                  { from: 'd4', to: 'e5', brush: 'green' },
                  { from: 'e5', to: 'f6', brush: 'red' },
                ],
                highlightSquares: [{ square: 'f6', brush: 'red' }],
              },
              {
                san: 'Nfd7',
                explanation:
                  'El caballo huye dejando completamente desprotegido el punto h7.',
                arrows: [{ from: 'f6', to: 'd7', brush: 'yellow' }],
              },
              {
                san: 'Qh5',
                explanation:
                  '¡Amenaza directa de mate en h7! Las Negras están obligadas a debilitar su enroque con ...g6 o ...h6.',
                arrows: [
                  { from: 'd1', to: 'h5', brush: 'green' },
                  { from: 'h5', to: 'h7', brush: 'red' },
                  { from: 'd3', to: 'h7', brush: 'red' },
                ],
                highlightSquares: [{ square: 'h7', brush: 'red' }],
              },
              {
                san: 'g6',
                explanation:
                  'Única defensa digna, pero ahora 11.Dh6 deja agujeros mortales en f6 y h6 sin alfil negro de casillas oscuras para taparlos.',
                arrows: [{ from: 'h5', to: 'h6', brush: 'blue' }],
                highlightSquares: [
                  { square: 'f6', brush: 'red' },
                  { square: 'h6', brush: 'red' },
                ],
              },
            ],
            memoryRule:
              'Si el rival captura tu caballo de e5 con ...Axe5?, come dxe5 echando al caballo de f6 y salta de inmediato con Dh5 amenazando mate en h7.',
          },
        ],
      },
      16: {
        narracion:
          'Solo ahora que las Negras jugaron ...c5 completas la pirámide con 9.c3: así blindas d4 sin haber gastado el tiempo antes de plantar el caballo en e5.',
        visualArrows: [
          { from: 'c2', to: 'c3', brush: 'green' },
          { from: 'c3', to: 'd4', brush: 'green' },
        ],
        visualSquares: [{ square: 'd4', brush: 'green' }],
      },
      24: {
        narracion:
          '¡El golpe típico 13.f4! Con los alfiles de casillas oscuras cambiados, este avance fija una enorme ventaja de espacio en el flanco de rey, prepara Tf3-h3 o g4 y controla de hierro la casilla e5.',
        visualArrows: [
          { from: 'f2', to: 'f4', brush: 'green' },
          { from: 'f4', to: 'e5', brush: 'blue' },
          { from: 'f1', to: 'f3', brush: 'blue' },
        ],
        visualSquares: [
          { square: 'f4', brush: 'green' },
          { square: 'e5', brush: 'blue' },
        ],
        zoneSquares: [
          { square: 'e5', tone: 'green' },
          { square: 'f4', tone: 'green' },
          { square: 'h7', tone: 'red' },
        ],
      },
    },
    planVisuals: {
      structureZones: [
        { square: 'c3', tone: 'green' },
        { square: 'd4', tone: 'green' },
        { square: 'e3', tone: 'green' },
        { square: 'f4', tone: 'green' },
        { square: 'e5', tone: 'blue' },
        { square: 'c5', tone: 'yellow' },
        { square: 'b5', tone: 'yellow' },
      ],
      structureHighlights: [
        { square: 'd4', brush: 'green' },
        { square: 'f4', brush: 'green' },
        { square: 'e5', brush: 'blue' },
      ],
      structureArrows: [
        { from: 'd4', to: 'e5', brush: 'green' },
        { from: 'f4', to: 'e5', brush: 'green' },
      ],
      whiteArrows: [
        { from: 'd2', to: 'f3', brush: 'green' },
        { from: 'f1', to: 'f3', brush: 'red' },
        { from: 'd3', to: 'h7', brush: 'red' },
      ],
      whiteZones: [
        { square: 'e5', tone: 'green' },
        { square: 'h7', tone: 'red' },
      ],
      blackArrows: [
        { from: 'c5', to: 'c4', brush: 'yellow' },
        { from: 'b5', to: 'b4', brush: 'yellow' },
      ],
      blackZones: [
        { square: 'c4', tone: 'yellow' },
        { square: 'b4', tone: 'yellow' },
      ],
      linkedPawnStructureLabel: 'Muro Stonewall/Londres c3-d4-e3-f4 dominando e5',
      rememberSummary:
        'Cuando el rival tarda en jugar ...c5, planta Ce5 primero, defiende d4 con c3 y lanza f4 seguido de Cf3-e5 y Tf3-h3 sobre el rey negro.',
    },
  },

  // ==========================================================================
  // 4. DUELO DE ALFILES (lo-vs-bf5)
  // 1.d4 d5 2.Bf4 Nf6 3.e3 Bf5 4.c4 e6 5.Nc3 Bb4 6.Qb3 Nc6
  // 7.Nf3 a5 8.a4 Ne4 9.cxd5 exd5 10.Bb5 O-O 11.O-O Ne7 12.Na2 c6 13.Nxb4 cxb5
  // ==========================================================================
  'lo-vs-bf5': {
    plies: {
      5: {
        narracion:
          'Las Negras copian el Londres sacando su alfil a f5. El detalle táctico clave es que al abandonar c8 dejan el peón de b7 completamente huérfano: ¡es hora de cambiar de guion!',
        visualArrows: [{ from: 'c8', to: 'f5', brush: 'yellow' }],
        visualSquares: [{ square: 'b7', brush: 'red' }],
      },
      6: {
        narracion:
          '¡Cambio de marcha inmediato con 4.c4! No juegues la pasiva c3 cuando el alfil negro ya salió a f5: atacas d5 y despejas la diagonal d1-b3 para bombardear el peón indefenso de b7.',
        realThreat: 'Presiona d5 y prepara Db3 atacando simultáneamente b7 y d5.',
        visualArrows: [
          { from: 'c2', to: 'c4', brush: 'green' },
          { from: 'c4', to: 'd5', brush: 'red' },
          { from: 'd1', to: 'b3', brush: 'blue' },
        ],
        visualSquares: [
          { square: 'd5', brush: 'yellow' },
          { square: 'b7', brush: 'red' },
        ],
      },
      7: {
        narracion:
          'Las Negras sostienen d5 con 4...e6, intentando completar su desarrollo antes de que tu presión sobre b7 se vuelva insoportable.',
        visualArrows: [{ from: 'e7', to: 'e6', brush: 'yellow' }],
        sidelines: [
          {
            id: 'lo-bf5-dxc4-blunder',
            kind: 'trap_punish',
            title: 'Aceptar el peón con 4...dxc4? regala el centro y b7',
            deviator: 'b',
            triggerSan: 'dxc4',
            replacesMainPly: true,
            verdict: 'imprecisa',
            whyTempting:
              'Algunos rivales capturan el peón de c4 pensando que ganan material o simplifican, pero ceden el centro y activan gratis tus piezas sobre b7.',
            steps: [
              {
                san: 'Bxc4',
                explanation:
                  'Recuperas el peón desarrollando el alfil con ganancia de tiempo y mirando a f7.',
                arrows: [
                  { from: 'f1', to: 'c4', brush: 'green' },
                  { from: 'c4', to: 'f7', brush: 'blue' },
                ],
                highlightSquares: [{ square: 'c4', brush: 'green' }],
              },
              {
                san: 'e6',
                explanation:
                  'Las Negras cierran la diagonal hacia f7, pero b7 sigue totalmente abandonado.',
                arrows: [{ from: 'e7', to: 'e6', brush: 'yellow' }],
              },
              {
                san: 'Qb3',
                explanation:
                  '¡Golpe inmediato sobre b7! Obligas a las Negras a debilitarse con ...b6 o ...Ae4 dejando el flanco de dama hecho jirones.',
                arrows: [
                  { from: 'd1', to: 'b3', brush: 'green' },
                  { from: 'b3', to: 'b7', brush: 'red' },
                ],
                highlightSquares: [{ square: 'b7', brush: 'red' }],
              },
            ],
            memoryRule:
              'Si contra 4.c4 el rival come 4...dxc4?, recupera con Axc4 y salta enseguida con Db3 castigando el peón débil de b7.',
          },
        ],
      },
      8: {
        narracion:
          'Desarrollas primero 5.Cc3 antes de sacar la dama: sumas otro atacante sobre d5 y evitas caer en la celada del peón envenenado de b7 con ...Cc6-b4.',
        visualArrows: [
          { from: 'b1', to: 'c3', brush: 'green' },
          { from: 'c3', to: 'd5', brush: 'blue' },
        ],
        visualSquares: [{ square: 'c3', brush: 'green' }],
        sidelines: [
          {
            id: 'lo-bf5-avoid-early-qb3',
            kind: 'trap_avoid',
            title: 'Cuidado con 5.Db3? y el peón envenenado de b7',
            deviator: 'w',
            triggerSan: 'Qb3',
            replacesMainPly: true,
            verdict: 'trampa',
            whyTempting:
              'Parece tentador atacar b7 una jugada antes con 5.Db3?, pero si luego comes 6.Dxb7??, el caballo negro salta a b4 amenazando Cc2+ y atrapando a tu dama.',
            steps: [
              {
                san: 'Nc6',
                explanation:
                  'Las Negras dejan b7 indefenso a propósito: el caballo prepara el golpe letal ...Cb4.',
                arrows: [
                  { from: 'b8', to: 'c6', brush: 'red' },
                  { from: 'c6', to: 'b4', brush: 'red' },
                ],
                highlightSquares: [{ square: 'b4', brush: 'red' }],
              },
              {
                san: 'Qxb7',
                explanation:
                  'Si muerdes el peón de b7, caes de lleno en la celada clásica de la dama encerrada.',
                arrows: [{ from: 'b3', to: 'b7', brush: 'yellow' }],
              },
              {
                san: 'Nb4',
                explanation:
                  '¡Desastre! Amenazas el doble Cc2+ (rey y torre) y tras ...Tb8 tu dama queda cazada en el flanco de dama.',
                arrows: [
                  { from: 'c6', to: 'b4', brush: 'red' },
                  { from: 'b4', to: 'c2', brush: 'red' },
                ],
                highlightSquares: [
                  { square: 'c2', brush: 'red' },
                  { square: 'b7', brush: 'red' },
                ],
              },
            ],
            memoryRule:
              'Desarrolla 5.Cc3 antes de jugar Db3 para cubrir b4/c2 y nunca comas b7 si el rival puede responder ...Cb4 amenazando Cc2+.',
          },
        ],
      },
      10: {
        narracion:
          'Ahora sí, 6.Db3 es devastadora: atacas a la vez el peón de b7 y el alfil sin defensa de b4, obligando a las Negras a defender con 6...Cc6.',
        realThreat: 'Ataque doble simultáneo contra el alfil indefenso de b4 y el peón de b7.',
        visualArrows: [
          { from: 'd1', to: 'b3', brush: 'green' },
          { from: 'b3', to: 'b4', brush: 'red' },
          { from: 'b3', to: 'b7', brush: 'red' },
        ],
        visualSquares: [
          { square: 'b4', brush: 'red' },
          { square: 'b7', brush: 'red' },
        ],
      },
      11: {
        narracion:
          'Única jugada práctica de las Negras: 6...Cc6 defiende el alfil de b4 indirectamente al cerrar la columna b solo si... no, defiende b4 con el caballo y prepara ...Tb8 si fuera necesario.',
        visualArrows: [
          { from: 'b8', to: 'c6', brush: 'yellow' },
          { from: 'c6', to: 'b4', brush: 'yellow' },
        ],
        sidelines: [
          {
            id: 'lo-bf5-oo-blunder',
            kind: 'trap_punish',
            title: 'Si el rival enroca (6...O-O??), se deja el alfil de b4',
            deviator: 'b',
            triggerSan: 'O-O',
            replacesMainPly: true,
            verdict: 'trampa',
            whyTempting:
              'En partidas rápidas es muy común que el rival enroque en automático tras 5...Ab4 olvidando que el alfil quedó en el aire tras 6.Db3.',
            steps: [
              {
                san: 'Qxb4',
                explanation:
                  '¡Pieza limpia gratis! El alfil de b4 no tenía ningún defensor.',
                arrows: [{ from: 'b3', to: 'b4', brush: 'green' }],
                highlightSquares: [{ square: 'b4', brush: 'green' }],
              },
              {
                san: 'Nc6',
                explanation:
                  'Las Negras intentan ganar un tiempo atacando la dama, pero ya van con pieza entera de menos.',
                arrows: [{ from: 'b8', to: 'c6', brush: 'yellow' }],
              },
              {
                san: 'Qb3',
                explanation:
                  'Retrocedes con total calma a b3 manteniendo la presión sobre b7 y pieza completa de ventaja.',
                arrows: [
                  { from: 'b4', to: 'b3', brush: 'green' },
                  { from: 'b3', to: 'b7', brush: 'blue' },
                ],
                highlightSquares: [{ square: 'b7', brush: 'red' }],
              },
            ],
            memoryRule:
              'Cuando juegues 6.Db3 contra ...Ab4, comprueba siempre si el rival olvida defender su alfil de b4: ¡Dxb4 gana pieza al instante!',
          },
        ],
      },
      18: {
        narracion:
          'Con 10.Ab5 clavas el caballo de c6 contra el rey y neutralizas la presión negra en el centro; además liberas el enroque corto blanco.',
        realThreat: 'Clava al caballo de c6 y prepara O-O seguido de Tc1.',
        visualArrows: [
          { from: 'f1', to: 'b5', brush: 'green' },
          { from: 'b5', to: 'c6', brush: 'red' },
        ],
        visualSquares: [{ square: 'c6', brush: 'yellow' }],
      },
      22: {
        narracion:
          'Elegante maniobra 12.Ca2! para deshacerte de inmediato del molesto alfil negro de b4 y quedarte con pareja de alfiles y control de las casillas oscuras.',
        realThreat: 'Ataca directamente al alfil negro de b4 forzando su captura o retirada.',
        visualArrows: [
          { from: 'c3', to: 'a2', brush: 'green' },
          { from: 'a2', to: 'b4', brush: 'red' },
        ],
        visualSquares: [{ square: 'b4', brush: 'red' }],
      },
    },
    planVisuals: {
      structureZones: [
        { square: 'a4', tone: 'green' },
        { square: 'd4', tone: 'green' },
        { square: 'e3', tone: 'green' },
        { square: 'b5', tone: 'red' },
        { square: 'a5', tone: 'red' },
        { square: 'd5', tone: 'yellow' },
      ],
      structureHighlights: [
        { square: 'b5', brush: 'red' },
        { square: 'a5', brush: 'red' },
        { square: 'b4', brush: 'green' },
      ],
      structureArrows: [
        { from: 'a4', to: 'b5', brush: 'green' },
        { from: 'b3', to: 'b5', brush: 'green' },
      ],
      whiteArrows: [
        { from: 'a4', to: 'b5', brush: 'green' },
        { from: 'f1', to: 'c1', brush: 'blue' },
        { from: 'b4', to: 'd3', brush: 'blue' },
      ],
      whiteZones: [
        { square: 'b5', tone: 'red' },
        { square: 'c7', tone: 'blue' },
      ],
      blackArrows: [
        { from: 'a5', to: 'b4', brush: 'yellow' },
        { from: 'e4', to: 'd2', brush: 'red' },
      ],
      blackZones: [
        { square: 'c4', tone: 'yellow' },
        { square: 'e4', tone: 'yellow' },
      ],
      linkedPawnStructureLabel: 'Peones doblados negros en b5/a5 bajo fuego blanco',
      rememberSummary:
        'Si las Negras copian con ...Af5, rompe el piloto automático: 4.c4!, 5.Cc3 y 6.Db3 atacando b7 y castigando la ausencia del alfil en el flanco de dama.',
    },
  },

  // ==========================================================================
  // 5. CONTRA ESTRUCTURA ESLAVA (lo-vs-slav-bf5)
  // 1.d4 d5 2.Bf4 Nf6 3.e3 c6 4.Nd2 Bf5 5.c4 e6 6.Qb3 Qb6 7.c5 Qxb3
  // 8.axb3 Be7 9.b4 O-O 10.h4 Nbd7 11.Nb3 Rfc8 12.Nf3 a6 13.h5 h6
  // ==========================================================================
  'lo-vs-slav-bf5': {
    plies: {
      8: {
        narracion:
          'Exactamente el mismo principio táctico contra el espejo: en cuanto sale ...Af5 y abandona b7, cambias de esquema con 5.c4! para lanzar Db3 sobre el punto débil del flanco de dama.',
        realThreat: 'Prepara 6.Db3 golpeando b7 con ventaja inmediata.',
        visualArrows: [
          { from: 'c2', to: 'c4', brush: 'green' },
          { from: 'd1', to: 'b3', brush: 'blue' },
        ],
        visualSquares: [{ square: 'b7', brush: 'red' }],
      },
      10: {
        narracion:
          '6.Db3 golpea b7 y obliga a las Negras a enfrentar damas en b6 si no quieren ceder una debilidad crónica en el flanco de dama.',
        realThreat: 'Ataca directamente el peón indefenso de b7.',
        visualArrows: [
          { from: 'd1', to: 'b3', brush: 'green' },
          { from: 'b3', to: 'b7', brush: 'red' },
        ],
        visualSquares: [{ square: 'b7', brush: 'red' }],
      },
      11: {
        narracion:
          'Las Negras defienden b7 con 6...Db6, pero esa jugada tiene un coste enorme: ahora les clavarás la cuña 7.c5! con ganancia de tiempo sobre su dama.',
        visualArrows: [{ from: 'd8', to: 'b6', brush: 'yellow' }],
        sidelines: [
          {
            id: 'lo-slav-b6-weak',
            kind: 'trap_punish',
            title: 'Defender b7 con 6...b6? destroza las casillas claras',
            deviator: 'b',
            triggerSan: 'b6',
            replacesMainPly: true,
            verdict: 'mala',
            whyTempting:
              'Parece lógico salvar el peón avanzándolo, pero en la estructura Eslava ...c6 y ...b6 juntos dejan el peón de c6 atrasado y un agujero en c6/a6.',
            steps: [
              {
                san: 'cxd5',
                explanation:
                  'Abres de inmediato la columna c para atacar el peón débil que acaba de quedar atrás en c6.',
                arrows: [{ from: 'c4', to: 'd5', brush: 'green' }],
                highlightSquares: [{ square: 'c6', brush: 'red' }],
              },
              {
                san: 'exd5',
                explanation:
                  'Si comen con ...cxd5 la columna c es tuya igual; tras ...exd5 el peón de c6 queda colgado en una columna semiabierta.',
                arrows: [{ from: 'e6', to: 'd5', brush: 'yellow' }],
              },
              {
                san: 'Rc1',
                explanation:
                  'Ocupas la columna c apuntando directo a c6 y preparando Aa6 o Cgf3 con clara ventaja posicional.',
                arrows: [
                  { from: 'a1', to: 'c1', brush: 'green' },
                  { from: 'c1', to: 'c6', brush: 'red' },
                ],
                highlightSquares: [{ square: 'c6', brush: 'red' }],
              },
            ],
            memoryRule:
              'Si el rival defiende b7 con ...b6 en una Eslava, abre la columna c con cxd5 y clava Tc1 sobre el peón débil de c6.',
          },
        ],
      },
      12: {
        narracion:
          '¡La jugada estrella 7.c5! Ganas una tonelada de espacio en el flanco de dama atacando a la dama negra y obligándola prácticamente a cambiar en b3 para abrirte la columna a.',
        realThreat: 'Ataca a la dama negra de b6 y fija una cuña asfixiante sobre c6 y b7.',
        visualArrows: [
          { from: 'c4', to: 'c5', brush: 'green' },
          { from: 'c5', to: 'b6', brush: 'red' },
        ],
        visualSquares: [
          { square: 'c5', brush: 'green' },
          { square: 'b7', brush: 'red' },
        ],
        zoneSquares: [
          { square: 'b6', tone: 'blue' },
          { square: 'c5', tone: 'green' },
        ],
      },
      13: {
        narracion:
          'Las Negras aceptan el cambio de damas porque retirarse cede el peón de b7 gratis.',
        visualArrows: [{ from: 'b6', to: 'b3', brush: 'yellow' }],
        sidelines: [
          {
            id: 'lo-slav-qd8-blunder',
            kind: 'trap_punish',
            title: 'Retirar la dama 7...Dd8?? regala b7 y c6',
            deviator: 'b',
            triggerSan: 'Qd8',
            replacesMainPly: true,
            verdict: 'trampa',
            whyTempting:
              'A muchos jugadores de club no les gusta abrirte la columna a con ...Dxb3 y retiran la dama a d8, olvidando que b7 seguía colgando.',
            steps: [
              {
                san: 'Qxb7',
                explanation:
                  '¡Zarpazo letal! Cobras b7 atacando la torre de a8 y el peón de c6.',
                arrows: [
                  { from: 'b3', to: 'b7', brush: 'green' },
                  { from: 'b7', to: 'a8', brush: 'red' },
                  { from: 'b7', to: 'c6', brush: 'red' },
                ],
                highlightSquares: [
                  { square: 'a8', brush: 'red' },
                  { square: 'c6', brush: 'red' },
                ],
              },
              {
                san: 'Nbd7',
                explanation:
                  'Las Negras salvan la torre conectándola con la dama, pero no pueden defender c6.',
                arrows: [{ from: 'b8', to: 'd7', brush: 'yellow' }],
              },
              {
                san: 'Qxc6',
                explanation:
                  'Dos peones limpios de ventaja y un flanco de dama arrasado.',
                arrows: [{ from: 'b7', to: 'c6', brush: 'green' }],
                highlightSquares: [{ square: 'c6', brush: 'green' }],
              },
            ],
            memoryRule:
              'Tras 7.c5!, si el rival se retira con ...Dd8 para evitar axb3, captura inmediatamente 8.Dxb7 y luego Dxc6.',
          },
        ],
      },
      14: {
        narracion:
          'Recapturas siempre 8.axb3 (jamás Cxb3): abres la columna a para tu torre de a1 sin moverla y construyes la avalancha b4-b5 que asfixiará todo el flanco de dama negro.',
        visualArrows: [
          { from: 'a2', to: 'b3', brush: 'green' },
          { from: 'a1', to: 'a7', brush: 'blue' },
          { from: 'b3', to: 'b4', brush: 'blue' },
        ],
        visualSquares: [{ square: 'a7', brush: 'red' }],
      },
      18: {
        narracion:
          '10.h4! es una profilaxis ofensiva de gran maestro: impide ...Ch5 (que querría cazar tu alfil de f4) y prepara h5-h6 para ganar espacio también en el ala de rey.',
        visualArrows: [
          { from: 'h2', to: 'h4', brush: 'green' },
          { from: 'h4', to: 'h5', brush: 'blue' },
        ],
        visualSquares: [{ square: 'g5', brush: 'blue' }],
      },
      19: {
        narracion:
          'Las Negras desarrollan el caballo de dama con cautela para sostener b6 y preparar la ruptura liberadora ...b6 sin caer en trampas sobre la columna a.',
        visualArrows: [{ from: 'b8', to: 'd7', brush: 'yellow' }],
        sidelines: [
          {
            id: 'lo-slav-b6-ba6-trap',
            kind: 'trap_punish',
            title: 'Romper demasiado pronto con 10...b6?? pierde material',
            deviator: 'b',
            triggerSan: 'b6',
            replacesMainPly: true,
            verdict: 'trampa',
            whyTempting:
              'Las Negras quieren deshacerse ya de tu cuña en c5 con 10...b6??, pero olvidan que la diagonal f1-a6 está vacía y la torre de a8 queda encerrada.',
            steps: [
              {
                san: 'Ba6',
                explanation:
                  '¡Golpe posicional y táctico! Tu alfil invade a6 amenazando Ab7 ganando la torre de a8 y dominando c8.',
                arrows: [
                  { from: 'f1', to: 'a6', brush: 'green' },
                  { from: 'a6', to: 'c8', brush: 'red' },
                  { from: 'a6', to: 'b7', brush: 'blue' },
                ],
                highlightSquares: [
                  { square: 'a6', brush: 'green' },
                  { square: 'a8', brush: 'red' },
                ],
              },
              {
                san: 'Nxa6',
                explanation:
                  'Las Negras se ven forzadas a entregar su caballo en a6 para no perder la torre entera en a8.',
                arrows: [{ from: 'b8', to: 'a6', brush: 'yellow' }],
              },
              {
                san: 'Rxa6',
                explanation:
                  'Tu torre invade la sexta fila atacando b6 y a7; tras bxc5, el flanco de dama negro se desmorona.',
                arrows: [
                  { from: 'a1', to: 'a6', brush: 'green' },
                  { from: 'a6', to: 'a7', brush: 'red' },
                ],
                highlightSquares: [
                  { square: 'a6', brush: 'green' },
                  { square: 'c6', brush: 'red' },
                ],
              },
            ],
            memoryRule:
              'En el final con c5 y columna a abierta, vigila siempre el golpe Aa6! cuando el rival empuje ...b6 antes de sacar su caballo de b8.',
          },
        ],
      },
      20: {
        narracion:
          'Con 11.Cb3 el caballo apunta hacia la casilla de oro a5, desde donde atacará simultáneamente b7 y c6 multiplicando la presión de la columna a.',
        visualArrows: [
          { from: 'd2', to: 'b3', brush: 'green' },
          { from: 'b3', to: 'a5', brush: 'blue' },
        ],
        visualSquares: [
          { square: 'a5', brush: 'blue' },
          { square: 'b7', brush: 'red' },
        ],
      },
    },
    planVisuals: {
      structureZones: [
        { square: 'c5', tone: 'green' },
        { square: 'b4', tone: 'green' },
        { square: 'd4', tone: 'green' },
        { square: 'b7', tone: 'red' },
        { square: 'c6', tone: 'red' },
        { square: 'a6', tone: 'yellow' },
      ],
      structureHighlights: [
        { square: 'c5', brush: 'green' },
        { square: 'b4', brush: 'green' },
        { square: 'b7', brush: 'red' },
        { square: 'c6', brush: 'red' },
      ],
      structureArrows: [
        { from: 'a1', to: 'a6', brush: 'green' },
        { from: 'b4', to: 'b5', brush: 'blue' },
      ],
      whiteArrows: [
        { from: 'b3', to: 'a5', brush: 'green' },
        { from: 'b4', to: 'b5', brush: 'blue' },
        { from: 'f1', to: 'e2', brush: 'blue' },
      ],
      whiteZones: [
        { square: 'a5', tone: 'green' },
        { square: 'b7', tone: 'red' },
      ],
      blackArrows: [
        { from: 'b7', to: 'b6', brush: 'yellow' },
        { from: 'e6', to: 'e5', brush: 'yellow' },
      ],
      blackZones: [
        { square: 'b6', tone: 'yellow' },
        { square: 'c5', tone: 'yellow' },
      ],
      linkedPawnStructureLabel: 'Cuña ganadora c5-b4 + columna a abierta contra peones atrasados b7/c6',
      rememberSummary:
        'Contra la Eslava con ...Af5 juega c4, Db3 y ante ...Db6 clava 7.c5! para abrir la columna a con axb3, plantar Ca5 y apretar b7 y c6.',
    },
  },

  // ==========================================================================
  // 6. CONTRA DAMA ACTIVA (lo-vs-qb6)
  // 1.d4 d5 2.Bf4 c5 3.e3 Nc6 4.c3 Qb6 5.Qb3 c4 6.Qxb6 axb6
  // 7.Nd2 b5 8.e4 e6 9.Ngf3 Nf6 10.Be2 Be7 11.O-O O-O
  // ==========================================================================
  'lo-vs-qb6': {
    plies: {
      7: {
        narracion:
          'El reto clásico contra el Londres: las Negras aprovechan que tu alfil salió a f4 para atacar inmediatamente el peón huérfano de b2 con 4...Db6.',
        realThreat: 'Ataca directamente el peón indefenso de b2.',
        visualArrows: [
          { from: 'd8', to: 'b6', brush: 'red' },
          { from: 'b6', to: 'b2', brush: 'red' },
        ],
        visualSquares: [{ square: 'b2', brush: 'red' }],
      },
      8: {
        narracion:
          'La única respuesta limpia y ambiciosa: 5.Db3 defiende b2, enfrenta a la dama negra y garantiza que, si cambian, tú abrirás la columna a. Recuerda que aquí tu caballo sigue en b1, así que no puedes jugar Dc2.',
        visualArrows: [
          { from: 'd1', to: 'b3', brush: 'green' },
          { from: 'b3', to: 'b6', brush: 'blue' },
        ],
        visualSquares: [
          { square: 'b3', brush: 'green' },
          { square: 'b2', brush: 'green' },
        ],
        sidelines: [
          {
            id: 'lo-qb6-avoid-qc2',
            kind: 'trap_avoid',
            title: 'No jugar 5.Dc2? mientras el caballo siga en b1',
            deviator: 'w',
            triggerSan: 'Qc2',
            replacesMainPly: true,
            verdict: 'trampa',
            whyTempting:
              'Muchos aficionados mezclan las líneas y defienden b2 con 5.Dc2?, olvidando que sin Cd2 la casilla b1 está ocupada y 5...Af5! castiga a tu dama.',
            steps: [
              {
                san: 'Bf5',
                explanation:
                  '¡Golpe táctico inmediato! Ataca tu dama y, si la comes, b1 está tapada por el caballo de b1.',
                arrows: [
                  { from: 'c8', to: 'f5', brush: 'red' },
                  { from: 'f5', to: 'c2', brush: 'red' },
                ],
                highlightSquares: [
                  { square: 'c2', brush: 'red' },
                  { square: 'b1', brush: 'yellow' },
                ],
              },
              {
                san: 'Qxf5',
                explanation:
                  'Si intentas copiar la trampa de la línea con Cd2, aquí te llevas un disgusto enorme.',
                arrows: [{ from: 'c2', to: 'f5', brush: 'yellow' }],
              },
              {
                san: 'Qxb2',
                explanation:
                  'Las Negras capturan b2 y ganan tu torre de a1 porque no existe Db1! al estar b1 ocupada por tu propio caballo.',
                arrows: [
                  { from: 'b6', to: 'b2', brush: 'red' },
                  { from: 'b2', to: 'a1', brush: 'red' },
                ],
                highlightSquares: [
                  { square: 'a1', brush: 'red' },
                  { square: 'b1', brush: 'red' },
                ],
              },
            ],
            memoryRule:
              'Ante ...Db6 juega siempre Db3: nunca metas la dama en c2 mientras el caballo siga en b1 porque ...Af5 te destruye.',
          },
        ],
      },
      9: {
        narracion:
          'Las Negras empujan 5...c4 buscando espacio y evitando abrirte la columna a; pero a diferencia de la línea con Dc2, aquí puedes cambiar damas en b6 y golpear rápido en el centro con e4.',
        visualArrows: [{ from: 'c5', to: 'c4', brush: 'yellow' }],
        sidelines: [
          {
            id: 'lo-qb6-bf5-blunder',
            kind: 'trap_punish',
            title: 'Sacar 5...Af5? deja caer c5 y b7',
            deviator: 'b',
            triggerSan: 'Bf5',
            replacesMainPly: true,
            verdict: 'trampa',
            whyTempting:
              'Algunos rivales intentan desarrollar rápido con 5...Af5 antes de resolver la tensión, dejando el peón de c5 sin sostén y b7 expuesto.',
            steps: [
              {
                san: 'dxc5',
                explanation:
                  '¡Ganas un peón con ataque sobre la dama negra! Si cambian en b3, recuperas axb3 con peón limpio de más.',
                arrows: [
                  { from: 'd4', to: 'c5', brush: 'green' },
                  { from: 'c5', to: 'b6', brush: 'red' },
                ],
                highlightSquares: [{ square: 'c5', brush: 'green' }],
              },
              {
                san: 'Qxc5',
                explanation:
                  'Si recapturan con la dama para no quedar abajo en material, abandonan el peón de b7.',
                arrows: [{ from: 'b6', to: 'c5', brush: 'yellow' }],
              },
              {
                san: 'Qxb7',
                explanation:
                  '¡Peón limpio y ataque sobre el caballo de c6 y la torre de a8! Posición ganadora.',
                arrows: [
                  { from: 'b3', to: 'b7', brush: 'green' },
                  { from: 'b7', to: 'a8', brush: 'red' },
                  { from: 'b7', to: 'c6', brush: 'red' },
                ],
                highlightSquares: [
                  { square: 'b7', brush: 'green' },
                  { square: 'c6', brush: 'red' },
                ],
              },
            ],
            memoryRule:
              'Si ante 5.Db3 el rival no cierra con ...c4 ni defiende c5 (p. ej. 5...Af5?), golpea con 6.dxc5! y cobra b7.',
          },
        ],
      },
      10: {
        narracion:
          'Con 6.Dxb6 axb6 aceptas un final sin damas muy instructivo: las Negras doblan peones en la columna b y obtienen la columna a, pero tú vas a tomar todo el centro con 7.Cd2 y 8.e4!.',
        visualArrows: [{ from: 'b3', to: 'b6', brush: 'green' }],
        visualSquares: [
          { square: 'b6', brush: 'yellow' },
          { square: 'e4', brush: 'blue' },
        ],
      },
      13: {
        narracion:
          'Las Negras avanzan 7...b5 para proteger su cuña de c4 y lanzar la avalancha ...b4 en el flanco de dama.',
        visualArrows: [
          { from: 'b6', to: 'b5', brush: 'yellow' },
          { from: 'b5', to: 'c4', brush: 'yellow' },
        ],
        sidelines: [
          {
            id: 'lo-qb6-bf5-e4-tactic',
            kind: 'rival_alt',
            title: 'Si 7...Af5 sin ...b5, 8.e4! recupera c4 con ventaja',
            deviator: 'b',
            triggerSan: 'Bf5',
            replacesMainPly: true,
            verdict: 'imprecisa',
            whyTempting:
              'Si las Negras desarrollan 7...Af5 antes de asegurar c4 con ...b5, tu ruptura central e4 ataca el alfil y el peón de c4 a la vez.',
            steps: [
              {
                san: 'e4',
                explanation:
                  '¡Ruptura táctica! Atacas el alfil de f5 y liberas tu alfil de f1 sobre el peón indefenso de c4.',
                arrows: [
                  { from: 'e3', to: 'e4', brush: 'green' },
                  { from: 'e4', to: 'f5', brush: 'red' },
                  { from: 'f1', to: 'c4', brush: 'blue' },
                ],
                highlightSquares: [
                  { square: 'f5', brush: 'red' },
                  { square: 'c4', brush: 'red' },
                ],
              },
              {
                san: 'Bxe4',
                explanation:
                  'Las Negras cambian en e4 para no retirarse pasivamente.',
                arrows: [{ from: 'f5', to: 'e4', brush: 'yellow' }],
              },
              {
                san: 'Nxe4',
                explanation:
                  'Eliminas el alfil activo y, tras 9...dxe4, recapturas el peón de c4 con ventaja de pareja de alfiles y mejor estructura.',
                arrows: [{ from: 'd2', to: 'e4', brush: 'green' }],
              },
              {
                san: 'dxe4',
                explanation:
                  'Ahora 10.Axc4 te deja pareja de alfiles, centro sano y el peón de e4 negro convertido en objetivo.',
                arrows: [{ from: 'f1', to: 'c4', brush: 'green' }],
                highlightSquares: [{ square: 'c4', brush: 'green' }],
              },
            ],
            memoryRule:
              'En este final sin damas, si las Negras no juegan ...b5, golpea con e4! para castigar el peón suelto de c4.',
          },
        ],
      },
      14: {
        narracion:
          '¡El contraataque central que justifica toda la línea! 8.e4! reclama espacio en el centro justo cuando las Negras gastaron tiempos en el ala de dama; tu pareja de alfiles cobra vida.',
        realThreat: 'Amenaza dominar el centro con e5 o abrir líneas con exd5.',
        visualArrows: [
          { from: 'e3', to: 'e4', brush: 'green' },
          { from: 'e4', to: 'd5', brush: 'blue' },
        ],
        visualSquares: [
          { square: 'e4', brush: 'green' },
          { square: 'd4', brush: 'green' },
        ],
        zoneSquares: [
          { square: 'd4', tone: 'green' },
          { square: 'e4', tone: 'green' },
        ],
      },
    },
    planVisuals: {
      structureZones: [
        { square: 'c3', tone: 'green' },
        { square: 'd4', tone: 'green' },
        { square: 'e4', tone: 'green' },
        { square: 'b5', tone: 'yellow' },
        { square: 'c4', tone: 'yellow' },
      ],
      structureHighlights: [
        { square: 'd4', brush: 'green' },
        { square: 'e4', brush: 'green' },
        { square: 'b5', brush: 'yellow' },
        { square: 'c4', brush: 'yellow' },
      ],
      structureArrows: [
        { from: 'e4', to: 'e5', brush: 'green' },
        { from: 'b5', to: 'b4', brush: 'yellow' },
      ],
      whiteArrows: [
        { from: 'e4', to: 'e5', brush: 'green' },
        { from: 'a2', to: 'a3', brush: 'blue' },
        { from: 'f1', to: 'e1', brush: 'blue' },
      ],
      whiteZones: [
        { square: 'e5', tone: 'green' },
        { square: 'b4', tone: 'blue' },
      ],
      blackArrows: [
        { from: 'b5', to: 'b4', brush: 'red' },
        { from: 'a8', to: 'a2', brush: 'yellow' },
      ],
      blackZones: [
        { square: 'b4', tone: 'red' },
        { square: 'a2', tone: 'yellow' },
      ],
      linkedPawnStructureLabel: 'Centro móvil blanco d4-e4 vs mayoría negra c4-b5 y columna a',
      rememberSummary:
        'Ante 4...Db6 juega 5.Db3 (nunca Dc2 con el caballo aún en b1); si cierran con 5...c4, cambia damas y golpea el centro de inmediato con 7.Cd2 y 8.e4!.',
    },
  },

  // ==========================================================================
  // 7. LONDRES MODERNO (lo-modern-nh5)
  // 1.d4 Nf6 2.Bf4 d5 3.e3 e6 4.Nf3 c5 5.Nbd2 Nc6 6.c3 cxd4 7.exd4 Nh5
  // 8.Be3 Bd6 9.Ne5 Nf6 10.f4 Qb6 11.Qb3 Ng8 12.Bd3 Nge7 13.O-O Qxb3
  // ==========================================================================
  'lo-modern-nh5': {
    plies: {
      11: {
        narracion:
          'Las Negras definen la estructura con 6...cxd4 antes de saltar a h5, tratando de crear una Carlsbad donde puedan cazar tu alfil de casillas oscuras.',
        visualArrows: [{ from: 'c5', to: 'd4', brush: 'yellow' }],
      },
      12: {
        narracion:
          'Recapturas 7.exd4 (nunca cxd4): abres la columna e para tu torre y garantizas que tu alfil de casillas claras tenga diagonales limpias, mientras dejas listo el puesto avanzado de e5.',
        visualArrows: [
          { from: 'e3', to: 'd4', brush: 'green' },
          { from: 'f3', to: 'e5', brush: 'blue' },
        ],
        visualSquares: [{ square: 'e5', brush: 'blue' }],
        zoneSquares: [
          { square: 'e1', tone: 'blue' },
          { square: 'e5', tone: 'blue' },
        ],
      },
      13: {
        narracion:
          'Como no jugaste la profiláctica h3 antes, las Negras saltan 7...Ch5 intentando cazar tu alfil de f4. Sin embargo, el caballo queda muy alejado en el borde y te da una jugada táctica brillante.',
        realThreat: 'Ataca al alfil de f4 intentando eliminar la pareja de alfiles blanca.',
        visualArrows: [
          { from: 'f6', to: 'h5', brush: 'yellow' },
          { from: 'h5', to: 'f4', brush: 'red' },
        ],
        visualSquares: [
          { square: 'f4', brush: 'red' },
          { square: 'h5', brush: 'yellow' },
        ],
      },
      14: {
        narracion:
          'Con calma total retiras 8.Ae3 (aquí no hace falta h3-Ah2): conservas tu alfil intacto, refuerzas d4 y dejas que el caballo negro en h5 pierda tiempos regresando a la partida.',
        visualArrows: [
          { from: 'f4', to: 'e3', brush: 'green' },
          { from: 'e3', to: 'd4', brush: 'green' },
        ],
        visualSquares: [
          { square: 'e3', brush: 'green' },
          { square: 'h5', brush: 'yellow' },
        ],
      },
      16: {
        narracion:
          '¡Golpe táctico y posicional 9.Ce5! Aunque el peón de e5 parece atacado dos veces por Cc6 y Ad6, el salto es 100% táctico porque el caballo negro de h5 quedó indefenso frente a tu dama de d1.',
        realThreat: 'Si las Negras capturan en e5, dxe5 descubre el ataque de tu dama sobre el caballo de h5.',
        visualArrows: [
          { from: 'f3', to: 'e5', brush: 'green' },
          { from: 'd1', to: 'h5', brush: 'red' },
        ],
        visualSquares: [
          { square: 'e5', brush: 'green' },
          { square: 'h5', brush: 'red' },
        ],
        sidelines: [
          {
            id: 'lo-nh5-nxe5-blunder',
            kind: 'trap_punish',
            title: 'Capturar 9...Cxe5?? pierde el caballo de h5',
            deviator: 'b',
            triggerSan: 'Nxe5',
            replacesMainPly: false,
            verdict: 'trampa',
            whyTempting:
              'A primera vista e5 parece un peón o caballo gratis (dos atacantes contra un peón), pero las Negras olvidan que el caballo de h5 está colgado en la diagonal de tu dama.',
            steps: [
              {
                san: 'dxe5',
                explanation:
                  'Recapturas atacando al alfil de d6... ¡y tu dama de d1 sigue mirando directamente al caballo sin defensa de h5!',
                arrows: [
                  { from: 'd4', to: 'e5', brush: 'green' },
                  { from: 'e5', to: 'd6', brush: 'red' },
                  { from: 'd1', to: 'h5', brush: 'red' },
                ],
                highlightSquares: [
                  { square: 'd6', brush: 'red' },
                  { square: 'h5', brush: 'red' },
                ],
              },
              {
                san: 'Bxe5',
                explanation:
                  'El alfil huye salvándose en e5, pero no puede rescatar a su compañero del borde.',
                arrows: [{ from: 'd6', to: 'e5', brush: 'yellow' }],
              },
              {
                san: 'Qxh5',
                explanation:
                  '¡Pieza limpia gratis! Además atacas al alfil de e5 y dominas todo el tablero.',
                arrows: [
                  { from: 'd1', to: 'h5', brush: 'green' },
                  { from: 'h5', to: 'e5', brush: 'red' },
                ],
                highlightSquares: [{ square: 'h5', brush: 'green' }],
              },
            ],
            memoryRule:
              'Con el caballo negro en h5, Ce5! está defendido tácticamente: tras ...Cxe5?? dxe5 ataca el alfil de d6 y el caballo de h5 a la vez.',
          },
        ],
      },
      18: {
        narracion:
          'Una vez que el caballo negro tuvo que volver humillado a f6, cementas tu puesto avanzado de e5 con 10.f4!: montas un muro imparable en el centro y abres paso a un ataque sobre el flanco de rey.',
        visualArrows: [
          { from: 'f2', to: 'f4', brush: 'green' },
          { from: 'f4', to: 'e5', brush: 'green' },
        ],
        visualSquares: [
          { square: 'e5', brush: 'green' },
          { square: 'f4', brush: 'green' },
        ],
        zoneSquares: [
          { square: 'e5', tone: 'green' },
          { square: 'f4', tone: 'green' },
        ],
      },
      19: {
        narracion:
          'Las Negras buscan aire atacando b2 con 10...Db6 para distraerte del flanco de rey.',
        realThreat: 'Ataca el peón de b2 aprovechando que el alfil está en e3.',
        visualArrows: [
          { from: 'd8', to: 'b6', brush: 'yellow' },
          { from: 'b6', to: 'b2', brush: 'red' },
        ],
        sidelines: [
          {
            id: 'lo-nh5-bxe5-fxe5',
            kind: 'trap_punish',
            title: 'Cambiar 10...Axe5? abre la columna f y cede Dh5!',
            deviator: 'b',
            triggerSan: 'Bxe5',
            replacesMainPly: true,
            verdict: 'mala',
            whyTempting:
              'Muchos jugadores cambian en e5 intentando aliviar la presión, pero tras fxe5 abren tu columna f y dejan a su rey sin refugio.',
            steps: [
              {
                san: 'fxe5',
                explanation:
                  'Recapturas con el peón de f expulsando al caballo de f6 y abriendo la columna f para tus torres.',
                arrows: [
                  { from: 'f4', to: 'e5', brush: 'green' },
                  { from: 'e5', to: 'f6', brush: 'red' },
                ],
                highlightSquares: [{ square: 'f6', brush: 'red' }],
              },
              {
                san: 'Nd7',
                explanation:
                  'El caballo debe retirarse a d7, abandonando la defensa del flanco de rey.',
                arrows: [{ from: 'f6', to: 'd7', brush: 'yellow' }],
              },
              {
                san: 'Qh5',
                explanation:
                  '¡Ataque feroz sobre f7! Amenazas Dxf7# o entrar en g4/h6 con la torre de f1 lista para doblar.',
                arrows: [
                  { from: 'd1', to: 'h5', brush: 'green' },
                  { from: 'h5', to: 'f7', brush: 'red' },
                ],
                highlightSquares: [{ square: 'f7', brush: 'red' }],
              },
            ],
            memoryRule:
              'Cuando ya jugaste f4 sosteniendo Ce5, si el rival cambia ...Axe5?, recaptura fxe5! para expulsar al caballo de f6 y entrar con Dh5.',
          },
        ],
      },
      20: {
        narracion:
          'Respondes 11.Db3 sin pestañear: aquí tu caballo está en d2 (NO en c3), así que no puedes regalar b2 esperando Cb5; defenderlo activamente con Db3 conserva todo tu dominio central.',
        visualArrows: [
          { from: 'd1', to: 'b3', brush: 'green' },
          { from: 'b3', to: 'b6', brush: 'blue' },
        ],
        visualSquares: [{ square: 'b3', brush: 'green' }],
        sidelines: [
          {
            id: 'lo-nh5-avoid-bd3-b2',
            kind: 'trap_avoid',
            title: 'No regalar b2 con 11.Ad3? sin caballo en c3',
            deviator: 'w',
            triggerSan: 'Bd3',
            replacesMainPly: true,
            verdict: 'mala',
            whyTempting:
              'Si confundes esta posición con el truco Cc3-Cb5 del peón envenenado, dejas caer b2 completamente gratis porque tu caballo está en d2.',
            steps: [
              {
                san: 'Qxb2',
                explanation:
                  'Las Negras comen el peón y atacan tanto la torre de a1 como el peón de c3.',
                arrows: [
                  { from: 'b6', to: 'b2', brush: 'red' },
                  { from: 'b2', to: 'a1', brush: 'red' },
                ],
                highlightSquares: [{ square: 'b2', brush: 'red' }],
              },
              {
                san: 'Rc1',
                explanation:
                  'Te ves obligado a salvar la torre pasivamente sin ninguna amenaza sobre la dama negra.',
                arrows: [{ from: 'a1', to: 'c1', brush: 'yellow' }],
              },
              {
                san: 'Qxa2',
                explanation:
                  'Las Negras se llevan un segundo peón gratis y tienen una retirada segura; sin Cc3-Cb5 el peón de b2 NO estaba envenenado.',
                arrows: [{ from: 'b2', to: 'a2', brush: 'red' }],
                highlightSquares: [{ square: 'a2', brush: 'red' }],
              },
            ],
            memoryRule:
              'El peón de b2 solo está envenenado si tienes el caballo disponible para Cc3-Cb5; con Cd2 y c3 ya jugados, defiéndelo con Db3.',
          },
        ],
      },
    },
    planVisuals: {
      structureZones: [
        { square: 'c3', tone: 'green' },
        { square: 'd4', tone: 'green' },
        { square: 'f4', tone: 'green' },
        { square: 'e5', tone: 'green' },
        { square: 'd5', tone: 'yellow' },
        { square: 'e6', tone: 'yellow' },
      ],
      structureHighlights: [
        { square: 'e5', brush: 'green' },
        { square: 'f4', brush: 'green' },
        { square: 'b3', brush: 'yellow' },
      ],
      structureArrows: [
        { from: 'd4', to: 'e5', brush: 'green' },
        { from: 'f4', to: 'e5', brush: 'green' },
      ],
      whiteArrows: [
        { from: 'a2', to: 'b3', brush: 'green' },
        { from: 'f1', to: 'f3', brush: 'blue' },
        { from: 'd3', to: 'h7', brush: 'red' },
      ],
      whiteZones: [
        { square: 'e5', tone: 'green' },
        { square: 'h7', tone: 'red' },
      ],
      blackArrows: [
        { from: 'f7', to: 'f6', brush: 'yellow' },
        { from: 'e7', to: 'f5', brush: 'yellow' },
      ],
      blackZones: [
        { square: 'f5', tone: 'yellow' },
        { square: 'e5', tone: 'red' },
      ],
      linkedPawnStructureLabel: 'Carlsbad / Stonewall con puesto avanzado e5 y columna a tras axb3',
      rememberSummary:
        'Ante ...cxd4 exd4 y ...Ch5, retira 8.Ae3 con calma, salta 9.Ce5! (tácticamente defendido por h5 suelto) y fija el centro con f4.',
    },
  },

  // ==========================================================================
  // 8. CONTRA INDIA DE REY (lo-vs-kid)
  // 1.d4 Nf6 2.Bf4 g6 3.Nc3 d5 4.e3 Bg7 5.h4 c5 6.Nb5 Na6 7.c3 Bd7
  // 8.a4 O-O 9.Nf3 Bxb5 10.axb5 Nc7 11.Be2 c4 12.Ne5 Nxb5 13.h5 a5
  // ==========================================================================
  'lo-vs-kid': {
    plies: {
      4: {
        narracion:
          'Contra el fianchetto 2...g6 abandonas el Londres lento y pasas al plan moderno más temido: 3.Cc3! amenaza tomar todo el centro con 4.e4, forzando a las Negras a parar el avance con 3...d5.',
        realThreat: 'Amenaza 4.e4 montando un centro ideal y el ataque Dd2-Ah6.',
        visualArrows: [
          { from: 'b1', to: 'c3', brush: 'green' },
          { from: 'e2', to: 'e4', brush: 'blue' },
        ],
        visualSquares: [{ square: 'e4', brush: 'blue' }],
      },
      5: {
        narracion:
          'Las Negras frenan 4.e4 ocupando d5, lo que a su vez deja la casilla b5 y el punto c7 vulnerables al plan moderno h4 + Cb5.',
        visualArrows: [{ from: 'd7', to: 'd5', brush: 'yellow' }],
        sidelines: [
          {
            id: 'lo-kid-bg7-e4',
            kind: 'trap_punish',
            title: 'Permitir 3...Ag7? regala el temible Ataque 150',
            deviator: 'b',
            triggerSan: 'Bg7',
            replacesMainPly: true,
            verdict: 'imprecisa',
            whyTempting:
              'Muchos jugadores de India de Rey juegan ...Ag7 en piloto automático, olvidando que sin ...d5 las Blancas montan el centro perfecto e4 + d4 y atacan h7.',
            steps: [
              {
                san: 'e4',
                explanation:
                  'Tomas el centro completo de inmediato preparando Dd2, Ah6 y O-O-O.',
                arrows: [
                  { from: 'e2', to: 'e4', brush: 'green' },
                  { from: 'd1', to: 'd2', brush: 'blue' },
                ],
                highlightSquares: [
                  { square: 'd4', brush: 'green' },
                  { square: 'e4', brush: 'green' },
                ],
              },
              {
                san: 'd6',
                explanation:
                  'Las Negras intentan sostener e5 y evitar que e5 eche al caballo de f6.',
                arrows: [{ from: 'd7', to: 'd6', brush: 'yellow' }],
              },
              {
                san: 'Qd2',
                explanation:
                  'Formas la batería letal Dd2-Af4 para cambiar el valioso alfil de g7 en h6 y enrocar largo con ataque directo de mate.',
                arrows: [
                  { from: 'd1', to: 'd2', brush: 'green' },
                  { from: 'f4', to: 'h6', brush: 'red' },
                ],
                highlightSquares: [{ square: 'h6', brush: 'red' }],
              },
            ],
            memoryRule:
              'Si contra 3.Cc3 el jugador de India de Rey sigue con 3...Ag7 sin impedir e4, lanza 4.e4!, 5.Dd2 y 6.Ah6 para arrasar su fianchetto.',
          },
        ],
      },
      8: {
        narracion:
          '¡El golpe moderno 5.h4! Como las Negras ya crearon un gancho en g6, lanzas inmediatamente la tormenta por la columna h para abrir líneas antes de que su rey pueda respirar.',
        realThreat: 'Prepara h5 abriendo la columna h directamente contra el fianchetto negro.',
        visualArrows: [
          { from: 'h2', to: 'h4', brush: 'green' },
          { from: 'h4', to: 'h5', brush: 'red' },
        ],
        visualSquares: [{ square: 'g6', brush: 'red' }],
        zoneSquares: [
          { square: 'h5', tone: 'red' },
          { square: 'g6', tone: 'red' },
        ],
      },
      9: {
        narracion:
          'Las Negras contraatacan el centro con 5...c5 (el único recurso sano), porque enrocar sin actividad las expone a un sacrificio demoledor en h5.',
        visualArrows: [{ from: 'c7', to: 'c5', brush: 'yellow' }],
        sidelines: [
          {
            id: 'lo-kid-oo-rxh5',
            kind: 'trap_punish',
            title: 'Enrocar pasivamente (5...O-O?) invita al sacrificio Txh5!',
            deviator: 'b',
            triggerSan: 'O-O',
            replacesMainPly: true,
            verdict: 'mala',
            whyTempting:
              'Parece natural poner el rey a salvo con 5...O-O, pero metes el rey justo en la línea de fuego del peón de h4 y la torre de h1.',
            steps: [
              {
                san: 'h5',
                explanation:
                  '¡Ataque directo al gancho g6! Si las Negras no capturan, hxg6 abre la columna h gratis.',
                arrows: [
                  { from: 'h4', to: 'h5', brush: 'green' },
                  { from: 'h5', to: 'g6', brush: 'red' },
                ],
                highlightSquares: [{ square: 'g6', brush: 'red' }],
              },
              {
                san: 'Nxh5',
                explanation:
                  'Las Negras intentan frenar el ataque capturando el peón de h5 con el caballo.',
                arrows: [{ from: 'f6', to: 'h5', brush: 'yellow' }],
              },
              {
                san: 'Rxh5',
                explanation:
                  '¡Sacrificio temático de calidad! Destruyes la estructura del enroque y dejas al rey negro completamente desnudo.',
                arrows: [{ from: 'h1', to: 'h5', brush: 'green' }],
                highlightSquares: [{ square: 'h5', brush: 'green' }],
              },
              {
                san: 'gxh5',
                explanation:
                  'Tras 8.Dxh5 el ataque con Ad3 hacia h7 es prácticamente imparable a nivel práctico.',
                arrows: [
                  { from: 'd1', to: 'h5', brush: 'green' },
                  { from: 'f1', to: 'd3', brush: 'blue' },
                ],
                highlightSquares: [{ square: 'h7', brush: 'red' }],
              },
            ],
            memoryRule:
              'Contra ...g6 y ...O-O temprano, empuja h4-h5 sin miedo: si responden ...Cxh5, el sacrificio Txh5! gxh5 Dxh5 arrasa el enroque.',
          },
        ],
      },
      10: {
        narracion:
          '¡Ataque en dos flancos a la vez! 6.Cb5! amenaza el doble letal 7.Cc7+ (apoyado por Af4), obligando a las Negras a deformar su desarrollo con la incómoda 6...Ca6.',
        realThreat: 'Amenaza 7.Cc7+ ganando la torre de a8.',
        visualArrows: [
          { from: 'c3', to: 'b5', brush: 'green' },
          { from: 'b5', to: 'c7', brush: 'red' },
          { from: 'f4', to: 'c7', brush: 'red' },
        ],
        visualSquares: [{ square: 'c7', brush: 'red' }],
      },
      11: {
        narracion:
          '6...Ca6 es prácticamente obligada para defender c7, aunque el caballo queda triste en la banda.',
        visualArrows: [
          { from: 'b8', to: 'a6', brush: 'yellow' },
          { from: 'a6', to: 'c7', brush: 'yellow' },
        ],
        sidelines: [
          {
            id: 'lo-kid-oo-nc7-fork',
            kind: 'trap_punish',
            title: 'Olvidar c7 con 6...O-O?? pierde la torre',
            deviator: 'b',
            triggerSan: 'O-O',
            replacesMainPly: true,
            verdict: 'trampa',
            whyTempting:
              'Muchos rivales subestiman 6.Cb5 y enrocan pensando que ya no hay jaque en c7, pero la torre de a8 sigue completamente atrapada.',
            steps: [
              {
                san: 'Nc7',
                explanation:
                  '¡Salto demoledor! Aunque ya no es jaque al rey, atacas la torre de a8 y el peón central de d5 a la vez.',
                arrows: [
                  { from: 'b5', to: 'c7', brush: 'green' },
                  { from: 'c7', to: 'a8', brush: 'red' },
                  { from: 'c7', to: 'd5', brush: 'red' },
                ],
                highlightSquares: [
                  { square: 'c7', brush: 'green' },
                  { square: 'a8', brush: 'red' },
                ],
              },
              {
                san: 'Nc6',
                explanation:
                  'No hay forma de salvar la torre sin perder aún más material.',
                arrows: [{ from: 'b8', to: 'c6', brush: 'yellow' }],
              },
              {
                san: 'Nxa8',
                explanation:
                  'Ganas una calidad limpia (y con un caballo listo para escapar o crear caos), con ventaja decisiva.',
                arrows: [{ from: 'c7', to: 'a8', brush: 'green' }],
                highlightSquares: [{ square: 'a8', brush: 'green' }],
              },
            ],
            memoryRule:
              'Tras 6.Cb5, si el rival enroca olvidando defender c7, 7.Cc7! gana la torre de a8 aunque no sea jaque.',
          },
        ],
      },
      22: {
        narracion:
          'Con 12.Ce5 entregas el peón lateral de b5 a cambio de una iniciativa tremenda: bloqueas el centro y preparas el golpe decisivo 13.h5! sobre el rey negro.',
        visualArrows: [
          { from: 'f3', to: 'e5', brush: 'green' },
          { from: 'h4', to: 'h5', brush: 'red' },
        ],
        visualSquares: [
          { square: 'e5', brush: 'green' },
          { square: 'g6', brush: 'red' },
        ],
      },
      24: {
        narracion:
          '¡El martillazo final 13.h5! Abres la columna h contra el enroque en fianchetto con el caballo plantado en e5 y el alfil de f4 listo para entrar en h6.',
        realThreat: 'Amenaza hxg6 abriendo la columna h directamente hacia h7.',
        visualArrows: [
          { from: 'h4', to: 'h5', brush: 'green' },
          { from: 'h5', to: 'g6', brush: 'red' },
          { from: 'h1', to: 'h7', brush: 'red' },
        ],
        visualSquares: [{ square: 'g6', brush: 'red' }],
      },
    },
    planVisuals: {
      structureZones: [
        { square: 'h5', tone: 'red' },
        { square: 'g6', tone: 'red' },
        { square: 'e5', tone: 'green' },
        { square: 'c3', tone: 'green' },
        { square: 'd4', tone: 'green' },
      ],
      structureHighlights: [
        { square: 'h5', brush: 'green' },
        { square: 'g6', brush: 'red' },
        { square: 'e5', brush: 'green' },
      ],
      structureArrows: [
        { from: 'h5', to: 'g6', brush: 'red' },
        { from: 'h1', to: 'h7', brush: 'green' },
      ],
      whiteArrows: [
        { from: 'h5', to: 'g6', brush: 'red' },
        { from: 'f4', to: 'h6', brush: 'blue' },
        { from: 'd1', to: 'd2', brush: 'blue' },
      ],
      whiteZones: [
        { square: 'g6', tone: 'red' },
        { square: 'h6', tone: 'blue' },
      ],
      blackArrows: [
        { from: 'b5', to: 'd6', brush: 'yellow' },
        { from: 'a5', to: 'a4', brush: 'yellow' },
      ],
      blackZones: [
        { square: 'a4', tone: 'yellow' },
        { square: 'c4', tone: 'yellow' },
      ],
      linkedPawnStructureLabel: 'Ataque lateral h4-h5 contra fianchetto ...g6 con caballo en e5',
      rememberSummary:
        'Contra la India de Rey combina 3.Cc3, 5.h4! y 6.Cb5! para atacar a la vez c7 y el fianchetto g6; si te dejan, h5 abre la columna h al instante.',
    },
  },

  // ==========================================================================
  // 9. LONDRES JOBAVA (lo-jobava)
  // 1.d4 d5 2.Nc3 Nf6 3.Bf4 a6 4.e3 e6 5.g4 c5 6.g5 Nfd7
  // 7.Qg4 Nc6 8.O-O-O b5 9.Qg3 Bb7 10.Bc7 Qc8 11.h4 Na7 12.Nf3 b4 13.Na4 c4
  // ==========================================================================
  'lo-jobava': {
    plies: {
      2: {
        narracion:
          '¡La firma del Londres Jobava! Saliendo con 2.Cc3 antes de c3 abandonas la calma del Londres clásico: preparas 3.Af4 seguido de la amenaza inmediata Cb5 sobre c7.',
        visualArrows: [
          { from: 'b1', to: 'c3', brush: 'green' },
          { from: 'c3', to: 'b5', brush: 'blue' },
        ],
        visualSquares: [{ square: 'b5', brush: 'blue' }],
      },
      4: {
        narracion:
          '3.Af4 activa la amenaza real del Jobava: 4.Cb5! atacando c7 con apoyo directo del alfil. Por eso tantas partidas rápidas terminan antes de la jugada 10.',
        realThreat: 'Amenaza 4.Cb5! atacando el punto débil c7.',
        visualArrows: [
          { from: 'c1', to: 'f4', brush: 'green' },
          { from: 'f4', to: 'c7', brush: 'red' },
          { from: 'c3', to: 'b5', brush: 'red' },
        ],
        visualSquares: [{ square: 'c7', brush: 'red' }],
      },
      5: {
        narracion:
          'Profilaxis directa 3...a6: las Negras invierten un tiempo entero solo para quitarte la casilla b5, pero ese tiempo invertido en el borde te autoriza a lanzar una tormenta en el otro flanco.',
        visualArrows: [{ from: 'a7', to: 'a6', brush: 'yellow' }],
        visualSquares: [{ square: 'b5', brush: 'yellow' }],
        sidelines: [
          {
            id: 'lo-jobava-e6-nb5',
            kind: 'trap_punish',
            title: 'Si 3...e6 sin ...a6, 4.Cb5! obliga a ceder la estructura',
            deviator: 'b',
            triggerSan: 'e6',
            replacesMainPly: true,
            verdict: 'imprecisa',
            whyTempting:
              'La jugada más natural del mundo contra 1.d4, pero en el Jobava permite 4.Cb5! forzando ...Ca6 o destruyendo el centro negro si tapan con ...Ad6.',
            steps: [
              {
                san: 'Nb5',
                explanation:
                  '¡Salto temático del Jobava! Amenazas la horquilla 5.Cxc7+ ganando la torre de a8.',
                arrows: [
                  { from: 'c3', to: 'b5', brush: 'green' },
                  { from: 'b5', to: 'c7', brush: 'red' },
                  { from: 'f4', to: 'c7', brush: 'red' },
                ],
                highlightSquares: [{ square: 'c7', brush: 'red' }],
              },
              {
                san: 'Bd6',
                explanation:
                  'Si en vez de la fea 4...Ca6 las Negras cubren c7 con 4...Ad6, arruinan su estructura de peones.',
                arrows: [{ from: 'f8', to: 'd6', brush: 'yellow' }],
              },
              {
                san: 'Nxd6+',
                explanation:
                  'Capturas con jaque ganando la pareja de alfiles y doblando los peones negros tras 5...cxd6.',
                arrows: [{ from: 'b5', to: 'd6', brush: 'green' }],
                highlightSquares: [{ square: 'd6', brush: 'green' }],
              },
            ],
            memoryRule:
              'En el Jobava, si el rival no frena b5 con ...a6, salta 4.Cb5! de inmediato: ganas pareja de alfiles o mandas su caballo a la triste casilla a6.',
          },
        ],
      },
      8: {
        narracion:
          '¡Explosión Jobava 5.g4!! Como las Negras gastaron 3...a6 y 4...e6 dejando sin contrajuego el ala de rey, lanzas g4-g5 para echar a su único defensor (Cf6) y enrocar largo al ataque.',
        realThreat: 'Amenaza 6.g5 desplazando al caballo de f6 y apoderándose de todo el ala de rey.',
        visualArrows: [
          { from: 'g2', to: 'g4', brush: 'green' },
          { from: 'g4', to: 'g5', brush: 'red' },
        ],
        visualSquares: [{ square: 'f6', brush: 'red' }],
        zoneSquares: [
          { square: 'g4', tone: 'green' },
          { square: 'g5', tone: 'red' },
        ],
      },
      11: {
        narracion:
          'Tras 6.g5, el caballo negro retrocede a d7 para evitar perder peones en el centro, cediéndote un espacio descomunal.',
        visualArrows: [{ from: 'f6', to: 'd7', brush: 'yellow' }],
        sidelines: [
          {
            id: 'lo-jobava-ne4-blunder',
            kind: 'trap_punish',
            title: 'Saltar al centro con 6...Ce4? pierde peón y coordinación',
            deviator: 'b',
            triggerSan: 'Ne4',
            replacesMainPly: true,
            verdict: 'mala',
            whyTempting:
              'Muchos rivales rechazan retroceder a d7 y contraatacan en el centro con 6...Ce4?, pero simplificas en e4 y rompes su centro en c5.',
            steps: [
              {
                san: 'Nxe4',
                explanation:
                  'Cambias el caballo centralizado abriendo la columna d.',
                arrows: [{ from: 'c3', to: 'e4', brush: 'green' }],
              },
              {
                san: 'dxe4',
                explanation:
                  'Las Negras recapturan, pero su peón de c5 queda sin protección y su rey sigue en el centro.',
                arrows: [{ from: 'd5', to: 'e4', brush: 'yellow' }],
              },
              {
                san: 'dxc5',
                explanation:
                  '¡Ganas el peón de c5 abriendo la columna d sobre la dama negra y dejando el peón de e4 completamente débil!',
                arrows: [
                  { from: 'd4', to: 'c5', brush: 'green' },
                  { from: 'd1', to: 'd8', brush: 'blue' },
                ],
                highlightSquares: [
                  { square: 'c5', brush: 'green' },
                  { square: 'e4', brush: 'red' },
                ],
              },
            ],
            memoryRule:
              'Si tras 6.g5 el caballo negro salta a e4, cámbialo con Cxe4 y captura dxc5 abriendo la columna d con ventaja.',
          },
        ],
      },
      14: {
        narracion:
          '8.O-O-O pone a salvo tu rey lejos de la tormenta de g5-h4 y conecta tus torres para una carrera de ataques en flancos opuestos.',
        visualArrows: [
          { from: 'e1', to: 'c1', brush: 'green' },
          { from: 'd1', to: 'd5', brush: 'blue' },
        ],
        visualSquares: [{ square: 'c1', brush: 'green' }],
      },
      18: {
        narracion:
          '¡Invasión quirúrgica 10.Ac7! Aprovechas las casillas oscuras débiles que dejó ...b5 para encerrar la coordinación negra y expulsar a su dama de d8.',
        realThreat: 'Ataca directamente a la dama negra de d8 y amenaza saltar a d6.',
        visualArrows: [
          { from: 'f4', to: 'c7', brush: 'green' },
          { from: 'c7', to: 'd8', brush: 'red' },
        ],
        visualSquares: [
          { square: 'c7', brush: 'green' },
          { square: 'd6', brush: 'blue' },
        ],
      },
      19: {
        narracion:
          'La dama negra debe ir a c8 (no a e7!) para vigilar d6 y no perder el alfil de f8.',
        visualArrows: [{ from: 'd8', to: 'c8', brush: 'yellow' }],
        sidelines: [
          {
            id: 'lo-jobava-qe7-bd6',
            kind: 'trap_punish',
            title: 'Retirar 10...De7? permite 11.Ad6! y colapso en casillas oscuras',
            deviator: 'b',
            triggerSan: 'Qe7',
            replacesMainPly: true,
            verdict: 'trampa',
            whyTempting:
              '10...De7 parece más activa que 10...Dc8, pero deja la casilla d6 completamente indefensa frente a tu alfil invasor.',
            steps: [
              {
                san: 'Bd6',
                explanation:
                  '¡Puñalada en d6! Atacas la dama negra y el alfil de f8 a la vez.',
                arrows: [
                  { from: 'c7', to: 'd6', brush: 'green' },
                  { from: 'd6', to: 'e7', brush: 'red' },
                  { from: 'd6', to: 'f8', brush: 'red' },
                ],
                highlightSquares: [
                  { square: 'd6', brush: 'green' },
                  { square: 'f8', brush: 'red' },
                ],
              },
              {
                san: 'Qd8',
                explanation:
                  'La dama tiene que volver derrotada a d8 para no perderse.',
                arrows: [{ from: 'e7', to: 'd8', brush: 'yellow' }],
              },
              {
                san: 'Bxf8',
                explanation:
                  'Eliminas el alfil de casillas oscuras y destruyes el derecho al enroque negro (tras 12...Txf8 13.Dc7 domina por completo).',
                arrows: [
                  { from: 'd6', to: 'f8', brush: 'green' },
                  { from: 'g3', to: 'c7', brush: 'blue' },
                ],
                highlightSquares: [{ square: 'f8', brush: 'green' }],
              },
            ],
            memoryRule:
              'Tras 10.Ac7, si la dama negra va a e7 en vez de c8, clava 11.Ad6! ganando el alfil de f8 y el dominio total de casillas oscuras.',
          },
        ],
      },
      20: {
        narracion:
          'Con 11.h4 continuas la avalancha en el flanco de rey preparando h5-h6 o Ah3 mientras tu alfil de c7 paraliza el flanco de dama negro.',
        visualArrows: [
          { from: 'h2', to: 'h4', brush: 'green' },
          { from: 'h4', to: 'h5', brush: 'red' },
        ],
        visualSquares: [{ square: 'h5', brush: 'blue' }],
      },
    },
    planVisuals: {
      structureZones: [
        { square: 'g5', tone: 'green' },
        { square: 'h4', tone: 'green' },
        { square: 'c7', tone: 'green' },
        { square: 'b4', tone: 'red' },
        { square: 'c4', tone: 'red' },
      ],
      structureHighlights: [
        { square: 'g5', brush: 'green' },
        { square: 'h4', brush: 'green' },
        { square: 'c7', brush: 'green' },
      ],
      structureArrows: [
        { from: 'h4', to: 'h5', brush: 'green' },
        { from: 'b4', to: 'b3', brush: 'red' },
      ],
      whiteArrows: [
        { from: 'h4', to: 'h5', brush: 'green' },
        { from: 'f1', to: 'h3', brush: 'blue' },
        { from: 'g3', to: 'c7', brush: 'blue' },
      ],
      whiteZones: [
        { square: 'h5', tone: 'green' },
        { square: 'd6', tone: 'blue' },
      ],
      blackArrows: [
        { from: 'b7', to: 'c6', brush: 'yellow' },
        { from: 'c8', to: 'c6', brush: 'yellow' },
      ],
      blackZones: [
        { square: 'a4', tone: 'yellow' },
        { square: 'c2', tone: 'red' },
      ],
      linkedPawnStructureLabel: 'Ataques en flancos opuestos: tormenta blanca g5-h4 vs ...b4-c4',
      rememberSummary:
        'En el Jobava (2.Cc3 y 3.Af4), si el rival frena Cb5 con ...a6, responde con 5.g4-g5, enroque largo y el alfil invasor en c7.',
    },
  },

  // ==========================================================================
  // 10. CONTRA ESTRUCTURA BENONI (lo-vs-benoni)
  // 1.d4 Nf6 2.Bf4 c5 3.d5 Qb6 4.Nc3 Qxb2 5.Bd2 Qb6 6.e4 d6
  // 7.f4 e6 8.Rb1 Qd8 9.Bb5+ Bd7 10.dxe6 fxe6 11.Nf3 Bxb5 12.Nxb5 a6 13.Nc3 Be7
  // ==========================================================================
  'lo-vs-benoni': {
    plies: {
      4: {
        narracion:
          'Contra 2...c5 sin ...d5 previo, no te conformes con e3: 3.d5! clava una cuña espacial tipo Benoni que incomoda el desarrollo del caballo de b8 y reclama territorio desde la tercera jugada.',
        visualArrows: [
          { from: 'd4', to: 'd5', brush: 'green' },
          { from: 'd5', to: 'c6', brush: 'blue' },
        ],
        visualSquares: [{ square: 'd5', brush: 'green' }],
      },
      6: {
        narracion:
          '¡Gambito moderno 4.Cc3!! Entregas fríamente el peón de b2 porque sabes que la dama negra perderá varios tiempos huyendo mientras tú construyes un centro imparable con e4 y f4.',
        visualArrows: [
          { from: 'b1', to: 'c3', brush: 'green' },
          { from: 'c3', to: 'b5', brush: 'blue' },
        ],
        visualSquares: [{ square: 'b2', brush: 'yellow' }],
      },
      8: {
        narracion:
          '¡Jugada profiláctica vital 5.Ad2! Antes de acosar a la dama con Tb1, debes defender tu caballo de c3 (que estaba atacado por la dama negra) y amenazar 6.Tb1 o 6.Cb5.',
        realThreat: 'Defiende c3 y prepara 6.Tb1 y 6.Cb5 atrapando a la dama negra si no huye ya.',
        visualArrows: [
          { from: 'f4', to: 'd2', brush: 'green' },
          { from: 'd2', to: 'c3', brush: 'green' },
          { from: 'a1', to: 'b1', brush: 'blue' },
        ],
        visualSquares: [{ square: 'c3', brush: 'green' }],
        sidelines: [
          {
            id: 'lo-benoni-avoid-rb1',
            kind: 'trap_avoid',
            title: 'Nunca juegues 5.Tb1?? dejando colgado el caballo de c3',
            deviator: 'w',
            triggerSan: 'Rb1',
            replacesMainPly: true,
            verdict: 'trampa',
            whyTempting:
              'El reflejo inmediato tras 4...Dxb2 es atacar la dama con 5.Tb1??, pero olvidas que el caballo de c3 estaba sin defensa y cae con jaque.',
            steps: [
              {
                san: 'Qxc3+',
                explanation:
                  '¡Desastre instantáneo! La dama negra se lleva tu caballo de c3 CON JAQUE y se escapa sana y salva.',
                arrows: [
                  { from: 'b2', to: 'c3', brush: 'red' },
                  { from: 'c3', to: 'e1', brush: 'red' },
                ],
                highlightSquares: [
                  { square: 'c3', brush: 'red' },
                  { square: 'e1', brush: 'red' },
                ],
              },
              {
                san: 'Bd2',
                explanation:
                  'Cubres el jaque tarde, ya con una pieza entera de menos.',
                arrows: [{ from: 'f4', to: 'd2', brush: 'yellow' }],
              },
              {
                san: 'Qd4',
                explanation:
                  'La dama negra se centraliza atacando e4 y d5 con pieza completa de ventaja.',
                arrows: [{ from: 'c3', to: 'd4', brush: 'red' }],
              },
            ],
            memoryRule:
              'Tras 4.Cc3 Dxb2, juega SIEMPRE 5.Ad2! defendiendo c3 primero; jamás 5.Tb1?? porque ...Dxc3+ te quita la pieza con jaque.',
          },
        ],
      },
      9: {
        narracion:
          'Las Negras huyen inmediatamente a b6 reconociendo el peligro de quedarse atrapadas en la esquina.',
        visualArrows: [{ from: 'b2', to: 'b6', brush: 'yellow' }],
        sidelines: [
          {
            id: 'lo-benoni-qa3-nb5',
            kind: 'trap_punish',
            title: 'Quedarse codiciosa con 5...Da3?? pierde la torre',
            deviator: 'b',
            triggerSan: 'Qa3',
            replacesMainPly: true,
            verdict: 'trampa',
            whyTempting:
              'Muchos rivales apartan la dama solo un paso a a3 para mantener la presión sobre a2, pero regalan el salto demoledor 6.Cb5!.',
            steps: [
              {
                san: 'Nb5',
                explanation:
                  '¡Ataque doble devastador! Atacas a la dama en a3 y amenazas la horquilla 7.Cc7+ contra el rey y la torre de a8.',
                arrows: [
                  { from: 'c3', to: 'b5', brush: 'green' },
                  { from: 'b5', to: 'a3', brush: 'red' },
                  { from: 'b5', to: 'c7', brush: 'red' },
                ],
                highlightSquares: [
                  { square: 'a3', brush: 'red' },
                  { square: 'c7', brush: 'red' },
                ],
              },
              {
                san: 'Qa4',
                explanation:
                  'La dama intenta salvarse, pero no puede defender c7 (ni siquiera desde a5 porque Ad2 cubre a5!).',
                arrows: [{ from: 'a3', to: 'a4', brush: 'yellow' }],
              },
              {
                san: 'Nc7+',
                explanation:
                  '¡Horquilla real-torre! El rey debe moverse y pierdes la torre entera de a8.',
                arrows: [
                  { from: 'b5', to: 'c7', brush: 'green' },
                  { from: 'c7', to: 'e8', brush: 'red' },
                  { from: 'c7', to: 'a8', brush: 'red' },
                ],
                highlightSquares: [{ square: 'a8', brush: 'red' }],
              },
              {
                san: 'Kd8',
                explanation:
                  'Tras 8.Cxa8 ganas la torre entera con ataque masivo.',
                arrows: [{ from: 'c7', to: 'a8', brush: 'green' }],
              },
            ],
            memoryRule:
              'Tras 5.Ad2, si la dama negra va a a3 en vez de regresar a b6, castiga al instante con 6.Cb5! y 7.Cc7+.',
          },
        ],
      },
      10: {
        narracion:
          'Con 6.e4 y 7.f4 cobras el dividendo del peón sacrificado: construyes un rodillo central masivo d5-e4-f4 mientras las Negras movieron tres veces la dama y no tienen piezas fuera.',
        visualArrows: [
          { from: 'e2', to: 'e4', brush: 'green' },
          { from: 'f2', to: 'f4', brush: 'blue' },
        ],
        visualSquares: [
          { square: 'd5', brush: 'green' },
          { square: 'e4', brush: 'green' },
        ],
        zoneSquares: [
          { square: 'd5', tone: 'green' },
          { square: 'e4', tone: 'green' },
          { square: 'f4', tone: 'blue' },
        ],
      },
      14: {
        narracion:
          '8.Tb1! gana otro tiempo libre sobre la dama negra (ahora sí, con c3 defendido) mandándola de vuelta hasta su casilla inicial d8.',
        realThreat: 'Expulsa a la dama negra hacia d8 tomando el control total de la columna b.',
        visualArrows: [
          { from: 'a1', to: 'b1', brush: 'green' },
          { from: 'b1', to: 'b6', brush: 'red' },
        ],
        visualSquares: [{ square: 'b6', brush: 'red' }],
      },
      16: {
        narracion:
          '9.Ab5+ desarrolla con jaque manteniendo al rey negro atrapado en el centro antes de abrir la columna e con dxe6.',
        realThreat: 'Jaque que fuerza el bloqueo en d7 y acelera la apertura central.',
        visualArrows: [
          { from: 'f1', to: 'b5', brush: 'green' },
          { from: 'b5', to: 'e8', brush: 'red' },
        ],
        visualSquares: [{ square: 'e8', brush: 'red' }],
      },
      17: {
        narracion:
          'Las Negras bloquean el jaque con 9...Ad7 para cambiar tu molesto alfil de casillas claras.',
        visualArrows: [{ from: 'c8', to: 'd7', brush: 'yellow' }],
        sidelines: [
          {
            id: 'lo-benoni-nbd7-e5',
            kind: 'trap_punish',
            title: 'Tapar con 9...Cbd7? permite el derrumbe 10.dxe6 y 11.e5!',
            deviator: 'b',
            triggerSan: 'Nbd7',
            replacesMainPly: true,
            verdict: 'mala',
            whyTempting:
              'Cubrir el jaque con el caballo parece ahorrar un cambio, pero deja al caballo de d7 clavado contra el rey y listo para ser arrollado por e5.',
            steps: [
              {
                san: 'dxe6',
                explanation:
                  'Abres la posición contra el rey negro todavía en e8.',
                arrows: [{ from: 'd5', to: 'e6', brush: 'green' }],
              },
              {
                san: 'fxe6',
                explanation:
                  'La recaptura debilita la diagonal e8-h5 y deja el centro negro frágil.',
                arrows: [{ from: 'f7', to: 'e6', brush: 'yellow' }],
              },
              {
                san: 'e5',
                explanation:
                  '¡Estocada central! Atacas al caballo de f6 aprovechando que el otro caballo en d7 está clavado por tu alfil de b5.',
                arrows: [
                  { from: 'e4', to: 'e5', brush: 'green' },
                  { from: 'e5', to: 'f6', brush: 'red' },
                  { from: 'b5', to: 'e8', brush: 'red' },
                ],
                highlightSquares: [
                  { square: 'f6', brush: 'red' },
                  { square: 'd7', brush: 'red' },
                ],
              },
              {
                san: 'dxe5',
                explanation:
                  'Tras 12.fxe5 el caballo de f6 cae o se ve expulsado dejando un ataque aplastante.',
                arrows: [{ from: 'f4', to: 'e5', brush: 'green' }],
              },
            ],
            memoryRule:
              'Si ante 9.Ab5+ tapan con ...Cbd7 en vez de ...Ad7, abre con dxe6 y rompe de inmediato con e5! aprovechando la clavada.',
          },
        ],
      },
    },
    planVisuals: {
      structureZones: [
        { square: 'e4', tone: 'green' },
        { square: 'f4', tone: 'green' },
        { square: 'e6', tone: 'red' },
        { square: 'd6', tone: 'red' },
        { square: 'b7', tone: 'yellow' },
      ],
      structureHighlights: [
        { square: 'e4', brush: 'green' },
        { square: 'f4', brush: 'green' },
        { square: 'e6', brush: 'red' },
        { square: 'd6', brush: 'red' },
      ],
      structureArrows: [
        { from: 'e4', to: 'e5', brush: 'green' },
        { from: 'b1', to: 'b7', brush: 'blue' },
      ],
      whiteArrows: [
        { from: 'e4', to: 'e5', brush: 'green' },
        { from: 'e1', to: 'g1', brush: 'blue' },
        { from: 'b1', to: 'b7', brush: 'red' },
      ],
      whiteZones: [
        { square: 'e5', tone: 'green' },
        { square: 'b7', tone: 'red' },
      ],
      blackArrows: [
        { from: 'e8', to: 'g8', brush: 'yellow' },
        { from: 'b8', to: 'c6', brush: 'yellow' },
      ],
      blackZones: [
        { square: 'e8', tone: 'red' },
        { square: 'd5', tone: 'yellow' },
      ],
      linkedPawnStructureLabel: 'Centro dinámico e4-f4 + columna b abierta por un solo peón',
      rememberSummary:
        'Contra 2...c5 y 3...Db6 entrega b2 con 4.Cc3! y juega SIEMPRE 5.Ad2! (nunca Tb1??) para dominar con e4, f4, Tb1 y Ab5+.',
    },
  },
};
