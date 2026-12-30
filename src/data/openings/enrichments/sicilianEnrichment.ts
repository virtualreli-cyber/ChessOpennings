import type { RepertoireEnrichmentMap } from '../enrichmentLoader';

/**
 * Curated, non-generic explanations, 1:1 synchronized legal visuals,
 * authentic traps/sidelines, and strategic planVisuals for ALL 10 lines
 * of Defensa Siciliana (sicilian).
 */
export const SICILIAN_ENRICHMENT: RepertoireEnrichmentMap = {
  // =========================================================================
  // 1. CONTRA SICILIANA ALAPIN (si-alapin)
  // 1.e4 c5 2.c3 Nf6 3.e5 Nd5 4.d4 cxd4 5.Nf3 Nc6 6.cxd4 d6 7.Bc4 Nb6 8.Bb5 dxe5 9.Nxe5 Bd7 10.Nxd7 Qxd7 11.O-O e6 12.Nc3 Rd8 13.Qb3 Be7
  // =========================================================================
  'si-alapin': {
    plies: {
      0: {
        narracion:
          '1.e4 reclama el centro y abre líneas para las piezas blancas. Con la Siciliana renunciarás a responder en espejo para crear desde la jugada 1 una lucha asimétrica.',
        visualArrows: [{ from: 'e4', to: 'd5', brush: 'yellow' }],
        visualSquares: [{ square: 'e4', brush: 'yellow' }],
      },
      1: {
        narracion:
          '1...c5 controla d4 desde el flanco. Tu trato estratégico en toda la Siciliana es cambiar tu peón lateral de c por el peón central blanco de d, quedándote con mayoría central y la columna c semiabierta.',
        visualArrows: [{ from: 'c5', to: 'd4', brush: 'green' }],
        visualSquares: [
          { square: 'c5', brush: 'green' },
          { square: 'd4', brush: 'blue' },
        ],
      },
      2: {
        narracion:
          '2.c3 (Variante Alapin) busca montar el centro ideal e4-d4 sin permitir el trueque siciliano habitual. El peaje blanco es que c3 le quita su casilla natural al caballo de b1.',
        visualArrows: [
          { from: 'c3', to: 'd4', brush: 'yellow' },
          { from: 'd2', to: 'd4', brush: 'yellow' },
        ],
        visualSquares: [{ square: 'c3', brush: 'yellow' }],
        sidelines: [
          {
            id: 'si-alapin-trap-smith-morra',
            kind: 'trap_punish',
            title: 'Gambito Smith-Morra (2.d4) y la ruta a la Trampa Siberiana',
            deviator: 'w',
            triggerSan: 'd4',
            replacesMainPly: true,
            verdict: 'buena',
            whyTempting:
              'Muchos jugadores de club lanzan 2.d4 cxd4 3.c3 (Smith-Morra) ofreciendo un peón para abrir columnas, pero si sabes jugar ...e6, ...Dc7 y ...Cf6 puedes montar la letal Trampa Siberiana de mate en h2.',
            steps: [
              {
                san: 'cxd4',
                explanation:
                  'Aceptas el cambio central abriendo la columna c; si el blanco sigue 3.c3 puedes aceptar el peón con orden sólido o jugar 3...Cf6 transponiendo a la Alapin.',
                arrows: [{ from: 'd4', to: 'c3', brush: 'green' }],
                highlightSquares: [{ square: 'd4', brush: 'green' }],
              },
              {
                san: 'c3',
                explanation:
                  'El Gambito Smith-Morra: las Blancas sacrifican el peón para sacar Cxc3, Cf3, Ac4 y O-O con rapidez.',
                arrows: [{ from: 'c3', to: 'd4', brush: 'yellow' }],
                highlightSquares: [{ square: 'c3', brush: 'yellow' }],
              },
              {
                san: 'dxc3',
                explanation:
                  'Aceptas el peón sin miedo. Tu esquema defensivo y tramposo será ...Cc6, ...e6, ...Dc7 y ...Cf6.',
                arrows: [{ from: 'b1', to: 'c3', brush: 'yellow' }],
                highlightSquares: [{ square: 'c3', brush: 'green' }],
              },
              {
                san: 'Nxc3',
                explanation:
                  'Si ahora montas ...Cc6, ...e6, ...Dc7 y ...Cf6 y el blanco juega confiado O-O, De2 y h3 ante ...Cg4, el golpe ...Cd4!! desvía al caballo de f3 y da mate en h2 (Trampa Siberiana).',
                arrows: [{ from: 'b8', to: 'c6', brush: 'blue' }],
                highlightSquares: [{ square: 'h2', brush: 'red' }],
              },
            ],
            memoryRule:
              'Contra el Smith-Morra (2.d4 cxd4 3.c3), acepta con ...dxc3 y vigila la batería ...Dc7 + ...Cg4 + ...Cd4!! (Trampa Siberiana en h2).',
          },
        ],
      },
      3: {
        narracion:
          '2...Cf6! es el antídoto más enérgico contra la Alapin: atacas e4 antes de que llegue d4, obligando al blanco a avanzar a e5 (donde podrás minarlo con ...d6) porque Cc3 ya no está disponible.',
        realThreat: 'Ataca el peón indefenso de e4.',
        visualArrows: [{ from: 'f6', to: 'e4', brush: 'red' }],
        visualSquares: [
          { square: 'f6', brush: 'green' },
          { square: 'e4', brush: 'red' },
        ],
        sidelines: [
          {
            id: 'si-alapin-alt-d5',
            kind: 'own_alt',
            title: 'Antídoto alternativo: 2...d5! instalando la dama en el centro',
            deviator: 'b',
            triggerSan: 'd5',
            replacesMainPly: true,
            verdict: 'buena',
            whyTempting:
              'Golpeas el centro de inmediato porque el peón blanco de c3 impide que Cc3 expulse a tu dama tras 3.exd5 Dxd5.',
            steps: [
              {
                san: 'exd5',
                explanation:
                  'Las Blancas abren el centro esperando montar luego d4 y ganar espacio.',
                arrows: [{ from: 'd2', to: 'd4', brush: 'yellow' }],
                highlightSquares: [{ square: 'd5', brush: 'yellow' }],
              },
              {
                san: 'Qxd5',
                explanation:
                  'La dama domina el centro sin poder ser acosada por Cc3 porque el propio peón blanco ocupa esa casilla.',
                arrows: [{ from: 'd5', to: 'd4', brush: 'green' }],
                highlightSquares: [{ square: 'd5', brush: 'green' }],
              },
              {
                san: 'd4',
                explanation:
                  'El blanco monta d4, pero ese peón nace atacado por la dama y será el blanco de todas tus piezas.',
                arrows: [{ from: 'd4', to: 'c5', brush: 'yellow' }],
                highlightSquares: [{ square: 'd4', brush: 'red' }],
              },
              {
                san: 'Nf6',
                explanation:
                  'Desarrollas mirando d5 y preparando ...Ag4 clavando al futuro Cf3 y ...Cc6 bombardeando d4.',
                arrows: [{ from: 'c8', to: 'g4', brush: 'blue' }],
                highlightSquares: [{ square: 'd4', brush: 'red' }],
              },
            ],
            memoryRule:
              'Contra la Alapin (2.c3), tanto 2...Cf6! como 2...d5! castigan que la casilla c3 esté bloqueada.',
          },
        ],
      },
      4: {
        narracion:
          '3.e5 gana espacio y ataca tu caballo, pero ese peón avanzado se convierte en un objetivo que atacarás pronto con ...d6.',
        realThreat: 'Ataca el caballo negro en f6.',
        visualArrows: [{ from: 'e5', to: 'f6', brush: 'red' }],
        visualSquares: [{ square: 'e5', brush: 'yellow' }],
      },
      5: {
        narracion:
          '3...Cd5 instala el caballo en una casilla central excelente, bloqueando la columna d y preparando la presión sobre c3 y e5.',
        visualArrows: [
          { from: 'd5', to: 'c3', brush: 'green' },
          { from: 'd5', to: 'e3', brush: 'green' },
        ],
        visualSquares: [{ square: 'd5', brush: 'green' }],
      },
      6: {
        narracion:
          '4.d4 intenta culminar el sueño de la Alapin: un centro amplio d4-e5.',
        visualArrows: [
          { from: 'd4', to: 'c5', brush: 'yellow' },
          { from: 'd4', to: 'e5', brush: 'yellow' },
        ],
        visualSquares: [{ square: 'd4', brush: 'yellow' }],
      },
      7: {
        narracion:
          '4...cxd4 cambia el peón lateral por el peón central d4 para desmantelar la cadena blanca y abrir líneas hacia c3.',
        visualArrows: [{ from: 'd4', to: 'c3', brush: 'green' }],
        visualSquares: [{ square: 'd4', brush: 'green' }],
      },
      8: {
        narracion:
          '5.Cf3 desarrolla primero antes de recapturar en d4, porque el caballo negro de d5 está indefenso y 5...dxc3?? perdería pieza al instante.',
        visualArrows: [{ from: 'f3', to: 'd4', brush: 'yellow' }],
        visualSquares: [{ square: 'f3', brush: 'yellow' }],
      },
      9: {
        narracion:
          '5...Cc6 desarrolla atacando e5 y defendiendo indirectamente el centro. Jamás muerdas en c3 antes de asegurar tu caballo de d5.',
        visualArrows: [
          { from: 'c6', to: 'e5', brush: 'green' },
          { from: 'c6', to: 'd4', brush: 'green' },
        ],
        visualSquares: [{ square: 'c6', brush: 'green' }],
        sidelines: [
          {
            id: 'si-alapin-avoid-dxc3',
            kind: 'trap_avoid',
            title: 'Trampa clásica: 5...dxc3?? pierde el caballo de d5 en una jugada',
            deviator: 'b',
            triggerSan: 'dxc3',
            replacesMainPly: true,
            verdict: 'mala',
            whyTempting:
              'Parece que el blanco se dejó comer el peón de c3 gratis, pero tu caballo central en d5 quedó completamente sin defensa.',
            steps: [
              {
                san: 'Qxd5',
                explanation:
                  '6.Dxd5! captura tu caballo limpio en el centro y deja el peón de c3 condenado ante b2xc3.',
                arrows: [
                  { from: 'b2', to: 'c3', brush: 'red' },
                  { from: 'd5', to: 'b7', brush: 'red' },
                ],
                highlightSquares: [{ square: 'd5', brush: 'red' }],
              },
              {
                san: 'e6',
                explanation:
                  'Aunque ataques a la dama blanca, vas una pieza menor entera abajo desde la jugada 6.',
                arrows: [{ from: 'e6', to: 'd5', brush: 'yellow' }],
                highlightSquares: [{ square: 'e6', brush: 'yellow' }],
              },
              {
                san: 'Qd1',
                explanation:
                  'La dama se retira a salvo y el blanco recoge el peón de c3 con pieza limpia de más.',
                arrows: [{ from: 'b1', to: 'c3', brush: 'red' }],
                highlightSquares: [{ square: 'c3', brush: 'red' }],
              },
            ],
            memoryRule:
              'En la Alapin tras 5.Cf3, NUNCA captures 5...dxc3?? porque tu caballo de d5 está en el aire ante 6.Dxd5!.',
          },
        ],
      },
      10: {
        narracion:
          '6.cxd4 recompone el centro blanco, pero ese peón de d4 quedará aislado en cuanto liquides e5 con ...d6.',
        visualArrows: [{ from: 'd4', to: 'e5', brush: 'yellow' }],
        visualSquares: [{ square: 'd4', brush: 'yellow' }],
      },
      11: {
        narracion:
          '6...d6! Golpe temático a la punta de la cadena blanca: si e5 cae o se cambia, tu alfil de c8 sale libre y el peón blanco de d4 queda aislado y vulnerable.',
        realThreat: 'Ataca la cuña blanca de e5 y amenaza aislar d4.',
        visualArrows: [{ from: 'd6', to: 'e5', brush: 'red' }],
        visualSquares: [
          { square: 'd6', brush: 'green' },
          { square: 'e5', brush: 'red' },
        ],
      },
      12: {
        narracion:
          '7.Ac4 desarrolla el alfil atacando tu caballo central de d5 y mirando de reojo a f7.',
        realThreat: 'Ataca al caballo negro en d5.',
        visualArrows: [
          { from: 'c4', to: 'd5', brush: 'red' },
          { from: 'c4', to: 'f7', brush: 'yellow' },
        ],
        visualSquares: [{ square: 'c4', brush: 'yellow' }],
        sidelines: [
          {
            id: 'si-alapin-trap-qa4',
            kind: 'trap_punish',
            title: 'El jaque prematuro 7.Da4+? en busca de tenedor',
            deviator: 'w',
            triggerSan: 'Qa4+',
            replacesMainPly: true,
            verdict: 'imprecisa',
            whyTempting:
              'Muchos rivales dan el jaque Da4+ recordando la famosa trampa del tenedor en la Alapin, pero con tu caballo ya en c6 y d6 jugado no gana nada.',
            steps: [
              {
                san: 'Bd7',
                explanation:
                  '7...Ad7! bloquea el jaque desarrollando una pieza y crea amenazas de descubierta sobre la dama blanca.',
                arrows: [{ from: 'd7', to: 'a4', brush: 'green' }],
                highlightSquares: [{ square: 'd7', brush: 'green' }],
              },
              {
                san: 'Qb3',
                explanation:
                  'La dama intenta presionar d5 y b7, pero pierdes cero tiempos y tu posición queda intacta.',
                arrows: [{ from: 'b3', to: 'd5', brush: 'yellow' }],
                highlightSquares: [{ square: 'b3', brush: 'yellow' }],
              },
              {
                san: 'e6',
                explanation:
                  '8...e6 defiende sólidamente el centro y deja listas ...Ae7 y ...O-O con enorme comodidad y presión sobre d4.',
                arrows: [{ from: 'e6', to: 'd5', brush: 'green' }],
                highlightSquares: [{ square: 'd5', brush: 'green' }],
              },
            ],
            memoryRule:
              'Contra 7.Da4+?, tapa siempre con 7...Ad7! desarrollando con ataque descubierto sobre la dama blanca.',
          },
        ],
      },
      13: {
        narracion:
          '7...Cb6 aparta el caballo con ganancia de tiempo atacando al alfil blanco de c4 y preparando controlar la casilla de bloqueo d5.',
        realThreat: 'Ataca al alfil blanco de c4.',
        visualArrows: [
          { from: 'b6', to: 'c4', brush: 'red' },
          { from: 'b6', to: 'd5', brush: 'green' },
        ],
        visualSquares: [
          { square: 'b6', brush: 'green' },
          { square: 'd5', brush: 'blue' },
        ],
      },
      14: {
        narracion:
          '8.Ab5 clava tu caballo de c6 contra el rey intentando sostener e5 y evitar que captures cómodamente.',
        visualArrows: [{ from: 'b5', to: 'c6', brush: 'red' }],
        visualSquares: [{ square: 'b5', brush: 'yellow' }],
      },
      15: {
        narracion:
          '8...dxe5 elimina el peón molesto de e5 y deja definitivamente al blanco con un peón de dama aislado en d4.',
        visualArrows: [{ from: 'e5', to: 'd4', brush: 'green' }],
        visualSquares: [
          { square: 'e5', brush: 'green' },
          { square: 'd4', brush: 'red' },
        ],
      },
      16: {
        narracion:
          '9.Cxe5 recaptura aprovechando la clavada sobre tu caballo de c6 y presiona c6 con dos piezas.',
        realThreat: 'Ataca c6 con caballo y alfil aprovechando la clavada.',
        visualArrows: [
          { from: 'e5', to: 'c6', brush: 'red' },
          { from: 'b5', to: 'c6', brush: 'red' },
        ],
        visualSquares: [{ square: 'e5', brush: 'yellow' }],
      },
      17: {
        narracion:
          '9...Ad7 deshace la clavada de golpe, defiende c6 y ofrece el cambio de piezas menores, lo cual siempre favorece al bando que juega contra un peón aislado.',
        visualArrows: [{ from: 'd7', to: 'c6', brush: 'green' }],
        visualSquares: [{ square: 'd7', brush: 'green' }],
      },
      18: {
        narracion:
          '10.Cxd7 cambia el caballo para no ceder tiempos, aunque cada simplificación acerca un final donde el peón blanco de d4 será débil.',
        visualArrows: [{ from: 'd7', to: 'b6', brush: 'yellow' }],
        visualSquares: [{ square: 'd7', brush: 'yellow' }],
      },
      19: {
        narracion:
          '10...Dxd7 recaptura manteniendo el control de d5 y apuntando directamente al peón aislado blanco de d4.',
        visualArrows: [{ from: 'd7', to: 'd4', brush: 'green' }],
        visualSquares: [
          { square: 'd7', brush: 'green' },
          { square: 'd4', brush: 'red' },
        ],
      },
      20: {
        narracion:
          '11.O-O pone a salvo al rey blanco y prepara Cc3 y Td1 para sostener d4.',
        visualArrows: [{ from: 'f1', to: 'd1', brush: 'yellow' }],
        visualSquares: [{ square: 'g1', brush: 'yellow' }],
      },
      21: {
        narracion:
          '11...e6 abre la diagonal del alfil de f8 y consolida el control de la casilla clave d5, justo delante del peón aislado rival.',
        visualArrows: [
          { from: 'e6', to: 'd5', brush: 'green' },
          { from: 'f8', to: 'e7', brush: 'blue' },
        ],
        visualSquares: [
          { square: 'e6', brush: 'green' },
          { square: 'd5', brush: 'blue' },
        ],
      },
      22: {
        narracion:
          '12.Cc3 desarrolla por fin el caballo de dama y protege d4 indirectamente preparando el avance liberador d5.',
        visualArrows: [{ from: 'c3', to: 'd5', brush: 'yellow' }],
        visualSquares: [{ square: 'c3', brush: 'yellow' }],
      },
      23: {
        narracion:
          '12...Td8 coloca tu torre de inmediato frente al peón aislado blanco de d4, frenando d5 y sumando presión máxima por la columna d.',
        realThreat: 'Presiona el peón aislado de d4 junto con la dama de d7.',
        visualArrows: [
          { from: 'd8', to: 'd4', brush: 'red' },
          { from: 'd7', to: 'd4', brush: 'red' },
        ],
        visualSquares: [
          { square: 'd8', brush: 'green' },
          { square: 'd4', brush: 'red' },
        ],
      },
      24: {
        narracion:
          '13.Db3 sale de la clavada de la columna d y vigila b6 y d5.',
        visualArrows: [{ from: 'b3', to: 'd5', brush: 'yellow' }],
        visualSquares: [{ square: 'b3', brush: 'yellow' }],
      },
      25: {
        narracion:
          '13...Ae7 despeja el enroque corto. Tienes desarrollo limpio, control firme sobre d5 y el peón aislado blanco de d4 como objetivo permanente.',
        visualArrows: [{ from: 'e8', to: 'g8', brush: 'blue' }],
        visualSquares: [{ square: 'e7', brush: 'green' }],
        zoneSquares: [
          { square: 'd5', tone: 'green' },
          { square: 'd4', tone: 'red' },
        ],
      },
    },
    planVisuals: {
      structureZones: [
        { square: 'd4', tone: 'red' },
        { square: 'd5', tone: 'green' },
        { square: 'c4', tone: 'blue' },
      ],
      structureHighlights: [
        { square: 'd4', brush: 'red' },
        { square: 'd5', brush: 'green' },
      ],
      structureArrows: [
        { from: 'd8', to: 'd4', brush: 'green' },
        { from: 'b6', to: 'd5', brush: 'blue' },
      ],
      whiteArrows: [
        { from: 'd4', to: 'd5', brush: 'yellow' },
        { from: 'c1', to: 'e3', brush: 'yellow' },
      ],
      whiteHighlights: [
        { square: 'd4', brush: 'yellow' },
        { square: 'b5', brush: 'yellow' },
      ],
      whiteZones: [{ square: 'd5', tone: 'yellow' }],
      blackArrows: [
        { from: 'e8', to: 'g8', brush: 'green' },
        { from: 'b6', to: 'd5', brush: 'green' },
        { from: 'd8', to: 'd4', brush: 'red' },
      ],
      blackHighlights: [
        { square: 'd5', brush: 'green' },
        { square: 'd4', brush: 'red' },
      ],
      blackZones: [
        { square: 'd5', tone: 'green' },
        { square: 'd4', tone: 'red' },
      ],
      linkedPawnStructureLabel: 'Peón de dama aislado blanco (d4) bloqueado desde d5',
      rememberSummary:
        'Contra la Alapin (2.c3) golpea con 2...Cf6! 3.e5 Cd5 y mina el centro con ...d6: bloquea d5 y bombardea el peón aislado de d4 con ...Td8.',
    },
  },

  // =========================================================================
  // 2. CONTRA SICILIANA CERRADA (si-closed)
  // 1.e4 c5 2.Nc3 Nc6 3.g3 g6 4.Bg2 Bg7 5.d3 d6 6.f4 e6 7.Nf3 Nge7 8.O-O O-O 9.Qe1 b6 10.e5 Bb7 11.Rf2 Nf5 12.g4 Nh4 13.Nxh4 Qxh4
  // =========================================================================
  'si-closed': {
    plies: {
      0: {
        narracion:
          '1.e4 abre el juego. Cuando el blanco evita d4 temprano, tu meta será controlar la casilla d4 y expandirte en el flanco de dama.',
        visualArrows: [{ from: 'e4', to: 'd5', brush: 'yellow' }],
        visualSquares: [{ square: 'e4', brush: 'yellow' }],
      },
      1: {
        narracion:
          '1...c5 empieza la lucha por d4. Contra sistemas cerrados, este peón es la primera pieza de un triángulo que bloqueará el centro blanco.',
        visualArrows: [{ from: 'c5', to: 'd4', brush: 'green' }],
        visualSquares: [{ square: 'c5', brush: 'green' }],
      },
      2: {
        narracion:
          '2.Cc3 anuncia la Siciliana Cerrada (o el Ataque Grand Prix con f4). El blanco renuncia a d4 inmediato para atacar en el flanco de rey.',
        visualArrows: [
          { from: 'c3', to: 'd5', brush: 'yellow' },
          { from: 'g2', to: 'g3', brush: 'yellow' },
        ],
        visualSquares: [{ square: 'c3', brush: 'yellow' }],
        sidelines: [
          {
            id: 'si-closed-trap-grand-prix-f4',
            kind: 'trap_punish',
            title: 'Trampa 3: El Grand Prix impaciente (2.f4?) castigado con 2...d5!',
            deviator: 'w',
            triggerSan: 'f4',
            replacesMainPly: true,
            verdict: 'imprecisa',
            whyTempting:
              'En partidas rápidas el rival empuja 2.f4 sin sostener d5 con Cc3, debilitando la diagonal a7-g1 y regalando el centro.',
            steps: [
              {
                san: 'd5',
                explanation:
                  '2...d5! golpea de inmediato el centro aprovechando que el caballo blanco no está en c3 controlando d5.',
                arrows: [{ from: 'd5', to: 'e4', brush: 'red' }],
                highlightSquares: [{ square: 'd5', brush: 'green' }],
              },
              {
                san: 'exd5',
                explanation:
                  'Si el blanco captura esperando quedarse con un peón, no podrá sostenerlo sin perder tiempos.',
                arrows: [{ from: 'g8', to: 'f6', brush: 'blue' }],
                highlightSquares: [{ square: 'd5', brush: 'yellow' }],
              },
              {
                san: 'Nf6',
                explanation:
                  '3...Cf6! desarrolla atacando d5: recuperarás el peón limpiamente y el peón blanco de f4 quedará debilitado.',
                arrows: [{ from: 'f6', to: 'd5', brush: 'green' }],
                highlightSquares: [{ square: 'f6', brush: 'green' }],
              },
              {
                san: 'Bb5+',
                explanation:
                  'Tras 4.Ab5+ Ad7 5.Axd7+ Dxd7 6.Cc3 e6! recuperas d5 con desarrollo superior y el flanco de rey blanco expuesto.',
                arrows: [{ from: 'c8', to: 'd7', brush: 'blue' }],
                highlightSquares: [{ square: 'f4', brush: 'red' }],
              },
            ],
            memoryRule:
              'Contra 2.f4 directo (sin Cc3 previo), golpea SIEMPRE el centro con 2...d5! y 3...Cf6.',
          },
        ],
      },
      3: {
        narracion:
          '2...Cc6 refuerza el control de d4 antes de fianchettar el alfil de f8. Es el primer pilar del esquema Botvinnik contra la Cerrada.',
        visualArrows: [{ from: 'c6', to: 'd4', brush: 'green' }],
        visualSquares: [
          { square: 'c6', brush: 'green' },
          { square: 'd4', brush: 'blue' },
        ],
      },
      4: {
        narracion:
          '3.g3 prepara el fianchetto en g2 para presionar la gran diagonal y sostener un futuro ataque con f4.',
        visualArrows: [{ from: 'f1', to: 'g2', brush: 'yellow' }],
        visualSquares: [{ square: 'g3', brush: 'yellow' }],
      },
      5: {
        narracion:
          '3...g6 prepara tu alfil en g7: desde allí será un cañón apuntando a d4 y a todo el flanco de dama blanco.',
        visualArrows: [{ from: 'f8', to: 'g7', brush: 'blue' }],
        visualSquares: [{ square: 'g6', brush: 'green' }],
      },
      6: {
        narracion:
          '4.Ag2 coloca el alfil blanco en la gran diagonal mirando d5 y b7.',
        visualArrows: [{ from: 'g2', to: 'd5', brush: 'yellow' }],
        visualSquares: [{ square: 'g2', brush: 'yellow' }],
      },
      7: {
        narracion:
          '4...Ag7! Tu alfil domina d4 y b2; toda tu estrategia contra la Cerrada gira en torno a mantener viva esta diagonal.',
        visualArrows: [
          { from: 'g7', to: 'd4', brush: 'green' },
          { from: 'g7', to: 'b2', brush: 'blue' },
        ],
        visualSquares: [
          { square: 'g7', brush: 'green' },
          { square: 'd4', brush: 'blue' },
        ],
      },
      8: {
        narracion:
          '5.d3 sostiene e4 y abre la diagonal del alfil de c1, que suele ir a e3 para intentar cambiar tu alfil de g7 con Ah6.',
        visualArrows: [{ from: 'c1', to: 'e3', brush: 'yellow' }],
        visualSquares: [{ square: 'd3', brush: 'yellow' }],
      },
      9: {
        narracion:
          '5...d6 frena cualquier avance molesto e5 por ahora y prepara el esquema sólido ...e6 + ...Cge7.',
        visualArrows: [{ from: 'd6', to: 'e5', brush: 'green' }],
        visualSquares: [{ square: 'd6', brush: 'green' }],
      },
      10: {
        narracion:
          '6.f4 anuncia la avalancha blanca en el flanco de rey (Cf3, O-O, De1 y f5 o g4).',
        visualArrows: [{ from: 'f4', to: 'f5', brush: 'yellow' }],
        visualSquares: [{ square: 'f4', brush: 'yellow' }],
      },
      11: {
        narracion:
          '6...e6 es clave: evita bloquear la diagonal de tu alfil de g7 (como haría ...Cf6) y permite desarrollar el caballo por e7 para controlar d4 y f5.',
        visualArrows: [
          { from: 'e6', to: 'd5', brush: 'green' },
          { from: 'g8', to: 'e7', brush: 'blue' },
        ],
        visualSquares: [{ square: 'e6', brush: 'green' }],
      },
      12: {
        narracion:
          '7.Cf3 desarrolla controlando d4 y e5 y prepara el enroque corto.',
        visualArrows: [{ from: 'f3', to: 'e5', brush: 'yellow' }],
        visualSquares: [{ square: 'f3', brush: 'yellow' }],
      },
      13: {
        narracion:
          '7...Cge7 coloca el caballo en su casilla soñada contra la Cerrada: deja despejado el alfil de g7, vigila f5 contra el ataque blanco y puede saltar a d4 o f5.',
        visualArrows: [
          { from: 'e7', to: 'f5', brush: 'green' },
          { from: 'g7', to: 'd4', brush: 'green' },
        ],
        visualSquares: [{ square: 'e7', brush: 'green' }],
      },
      14: {
        narracion:
          '8.O-O pone a salvo al rey blanco y prepara el traspaso de dama De1-h4.',
        visualArrows: [{ from: 'd1', to: 'e1', brush: 'yellow' }],
        visualSquares: [{ square: 'g1', brush: 'yellow' }],
        sidelines: [
          {
            id: 'si-closed-trap-f5',
            kind: 'trap_punish',
            title: 'Ataque prematuro 8.f5?!: te regala un peón y el control de e5',
            deviator: 'w',
            triggerSan: 'f5',
            replacesMainPly: true,
            verdict: 'mala',
            whyTempting:
              'El jugador agresivo empuja f5 sin preparar Ae3 o Dd2, pero el peón de e6 y el caballo de e7 controlan f5 dos veces.',
            steps: [
              {
                san: 'exf5',
                explanation:
                  '8...exf5! captura sin temor abriendo la columna e contra el rey blanco sin enrocar.',
                arrows: [{ from: 'f5', to: 'e4', brush: 'green' }],
                highlightSquares: [{ square: 'f5', brush: 'green' }],
              },
              {
                san: 'exf5',
                explanation:
                  'El blanco intenta despejar líneas, pero simplemente pierde el peón limpiamente.',
                arrows: [{ from: 'e7', to: 'f5', brush: 'blue' }],
                highlightSquares: [{ square: 'f5', brush: 'yellow' }],
              },
              {
                san: 'Nxf5',
                explanation:
                  '9...Cxf5! te deja con un peón limpio de más, excelente control de d4 y rey listo para enrocar.',
                arrows: [{ from: 'f5', to: 'd4', brush: 'green' }],
                highlightSquares: [{ square: 'f5', brush: 'green' }],
              },
            ],
            memoryRule:
              'Con ...e6 y ...Cge7 controlas f5 dos veces: si el blanco empuja 8.f5?! prematuramente, cómetelo con ...exf5 y ...Cxf5.',
          },
        ],
      },
      15: {
        narracion:
          '8...O-O asegura tu rey detrás del fianchetto antes de activar tu alfil de c8 y contraatacar.',
        visualArrows: [{ from: 'b7', to: 'b6', brush: 'blue' }],
        visualSquares: [{ square: 'g8', brush: 'green' }],
      },
      16: {
        narracion:
          '9.De1 prepara Dh4 o pasar la torre por f2, pero deja el centro bajo tu presión.',
        visualArrows: [{ from: 'e1', to: 'h4', brush: 'yellow' }],
        visualSquares: [{ square: 'e1', brush: 'yellow' }],
      },
      17: {
        narracion:
          '9...b6 prepara el doble fianchetto con ...Ab7 para dominar las dos grandes diagonales y presionar el futuro peón blanco de e5.',
        visualArrows: [{ from: 'c8', to: 'b7', brush: 'blue' }],
        visualSquares: [
          { square: 'b6', brush: 'green' },
          { square: 'b7', brush: 'blue' },
        ],
      },
      18: {
        narracion:
          '10.e5 intenta cerrar la diagonal de tu alfil de g7 y ganar espacio para el ataque, pero abre de golpe la gran diagonal a8-h1 para tu otro alfil.',
        visualArrows: [{ from: 'e5', to: 'd6', brush: 'yellow' }],
        visualSquares: [{ square: 'e5', brush: 'yellow' }],
      },
      19: {
        narracion:
          '10...Ab7! coloca tu segundo alfil en una diagonal mortal apuntando a e4, f3 y g2.',
        visualArrows: [
          { from: 'b7', to: 'f3', brush: 'green' },
          { from: 'b7', to: 'g2', brush: 'blue' },
        ],
        visualSquares: [{ square: 'b7', brush: 'green' }],
      },
      20: {
        narracion:
          '11.Tf2 despeja f1 y protege la segunda fila, preparando quizás Cd1-e3 o g4.',
        visualArrows: [{ from: 'f2', to: 'g2', brush: 'yellow' }],
        visualSquares: [{ square: 'f2', brush: 'yellow' }],
        sidelines: [
          {
            id: 'si-closed-trap-exd6',
            kind: 'trap_punish',
            title: 'Error posicional 11.exd6?: entrega el centro y la diagonal a tus piezas',
            deviator: 'w',
            triggerSan: 'exd6',
            replacesMainPly: true,
            verdict: 'imprecisa',
            whyTempting:
              'Parece que cambiar en d6 deja un peón retrasado negro, pero en realidad libera todas tus piezas y regala la casilla d4.',
            steps: [
              {
                san: 'Qxd6',
                explanation:
                  '11...Dxd6 activa la dama y despeja la columna d para la torre de f8.',
                arrows: [{ from: 'd6', to: 'd4', brush: 'green' }],
                highlightSquares: [{ square: 'd6', brush: 'green' }],
              },
              {
                san: 'Ne4',
                explanation:
                  'El blanco ataca la dama buscando iniciativa, pero tu posición es súper flexible.',
                arrows: [{ from: 'e4', to: 'd6', brush: 'yellow' }],
                highlightSquares: [{ square: 'e4', brush: 'yellow' }],
              },
              {
                san: 'Qc7',
                explanation:
                  'La dama vigila e5 y la columna c; tu caballo pronto saltará a f5-d4 dominando todo el tablero.',
                arrows: [{ from: 'e7', to: 'f5', brush: 'blue' }],
                highlightSquares: [{ square: 'd4', brush: 'blue' }],
              },
            ],
            memoryRule:
              'Si el blanco cambia exd6, retoma con 11...Dxd6 y disfruta del dominio total de la casilla d4.',
          },
        ],
      },
      21: {
        narracion:
          '11...Cf5 activa el caballo controlando d4 y amenazando molestar en el flanco de rey blanco.',
        visualArrows: [
          { from: 'f5', to: 'd4', brush: 'green' },
          { from: 'f5', to: 'h4', brush: 'blue' },
        ],
        visualSquares: [{ square: 'f5', brush: 'green' }],
      },
      22: {
        narracion:
          '12.g4 expulsa al caballo intentando ganar terreno, pero debilita irreversiblemente las casillas oscuras frente al rey blanco.',
        realThreat: 'Ataca al caballo negro en f5.',
        visualArrows: [{ from: 'g4', to: 'f5', brush: 'red' }],
        visualSquares: [
          { square: 'g4', brush: 'yellow' },
          { square: 'h4', brush: 'green' },
        ],
      },
      23: {
        narracion:
          '12...Ch4! En lugar de retroceder, invades las casillas débiles alrededor del rey blanco forzando el cambio del principal defensor de g2.',
        realThreat: 'Ataca al caballo de f3 y presiona el alfil de g2.',
        visualArrows: [
          { from: 'h4', to: 'f3', brush: 'red' },
          { from: 'h4', to: 'g2', brush: 'red' },
        ],
        visualSquares: [{ square: 'h4', brush: 'green' }],
      },
      24: {
        narracion:
          '13.Cxh4 elimina el molesto caballo, pero cede el control de h4 a tu dama.',
        visualArrows: [{ from: 'd8', to: 'h4', brush: 'blue' }],
        visualSquares: [{ square: 'h4', brush: 'yellow' }],
      },
      25: {
        narracion:
          '13...Dxh4! Tu dama entra con fuerza en el flanco de rey blanco atacando g4 y clavando al alfil de g2 con rayos X del alfil de b7. Las Negras tienen iniciativa clara.',
        realThreat: 'Ataca el peón de g4 y presiona todo el enroque blanco debilitado.',
        visualArrows: [
          { from: 'h4', to: 'g4', brush: 'red' },
          { from: 'b7', to: 'g2', brush: 'green' },
        ],
        visualSquares: [
          { square: 'h4', brush: 'green' },
          { square: 'g4', brush: 'red' },
        ],
      },
    },
    planVisuals: {
      structureZones: [
        { square: 'g4', tone: 'red' },
        { square: 'f4', tone: 'red' },
        { square: 'd4', tone: 'green' },
        { square: 'e5', tone: 'yellow' },
      ],
      structureHighlights: [
        { square: 'b7', brush: 'green' },
        { square: 'g4', brush: 'red' },
      ],
      structureArrows: [
        { from: 'b7', to: 'g2', brush: 'green' },
        { from: 'h4', to: 'g4', brush: 'red' },
      ],
      whiteArrows: [
        { from: 'h2', to: 'h3', brush: 'yellow' },
        { from: 'e5', to: 'd6', brush: 'yellow' },
      ],
      whiteHighlights: [{ square: 'g4', brush: 'red' }],
      whiteZones: [{ square: 'g2', tone: 'yellow' }],
      blackArrows: [
        { from: 'h4', to: 'g4', brush: 'green' },
        { from: 'd6', to: 'e5', brush: 'blue' },
        { from: 'c6', to: 'd4', brush: 'green' },
      ],
      blackHighlights: [
        { square: 'h4', brush: 'green' },
        { square: 'd4', brush: 'blue' },
      ],
      blackZones: [
        { square: 'd4', tone: 'green' },
        { square: 'g4', tone: 'red' },
      ],
      linkedPawnStructureLabel: 'Doble fianchetto negro contra flanco de rey sobreextendido',
      rememberSummary:
        'Contra la Cerrada monta ...Cc6, ...g6, ...Ag7, ...d6, ...e6 y ...Cge7 (nunca ...Cf6 tapando tu alfil) y castiga cualquier g4 prematuro con ...Cf5-h4!.',
    },
  },

  // =========================================================================
  // 3. CONTRA ATAQUE ROSSOLIMO (si-rossolimo)
  // 1.e4 c5 2.Nf3 Nc6 3.Bb5 g6 4.O-O Bg7 5.Re1 Nf6 6.c3 O-O 7.h3 e5 8.d3 d6 9.Be3 a6 10.Bxc6 bxc6 11.Nbd2 a5 12.Rc1 Re8 13.Qc2 Ba6
  // =========================================================================
  'si-rossolimo': {
    plies: {
      0: {
        narracion:
          '1.e4 inicia la partida abierta. Contra el Rossolimo evitarás tensiones prematuras para construir un muro sólido con fianchetto en g7.',
        visualArrows: [{ from: 'e4', to: 'd5', brush: 'yellow' }],
        visualSquares: [{ square: 'e4', brush: 'yellow' }],
      },
      1: {
        narracion:
          '1...c5 pelea por d4 desde el primer movimiento anunciando la Defensa Siciliana.',
        visualArrows: [{ from: 'c5', to: 'd4', brush: 'green' }],
        visualSquares: [{ square: 'c5', brush: 'green' }],
      },
      2: {
        narracion:
          '2.Cf3 prepara d4 o el sistema posicional Rossolimo con 3.Ab5.',
        visualArrows: [{ from: 'f3', to: 'd4', brush: 'yellow' }],
        visualSquares: [{ square: 'f3', brush: 'yellow' }],
      },
      3: {
        narracion:
          '2...Cc6 desarrolla controlando d4 y e5, puerta de entrada tanto a la Sveshnikov y Clásica como al Rossolimo.',
        visualArrows: [
          { from: 'c6', to: 'd4', brush: 'green' },
          { from: 'c6', to: 'e5', brush: 'green' },
        ],
        visualSquares: [{ square: 'c6', brush: 'green' }],
      },
      4: {
        narracion:
          '3.Ab5 (Ataque Rossolimo) esquiva la Siciliana Abierta amenazando doblarte peones en c6 y luchar estratégicamente por el centro.',
        visualArrows: [{ from: 'b5', to: 'c6', brush: 'red' }],
        visualSquares: [{ square: 'b5', brush: 'yellow' }],
      },
      5: {
        narracion:
          '3...g6 es la respuesta favorita de la élite contra el Rossolimo: fianchettas el alfil en g7 para dominar d4 y, si el blanco captura Axc6, tu pareja de alfiles y el control central te compensan sobradamente.',
        visualArrows: [
          { from: 'f8', to: 'g7', brush: 'blue' },
          { from: 'g7', to: 'd4', brush: 'blue' },
        ],
        visualSquares: [{ square: 'g6', brush: 'green' }],
      },
      6: {
        narracion:
          '4.O-O pone rápido a salvo al rey blanco y prepara Te1 + c3 + d4.',
        visualArrows: [{ from: 'f1', to: 'e1', brush: 'yellow' }],
        visualSquares: [{ square: 'g1', brush: 'yellow' }],
      },
      7: {
        narracion:
          '4...Ag7 apunta de lleno a d4 y a todo el flanco de dama blanco, impidiendo que d4 llegue gratis.',
        visualArrows: [{ from: 'g7', to: 'd4', brush: 'green' }],
        visualSquares: [{ square: 'g7', brush: 'green' }],
      },
      8: {
        narracion:
          '5.Te1 defiende e4 por rayos X y prepara c3 + d4 o incluso e5 en algunas líneas.',
        visualArrows: [{ from: 'e1', to: 'e4', brush: 'yellow' }],
        visualSquares: [{ square: 'e1', brush: 'yellow' }],
        sidelines: [
          {
            id: 'si-rossolimo-trap-e5',
            kind: 'trap_punish',
            title: 'Error de club 5.e5?: te regala el peón central limpio',
            deviator: 'w',
            triggerSan: 'e5',
            replacesMainPly: true,
            verdict: 'mala',
            whyTempting:
              'Viendo el fianchetto negro, el blanco empuja e5 creyendo ganar espacio antes de que salga Cf6, pero olvida que Cc6 controla e5.',
            steps: [
              {
                san: 'Nxe5',
                explanation:
                  '5...Cxe5! captura el peón sin miedo porque el caballo de c6 y el alfil de g7 dominan e5.',
                arrows: [{ from: 'e5', to: 'f3', brush: 'green' }],
                highlightSquares: [{ square: 'e5', brush: 'green' }],
              },
              {
                san: 'Nxe5',
                explanation:
                  'Si el blanco cambia caballos, tu alfil del fianchetto sale disparado al centro.',
                arrows: [{ from: 'g7', to: 'e5', brush: 'blue' }],
                highlightSquares: [{ square: 'e5', brush: 'yellow' }],
              },
              {
                san: 'Bxe5',
                explanation:
                  'Quedas con un peón central limpio de más y un alfil monstruoso en e5.',
                arrows: [{ from: 'e5', to: 'h2', brush: 'green' }],
                highlightSquares: [{ square: 'e5', brush: 'green' }],
              },
            ],
            memoryRule:
              'Antes de 5.Te1, si el blanco juega 5.e5? descuidando la casilla, cómetelo con 5...Cxe5!.',
          },
        ],
      },
      9: {
        narracion:
          '5...Cf6 desarrolla el caballo atacando e4 y preparando el enroque corto inmediato.',
        visualArrows: [{ from: 'f6', to: 'e4', brush: 'red' }],
        visualSquares: [{ square: 'f6', brush: 'green' }],
      },
      10: {
        narracion:
          '6.c3 busca construir el centro clásico con d4 y da retirada al alfil de b5 por f1 o a4.',
        visualArrows: [
          { from: 'c3', to: 'd4', brush: 'yellow' },
          { from: 'd2', to: 'd4', brush: 'yellow' },
        ],
        visualSquares: [{ square: 'c3', brush: 'yellow' }],
        sidelines: [
          {
            id: 'si-rossolimo-alt-e5',
            kind: 'rival_alt',
            title: 'Desvío típico 6.e5: maniobra ...Cd5-c7 ganando tiempos sobre Ab5',
            deviator: 'w',
            triggerSan: 'e5',
            replacesMainPly: true,
            verdict: 'buena',
            whyTempting:
              'Aprovechando que 5.Te1 ya defiende e5, el blanco empuja para expulsar tu caballo de f6.',
            steps: [
              {
                san: 'Nd5',
                explanation:
                  '6...Cd5! centraliza el caballo evitando retroceder y prepara ...Cc7 para preguntar al alfil de b5.',
                arrows: [{ from: 'd5', to: 'c7', brush: 'blue' }],
                highlightSquares: [{ square: 'd5', brush: 'green' }],
              },
              {
                san: 'Nc3',
                explanation:
                  'El blanco ataca tu caballo central buscando desarrollo rápido.',
                arrows: [{ from: 'c3', to: 'd5', brush: 'yellow' }],
                highlightSquares: [{ square: 'c3', brush: 'yellow' }],
              },
              {
                san: 'Nc7',
                explanation:
                  '7...Cc7! ataca el alfil de b5 obligándolo a cambiar en c6 (cediendo la pareja de alfiles) o retirarse, tras lo cual ...O-O y ...d6 minarán e5.',
                arrows: [{ from: 'c7', to: 'b5', brush: 'red' }],
                highlightSquares: [{ square: 'c7', brush: 'green' }],
              },
            ],
            memoryRule:
              'Si en el Rossolimo te empujan 6.e5, responde 6...Cd5 y 7...Cc7 golpeando al alfil de b5.',
          },
        ],
      },
      11: {
        narracion:
          '6...O-O asegura tu rey antes de fijar la estructura central con ...e5.',
        visualArrows: [{ from: 'e7', to: 'e5', brush: 'blue' }],
        visualSquares: [{ square: 'g8', brush: 'green' }],
      },
      12: {
        narracion:
          '7.h3 es profilaxis blanca contra ...Ag4 antes de lanzar d4.',
        visualArrows: [{ from: 'h3', to: 'g4', brush: 'yellow' }],
        visualSquares: [{ square: 'h3', brush: 'yellow' }],
      },
      13: {
        narracion:
          '7...e5! Frena en seco el plan blanco d4: ahora tus peones en c5 y e5 abrazan la casilla d4 como una tenaza.',
        visualArrows: [
          { from: 'e5', to: 'd4', brush: 'green' },
          { from: 'c5', to: 'd4', brush: 'green' },
        ],
        visualSquares: [
          { square: 'e5', brush: 'green' },
          { square: 'd4', brush: 'blue' },
        ],
        sidelines: [
          {
            id: 'si-rossolimo-avoid-d5',
            kind: 'trap_avoid',
            title: 'Evita 7...d5? prematuro: regala espacio con 8.e5',
            deviator: 'b',
            triggerSan: 'd5',
            replacesMainPly: true,
            verdict: 'imprecisa',
            whyTempting:
              'Romper el centro suena bien en principio, pero sin sostener e5 permites que el blanco cierre con ventaja de espacio y te deje sin contrajuego.',
            steps: [
              {
                san: 'e5',
                explanation:
                  '8.e5! expulsa tu caballo de f6 y te deja con el alfil de g7 chocando contra un muro.',
                arrows: [{ from: 'e5', to: 'f6', brush: 'red' }],
                highlightSquares: [{ square: 'e5', brush: 'red' }],
              },
              {
                san: 'Nd7',
                explanation:
                  'El caballo tiene que retroceder a d7 tapando a tu propio alfil de c8.',
                arrows: [{ from: 'd7', to: 'e5', brush: 'yellow' }],
                highlightSquares: [{ square: 'd7', brush: 'red' }],
              },
              {
                san: 'd4',
                explanation:
                  '9.d4! consolida un centro blanco gigante y tu posición queda estrecha y pasiva.',
                arrows: [{ from: 'd4', to: 'c5', brush: 'red' }],
                highlightSquares: [{ square: 'd4', brush: 'red' }],
              },
            ],
            memoryRule:
              'Contra 6.c3 y 7.h3 en el Rossolimo, frena d4 con 7...e5! en vez de 7...d5?.',
          },
        ],
      },
      14: {
        narracion:
          '8.d3 renuncia a d4 inmediato y plantea una lucha estratégica de maniobras a estilo Española.',
        visualArrows: [{ from: 'd3', to: 'e4', brush: 'yellow' }],
        visualSquares: [{ square: 'd3', brush: 'yellow' }],
      },
      15: {
        narracion:
          '8...d6 apuntala e5, abre la diagonal del alfil de c8 y deja la estructura negra completamente sólida.',
        visualArrows: [{ from: 'd6', to: 'e5', brush: 'green' }],
        visualSquares: [{ square: 'd6', brush: 'green' }],
      },
      16: {
        narracion:
          '9.Ae3 desarrolla el alfil mirando c5 y preparando Dd2 para intentar cambiar tu alfil de g7.',
        visualArrows: [{ from: 'e3', to: 'c5', brush: 'yellow' }],
        visualSquares: [{ square: 'e3', brush: 'yellow' }],
      },
      17: {
        narracion:
          '9...a6 pregunta de inmediato al alfil blanco: si cambia en c6 obtienes la pareja de alfiles y un centro súper robusto; si se retira, ganas espacio gratis en el ala de dama.',
        realThreat: 'Ataca al alfil blanco de b5.',
        visualArrows: [{ from: 'a6', to: 'b5', brush: 'red' }],
        visualSquares: [{ square: 'a6', brush: 'green' }],
      },
      18: {
        narracion:
          '10.Axc6 acepta doblarte peones en c6, pero te regala la pareja de alfiles en una estructura donde el alfil de c8 pronto brillará.',
        visualArrows: [{ from: 'c6', to: 'b7', brush: 'yellow' }],
        visualSquares: [{ square: 'c6', brush: 'yellow' }],
      },
      19: {
        narracion:
          '10...bxc6 recaptura hacia el centro: tu peón de c6 controla d5 (impidiendo cualquier salto blanco allí) y abre la columna b para tus torres.',
        visualArrows: [
          { from: 'c6', to: 'd5', brush: 'green' },
          { from: 'a8', to: 'b8', brush: 'blue' },
        ],
        visualSquares: [
          { square: 'c6', brush: 'green' },
          { square: 'd5', brush: 'blue' },
        ],
      },
      20: {
        narracion:
          '11.Cbd2 prepara Cc4 o Cf1-g3 para buscar juego en el centro o flanco de rey.',
        visualArrows: [{ from: 'd2', to: 'c4', brush: 'yellow' }],
        visualSquares: [{ square: 'd2', brush: 'yellow' }],
      },
      21: {
        narracion:
          '11...a5 gana espacio en el ala de dama, frena b4 y despeja la casilla a6 para activar tu alfil de casillas claras.',
        visualArrows: [
          { from: 'a5', to: 'b4', brush: 'green' },
          { from: 'c8', to: 'a6', brush: 'blue' },
        ],
        visualSquares: [
          { square: 'a5', brush: 'green' },
          { square: 'a6', brush: 'blue' },
        ],
      },
      22: {
        narracion:
          '12.Tc1 vigila la columna c y prepara el plan posicional b4 o d4.',
        visualArrows: [{ from: 'c1', to: 'c5', brush: 'yellow' }],
        visualSquares: [{ square: 'c1', brush: 'yellow' }],
      },
      23: {
        narracion:
          '12...Te8 sobreprotege e5 y prepara recolocar tus piezas (...Cd7-f8-e6 o ...f5).',
        visualArrows: [{ from: 'e8', to: 'e5', brush: 'green' }],
        visualSquares: [{ square: 'e8', brush: 'green' }],
      },
      24: {
        narracion:
          '13.Dc2 conecta torres y sostiene e4 y b2.',
        visualArrows: [{ from: 'c2', to: 'e4', brush: 'yellow' }],
        visualSquares: [{ square: 'c2', brush: 'yellow' }],
      },
      25: {
        narracion:
          '13...Aa6! activa tu alfil de casillas claras presionando el peón retrasado blanco de d3. Con la pareja de alfiles y presión sobre d3, las Negras disfrutan de una posición comodísima.',
        realThreat: 'Presiona el peón blanco de d3.',
        visualArrows: [{ from: 'a6', to: 'd3', brush: 'red' }],
        visualSquares: [
          { square: 'a6', brush: 'green' },
          { square: 'd3', brush: 'red' },
        ],
      },
    },
    planVisuals: {
      structureZones: [
        { square: 'd3', tone: 'red' },
        { square: 'd4', tone: 'green' },
        { square: 'c5', tone: 'yellow' },
        { square: 'c6', tone: 'yellow' },
      ],
      structureHighlights: [
        { square: 'a6', brush: 'green' },
        { square: 'd3', brush: 'red' },
      ],
      structureArrows: [
        { from: 'a6', to: 'd3', brush: 'green' },
        { from: 'd3', to: 'd4', brush: 'yellow' },
      ],
      whiteArrows: [
        { from: 'd3', to: 'd4', brush: 'yellow' },
        { from: 'd2', to: 'c4', brush: 'yellow' },
      ],
      whiteHighlights: [{ square: 'c5', brush: 'yellow' }],
      whiteZones: [{ square: 'c5', tone: 'yellow' }],
      blackArrows: [
        { from: 'a6', to: 'd3', brush: 'green' },
        { from: 'f6', to: 'd7', brush: 'blue' },
        { from: 'f7', to: 'f5', brush: 'blue' },
      ],
      blackHighlights: [
        { square: 'a6', brush: 'green' },
        { square: 'g7', brush: 'green' },
      ],
      blackZones: [
        { square: 'd3', tone: 'red' },
        { square: 'f5', tone: 'blue' },
      ],
      linkedPawnStructureLabel: 'Estructura Botvinnik (c5-e5) + pareja de alfiles contra d3',
      rememberSummary:
        'Contra el Rossolimo (3.Ab5) responde 3...g6, ...Ag7 y ...e5! frenando d4; tras Axc6 bxc6, activa el alfil a a6 contra d3 y prepara ...f5.',
    },
  },

  // =========================================================================
  // 4. VARIANTE KAN / PAULSEN (si-kan)
  // 1.e4 c5 2.Nf3 e6 3.d4 cxd4 4.Nxd4 a6 5.Bd3 Bc5 6.Nb3 Ba7 7.O-O Nc6 8.Qg4 Qf6 9.Nc3 Nge7 10.Bg5 Qg6 11.Qh4 f6 12.Bf4 h5 13.Be2 d5
  // =========================================================================
  'si-kan': {
    plies: {
      0: {
        narracion:
          '1.e4 inicia la partida. La Variante Kan te dará máxima flexibilidad estructural sin memorizar montañas de teoría forzada.',
        visualArrows: [{ from: 'e4', to: 'd5', brush: 'yellow' }],
        visualSquares: [{ square: 'e4', brush: 'yellow' }],
      },
      1: {
        narracion:
          '1...c5 disputa d4 desde el flanco para buscar el trueque siciliano habitual.',
        visualArrows: [{ from: 'c5', to: 'd4', brush: 'green' }],
        visualSquares: [{ square: 'c5', brush: 'green' }],
      },
      2: {
        narracion:
          '2.Cf3 prepara el golpe central d4.',
        visualArrows: [{ from: 'd2', to: 'd4', brush: 'yellow' }],
        visualSquares: [{ square: 'f3', brush: 'yellow' }],
      },
      3: {
        narracion:
          '2...e6 abre de inmediato la diagonal del alfil de f8 (hacia c5 o b4), controla d5 y mantiene flexible tu peón de d7 para empujar ...d5 en un solo tiempo cuando convenga.',
        visualArrows: [
          { from: 'e6', to: 'd5', brush: 'green' },
          { from: 'f8', to: 'c5', brush: 'blue' },
        ],
        visualSquares: [{ square: 'e6', brush: 'green' }],
      },
      4: {
        narracion:
          '3.d4 abre el centro entrando en la Siciliana Abierta.',
        visualArrows: [{ from: 'd4', to: 'c5', brush: 'yellow' }],
        visualSquares: [{ square: 'd4', brush: 'yellow' }],
      },
      5: {
        narracion:
          '3...cxd4 ejecuta el trueque siciliano: cambias tu peón de flanco por el peón central d4 y abres la columna c.',
        visualArrows: [{ from: 'd4', to: 'e3', brush: 'green' }],
        visualSquares: [{ square: 'd4', brush: 'green' }],
      },
      6: {
        narracion:
          '4.Cxd4 centraliza el caballo amenazando saltar a b5 si el negro se descuida.',
        visualArrows: [{ from: 'd4', to: 'b5', brush: 'yellow' }],
        visualSquares: [{ square: 'd4', brush: 'yellow' }],
      },
      7: {
        narracion:
          '4...a6! (Variante Kan): profilaxis maestra que quita b5 a los caballos y alfiles blancos, prepara ...Dc7 o ...Ac5 y espera a ver el plan blanco antes de definir el centro.',
        visualArrows: [{ from: 'a6', to: 'b5', brush: 'green' }],
        visualSquares: [
          { square: 'a6', brush: 'green' },
          { square: 'b5', brush: 'blue' },
        ],
      },
      8: {
        narracion:
          '5.Ad3 desarrolla defendiendo e4 y mirando hacia h7, dejando libre c2 para un posible c4 futuro.',
        visualArrows: [{ from: 'd3', to: 'e4', brush: 'yellow' }],
        visualSquares: [{ square: 'd3', brush: 'yellow' }],
        sidelines: [
          {
            id: 'si-kan-alt-maroczy',
            kind: 'rival_alt',
            title: 'Desvío típico: La Tenaza de Maróczy (5.c4)',
            deviator: 'w',
            triggerSan: 'c4',
            replacesMainPly: true,
            verdict: 'buena',
            whyTempting:
              'El blanco intenta sujetar d5 con c4-e4 antes de que puedas liberar el centro.',
            steps: [
              {
                san: 'Nf6',
                explanation:
                  '5...Cf6! ataca inmediatamente el peón de e4 obligando al caballo blanco a ir a c3.',
                arrows: [{ from: 'f6', to: 'e4', brush: 'red' }],
                highlightSquares: [{ square: 'f6', brush: 'green' }],
              },
              {
                san: 'Nc3',
                explanation:
                  'El blanco defiende e4, pero ahora la casilla c3 queda expuesta a tu clavada.',
                arrows: [{ from: 'c3', to: 'e4', brush: 'yellow' }],
                highlightSquares: [{ square: 'c3', brush: 'yellow' }],
              },
              {
                san: 'Bb4',
                explanation:
                  '6...Ab4! clava c3 y renueva la presión sobre e4, forzando al blanco a defender con Ad3.',
                arrows: [{ from: 'b4', to: 'c3', brush: 'red' }],
                highlightSquares: [{ square: 'b4', brush: 'green' }],
              },
              {
                san: 'Bd3',
                explanation:
                  'Tras 7.Ad3 Cc6 consigues excelente contrajuego de piezas contra la Tenaza de Maróczy.',
                arrows: [{ from: 'b8', to: 'c6', brush: 'blue' }],
                highlightSquares: [{ square: 'd4', brush: 'blue' }],
              },
            ],
            memoryRule:
              'Contra la Tenaza de Maróczy (5.c4) en la Kan, golpea e4 enseguida con 5...Cf6 y 6...Ab4!.',
          },
        ],
      },
      9: {
        narracion:
          '5...Ac5! aprovecha que el alfil blanco de d3 obstruye la defensa de la dama sobre d4: atacas el caballo central con ganancia de tiempo para instalar tu alfil en la diagonal a7-g1.',
        realThreat: 'Ataca al caballo blanco en d4.',
        visualArrows: [
          { from: 'c5', to: 'd4', brush: 'red' },
          { from: 'c5', to: 'f2', brush: 'blue' },
        ],
        visualSquares: [{ square: 'c5', brush: 'green' }],
      },
      10: {
        narracion:
          '6.Cb3 aparta el caballo atacando a tu alfil, pero deja su caballo alejado del flanco de rey.',
        realThreat: 'Ataca el alfil negro de c5.',
        visualArrows: [{ from: 'b3', to: 'c5', brush: 'red' }],
        visualSquares: [{ square: 'b3', brush: 'yellow' }],
      },
      11: {
        narracion:
          '6...Aa7! El alfil se esconde en una casilla intocable desde donde domina la diagonal a7-g1 apuntando directamente a f2 y al rey blanco.',
        visualArrows: [{ from: 'a7', to: 'f2', brush: 'green' }],
        visualSquares: [
          { square: 'a7', brush: 'green' },
          { square: 'f2', brush: 'red' },
        ],
      },
      12: {
        narracion:
          '7.O-O pone al rey blanco a salvo, justo en la diagonal de tu alfil de a7.',
        visualArrows: [{ from: 'a7', to: 'g1', brush: 'green' }],
        visualSquares: [{ square: 'g1', brush: 'yellow' }],
      },
      13: {
        narracion:
          '7...Cc6 desarrolla controlando d4 y e5 sin bloquear la salida de tu dama hacia f6.',
        visualArrows: [
          { from: 'c6', to: 'd4', brush: 'green' },
          { from: 'c6', to: 'e5', brush: 'green' },
        ],
        visualSquares: [{ square: 'c6', brush: 'green' }],
      },
      14: {
        narracion:
          '8.Dg4 es la prueba más agresiva contra la Kan: ataca g7 para intentar impedir tu desarrollo normal del flanco de rey.',
        realThreat: 'Ataca el peón de g7.',
        visualArrows: [{ from: 'g4', to: 'g7', brush: 'red' }],
        visualSquares: [
          { square: 'g4', brush: 'yellow' },
          { square: 'g7', brush: 'red' },
        ],
      },
      15: {
        narracion:
          '8...Df6! es la jugada exacta de defensa activa: protege g7 sin debilitar tus casillas oscuras y al mismo tiempo amenaza ...Ce5 o presiona b2.',
        visualArrows: [
          { from: 'f6', to: 'g7', brush: 'green' },
          { from: 'f6', to: 'b2', brush: 'blue' },
        ],
        visualSquares: [{ square: 'f6', brush: 'green' }],
        sidelines: [
          {
            id: 'si-kan-avoid-g6',
            kind: 'trap_avoid',
            title: 'Evita 8...g6?: destrozas tus propias casillas oscuras',
            deviator: 'b',
            triggerSan: 'g6',
            replacesMainPly: true,
            verdict: 'mala',
            whyTempting:
              'Defender g7 avanzando el peón parece lo más instintivo, pero sin tu alfil en g7 las casillas f6 y h6 quedan totalmente indefensas.',
            steps: [
              {
                san: 'Bg5',
                explanation:
                  '9.Ag5! gana un tiempo enorme sobre tu dama y apunta de inmediato a la casilla débil f6.',
                arrows: [
                  { from: 'g5', to: 'd8', brush: 'red' },
                  { from: 'g5', to: 'f6', brush: 'red' },
                ],
                highlightSquares: [{ square: 'f6', brush: 'red' }],
              },
              {
                san: 'Qc7',
                explanation:
                  'La dama tiene que retirarse y el alfil blanco se cuela sin oposición en f6.',
                arrows: [{ from: 'g5', to: 'f6', brush: 'red' }],
                highlightSquares: [{ square: 'c7', brush: 'yellow' }],
              },
              {
                san: 'Bf6',
                explanation:
                  '10.Af6! ataca la torre de h8 y paraliza todo tu flanco de rey.',
                arrows: [{ from: 'f6', to: 'h8', brush: 'red' }],
                highlightSquares: [{ square: 'f6', brush: 'red' }],
              },
            ],
            memoryRule:
              'Ante 8.Dg4 en la Kan, defiende g7 SIEMPRE con 8...Df6!, nunca con 8...g6?.',
          },
        ],
      },
      16: {
        narracion:
          '9.Cc3 desarrolla defendiendo b2 indirectamente (ya no está colgado con tempo) y controla d5.',
        visualArrows: [{ from: 'c3', to: 'd5', brush: 'yellow' }],
        visualSquares: [{ square: 'c3', brush: 'yellow' }],
        sidelines: [
          {
            id: 'si-kan-trap-bg5',
            kind: 'trap_punish',
            title: 'Descuido blanco 9.Ag5?: te deja comer b2 con ataque a la torre',
            deviator: 'w',
            triggerSan: 'Bg5',
            replacesMainPly: true,
            verdict: 'imprecisa',
            whyTempting:
              'Atacar la dama negra en f6 parece ganador de tiempos, pero el peón de b2 queda desprotegido.',
            steps: [
              {
                san: 'Qxb2',
                explanation:
                  '9...Dxb2! captura el peón atacando la torre de a1 y ganando iniciativa de golpe.',
                arrows: [{ from: 'b2', to: 'a1', brush: 'red' }],
                highlightSquares: [{ square: 'b2', brush: 'green' }],
              },
              {
                san: 'Nbd2',
                explanation:
                  'El blanco tiene que defender la torre de forma pasiva y su ataque se apaga.',
                arrows: [{ from: 'd2', to: 'c4', brush: 'yellow' }],
                highlightSquares: [{ square: 'd2', brush: 'yellow' }],
              },
              {
                san: 'f6',
                explanation:
                  '10...f6 expulsa al alfil y te deja con un peón limpio de más y excelente coordinación.',
                arrows: [{ from: 'f6', to: 'g5', brush: 'red' }],
                highlightSquares: [{ square: 'f6', brush: 'green' }],
              },
            ],
            memoryRule:
              'Si el blanco juega 9.Ag5? antes de sacar Cc3, cobra el peón de b2 con 9...Dxb2!.',
          },
        ],
      },
      17: {
        narracion:
          '9...Cge7 desarrolla el caballo hacia c6/g6 sin bloquear a tu dama en f6.',
        visualArrows: [{ from: 'e7', to: 'g6', brush: 'blue' }],
        visualSquares: [{ square: 'e7', brush: 'green' }],
      },
      18: {
        narracion:
          '10.Ag5 ataca a tu dama buscando expulsarla y debilitar tu coordinación.',
        realThreat: 'Ataca a la dama negra en f6.',
        visualArrows: [{ from: 'g5', to: 'f6', brush: 'red' }],
        visualSquares: [{ square: 'g5', brush: 'yellow' }],
      },
      19: {
        narracion:
          '10...Dg6 coloca tu dama enfrentada a la blanca y controla e4, evitando perder tiempos.',
        visualArrows: [{ from: 'g6', to: 'e4', brush: 'green' }],
        visualSquares: [{ square: 'g6', brush: 'green' }],
      },
      20: {
        narracion:
          '11.Dh4 mantiene la presión y evita cambiar damas para seguir buscando ataque.',
        visualArrows: [{ from: 'h4', to: 'e7', brush: 'yellow' }],
        visualSquares: [{ square: 'h4', brush: 'yellow' }],
      },
      21: {
        narracion:
          '11...f6! expulsa el alfil de g5, refuerza e5 y prepara liberar el centro con ...d5.',
        realThreat: 'Ataca el alfil blanco de g5.',
        visualArrows: [{ from: 'f6', to: 'g5', brush: 'red' }],
        visualSquares: [{ square: 'f6', brush: 'green' }],
      },
      22: {
        narracion:
          '12.Af4 retira el alfil apuntando a d6 y esperando impedir ...d5.',
        visualArrows: [{ from: 'f4', to: 'd6', brush: 'yellow' }],
        visualSquares: [{ square: 'f4', brush: 'yellow' }],
      },
      23: {
        narracion:
          '12...h5! brillante recurso táctico: defiende g4, amenaza atrapar o incomodar a la dama blanca con ...Dg4 y prepara ...d5.',
        visualArrows: [{ from: 'h5', to: 'g4', brush: 'green' }],
        visualSquares: [{ square: 'h5', brush: 'green' }],
      },
      24: {
        narracion:
          '13.Ae2 busca cazar el peón de h5 y dar aire a la dama blanca.',
        visualArrows: [{ from: 'e2', to: 'h5', brush: 'yellow' }],
        visualSquares: [{ square: 'e2', brush: 'yellow' }],
      },
      25: {
        narracion:
          '13...d5! La ruptura liberadora que corona la Variante Kan: abres el centro con todas tus piezas activas (alfil en a7, caballos en c6 y e7) y tomas la iniciativa.',
        realThreat: 'Golpea el centro blanco atacando e4 y abriendo líneas para tus piezas.',
        visualArrows: [
          { from: 'd5', to: 'e4', brush: 'red' },
          { from: 'a7', to: 'f2', brush: 'green' },
        ],
        visualSquares: [
          { square: 'd5', brush: 'green' },
          { square: 'e4', brush: 'red' },
        ],
      },
    },
    planVisuals: {
      structureZones: [
        { square: 'd5', tone: 'green' },
        { square: 'e4', tone: 'red' },
        { square: 'f2', tone: 'red' },
      ],
      structureHighlights: [
        { square: 'd5', brush: 'green' },
        { square: 'a7', brush: 'green' },
      ],
      structureArrows: [
        { from: 'd5', to: 'e4', brush: 'green' },
        { from: 'a7', to: 'f2', brush: 'red' },
      ],
      whiteArrows: [
        { from: 'e4', to: 'd5', brush: 'yellow' },
        { from: 'e2', to: 'h5', brush: 'yellow' },
      ],
      whiteHighlights: [{ square: 'h5', brush: 'yellow' }],
      whiteZones: [{ square: 'd5', tone: 'yellow' }],
      blackArrows: [
        { from: 'd5', to: 'e4', brush: 'green' },
        { from: 'e6', to: 'e5', brush: 'blue' },
        { from: 'a7', to: 'f2', brush: 'green' },
      ],
      blackHighlights: [
        { square: 'd5', brush: 'green' },
        { square: 'a7', brush: 'green' },
      ],
      blackZones: [
        { square: 'd5', tone: 'green' },
        { square: 'e5', tone: 'blue' },
      ],
      linkedPawnStructureLabel: 'Centro abierto tras la ruptura liberadora ...d5 en la Kan',
      rememberSummary:
        'En la Kan (4...a6), activa el alfil a c5-a7 apuntando a f2, responde a 8.Dg4 con 8...Df6! (jamás ...g6?) y libera el centro con ...d5!.',
    },
  },

  // =========================================================================
  // 5. VARIANTE TAIMANOV (si-taimanov)
  // 1.e4 c5 2.Nf3 e6 3.d4 cxd4 4.Nxd4 Nc6 5.Nc3 Qc7 6.Be3 a6 7.Qd2 Nf6 8.O-O-O Bb4 9.f3 Ne7 10.g4 d5 11.g5 Nd7 12.h4 dxe4 13.fxe4 b5
  // =========================================================================
  'si-taimanov': {
    plies: {
      0: {
        narracion:
          '1.e4 abre el juego. Con la Taimanov combinarás máxima solidez central con un contragolpe fulminante en el flanco de dama.',
        visualArrows: [{ from: 'e4', to: 'd5', brush: 'yellow' }],
        visualSquares: [{ square: 'e4', brush: 'yellow' }],
      },
      1: {
        narracion:
          '1...c5 pelea por d4 desde el flanco preparando el trueque siciliano.',
        visualArrows: [{ from: 'c5', to: 'd4', brush: 'green' }],
        visualSquares: [{ square: 'c5', brush: 'green' }],
      },
      2: {
        narracion:
          '2.Cf3 desarrolla el caballo preparando d4 sin exponer la dama prematuramente en el centro.',
        visualArrows: [{ from: 'd2', to: 'd4', brush: 'yellow' }],
        visualSquares: [{ square: 'f3', brush: 'yellow' }],
      },
      3: {
        narracion:
          '2...e6 mantiene flexible la estructura y abre paso al alfil de f8 hacia b4.',
        visualArrows: [{ from: 'f8', to: 'b4', brush: 'blue' }],
        visualSquares: [{ square: 'e6', brush: 'green' }],
      },
      4: {
        narracion:
          '3.d4 abre el centro en la Siciliana Abierta.',
        visualArrows: [{ from: 'd4', to: 'c5', brush: 'yellow' }],
        visualSquares: [{ square: 'd4', brush: 'yellow' }],
      },
      5: {
        narracion:
          '3...cxd4 asegura la mayoría central y la autopista de la columna c para tu dama y torre.',
        visualArrows: [{ from: 'd4', to: 'e3', brush: 'green' }],
        visualSquares: [{ square: 'd4', brush: 'green' }],
      },
      6: {
        narracion:
          '4.Cxd4 centraliza el caballo.',
        visualArrows: [{ from: 'd4', to: 'b5', brush: 'yellow' }],
        visualSquares: [{ square: 'd4', brush: 'yellow' }],
      },
      7: {
        narracion:
          '4...Cc6! (Variante Taimanov) desarrolla de inmediato el caballo atacando el centro antes de jugar ...a6.',
        visualArrows: [{ from: 'c6', to: 'd4', brush: 'green' }],
        visualSquares: [{ square: 'c6', brush: 'green' }],
      },
      8: {
        narracion:
          '5.Cc3 defiende e4 y prepara el despliegue agresivo Ae3, Dd2 y O-O-O.',
        visualArrows: [{ from: 'c3', to: 'e4', brush: 'yellow' }],
        visualSquares: [{ square: 'c3', brush: 'yellow' }],
        sidelines: [
          {
            id: 'si-taimanov-trap-nb5',
            kind: 'trap_punish',
            title: 'El salto codicioso 5.Cb5?: neutralízalo con 5...d6 y estructura Erizo',
            deviator: 'w',
            triggerSan: 'Nb5',
            replacesMainPly: true,
            verdict: 'buena',
            whyTempting:
              'El rival busca meter el caballo en d6 con jaque, pero 5...d6 lo frena en seco y el caballo de b5 acaba perdiendo tiempos.',
            steps: [
              {
                san: 'd6',
                explanation:
                  '5...d6 impide Cd6+ y prepara ...a6 expulsando al caballo invasor.',
                arrows: [
                  { from: 'd6', to: 'c5', brush: 'green' },
                  { from: 'a7', to: 'a6', brush: 'blue' },
                ],
                highlightSquares: [{ square: 'd6', brush: 'green' }],
              },
              {
                san: 'c4',
                explanation:
                  'Las Blancas intentan pasar a una Tenaza de Maróczy aprovechando que aún no jugaron Cc3.',
                arrows: [{ from: 'c4', to: 'd5', brush: 'yellow' }],
                highlightSquares: [{ square: 'c4', brush: 'yellow' }],
              },
              {
                san: 'Nf6',
                explanation:
                  '6...Cf6! desarrolla atacando e4; tras ...a6 el caballo de b5 retrocede a a3 y entras en un Erizo súper sólido.',
                arrows: [{ from: 'f6', to: 'e4', brush: 'red' }],
                highlightSquares: [{ square: 'f6', brush: 'green' }],
              },
            ],
            memoryRule:
              'Si el blanco salta 5.Cb5 en la Taimanov, responde tranquilo 5...d6 y 6...Cf6 sin miedo a Cd6+.',
          },
        ],
      },
      9: {
        narracion:
          '5...Dc7 es la firma de la Taimanov: protege c6 (evitando doblar peones si Cxc6), controla e5 y se coloca en la columna c semiabierta.',
        visualArrows: [
          { from: 'c7', to: 'e5', brush: 'green' },
          { from: 'c7', to: 'c6', brush: 'green' },
        ],
        visualSquares: [{ square: 'c7', brush: 'green' }],
      },
      10: {
        narracion:
          '6.Ae3 desarrolla preparando Dd2 y el enroque largo (Ataque Inglés contra la Taimanov).',
        visualArrows: [{ from: 'd1', to: 'd2', brush: 'yellow' }],
        visualSquares: [{ square: 'e3', brush: 'yellow' }],
      },
      11: {
        narracion:
          '6...a6 es profilaxis obligatoria antes de sacar ...Cf6: quita b5 a los caballos blancos y prepara ...b5 en el ala de dama.',
        visualArrows: [
          { from: 'a6', to: 'b5', brush: 'green' },
          { from: 'b7', to: 'b5', brush: 'blue' },
        ],
        visualSquares: [{ square: 'a6', brush: 'green' }],
      },
      12: {
        narracion:
          '7.Dd2 conecta con Ae3 y despeja d1 para el enroque largo.',
        visualArrows: [{ from: 'e1', to: 'c1', brush: 'yellow' }],
        visualSquares: [{ square: 'd2', brush: 'yellow' }],
      },
      13: {
        narracion:
          '7...Cf6 desarrolla controlando d5 y e4, listo para responder al enroque largo con la clavada ...Ab4.',
        visualArrows: [
          { from: 'f6', to: 'e4', brush: 'green' },
          { from: 'f8', to: 'b4', brush: 'blue' },
        ],
        visualSquares: [{ square: 'f6', brush: 'green' }],
      },
      14: {
        narracion:
          '8.O-O-O esconde el rey en c1 y anuncia la carrera de ataques con g4-h4.',
        visualArrows: [{ from: 'g2', to: 'g4', brush: 'yellow' }],
        visualSquares: [{ square: 'c1', brush: 'yellow' }],
      },
      15: {
        narracion:
          '8...Ab4! clava el caballo de c3 contra el rey blanco y amenaza capturar e4 con ...Cxe4!',
        realThreat: 'Clava c3 y amenaza 9...Cxe4 ganando el peón central.',
        visualArrows: [
          { from: 'b4', to: 'c3', brush: 'red' },
          { from: 'f6', to: 'e4', brush: 'red' },
        ],
        visualSquares: [
          { square: 'b4', brush: 'green' },
          { square: 'c3', brush: 'red' },
        ],
      },
      16: {
        narracion:
          '9.f3 defiende sólidamente el peón de e4 ante la clavada sobre c3 y prepara el empuje g4.',
        visualArrows: [
          { from: 'f3', to: 'e4', brush: 'yellow' },
          { from: 'g2', to: 'g4', brush: 'yellow' },
        ],
        visualSquares: [{ square: 'f3', brush: 'yellow' }],
        sidelines: [
          {
            id: 'si-taimanov-trap-a3',
            kind: 'trap_punish',
            title: 'Error típico de club 9.a3?: pierdes el centro con 9...Axc3 y 10...Cxe4!',
            deviator: 'w',
            triggerSan: 'a3',
            replacesMainPly: true,
            verdict: 'mala',
            whyTempting:
              'El blanco intenta expulsar al alfil molesto antes de defender e4 con f3, olvidando que el caballo de c3 era el único sostén de e4.',
            steps: [
              {
                san: 'Bxc3',
                explanation:
                  '9...Axc3! elimina al defensor del peón central de e4.',
                arrows: [{ from: 'c3', to: 'd2', brush: 'green' }],
                highlightSquares: [{ square: 'c3', brush: 'green' }],
              },
              {
                san: 'Qxc3',
                explanation:
                  'La dama recaptura, pero sigue sin poder sostener e4 frente a tus dos atacantes.',
                arrows: [{ from: 'c3', to: 'e5', brush: 'yellow' }],
                highlightSquares: [{ square: 'c3', brush: 'yellow' }],
              },
              {
                san: 'Nxe4',
                explanation:
                  '10...Cxe4! gana el peón central con ganancia de tiempo atacando la dama blanca en c3.',
                arrows: [{ from: 'e4', to: 'c3', brush: 'red' }],
                highlightSquares: [
                  { square: 'e4', brush: 'green' },
                  { square: 'c3', brush: 'red' },
                ],
              },
            ],
            memoryRule:
              'Si tras 8.O-O-O Ab4 el blanco olvida jugar 9.f3 y empuja 9.a3?, come en c3 y cobra el peón de e4 con ...Cxe4!.',
          },
        ],
      },
      17: {
        narracion:
          '9...Ce7! jugada moderna de alto nivel: quita el caballo de la línea de fuego, refuerza el control de d5 y despeja la columna c para tu dama y torre.',
        visualArrows: [
          { from: 'e7', to: 'd5', brush: 'green' },
          { from: 'd7', to: 'd5', brush: 'blue' },
        ],
        visualSquares: [{ square: 'e7', brush: 'green' }],
      },
      18: {
        narracion:
          '10.g4 lanza la tormenta de peones sobre el flanco de rey.',
        visualArrows: [{ from: 'g4', to: 'g5', brush: 'yellow' }],
        visualSquares: [{ square: 'g4', brush: 'yellow' }],
      },
      19: {
        narracion:
          '10...d5! La regla clásica en acción: ante un ataque de flanco (g4), contragolpeas en el centro mientras tu rey aún está seguro y flexible.',
        realThreat: 'Golpea el centro blanco atacando e4.',
        visualArrows: [{ from: 'd5', to: 'e4', brush: 'red' }],
        visualSquares: [
          { square: 'd5', brush: 'green' },
          { square: 'e4', brush: 'red' },
        ],
        sidelines: [
          {
            id: 'si-taimanov-avoid-oo',
            kind: 'trap_avoid',
            title: 'Evita 10...O-O?: metes tu rey directo en la tormenta g4-h4',
            deviator: 'b',
            triggerSan: 'O-O',
            replacesMainPly: true,
            verdict: 'imprecisa',
            whyTempting:
              'Enrocar parece lo más seguro, pero aquí le entregas al blanco un blanco fijo para su avalancha g4-h4-g5.',
            steps: [
              {
                san: 'h4',
                explanation:
                  '11.h4 apoya g5 con furia apuntando directamente a tu rey recién enrocado.',
                arrows: [{ from: 'h4', to: 'h5', brush: 'red' }],
                highlightSquares: [{ square: 'h4', brush: 'red' }],
              },
              {
                san: 'd5',
                explanation:
                  'Ahora ...d5 llega un tiempo más tarde y el ataque blanco ya cobró velocidad.',
                arrows: [{ from: 'd5', to: 'e4', brush: 'yellow' }],
                highlightSquares: [{ square: 'd5', brush: 'yellow' }],
              },
              {
                san: 'g5',
                explanation:
                  '12.g5 expulsa tu caballo defensor de f6 abriendo líneas hacia g7 y h7.',
                arrows: [{ from: 'g5', to: 'f6', brush: 'red' }],
                highlightSquares: [{ square: 'g5', brush: 'red' }],
              },
            ],
            memoryRule:
              'En la Taimanov contra 10.g4, golpea primero el centro con 10...d5! antes de comprometer tu rey con ...O-O.',
          },
        ],
      },
      20: {
        narracion:
          '11.g5 echa al caballo de f6 para seguir ganando espacio en el ala de rey.',
        realThreat: 'Ataca al caballo negro en f6.',
        visualArrows: [{ from: 'g5', to: 'f6', brush: 'red' }],
        visualSquares: [{ square: 'g5', brush: 'yellow' }],
      },
      21: {
        narracion:
          '11...Cd7 recoloca el caballo mirando e5 y c5 mientras mantiene intacta la presión central en d5.',
        visualArrows: [
          { from: 'd7', to: 'e5', brush: 'green' },
          { from: 'd7', to: 'c5', brush: 'blue' },
        ],
        visualSquares: [{ square: 'd7', brush: 'green' }],
      },
      22: {
        narracion:
          '12.h4 insiste en el ataque lateral, pero deja su centro en tensión.',
        visualArrows: [{ from: 'h4', to: 'h5', brush: 'yellow' }],
        visualSquares: [{ square: 'h4', brush: 'yellow' }],
      },
      23: {
        narracion:
          '12...dxe4 despeja la casilla d5 para el caballo de e7 y debilita la estructura central blanca.',
        visualArrows: [{ from: 'e7', to: 'd5', brush: 'blue' }],
        visualSquares: [{ square: 'e4', brush: 'green' }],
      },
      24: {
        narracion:
          '13.fxe4 retoma con el peón para mantener vivo e4, pero ahora el caballo de c3 y el rey de c1 quedan muy vulnerables al contraataque.',
        visualArrows: [{ from: 'e4', to: 'd5', brush: 'yellow' }],
        visualSquares: [{ square: 'e4', brush: 'yellow' }],
      },
      25: {
        narracion:
          '13...b5! Arranca tu avalancha contra el rey blanco en c1: preparas ...Ab7, ...Ce5 y ...Tc8 con un contrajuego velocísimo.',
        visualArrows: [
          { from: 'b5', to: 'b4', brush: 'blue' },
          { from: 'c8', to: 'b7', brush: 'blue' },
        ],
        visualSquares: [{ square: 'b5', brush: 'green' }],
        zoneSquares: [
          { square: 'c1', tone: 'red' },
          { square: 'c3', tone: 'red' },
        ],
      },
    },
    planVisuals: {
      structureZones: [
        { square: 'c1', tone: 'red' },
        { square: 'c3', tone: 'red' },
        { square: 'b5', tone: 'green' },
        { square: 'e5', tone: 'green' },
      ],
      structureHighlights: [
        { square: 'b4', brush: 'green' },
        { square: 'c3', brush: 'red' },
      ],
      structureArrows: [
        { from: 'b4', to: 'c3', brush: 'green' },
        { from: 'b5', to: 'b4', brush: 'blue' },
      ],
      whiteArrows: [
        { from: 'h4', to: 'h5', brush: 'yellow' },
        { from: 'f1', to: 'h3', brush: 'yellow' },
      ],
      whiteHighlights: [{ square: 'g5', brush: 'yellow' }],
      whiteZones: [
        { square: 'g5', tone: 'yellow' },
        { square: 'h5', tone: 'yellow' },
      ],
      blackArrows: [
        { from: 'c8', to: 'b7', brush: 'green' },
        { from: 'd7', to: 'e5', brush: 'green' },
        { from: 'b5', to: 'b4', brush: 'blue' },
      ],
      blackHighlights: [
        { square: 'e5', brush: 'green' },
        { square: 'c3', brush: 'red' },
      ],
      blackZones: [
        { square: 'c2', tone: 'red' },
        { square: 'c3', tone: 'red' },
      ],
      linkedPawnStructureLabel: 'Enroques opuestos: contraataque en c3 tras ruptura ...d5',
      rememberSummary:
        'En la Taimanov coordina ...Dc7, ...a6 y ...Ab4!; si el blanco olvida f3, cobra e4 con ...Axc3 y ...Cxe4!, y ante g4 golpea el centro con ...d5!.',
    },
  },

  // =========================================================================
  // 6. VARIANTE NAJDORF POSICIONAL (si-najdorf-be2)
  // 1.e4 c5 2.Nf3 d6 3.d4 cxd4 4.Nxd4 Nf6 5.Nc3 a6 6.Be2 e5 7.Nb3 Be7 8.O-O O-O 9.Be3 Be6 10.Qd2 a5 11.Rfd1 a4 12.Nc1 a3 13.bxa3 Rxa3
  // =========================================================================
  'si-najdorf-be2': {
    plies: {
      0: {
        narracion:
          '1.e4 abre la lucha. Con la Siciliana Najdorf vas a dominar el contraataque más célebre y respetado de la historia del ajedrez.',
        visualArrows: [{ from: 'e4', to: 'd5', brush: 'yellow' }],
        visualSquares: [{ square: 'e4', brush: 'yellow' }],
      },
      1: {
        narracion:
          '1...c5 controla d4 desde el flanco y prepara la asimetría siciliana.',
        visualArrows: [{ from: 'c5', to: 'd4', brush: 'green' }],
        visualSquares: [{ square: 'c5', brush: 'green' }],
      },
      2: {
        narracion:
          '2.Cf3 prepara el golpe central 3.d4.',
        visualArrows: [{ from: 'd2', to: 'd4', brush: 'yellow' }],
        visualSquares: [{ square: 'f3', brush: 'yellow' }],
      },
      3: {
        narracion:
          '2...d6 sostiene c5, controla e5 y abre paso a tu alfil de c8: es la puerta hacia la Najdorf y el Dragón.',
        visualArrows: [{ from: 'd6', to: 'e5', brush: 'green' }],
        visualSquares: [{ square: 'd6', brush: 'green' }],
      },
      4: {
        narracion:
          '3.d4 entra en la Siciliana Abierta.',
        visualArrows: [{ from: 'd4', to: 'c5', brush: 'yellow' }],
        visualSquares: [{ square: 'd4', brush: 'yellow' }],
      },
      5: {
        narracion:
          '3...cxd4 ejecuta el trueque siciliano: mayoría de peones centrales para ti y columna c abierta.',
        visualArrows: [{ from: 'd4', to: 'e3', brush: 'green' }],
        visualSquares: [{ square: 'd4', brush: 'green' }],
      },
      6: {
        narracion:
          '4.Cxd4 centraliza el caballo vigilando b5, c6 y e6.',
        visualArrows: [{ from: 'd4', to: 'b5', brush: 'yellow' }],
        visualSquares: [{ square: 'd4', brush: 'yellow' }],
      },
      7: {
        narracion:
          '4...Cf6 desarrolla atacando e4 y obliga al blanco a defenderlo con Cc3 antes de decidir tu estructura.',
        realThreat: 'Ataca el peón central de e4.',
        visualArrows: [{ from: 'f6', to: 'e4', brush: 'red' }],
        visualSquares: [{ square: 'f6', brush: 'green' }],
      },
      8: {
        narracion:
          '5.Cc3 defiende e4 y vigila d5.',
        visualArrows: [
          { from: 'c3', to: 'e4', brush: 'yellow' },
          { from: 'c3', to: 'd5', brush: 'yellow' },
        ],
        visualSquares: [{ square: 'c3', brush: 'yellow' }],
      },
      9: {
        narracion:
          '5...a6! La firma de la Najdorf: quita b5 a los alfiles y caballos blancos (impidiendo Ab5+ y Cdb5), prepara ...e5 y ...b5, y obliga al blanco a enseñar su plan primero.',
        visualArrows: [
          { from: 'a6', to: 'b5', brush: 'green' },
          { from: 'e7', to: 'e5', brush: 'blue' },
        ],
        visualSquares: [
          { square: 'a6', brush: 'green' },
          { square: 'b5', brush: 'blue' },
        ],
        sidelines: [
          {
            id: 'si-najdorf-avoid-e5-early',
            kind: 'trap_avoid',
            title: 'Por qué NO 5...e5? antes de 5...a6: permite 6.Ab5+!',
            deviator: 'b',
            triggerSan: 'e5',
            replacesMainPly: true,
            verdict: 'imprecisa',
            whyTempting:
              'Empujar ...e5 enseguida ahorra un tiempo en apariencia, pero deja sin control la casilla b5.',
            steps: [
              {
                san: 'Bb5+',
                explanation:
                  '6.Ab5+! te obliga a cambiar tu valioso alfil de casillas claras o descolocar tus piezas.',
                arrows: [{ from: 'b5', to: 'e8', brush: 'red' }],
                highlightSquares: [{ square: 'b5', brush: 'red' }],
              },
              {
                san: 'Bd7',
                explanation:
                  'Si tapas con 6...Ad7, el blanco intercambia justo el alfil que defendía la casilla débil d5.',
                arrows: [{ from: 'd7', to: 'b5', brush: 'yellow' }],
                highlightSquares: [{ square: 'd5', brush: 'red' }],
              },
              {
                san: 'Bxd7+',
                explanation:
                  '7.Axd7+ elimina el defensor natural de d5 y deja tu estructura mucho más vulnerable.',
                arrows: [{ from: 'd7', to: 'e8', brush: 'red' }],
                highlightSquares: [{ square: 'd5', brush: 'red' }],
              },
              {
                san: 'Qxd7',
                explanation:
                  'Ahora 8.Cf5! y el dominio blanco de d5 te dan una posición muy incómoda que 5...a6 evitaba por completo.',
                arrows: [{ from: 'd4', to: 'f5', brush: 'red' }],
                highlightSquares: [{ square: 'd5', brush: 'red' }],
              },
            ],
            memoryRule:
              'En la Najdorf SIEMPRE juega 5...a6 antes de 6...e5 para evitar 6.Ab5+ y conservar tu alfil de casillas claras.',
          },
        ],
      },
      10: {
        narracion:
          '6.Ae2 (Variante Clásica / Karpov) elige un desarrollo sólido con enroque corto y presión posicional sobre la casilla d5.',
        visualArrows: [{ from: 'e1', to: 'g1', brush: 'yellow' }],
        visualSquares: [{ square: 'e2', brush: 'yellow' }],
        sidelines: [
          {
            id: 'si-najdorf-alt-poisoned-pawn',
            kind: 'rival_alt',
            title: 'Trampa 2: La Variante del Peón Envenenado (6.Ag5 e6 7.f4 Db6)',
            deviator: 'w',
            triggerSan: 'Bg5',
            replacesMainPly: true,
            verdict: 'buena',
            whyTempting:
              '6.Ag5 es el ataque clásico de la era Fischer: prepara f4 y e5, y las Negras contraatacan con ...Db6 apuntando al peón envenenado de b2.',
            steps: [
              {
                san: 'e6',
                explanation:
                  'Contra 6.Ag5 juegas 6...e6 (no 6...e5? que entrega d5 bajo clavada) sosteniendo f6 y d5.',
                arrows: [{ from: 'e6', to: 'd5', brush: 'green' }],
                highlightSquares: [{ square: 'e6', brush: 'green' }],
              },
              {
                san: 'f4',
                explanation:
                  'El blanco prepara e5 y Df3, pero debilita la diagonal a7-g1 y deja desprotegido el flanco de dama.',
                arrows: [{ from: 'f4', to: 'e5', brush: 'yellow' }],
                highlightSquares: [{ square: 'b2', brush: 'blue' }],
              },
              {
                san: 'Qb6',
                explanation:
                  '7...Db6! ataca a la vez d4 y el famoso peón envenenado de b2.',
                arrows: [
                  { from: 'b6', to: 'b2', brush: 'red' },
                  { from: 'b6', to: 'd4', brush: 'red' },
                ],
                highlightSquares: [{ square: 'b2', brush: 'red' }],
              },
              {
                san: 'Qd2',
                explanation:
                  'Si comes 8...Dxb2 9.Tb1 Da3 entras en la línea más teórica del ajedrez: solo muerde el peón de b2 si conoces bien el escape por a3.',
                arrows: [{ from: 'b6', to: 'b2', brush: 'blue' }],
                highlightSquares: [{ square: 'a3', brush: 'blue' }],
              },
            ],
            memoryRule:
              'Contra 6.Ag5 responde 6...e6 (nunca ...e5) y recuerda que tras 7.f4 Db6 8.Dd2, comer en b2 exige saber escapar a a3.',
          },
        ],
      },
      11: {
        narracion:
          '6...e5! El golpe estrella de la Najdorf: expulsas al caballo blanco de d4, ganas espacio central y aceptas el hueco en d5 a cambio de actividad y la futura ruptura ...d5.',
        realThreat: 'Ataca al caballo blanco de d4.',
        visualArrows: [
          { from: 'e5', to: 'd4', brush: 'red' },
          { from: 'd6', to: 'd5', brush: 'blue' },
        ],
        visualSquares: [
          { square: 'e5', brush: 'green' },
          { square: 'd5', brush: 'yellow' },
        ],
      },
      12: {
        narracion:
          '7.Cb3 retira el caballo al flanco de dama para no bloquear al peón f ni estorbar al alfil de e3.',
        visualArrows: [{ from: 'b3', to: 'a5', brush: 'yellow' }],
        visualSquares: [{ square: 'b3', brush: 'yellow' }],
        sidelines: [
          {
            id: 'si-najdorf-trap-nf5',
            kind: 'trap_punish',
            title: 'Error blanco 7.Cf5?: regalas el centro con 7...Axf5 y 8...d5!',
            deviator: 'w',
            triggerSan: 'Nf5',
            replacesMainPly: true,
            verdict: 'imprecisa',
            whyTempting:
              'Saltar a f5 parece agresivo, pero el caballo está indefenso y te permite liquidar tu peón retrasado de d6 de inmediato.',
            steps: [
              {
                san: 'Bxf5',
                explanation:
                  '7...Axf5! cambia tu alfil de casillas claras justo para ejecutar al instante la ruptura liberadora ...d5.',
                arrows: [{ from: 'd6', to: 'd5', brush: 'blue' }],
                highlightSquares: [{ square: 'f5', brush: 'green' }],
              },
              {
                san: 'exf5',
                explanation:
                  'El blanco retoma abriendo el centro, pero su estructura queda doblada en la columna f.',
                arrows: [{ from: 'f5', to: 'e6', brush: 'yellow' }],
                highlightSquares: [{ square: 'f5', brush: 'yellow' }],
              },
              {
                san: 'd5',
                explanation:
                  '8...d5! libera por completo la Siciliana y da a las Negras un centro dominante y ventaja clara.',
                arrows: [{ from: 'd5', to: 'e4', brush: 'green' }],
                highlightSquares: [{ square: 'd5', brush: 'green' }],
              },
            ],
            memoryRule:
              'Si el blanco salta 7.Cf5? tras 6...e5, cómetelo con 7...Axf5! y libera el centro al instante con 8...d5!.',
          },
        ],
      },
      13: {
        narracion:
          '7...Ae7 desarrolla limpiamente preparando el enroque corto y cubriendo g5.',
        visualArrows: [{ from: 'e8', to: 'g8', brush: 'blue' }],
        visualSquares: [{ square: 'e7', brush: 'green' }],
      },
      14: {
        narracion:
          '8.O-O pone a salvo al rey blanco antes de desarrollar Ae3 y Dd2.',
        visualArrows: [{ from: 'c1', to: 'e3', brush: 'yellow' }],
        visualSquares: [{ square: 'g1', brush: 'yellow' }],
      },
      15: {
        narracion:
          '8...O-O asegura tu rey y despeja la octava fila para activar tus piezas sobre d5 y el ala de dama.',
        visualArrows: [{ from: 'c8', to: 'e6', brush: 'blue' }],
        visualSquares: [{ square: 'g8', brush: 'green' }],
      },
      16: {
        narracion:
          '9.Ae3 vigila d4 y c5, preparando Dd2 y la presión sobre d5.',
        visualArrows: [{ from: 'e3', to: 'c5', brush: 'yellow' }],
        visualSquares: [{ square: 'e3', brush: 'yellow' }],
      },
      17: {
        narracion:
          '9...Ae6 es la casilla natural del alfil en la estructura Boleslavsky: controla d5 y vigila c4.',
        visualArrows: [
          { from: 'e6', to: 'd5', brush: 'green' },
          { from: 'e6', to: 'c4', brush: 'green' },
        ],
        visualSquares: [
          { square: 'e6', brush: 'green' },
          { square: 'd5', brush: 'blue' },
        ],
      },
      18: {
        narracion:
          '10.Dd2 conecta torres y prepara Tfd1 presionando tu peón de d6.',
        visualArrows: [{ from: 'f1', to: 'd1', brush: 'yellow' }],
        visualSquares: [{ square: 'd2', brush: 'yellow' }],
      },
      19: {
        narracion:
          '10...a5! idea moderna súper aguda: aprovechas que el caballo blanco en b3 está expuesto para empujar ...a4-a3 y desorganizar el flanco de dama blanco.',
        visualArrows: [{ from: 'a5', to: 'a4', brush: 'blue' }],
        visualSquares: [{ square: 'a5', brush: 'green' }],
      },
      20: {
        narracion:
          '11.Tfd1 centraliza la torre mirando d6 y dejando que tu peón avance.',
        visualArrows: [{ from: 'd1', to: 'd6', brush: 'yellow' }],
        visualSquares: [{ square: 'd1', brush: 'yellow' }],
      },
      21: {
        narracion:
          '11...a4 expulsa al caballo blanco de b3 hacia la pasiva casilla c1 y sigue abriendo líneas sobre el ala de dama.',
        realThreat: 'Ataca al caballo blanco de b3.',
        visualArrows: [{ from: 'a4', to: 'b3', brush: 'red' }],
        visualSquares: [{ square: 'a4', brush: 'green' }],
      },
      22: {
        narracion:
          '12.Cc1 tiene que replegarse a la primera fila buscando reciclarse luego hacia d3 o a2.',
        visualArrows: [{ from: 'c1', to: 'd3', brush: 'yellow' }],
        visualSquares: [{ square: 'c1', brush: 'yellow' }],
      },
      23: {
        narracion:
          '12...a3! remata la ruptura lateral: obliga al blanco a romper su cadena de peones del flanco de dama y activa tu torre de a8 sin moverla.',
        realThreat: 'Ataca el peón de b2 y amenaza dañar la estructura blanca.',
        visualArrows: [{ from: 'a3', to: 'b2', brush: 'red' }],
        visualSquares: [{ square: 'a3', brush: 'green' }],
      },
      24: {
        narracion:
          '13.bxa3 acepta la captura para no ceder b2, pero deja los peones de a2 y c2 débiles y aislados.',
        visualArrows: [{ from: 'a8', to: 'a3', brush: 'blue' }],
        visualSquares: [{ square: 'a3', brush: 'yellow' }],
      },
      25: {
        narracion:
          '13...Txa3! Tu torre entra activa en tercera fila atacando el caballo de c3 y el peón de a2, mientras preparas ...Cc6/...Cbd7 y la ruptura ...d5.',
        realThreat: 'Presiona c3 y el peón aislado de a2.',
        visualArrows: [
          { from: 'a3', to: 'c3', brush: 'red' },
          { from: 'a3', to: 'a2', brush: 'red' },
        ],
        visualSquares: [
          { square: 'a3', brush: 'green' },
          { square: 'a2', brush: 'red' },
        ],
      },
    },
    planVisuals: {
      structureZones: [
        { square: 'd5', tone: 'yellow' },
        { square: 'd6', tone: 'yellow' },
        { square: 'a2', tone: 'red' },
        { square: 'c2', tone: 'red' },
      ],
      structureHighlights: [
        { square: 'd5', brush: 'yellow' },
        { square: 'a3', brush: 'green' },
      ],
      structureArrows: [
        { from: 'a3', to: 'c3', brush: 'green' },
        { from: 'c3', to: 'd5', brush: 'yellow' },
      ],
      whiteArrows: [
        { from: 'c3', to: 'd5', brush: 'yellow' },
        { from: 'f2', to: 'f4', brush: 'yellow' },
      ],
      whiteHighlights: [{ square: 'd5', brush: 'yellow' }],
      whiteZones: [{ square: 'd5', tone: 'yellow' }],
      blackArrows: [
        { from: 'a3', to: 'c3', brush: 'green' },
        { from: 'b8', to: 'c6', brush: 'blue' },
        { from: 'd6', to: 'd5', brush: 'blue' },
      ],
      blackHighlights: [
        { square: 'a3', brush: 'green' },
        { square: 'a2', brush: 'red' },
      ],
      blackZones: [
        { square: 'a2', tone: 'red' },
        { square: 'c2', tone: 'red' },
      ],
      linkedPawnStructureLabel: 'Estructura Boleslavsky (d6-e5) + columna a abierta',
      rememberSummary:
        'Contra 6.Ae2 golpea con 6...e5!, controla d5 con ...Ae6 y usa el ariete ...a5-a4-a3 para desarmar el ala de dama blanco antes de romper con ...d5.',
    },
  },

  // =========================================================================
  // 7. SICILIANA CLÁSICA — RICHTER-RAUZER (si-classical-rauzer)
  // 1.e4 c5 2.Nf3 d6 3.d4 cxd4 4.Nxd4 Nf6 5.Nc3 Nc6 6.Bg5 e6 7.Qd2 a6 8.O-O-O Bd7 9.f3 h6 10.Be3 Qc7 11.Kb1 b5 12.Nxc6 Bxc6 13.h4 Be7
  // =========================================================================
  'si-classical-rauzer': {
    plies: {
      0: {
        narracion:
          '1.e4 inicia el duelo. En la Siciliana Clásica desarrollas ambos caballos rápido buscando un combate táctico de enroques opuestos.',
        visualArrows: [{ from: 'e4', to: 'd5', brush: 'yellow' }],
        visualSquares: [{ square: 'e4', brush: 'yellow' }],
      },
      1: {
        narracion:
          '1...c5 pelea por d4 desde el flanco.',
        visualArrows: [{ from: 'c5', to: 'd4', brush: 'green' }],
        visualSquares: [{ square: 'c5', brush: 'green' }],
      },
      2: {
        narracion:
          '2.Cf3 desarrolla el caballo preparando d4 sin exponer la dama prematuramente en el centro.',
        visualArrows: [{ from: 'd2', to: 'd4', brush: 'yellow' }],
        visualSquares: [{ square: 'f3', brush: 'yellow' }],
      },
      3: {
        narracion:
          '2...d6 protege c5 y controla e5.',
        visualArrows: [{ from: 'd6', to: 'e5', brush: 'green' }],
        visualSquares: [{ square: 'd6', brush: 'green' }],
      },
      4: {
        narracion:
          '3.d4 abre el centro e invita al trueque siciliano clásico: peón lateral c5 por peón central d4.',
        visualArrows: [{ from: 'd4', to: 'c5', brush: 'yellow' }],
        visualSquares: [{ square: 'd4', brush: 'yellow' }],
      },
      5: {
        narracion:
          '3...cxd4 abre la columna c para tu futuro contraataque sobre el rey blanco enrocado largo.',
        visualArrows: [{ from: 'd4', to: 'e3', brush: 'green' }],
        visualSquares: [{ square: 'd4', brush: 'green' }],
      },
      6: {
        narracion:
          '4.Cxd4 centraliza el caballo.',
        visualArrows: [{ from: 'd4', to: 'c6', brush: 'yellow' }],
        visualSquares: [{ square: 'd4', brush: 'yellow' }],
      },
      7: {
        narracion:
          '4...Cf6 desarrolla atacando e4.',
        realThreat: 'Ataca el peón de e4.',
        visualArrows: [{ from: 'f6', to: 'e4', brush: 'red' }],
        visualSquares: [{ square: 'f6', brush: 'green' }],
      },
      8: {
        narracion:
          '5.Cc3 defiende e4 desarrollándose y refuerza el control blanco sobre la casilla clave d5.',
        visualArrows: [{ from: 'c3', to: 'e4', brush: 'yellow' }],
        visualSquares: [{ square: 'c3', brush: 'yellow' }],
      },
      9: {
        narracion:
          '5...Cc6 entra en la Siciliana Clásica: priorizas el desarrollo rápido de piezas sobre ...a6, aceptando el reto del Ataque Richter-Rauzer (6.Ag5).',
        visualArrows: [
          { from: 'c6', to: 'd4', brush: 'green' },
          { from: 'c6', to: 'e5', brush: 'green' },
        ],
        visualSquares: [{ square: 'c6', brush: 'green' }],
      },
      10: {
        narracion:
          '6.Ag5 (Richter-Rauzer) clava f6 y amenaza doblarte peones en la columna f mientras prepara Dd2 y O-O-O.',
        visualArrows: [{ from: 'g5', to: 'f6', brush: 'red' }],
        visualSquares: [{ square: 'g5', brush: 'yellow' }],
      },
      11: {
        narracion:
          '6...e6 es indispensable: bloquea la diagonal hacia d6/f7, evita que Axf6 te desarme sin compensación y prepara un escudo sólido d6-e6.',
        visualArrows: [{ from: 'e6', to: 'd5', brush: 'green' }],
        visualSquares: [{ square: 'e6', brush: 'green' }],
        sidelines: [
          {
            id: 'si-rauzer-avoid-g6',
            kind: 'trap_avoid',
            title: 'Evita 6...g6? contra 6.Ag5: tus peones del rey quedan destrozados',
            deviator: 'b',
            triggerSan: 'g6',
            replacesMainPly: true,
            verdict: 'mala',
            whyTempting:
              'Intentar entrar en el Dragón después de 6.Ag5 es un error de orden muy común.',
            steps: [
              {
                san: 'Bxf6',
                explanation:
                  '7.Axf6! destroza tu estructura: si retomas con ...gxf6 debilitas al rey, y si ...exf6 dejas d5 y d6 indefensos.',
                arrows: [{ from: 'f6', to: 'd8', brush: 'red' }],
                highlightSquares: [{ square: 'f6', brush: 'red' }],
              },
              {
                san: 'exf6',
                explanation:
                  'El peón de d6 queda atrasado en columna semiabierta y la casilla d5 pasa a ser propiedad blanca.',
                arrows: [{ from: 'c3', to: 'd5', brush: 'red' }],
                highlightSquares: [{ square: 'd6', brush: 'red' }],
              },
              {
                san: 'Bb5',
                explanation:
                  '8.Ab5 clava c6 y deja a las Negras sufriendo toda la partida con peones doblados y d5 vacío.',
                arrows: [{ from: 'b5', to: 'c6', brush: 'red' }],
                highlightSquares: [{ square: 'd5', brush: 'red' }],
              },
            ],
            memoryRule:
              'Contra 6.Ag5 en la Clásica responde SIEMPRE 6...e6 (nunca 6...g6?).',
          },
        ],
      },
      12: {
        narracion:
          '7.Dd2 apoya el enroque largo y refuerza la batería con el alfil de g5.',
        visualArrows: [{ from: 'e1', to: 'c1', brush: 'yellow' }],
        visualSquares: [{ square: 'd2', brush: 'yellow' }],
        sidelines: [
          {
            id: 'si-rauzer-trap-nxc6',
            kind: 'trap_punish',
            title: 'Celada blanca 7.Cxc6 bxc6 8.e5?: contragolpe 8...Da5!',
            deviator: 'w',
            triggerSan: 'Nxc6',
            replacesMainPly: true,
            verdict: 'imprecisa',
            whyTempting:
              'El blanco cree que tras 7.Cxc6 bxc6 8.e5 gana el caballo clavado de f6, pero olvida la salida táctica de la dama negra.',
            steps: [
              {
                san: 'bxc6',
                explanation:
                  '7...bxc6 refuerza d5 y abre la columna b; el blanco a menudo cae en la tentación de empujar 8.e5.',
                arrows: [{ from: 'c6', to: 'd5', brush: 'green' }],
                highlightSquares: [{ square: 'c6', brush: 'green' }],
              },
              {
                san: 'e5',
                explanation:
                  'El blanco ataca el caballo clavado de f6 creyendo ganar pieza o arruinar tu estructura.',
                arrows: [{ from: 'e5', to: 'f6', brush: 'red' }],
                highlightSquares: [{ square: 'e5', brush: 'yellow' }],
              },
              {
                san: 'Qa5',
                explanation:
                  '8...Da5! desclava indirectamente atacando a la vez el peón de e5 y el alfil indefenso de g5: ¡ganas un peón central limpio!',
                arrows: [
                  { from: 'a5', to: 'e5', brush: 'red' },
                  { from: 'a5', to: 'g5', brush: 'red' },
                ],
                highlightSquares: [
                  { square: 'a5', brush: 'green' },
                  { square: 'e5', brush: 'red' },
                ],
              },
            ],
            memoryRule:
              'En el Richter-Rauzer, ante 7.Cxc6 bxc6 8.e5? responde 8...Da5! atacando e5 y g5 al mismo tiempo.',
          },
        ],
      },
      13: {
        narracion:
          '7...a6 controla b5 (evitando Cdb5 sobre d6) y prepara tu contraataque ...b5 contra el inminente enroque largo.',
        visualArrows: [
          { from: 'a6', to: 'b5', brush: 'green' },
          { from: 'b7', to: 'b5', brush: 'blue' },
        ],
        visualSquares: [{ square: 'a6', brush: 'green' }],
      },
      14: {
        narracion:
          '8.O-O-O mete al rey blanco en el flanco de dama y alinea la torre en d1 mirando tu peón de d6.',
        visualArrows: [{ from: 'd1', to: 'd6', brush: 'red' }],
        visualSquares: [{ square: 'c1', brush: 'yellow' }],
      },
      15: {
        narracion:
          '8...Ad7 defiende el caballo de c6 (evitando doblarte peones si Cxc6) y despeja la columna c para la torre.',
        visualArrows: [
          { from: 'd7', to: 'c6', brush: 'green' },
          { from: 'a8', to: 'c8', brush: 'blue' },
        ],
        visualSquares: [{ square: 'd7', brush: 'green' }],
      },
      16: {
        narracion:
          '9.f3 sostiene e4 sólidamente (evitando tácticas con ...Cxe4) y prepara la avalancha g4-h4.',
        visualArrows: [
          { from: 'f3', to: 'e4', brush: 'yellow' },
          { from: 'g2', to: 'g4', brush: 'yellow' },
        ],
        visualSquares: [{ square: 'f3', brush: 'yellow' }],
      },
      17: {
        narracion:
          '9...h6 pregunta al alfil de g5 antes de decidir el destino de tu rey: si se retira a h4 cae en el golpe táctico ...Cxe4!!.',
        realThreat: 'Ataca al alfil blanco de g5.',
        visualArrows: [{ from: 'h6', to: 'g5', brush: 'red' }],
        visualSquares: [{ square: 'h6', brush: 'green' }],
      },
      18: {
        narracion:
          '10.Ae3 es la retirada correcta porque 10.Ah4?? pierde peón por el famoso golpe 10...Cxe4!!.',
        visualArrows: [{ from: 'e3', to: 'b6', brush: 'yellow' }],
        visualSquares: [{ square: 'e3', brush: 'yellow' }],
        sidelines: [
          {
            id: 'si-rauzer-trap-bh4',
            kind: 'trap_punish',
            title: 'Trampa clásica del Rauzer: 10.Ah4? cae en 10...Cxe4!!',
            deviator: 'w',
            triggerSan: 'Bh4',
            replacesMainPly: true,
            verdict: 'mala',
            whyTempting:
              'Mantener la clavada parece lo más lógico, pero al ir a h4 el alfil queda sin defensa y desprotege indirectamente la dama blanca de d2.',
            steps: [
              {
                san: 'Nxe4',
                explanation:
                  '10...Cxe4!! golpea el centro atacando la dama de d2 y descubriendo el ataque de tu dama sobre el alfil de h4.',
                arrows: [
                  { from: 'e4', to: 'd2', brush: 'red' },
                  { from: 'd8', to: 'h4', brush: 'red' },
                ],
                highlightSquares: [
                  { square: 'e4', brush: 'green' },
                  { square: 'h4', brush: 'red' },
                ],
              },
              {
                san: 'Bxd8',
                explanation:
                  'Si el blanco captura tu dama en d8, tú capturas la suya en d2 con el caballo.',
                arrows: [{ from: 'e4', to: 'd2', brush: 'green' }],
                highlightSquares: [{ square: 'd8', brush: 'yellow' }],
              },
              {
                san: 'Nxd2',
                explanation:
                  '11...Cxd2! recupera la dama y tras 12.Txd2 Txd8 quedas con un peón central limpio de ventaja y cero problemas.',
                arrows: [{ from: 'd2', to: 'f1', brush: 'green' }],
                highlightSquares: [{ square: 'd2', brush: 'green' }],
              },
            ],
            memoryRule:
              'En el Richter-Rauzer, si tras 9...h6 el blanco mantiene la clavada con 10.Ah4?, castígalo de golpe con 10...Cxe4!!.',
          },
        ],
      },
      19: {
        narracion:
          '10...Dc7 coloca la dama en la columna c semiabierta y prepara ...b5 y ...Tc8 contra el rey blanco.',
        visualArrows: [
          { from: 'c7', to: 'c2', brush: 'blue' },
          { from: 'b7', to: 'b5', brush: 'blue' },
        ],
        visualSquares: [{ square: 'c7', brush: 'green' }],
      },
      20: {
        narracion:
          '11.Rb1 es la jugada profiláctica obligatoria del enroque largo: saca al rey de la columna c y defiende a2.',
        visualArrows: [{ from: 'b1', to: 'a2', brush: 'yellow' }],
        visualSquares: [{ square: 'b1', brush: 'yellow' }],
      },
      21: {
        narracion:
          '11...b5! inicia tu contraataque en el flanco de dama amenazando ...b4 y abriendo líneas hacia b1.',
        visualArrows: [{ from: 'b5', to: 'b4', brush: 'blue' }],
        visualSquares: [{ square: 'b5', brush: 'green' }],
      },
      22: {
        narracion:
          '12.Cxc6 simplifica un par de caballos para despejar la columna d y preparar la ruptura lateral en el ala de rey.',
        visualArrows: [{ from: 'd7', to: 'c6', brush: 'blue' }],
        visualSquares: [{ square: 'c6', brush: 'yellow' }],
      },
      23: {
        narracion:
          '12...Axc6! recaptura con el alfil (nunca con dama perdiendo c7) colocando el alfil en una gran diagonal que apunta de lleno a e4.',
        visualArrows: [{ from: 'c6', to: 'e4', brush: 'green' }],
        visualSquares: [
          { square: 'c6', brush: 'green' },
          { square: 'e4', brush: 'red' },
        ],
      },
      24: {
        narracion:
          '13.h4 prepara g4-g5 aprovechando que el peón de h6 sirve de gancho para abrir líneas.',
        visualArrows: [{ from: 'g2', to: 'g4', brush: 'yellow' }],
        visualSquares: [{ square: 'h4', brush: 'yellow' }],
      },
      25: {
        narracion:
          '13...Ae7 completa el desarrollo del flanco de rey y te deja elegir con calma entre enrocar corto (cuando sea seguro) o mantener el rey en el centro mientras atacas con ...b4, ...Tc8 y ...d5.',
        visualArrows: [
          { from: 'b5', to: 'b4', brush: 'blue' },
          { from: 'a8', to: 'c8', brush: 'blue' },
        ],
        visualSquares: [{ square: 'e7', brush: 'green' }],
      },
    },
    planVisuals: {
      structureZones: [
        { square: 'b1', tone: 'red' },
        { square: 'c3', tone: 'red' },
        { square: 'b5', tone: 'green' },
        { square: 'h6', tone: 'yellow' },
      ],
      structureHighlights: [
        { square: 'c6', brush: 'green' },
        { square: 'c3', brush: 'red' },
      ],
      structureArrows: [
        { from: 'c6', to: 'e4', brush: 'green' },
        { from: 'b5', to: 'b4', brush: 'blue' },
      ],
      whiteArrows: [
        { from: 'g2', to: 'g4', brush: 'yellow' },
        { from: 'f1', to: 'd3', brush: 'yellow' },
      ],
      whiteHighlights: [{ square: 'h6', brush: 'yellow' }],
      whiteZones: [
        { square: 'g5', tone: 'yellow' },
        { square: 'h6', tone: 'yellow' },
      ],
      blackArrows: [
        { from: 'b5', to: 'b4', brush: 'green' },
        { from: 'a8', to: 'c8', brush: 'green' },
        { from: 'd6', to: 'd5', brush: 'blue' },
      ],
      blackHighlights: [
        { square: 'b5', brush: 'green' },
        { square: 'c3', brush: 'red' },
      ],
      blackZones: [
        { square: 'b1', tone: 'red' },
        { square: 'c2', tone: 'red' },
      ],
      linkedPawnStructureLabel: 'Richter-Rauzer: ataque en flancos opuestos (c8/b4 vs g4/h5)',
      rememberSummary:
        'Contra 6.Ag5 responde 6...e6, 7...a6 y 8...Ad7; recuerda el golpe táctico ...Cxe4!! si el alfil se retira a h4 y lanza ...b5-b4 + ...Tc8.',
    },
  },

  // =========================================================================
  // 8. VARIANTE NAJDORF — ATAQUE INGLÉS (si-najdorf-english)
  // 1.e4 c5 2.Nf3 d6 3.d4 cxd4 4.Nxd4 Nf6 5.Nc3 a6 6.Be3 e5 7.Nb3 Be6 8.f3 Be7 9.Qd2 O-O 10.O-O-O Nbd7 11.g4 b5 12.a3 Qc7 13.g5 Nh5
  // =========================================================================
  'si-najdorf-english': {
    plies: {
      0: {
        narracion:
          '1.e4 inaugura el duelo rey del ajedrez moderno: la Siciliana Najdorf contra el Ataque Inglés.',
        visualArrows: [{ from: 'e4', to: 'd5', brush: 'yellow' }],
        visualSquares: [{ square: 'e4', brush: 'yellow' }],
      },
      1: {
        narracion:
          '1...c5 combate el centro desde el flanco para generar juego asimétrico.',
        visualArrows: [{ from: 'c5', to: 'd4', brush: 'green' }],
        visualSquares: [{ square: 'c5', brush: 'green' }],
      },
      2: {
        narracion:
          '2.Cf3 desarrolla el caballo preparando d4 sin exponer la dama prematuramente en el centro.',
        visualArrows: [{ from: 'd2', to: 'd4', brush: 'yellow' }],
        visualSquares: [{ square: 'f3', brush: 'yellow' }],
      },
      3: {
        narracion:
          '2...d6 protege c5 y controla e5.',
        visualArrows: [{ from: 'd6', to: 'e5', brush: 'green' }],
        visualSquares: [{ square: 'd6', brush: 'green' }],
      },
      4: {
        narracion:
          '3.d4 abre el centro e invita al trueque siciliano clásico: peón lateral c5 por peón central d4.',
        visualArrows: [{ from: 'd4', to: 'c5', brush: 'yellow' }],
        visualSquares: [{ square: 'd4', brush: 'yellow' }],
      },
      5: {
        narracion:
          '3...cxd4 asegura la mayoría central negra y la columna c abierta.',
        visualArrows: [{ from: 'd4', to: 'e3', brush: 'green' }],
        visualSquares: [{ square: 'd4', brush: 'green' }],
      },
      6: {
        narracion:
          '4.Cxd4 centraliza el caballo.',
        visualArrows: [{ from: 'd4', to: 'b5', brush: 'yellow' }],
        visualSquares: [{ square: 'd4', brush: 'yellow' }],
      },
      7: {
        narracion:
          '4...Cf6 desarrolla atacando e4 y vigilando d5.',
        realThreat: 'Ataca el peón de e4.',
        visualArrows: [{ from: 'f6', to: 'e4', brush: 'red' }],
        visualSquares: [{ square: 'f6', brush: 'green' }],
      },
      8: {
        narracion:
          '5.Cc3 defiende e4 desarrollándose y refuerza el control blanco sobre la casilla clave d5.',
        visualArrows: [{ from: 'c3', to: 'e4', brush: 'yellow' }],
        visualSquares: [{ square: 'c3', brush: 'yellow' }],
      },
      9: {
        narracion:
          '5...a6! quita b5 al rival, prepara ...e5 y ...b5, y deja que las Blancas elijan primero su sistema de ataque.',
        visualArrows: [
          { from: 'a6', to: 'b5', brush: 'green' },
          { from: 'b7', to: 'b5', brush: 'blue' },
        ],
        visualSquares: [{ square: 'a6', brush: 'green' }],
      },
      10: {
        narracion:
          '6.Ae3 inicia el Ataque Inglés: la foto blanca es cristalina (f3, Dd2, O-O-O y avalancha g4-h4).',
        visualArrows: [
          { from: 'f2', to: 'f3', brush: 'yellow' },
          { from: 'd1', to: 'd2', brush: 'yellow' },
        ],
        visualSquares: [{ square: 'e3', brush: 'yellow' }],
        sidelines: [
          {
            id: 'si-najdorf-eng-alt-sozin',
            kind: 'rival_alt',
            title: 'Desvío clásico: El Ataque Sozin (6.Ac4) contra f7',
            deviator: 'w',
            triggerSan: 'Bc4',
            replacesMainPly: true,
            verdict: 'buena',
            whyTempting:
              'Fischer hizo famoso 6.Ac4 apuntando a f7 y e6; aquí NO debes jugar ...e5 porque regalarías d5 y dejarías la diagonal abierta.',
            steps: [
              {
                san: 'e6',
                explanation:
                  '6...e6! cierra de golpe la diagonal a2-g8 del alfil de c4 y blinda la casilla d5.',
                arrows: [{ from: 'e6', to: 'd5', brush: 'green' }],
                highlightSquares: [{ square: 'e6', brush: 'green' }],
              },
              {
                san: 'Bb3',
                explanation:
                  'El blanco retira el alfil para esquivar ...b5 con ganancia de tiempo.',
                arrows: [{ from: 'b3', to: 'e6', brush: 'yellow' }],
                highlightSquares: [{ square: 'b3', brush: 'yellow' }],
              },
              {
                san: 'b5',
                explanation:
                  '7...b5! gana espacio en el ala de dama, prepara ...Ab7 atacando e4 y neutraliza el ataque Sozin.',
                arrows: [{ from: 'c8', to: 'b7', brush: 'blue' }],
                highlightSquares: [{ square: 'b5', brush: 'green' }],
              },
            ],
            memoryRule:
              'Contra 6.Ac4 (Sozin) cierra la diagonal con 6...e6! (nunca ...e5) y contraataca rápido con ...b5 y ...Ab7.',
          },
        ],
      },
      11: {
        narracion:
          '6...e5! golpea el centro y desaloja al caballo de d4 a la alejada casilla b3, ganando espacio para contraatacar antes de que la tormenta blanca llegue.',
        realThreat: 'Ataca al caballo blanco en d4.',
        visualArrows: [{ from: 'e5', to: 'd4', brush: 'red' }],
        visualSquares: [
          { square: 'e5', brush: 'green' },
          { square: 'd5', brush: 'yellow' },
        ],
      },
      12: {
        narracion:
          '7.Cb3 aparta el caballo hacia el ala de dama donde no estorba a f3 ni a Dd2.',
        visualArrows: [{ from: 'b3', to: 'a5', brush: 'yellow' }],
        visualSquares: [{ square: 'b3', brush: 'yellow' }],
      },
      13: {
        narracion:
          '7...Ae6 controla firmemente d5 (impidiendo que el caballo blanco se instale allí) y vigila la casilla c4.',
        visualArrows: [
          { from: 'e6', to: 'd5', brush: 'green' },
          { from: 'e6', to: 'c4', brush: 'green' },
        ],
        visualSquares: [
          { square: 'e6', brush: 'green' },
          { square: 'd5', brush: 'blue' },
        ],
      },
      14: {
        narracion:
          '8.f3 blinda e4, quita g4 a tus piezas y prepara el empuje g4-g5 tras enrocar largo.',
        visualArrows: [
          { from: 'f3', to: 'e4', brush: 'yellow' },
          { from: 'f3', to: 'g4', brush: 'yellow' },
        ],
        visualSquares: [{ square: 'f3', brush: 'yellow' }],
      },
      15: {
        narracion:
          '8...Ae7 desarrolla el segundo alfil cubriendo g5 y despejando el enroque corto.',
        visualArrows: [{ from: 'e7', to: 'g5', brush: 'green' }],
        visualSquares: [{ square: 'e7', brush: 'green' }],
      },
      16: {
        narracion:
          '9.Dd2 forma la batería con Ae3 y despeja la casilla d1 para el enroque largo.',
        visualArrows: [{ from: 'e1', to: 'c1', brush: 'yellow' }],
        visualSquares: [{ square: 'd2', brush: 'yellow' }],
      },
      17: {
        narracion:
          '9...O-O acepta la carrera de enroques opuestos: tu rey se refugia en g8 confiando en que tu contragolpe ...b5, ...Tc8 y ...d5 llegue antes.',
        visualArrows: [{ from: 'b7', to: 'b5', brush: 'blue' }],
        visualSquares: [{ square: 'g8', brush: 'green' }],
      },
      18: {
        narracion:
          '10.O-O-O da el pistoletazo de salida a la carrera: reyes en flancos opuestos, cada tiempo vale oro.',
        visualArrows: [{ from: 'g2', to: 'g4', brush: 'red' }],
        visualSquares: [{ square: 'c1', brush: 'yellow' }],
      },
      19: {
        narracion:
          '10...Cbd7 desarrolla apoyando ...b5 y controlando c5 y e5, sin tapar la vital columna c para tu futura torre.',
        visualArrows: [
          { from: 'd7', to: 'b6', brush: 'blue' },
          { from: 'a8', to: 'c8', brush: 'blue' },
        ],
        visualSquares: [{ square: 'd7', brush: 'green' }],
      },
      20: {
        narracion:
          '11.g4 inicia la avalancha blanca amenazando g5 para echar a tu caballo defensor de f6.',
        visualArrows: [{ from: 'g4', to: 'g5', brush: 'red' }],
        visualSquares: [{ square: 'g4', brush: 'yellow' }],
      },
      21: {
        narracion:
          '11...b5! La respuesta en espejo: en enroques opuestos no se defiende pasivamente, se contraataca amenazando ...b4 y abriendo el refugio del rey blanco.',
        visualArrows: [{ from: 'b5', to: 'b4', brush: 'blue' }],
        visualSquares: [{ square: 'b5', brush: 'green' }],
        sidelines: [
          {
            id: 'si-najdorf-eng-avoid-h6',
            kind: 'trap_avoid',
            title: 'Nunca crees un gancho con 11...h6? frente a la tormenta g4-h4',
            deviator: 'b',
            triggerSan: 'h6',
            replacesMainPly: true,
            verdict: 'imprecisa',
            whyTempting:
              'Parece natural frenar g5 poniendo un peón en h6, pero ese peón se convierte en el punto de contacto exacto que el blanco necesita para abrir columnas.',
            steps: [
              {
                san: 'h4',
                explanation:
                  '12.h4! apoya el avance imparable g5 atacando directamente tu peón de h6.',
                arrows: [{ from: 'h4', to: 'g5', brush: 'red' }],
                highlightSquares: [{ square: 'h6', brush: 'red' }],
              },
              {
                san: 'b5',
                explanation:
                  'Intentas empezar tu contrajuego en el ala de dama, pero has perdido un tiempo vital.',
                arrows: [{ from: 'b5', to: 'b4', brush: 'yellow' }],
                highlightSquares: [{ square: 'b5', brush: 'yellow' }],
              },
              {
                san: 'g5',
                explanation:
                  '13.g5! abre de inmediato las columnas g y h contra tu rey gracias al gancho de h6.',
                arrows: [{ from: 'g5', to: 'h6', brush: 'red' }],
                highlightSquares: [{ square: 'g5', brush: 'red' }],
              },
            ],
            memoryRule:
              'Ante 11.g4 en la Najdorf, jamás pierdas un tiempo con 11...h6?: contraataca de inmediato con 11...b5!.',
          },
        ],
      },
      22: {
        narracion:
          '12.a3 frena temporalmente ...b4 y crea un punto de apoyo, aunque regala un tiempo y un objetivo de ruptura en a3.',
        visualArrows: [{ from: 'a3', to: 'b4', brush: 'yellow' }],
        visualSquares: [{ square: 'a3', brush: 'yellow' }],
        sidelines: [
          {
            id: 'si-najdorf-eng-trap-g5',
            kind: 'trap_punish',
            title: 'Carrera directa 12.g5: contraataca con 12...b4!',
            deviator: 'w',
            triggerSan: 'g5',
            replacesMainPly: true,
            verdict: 'buena',
            whyTempting:
              'El blanco ignora tu avance ...b5 y ataca directamente tu caballo de f6.',
            steps: [
              {
                san: 'b4',
                explanation:
                  '12...b4! ¡Contragolpe obligado! En vez de retirar el caballo enseguida, atacas al caballo defensor de c3.',
                arrows: [{ from: 'b4', to: 'c3', brush: 'red' }],
                highlightSquares: [
                  { square: 'b4', brush: 'green' },
                  { square: 'c3', brush: 'red' },
                ],
              },
              {
                san: 'Ne2',
                explanation:
                  'El caballo blanco se aparta para no perderse y deja abierta la columna c.',
                arrows: [{ from: 'e2', to: 'g3', brush: 'yellow' }],
                highlightSquares: [{ square: 'e2', brush: 'yellow' }],
              },
              {
                san: 'Ne8',
                explanation:
                  '13...Ce8 (o ...Ch5) salva el caballo y ahora ...a5-a4 y ...Tc8 llegan con una velocidad tremenda.',
                arrows: [{ from: 'a6', to: 'a5', brush: 'blue' }],
                highlightSquares: [{ square: 'c2', brush: 'red' }],
              },
            ],
            memoryRule:
              'Si el blanco empuja 12.g5 sin frenar tu ala de dama, responde SIEMPRE 12...b4! antes de mover tu caballo de f6.',
          },
        ],
      },
      23: {
        narracion:
          '12...Dc7 activa la dama por la columna c, conecta las torres y prepara ...Cb6-c4 y ...Tac8.',
        visualArrows: [
          { from: 'c7', to: 'c2', brush: 'blue' },
          { from: 'd7', to: 'b6', brush: 'blue' },
        ],
        visualSquares: [{ square: 'c7', brush: 'green' }],
      },
      24: {
        narracion:
          '13.g5 ataca al caballo de f6 para seguir empujando h4-h5.',
        realThreat: 'Ataca al caballo negro en f6.',
        visualArrows: [{ from: 'g5', to: 'f6', brush: 'red' }],
        visualSquares: [{ square: 'g5', brush: 'yellow' }],
      },
      25: {
        narracion:
          '13...Ch5! coloca el caballo en el borde bloqueando h4-h5 y vigilando la casilla f4, listo para responder con ...Cb6-c4, ...Tfc8 y ...d5 en el momento oportuno.',
        visualArrows: [
          { from: 'h5', to: 'f4', brush: 'green' },
          { from: 'd7', to: 'b6', brush: 'blue' },
        ],
        visualSquares: [
          { square: 'h5', brush: 'green' },
          { square: 'f4', brush: 'blue' },
        ],
      },
    },
    planVisuals: {
      structureZones: [
        { square: 'd5', tone: 'yellow' },
        { square: 'c4', tone: 'green' },
        { square: 'c1', tone: 'red' },
        { square: 'g8', tone: 'red' },
      ],
      structureHighlights: [
        { square: 'd5', brush: 'yellow' },
        { square: 'c4', brush: 'green' },
      ],
      structureArrows: [
        { from: 'd7', to: 'b6', brush: 'green' },
        { from: 'f8', to: 'c8', brush: 'blue' },
      ],
      whiteArrows: [
        { from: 'h2', to: 'h4', brush: 'yellow' },
        { from: 'c3', to: 'd5', brush: 'yellow' },
      ],
      whiteHighlights: [{ square: 'd5', brush: 'yellow' }],
      whiteZones: [
        { square: 'g6', tone: 'yellow' },
        { square: 'h5', tone: 'yellow' },
      ],
      blackArrows: [
        { from: 'd7', to: 'b6', brush: 'green' },
        { from: 'f8', to: 'c8', brush: 'green' },
        { from: 'd6', to: 'd5', brush: 'blue' },
      ],
      blackHighlights: [
        { square: 'c4', brush: 'green' },
        { square: 'c2', brush: 'red' },
      ],
      blackZones: [
        { square: 'c1', tone: 'red' },
        { square: 'c2', tone: 'red' },
      ],
      linkedPawnStructureLabel: 'Ataque Inglés vs Najdorf (carrera de enroques opuestos)',
      rememberSummary:
        'En el Ataque Inglés controla d5 con ...Ae6, no debilites con ...h6?, y acelera ...b5, ...Cb6-c4, ...Tc8 y la ruptura central ...d5.',
    },
  },

  // =========================================================================
  // 9. VARIANTE SVESHNIKOV (si-sveshnikov)
  // 1.e4 c5 2.Nf3 Nc6 3.d4 cxd4 4.Nxd4 Nf6 5.Nc3 e5 6.Ndb5 d6 7.Bg5 a6 8.Na3 b5 9.Nd5 Be7 10.Bxf6 Bxf6 11.c3 O-O 12.Nc2 Bg5 13.h4 Bh6
  // =========================================================================
  'si-sveshnikov': {
    plies: {
      0: {
        narracion:
          '1.e4 abre la partida. En la Sveshnikov (arma de Magnus Carlsen) aceptarás una debilidad estática en d5 a cambio de una energía dinámica arrolladora.',
        visualArrows: [{ from: 'e4', to: 'd5', brush: 'yellow' }],
        visualSquares: [{ square: 'e4', brush: 'yellow' }],
      },
      1: {
        narracion:
          '1...c5 pelea por d4 desde el flanco.',
        visualArrows: [{ from: 'c5', to: 'd4', brush: 'green' }],
        visualSquares: [{ square: 'c5', brush: 'green' }],
      },
      2: {
        narracion:
          '2.Cf3 desarrolla el caballo preparando d4 sin exponer la dama prematuramente en el centro.',
        visualArrows: [{ from: 'd2', to: 'd4', brush: 'yellow' }],
        visualSquares: [{ square: 'f3', brush: 'yellow' }],
      },
      3: {
        narracion:
          '2...Cc6 controla d4 y e5, preparando el salto hiperdinámico ...e5 en la jugada 5.',
        visualArrows: [{ from: 'c6', to: 'd4', brush: 'green' }],
        visualSquares: [{ square: 'c6', brush: 'green' }],
      },
      4: {
        narracion:
          '3.d4 abre el centro e invita al trueque siciliano clásico: peón lateral c5 por peón central d4.',
        visualArrows: [{ from: 'd4', to: 'c5', brush: 'yellow' }],
        visualSquares: [{ square: 'd4', brush: 'yellow' }],
      },
      5: {
        narracion:
          '3...cxd4 cambia el peón lateral por el peón central.',
        visualArrows: [{ from: 'd4', to: 'e3', brush: 'green' }],
        visualSquares: [{ square: 'd4', brush: 'green' }],
      },
      6: {
        narracion:
          '4.Cxd4 centraliza el caballo.',
        visualArrows: [{ from: 'd4', to: 'b5', brush: 'yellow' }],
        visualSquares: [{ square: 'd4', brush: 'yellow' }],
      },
      7: {
        narracion:
          '4...Cf6 desarrolla atacando e4 y obligando a 5.Cc3.',
        realThreat: 'Ataca el peón de e4.',
        visualArrows: [{ from: 'f6', to: 'e4', brush: 'red' }],
        visualSquares: [{ square: 'f6', brush: 'green' }],
      },
      8: {
        narracion:
          '5.Cc3 defiende e4 desarrollándose y refuerza el control blanco sobre la casilla clave d5.',
        visualArrows: [{ from: 'c3', to: 'e4', brush: 'yellow' }],
        visualSquares: [{ square: 'c3', brush: 'yellow' }],
      },
      9: {
        narracion:
          '5...e5! ¡La Siciliana Sveshnikov! Echas al caballo de d4 a la casilla b5 para después mandarlo al exilio en a3 y ganar enorme espacio con ...a6 y ...b5.',
        realThreat: 'Ataca el caballo blanco de d4.',
        visualArrows: [
          { from: 'e5', to: 'd4', brush: 'red' },
          { from: 'd4', to: 'b5', brush: 'blue' },
        ],
        visualSquares: [
          { square: 'e5', brush: 'green' },
          { square: 'd5', brush: 'yellow' },
        ],
      },
      10: {
        narracion:
          '6.Cdb5 es la única prueba crítica: amenaza invadir d6 con jaque y presiona c7.',
        realThreat: 'Amenaza 7.Cd6+ quitando el enroque negro.',
        visualArrows: [{ from: 'b5', to: 'd6', brush: 'red' }],
        visualSquares: [{ square: 'b5', brush: 'yellow' }],
        sidelines: [
          {
            id: 'si-sveshnikov-trap-nxc6',
            kind: 'trap_punish',
            title: 'Cambio precipitado 6.Cxc6?: te regala un centro impenetrable',
            deviator: 'w',
            triggerSan: 'Nxc6',
            replacesMainPly: true,
            verdict: 'imprecisa',
            whyTempting:
              'Cambiar en c6 parece doblarte peones, pero en realidad elimina tu único problema (la casilla d5) y te deja listo para ...d5.',
            steps: [
              {
                san: 'bxc6',
                explanation:
                  '6...bxc6! ahora el peón de c6 defiende d5 y puedes golpear el centro con ...d5 sin debilidad alguna.',
                arrows: [
                  { from: 'c6', to: 'd5', brush: 'green' },
                  { from: 'd7', to: 'd5', brush: 'blue' },
                ],
                highlightSquares: [{ square: 'd5', brush: 'green' }],
              },
              {
                san: 'Bc4',
                explanation:
                  'El blanco desarrolla mirando f7, pero ya perdió toda presión sobre d6 y d5.',
                arrows: [{ from: 'c4', to: 'f7', brush: 'yellow' }],
                highlightSquares: [{ square: 'c4', brush: 'yellow' }],
              },
              {
                san: 'Be7',
                explanation:
                  '7...Ae7 seguido de ...O-O y ...d6/...d5 da a las Negras igualdad total con centro dominante.',
                arrows: [{ from: 'e8', to: 'g8', brush: 'blue' }],
                highlightSquares: [{ square: 'e7', brush: 'green' }],
              },
            ],
            memoryRule:
              'Si el blanco cambia 6.Cxc6? en la Sveshnikov, retoma 6...bxc6! y celebra: ya nunca tendrás un agujero en d5.',
          },
        ],
      },
      11: {
        narracion:
          '6...d6! bloquea Cd6+ de inmediato y deja lista la expulsión del caballo con ...a6.',
        visualArrows: [
          { from: 'd6', to: 'c5', brush: 'green' },
          { from: 'a7', to: 'a6', brush: 'blue' },
        ],
        visualSquares: [{ square: 'd6', brush: 'green' }],
      },
      12: {
        narracion:
          '7.Ag5 clava f6 para pelear por el control absoluto de la casilla d5.',
        visualArrows: [{ from: 'g5', to: 'f6', brush: 'red' }],
        visualSquares: [{ square: 'g5', brush: 'yellow' }],
      },
      13: {
        narracion:
          '7...a6 obliga al caballo blanco a exiliarse en la banda (a3), lejos de la acción central.',
        realThreat: 'Ataca al caballo blanco en b5.',
        visualArrows: [{ from: 'a6', to: 'b5', brush: 'red' }],
        visualSquares: [{ square: 'a6', brush: 'green' }],
      },
      14: {
        narracion:
          '8.Ca3 manda el caballo a la esquina. Aunque luego buscará volver por c2, tú ganas tiempos preciosos.',
        visualArrows: [{ from: 'a3', to: 'c2', brush: 'yellow' }],
        visualSquares: [{ square: 'a3', brush: 'yellow' }],
      },
      15: {
        narracion:
          '8...b5! gana espacio enorme en el ala de dama y amenaza ...b4 haciendo horquilla a los dos caballos blancos.',
        realThreat: 'Amenaza 9...b4 ganando pieza por doble ataque a c3 y a3.',
        visualArrows: [{ from: 'b5', to: 'b4', brush: 'red' }],
        visualSquares: [
          { square: 'b5', brush: 'green' },
          { square: 'b4', brush: 'red' },
        ],
      },
      16: {
        narracion:
          '9.Cd5! Esquiva ...b4 ocupando el puesto avanzado soñado de d5 y amenazando 10.Cxf6+ y 10.Axf6.',
        realThreat: 'Presiona f6 y domina el centro desde d5.',
        visualArrows: [{ from: 'd5', to: 'f6', brush: 'red' }],
        visualSquares: [{ square: 'd5', brush: 'yellow' }],
        sidelines: [
          {
            id: 'si-sveshnikov-trap-naxb5',
            kind: 'trap_punish',
            title: 'Sacrificio precipitado 9.Caxb5?: el negro se queda con pieza limpia',
            deviator: 'w',
            triggerSan: 'Naxb5',
            replacesMainPly: true,
            verdict: 'mala',
            whyTempting:
              'Sacrificar el caballo por dos peones clavando c6 parece muy peligroso, pero las Negras defienden c6 fácilmente y se quedan con material de más.',
            steps: [
              {
                san: 'axb5',
                explanation:
                  '9...axb5! aceptas la pieza sin miedo abriendo además tu columna a.',
                arrows: [{ from: 'a8', to: 'a2', brush: 'blue' }],
                highlightSquares: [{ square: 'b5', brush: 'green' }],
              },
              {
                san: 'Bxb5',
                explanation:
                  'El blanco clava c6 esperando recuperarse con presión, pero 10...Ad7 lo neutraliza todo.',
                arrows: [{ from: 'b5', to: 'c6', brush: 'yellow' }],
                highlightSquares: [{ square: 'c6', brush: 'yellow' }],
              },
              {
                san: 'Bd7',
                explanation:
                  '10...Ad7! desclava c6, defiende todo y te deja con una pieza menor de ventaja por dos peones y cero ataque blanco.',
                arrows: [{ from: 'd7', to: 'c6', brush: 'green' }],
                highlightSquares: [{ square: 'd7', brush: 'green' }],
              },
            ],
            memoryRule:
              'Si el blanco sacrifica 9.Caxb5? en la Sveshnikov, come 9...axb5 y responde 10...Ad7! quedándote con pieza de más.',
          },
        ],
      },
      17: {
        narracion:
          '9...Ae7! desclava la dama con calma y prepara retomar en f6 con el alfil para activar tu pareja de alfiles y preparar ...f5.',
        visualArrows: [{ from: 'e7', to: 'f6', brush: 'green' }],
        visualSquares: [{ square: 'e7', brush: 'green' }],
        sidelines: [
          {
            id: 'si-sveshnikov-avoid-nxd5',
            kind: 'trap_avoid',
            title: 'Trampa mortal: 9...Cxd5?? pierde la dama en el acto',
            deviator: 'b',
            triggerSan: 'Nxd5',
            replacesMainPly: true,
            verdict: 'mala',
            whyTempting:
              'Ver un caballo invasor en d5 tienta a cambiarlo de inmediato, pero tu caballo de f6 estaba clavado contra la dama de d8.',
            steps: [
              {
                san: 'Bxd8',
                explanation:
                  '10.Axd8! captura tu dama limpia porque el caballo de f6 era su único escudo.',
                arrows: [{ from: 'e8', to: 'd8', brush: 'red' }],
                highlightSquares: [{ square: 'd8', brush: 'red' }],
              },
              {
                san: 'Kxd8',
                explanation:
                  'Retomas el alfil, pero perdiste la dama entera en la jugada 10.',
                arrows: [{ from: 'e4', to: 'd5', brush: 'red' }],
                highlightSquares: [{ square: 'd8', brush: 'red' }],
              },
              {
                san: 'exd5',
                explanation:
                  'Además cae tu caballo de d5 o queda atrapado: derrota inmediata.',
                arrows: [{ from: 'd5', to: 'c6', brush: 'red' }],
                highlightSquares: [{ square: 'd5', brush: 'red' }],
              },
            ],
            memoryRule:
              'En la Sveshnikov tras 9.Cd5, JAMÁS juegues 9...Cxd5?? porque f6 está clavado contra tu dama: juega 9...Ae7!.',
          },
        ],
      },
      18: {
        narracion:
          '10.Axf6 elimina el defensor negro de d5 a cambio de cedernos la pareja de alfiles.',
        visualArrows: [{ from: 'f6', to: 'e7', brush: 'yellow' }],
        visualSquares: [{ square: 'f6', brush: 'yellow' }],
      },
      19: {
        narracion:
          '10...Axf6! recaptura con el alfil logrando una pareja de alfiles súper activa y manteniendo intacto el escudo de tu rey.',
        visualArrows: [{ from: 'f6', to: 'g5', brush: 'blue' }],
        visualSquares: [{ square: 'f6', brush: 'green' }],
      },
      20: {
        narracion:
          '11.c3 da aire al caballo exiliado de a3 para volver a c2 y defiende d4.',
        visualArrows: [{ from: 'a3', to: 'c2', brush: 'yellow' }],
        visualSquares: [{ square: 'c3', brush: 'yellow' }],
      },
      21: {
        narracion:
          '11...O-O pone a salvo al rey y prepara la jugada estrella del negro: ...Ag5 y la ruptura temática ...f5!.',
        visualArrows: [{ from: 'f7', to: 'f5', brush: 'blue' }],
        visualSquares: [{ square: 'g8', brush: 'green' }],
      },
      22: {
        narracion:
          '12.Cc2 recicla el caballo de a3 hacia e3 o b4.',
        visualArrows: [{ from: 'c2', to: 'e3', brush: 'yellow' }],
        visualSquares: [{ square: 'c2', brush: 'yellow' }],
      },
      23: {
        narracion:
          '12...Ag5! maniobra modelo de la Sveshnikov: despeja el peón de f7 para lanzar ...f5 y controla la casilla c1 impidiendo el desarrollo cómodo del alfil enemigo.',
        visualArrows: [
          { from: 'f7', to: 'f5', brush: 'blue' },
          { from: 'g5', to: 'c1', brush: 'green' },
        ],
        visualSquares: [{ square: 'g5', brush: 'green' }],
      },
      24: {
        narracion:
          '13.h4 pregunta al alfil y gana espacio en el ala de rey, pero debilita las casillas claras del flanco de rey blanco.',
        realThreat: 'Ataca al alfil negro en g5.',
        visualArrows: [{ from: 'h4', to: 'g5', brush: 'red' }],
        visualSquares: [{ square: 'h4', brush: 'yellow' }],
      },
      25: {
        narracion:
          '13...Ah6! El alfil permanece activo en la diagonal h6-c1 molestando el desarrollo blanco, mientras preparas ...Ce7 (para cambiar el caballo de d5) y el golpe ...f5!.',
        visualArrows: [
          { from: 'h6', to: 'c1', brush: 'green' },
          { from: 'c6', to: 'e7', brush: 'blue' },
          { from: 'f7', to: 'f5', brush: 'blue' },
        ],
        visualSquares: [{ square: 'h6', brush: 'green' }],
      },
    },
    planVisuals: {
      structureZones: [
        { square: 'd5', tone: 'yellow' },
        { square: 'f5', tone: 'green' },
        { square: 'b5', tone: 'green' },
        { square: 'd6', tone: 'yellow' },
      ],
      structureHighlights: [
        { square: 'd5', brush: 'yellow' },
        { square: 'f5', brush: 'green' },
      ],
      structureArrows: [
        { from: 'f7', to: 'f5', brush: 'green' },
        { from: 'c6', to: 'e7', brush: 'blue' },
      ],
      whiteArrows: [
        { from: 'a2', to: 'a4', brush: 'yellow' },
        { from: 'c2', to: 'e3', brush: 'yellow' },
      ],
      whiteHighlights: [{ square: 'd5', brush: 'yellow' }],
      whiteZones: [{ square: 'd5', tone: 'yellow' }],
      blackArrows: [
        { from: 'f7', to: 'f5', brush: 'green' },
        { from: 'c6', to: 'e7', brush: 'green' },
        { from: 'h6', to: 'c1', brush: 'blue' },
      ],
      blackHighlights: [
        { square: 'f5', brush: 'green' },
        { square: 'h6', brush: 'green' },
      ],
      blackZones: [
        { square: 'f5', tone: 'green' },
        { square: 'b5', tone: 'green' },
      ],
      linkedPawnStructureLabel: 'Estructura Sveshnikov: agujero d5 vs pareja de alfiles y ...f5',
      rememberSummary:
        'En la Sveshnikov (5...e5 6.Cdb5 d6 7.Ag5 a6 8.Ca3 b5), recuerda 9...Ae7! (nunca ...Cxd5??), maniobra ...Ag5-h6 y rompe con ...f5!.',
    },
  },

  // =========================================================================
  // 10. VARIANTE DEL DRAGÓN — ATAQUE YUGOSLAVO (si-dragon-yugoslav)
  // 1.e4 c5 2.Nf3 d6 3.d4 cxd4 4.Nxd4 Nf6 5.Nc3 g6 6.Be3 Bg7 7.f3 O-O 8.Qd2 Nc6 9.Bc4 Bd7 10.O-O-O Rc8 11.Bb3 Nxd4 12.Bxd4 b5 13.h4 a5
  // =========================================================================
  'si-dragon-yugoslav': {
    plies: {
      0: {
        narracion:
          '1.e4 inicia la partida más explosiva de toda la Siciliana: el Dragón contra el Ataque Yugoslavo.',
        visualArrows: [{ from: 'e4', to: 'd5', brush: 'yellow' }],
        visualSquares: [{ square: 'e4', brush: 'yellow' }],
      },
      1: {
        narracion:
          '1...c5 disputa d4 desde el flanco.',
        visualArrows: [{ from: 'c5', to: 'd4', brush: 'green' }],
        visualSquares: [{ square: 'c5', brush: 'green' }],
      },
      2: {
        narracion:
          '2.Cf3 desarrolla el caballo preparando d4 sin exponer la dama prematuramente en el centro.',
        visualArrows: [{ from: 'd2', to: 'd4', brush: 'yellow' }],
        visualSquares: [{ square: 'f3', brush: 'yellow' }],
      },
      3: {
        narracion:
          '2...d6 protege c5 y prepara el fianchetto del Dragón.',
        visualArrows: [{ from: 'd6', to: 'e5', brush: 'green' }],
        visualSquares: [{ square: 'd6', brush: 'green' }],
      },
      4: {
        narracion:
          '3.d4 abre el centro e invita al trueque siciliano clásico: peón lateral c5 por peón central d4.',
        visualArrows: [{ from: 'd4', to: 'c5', brush: 'yellow' }],
        visualSquares: [{ square: 'd4', brush: 'yellow' }],
      },
      5: {
        narracion:
          '3...cxd4 abre la columna c: aquí tu torre de c8 preparará el célebre sacrificio de calidad ...Txc3 contra el rey blanco.',
        visualArrows: [{ from: 'd4', to: 'e3', brush: 'green' }],
        visualSquares: [{ square: 'd4', brush: 'green' }],
      },
      6: {
        narracion:
          '4.Cxd4 centraliza el caballo en la gran diagonal que pronto pertenecerá a tu alfil de g7.',
        visualArrows: [{ from: 'd4', to: 'c6', brush: 'yellow' }],
        visualSquares: [{ square: 'd4', brush: 'yellow' }],
      },
      7: {
        narracion:
          '4...Cf6 desarrolla atacando e4.',
        realThreat: 'Ataca el peón de e4.',
        visualArrows: [{ from: 'f6', to: 'e4', brush: 'red' }],
        visualSquares: [{ square: 'f6', brush: 'green' }],
      },
      8: {
        narracion:
          '5.Cc3 defiende e4 y se convierte en el blanco futuro del sacrificio ...Txc3.',
        visualArrows: [{ from: 'c3', to: 'e4', brush: 'yellow' }],
        visualSquares: [{ square: 'c3', brush: 'yellow' }],
      },
      9: {
        narracion:
          '5...g6! La firma del Dragón: abres paso al alfil monstruoso de g7, corazón de todo tu contraataque.',
        visualArrows: [
          { from: 'f8', to: 'g7', brush: 'blue' },
          { from: 'g7', to: 'b2', brush: 'blue' },
        ],
        visualSquares: [{ square: 'g6', brush: 'green' }],
      },
      10: {
        narracion:
          '6.Ae3 inaugura el Ataque Yugoslavo (Ae3, f3, Dd2, O-O-O y h4-h5).',
        visualArrows: [{ from: 'd1', to: 'd2', brush: 'yellow' }],
        visualSquares: [{ square: 'e3', brush: 'yellow' }],
      },
      11: {
        narracion:
          '6...Ag7! Instala el alfil del Dragón disparando rayos X sobre d4, c3 y b2. Protegerlo y activarlo es la esencia de la variante.',
        visualArrows: [{ from: 'g7', to: 'b2', brush: 'green' }],
        visualSquares: [{ square: 'g7', brush: 'green' }],
        sidelines: [
          {
            id: 'si-dragon-avoid-ng4',
            kind: 'trap_avoid',
            title: 'Trampa clásica: 6...Cg4? pierde pieza tras 7.Ab5+!',
            deviator: 'b',
            triggerSan: 'Ng4',
            replacesMainPly: true,
            verdict: 'mala',
            whyTempting:
              'Saltar a g4 antes de que el blanco juegue f3 parece cazar al alfil de e3 gratis, pero tu rey sigue sin cubrir en e8.',
            steps: [
              {
                san: 'Bb5+',
                explanation:
                  '7.Ab5+! da jaque descubriendo el ataque de la dama blanca de d1 sobre tu caballo de g4.',
                arrows: [
                  { from: 'b5', to: 'e8', brush: 'red' },
                  { from: 'd1', to: 'g4', brush: 'red' },
                ],
                highlightSquares: [{ square: 'g4', brush: 'red' }],
              },
              {
                san: 'Bd7',
                explanation:
                  'Si tapas con 7...Ad7, tu alfil queda clavado y el caballo de g4 está completamente indefenso.',
                arrows: [{ from: 'd7', to: 'b5', brush: 'yellow' }],
                highlightSquares: [{ square: 'g4', brush: 'red' }],
              },
              {
                san: 'Qxg4',
                explanation:
                  '8.Dxg4! gana pieza limpia porque el alfil de d7 está clavado por Ab5.',
                arrows: [{ from: 'g4', to: 'd7', brush: 'red' }],
                highlightSquares: [{ square: 'g4', brush: 'red' }],
              },
            ],
            memoryRule:
              'Contra 6.Ae3 en el Dragón, JAMÁS juegues 6...Cg4? por el golpe táctico 7.Ab5+! seguido de 8.Dxg4.',
          },
        ],
      },
      12: {
        narracion:
          '7.f3 blinda e4, impide ...Cg4 y pone una barrera temporal en la diagonal del alfil de g7.',
        visualArrows: [{ from: 'f3', to: 'e4', brush: 'yellow' }],
        visualSquares: [{ square: 'f3', brush: 'yellow' }],
      },
      13: {
        narracion:
          '7...O-O esconde tu rey detrás del alfil del Dragón aceptando la carrera de enroques opuestos.',
        visualArrows: [{ from: 'g7', to: 'b2', brush: 'green' }],
        visualSquares: [{ square: 'g8', brush: 'green' }],
      },
      14: {
        narracion:
          '8.Dd2 conecta la batería con Ae3 para intentar luego cambiar tu alfil del Dragón con Ah6 y despeja d1 para O-O-O.',
        visualArrows: [{ from: 'e3', to: 'h6', brush: 'yellow' }],
        visualSquares: [{ square: 'd2', brush: 'yellow' }],
      },
      15: {
        narracion:
          '8...Cc6 presiona el caballo blanco de d4 (el tapón de tu gran diagonal) y prepara ...Cxd4 o ...Ce5.',
        visualArrows: [{ from: 'c6', to: 'd4', brush: 'green' }],
        visualSquares: [{ square: 'c6', brush: 'green' }],
      },
      16: {
        narracion:
          '9.Ac4 vigila d5 para frenar tu ruptura central liberadora ...d5 antes de lanzar h4.',
        visualArrows: [{ from: 'c4', to: 'd5', brush: 'yellow' }],
        visualSquares: [{ square: 'c4', brush: 'yellow' }],
      },
      17: {
        narracion:
          '9...Ad7 conecta tus torres y despeja c8 para el cañonazo ...Tc8.',
        visualArrows: [{ from: 'a8', to: 'c8', brush: 'blue' }],
        visualSquares: [{ square: 'd7', brush: 'green' }],
      },
      18: {
        narracion:
          '10.O-O-O coloca al rey blanco justo en la columna c que ya abriste. La carrera a muerte ha comenzado.',
        visualArrows: [{ from: 'h2', to: 'h4', brush: 'red' }],
        visualSquares: [{ square: 'c1', brush: 'yellow' }],
      },
      19: {
        narracion:
          '10...Tc8! La torre apunta con rayos X al rey de c1 y pone en el aire el célebre sacrificio temático ...Txc3!.',
        visualArrows: [{ from: 'c8', to: 'c3', brush: 'red' }],
        visualSquares: [
          { square: 'c8', brush: 'green' },
          { square: 'c3', brush: 'red' },
        ],
      },
      20: {
        narracion:
          '11.Ab3 es profilaxis blanca contra ...Ce5 y contra descubiertas por la columna c.',
        visualArrows: [{ from: 'b3', to: 'd5', brush: 'yellow' }],
        visualSquares: [{ square: 'b3', brush: 'yellow' }],
      },
      21: {
        narracion:
          '11...Cxd4 (Variante China / Soltis moderna) despeja la diagonal de tu alfil de g7 de inmediato para lanzar la avalancha ...b5-a5-a4 sin perder un solo tiempo.',
        visualArrows: [
          { from: 'g7', to: 'b2', brush: 'green' },
          { from: 'b7', to: 'b5', brush: 'blue' },
        ],
        visualSquares: [{ square: 'd4', brush: 'green' }],
        sidelines: [
          {
            id: 'si-dragon-alt-ne5-soltis',
            kind: 'own_alt',
            title: 'Alternativa clásica (Trampa 5): 11...Ce5 y el freno ...h5 + sacrificio ...Txc3',
            deviator: 'b',
            triggerSan: 'Ne5',
            replacesMainPly: true,
            verdict: 'buena',
            whyTempting:
              'La línea clásica del Dragón apunta a ...Cc4 y prepara el sacrificio de calidad ...Txc3 mientras frenas h4 con ...h5.',
            steps: [
              {
                san: 'h4',
                explanation:
                  'El blanco lanza la tormenta buscando h5 y abrir la columna h.',
                arrows: [{ from: 'h4', to: 'h5', brush: 'red' }],
                highlightSquares: [{ square: 'h4', brush: 'yellow' }],
              },
              {
                san: 'h5',
                explanation:
                  '12...h5! (Variante Soltis) frena en seco h5-hxg6 y gana el tiempo vital para activar tu torre por c5 o c4.',
                arrows: [{ from: 'h5', to: 'g4', brush: 'green' }],
                highlightSquares: [{ square: 'h5', brush: 'green' }],
              },
              {
                san: 'Bg5',
                explanation:
                  'El blanco prepara g4 y Ah6, pero tras 13...Tc5! preparas el sacrificio temático ...Txc3 destrozando el enroque blanco.',
                arrows: [{ from: 'c8', to: 'c5', brush: 'blue' }],
                highlightSquares: [{ square: 'c3', brush: 'red' }],
              },
            ],
            memoryRule:
              'En el Dragón clásico, frena 12.h4 con 12...h5! y ten siempre en radar el sacrificio temático ...Txc3.',
          },
        ],
      },
      22: {
        narracion:
          '12.Axd4 retoma manteniendo el alfil centralizado, pero te permite lanzar la avalancha de peones ...b5-a5 con total velocidad.',
        visualArrows: [{ from: 'd4', to: 'f6', brush: 'yellow' }],
        visualSquares: [{ square: 'd4', brush: 'yellow' }],
      },
      23: {
        narracion:
          '12...b5! Arranca el asalto al enroque largo blanco amenazando ...a5-a4 y ...b4.',
        visualArrows: [
          { from: 'b5', to: 'b4', brush: 'blue' },
          { from: 'a7', to: 'a5', brush: 'blue' },
        ],
        visualSquares: [{ square: 'b5', brush: 'green' }],
      },
      24: {
        narracion:
          '13.h4 desata el ataque blanco por la columna h buscando h5 y hxg6.',
        visualArrows: [{ from: 'h4', to: 'h5', brush: 'red' }],
        visualSquares: [{ square: 'h4', brush: 'yellow' }],
        sidelines: [
          {
            id: 'si-dragon-trap-bxa7',
            kind: 'trap_punish',
            title: 'Trampa 5: 13.Axa7? desata el sacrificio letal 13...Txc3!',
            deviator: 'w',
            triggerSan: 'Bxa7',
            replacesMainPly: true,
            verdict: 'mala',
            whyTempting:
              'Comer el peón de a7 parece material gratis, pero el blanco pierde un tiempo crucial y abandona la defensa de c3.',
            steps: [
              {
                san: 'Rxc3',
                explanation:
                  '13...Txc3!! El sacrificio de calidad estrella del Dragón: destruyes al defensor de b2 y a4 y rompes el escudo del rey blanco.',
                arrows: [
                  { from: 'c3', to: 'c2', brush: 'red' },
                  { from: 'g7', to: 'b2', brush: 'green' },
                ],
                highlightSquares: [
                  { square: 'c3', brush: 'green' },
                  { square: 'c1', brush: 'red' },
                ],
              },
              {
                san: 'bxc3',
                explanation:
                  'La captura deja el enroque blanco hecho añicos y el peón de c3 vulnerable.',
                arrows: [{ from: 'd8', to: 'c7', brush: 'blue' }],
                highlightSquares: [{ square: 'c3', brush: 'red' }],
              },
              {
                san: 'Qc7',
                explanation:
                  '14...Dc7! ataca a la vez el alfil de a7 y el peón de c3 con el alfil de g7 disparando por la diagonal larga: ataque imparable.',
                arrows: [
                  { from: 'c7', to: 'a7', brush: 'red' },
                  { from: 'c7', to: 'c3', brush: 'red' },
                ],
                highlightSquares: [{ square: 'c7', brush: 'green' }],
              },
            ],
            memoryRule:
              'En el Dragón, si el rival pierde un tiempo comiendo en a7, castígalo de inmediato con el sacrificio temático ...Txc3!!.',
          },
        ],
      },
      25: {
        narracion:
          '13...a5! amenaza ...a4 encerrando al alfil de b3 y abriendo el flanco de dama blanco. La carrera más emocionante del ajedrez está servida.',
        realThreat: 'Amenaza 14...a4 ganando el alfil blanco de b3 o abriendo el enroque.',
        visualArrows: [
          { from: 'a5', to: 'a4', brush: 'red' },
          { from: 'c8', to: 'c3', brush: 'blue' },
        ],
        visualSquares: [
          { square: 'a5', brush: 'green' },
          { square: 'b3', brush: 'red' },
        ],
      },
    },
    planVisuals: {
      structureZones: [
        { square: 'c1', tone: 'red' },
        { square: 'c3', tone: 'red' },
        { square: 'g8', tone: 'red' },
        { square: 'h5', tone: 'yellow' },
      ],
      structureHighlights: [
        { square: 'g7', brush: 'green' },
        { square: 'c3', brush: 'red' },
      ],
      structureArrows: [
        { from: 'c8', to: 'c3', brush: 'green' },
        { from: 'a5', to: 'a4', brush: 'blue' },
      ],
      whiteArrows: [
        { from: 'h4', to: 'h5', brush: 'yellow' },
        { from: 'a2', to: 'a3', brush: 'yellow' },
      ],
      whiteHighlights: [{ square: 'g6', brush: 'yellow' }],
      whiteZones: [
        { square: 'h5', tone: 'yellow' },
        { square: 'g6', tone: 'yellow' },
      ],
      blackArrows: [
        { from: 'a5', to: 'a4', brush: 'green' },
        { from: 'c8', to: 'c3', brush: 'red' },
        { from: 'b5', to: 'b4', brush: 'blue' },
      ],
      blackHighlights: [
        { square: 'a4', brush: 'green' },
        { square: 'c3', brush: 'red' },
      ],
      blackZones: [
        { square: 'c1', tone: 'red' },
        { square: 'b3', tone: 'red' },
      ],
      linkedPawnStructureLabel: 'Dragón Yugoslavo: avalancha ...a5-b5 y sacrificio ...Txc3 vs h4-h5',
      rememberSummary:
        'Evita 6...Cg4? (7.Ab5+!), activa el alfil de g7 + ...Tc8 y lanza ...a5-b5 o el sacrificio temático ...Txc3 contra el enroque largo.',
    },
  },
};
