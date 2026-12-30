import type { RepertoireEnrichmentMap } from '../enrichmentLoader';

export const QUEENS_GAMBIT_ENRICHMENT: RepertoireEnrichmentMap = {
  // ==========================================================================
  // 1. GAMBITO DE DAMA ACEPTADO (qg-qga)
  // 1.d4 d5 2.c4 dxc4 3.Nf3 Nf6 4.e3 e6 5.Bxc4 c5 6.O-O a6 7.Qe2 b5 8.Bb3 Bb7 9.Rd1 Nbd7
  // ==========================================================================
  'qg-qga': {
    plies: {
      2: {
        narracion:
          '¡La firma del Gambito de Dama (2.c4)! No es un sacrificio real: ofreces un peón lateral para desviar al valioso peón central negro de d5. Si las Negras comen en c4, se quedan sin freno central y recuperarás el peón cómodamente mientras dominas d4 y e4.',
        realThreat: 'Presiona d5 y amenaza cxd5 obligando a las Negras a ceder espacio o definir su centro.',
        visualArrows: [
          { from: 'c2', to: 'c4', brush: 'green' },
          { from: 'c4', to: 'd5', brush: 'red' },
        ],
        visualSquares: [
          { square: 'd5', brush: 'yellow' },
          { square: 'c4', brush: 'green' },
        ],
      },
      3: {
        narracion:
          'Las Negras aceptan temporalmente el peón con 2...dxc4. El trato real de esta línea es sencillo: ceden el centro de inmediato a cambio de desarrollo limpio y el futuro golpe ...c5, aceptando desde ya que no pueden aferrarse a c4.',
        visualArrows: [{ from: 'd5', to: 'c4', brush: 'yellow' }],
        visualSquares: [{ square: 'c4', brush: 'yellow' }],
        sidelines: [
          {
            id: 'qg-qga-albin-lasker-warning',
            kind: 'rival_alt',
            title: 'Contragambito Albin (2...e5?!) y la Trampa de Lasker',
            deviator: 'b',
            triggerSan: 'e5',
            replacesMainPly: true,
            verdict: 'imprecisa',
            whyTempting:
              'Un contragambito muy popular en rápidas: las Negras buscan plantar una cuña en d4 y tender la famosa Trampa de Lasker si juegas la natural 4.e3?? (4...Ab4+ 5.Ad2 dxe3 6.Axb4 exf2+ 7.Re2 fxg1=C+! 8.Txg1 Ag4+ ganando la dama).',
            steps: [
              {
                san: 'dxe5',
                explanation:
                  'Aceptas el peón central sin miedo: el peón de d4 negro será una debilidad si sigues el orden profiláctico correcto.',
                arrows: [{ from: 'd4', to: 'e5', brush: 'green' }],
                highlightSquares: [{ square: 'e5', brush: 'green' }],
              },
              {
                san: 'd4',
                explanation:
                  'La cuña del Albin: controla c3 y e3. ¡ALERTA! Aquí jamás juegues 4.e3?? o caerás en 4...Ab4+ y la coronación en caballo de Lasker.',
                arrows: [
                  { from: 'd5', to: 'd4', brush: 'red' },
                  { from: 'f8', to: 'b4', brush: 'red' },
                ],
                highlightSquares: [{ square: 'd4', brush: 'red' }],
              },
              {
                san: 'Nf3',
                explanation:
                  '¡La vacuna contra Lasker! Desarrollas el caballo atacando d4 y reservas g3-Ag2 para rodear la cuña sin exponerte a ningún jaque en b4.',
                arrows: [
                  { from: 'g1', to: 'f3', brush: 'green' },
                  { from: 'f3', to: 'd4', brush: 'red' },
                ],
                highlightSquares: [{ square: 'd4', brush: 'red' }],
              },
              {
                san: 'Nc6',
                explanation:
                  'Tras 5.g3 y Ag2 las Blancas consolidan su peón limpio de más y destrozan la cuña negra con total seguridad.',
                arrows: [
                  { from: 'g2', to: 'g3', brush: 'blue' },
                  { from: 'f1', to: 'g2', brush: 'blue' },
                ],
              },
            ],
            memoryRule:
              'Contra el Albin (2...e5 3.dxe5 d4), NUNCA juegues 4.e3?? (Trampa de Lasker): juega siempre 4.Cf3! seguido de g3 y Ag2.',
          },
        ],
      },
      4: {
        narracion:
          '3.Cf3 es pura profilaxis antes de recuperar nada: impides la ruptura igualadora 3...e5 y controlas el centro. En el Gambito de Dama primero desarrollas y controlas e5; el peón de c4 caerá solo después.',
        visualArrows: [
          { from: 'g1', to: 'f3', brush: 'green' },
          { from: 'f3', to: 'e5', brush: 'blue' },
        ],
        visualSquares: [{ square: 'e5', brush: 'blue' }],
        sidelines: [
          {
            id: 'qg-qga-avoid-early-e3',
            kind: 'trap_avoid',
            title: 'Evitar 3.e3? demasiado pronto (permite 3...e5!)',
            deviator: 'w',
            triggerSan: 'e3',
            replacesMainPly: true,
            verdict: 'imprecisa',
            whyTempting:
              'Parece lógico querer recuperar c4 ya con el alfil, pero sin Cf3 en el tablero las Negras golpean inmediatamente tu centro con 3...e5! igualando de golpe.',
            steps: [
              {
                san: 'e5',
                explanation:
                  '¡Contragolpe inmediato! Sin tu caballo vigilando e5, las Negras abren el centro y liberan su alfil de c8 sin ningún problema.',
                arrows: [
                  { from: 'e7', to: 'e5', brush: 'red' },
                  { from: 'e5', to: 'd4', brush: 'red' },
                ],
                highlightSquares: [{ square: 'e5', brush: 'red' }],
              },
              {
                san: 'Bxc4',
                explanation:
                  'Si recuperas el peón en c4, las Negras liquidan tu centro en d4.',
                arrows: [{ from: 'f1', to: 'c4', brush: 'yellow' }],
              },
              {
                san: 'exd4',
                explanation:
                  'Tras 5.exd4 las Blancas quedan con un peón aislado en d4 sin ninguna ventaja de desarrollo; 3.Cf3 impedía todo esto.',
                arrows: [{ from: 'e5', to: 'd4', brush: 'red' }],
                highlightSquares: [{ square: 'd4', brush: 'red' }],
              },
            ],
            memoryRule:
              'Tras 2...dxc4 juega siempre 3.Cf3 antes de 4.e3 para frenar en seco el golpe liberador 3...e5!.',
          },
        ],
      },
      5: {
        narracion:
          'Las Negras desarrollan con sensatez 3...Cf6 vigilando e4 y aceptando devolver el peón. Intentar defender c4 con 3...b5? falla de forma fulminante.',
        visualArrows: [
          { from: 'g8', to: 'f6', brush: 'yellow' },
          { from: 'f6', to: 'e4', brush: 'yellow' },
        ],
        sidelines: [
          {
            id: 'qg-qga-b5-greed-trap',
            kind: 'trap_punish',
            title: 'Aferrarse a c4 con 3...b5? colapsa tras 4.a4!',
            deviator: 'b',
            triggerSan: 'b5',
            replacesMainPly: true,
            verdict: 'trampa',
            whyTempting:
              'El error clásico de todo jugador que acepta el Gambito de Dama por primera vez: defender el botín de c4 con 3...b5? sin piezas desarrolladas detrás.',
            steps: [
              {
                san: 'a4',
                explanation:
                  '¡Minas la base de la cadena! Nunca ataques el peón de delante (c4), ataca el que lo sostiene (b5).',
                arrows: [
                  { from: 'a2', to: 'a4', brush: 'green' },
                  { from: 'a4', to: 'b5', brush: 'red' },
                ],
                highlightSquares: [{ square: 'b5', brush: 'red' }],
              },
              {
                san: 'c6',
                explanation:
                  'Las Negras intentan sostener b5 con otro peón (si 4...a6 5.axb5 deja el peón de a6 clavado a la torre de a8).',
                arrows: [{ from: 'c7', to: 'c6', brush: 'yellow' }],
              },
              {
                san: 'axb5',
                explanation:
                  'Abres la columna a contra la torre de a8 y destrozas la cohesión del flanco de dama negro.',
                arrows: [
                  { from: 'a4', to: 'b5', brush: 'green' },
                  { from: 'a1', to: 'a8', brush: 'blue' },
                ],
                highlightSquares: [{ square: 'b5', brush: 'green' }],
              },
              {
                san: 'cxb5',
                explanation:
                  'Tras 6.Cc3! atacas b5 aprovechando la clavada en la columna a (si 6...a6?? 7.Cxb5! gana peón y posición; si 6...b4 7.Da4+ recupera todo con enorme ventaja).',
                arrows: [
                  { from: 'b1', to: 'c3', brush: 'green' },
                  { from: 'a1', to: 'a8', brush: 'blue' },
                ],
                highlightSquares: [
                  { square: 'c3', brush: 'green' },
                  { square: 'b5', brush: 'red' },
                ],
              },
            ],
            memoryRule:
              'En el Aceptado el peón de c4 NO se puede retener: ante ...b5? golpea siempre con a4!, axb5 y Cc3/b3 aprovechando la torre indefensa en a8.',
          },
        ],
      },
      6: {
        narracion:
          'Ahora que Cf3 controla e5, juegas 4.e3 abriendo la diagonal de tu alfil para recuperar c4 limpiamente y enrocar rápido.',
        visualArrows: [
          { from: 'e2', to: 'e3', brush: 'green' },
          { from: 'f1', to: 'c4', brush: 'blue' },
        ],
        visualSquares: [{ square: 'c4', brush: 'blue' }],
      },
      8: {
        narracion:
          'Recuperas el peón desarrollando con 5.Axc4: material igualado, pero ahora tú conservas el peón central de d4 sin rival y un alfil agresivo apuntando a f7.',
        visualArrows: [
          { from: 'f1', to: 'c4', brush: 'green' },
          { from: 'c4', to: 'f7', brush: 'blue' },
        ],
        visualSquares: [
          { square: 'd4', brush: 'green' },
          { square: 'f7', brush: 'yellow' },
        ],
      },
      12: {
        narracion:
          '7.De2 es el engranaje clave del Aceptado: despejas la casilla d1 para la torre, apoyas el futuro avance central e4 y mantienes el control antes de romper en el centro.',
        visualArrows: [
          { from: 'd1', to: 'e2', brush: 'green' },
          { from: 'f1', to: 'd1', brush: 'blue' },
          { from: 'e3', to: 'e4', brush: 'blue' },
        ],
        visualSquares: [
          { square: 'd1', brush: 'blue' },
          { square: 'e4', brush: 'blue' },
        ],
      },
      13: {
        narracion:
          'Ahora sí tiene sentido 7...b5 como expansión (no como defensa del botín): las Negras ganan espacio y abren la diagonal larga para ...Ab7, aunque dejan débiles las casillas c5 y a5.',
        visualArrows: [
          { from: 'b7', to: 'b5', brush: 'yellow' },
          { from: 'b5', to: 'c4', brush: 'red' },
        ],
        sidelines: [
          {
            id: 'qg-qga-cxd4-rd1',
            kind: 'trap_punish',
            title: 'Cambiar 7...cxd4? demasiado pronto activa tu torre en d1',
            deviator: 'b',
            triggerSan: 'cxd4',
            replacesMainPly: true,
            verdict: 'imprecisa',
            whyTempting:
              'Muchos jugadores simplifican en d4 buscando darte un peón aislado, pero al hacerlo antes de enrocar dejan la columna d abierta para tu torre.',
            steps: [
              {
                san: 'Rd1',
                explanation:
                  '¡Jugada intermedia de maestro! No hace falta comer exd4 al instante: clavas el peón de d4 directamente contra la dama negra en d8.',
                arrows: [
                  { from: 'f1', to: 'd1', brush: 'green' },
                  { from: 'd1', to: 'd8', brush: 'red' },
                ],
                highlightSquares: [
                  { square: 'd4', brush: 'red' },
                  { square: 'd8', brush: 'red' },
                ],
              },
              {
                san: 'Be7',
                explanation:
                  'Las Negras intentan desarrollar y enrocar rápido para escapar de la columna d.',
                arrows: [{ from: 'f8', to: 'e7', brush: 'yellow' }],
              },
              {
                san: 'Rxd4',
                explanation:
                  'Recuperas con la torre (sin doblar ni aislar ningún peón!) logrando un desarrollo espléndido y presión directa sobre la dama negra.',
                arrows: [
                  { from: 'd1', to: 'd4', brush: 'green' },
                  { from: 'd4', to: 'd8', brush: 'blue' },
                ],
                highlightSquares: [{ square: 'd4', brush: 'green' }],
              },
            ],
            memoryRule:
              'Cuando ya jugaste De2, si las Negras comen ...cxd4 antes de enrocar, responde con la intermedia Td1! clavando el peón contra su dama.',
          },
        ],
      },
      14: {
        narracion:
          '8.Ab3 coloca tu alfil a salvo de nuevos ataques de peón manteniendo intacta su mirada sobre f7 y preparando el futuro empuje d5.',
        visualArrows: [
          { from: 'c4', to: 'b3', brush: 'green' },
          { from: 'b3', to: 'f7', brush: 'blue' },
        ],
        visualSquares: [{ square: 'b3', brush: 'green' }],
      },
      16: {
        narracion:
          '9.Td1 completa el esquema de ruptura: antes de empujar d5 o e4, colocas siempre una torre detrás de tu peón central para que domine la columna al abrirse la posición.',
        visualArrows: [
          { from: 'f1', to: 'd1', brush: 'green' },
          { from: 'd4', to: 'd5', brush: 'blue' },
        ],
        visualSquares: [
          { square: 'd1', brush: 'green' },
          { square: 'd5', brush: 'blue' },
        ],
      },
    },
    planVisuals: {
      structureZones: [
        { square: 'd4', tone: 'green' },
        { square: 'e3', tone: 'green' },
        { square: 'c5', tone: 'yellow' },
        { square: 'b5', tone: 'yellow' },
        { square: 'a6', tone: 'yellow' },
      ],
      structureHighlights: [
        { square: 'd4', brush: 'green' },
        { square: 'd5', brush: 'blue' },
        { square: 'b5', brush: 'yellow' },
      ],
      structureArrows: [
        { from: 'd4', to: 'd5', brush: 'green' },
        { from: 'd1', to: 'd4', brush: 'green' },
      ],
      whiteArrows: [
        { from: 'b1', to: 'c3', brush: 'green' },
        { from: 'd4', to: 'd5', brush: 'blue' },
        { from: 'b3', to: 'f7', brush: 'red' },
      ],
      whiteZones: [
        { square: 'd5', tone: 'green' },
        { square: 'f7', tone: 'red' },
      ],
      blackArrows: [
        { from: 'c5', to: 'd4', brush: 'yellow' },
        { from: 'd8', to: 'c7', brush: 'yellow' },
      ],
      blackZones: [
        { square: 'c4', tone: 'yellow' },
        { square: 'd5', tone: 'yellow' },
      ],
      linkedPawnStructureLabel: 'Centro blanco d4 + Td1-De2 vs expansión negra ...a6/...b5/...c5',
      rememberSummary:
        'Contra 2...dxc4 juega 3.Cf3 (frenando ...e5), 4.e3, 5.Axc4, O-O, De2 y Td1; si intentan retener c4 con ...b5?, destrúyelos con a4!.',
    },
  },

  // ==========================================================================
  // 2. VARIANTE DEL CAMBIO (qg-exchange)
  // 1.d4 d5 2.c4 e6 3.Nc3 Nf6 4.cxd5 exd5 5.Bg5 Be7 6.e3 c6 7.Bd3 Nbd7 8.Qc2 O-O 9.Nf3 Re8
  // ==========================================================================
  'qg-exchange': {
    plies: {
      6: {
        narracion:
          'Con 4.cxd5 exd5 fijas de inmediato la célebre estructura de Carlsbad. Abres la columna c para tus torres, dejas al alfil negro de c8 encerrado y creas un objetivo estratégico claro a largo plazo: el peón de c6.',
        visualArrows: [
          { from: 'c4', to: 'd5', brush: 'green' },
          { from: 'c1', to: 'g5', brush: 'blue' },
        ],
        visualSquares: [
          { square: 'c8', brush: 'red' },
          { square: 'd5', brush: 'yellow' },
        ],
      },
      8: {
        narracion:
          'El orden maestro que nunca debes invertir: sacas 5.Ag5 ANTES de jugar e3! Así tu alfil de casillas oscuras queda fuera de la cadena clavando al caballo de f6 contra la dama negra.',
        realThreat: 'Clava el caballo de f6 contra la dama de d8.',
        visualArrows: [
          { from: 'c1', to: 'g5', brush: 'green' },
          { from: 'g5', to: 'd8', brush: 'red' },
        ],
        visualSquares: [{ square: 'f6', brush: 'red' }],
      },
      9: {
        narracion:
          'Las Negras rompen la clavada con 5...Ae7. ¡Ojo! El caballo de f6 ya NO está clavado, así que el peón de d5 ya está defendido de verdad.',
        visualArrows: [{ from: 'f8', to: 'e7', brush: 'yellow' }],
        sidelines: [
          {
            id: 'qg-exchange-elephant-trap',
            kind: 'rival_alt',
            title: 'La Trampa del Elefante (5...Cbd7): ¡el peón de d5 está envenenado!',
            deviator: 'b',
            triggerSan: 'Nbd7',
            replacesMainPly: true,
            verdict: 'trampa',
            whyTempting:
              'La celada más famosa del Gambito de Dama: las Negras desarrollan 5...Cbd7 dejando "gratis" el peón de d5 para que piques con 6.Cxd5?? Cxd5! 7.Axd8 Ab4+! 8.Dd2 Axd2+ 9.Rxd2 Rxd8 perdiendo pieza limpia.',
            steps: [
              {
                san: 'e3',
                explanation:
                  '¡No muerdas d5! Ignoras la trampa con 6.e3 reforzando el centro y abriendo camino a Ad3 con posición excelente.',
                arrows: [
                  { from: 'e2', to: 'e3', brush: 'green' },
                  { from: 'f1', to: 'd3', brush: 'blue' },
                ],
                highlightSquares: [
                  { square: 'e3', brush: 'green' },
                  { square: 'd5', brush: 'yellow' },
                ],
              },
              {
                san: 'c6',
                explanation:
                  'Sin haber caído en el truco, las Negras deben defender d5 de verdad con 6...c6.',
                arrows: [{ from: 'c7', to: 'c6', brush: 'yellow' }],
              },
              {
                san: 'Bd3',
                explanation:
                  'Colocas el alfil en su diagonal reina apuntando a h7, listos para Dc2, Cf3 y el ataque de minorías b4-b5.',
                arrows: [
                  { from: 'f1', to: 'd3', brush: 'green' },
                  { from: 'd3', to: 'h7', brush: 'blue' },
                ],
                highlightSquares: [{ square: 'd3', brush: 'green' }],
              },
            ],
            memoryRule:
              'Ante 4.cxd5 exd5 5.Ag5 Cbd7, JAMÁS comas 6.Cxd5?? (Trampa del Elefante: ...Cxd5! Axd8 Ab4+! pierde pieza): juega tranquilo 6.e3.',
          },
        ],
      },
      10: {
        narracion:
          'Solo ahora que Ag5 ya está fuera cierras con 6.e3: proteges d4 y abres la diagonal al alfil de f1 hacia d3.',
        visualArrows: [
          { from: 'e2', to: 'e3', brush: 'green' },
          { from: 'f1', to: 'd3', brush: 'blue' },
        ],
        sidelines: [
          {
            id: 'qg-exchange-avoid-nxd5',
            kind: 'trap_avoid',
            title: 'Nunca comas 6.Cxd5?? tras 5...Ae7 (pierde caballo limpio)',
            deviator: 'w',
            triggerSan: 'Nxd5',
            replacesMainPly: true,
            verdict: 'trampa',
            whyTempting:
              'En partidas rápidas es frecuente olvidar que 5...Ae7 ya desclavó al caballo de f6 y regalar el caballo creyendo que el peón de d5 estaba colgado.',
            steps: [
              {
                san: 'Nxd5',
                explanation:
                  'El caballo de f6 ya no estaba clavado a la dama: se come tu caballo limpiamente.',
                arrows: [{ from: 'f6', to: 'd5', brush: 'red' }],
                highlightSquares: [{ square: 'd5', brush: 'red' }],
              },
              {
                san: 'Bxe7',
                explanation:
                  'Aunque cambies el alfil de e7, no recuperas la pieza.',
                arrows: [{ from: 'g5', to: 'e7', brush: 'yellow' }],
              },
              {
                san: 'Qxe7',
                explanation:
                  'Las Negras quedan con un caballo limpio de ventaja desde la jugada 7.',
                arrows: [{ from: 'd8', to: 'e7', brush: 'red' }],
                highlightSquares: [{ square: 'd5', brush: 'red' }],
              },
            ],
            memoryRule:
              'Antes de capturar un peón basado en una clavada, comprueba siempre si ...Ae7 o un jaque intermedio (...Ab4+) ya la rompieron.',
          },
        ],
      },
      14: {
        narracion:
          '8.Dc2 es la jugada posicional de libro en la Variante del Cambio: formas la batería Ad3-Dc2 hacia h7 y, sobre todo, impides que las Negras liberen su alfil malo con ...Af5.',
        visualArrows: [
          { from: 'd1', to: 'c2', brush: 'green' },
          { from: 'c2', to: 'f5', brush: 'blue' },
          { from: 'c2', to: 'h7', brush: 'blue' },
        ],
        visualSquares: [
          { square: 'f5', brush: 'blue' },
          { square: 'h7', brush: 'red' },
        ],
      },
      15: {
        narracion:
          'Las Negras enrocan para proteger el rey y preparar la clásica maniobra de liberación ...Te8, ...Cf8 y ...Cg6/Ce6.',
        visualArrows: [{ from: 'e8', to: 'g8', brush: 'yellow' }],
        sidelines: [
          {
            id: 'qg-exchange-ne4-blunder',
            kind: 'trap_punish',
            title: 'Saltar impaciente con 8...Ce4? pierde un peón limpio',
            deviator: 'b',
            triggerSan: 'Ne4',
            replacesMainPly: true,
            verdict: 'mala',
            whyTempting:
              'Muchos rivales buscan simplificar piezas con 8...Ce4 antes de enrocar, pero no cuentan bien los defensores de e4 frente a tu batería Dc2-Ad3-Cc3.',
            steps: [
              {
                san: 'Bxe7',
                explanation:
                  'Primero eliminas el alfil que defendía el caballo de e4.',
                arrows: [{ from: 'g5', to: 'e7', brush: 'green' }],
              },
              {
                san: 'Qxe7',
                explanation:
                  'La dama recaptura, pero e4 solo tiene ahora dos defensores (d5 y De7) frente a tus tres atacantes (Cc3, Ad3 y Dc2).',
                arrows: [{ from: 'd8', to: 'e7', brush: 'yellow' }],
              },
              {
                san: 'Nxe4',
                explanation:
                  'Eliminas el caballo y ganas el peón central limpio.',
                arrows: [{ from: 'c3', to: 'e4', brush: 'green' }],
              },
              {
                san: 'dxe4',
                explanation:
                  'Tras 11.Axe4 ganas un peón central limpio y amenazas c6 y h7.',
                arrows: [{ from: 'd3', to: 'e4', brush: 'green' }],
                highlightSquares: [{ square: 'e4', brush: 'green' }],
              },
            ],
            memoryRule:
              'Con Dc2, Ad3 y Cc3 vigilando e4, si el rival salta ...Ce4 antes de defenderlo con ...f5, cambia en e7 y cobra el peón con Cxe4 y Axe4.',
          },
        ],
      },
      16: {
        narracion:
          'Con 9.Cf3 completas el desarrollo de las piezas menores; tras O-O elegirás el momento ideal para lanzar el ataque de minorías Tab1 + b4-b5 contra la cadena negra c6-d5.',
        visualArrows: [
          { from: 'g1', to: 'f3', brush: 'green' },
          { from: 'b2', to: 'b4', brush: 'blue' },
        ],
        visualSquares: [{ square: 'c6', brush: 'red' }],
      },
    },
    planVisuals: {
      structureZones: [
        { square: 'a2', tone: 'green' },
        { square: 'b2', tone: 'green' },
        { square: 'd4', tone: 'green' },
        { square: 'c6', tone: 'red' },
        { square: 'd5', tone: 'yellow' },
        { square: 'e4', tone: 'blue' },
      ],
      structureHighlights: [
        { square: 'c6', brush: 'red' },
        { square: 'b2', brush: 'green' },
        { square: 'd4', brush: 'green' },
      ],
      structureArrows: [
        { from: 'b2', to: 'b4', brush: 'green' },
        { from: 'a1', to: 'b1', brush: 'blue' },
      ],
      whiteArrows: [
        { from: 'a1', to: 'b1', brush: 'green' },
        { from: 'b2', to: 'b4', brush: 'green' },
        { from: 'd3', to: 'h7', brush: 'blue' },
      ],
      whiteZones: [
        { square: 'b5', tone: 'green' },
        { square: 'c6', tone: 'red' },
      ],
      blackArrows: [
        { from: 'd7', to: 'f8', brush: 'yellow' },
        { from: 'f6', to: 'e4', brush: 'yellow' },
      ],
      blackZones: [
        { square: 'e4', tone: 'yellow' },
        { square: 'f5', tone: 'yellow' },
      ],
      linkedPawnStructureLabel: 'Estructura Carlsbad — Ataque de minorías b4-b5 sobre c6',
      rememberSummary:
        'Saca Ag5 ANTES de e3, evita la Trampa del Elefante (no comas en d5), impide ...Af5 con Dc2 y lanza el ataque de minorías Tab1-b4-b5 contra c6.',
    },
  },

  // ==========================================================================
  // 3. DEFENSA ORTODOXA (qg-orthodox)
  // 1.d4 d5 2.c4 e6 3.Nc3 Nf6 4.Bg5 Be7 5.e3 O-O 6.Nf3 Nbd7
  // 7.Rc1 c6 8.Bd3 dxc4 9.Bxc4 Nd5
  // ==========================================================================
  'qg-orthodox': {
    plies: {
      6: {
        narracion:
          '4.Ag5 aplica la clavada clásica antes de jugar e3: atas al caballo de f6 contra la dama y restas apoyo al peón de d5 sin haber cerrado todavía tu diagonal de casillas oscuras.',
        realThreat: 'Clava el caballo de f6 contra la dama negra en d8.',
        visualArrows: [
          { from: 'c1', to: 'g5', brush: 'green' },
          { from: 'g5', to: 'd8', brush: 'red' },
        ],
        visualSquares: [{ square: 'f6', brush: 'red' }],
      },
      7: {
        narracion:
          'La respuesta ortodoxa clásica 4...Ae7: desclava el caballo y prepara el enroque rápido, aceptando temporalmente una posición algo comprimida.',
        visualArrows: [{ from: 'f8', to: 'e7', brush: 'yellow' }],
        sidelines: [
          {
            id: 'qg-orthodox-cambridge-springs',
            kind: 'rival_alt',
            title: 'Defensa Cambridge Springs (4...Cbd7 y ...Da5)',
            deviator: 'b',
            triggerSan: 'Nbd7',
            replacesMainPly: true,
            verdict: 'buena',
            whyTempting:
              'Un arma temible en clubes: las Negras posponen ...Ae7 para jugar ...c6 y ...Da5 clavando tu caballo de c3. Si juegas 7.Ad3? en automático, pierdes pieza tras 7...dxc4 8.Axc4 Ce4!.',
            steps: [
              {
                san: 'e3',
                explanation:
                  'Sigues tu desarrollo natural abriendo el alfil de f1, pero manteniendo alerta máxima sobre la clavada ...Da5.',
                arrows: [{ from: 'e2', to: 'e3', brush: 'green' }],
              },
              {
                san: 'c6',
                explanation:
                  'Sostiene d5 y despeja la diagonal d8-a5 para el golpe característico ...Da5.',
                arrows: [
                  { from: 'c7', to: 'c6', brush: 'yellow' },
                  { from: 'd8', to: 'a5', brush: 'red' },
                ],
                highlightSquares: [{ square: 'a5', brush: 'red' }],
              },
              {
                san: 'Nf3',
                explanation:
                  'Desarrollas el caballo listo para desclavar y neutralizar la trampa en la jugada siguiente.',
                arrows: [{ from: 'g1', to: 'f3', brush: 'green' }],
              },
              {
                san: 'Qa5',
                explanation:
                  '¡La Cambridge Springs! Ahora NUNCA juegues 7.Ad3? (que cae en ...dxc4 y ...Ce4!): responde 7.Cd2! desclavando c3, defendiendo b3/e4 y desactivando la celada por completo.',
                arrows: [
                  { from: 'd8', to: 'a5', brush: 'red' },
                  { from: 'f3', to: 'd2', brush: 'green' },
                ],
                highlightSquares: [
                  { square: 'c3', brush: 'red' },
                  { square: 'd2', brush: 'green' },
                ],
              },
            ],
            memoryRule:
              'Contra la Cambridge Springs (...Cbd7, ...c6, ...Da5), nunca saques Ad3 en piloto automático: juega 7.Cd2! para neutralizar la clavada y frenar ...Ce4.',
          },
        ],
      },
      8: {
        narracion:
          'Con el alfil ya activo en g5, juegas 5.e3 asegurando tu centro y abriendo camino al alfil de casillas claras.',
        visualArrows: [{ from: 'e2', to: 'e3', brush: 'green' }],
        sidelines: [
          {
            id: 'qg-orthodox-avoid-nxd5',
            kind: 'trap_avoid',
            title: 'No caer en 5.Cxd5?? (Ae7 ya desclavó el caballo)',
            deviator: 'w',
            triggerSan: 'Nxd5',
            replacesMainPly: true,
            verdict: 'trampa',
            whyTempting:
              'Muchos jugadores ven dos atacantes sobre d5 (c4 y Cc3) y piensan que el caballo de f6 está clavado, pero 4...Ae7 rompió la clavada.',
            steps: [
              {
                san: 'Nxd5',
                explanation:
                  'El caballo de f6 captura libremente tu caballo en d5.',
                arrows: [{ from: 'f6', to: 'd5', brush: 'red' }],
                highlightSquares: [{ square: 'd5', brush: 'red' }],
              },
              {
                san: 'Bxe7',
                explanation:
                  'Cambiar alfiles no recupera la pieza perdida.',
                arrows: [{ from: 'g5', to: 'e7', brush: 'yellow' }],
              },
              {
                san: 'Qxe7',
                explanation:
                  'Quedas con pieza limpia de menos por un solo peón.',
                arrows: [{ from: 'd8', to: 'e7', brush: 'red' }],
              },
            ],
            memoryRule:
              'Una vez jugado 4...Ae7, el caballo de f6 está libre: nunca captures en d5 contando con una clavada que ya no existe.',
          },
        ],
      },
      11: {
        narracion:
          'Las Negras juegan 6...Cbd7 preparando la maniobra liberadora de Capablanca (...dxc4 y ...Cd5) sin debilitar d5 prematuramente.',
        visualArrows: [{ from: 'b8', to: 'd7', brush: 'yellow' }],
        sidelines: [
          {
            id: 'qg-orthodox-c5-blunder',
            kind: 'trap_punish',
            title: 'Romper demasiado pronto con 6...c5? pierde el peón de d5',
            deviator: 'b',
            triggerSan: 'c5',
            replacesMainPly: true,
            verdict: 'trampa',
            whyTempting:
              'Las Negras intentan liberarse ya sin preparar ...c6 ni ...Cbd7, pero al cambiar ambos peones centrales dejas sobrecargado el punto d5.',
            steps: [
              {
                san: 'dxc5',
                explanation:
                  'Primero desvías al alfil negro de e7 para que deje de proteger al caballo de f6.',
                arrows: [{ from: 'd4', to: 'c5', brush: 'green' }],
                highlightSquares: [{ square: 'c5', brush: 'green' }],
              },
              {
                san: 'Bxc5',
                explanation:
                  'Al recapturar en c5, el alfil abandona e7 y vuelve a activar tu clavada sobre f6.',
                arrows: [
                  { from: 'e7', to: 'c5', brush: 'yellow' },
                  { from: 'g5', to: 'd8', brush: 'red' },
                ],
              },
              {
                san: 'cxd5',
                explanation:
                  'Ahora capturas en d5: tras 8...exd5 9.Axf6 Dxf6 10.Dxd5 ganas un peón central limpio con mejor posición.',
                arrows: [
                  { from: 'c4', to: 'd5', brush: 'green' },
                  { from: 'g5', to: 'f6', brush: 'blue' },
                ],
                highlightSquares: [{ square: 'd5', brush: 'green' }],
              },
              {
                san: 'exd5',
                explanation:
                  'Ahora 9.Axf6 Dxf6 10.Dxd5 cobra el peón central limpio porque el caballo de f6 era su único defensor sano.',
                arrows: [
                  { from: 'g5', to: 'f6', brush: 'green' },
                  { from: 'd1', to: 'd5', brush: 'blue' },
                ],
                highlightSquares: [{ square: 'd5', brush: 'red' }],
              },
            ],
            memoryRule:
              'Si en la Ortodoxa el rival juega ...c5 antes de ...Cbd7, desvía su alfil con dxc5! y luego cobra d5 con cxd5 + Axf6.',
          },
        ],
      },
      12: {
        narracion:
          '¡Pura lucha por los tiempos! 7.Tc1 es la sutil jugada de espera de los campeonatos del mundo: activas la torre en la columna c y NO mueves aún tu alfil de f1, esperando que las Negras coman ...dxc4 para recapturar de una sola vez sin perder un tiempo.',
        visualArrows: [
          { from: 'a1', to: 'c1', brush: 'green' },
          { from: 'c1', to: 'c6', brush: 'blue' },
        ],
        visualSquares: [
          { square: 'c1', brush: 'green' },
          { square: 'f1', brush: 'blue' },
        ],
      },
      14: {
        narracion:
          'Como las Negras jugaron la espera 7...c6, ahora sí desarrollas 8.Ad3 aceptando perder el tiempo ante ...dxc4 porque 7...c6 ya quitó a las Negras la opción de jugar ...c5 en un solo paso.',
        visualArrows: [
          { from: 'f1', to: 'd3', brush: 'green' },
          { from: 'd3', to: 'h7', brush: 'blue' },
        ],
      },
      15: {
        narracion:
          'Las Negras cobran por fin el tiempo sobre tu alfil con 8...dxc4 para lanzar la maniobra simplificadora 9...Cd5.',
        visualArrows: [{ from: 'd5', to: 'c4', brush: 'yellow' }],
        sidelines: [
          {
            id: 'qg-orthodox-ne4-tactic',
            kind: 'trap_punish',
            title: 'Saltar 8...Ce4? sin comer antes en c4 regala un peón',
            deviator: 'b',
            triggerSan: 'Ne4',
            replacesMainPly: true,
            verdict: 'mala',
            whyTempting:
              'Parece un intento activo de cambiar piezas menores, pero sin abrir el centro primero tu alfil de d3 y caballo de c3 controlan e4 con mayoría.',
            steps: [
              {
                san: 'Bxe7',
                explanation:
                  'Eliminas el alfil defensor de e4.',
                arrows: [{ from: 'g5', to: 'e7', brush: 'green' }],
              },
              {
                san: 'Qxe7',
                explanation:
                  'La dama recaptura, pero el caballo de e4 queda sin soporte suficiente.',
                arrows: [{ from: 'd8', to: 'e7', brush: 'yellow' }],
              },
              {
                san: 'Nxe4',
                explanation:
                  'Eliminas el caballo ganando un peón central limpio.',
                arrows: [{ from: 'c3', to: 'e4', brush: 'green' }],
              },
              {
                san: 'dxe4',
                explanation:
                  'Tras 11.Axe4 tienes peón central limpio de ventaja, pareja sana y presión directa sobre c6.',
                arrows: [{ from: 'd3', to: 'e4', brush: 'green' }],
                highlightSquares: [{ square: 'e4', brush: 'green' }],
              },
            ],
            memoryRule:
              'En la Ortodoxa, ...Ce4 solo funciona si antes simplificaron o si e4 está defendido; sin eso, Axe7 + Cxe4 + Axe4 gana un peón limpio.',
          },
        ],
      },
      16: {
        narracion:
          '9.Axc4 activa tu alfil en la gran diagonal a2-g8 mirando a f7 y prepara O-O seguido de la ruptura central e4.',
        visualArrows: [
          { from: 'd3', to: 'c4', brush: 'green' },
          { from: 'c4', to: 'f7', brush: 'blue' },
        ],
        visualSquares: [{ square: 'c4', brush: 'green' }],
      },
    },
    planVisuals: {
      structureZones: [
        { square: 'd4', tone: 'green' },
        { square: 'e3', tone: 'green' },
        { square: 'e4', tone: 'blue' },
        { square: 'c6', tone: 'yellow' },
        { square: 'e6', tone: 'yellow' },
      ],
      structureHighlights: [
        { square: 'd4', brush: 'green' },
        { square: 'e4', brush: 'blue' },
        { square: 'c8', brush: 'red' },
      ],
      structureArrows: [
        { from: 'e3', to: 'e4', brush: 'green' },
        { from: 'c1', to: 'c6', brush: 'blue' },
      ],
      whiteArrows: [
        { from: 'g5', to: 'e7', brush: 'green' },
        { from: 'e1', to: 'g1', brush: 'blue' },
        { from: 'e3', to: 'e4', brush: 'green' },
      ],
      whiteZones: [
        { square: 'e4', tone: 'green' },
        { square: 'c6', tone: 'blue' },
      ],
      blackArrows: [
        { from: 'd5', to: 'c3', brush: 'yellow' },
        { from: 'e6', to: 'e5', brush: 'red' },
      ],
      blackZones: [
        { square: 'e5', tone: 'red' },
        { square: 'c5', tone: 'yellow' },
      ],
      linkedPawnStructureLabel: 'Ortodoxa de Capablanca — Ventaja de espacio blanca vs ...c5/...e5',
      rememberSummary:
        'Retrasa Ad3 con 7.Tc1 para ganar la lucha de tiempos; vigila siempre la Cambridge Springs (...Da5 -> Cd2!) y tras 9...Cd5 busca conservar iniciativa con Axe7, O-O y e4.',
    },
  },

  // ==========================================================================
  // 4. CONTRA DEFENSA ESLAVA (qg-slav)
  // 1.d4 d5 2.c4 c6 3.Nf3 Nf6 4.Nc3 dxc4 5.a4 Bf5 6.e3 e6 7.Bxc4 Bb4 8.O-O O-O 9.Qe2 Nbd7
  // ==========================================================================
  'qg-slav': {
    plies: {
      3: {
        narracion:
          'La rocosa Defensa Eslava (2...c6): las Negras sostienen d5 sin encerrar a su alfil de casillas claras (que sueña con salir a f5) y, ojo, ahora c6 SÍ podría respaldar un futuro ...b5 si les dejas.',
        visualArrows: [
          { from: 'c7', to: 'c6', brush: 'yellow' },
          { from: 'c8', to: 'f5', brush: 'blue' },
        ],
        visualSquares: [
          { square: 'd5', brush: 'yellow' },
          { square: 'b5', brush: 'red' },
        ],
      },
      8: {
        narracion:
          '¡Profilaxis obligatoria 5.a4!! A diferencia del Gambito de Dama Aceptado, en la Eslava el peón de c6 ya defiende b5; si no juegas 5.a4 ahora mismo, las Negras consolidan el peón extra con 5...b5!.',
        realThreat: 'Frena de raíz 5...b5 y garantiza recuperar c4 sin contrajuego negro.',
        visualArrows: [
          { from: 'a2', to: 'a4', brush: 'green' },
          { from: 'a4', to: 'b5', brush: 'blue' },
        ],
        visualSquares: [
          { square: 'b5', brush: 'green' },
          { square: 'b4', brush: 'yellow' },
        ],
        sidelines: [
          {
            id: 'qg-slav-avoid-e3-b5',
            kind: 'trap_avoid',
            title: 'Olvidar 5.a4 y jugar 5.e3? permite a las Negras retener el peón',
            deviator: 'w',
            triggerSan: 'e3',
            replacesMainPly: true,
            verdict: 'mala',
            whyTempting:
              'Quien juega el Aceptado suele hacer 5.e3 por costumbre pensando que ...b5? pierde por a4, pero en la Eslava el peón de c6 ya sostiene b5 y el caballo de c3 estorba.',
            steps: [
              {
                san: 'b5',
                explanation:
                  '¡Ahora ...b5 SÍ funciona! El peón de c6 protege b5 y además el avance amenaza expulsar tu caballo de c3 con ...b4.',
                arrows: [
                  { from: 'b7', to: 'b5', brush: 'red' },
                  { from: 'b5', to: 'c4', brush: 'red' },
                ],
                highlightSquares: [
                  { square: 'b5', brush: 'red' },
                  { square: 'c4', brush: 'red' },
                ],
              },
              {
                san: 'a4',
                explanation:
                  'Intentar minar b5 tarde ya no sirve porque las Negras simplemente avanzan ganando un tiempo sobre tu caballo.',
                arrows: [{ from: 'a2', to: 'a4', brush: 'yellow' }],
              },
              {
                san: 'b4',
                explanation:
                  'Tu caballo debe retirarse humillado a a2 (7.Ca2) y las Negras se quedan con un peón sólido de más.',
                arrows: [
                  { from: 'b5', to: 'b4', brush: 'red' },
                  { from: 'b4', to: 'c3', brush: 'red' },
                ],
                highlightSquares: [{ square: 'c3', brush: 'red' }],
              },
            ],
            memoryRule:
              'En la Eslava tras 4...dxc4, juega SIEMPRE 5.a4! antes de e3: si te olvidas, 5...b5! y 6...b4 te dejan con un peón de menos.',
          },
        ],
      },
      9: {
        narracion:
          'Las Negras cumplen el sueño de la Eslava: sacan el alfil a f5 ANTES de cerrar con ...e6, controlando e4 para dificultar tu expansión central.',
        visualArrows: [
          { from: 'c8', to: 'f5', brush: 'yellow' },
          { from: 'f5', to: 'e4', brush: 'red' },
        ],
        sidelines: [
          {
            id: 'qg-slav-bg4-ne5',
            kind: 'trap_punish',
            title: 'Clavar prematuramente con 5...Ag4? deja al alfil atrapado',
            deviator: 'b',
            triggerSan: 'Bg4',
            replacesMainPly: true,
            verdict: 'mala',
            whyTempting:
              'Algunos jugadores de Eslava sacan el alfil hasta g4 en vez de f5 para clavar Cf3, olvidando que el caballo salta con fuerza a e5 atacando f7 y el alfil.',
            steps: [
              {
                san: 'Ne5',
                explanation:
                  '¡Salto inmediato! Atacas al alfil de g4, amenazas Cxc4 y f3-e4 con iniciativa arrolladora.',
                arrows: [
                  { from: 'f3', to: 'e5', brush: 'green' },
                  { from: 'e5', to: 'g4', brush: 'red' },
                  { from: 'e5', to: 'c4', brush: 'blue' },
                ],
                highlightSquares: [{ square: 'g4', brush: 'red' }],
              },
              {
                san: 'Bh5',
                explanation:
                  'El alfil huye a h5, pero queda al borde del abismo sin casillas de escape cómodas.',
                arrows: [{ from: 'g4', to: 'h5', brush: 'yellow' }],
              },
              {
                san: 'g4',
                explanation:
                  '¡Empujas g4 y h4! El alfil queda relegado a g6 y bajo ataque directo mientras tú recuperas c4 con ventaja aplastante.',
                arrows: [
                  { from: 'g2', to: 'g4', brush: 'green' },
                  { from: 'g4', to: 'h5', brush: 'red' },
                ],
                highlightSquares: [{ square: 'h5', brush: 'red' }],
              },
              {
                san: 'Bg6',
                explanation:
                  'Tras 8.h4 las Negras sufren un ataque brutal en el flanco de rey solo por sacar el alfil a g4 en vez de f5.',
                arrows: [{ from: 'h2', to: 'h4', brush: 'green' }],
              },
            ],
            memoryRule:
              'Si contra 5.a4 en la Eslava el rival saca 5...Ag4? en vez de 5...Af5, castiga inmediatamente con 6.Ce5! y g4-h4.',
          },
        ],
      },
      11: {
        narracion:
          'Con el alfil ya fuera en f5, las Negras cierran sólidamente con 6...e6 abriendo camino a ...Ab4 (aprovechando que 5.a4 dejó b4 sin peón defensor).',
        visualArrows: [
          { from: 'e7', to: 'e6', brush: 'yellow' },
          { from: 'f8', to: 'b4', brush: 'blue' },
        ],
        sidelines: [
          {
            id: 'qg-slav-nd5-e4',
            kind: 'trap_punish',
            title: 'Saltar 6...Cd5? permite tomar todo el centro con e4!',
            deviator: 'b',
            triggerSan: 'Nd5',
            replacesMainPly: true,
            verdict: 'imprecisa',
            whyTempting:
              'Las Negras intentan invadir la casilla b4 enseguida con ...Cd5-b4, pero descuidan el control de e4.',
            steps: [
              {
                san: 'Bxc4',
                explanation:
                  'Recuperas c4 tranquilamente amenazando ya dominar todo el centro.',
                arrows: [{ from: 'f1', to: 'c4', brush: 'green' }],
              },
              {
                san: 'Nb4',
                explanation:
                  'Las Negras amenazan el doble ...Cc2+, pero tú ganas un tiempo enorme en el centro.',
                arrows: [
                  { from: 'd5', to: 'b4', brush: 'yellow' },
                  { from: 'b4', to: 'c2', brush: 'red' },
                ],
              },
              {
                san: 'e4',
                explanation:
                  '¡Golpe central con ganancia de tiempo sobre el alfil de f5! Tras ...Ag6 y O-O tu centro d4-e4 aplasta el intento negro.',
                arrows: [
                  { from: 'e3', to: 'e4', brush: 'green' },
                  { from: 'e4', to: 'f5', brush: 'red' },
                ],
                highlightSquares: [
                  { square: 'd4', brush: 'green' },
                  { square: 'e4', brush: 'green' },
                ],
              },
            ],
            memoryRule:
              'Si el rival quita su caballo de f6 con ...Cd5 antes de ...e6, recupera Axc4 y dispara e4! ganando tiempo sobre el alfil de f5.',
          },
        ],
      },
      14: {
        narracion:
          '8.O-O pone tu rey a salvo y desclava de rebote tu caballo de c3: ¡el recurso más elegante contra ...Ab4 es simplemente enrocar!',
        visualArrows: [{ from: 'e1', to: 'g1', brush: 'green' }],
        visualSquares: [{ square: 'c3', brush: 'green' }],
      },
      16: {
        narracion:
          '9.De2 es el motor de la Variante Holandesa contra la Eslava: apoya directamente la ruptura central 10.e4 (ganando un tiempo sobre Af5) y despeja d1 para tu torre.',
        realThreat: 'Prepara 10.e4 ganando espacio central y empujando atrás al alfil negro de f5.',
        visualArrows: [
          { from: 'd1', to: 'e2', brush: 'green' },
          { from: 'e3', to: 'e4', brush: 'blue' },
        ],
        visualSquares: [
          { square: 'e4', brush: 'blue' },
          { square: 'f5', brush: 'yellow' },
        ],
      },
    },
    planVisuals: {
      structureZones: [
        { square: 'a4', tone: 'green' },
        { square: 'd4', tone: 'green' },
        { square: 'e3', tone: 'green' },
        { square: 'e4', tone: 'blue' },
        { square: 'c6', tone: 'yellow' },
        { square: 'e6', tone: 'yellow' },
      ],
      structureHighlights: [
        { square: 'd4', brush: 'green' },
        { square: 'e4', brush: 'blue' },
        { square: 'b4', brush: 'yellow' },
      ],
      structureArrows: [
        { from: 'e3', to: 'e4', brush: 'green' },
        { from: 'f1', to: 'd1', brush: 'blue' },
      ],
      whiteArrows: [
        { from: 'e3', to: 'e4', brush: 'green' },
        { from: 'f1', to: 'd1', brush: 'blue' },
        { from: 'f3', to: 'e5', brush: 'blue' },
      ],
      whiteZones: [
        { square: 'e4', tone: 'green' },
        { square: 'e5', tone: 'blue' },
      ],
      blackArrows: [
        { from: 'f5', to: 'g6', brush: 'yellow' },
        { from: 'c6', to: 'c5', brush: 'red' },
      ],
      blackZones: [
        { square: 'c5', tone: 'red' },
        { square: 'g6', tone: 'yellow' },
      ],
      linkedPawnStructureLabel: 'Eslava Principal — Centro móvil blanco e4 vs solidez ...Af5/...Ab4',
      rememberSummary:
        'Contra la Eslava 4...dxc4 juega SIEMPRE 5.a4! frenando ...b5, recupera con e3-Axc4, desclávate con O-O y prepara 10.e4 con De2 y Td1.',
    },
  },

  // ==========================================================================
  // 5. VARIANTE TARTAKOWER (qg-tartakower)
  // 1.d4 d5 2.c4 e6 3.Nc3 Nf6 4.Bg5 Be7 5.e3 O-O 6.Nf3 h6 7.Bh4 b6
  // 8.cxd5 Nxd5 9.Bxe7 Qxe7
  // ==========================================================================
  'qg-tartakower': {
    plies: {
      11: {
        narracion:
          'Con 6...h6 las Negras hacen la pregunta al alfil antes de lanzar su fianchetto ...b6. Quieren apartarlo de g5 para luego romper la clavada o simplificar sin molestias.',
        visualArrows: [
          { from: 'h7', to: 'h6', brush: 'yellow' },
          { from: 'h6', to: 'g5', brush: 'red' },
        ],
        sidelines: [
          {
            id: 'qg-tartakower-early-ne4',
            kind: 'trap_punish',
            title: 'Saltar 6...Ce4? sin ...h6 previo te regala centro y estructura',
            deviator: 'b',
            triggerSan: 'Ne4',
            replacesMainPly: true,
            verdict: 'imprecisa',
            whyTempting:
              'Las Negras intentan copiar la Defensa Lasker una jugada antes (sin ...h6), pero tras los cambios quedas con mayoría central y presión directa sobre d5.',
            steps: [
              {
                san: 'Bxe7',
                explanation:
                  'Cambias los alfiles de casillas oscuras de inmediato.',
                arrows: [{ from: 'g5', to: 'e7', brush: 'green' }],
              },
              {
                san: 'Qxe7',
                explanation:
                  'La dama recaptura manteniendo el caballo en e4.',
                arrows: [{ from: 'd8', to: 'e7', brush: 'yellow' }],
              },
              {
                san: 'cxd5',
                explanation:
                  '¡Golpe exacto! Antes de permitir ...c6, abres el centro obligando a las Negras a definir en c3 o ceder un peón.',
                arrows: [{ from: 'c4', to: 'd5', brush: 'green' }],
                highlightSquares: [{ square: 'd5', brush: 'green' }],
              },
              {
                san: 'Nxc3',
                explanation:
                  'Tras 9.bxc3 exd5 10.Db3! atacas d5 y controlas todo el centro con una columna b semiabierta excelente.',
                arrows: [
                  { from: 'b2', to: 'c3', brush: 'green' },
                  { from: 'd1', to: 'b3', brush: 'blue' },
                ],
              },
            ],
            memoryRule:
              'Si el rival intenta 6...Ce4 antes de 6...h6, castiga con 7.Axe7 Dxe7 8.cxd5! fortaleciendo tu centro con bxc3.',
          },
        ],
      },
      12: {
        narracion:
          '7.Ah4 mantiene viva la clavada sobre f6 sin ceder gratis tu pareja de alfiles. Nunca regales el alfil en f6 sin una razón táctica concreta.',
        visualArrows: [
          { from: 'g5', to: 'h4', brush: 'green' },
          { from: 'h4', to: 'd8', brush: 'blue' },
        ],
        sidelines: [
          {
            id: 'qg-tartakower-avoid-bxf6',
            kind: 'trap_avoid',
            title: 'No regalar la pareja de alfiles con 7.Axf6?',
            deviator: 'w',
            triggerSan: 'Bxf6',
            replacesMainPly: true,
            verdict: 'imprecisa',
            whyTempting:
              'Parece cómodo simplificar y quitar tensión, pero entregas tu alfil de casillas oscuras por un caballo sin debilitar nada en el campo negro.',
            steps: [
              {
                san: 'Bxf6',
                explanation:
                  'Las Negras recapturan con el alfil ganando la pareja de alfiles y liberando su posición.',
                arrows: [{ from: 'e7', to: 'f6', brush: 'red' }],
                highlightSquares: [{ square: 'f6', brush: 'red' }],
              },
              {
                san: 'cxd5',
                explanation:
                  'Aunque intentes fijar una estructura Carlsbad, ya no tienes el alfil de casillas oscuras que la hacía peligrosa.',
                arrows: [{ from: 'c4', to: 'd5', brush: 'yellow' }],
              },
              {
                san: 'exd5',
                explanation:
                  'Las Negras desarrollan ...c6, ...Af5 y ...Cd7 con igualdad total y una pareja de alfiles muy superior.',
                arrows: [{ from: 'e6', to: 'd5', brush: 'red' }],
              },
            ],
            memoryRule:
              'Ante 6...h6 retira SIEMPRE 7.Ah4 manteniendo la clavada; nunca regales la pareja de alfiles con 7.Axf6?.',
          },
        ],
      },
      13: {
        narracion:
          'La jugada firma de la Tartakower (7...b6): las Negras resuelven de raíz el problema de su alfil de c8 sacándolo por b7, asumiendo el riesgo estratégico de dejar vulnerables las casillas claras y los futuros peones colgantes c5-d5.',
        visualArrows: [
          { from: 'b7', to: 'b6', brush: 'yellow' },
          { from: 'c8', to: 'b7', brush: 'yellow' },
        ],
        visualSquares: [{ square: 'c6', brush: 'blue' }],
        sidelines: [
          {
            id: 'qg-tartakower-lasker-defense',
            kind: 'rival_alt',
            title: 'Desvío clásico: Defensa Lasker (7...Ce4)',
            deviator: 'b',
            triggerSan: 'Ne4',
            replacesMainPly: true,
            verdict: 'buena',
            whyTempting:
              'La otra gran defensa de campeonato del mundo: Emanuel Lasker buscaba simplificar dos piezas menores de golpe para liberar la estrechez negra.',
            steps: [
              {
                san: 'Bxe7',
                explanation:
                  'Cambias en e7 manteniendo la precisión: si 8...Cxc3 9.Axd8 Cxd1 10.Txd1 Txd8 ganas un peón o ventaja de desarrollo.',
                arrows: [{ from: 'h4', to: 'e7', brush: 'green' }],
              },
              {
                san: 'Qxe7',
                explanation:
                  'Las Negras recapturan y esperan aliviar su posición cambiando caballos en c3.',
                arrows: [{ from: 'd8', to: 'e7', brush: 'yellow' }],
              },
              {
                san: 'Rc1',
                explanation:
                  '¡Jugada fina! No te apresuras a cambiar en d5; activas tu torre en la columna c y conservas la presión espacial con Ad3 y O-O.',
                arrows: [
                  { from: 'a1', to: 'c1', brush: 'green' },
                  { from: 'c1', to: 'c7', brush: 'blue' },
                ],
                highlightSquares: [{ square: 'c1', brush: 'green' }],
              },
            ],
            memoryRule:
              'Contra la Defensa Lasker (7...Ce4), responde 8.Axe7 Dxe7 9.Tc1! conservando la iniciativa en la columna c.',
          },
        ],
      },
      14: {
        narracion:
          '8.cxd5! es el test exacto de la Tartakower: al abrir la columna c justo cuando las Negras debilitaron c6 con ...b6, prácticamente las obligas a recapturar con caballo para no dejar c7 atrasado.',
        realThreat: 'Abre la columna c contra la estructura debilitada por 7...b6.',
        visualArrows: [
          { from: 'c4', to: 'd5', brush: 'green' },
          { from: 'a1', to: 'c1', brush: 'blue' },
        ],
        visualSquares: [{ square: 'c7', brush: 'red' }],
      },
      15: {
        narracion:
          'Las Negras recapturan con 8...Cxd5 para mantener la diagonal de su futuro alfil de b7 abierta y preparar ...c5.',
        visualArrows: [{ from: 'f6', to: 'd5', brush: 'yellow' }],
        sidelines: [
          {
            id: 'qg-tartakower-exd5-passive',
            kind: 'trap_punish',
            title: 'Recapturar 8...exd5? entierra al alfil de b7 y debilita c7',
            deviator: 'b',
            triggerSan: 'exd5',
            replacesMainPly: true,
            verdict: 'imprecisa',
            whyTempting:
              'Parece natural mantener un peón central en d5, pero tras 7...b6 ese peón bloquea la gran diagonal del futuro alfil de b7 y deja c7/c6 débiles.',
            steps: [
              {
                san: 'Bd3',
                explanation:
                  'Desarrollas el alfil a su casilla ideal apuntando a h7 y dejando paso al enroque.',
                arrows: [
                  { from: 'f1', to: 'd3', brush: 'green' },
                  { from: 'd3', to: 'h7', brush: 'blue' },
                ],
              },
              {
                san: 'Bb7',
                explanation:
                  'El alfil llega a b7, pero choca contra su propio peón de d5 como si mordiera granito.',
                arrows: [{ from: 'c8', to: 'b7', brush: 'yellow' }],
                highlightSquares: [{ square: 'd5', brush: 'red' }],
              },
              {
                san: 'O-O',
                explanation:
                  'Con Tc1 y Ce5 en el horizonte, el peón atrasado en c7 y el alfil encerrado en b7 dan a las Blancas una ventaja posicional duradera.',
                arrows: [
                  { from: 'e1', to: 'g1', brush: 'green' },
                  { from: 'a1', to: 'c1', brush: 'blue' },
                ],
                highlightSquares: [{ square: 'c7', brush: 'red' }],
              },
            ],
            memoryRule:
              'Si tras 7...b6 8.cxd5 el rival come 8...exd5?, sonríe: su alfil de b7 queda muerto contra d5 y tu torre en c1 aplastará c7.',
          },
        ],
      },
      16: {
        narracion:
          'Con 9.Axe7 Dxe7 eliminas al defensor de las casillas oscuras y preparas 10.Cxd5 exd5 11.Tc1 para someter a los futuros peones colgantes negros (c5-d5) a una presión estratégica clásica.',
        visualArrows: [
          { from: 'h4', to: 'e7', brush: 'green' },
          { from: 'c3', to: 'd5', brush: 'blue' },
        ],
        visualSquares: [{ square: 'c7', brush: 'red' }],
      },
    },
    planVisuals: {
      structureZones: [
        { square: 'd4', tone: 'green' },
        { square: 'e3', tone: 'green' },
        { square: 'c7', tone: 'red' },
        { square: 'b6', tone: 'yellow' },
        { square: 'c5', tone: 'blue' },
      ],
      structureHighlights: [
        { square: 'd5', brush: 'yellow' },
        { square: 'c7', brush: 'red' },
        { square: 'd4', brush: 'green' },
      ],
      structureArrows: [
        { from: 'c3', to: 'd5', brush: 'green' },
        { from: 'a1', to: 'c1', brush: 'blue' },
      ],
      whiteArrows: [
        { from: 'c3', to: 'd5', brush: 'green' },
        { from: 'a1', to: 'c1', brush: 'blue' },
        { from: 'f1', to: 'e2', brush: 'blue' },
      ],
      whiteZones: [
        { square: 'c7', tone: 'red' },
        { square: 'c5', tone: 'blue' },
      ],
      blackArrows: [
        { from: 'c8', to: 'b7', brush: 'yellow' },
        { from: 'c7', to: 'c5', brush: 'yellow' },
      ],
      blackZones: [
        { square: 'b7', tone: 'yellow' },
        { square: 'c5', tone: 'yellow' },
      ],
      linkedPawnStructureLabel: 'Tartakower — Batalla sobre la columna c y futuros peones colgantes c5-d5',
      rememberSummary:
        'Ante 6...h6 retira 7.Ah4 (nunca Axf6?); contra 7...b6 abre enseguida con 8.cxd5! y cambia en e7 y d5 para presionar c7 y los peones colgantes con Tc1.',
    },
  },

  // ==========================================================================
  // 6. DEFENSA TARRASCH (qg-tarrasch)
  // 1.d4 d5 2.c4 e6 3.Nc3 c5 4.cxd5 exd5 5.Nf3 Nc6 6.g3 Nf6
  // 7.Bg2 Be7 8.O-O O-O 9.Bg5 cxd4
  // ==========================================================================
  'qg-tarrasch': {
    plies: {
      5: {
        narracion:
          'La audaz Defensa Tarrasch (3...c5): las Negras golpean tu centro al instante buscando piezas muy activas, dispuestas a cargar con un peón de dama aislado en d5 durante toda la partida.',
        visualArrows: [
          { from: 'c7', to: 'c5', brush: 'yellow' },
          { from: 'c5', to: 'd4', brush: 'red' },
        ],
        visualSquares: [{ square: 'd5', brush: 'red' }],
      },
      6: {
        narracion:
          '4.cxd5 es la decisión estratégica exacta: fijas el peón de d5 negro para aislarlo en cuanto se cambie en d4 y preparas el sistema fianchetto de Akiba Rubinstein.',
        visualArrows: [{ from: 'c4', to: 'd5', brush: 'green' }],
        visualSquares: [{ square: 'd5', brush: 'red' }],
      },
      7: {
        narracion:
          'Las Negras deben recapturar 4...exd5 asumiendo el futuro peón aislado; intentar cambiar primero en d4 es un error grave.',
        visualArrows: [{ from: 'e6', to: 'd5', brush: 'yellow' }],
        sidelines: [
          {
            id: 'qg-tarrasch-cxd4-blunder',
            kind: 'trap_punish',
            title: 'Intercalar 4...cxd4?? pierde un peón central limpio',
            deviator: 'b',
            triggerSan: 'cxd4',
            replacesMainPly: true,
            verdict: 'trampa',
            whyTempting:
              'Muchos jugadores de club capturan en d4 pensando que tras 5.Dxd4 exd5 la posición es igual, pero olvidan que el caballo de g8 aún no ha salido a f6 para defender d5.',
            steps: [
              {
                san: 'Qxd4',
                explanation:
                  'Recapturas con la dama manteniendo el peón de d5 intacto y atacando a distancia.',
                arrows: [{ from: 'd1', to: 'd4', brush: 'green' }],
              },
              {
                san: 'Nc6',
                explanation:
                  'Si 5...exd5 6.Dxd5 ganas el peón en el acto; las Negras intentan echar tu dama primero con 5...Cc6.',
                arrows: [{ from: 'b8', to: 'c6', brush: 'yellow' }],
              },
              {
                san: 'Qd1',
                explanation:
                  'Retrocedes con sangre fría a d1 manteniendo la defensa sobre d5 y apuntando al futuro peón de d5 tras ...exd5.',
                arrows: [
                  { from: 'd4', to: 'd1', brush: 'green' },
                  { from: 'd1', to: 'd5', brush: 'blue' },
                ],
              },
              {
                san: 'exd5',
                explanation:
                  'Ahora 7.Dxd5! captura un peón central limpio con total tranquilidad porque Cf6 sigue en casa.',
                arrows: [{ from: 'd1', to: 'd5', brush: 'green' }],
                highlightSquares: [{ square: 'd5', brush: 'green' }],
              },
            ],
            memoryRule:
              'Si contra 4.cxd5 el rival intercala 4...cxd4??, come 5.Dxd4, retira a Dd1 ante ...Cc6 y cobra 7.Dxd5! con peón limpio de más.',
          },
        ],
      },
      10: {
        narracion:
          '¡El plan inmortal de Rubinstein (6.g3)! En lugar de e3 pasivo, fianchetas tu alfil en g2 para bombardear el futuro peón aislado negro de d5 a lo largo de toda la gran diagonal h1-a8.',
        visualArrows: [
          { from: 'g2', to: 'g3', brush: 'green' },
          { from: 'f1', to: 'g2', brush: 'blue' },
        ],
        visualSquares: [
          { square: 'g2', brush: 'blue' },
          { square: 'd5', brush: 'red' },
        ],
      },
      12: {
        narracion:
          '7.Ag2 instala el francotirador en la gran diagonal: cada pieza blanca futura (Ag5, Cd4, Tc1) girará en torno a inmovilizar y cazar ese peón de d5.',
        realThreat: 'Presiona a distancia el peón central negro de d5 a través de la gran diagonal.',
        visualArrows: [
          { from: 'f1', to: 'g2', brush: 'green' },
          { from: 'g2', to: 'd5', brush: 'red' },
        ],
        visualSquares: [{ square: 'd5', brush: 'red' }],
      },
      13: {
        narracion:
          'Las Negras preparan el enroque con 7...Ae7 para sostener d5 y buscar actividad de piezas antes del final.',
        visualArrows: [{ from: 'f8', to: 'e7', brush: 'yellow' }],
        sidelines: [
          {
            id: 'qg-tarrasch-c4-swedish',
            kind: 'trap_punish',
            title: 'Cerrar con 7...c4? (Tarrasch Sueca) cede el dominio central',
            deviator: 'b',
            triggerSan: 'c4',
            replacesMainPly: true,
            verdict: 'imprecisa',
            whyTempting:
              'Para evitar que les aísles el peón en d5, muchos rivales cierran con 7...c4?, pero abandonan toda presión sobre d4 y te regalan la casilla e5 y la ruptura e4.',
            steps: [
              {
                san: 'O-O',
                explanation:
                  'Enrocas con total calma: el peón de c4 ya no amenaza nada en el centro.',
                arrows: [{ from: 'e1', to: 'g1', brush: 'green' }],
              },
              {
                san: 'Be7',
                explanation:
                  'Las Negras intentan enrocar antes de que rompas el centro.',
                arrows: [{ from: 'f8', to: 'e7', brush: 'yellow' }],
              },
              {
                san: 'Ne5',
                explanation:
                  '¡Dominio total! Ocupas e5 destapando al alfil de g2 sobre d5 y preparando e4 o b3 para derrumbar la cadena negra.',
                arrows: [
                  { from: 'f3', to: 'e5', brush: 'green' },
                  { from: 'g2', to: 'd5', brush: 'red' },
                  { from: 'e2', to: 'e4', brush: 'blue' },
                ],
                highlightSquares: [
                  { square: 'e5', brush: 'green' },
                  { square: 'd5', brush: 'red' },
                ],
              },
            ],
            memoryRule:
              'Si en la Tarrasch el rival cierra con ...c4?, enroca y salta con Ce5! destapando Ag2 sobre d5 y preparando e4.',
          },
        ],
      },
      16: {
        narracion:
          '9.Ag5 lleva la presión sobre d5 al límite sin tocar todavía c5: amenazas Axf6 eliminando al defensor clave de d5, forzando prácticamente a las Negras a aceptar el peón aislado con 9...cxd4.',
        realThreat: 'Amenaza 10.dxc5 y 11.Axf6 debilitando fatalmente el peón de d5.',
        visualArrows: [
          { from: 'c1', to: 'g5', brush: 'green' },
          { from: 'g5', to: 'f6', brush: 'red' },
          { from: 'g2', to: 'd5', brush: 'red' },
        ],
        visualSquares: [
          { square: 'f6', brush: 'red' },
          { square: 'd5', brush: 'red' },
        ],
        sidelines: [
          {
            id: 'qg-tarrasch-avoid-early-dxc5',
            kind: 'trap_avoid',
            title: 'No capturar 9.dxc5? activando gratis el alfil negro',
            deviator: 'w',
            triggerSan: 'dxc5',
            replacesMainPly: true,
            verdict: 'imprecisa',
            whyTempting:
              'Parece bonito aislar ya el peón de d5 comiendo 9.dxc5?, pero le ahorras un tiempo al alfil negro de e7 y le permites librarse de su debilidad empujando ...d4!.',
            steps: [
              {
                san: 'Bxc5',
                explanation:
                  'El alfil negro llega a una diagonal activa en un solo tiempo, apuntando a f2.',
                arrows: [
                  { from: 'e7', to: 'c5', brush: 'red' },
                  { from: 'c5', to: 'f2', brush: 'red' },
                ],
              },
              {
                san: 'Bg5',
                explanation:
                  'Si juegas 10.Ag5 ahora, llegas un tiempo tarde para bloquear d4.',
                arrows: [{ from: 'c1', to: 'g5', brush: 'yellow' }],
              },
              {
                san: 'd4',
                explanation:
                  '¡Liberación total! Las Negras se sacuden el peón aislado ganando un tiempo sobre tu caballo de c3.',
                arrows: [
                  { from: 'd5', to: 'd4', brush: 'red' },
                  { from: 'd4', to: 'c3', brush: 'red' },
                ],
                highlightSquares: [{ square: 'd4', brush: 'red' }],
              },
            ],
            memoryRule:
              'En la Tarrasch nunca comas dxc5 antes de tiempo: juega 9.Ag5 manteniendo la tensión para que sean las Negras quienes coman ...cxd4 y tú bloquees d4 con Cxd4!.',
          },
        ],
      },
      17: {
        narracion:
          '9...cxd4 acepta por fin el peón de dama aislado en d5 porque defenderlo pasivamente con 9...Ae6? pierde el peón al instante.',
        visualArrows: [{ from: 'c5', to: 'd4', brush: 'yellow' }],
        sidelines: [
          {
            id: 'qg-tarrasch-be6-blunder',
            kind: 'trap_punish',
            title: 'Defender con 9...Ae6? pierde el peón de d5 en tres jugadas',
            deviator: 'b',
            triggerSan: 'Be6',
            replacesMainPly: true,
            verdict: 'trampa',
            whyTempting:
              'Una jugada súper natural para sobreproteger d5, pero ahora sí dxc5! seguido de Axf6 destruye al único sostén del peón central.',
            steps: [
              {
                san: 'dxc5',
                explanation:
                  '¡Ahora sí capturas en c5! Desvías el alfil de e7 para activar el golpe sobre f6.',
                arrows: [{ from: 'd4', to: 'c5', brush: 'green' }],
              },
              {
                san: 'Bxc5',
                explanation:
                  'Al recapturar, las Negras dejan al caballo de f6 sin el sostén del alfil.',
                arrows: [{ from: 'e7', to: 'c5', brush: 'yellow' }],
              },
              {
                san: 'Bxf6',
                explanation:
                  'Eliminas al principal defensor de d5 obligando a la dama negra a recapturar (o arruinar el enroque con ...gxf6).',
                arrows: [{ from: 'g5', to: 'f6', brush: 'green' }],
                highlightSquares: [{ square: 'f6', brush: 'green' }],
              },
              {
                san: 'Qxf6',
                explanation:
                  'Tras 12.Cxd5! cobras un peón central limpio atacando a la dama negra con ventaja ganadora.',
                arrows: [{ from: 'c3', to: 'd5', brush: 'green' }],
                highlightSquares: [
                  { square: 'd5', brush: 'green' },
                  { square: 'f6', brush: 'red' },
                ],
              },
            ],
            memoryRule:
              'Tras 9.Ag5 en la Tarrasch, si las Negras responden 9...Ae6? en vez de ...cxd4, castiga con 10.dxc5! Axc5 11.Axf6 Dxf6 12.Cxd5!.',
          },
        ],
      },
    },
    planVisuals: {
      structureZones: [
        { square: 'd5', tone: 'red' },
        { square: 'd4', tone: 'green' },
        { square: 'g2', tone: 'green' },
        { square: 'c5', tone: 'blue' },
      ],
      structureHighlights: [
        { square: 'd5', brush: 'red' },
        { square: 'd4', brush: 'green' },
        { square: 'g2', brush: 'green' },
      ],
      structureArrows: [
        { from: 'f3', to: 'd4', brush: 'green' },
        { from: 'g2', to: 'd5', brush: 'red' },
      ],
      whiteArrows: [
        { from: 'f3', to: 'd4', brush: 'green' },
        { from: 'g2', to: 'd5', brush: 'red' },
        { from: 'a1', to: 'c1', brush: 'blue' },
      ],
      whiteZones: [
        { square: 'd4', tone: 'green' },
        { square: 'd5', tone: 'red' },
      ],
      blackArrows: [
        { from: 'c8', to: 'e6', brush: 'yellow' },
        { from: 'd8', to: 'b6', brush: 'yellow' },
      ],
      blackZones: [
        { square: 'e4', tone: 'yellow' },
        { square: 'd5', tone: 'yellow' },
      ],
      linkedPawnStructureLabel: 'Peón de dama aislado (IQP) en d5 bajo fuego de Ag2 y bloqueo Cd4',
      rememberSummary:
        'Contra la Tarrasch (3...c5) juega 4.cxd5, 6.g3, 7.Ag2 y 9.Ag5 (sin comer dxc5 antes de tiempo); tras 9...cxd4 10.Cxd4 bloquea d4 y cambia piezas hacia un final ganador.',
    },
  },
};
