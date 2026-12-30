import type { RepertoireEnrichmentMap } from '../enrichmentLoader';

/**
 * Curated, non-generic explanations, 1:1 synchronized legal visuals,
 * authentic traps/sidelines, and strategic planVisuals for ALL 6 lines
 * of Apertura Vienesa (vienna).
 */
export const VIENNA_ENRICHMENT: RepertoireEnrichmentMap = {
  // =========================================================================
  // 1. GAMBITO VIENÉS (1.e4 e5 2.Cc3 Cf6 3.f4 d5 4.fxe5 Cxe4 5.Cf3 Ae7 6.d4 O-O 7.Ad3 f5 8.exf6 Axf6 9.O-O Cc6)
  // =========================================================================
  'vi-gambit': {
    plies: {
      0: {
        narracion:
          'Con 1.e4 reclamas el centro y abres paso al alfil de f1 y a la dama. En la Vienesa, este peón es el ancla que sostendrá luego la ruptura f4 sin perder el control de d5.',
        visualArrows: [
          { from: 'e4', to: 'd5', brush: 'green' },
          { from: 'e4', to: 'f5', brush: 'green' },
          { from: 'f1', to: 'c4', brush: 'blue' },
        ],
        visualSquares: [{ square: 'e4', brush: 'green' }],
        zoneSquares: [{ square: 'd5', tone: 'blue' }],
      },
      1: {
        narracion:
          '1...e5 planta cara en espejo y fija la casilla f4. Precisamente ese peón en e5 será el objetivo directo del golpe de flanco 3.f4.',
        visualArrows: [
          { from: 'e5', to: 'd4', brush: 'yellow' },
          { from: 'e5', to: 'f4', brush: 'yellow' },
        ],
        visualSquares: [{ square: 'e5', brush: 'yellow' }],
      },
      2: {
        narracion:
          'La firma de la Vienesa: 2.Cc3 defiende e4, domina d5 y —clave frente a 2.Cf3— deja libre el peón de f2 para lanzar un Gambito de Rey mejorado sin sufrir el jaque ...Dh4+.',
        visualArrows: [
          { from: 'c3', to: 'e4', brush: 'green' },
          { from: 'c3', to: 'd5', brush: 'green' },
          { from: 'f2', to: 'f4', brush: 'blue' },
        ],
        visualSquares: [
          { square: 'c3', brush: 'green' },
          { square: 'd5', brush: 'blue' },
        ],
      },
      3: {
        narracion:
          '2...Cf6 (Defensa Falkbeer) desarrolla atacando e4 y vigila d5. Al estar ese caballo en f6, si las Negras aceptan luego el gambito con ...exf4, el avance e5 lo echará con ganancia de tiempo.',
        realThreat: 'Vigila e4 (ya defendido por Cc3) y prepara la ruptura central ...d5.',
        visualArrows: [
          { from: 'f6', to: 'e4', brush: 'red' },
          { from: 'f6', to: 'd5', brush: 'yellow' },
        ],
        visualSquares: [{ square: 'f6', brush: 'yellow' }],
      },
      4: {
        narracion:
          '¡El Gambito Vienés (3.f4)! Golpeas e5 desde el flanco para abrir la columna f. Como el caballo ya defiende e4 desde c3 y la dama negra no tiene jaque en h4, aceptar el peón es un grave error para el negro.',
        realThreat: 'Amenaza 4.fxe5 ganando espacio y expulsando al caballo de f6.',
        visualArrows: [
          { from: 'f4', to: 'e5', brush: 'red' },
          { from: 'c3', to: 'e4', brush: 'green' },
        ],
        visualSquares: [
          { square: 'f4', brush: 'green' },
          { square: 'e5', brush: 'red' },
        ],
        zoneSquares: [
          { square: 'f1', tone: 'blue' },
          { square: 'f2', tone: 'blue' },
          { square: 'f3', tone: 'blue' },
        ],
      },
      5: {
        narracion:
          'La única refutación sana del gambito: 3...d5! En vez de morder el peón envenenado de f4, las Negras golpean tu centro e4 para abrir líneas mientras tu rey sigue en e1.',
        realThreat: 'Ataca el peón central de e4 y busca instalar el caballo en e4 tras 4.fxe5.',
        visualArrows: [
          { from: 'd5', to: 'e4', brush: 'red' },
          { from: 'f6', to: 'e4', brush: 'red' },
        ],
        visualSquares: [
          { square: 'd5', brush: 'yellow' },
          { square: 'e4', brush: 'red' },
        ],
        sidelines: [
          {
            id: 'vi-gambit-trap-exf4',
            kind: 'trap_punish',
            title: 'Trampa 1: Aceptar el gambito (3...exf4?) devuelve el caballo a g8',
            deviator: 'b',
            triggerSan: 'exf4',
            replacesMainPly: true,
            verdict: 'mala',
            whyTempting:
              'Un peón gratis en f4 parece irresistible, pero el caballo negro de f6 queda atrapado en la trayectoria del peón blanco de e4.',
            steps: [
              {
                san: 'e5',
                explanation:
                  '4.e5! ataca el caballo de f6 y le quita casi todas las casillas buenas: a d5 o e4 pierde pieza o tiempos, y a g4 cae tras h3/Df3.',
                arrows: [{ from: 'e5', to: 'f6', brush: 'red' }],
                highlightSquares: [
                  { square: 'e5', brush: 'green' },
                  { square: 'f6', brush: 'red' },
                ],
              },
              {
                san: 'Ng8',
                explanation:
                  'El caballo se ve obligado a volver a su casilla inicial g8, regalando dos tiempos enteros de desarrollo.',
                arrows: [{ from: 'g8', to: 'f6', brush: 'yellow' }],
                highlightSquares: [{ square: 'g8', brush: 'red' }],
              },
              {
                san: 'Nf3',
                explanation:
                  '5.Cf3 frena ...Dh4+, desarrolla con calma y prepara d4 + Axf4 con un centro arrollador.',
                arrows: [
                  { from: 'f3', to: 'h4', brush: 'green' },
                  { from: 'd2', to: 'd4', brush: 'blue' },
                ],
                highlightSquares: [{ square: 'f3', brush: 'green' }],
              },
              {
                san: 'd6',
                explanation:
                  'Aunque las Negras intenten minar e5 con ...d6, tras 6.d4 y 7.Axf4 las Blancas recuperan el peón con ventaja enorme de espacio y desarrollo.',
                arrows: [{ from: 'd6', to: 'e5', brush: 'yellow' }],
                highlightSquares: [{ square: 'd4', brush: 'blue' }],
              },
            ],
            memoryRule:
              'Contra 2...Cf6 3.f4, si el negro come en f4, responde siempre 4.e5!: su caballo vuelve a g8 y tú conquistas el centro.',
          },
          {
            id: 'vi-gambit-trap-bc5',
            kind: 'trap_punish',
            title: 'Desvío de club: 3...Ac5? cae en el golpe 4.fxe5!',
            deviator: 'b',
            triggerSan: 'Bc5',
            replacesMainPly: true,
            verdict: 'mala',
            whyTempting:
              'Las Negras sacan el alfil mirando a f2 y creen que, si capturas e5, podrán contraatacar con ...Cxe4 o ...Axg1.',
            steps: [
              {
                san: 'fxe5',
                explanation:
                  '4.fxe5! gana un peón central y ataca el caballo de f6, que ya no puede quedar activo sin perder material.',
                arrows: [{ from: 'e5', to: 'f6', brush: 'red' }],
                highlightSquares: [
                  { square: 'e5', brush: 'green' },
                  { square: 'f6', brush: 'red' },
                ],
              },
              {
                san: 'Ng8',
                explanation:
                  'Si 4...Cxe4?? 5.Cxe4 Dh4+ 6.Cg3 y las Blancas tienen pieza limpia de más; por eso el caballo tiene que replegarse humillado a g8.',
                arrows: [{ from: 'd2', to: 'd4', brush: 'blue' }],
                highlightSquares: [{ square: 'g8', brush: 'red' }],
              },
              {
                san: 'd4',
                explanation:
                  '5.d4! toma el centro completo con ganancia de tiempo sobre el alfil negro de c5.',
                arrows: [{ from: 'd4', to: 'c5', brush: 'red' }],
                highlightSquares: [
                  { square: 'd4', brush: 'green' },
                  { square: 'c5', brush: 'red' },
                ],
              },
              {
                san: 'Bb4',
                explanation:
                  'Las Negras han perdido un peón central y varios tiempos; tras 6.Cf3 las Blancas dominan todo el tablero.',
                arrows: [{ from: 'b4', to: 'c3', brush: 'yellow' }],
                highlightSquares: [{ square: 'e5', brush: 'green' }],
              },
            ],
            memoryRule:
              'Ante 3...Ac5? sin haber golpeado el centro, 4.fxe5! y 5.d4 ganan un peón y barren el centro.',
          },
        ],
      },
      6: {
        narracion:
          '4.fxe5 captura el peón central, abre la columna f para tus futuras piezas pesadas y clava una cuña molesta en e5 que desaloja al caballo de f6.',
        realThreat: 'Ataca al caballo negro en f6, forzándolo a saltar a e4.',
        visualArrows: [
          { from: 'e5', to: 'f6', brush: 'red' },
          { from: 'd2', to: 'd4', brush: 'blue' },
        ],
        visualSquares: [
          { square: 'e5', brush: 'green' },
          { square: 'f6', brush: 'red' },
        ],
      },
      7: {
        narracion:
          '4...Cxe4 es la justificación táctica de 3...d5: el caballo invade el centro, amenaza ...Dh4+ o ...Cxc3 doblando peones y vigila la casilla clave f2.',
        realThreat: 'Vigila c3 y f2, y amenaza la entrada ...Dh4+ si no proteges la diagonal.',
        visualArrows: [
          { from: 'e4', to: 'c3', brush: 'red' },
          { from: 'e4', to: 'f2', brush: 'red' },
          { from: 'd8', to: 'h4', brush: 'yellow' },
        ],
        visualSquares: [{ square: 'e4', brush: 'yellow' }],
      },
      8: {
        narracion:
          '5.Cf3 neutraliza al instante la amenaza ...Dh4+, defiende d4 para preparar tu centro y evita doblarte peones en c3 por ahora.',
        visualArrows: [
          { from: 'f3', to: 'h4', brush: 'green' },
          { from: 'f3', to: 'd4', brush: 'green' },
          { from: 'd2', to: 'd4', brush: 'blue' },
        ],
        visualSquares: [
          { square: 'f3', brush: 'green' },
          { square: 'h4', brush: 'blue' },
        ],
      },
      9: {
        narracion:
          '5...Ae7 prepara el enroque rápido y vigila g5. Las Negras evitan ...Ab4 porque tras Ad3 el alfil necesitaría proteger el flanco de rey.',
        visualArrows: [
          { from: 'e7', to: 'g5', brush: 'yellow' },
          { from: 'e8', to: 'g8', brush: 'yellow' },
        ],
        visualSquares: [{ square: 'e7', brush: 'yellow' }],
      },
      10: {
        narracion:
          '6.d4 consolida la cuña de e5, abre la diagonal del alfil de c1 y asegura que tu alfil de f1 salga a d3 apuntando directamente al caballo de e4 y a h7.',
        visualArrows: [
          { from: 'd4', to: 'e5', brush: 'green' },
          { from: 'f1', to: 'd3', brush: 'blue' },
        ],
        visualSquares: [
          { square: 'd4', brush: 'green' },
          { square: 'e5', brush: 'green' },
        ],
      },
      11: {
        narracion:
          '6...O-O pone a salvo al rey negro y habilita la jugada clave ...f5 para intentar cementar el caballo de e4.',
        visualArrows: [{ from: 'f7', to: 'f5', brush: 'yellow' }],
        visualSquares: [{ square: 'g8', brush: 'yellow' }],
      },
      12: {
        narracion:
          '7.Ad3 desarrolla el alfil atacando el caballo central de e4 y preparando el enroque corto. Además, crea una batería latente hacia h7.',
        realThreat: 'Presiona el caballo negro de e4 y mira hacia h7.',
        visualArrows: [
          { from: 'd3', to: 'e4', brush: 'red' },
          { from: 'd3', to: 'h7', brush: 'blue' },
        ],
        visualSquares: [
          { square: 'd3', brush: 'green' },
          { square: 'e4', brush: 'red' },
        ],
      },
      13: {
        narracion:
          '7...f5 intenta apuntalar de forma permanente el caballo de e4 y cerrar la diagonal b1-h7. Pero deja expuesta la captura al paso.',
        visualArrows: [{ from: 'f5', to: 'e4', brush: 'yellow' }],
        visualSquares: [
          { square: 'f5', brush: 'yellow' },
          { square: 'f6', brush: 'red' },
        ],
      },
      14: {
        narracion:
          '¡8.exf6 al paso! Jugada obligada para no quedar pasivo: demueles el sostén del caballo de e4, abres de golpe la columna f hacia el enroque negro y dejas al descubierto la diagonal de tu alfil de d3.',
        visualArrows: [
          { from: 'd3', to: 'e4', brush: 'red' },
          { from: 'c3', to: 'e4', brush: 'green' },
        ],
        visualSquares: [{ square: 'f6', brush: 'green' }],
        zoneSquares: [
          { square: 'f6', tone: 'red' },
          { square: 'f7', tone: 'red' },
          { square: 'g8', tone: 'red' },
        ],
        sidelines: [
          {
            id: 'vi-gambit-avoid-oo',
            kind: 'trap_avoid',
            title: 'No olvides la captura al paso: 8.O-O? deja eterno al caballo de e4',
            deviator: 'w',
            triggerSan: 'O-O',
            replacesMainPly: true,
            verdict: 'imprecisa',
            whyTempting:
              'Enrocar parece seguro y natural, pero pierdes la única oportunidad de capturar al paso en f6 y abrir la columna f.',
            steps: [
              {
                san: 'Be6',
                explanation:
                  'Las Negras refuerzan d5 y completan su desarrollo con el caballo de e4 convertido en un monstruo inexpugnable.',
                arrows: [{ from: 'e6', to: 'd5', brush: 'yellow' }],
                highlightSquares: [{ square: 'e4', brush: 'red' }],
              },
              {
                san: 'Ne2',
                explanation:
                  'Tienes que maniobrar despacio por f4 intentando buscar contrajuego porque la columna f quedó sellada.',
                arrows: [{ from: 'e2', to: 'f4', brush: 'blue' }],
                highlightSquares: [{ square: 'e2', brush: 'yellow' }],
              },
              {
                san: 'c5',
                explanation:
                  'Las Negras golpean tu base d4 con ...c5 y toman la iniciativa en ambos flancos.',
                arrows: [{ from: 'c5', to: 'd4', brush: 'red' }],
                highlightSquares: [{ square: 'd4', brush: 'red' }],
              },
            ],
            memoryRule:
              'Si el negro juega ...f5 en el Gambito Vienés, captura al paso 8.exf6 de inmediato para abrir la columna f.',
          },
        ],
      },
      15: {
        narracion:
          '8...Axf6 recaptura desarrollando el alfil a la diagonal larga, aunque el peón de d5 y el caballo de e4 quedan ahora bajo fuego constante.',
        visualArrows: [{ from: 'f6', to: 'd4', brush: 'yellow' }],
        visualSquares: [{ square: 'f6', brush: 'yellow' }],
      },
      16: {
        narracion:
          '9.O-O conecta tus torres y coloca de inmediato la torre en la columna f semiabierta mirando al alfil de f6 y al rey negro.',
        visualArrows: [
          { from: 'f1', to: 'f6', brush: 'green' },
          { from: 'd3', to: 'e4', brush: 'blue' },
        ],
        visualSquares: [{ square: 'f1', brush: 'green' }],
        zoneSquares: [
          { square: 'f4', tone: 'green' },
          { square: 'f5', tone: 'green' },
          { square: 'f6', tone: 'green' },
        ],
      },
      17: {
        narracion:
          '9...Cc6 presiona el peón central de d4 y completa el desarrollo de piezas menores negras. Desde aquí el duelo gira en torno a tu presión por la columna f contra el punto d4.',
        realThreat: 'Presiona d4 junto con el alfil de f6.',
        visualArrows: [
          { from: 'c6', to: 'd4', brush: 'red' },
          { from: 'f6', to: 'd4', brush: 'red' },
        ],
        visualSquares: [
          { square: 'c6', brush: 'yellow' },
          { square: 'd4', brush: 'red' },
        ],
      },
    },
    planVisuals: {
      structureZones: [
        { square: 'f4', tone: 'green' },
        { square: 'f5', tone: 'green' },
        { square: 'f6', tone: 'green' },
        { square: 'd4', tone: 'yellow' },
        { square: 'd5', tone: 'yellow' },
      ],
      structureHighlights: [
        { square: 'd4', brush: 'green' },
        { square: 'e4', brush: 'yellow' },
      ],
      structureArrows: [
        { from: 'f1', to: 'f6', brush: 'green' },
        { from: 'c6', to: 'd4', brush: 'red' },
      ],
      whiteArrows: [
        { from: 'c3', to: 'e4', brush: 'green' },
        { from: 'c2', to: 'c3', brush: 'blue' },
        { from: 'f1', to: 'f6', brush: 'green' },
      ],
      whiteHighlights: [
        { square: 'f6', brush: 'red' },
        { square: 'e4', brush: 'yellow' },
      ],
      whiteZones: [
        { square: 'f4', tone: 'green' },
        { square: 'f5', tone: 'green' },
        { square: 'f6', tone: 'green' },
      ],
      blackArrows: [
        { from: 'c8', to: 'g4', brush: 'yellow' },
        { from: 'c6', to: 'd4', brush: 'red' },
      ],
      blackHighlights: [
        { square: 'e4', brush: 'yellow' },
        { square: 'd4', brush: 'red' },
      ],
      blackZones: [
        { square: 'd4', tone: 'red' },
        { square: 'e4', tone: 'yellow' },
      ],
      linkedPawnStructureLabel: 'Columna f abierta tras captura al paso (d4 vs d5)',
      rememberSummary:
        '3...exf4? se castiga con 4.e5!; contra 3...d5 monta d4 + Ad3 y, si juegan ...f5, captura SIEMPRE 8.exf6 al paso para abrir la columna f.',
    },
  },

  // =========================================================================
  // 2. LÍNEA PRINCIPAL (1.e4 e5 2.Cc3 Cf6 3.Ac4 Cc6 4.d3 Ab4 5.Ce2 d5 6.exd5 Cxd5 7.O-O Ae6 8.Axd5 Axd5 9.f4 O-O)
  // =========================================================================
  'vi-main-line': {
    plies: {
      0: {
        narracion:
          '1.e4 reclama el centro y abre la diagonal a2-g8 por la que saldrá tu alfil hacia c4 en la Variante Stanley.',
        visualArrows: [{ from: 'f1', to: 'c4', brush: 'blue' }],
        visualSquares: [{ square: 'e4', brush: 'green' }],
      },
      1: {
        narracion:
          '1...e5 disputa el centro en simetría y deja f7 como único punto defendido solo por el rey negro.',
        visualArrows: [{ from: 'e5', to: 'd4', brush: 'yellow' }],
        visualSquares: [{ square: 'f7', brush: 'blue' }],
      },
      2: {
        narracion:
          '2.Cc3 sostiene e4 sin tapar el peón de f2. Así te reservas tanto el gambito directo como este esquema posicional con Ac4, d3, Ce2 y un f4 mucho mejor preparado.',
        visualArrows: [
          { from: 'c3', to: 'e4', brush: 'green' },
          { from: 'c3', to: 'd5', brush: 'green' },
        ],
        visualSquares: [{ square: 'c3', brush: 'green' }],
      },
      3: {
        narracion:
          '2...Cf6 presiona e4 y prepara el desarrollo rápido del flanco de rey.',
        visualArrows: [{ from: 'f6', to: 'e4', brush: 'red' }],
        visualSquares: [{ square: 'f6', brush: 'yellow' }],
      },
      4: {
        narracion:
          '3.Ac4 (Variante Stanley) apunta de inmediato al punto vulnerable f7 y controla d5. No empujas f4 todavía para evitar tácticas prematuras antes de apuntalar e4 con d3.',
        visualArrows: [
          { from: 'c4', to: 'f7', brush: 'red' },
          { from: 'c4', to: 'd5', brush: 'green' },
        ],
        visualSquares: [
          { square: 'c4', brush: 'green' },
          { square: 'f7', brush: 'red' },
        ],
      },
      5: {
        narracion:
          '3...Cc6 desarrolla defendiendo e5 y esquiva el caos de 3...Cxe4 4.Dh5!. Ahora el plan negro será clavar c3 con ...Ab4 para forzar la ruptura ...d5.',
        visualArrows: [
          { from: 'c6', to: 'e5', brush: 'yellow' },
          { from: 'f8', to: 'b4', brush: 'yellow' },
        ],
        visualSquares: [{ square: 'c6', brush: 'yellow' }],
        sidelines: [
          {
            id: 'vi-main-trap-nxe4',
            kind: 'trap_punish',
            title: 'Truco central 3...Cxe4?: castígalo con 4.Dh5! (nunca Cxe4?)',
            deviator: 'b',
            triggerSan: 'Nxe4',
            replacesMainPly: true,
            verdict: 'trampa',
            whyTempting:
              'Las Negras intentan el truco del tenedor central esperando 4.Cxe4?? d5!, recuperando la pieza con centro superior.',
            steps: [
              {
                san: 'Qh5',
                explanation:
                  '4.Dh5! evita la horquilla ...d5 y crea doble amenaza inmediata: mate en f7 y captura en e5 con jaque.',
                arrows: [
                  { from: 'h5', to: 'f7', brush: 'red' },
                  { from: 'h5', to: 'e5', brush: 'red' },
                ],
                highlightSquares: [
                  { square: 'h5', brush: 'green' },
                  { square: 'f7', brush: 'red' },
                ],
              },
              {
                san: 'Nd6',
                explanation:
                  'Única jugada sana: defiende f7 y ataca tu alfil de c4, entrando en el Ataque Frankenstein-Drácula.',
                arrows: [{ from: 'd6', to: 'c4', brush: 'yellow' }],
                highlightSquares: [{ square: 'd6', brush: 'yellow' }],
              },
              {
                san: 'Bb3',
                explanation:
                  'Retiras el alfil manteniendo la presión sobre f7 y listas para saltar con Cb5 sobre d6 y c7.',
                arrows: [{ from: 'b3', to: 'f7', brush: 'green' }],
                highlightSquares: [{ square: 'b3', brush: 'green' }],
              },
              {
                san: 'Nc6',
                explanation:
                  'Las Negras defienden e5, pero ahora 6.Cb5! desata una tormenta sobre f7 y c7.',
                arrows: [{ from: 'c3', to: 'b5', brush: 'blue' }],
                highlightSquares: [{ square: 'c7', brush: 'red' }],
              },
            ],
            memoryRule:
              'Tras 3.Ac4 Cxe4?, NUNCA captures el caballo: juega 4.Dh5! atacando mate en f7 y el peón de e5.',
            transposesToLineId: 'vi-frankenstein-dracula',
          },
        ],
      },
      6: {
        narracion:
          '4.d3 blinda el peón de e4, abre paso al alfil de c1 y deja preparado el desarrollo del caballo de rey por e2 (no por f3) para mantener libre la ruptura f4.',
        visualArrows: [
          { from: 'd3', to: 'e4', brush: 'green' },
          { from: 'g1', to: 'e2', brush: 'blue' },
        ],
        visualSquares: [{ square: 'd3', brush: 'green' }],
      },
      7: {
        narracion:
          '4...Ab4 clava tu caballo contra el rey para preparar la ruptura liberadora ...d5 aprovechando que c3 no podrá ayudar en el centro.',
        visualArrows: [
          { from: 'b4', to: 'c3', brush: 'red' },
          { from: 'd7', to: 'd5', brush: 'yellow' },
        ],
        visualSquares: [
          { square: 'b4', brush: 'yellow' },
          { square: 'c3', brush: 'red' },
        ],
        sidelines: [
          {
            id: 'vi-main-trap-bc5',
            kind: 'trap_punish',
            title: 'Desvío de club 4...Ac5?: lanza f4 de inmediato',
            deviator: 'b',
            triggerSan: 'Bc5',
            replacesMainPly: true,
            verdict: 'imprecisa',
            whyTempting:
              'Parece natural copiar el alfil a c5, pero sin clavar c3 las Negras no impiden que montes el ataque f4 con ganancia de iniciativa.',
            steps: [
              {
                san: 'f4',
                explanation:
                  '5.f4! ya es seguro porque d3 sostiene e4 y tu alfil de c4 controla d5.',
                arrows: [
                  { from: 'f4', to: 'e5', brush: 'red' },
                  { from: 'c4', to: 'f7', brush: 'green' },
                ],
                highlightSquares: [{ square: 'f4', brush: 'green' }],
              },
              {
                san: 'd6',
                explanation:
                  'Las Negras sostienen e5, pero quedan pasivas mientras preparas Cf3, f5 o Ca4 cazando el alfil.',
                arrows: [{ from: 'd6', to: 'e5', brush: 'yellow' }],
                highlightSquares: [{ square: 'd6', brush: 'yellow' }],
              },
              {
                san: 'Nf3',
                explanation:
                  'Completas el desarrollo con seguridad: si ...Ag4, siempre tienes Ca4 eliminando el fuerte alfil de c5.',
                arrows: [{ from: 'c3', to: 'a4', brush: 'blue' }],
                highlightSquares: [{ square: 'f3', brush: 'green' }],
              },
              {
                san: 'Bg4',
                explanation:
                  'Tras 7.h3 Axf3 8.Dxf3 tus alfiles y tu ruptura f5 o Ca4 te dan una iniciativa muy cómoda.',
                arrows: [{ from: 'g4', to: 'f3', brush: 'yellow' }],
                highlightSquares: [{ square: 'f4', brush: 'green' }],
              },
            ],
            memoryRule:
              'Cuando el rival juega ...Ac5 sin clavar en b4, ya tienes d3 sosteniendo e4 y puedes golpear con 5.f4!.',
          },
        ],
      },
      8: {
        narracion:
          '5.Ce2 es el sello posicional de la Vienesa: defiende c3 (rompiendo la fuerza de la clavada), vigila f4 y despeja completamente el avance del peón de f2.',
        visualArrows: [
          { from: 'e2', to: 'c3', brush: 'green' },
          { from: 'f2', to: 'f4', brush: 'blue' },
        ],
        visualSquares: [{ square: 'e2', brush: 'green' }],
        sidelines: [
          {
            id: 'vi-main-avoid-nf3',
            kind: 'trap_avoid',
            title: 'Por qué 5.Cf3? desperdicia el espíritu vienés',
            deviator: 'w',
            triggerSan: 'Nf3',
            replacesMainPly: true,
            verdict: 'imprecisa',
            whyTempting:
              'Sacar el caballo a f3 parece lo más automático, pero tapona tu propio peón de f2 y deja a las Negras igualar cómodamente en el centro.',
            steps: [
              {
                san: 'd5',
                explanation:
                  '5...d5! golpea de inmediato el centro aprovechando la clavada sobre c3.',
                arrows: [{ from: 'd5', to: 'e4', brush: 'red' }],
                highlightSquares: [{ square: 'd5', brush: 'red' }],
              },
              {
                san: 'exd5',
                explanation:
                  'Te ves forzado a ceder tu peón de e4 sin tener la ruptura f4 disponible para contragolpear.',
                arrows: [{ from: 'e4', to: 'd5', brush: 'yellow' }],
                highlightSquares: [{ square: 'd5', brush: 'yellow' }],
              },
              {
                san: 'Nxd5',
                explanation:
                  'El caballo negro se centraliza amenazando ...Cxc3 y dejando tus piezas sin plan de ataque en el flanco de rey.',
                arrows: [{ from: 'd5', to: 'c3', brush: 'red' }],
                highlightSquares: [{ square: 'd5', brush: 'red' }],
              },
            ],
            memoryRule:
              'En la Vienesa tranquila, el caballo de rey va a e2, nunca a f3, para que el peón de f4 quede libre.',
          },
        ],
      },
      9: {
        narracion:
          '5...d5! es el contragolpe obligado del negro antes de que enroques y lances f4. Busca abrir el centro y activar sus piezas con rapidez.',
        realThreat: 'Ataca e4 y el alfil de c4 a la vez.',
        visualArrows: [
          { from: 'd5', to: 'e4', brush: 'red' },
          { from: 'd5', to: 'c4', brush: 'red' },
        ],
        visualSquares: [{ square: 'd5', brush: 'yellow' }],
      },
      10: {
        narracion:
          '6.exd5 liquida la tensión de golpe para abrir la columna e y obligar al caballo negro a exponerse en d5.',
        visualArrows: [{ from: 'c4', to: 'd5', brush: 'green' }],
        visualSquares: [{ square: 'd5', brush: 'green' }],
      },
      11: {
        narracion:
          '6...Cxd5 centraliza el caballo y amenaza ...Cxc3 doblando tus peones, pero queda bajo la mira directa de tu alfil de c4.',
        visualArrows: [
          { from: 'd5', to: 'c3', brush: 'red' },
          { from: 'b4', to: 'c3', brush: 'red' },
        ],
        visualSquares: [{ square: 'd5', brush: 'yellow' }],
      },
      12: {
        narracion:
          '7.O-O pone a salvo al rey, elimina la clavada sobre c3 y coloca la torre en f1 lista para respaldar el empuje f4.',
        visualArrows: [
          { from: 'f1', to: 'f4', brush: 'blue' },
          { from: 'c4', to: 'd5', brush: 'green' },
        ],
        visualSquares: [{ square: 'g1', brush: 'green' }],
      },
      13: {
        narracion:
          '7...Ae6 sostiene el caballo de d5 y prepara ...O-O. Al mismo tiempo enfrenta tu alfil de c4 en la diagonal a2-g8.',
        visualArrows: [{ from: 'e6', to: 'd5', brush: 'yellow' }],
        visualSquares: [{ square: 'e6', brush: 'yellow' }],
      },
      14: {
        narracion:
          '8.Axd5 simplifica el molesto caballo central de d5 para despejar el tablero justo antes de abrir la columna f con f4.',
        visualArrows: [{ from: 'd5', to: 'e6', brush: 'green' }],
        visualSquares: [{ square: 'd5', brush: 'green' }],
      },
      15: {
        narracion:
          '8...Axd5 deja al alfil negro en el centro, pero ahora carece de peones que lo escuden y queda expuesto a f4 y c4 en el medio juego.',
        visualArrows: [{ from: 'd5', to: 'g2', brush: 'yellow' }],
        visualSquares: [{ square: 'd5', brush: 'yellow' }],
      },
      16: {
        narracion:
          '¡9.f4! El golpe prometido llega en el momento óptimo: tu rey ya enrocó, la torre de f1 apoya el avance y atacas el peón central de e5.',
        realThreat: 'Ataca e5 y amenaza abrir la columna f sobre el rey negro.',
        visualArrows: [
          { from: 'f4', to: 'e5', brush: 'red' },
          { from: 'f1', to: 'f4', brush: 'green' },
        ],
        visualSquares: [
          { square: 'f4', brush: 'green' },
          { square: 'e5', brush: 'red' },
        ],
        zoneSquares: [
          { square: 'f4', tone: 'green' },
          { square: 'f5', tone: 'green' },
          { square: 'f6', tone: 'green' },
        ],
      },
      17: {
        narracion:
          '9...O-O completa el desarrollo negro. Ahora puedes cambiar en e5 o empujar f5, activar el alfil de c1 y presionar el flanco de rey con la torre de f1 y Cg3.',
        visualArrows: [{ from: 'f8', to: 'e8', brush: 'yellow' }],
        visualSquares: [{ square: 'g8', brush: 'yellow' }],
      },
    },
    planVisuals: {
      structureZones: [
        { square: 'f4', tone: 'green' },
        { square: 'f5', tone: 'green' },
        { square: 'f6', tone: 'green' },
        { square: 'e5', tone: 'yellow' },
      ],
      structureHighlights: [
        { square: 'f4', brush: 'green' },
        { square: 'e5', brush: 'red' },
      ],
      structureArrows: [
        { from: 'f4', to: 'e5', brush: 'red' },
        { from: 'f1', to: 'f4', brush: 'green' },
      ],
      whiteArrows: [
        { from: 'f4', to: 'e5', brush: 'green' },
        { from: 'e2', to: 'g3', brush: 'blue' },
        { from: 'c1', to: 'e3', brush: 'blue' },
      ],
      whiteHighlights: [
        { square: 'f4', brush: 'green' },
        { square: 'g3', brush: 'blue' },
      ],
      whiteZones: [
        { square: 'f5', tone: 'green' },
        { square: 'f6', tone: 'green' },
        { square: 'g7', tone: 'red' },
      ],
      blackArrows: [
        { from: 'e5', to: 'f4', brush: 'yellow' },
        { from: 'f8', to: 'e8', brush: 'yellow' },
      ],
      blackHighlights: [
        { square: 'd5', brush: 'yellow' },
        { square: 'b4', brush: 'yellow' },
      ],
      blackZones: [
        { square: 'e5', tone: 'yellow' },
        { square: 'd5', tone: 'yellow' },
      ],
      linkedPawnStructureLabel: 'Centro despejado con ruptura f4 preparada tras O-O',
      rememberSummary:
        'Monta Ac4 + d3 + Ce2 (nunca Cf3) para desactivar ...Ab4 y reservar la ruptura 9.f4 justo después de enrocar.',
    },
  },

  // =========================================================================
  // 3. VARIANTE MAX LANGE (1.e4 e5 2.Cc3 Cc6 3.Ac4 Ac5 4.d3 Cf6 5.Cf3 d6 6.Ca4 Ab6 7.Cxb6 axb6 8.O-O O-O 9.a4)
  // =========================================================================
  'vi-max-lange': {
    plies: {
      0: {
        narracion:
          '1.e4 controla d5 y f5 mientras abre paso al alfil que presionará f7.',
        visualArrows: [{ from: 'f1', to: 'c4', brush: 'blue' }],
        visualSquares: [{ square: 'e4', brush: 'green' }],
      },
      1: {
        narracion:
          '1...e5 mantiene el equilibrio central clásico en las aperturas abiertas.',
        visualArrows: [{ from: 'e5', to: 'd4', brush: 'yellow' }],
        visualSquares: [{ square: 'e5', brush: 'yellow' }],
      },
      2: {
        narracion:
          '2.Cc3 entra en la Vienesa protegiendo e4 y preparando tanto 3.Ac4 como el Gambito Vienés original si el negro copia con 2...Cc6.',
        visualArrows: [
          { from: 'c3', to: 'e4', brush: 'green' },
          { from: 'c3', to: 'd5', brush: 'green' },
        ],
        visualSquares: [{ square: 'c3', brush: 'green' }],
      },
      3: {
        narracion:
          '2...Cc6 defiende e5 en espejo (Variante Max Lange). A diferencia de 2...Cf6, aquí el negro controla d4 antes de sacar su caballo de rey.',
        visualArrows: [
          { from: 'c6', to: 'e5', brush: 'yellow' },
          { from: 'c6', to: 'd4', brush: 'yellow' },
        ],
        visualSquares: [{ square: 'c6', brush: 'yellow' }],
      },
      4: {
        narracion:
          '3.Ac4 presiona f7 y plantea la primera pregunta táctica: si el negro copia ciegamente con 3...Ac5, ya existe el golpe 4.Dg4! atacando g7.',
        visualArrows: [
          { from: 'c4', to: 'f7', brush: 'red' },
          { from: 'd1', to: 'g4', brush: 'blue' },
        ],
        visualSquares: [{ square: 'c4', brush: 'green' }],
      },
      5: {
        narracion:
          '3...Ac5 copia el alfil apuntando a f2. En esta línea posicional elegirás 4.d3 para cazar luego este alfil con Ca4, aunque también tienes la celada inmediata 4.Dg4!.',
        visualArrows: [{ from: 'c5', to: 'f2', brush: 'red' }],
        visualSquares: [{ square: 'c5', brush: 'yellow' }],
      },
      6: {
        narracion:
          '4.d3 solidifica el centro e4 y prepara la caza estratégica del alfil de c5 mediante Ca4, evitando cualquier aventura prematura.',
        visualArrows: [
          { from: 'd3', to: 'e4', brush: 'green' },
          { from: 'c3', to: 'a4', brush: 'blue' },
        ],
        visualSquares: [{ square: 'd3', brush: 'green' }],
        sidelines: [
          {
            id: 'vi-max-lange-trap-qg4',
            kind: 'own_alt',
            title: 'Trampa 3: Romper el espejo con 4.Dg4! quitando el enroque',
            deviator: 'w',
            triggerSan: 'Qg4',
            replacesMainPly: true,
            verdict: 'buena',
            whyTempting:
              'Como el negro copió 3...Ac5 antes de sacar su caballo de g8, el peón de g7 quedó sin defensa natural.',
            steps: [
              {
                san: 'Kf8',
                explanation:
                  'Si 4...Df6?? 5.Cd5! Dxf2+ 6.Rd1 amenaza Dxg7 y Cxc7+; así que 4...Rf8 es casi forzada y el negro pierde el enroque.',
                arrows: [{ from: 'f8', to: 'g7', brush: 'yellow' }],
                highlightSquares: [
                  { square: 'f8', brush: 'red' },
                  { square: 'h8', brush: 'red' },
                ],
              },
              {
                san: 'd4',
                explanation:
                  '5.d4! abre el centro al instante contra el rey negro varado en f8 y ataca al alfil de c5.',
                arrows: [
                  { from: 'd4', to: 'c5', brush: 'red' },
                  { from: 'd4', to: 'e5', brush: 'red' },
                ],
                highlightSquares: [{ square: 'd4', brush: 'green' }],
              },
              {
                san: 'exd4',
                explanation:
                  'Tras 5...exd4 6.Cd5 o 6.Dg3 las Blancas desarrollan con amenazas constantes sobre el rey atrapado.',
                arrows: [{ from: 'c3', to: 'd5', brush: 'blue' }],
                highlightSquares: [{ square: 'f8', brush: 'red' }],
              },
            ],
            memoryRule:
              'Si tras 2...Cc6 3.Ac4 el rival copia con 3...Ac5, recuerda que 4.Dg4! rompe la simetría y arrebata el enroque.',
          },
        ],
      },
      7: {
        narracion:
          '4...Cf6 desarrolla el caballo atacando e4 (ya defendido por d3) y cierra la puerta a Dg4 sobre g7.',
        visualArrows: [{ from: 'f6', to: 'e4', brush: 'yellow' }],
        visualSquares: [{ square: 'f6', brush: 'yellow' }],
        sidelines: [
          {
            id: 'vi-max-lange-trap-qh4',
            kind: 'trap_punish',
            title: 'Celada de club: el mate del pastor prematuro 4...Dh4?',
            deviator: 'b',
            triggerSan: 'Qh4',
            replacesMainPly: true,
            verdict: 'mala',
            whyTempting:
              'En partidas rápidas muchos jugadores intentan 4...Dh4 amenazando mate en f2 aprovechando que tu caballo aún no salió a f3.',
            steps: [
              {
                san: 'g3',
                explanation:
                  '5.g3! defiende f2 ganando un tiempo limpio sobre la dama negra y prepara f4 o Cf3.',
                arrows: [{ from: 'g3', to: 'h4', brush: 'red' }],
                highlightSquares: [
                  { square: 'g3', brush: 'green' },
                  { square: 'h4', brush: 'red' },
                ],
              },
              {
                san: 'Qf6',
                explanation:
                  'La dama insiste en mirar f2, pero queda justo en el camino del caballo de g8.',
                arrows: [{ from: 'f6', to: 'f2', brush: 'yellow' }],
                highlightSquares: [{ square: 'f6', brush: 'yellow' }],
              },
              {
                san: 'Nf3',
                explanation:
                  '6.Cf3 bloquea la columna f, desarrolla con armonía y amenaza el salto ganador 7.Cd5! atacando dama y c7.',
                arrows: [
                  { from: 'f3', to: 'e5', brush: 'green' },
                  { from: 'c3', to: 'd5', brush: 'blue' },
                ],
                highlightSquares: [{ square: 'd5', brush: 'blue' }],
              },
            ],
            memoryRule:
              'Ante el mate del pastor 4...Dh4?, juega tranquilo 5.g3 y 6.Cf3: la dama negra se convierte en el blanco de Cd5.',
          },
        ],
      },
      8: {
        narracion:
          '5.Cf3 completa el desarrollo del flanco de rey y prepara el enroque corto antes de ir a cazar el alfil de c5.',
        visualArrows: [{ from: 'f3', to: 'd4', brush: 'green' }],
        visualSquares: [{ square: 'f3', brush: 'green' }],
      },
      9: {
        narracion:
          '5...d6 apuntala e5 y abre la diagonal del alfil de c8, pero deja al alfil de c5 sin escape hacia e7 sin perder tiempos.',
        visualArrows: [{ from: 'd6', to: 'e5', brush: 'yellow' }],
        visualSquares: [{ square: 'd6', brush: 'yellow' }],
      },
      10: {
        narracion:
          '¡6.Ca4! Maniobra estratégica clave: vas a cambiar tu caballo por el activo alfil negro de c5, quedándote con la pareja de alfiles y dañando su flanco de dama.',
        realThreat: 'Amenaza 7.Cxc5 obteniendo la pareja de alfiles y peones doblados rivales.',
        visualArrows: [{ from: 'a4', to: 'c5', brush: 'red' }],
        visualSquares: [
          { square: 'a4', brush: 'green' },
          { square: 'c5', brush: 'red' },
        ],
      },
      11: {
        narracion:
          '6...Ab6 acepta el intercambio en b6 para abrir la columna a a cambio de doblar peones. Retirar a b4+ solo ayudaría a las Blancas con c3.',
        visualArrows: [{ from: 'a8', to: 'a4', brush: 'yellow' }],
        visualSquares: [{ square: 'b6', brush: 'yellow' }],
        sidelines: [
          {
            id: 'vi-max-lange-trap-bg4',
            kind: 'trap_punish',
            title: 'Descuido rival 6...Ag4?: deja el alfil de c5 en el aire',
            deviator: 'b',
            triggerSan: 'Bg4',
            replacesMainPly: true,
            verdict: 'imprecisa',
            whyTempting:
              'Clavar el caballo de f3 parece activo, pero olvida que el alfil de c5 queda sin casilla de retirada buena.',
            steps: [
              {
                san: 'Nxc5',
                explanation:
                  '7.Cxc5! elimina el mejor alfil negro y dobla sus peones en la columna c sin abrirle la columna a.',
                arrows: [{ from: 'd6', to: 'c5', brush: 'yellow' }],
                highlightSquares: [{ square: 'c5', brush: 'green' }],
              },
              {
                san: 'dxc5',
                explanation:
                  'Ahora las Negras tienen dos peones rígidos en c5 y c7 y han perdido el control de las casillas negras.',
                arrows: [{ from: 'c5', to: 'd4', brush: 'yellow' }],
                highlightSquares: [{ square: 'c5', brush: 'red' }],
              },
              {
                san: 'h3',
                explanation:
                  '8.h3 obliga al alfil de g4 a definirse mientras tú conservas intacta la pareja de alfiles y enrocas cómodo.',
                arrows: [{ from: 'h3', to: 'g4', brush: 'red' }],
                highlightSquares: [{ square: 'h3', brush: 'green' }],
              },
            ],
            memoryRule:
              'Si el rival ignora 6.Ca4, come en c5 de inmediato: le doblas peones en c sin darle ni siquiera la columna a.',
          },
        ],
      },
      12: {
        narracion:
          '7.Cxb6 asegura la pareja de alfiles para todo el medio juego y dobla los peones negros en la columna b.',
        visualArrows: [{ from: 'c4', to: 'f7', brush: 'green' }],
        visualSquares: [{ square: 'b6', brush: 'green' }],
      },
      13: {
        narracion:
          '7...axb6 es la recaptura obligada para no debilitar d6. Las Negras confían en la columna a semiabierta como compensación.',
        visualArrows: [{ from: 'a8', to: 'a2', brush: 'yellow' }],
        visualSquares: [{ square: 'b6', brush: 'yellow' }],
      },
      14: {
        narracion:
          '8.O-O pone a salvo al rey y prepara a4, c3 y la ruptura central d4 o el ataque f4.',
        visualArrows: [{ from: 'f1', to: 'e1', brush: 'blue' }],
        visualSquares: [{ square: 'g1', brush: 'green' }],
      },
      15: {
        narracion:
          '8...O-O completa el enroque negro. A continuación querrán jugar ...Ca5 o ...b5 para aliviar sus peones doblados.',
        visualArrows: [{ from: 'c6', to: 'a5', brush: 'yellow' }],
        visualSquares: [{ square: 'g8', brush: 'yellow' }],
      },
      16: {
        narracion:
          '9.a4 es profilaxis pura: congela los peones doblados negros impidiendo ...b5, neutraliza ...Ca5 y reserva el refugio a2 para tu alfil de c4.',
        visualArrows: [
          { from: 'a4', to: 'b5', brush: 'green' },
          { from: 'c4', to: 'a2', brush: 'blue' },
        ],
        visualSquares: [
          { square: 'a4', brush: 'green' },
          { square: 'b5', brush: 'blue' },
        ],
        zoneSquares: [
          { square: 'b6', tone: 'red' },
          { square: 'b7', tone: 'red' },
        ],
      },
    },
    planVisuals: {
      structureZones: [
        { square: 'b6', tone: 'red' },
        { square: 'b7', tone: 'red' },
        { square: 'a4', tone: 'green' },
        { square: 'd4', tone: 'blue' },
      ],
      structureHighlights: [
        { square: 'b6', brush: 'red' },
        { square: 'c4', brush: 'green' },
      ],
      structureArrows: [
        { from: 'a4', to: 'b5', brush: 'green' },
        { from: 'c2', to: 'c3', brush: 'blue' },
      ],
      whiteArrows: [
        { from: 'c2', to: 'c3', brush: 'blue' },
        { from: 'd3', to: 'd4', brush: 'blue' },
        { from: 'c4', to: 'a2', brush: 'green' },
      ],
      whiteHighlights: [
        { square: 'c4', brush: 'green' },
        { square: 'c1', brush: 'green' },
      ],
      whiteZones: [
        { square: 'b6', tone: 'red' },
        { square: 'b7', tone: 'red' },
      ],
      blackArrows: [
        { from: 'a8', to: 'a4', brush: 'yellow' },
        { from: 'd6', to: 'd5', brush: 'yellow' },
      ],
      blackHighlights: [
        { square: 'a8', brush: 'yellow' },
        { square: 'd5', brush: 'yellow' },
      ],
      blackZones: [
        { square: 'a5', tone: 'yellow' },
        { square: 'a6', tone: 'yellow' },
      ],
      linkedPawnStructureLabel: 'Pareja de alfiles contra peones doblados en b6/b7',
      rememberSummary:
        'Contra 2...Cc6 3.Ac4 Ac5 puedes castigar con 4.Dg4! o jugar posicional con d3, Ca4 y Cxb6 + a4 fijando sus peones doblados.',
    },
  },

  // =========================================================================
  // 4. ATAQUE FRANKENSTEIN-DRÁCULA (1.e4 e5 2.Cc3 Cf6 3.Ac4 Cxe4 4.Dh5 Cd6 5.Ab3 Cc6 6.Cb5 g6 7.Df3 f5 8.Dd5 De7 9.Cxc7+ Rd8)
  // =========================================================================
  'vi-frankenstein-dracula': {
    plies: {
      0: {
        narracion:
          '1.e4 abre la diagonal de la dama hacia h5 y del alfil hacia c4, las dos piezas que encenderán el Frankenstein-Drácula.',
        visualArrows: [
          { from: 'f1', to: 'c4', brush: 'blue' },
          { from: 'd1', to: 'h5', brush: 'blue' },
        ],
        visualSquares: [{ square: 'e4', brush: 'green' }],
      },
      1: {
        narracion:
          '1...e5 planta el peón central que quedará colgado en cuanto el caballo negro abandone f6.',
        visualArrows: [{ from: 'e5', to: 'd4', brush: 'yellow' }],
        visualSquares: [{ square: 'e5', brush: 'yellow' }],
      },
      2: {
        narracion:
          '2.Cc3 defiende e4 e invita a 2...Cf6 para lanzar la provocación 3.Ac4.',
        visualArrows: [{ from: 'c3', to: 'e4', brush: 'green' }],
        visualSquares: [{ square: 'c3', brush: 'green' }],
      },
      3: {
        narracion:
          '2...Cf6 presiona e4 y deja lista la trampa del tenedor central 3...Cxe4 en caso de que saques el alfil a c4.',
        visualArrows: [{ from: 'f6', to: 'e4', brush: 'red' }],
        visualSquares: [{ square: 'f6', brush: 'yellow' }],
      },
      4: {
        narracion:
          '3.Ac4 apunta al débil f7 e invita deliberadamente al rival a comerse el peón de e4. Solo juega esto sabiendo que la respuesta es 4.Dh5! y nunca 4.Cxe4?.',
        visualArrows: [{ from: 'c4', to: 'f7', brush: 'red' }],
        visualSquares: [
          { square: 'c4', brush: 'green' },
          { square: 'f7', brush: 'red' },
        ],
      },
      5: {
        narracion:
          '3...Cxe4 acepta el desafío intentando el truco clásico de las aperturas abiertas: si recapturas el caballo, ...d5 hará horquilla a tus dos piezas.',
        realThreat: 'Invita a 4.Cxe4? para castigar con la horquilla 4...d5!.',
        visualArrows: [{ from: 'd7', to: 'd5', brush: 'red' }],
        visualSquares: [
          { square: 'e4', brush: 'yellow' },
          { square: 'd5', brush: 'red' },
        ],
      },
      6: {
        narracion:
          '¡4.Dh5! El alma del Frankenstein-Drácula: ignoras el caballo de e4 y creas una doble amenaza mortal de mate en f7 y Dxe5+. Las Negras no tienen tiempo para ...d5.',
        realThreat: 'Amenaza 5.Dxf7# (mate) y 5.Dxe5+ ganando material.',
        visualArrows: [
          { from: 'h5', to: 'f7', brush: 'red' },
          { from: 'c4', to: 'f7', brush: 'red' },
          { from: 'h5', to: 'e5', brush: 'red' },
        ],
        visualSquares: [
          { square: 'h5', brush: 'green' },
          { square: 'f7', brush: 'red' },
        ],
        sidelines: [
          {
            id: 'vi-frank-avoid-nxe4',
            kind: 'trap_avoid',
            title: 'Trampa 2: NUNCA recaptures 4.Cxe4? por la horquilla 4...d5!',
            deviator: 'w',
            triggerSan: 'Nxe4',
            replacesMainPly: true,
            verdict: 'mala',
            whyTempting:
              'Parece que el negro se dejó un caballo gratis en e4, pero tu alfil en c4 y tu caballo en e4 forman el blanco perfecto para un tenedor de peón.',
            steps: [
              {
                san: 'd5',
                explanation:
                  '4...d5! ataca simultáneamente tu alfil de c4 y tu caballo de e4; vas a perder una pieza o el centro entero.',
                arrows: [
                  { from: 'd5', to: 'c4', brush: 'red' },
                  { from: 'd5', to: 'e4', brush: 'red' },
                ],
                highlightSquares: [
                  { square: 'd5', brush: 'red' },
                  { square: 'c4', brush: 'red' },
                  { square: 'e4', brush: 'red' },
                ],
              },
              {
                san: 'Bxd5',
                explanation:
                  'Capturar en d5 no salva el caballo porque la dama negra retoma con ataque directo.',
                arrows: [{ from: 'd5', to: 'e4', brush: 'yellow' }],
                highlightSquares: [{ square: 'd5', brush: 'yellow' }],
              },
              {
                san: 'Qxd5',
                explanation:
                  'La dama centralizada en d5 ataca el caballo de e4 y presiona g2; las Negras quedan con ventaja enorme de centro y desarrollo.',
                arrows: [
                  { from: 'd5', to: 'e4', brush: 'red' },
                  { from: 'd5', to: 'g2', brush: 'red' },
                ],
                highlightSquares: [{ square: 'd5', brush: 'red' }],
              },
            ],
            memoryRule:
              'Contra 3.Ac4 Cxe4, JAMÁS juegues 4.Cxe4? por 4...d5!: tu respuesta única y feroz es 4.Dh5!.',
          },
        ],
      },
      7: {
        narracion:
          '4...Cd6 es la única defensa seria: cubre f7 y ataca tu alfil de c4 al mismo tiempo, obligándote a decidir cómo mantener el ataque.',
        realThreat: 'Ataca el alfil blanco en c4.',
        visualArrows: [
          { from: 'd6', to: 'f7', brush: 'yellow' },
          { from: 'd6', to: 'c4', brush: 'red' },
        ],
        visualSquares: [{ square: 'd6', brush: 'yellow' }],
        sidelines: [
          {
            id: 'vi-frank-trap-g6',
            kind: 'trap_punish',
            title: 'Error fatal 4...g6??: 5.Dxe5+ gana la torre de h8',
            deviator: 'b',
            triggerSan: 'g6',
            replacesMainPly: true,
            verdict: 'mala',
            whyTempting:
              'El rival intenta echar a la dama con ganancia de tiempo sin ver que el peón de e5 queda indefenso con jaque.',
            steps: [
              {
                san: 'Qxe5+',
                explanation:
                  '5.Dxe5+! da jaque al rey negro y ataca la torre de h8 al mismo tiempo.',
                arrows: [
                  { from: 'e5', to: 'e8', brush: 'red' },
                  { from: 'e5', to: 'h8', brush: 'red' },
                ],
                highlightSquares: [
                  { square: 'e5', brush: 'green' },
                  { square: 'h8', brush: 'red' },
                ],
              },
              {
                san: 'Qe7',
                explanation:
                  'Las Negras tapan el jaque para no perder la dama, pero la torre de la esquina ya no tiene salvación.',
                arrows: [{ from: 'e7', to: 'e5', brush: 'yellow' }],
                highlightSquares: [{ square: 'e7', brush: 'yellow' }],
              },
              {
                san: 'Qxh8',
                explanation:
                  '¡Torre limpia de ventaja en la jugada 6! La partida queda decidida al instante.',
                arrows: [{ from: 'h8', to: 'e5', brush: 'green' }],
                highlightSquares: [{ square: 'h8', brush: 'green' }],
              },
            ],
            memoryRule:
              'Si el rival responde 4...g6?? contra 4.Dh5!, come en e5 con jaque (5.Dxe5+) y cobra la torre de h8.',
          },
        ],
      },
      8: {
        narracion:
          '5.Ab3 retira el alfil manteniendo la mira láser sobre f7 y preparando el golpe Cb5 contra el defensor d6 y la casilla c7.',
        visualArrows: [
          { from: 'b3', to: 'f7', brush: 'red' },
          { from: 'c3', to: 'b5', brush: 'blue' },
        ],
        visualSquares: [{ square: 'b3', brush: 'green' }],
      },
      9: {
        narracion:
          '5...Cc6 defiende el peón de e5 y entra de lleno en la línea más sangrienta. (La alternativa moderna prudente es 5...Ae7).',
        visualArrows: [{ from: 'c6', to: 'e5', brush: 'yellow' }],
        visualSquares: [{ square: 'c6', brush: 'yellow' }],
      },
      10: {
        narracion:
          '¡6.Cb5! Golpe demoledor: ataca al caballo defensor de d6 y amenaza Cxd6+ seguido de mate en f7, además de vigilar c7.',
        realThreat: 'Amenaza 7.Cxd6+ seguido de Dxf7# o 7.Cxc7+ ganando la torre.',
        visualArrows: [
          { from: 'b5', to: 'd6', brush: 'red' },
          { from: 'b5', to: 'c7', brush: 'red' },
        ],
        visualSquares: [
          { square: 'b5', brush: 'green' },
          { square: 'd6', brush: 'red' },
        ],
      },
      11: {
        narracion:
          '6...g6 expulsa a la dama blanca de la quinta fila para desactivar Cxd6+ y f7, pero debilita de golpe todas las casillas oscuras del rey negro.',
        visualArrows: [{ from: 'g6', to: 'h5', brush: 'red' }],
        visualSquares: [
          { square: 'g6', brush: 'yellow' },
          { square: 'f6', brush: 'blue' },
        ],
      },
      12: {
        narracion:
          '7.Df3 mantiene intacta la amenaza de mate en f7 por la columna f y fuerza a las Negras a avanzar ...f5, debilitando aún más la diagonal a2-g8.',
        realThreat: 'Renueva la amenaza directa de mate 8.Dxf7# y 8.Cxd6+.',
        visualArrows: [
          { from: 'f3', to: 'f7', brush: 'red' },
          { from: 'b3', to: 'f7', brush: 'red' },
        ],
        visualSquares: [
          { square: 'f3', brush: 'green' },
          { square: 'f7', brush: 'red' },
        ],
      },
      13: {
        narracion:
          '7...f5 cierra la columna f con desesperación, pero abre de par en par la diagonal a2-g8 y deja libre la casilla d5 para la invasión de tu dama.',
        visualArrows: [{ from: 'f3', to: 'd5', brush: 'blue' }],
        visualSquares: [
          { square: 'f5', brush: 'yellow' },
          { square: 'd5', brush: 'blue' },
        ],
        sidelines: [
          {
            id: 'vi-frank-trap-nf5',
            kind: 'trap_punish',
            title: 'Error 7...Cf5?: 8.Dd5 sigue amenazando mate y c7',
            deviator: 'b',
            triggerSan: 'Nf5',
            replacesMainPly: true,
            verdict: 'mala',
            whyTempting:
              'Intentar bloquear la columna f con el caballo parece ahorrar el avance debilitador ...f5, pero abandona el control de c7.',
            steps: [
              {
                san: 'Qd5',
                explanation:
                  '8.Dd5! amenaza mate imparable en f7 y el salto Cxc7+ sobre rey y torre a la vez.',
                arrows: [
                  { from: 'd5', to: 'f7', brush: 'red' },
                  { from: 'b5', to: 'c7', brush: 'red' },
                ],
                highlightSquares: [
                  { square: 'd5', brush: 'green' },
                  { square: 'f7', brush: 'red' },
                ],
              },
              {
                san: 'Qe7',
                explanation:
                  'Única manera de cubrir f7, pero el peón de c7 cae con jaque doble.',
                arrows: [{ from: 'e7', to: 'f7', brush: 'yellow' }],
                highlightSquares: [{ square: 'c7', brush: 'red' }],
              },
              {
                san: 'Nxc7+',
                explanation:
                  '9.Cxc7+! gana la torre de a8 con posición completamente destrozada para el negro (sin el contrajuego que da ...f5).',
                arrows: [
                  { from: 'c7', to: 'e8', brush: 'red' },
                  { from: 'c7', to: 'a8', brush: 'red' },
                ],
                highlightSquares: [{ square: 'c7', brush: 'green' }],
              },
            ],
            memoryRule:
              'Tras 7.Df3, si el rival bloquea con 7...Cf5?, juega igualmente 8.Dd5! y 9.Cxc7+ ganando la torre sin compensación.',
          },
        ],
      },
      14: {
        narracion:
          '8.Dd5! La dama se planta en el corazón del tablero formando batería con el alfil de b3 sobre f7 y apoyando el tenedor Cxc7+.',
        realThreat: 'Amenaza 9.Dxf7# (mate) y 9.Cxc7+ ganando la torre de a8.',
        visualArrows: [
          { from: 'd5', to: 'f7', brush: 'red' },
          { from: 'b5', to: 'c7', brush: 'red' },
        ],
        visualSquares: [
          { square: 'd5', brush: 'green' },
          { square: 'c7', brush: 'red' },
        ],
      },
      15: {
        narracion:
          '8...De7 defiende f7 a toda costa, aceptando que tu caballo salte a c7 y robe la torre de la esquina.',
        visualArrows: [{ from: 'e7', to: 'f7', brush: 'yellow' }],
        visualSquares: [{ square: 'e7', brush: 'yellow' }],
      },
      16: {
        narracion:
          '¡9.Cxc7+! El clímax legendario del Frankenstein-Drácula: tenedor a rey y torre que quita el enroque al monarca negro.',
        realThreat: 'Jaque al rey negro y captura inminente de la torre de a8.',
        visualArrows: [
          { from: 'c7', to: 'e8', brush: 'red' },
          { from: 'c7', to: 'a8', brush: 'red' },
        ],
        visualSquares: [
          { square: 'c7', brush: 'green' },
          { square: 'a8', brush: 'red' },
        ],
      },
      17: {
        narracion:
          '9...Rd8 escapa del jaque y prepara ...b6/...Ab7 para intentar cazar tu caballo en a8. Ahora toca cobrar la torre, sacar tus piezas rápido (d3, Cf3) y explotar al rey negro en d8.',
        visualArrows: [{ from: 'd8', to: 'c7', brush: 'yellow' }],
        visualSquares: [{ square: 'd8', brush: 'red' }],
      },
    },
    planVisuals: {
      structureZones: [
        { square: 'c7', tone: 'green' },
        { square: 'a8', tone: 'red' },
        { square: 'd8', tone: 'red' },
        { square: 'f7', tone: 'red' },
      ],
      structureHighlights: [
        { square: 'c7', brush: 'green' },
        { square: 'd8', brush: 'red' },
      ],
      structureArrows: [
        { from: 'c7', to: 'a8', brush: 'green' },
        { from: 'b3', to: 'f7', brush: 'red' },
      ],
      whiteArrows: [
        { from: 'c7', to: 'a8', brush: 'green' },
        { from: 'd2', to: 'd3', brush: 'blue' },
        { from: 'g1', to: 'f3', brush: 'blue' },
      ],
      whiteHighlights: [
        { square: 'a8', brush: 'red' },
        { square: 'd5', brush: 'green' },
      ],
      whiteZones: [
        { square: 'd8', tone: 'red' },
        { square: 'e7', tone: 'red' },
      ],
      blackArrows: [
        { from: 'b7', to: 'b6', brush: 'yellow' },
        { from: 'c8', to: 'b7', brush: 'yellow' },
      ],
      blackHighlights: [
        { square: 'c7', brush: 'red' },
        { square: 'f5', brush: 'yellow' },
      ],
      blackZones: [
        { square: 'e5', tone: 'yellow' },
        { square: 'f5', tone: 'yellow' },
      ],
      linkedPawnStructureLabel: 'Desequilibrio táctico: torre ganada vs rey negro en d8',
      rememberSummary:
        'Ante 3...Cxe4? jamás recaptures (4...d5!); juega 4.Dh5! Cd6 5.Ab3 Cc6 6.Cb5! g6 7.Df3 f5 8.Dd5 De7 9.Cxc7+ y desarrolla rápido.',
    },
  },

  // =========================================================================
  // 5. SISTEMA MIESES (1.e4 e5 2.Cc3 Cc6 3.g3 Ac5 4.Ag2 d6 5.d3 Cf6 6.Ca4 Ab6 7.Cxb6 axb6 8.Ce2 O-O 9.O-O h6)
  // =========================================================================
  'vi-mieses': {
    plies: {
      0: {
        narracion:
          '1.e4 toma espacio en el centro y, combinado con el futuro fianchetto g3-Ag2, dará al alfil de rey una diagonal imponente.',
        visualArrows: [{ from: 'e4', to: 'd5', brush: 'green' }],
        visualSquares: [{ square: 'e4', brush: 'green' }],
      },
      1: {
        narracion:
          '1...e5 contesta en el centro. En el Sistema Mieses evitarás las líneas forzadas para superar al rival en estrategia pura.',
        visualArrows: [{ from: 'e5', to: 'd4', brush: 'yellow' }],
        visualSquares: [{ square: 'e5', brush: 'yellow' }],
      },
      2: {
        narracion:
          '2.Cc3 controla d5 y deja abierto el flanco de rey para elegir entre el gambito f4 o el sutil fianchetto 3.g3.',
        visualArrows: [
          { from: 'c3', to: 'd5', brush: 'green' },
          { from: 'c3', to: 'e4', brush: 'green' },
        ],
        visualSquares: [{ square: 'c3', brush: 'green' }],
      },
      3: {
        narracion:
          '2...Cc6 defiende e5 y fija d4. Esta jugada permite tanto el Mieses posicional como el salvaje Gambito Vienés original (3.f4).',
        visualArrows: [{ from: 'c6', to: 'd4', brush: 'yellow' }],
        visualSquares: [{ square: 'c6', brush: 'yellow' }],
      },
      4: {
        narracion:
          '3.g3 inaugura el Sistema Mieses: el alfil de g2 dominará la gran diagonal h1-a8, blindará tu enroque y respaldará el golpe futuro f4.',
        visualArrows: [
          { from: 'f1', to: 'g2', brush: 'blue' },
          { from: 'f2', to: 'f4', brush: 'blue' },
        ],
        visualSquares: [
          { square: 'g3', brush: 'green' },
          { square: 'g2', brush: 'blue' },
        ],
        sidelines: [
          {
            id: 'vi-mieses-alt-allgaier',
            kind: 'own_alt',
            title: 'Alternativa romántica: 3.f4 exf4 4.Cf3 g5 (ruta Hamppe-Muzio / Allgaier)',
            deviator: 'w',
            triggerSan: 'f4',
            replacesMainPly: true,
            verdict: 'buena',
            whyTempting:
              'Contra 2...Cc6 el gambito 3.f4 es un sacrificio de verdad (no existe e5 echando un caballo de f6) y conduce a ataques clásicos violentos.',
            steps: [
              {
                san: 'exf4',
                explanation:
                  'Las Negras aceptan el peón: sin caballo en f6, aquí capturar sí es teóricamente sólido.',
                arrows: [{ from: 'f4', to: 'e3', brush: 'yellow' }],
                highlightSquares: [{ square: 'f4', brush: 'yellow' }],
              },
              {
                san: 'Nf3',
                explanation:
                  '4.Cf3 frena el jaque ...Dh4+ y prepara Ac4 o d4 abriendo líneas contra f7.',
                arrows: [{ from: 'f3', to: 'h4', brush: 'green' }],
                highlightSquares: [{ square: 'f3', brush: 'green' }],
              },
              {
                san: 'g5',
                explanation:
                  'Las Negras intentan aferrarse al peón de f4 debilitando todo su flanco de rey.',
                arrows: [{ from: 'g5', to: 'f4', brush: 'yellow' }],
                highlightSquares: [{ square: 'g5', brush: 'yellow' }],
              },
              {
                san: 'h4',
                explanation:
                  '5.h4! rompe la cadena negra: si 5...g4, puedes elegir entre 6.Cg5 (Allgaier con Cxf7!) o enrocar sacrificando pieza (Muzio).',
                arrows: [{ from: 'h4', to: 'g5', brush: 'red' }],
                highlightSquares: [{ square: 'h4', brush: 'green' }],
              },
            ],
            memoryRule:
              'Contra 2...Cc6, 3.g3 es el camino estratégico seguro; 3.f4 abre la puerta a los sacrificios románticos Muzio y Allgaier.',
          },
        ],
      },
      5: {
        narracion:
          '3...Ac5 coloca el alfil en su diagonal activa hacia f2, pero en este esquema ese alfil se convierte en el blanco perfecto de tu futura maniobra Ca4.',
        visualArrows: [{ from: 'c5', to: 'f2', brush: 'red' }],
        visualSquares: [{ square: 'c5', brush: 'yellow' }],
      },
      6: {
        narracion:
          '4.Ag2 instala el alfil en la gran diagonal controlando d5 y protegiendo el flanco de rey. Junto con Cc3, ejerces un control férreo sobre d5.',
        visualArrows: [
          { from: 'g2', to: 'd5', brush: 'green' },
          { from: 'c3', to: 'd5', brush: 'green' },
        ],
        visualSquares: [
          { square: 'g2', brush: 'green' },
          { square: 'd5', brush: 'blue' },
        ],
      },
      7: {
        narracion:
          '4...d6 consolida e5 y abre la diagonal del alfil de c8.',
        visualArrows: [{ from: 'd6', to: 'e5', brush: 'yellow' }],
        visualSquares: [{ square: 'd6', brush: 'yellow' }],
      },
      8: {
        narracion:
          '5.d3 sostiene e4, abre la diagonal al alfil de c1 y prepara tanto 6.Ca4 como el despliegue Ce2 + O-O + f4.',
        visualArrows: [
          { from: 'd3', to: 'e4', brush: 'green' },
          { from: 'c3', to: 'a4', brush: 'blue' },
        ],
        visualSquares: [{ square: 'd3', brush: 'green' }],
      },
      9: {
        narracion:
          '5...Cf6 desarrolla el caballo de rey de manera natural preparando el enroque corto.',
        visualArrows: [{ from: 'f6', to: 'd5', brush: 'yellow' }],
        visualSquares: [{ square: 'f6', brush: 'yellow' }],
        sidelines: [
          {
            id: 'vi-mieses-trap-qf6',
            kind: 'trap_punish',
            title: 'Ataque prematuro 5...Df6?: Cd5 castiga la dama expuesta',
            deviator: 'b',
            triggerSan: 'Qf6',
            replacesMainPly: true,
            verdict: 'mala',
            whyTempting:
              'Un clásico de partidas rápidas: el negro busca mate rápido en f2 antes de desarrollar sus piezas menores.',
            steps: [
              {
                san: 'Nf3',
                explanation:
                  '6.Cf3! defiende f2 limpiamente desarrollando una pieza y dejando lista la amenaza Cd5.',
                arrows: [{ from: 'c3', to: 'd5', brush: 'blue' }],
                highlightSquares: [{ square: 'f3', brush: 'green' }],
              },
              {
                san: 'Bg4',
                explanation:
                  'Las Negras intentan clavar el caballo defensor, pero subestiman el salto central.',
                arrows: [{ from: 'g4', to: 'f3', brush: 'yellow' }],
                highlightSquares: [{ square: 'g4', brush: 'yellow' }],
              },
              {
                san: 'Nd5',
                explanation:
                  '7.Cd5! ataca la dama negra y amenaza 8.Cxc7+ ganando la torre de a8; el negro pierde tiempos decisivos.',
                arrows: [
                  { from: 'd5', to: 'f6', brush: 'red' },
                  { from: 'd5', to: 'c7', brush: 'red' },
                ],
                highlightSquares: [
                  { square: 'd5', brush: 'green' },
                  { square: 'c7', brush: 'red' },
                ],
              },
            ],
            memoryRule:
              'Contra salidas tempranas de dama a f6 mirando f2, desarrolla con Cf3 y golpea con Cd5 atacando dama y c7.',
          },
        ],
      },
      10: {
        narracion:
          '6.Ca4! caza al alfil negro de c5 en el momento exacto: sin el alfil de casillas negras, el negro sufrirá en toda la partida contra tu pareja de alfiles y tu futuro ataque f4.',
        realThreat: 'Amenaza 7.Cxc5 obteniendo la pareja de alfiles y mejor estructura.',
        visualArrows: [{ from: 'a4', to: 'c5', brush: 'red' }],
        visualSquares: [
          { square: 'a4', brush: 'green' },
          { square: 'c5', brush: 'red' },
        ],
      },
      11: {
        narracion:
          '6...Ab6 acepta que captures en b6 para abrir su columna a. Cualquier otra retirada cede espacio o casillas centrales.',
        visualArrows: [{ from: 'a8', to: 'a4', brush: 'yellow' }],
        visualSquares: [{ square: 'b6', brush: 'yellow' }],
        sidelines: [
          {
            id: 'vi-mieses-trap-bb4',
            kind: 'trap_punish',
            title: 'Retirada errónea 6...Ab4+?: ganas espacio gratis en el ala de dama',
            deviator: 'b',
            triggerSan: 'Bb4+',
            replacesMainPly: true,
            verdict: 'imprecisa',
            whyTempting:
              'El negro quiere salvar su alfil con jaque, pero acaba regalando tiempos de expansión a tus peones.',
            steps: [
              {
                san: 'c3',
                explanation:
                  '7.c3! bloquea el jaque atacando el alfil y preparando el avance b4.',
                arrows: [
                  { from: 'c3', to: 'b4', brush: 'red' },
                  { from: 'b2', to: 'b4', brush: 'blue' },
                ],
                highlightSquares: [{ square: 'c3', brush: 'green' }],
              },
              {
                san: 'Ba5',
                explanation:
                  'El alfil queda mal colocado en el borde y sigue bajo la persecución de tus peones.',
                arrows: [{ from: 'b2', to: 'b4', brush: 'blue' }],
                highlightSquares: [{ square: 'a5', brush: 'red' }],
              },
              {
                san: 'b4',
                explanation:
                  '8.b4! gana un enorme espacio en el flanco de dama y obliga al alfil a volver a b6, donde igualmente podrás cambiarlo cuando quieras.',
                arrows: [{ from: 'b4', to: 'a5', brush: 'red' }],
                highlightSquares: [{ square: 'b4', brush: 'green' }],
              },
            ],
            memoryRule:
              'Si el rival escapa de Ca4 con ...Ab4+?, empújalo con c3 y b4 ganando espacio gratis antes de rematar en b6.',
          },
        ],
      },
      12: {
        narracion:
          '7.Cxb6 cobra el objetivo estratégico: eliminas el buen alfil negro y dejas doblados sus peones en la columna b.',
        visualArrows: [{ from: 'g2', to: 'b7', brush: 'green' }],
        visualSquares: [{ square: 'b6', brush: 'green' }],
      },
      13: {
        narracion:
          '7...axb6 abre la columna a para la torre negra, pero los peones en b6 y b7 serán objetivos estáticos a largo plazo.',
        visualArrows: [{ from: 'a8', to: 'a3', brush: 'yellow' }],
        visualSquares: [{ square: 'b6', brush: 'yellow' }],
      },
      14: {
        narracion:
          '8.Ce2 es clave en el Mieses: el caballo se desarrolla sin obstruir ni al alfil de g2 ni al peón de f2, dejando todo listo para O-O y f4.',
        visualArrows: [
          { from: 'g2', to: 'd5', brush: 'green' },
          { from: 'f2', to: 'f4', brush: 'blue' },
        ],
        visualSquares: [{ square: 'e2', brush: 'green' }],
      },
      15: {
        narracion:
          '8...O-O asegura el rey negro antes de preparar ...Ae6 o ...Cd4.',
        visualArrows: [{ from: 'c8', to: 'e6', brush: 'yellow' }],
        visualSquares: [{ square: 'g8', brush: 'yellow' }],
      },
      16: {
        narracion:
          '9.O-O completa el desarrollo del rey y deja tu torre en f1 preparada para respaldar la inminente ruptura f4.',
        visualArrows: [{ from: 'f2', to: 'f4', brush: 'blue' }],
        visualSquares: [{ square: 'g1', brush: 'green' }],
        zoneSquares: [
          { square: 'f4', tone: 'green' },
          { square: 'f5', tone: 'green' },
        ],
      },
      17: {
        narracion:
          '9...h6 evita la clavada Ag5. Desde aquí tu plan es cristalino: h3 si conviene, f4 para abrir la columna f y hacer brillar tu pareja de alfiles.',
        visualArrows: [{ from: 'h6', to: 'g5', brush: 'yellow' }],
        visualSquares: [{ square: 'h6', brush: 'yellow' }],
      },
    },
    planVisuals: {
      structureZones: [
        { square: 'b6', tone: 'red' },
        { square: 'b7', tone: 'red' },
        { square: 'f4', tone: 'green' },
        { square: 'g2', tone: 'green' },
      ],
      structureHighlights: [
        { square: 'g2', brush: 'green' },
        { square: 'b6', brush: 'red' },
      ],
      structureArrows: [
        { from: 'g2', to: 'b7', brush: 'green' },
        { from: 'f2', to: 'f4', brush: 'blue' },
      ],
      whiteArrows: [
        { from: 'f2', to: 'f4', brush: 'green' },
        { from: 'c1', to: 'e3', brush: 'blue' },
        { from: 'g2', to: 'd5', brush: 'green' },
      ],
      whiteHighlights: [
        { square: 'g2', brush: 'green' },
        { square: 'f4', brush: 'blue' },
      ],
      whiteZones: [
        { square: 'f4', tone: 'green' },
        { square: 'f5', tone: 'green' },
        { square: 'g6', tone: 'green' },
      ],
      blackArrows: [
        { from: 'a8', to: 'a4', brush: 'yellow' },
        { from: 'c8', to: 'e6', brush: 'yellow' },
      ],
      blackHighlights: [
        { square: 'a8', brush: 'yellow' },
        { square: 'd5', brush: 'yellow' },
      ],
      blackZones: [
        { square: 'a4', tone: 'yellow' },
        { square: 'a5', tone: 'yellow' },
      ],
      linkedPawnStructureLabel: 'Fianchetto Mieses + pareja de alfiles contra peones doblados',
      rememberSummary:
        'Monta g3-Ag2-d3, caza el alfil de c5 con Ca4-Cxb6, desarrolla el caballo por e2 (nunca f3) y lanza f4 tras enrocar.',
    },
  },

  // =========================================================================
  // 6. VARIANTE FALKBEER (1.e4 e5 2.Cc3 Cf6 3.g3 d5 4.exd5 Cxd5 5.Ag2 Cxc3 6.bxc3 Ad6 7.Cf3 O-O 8.O-O Cc6 9.d3 Te8)
  // =========================================================================
  'vi-falkbeer': {
    plies: {
      0: {
        narracion:
          '1.e4 abre el centro. En esta variante verás cómo responder con el elegante fianchetto 3.g3 cuando el negro juega 2...Cf6 y golpea de inmediato con 3...d5.',
        visualArrows: [{ from: 'e4', to: 'd5', brush: 'green' }],
        visualSquares: [{ square: 'e4', brush: 'green' }],
      },
      1: {
        narracion:
          '1...e5 disputa el centro y deja abierto el paso para el desarrollo del flanco de rey.',
        visualArrows: [{ from: 'e5', to: 'd4', brush: 'yellow' }],
        visualSquares: [{ square: 'e5', brush: 'yellow' }],
      },
      2: {
        narracion:
          '2.Cc3 defiende e4 y te ofrece elegir en la jugada 3 entre ataque directo (f4) o presión de élite con fianchetto (g3).',
        visualArrows: [
          { from: 'c3', to: 'e4', brush: 'green' },
          { from: 'c3', to: 'd5', brush: 'green' },
        ],
        visualSquares: [{ square: 'c3', brush: 'green' }],
      },
      3: {
        narracion:
          '2...Cf6 ataca e4 y prepara la ruptura central ...d5 si no empujas el gambito.',
        visualArrows: [{ from: 'f6', to: 'e4', brush: 'red' }],
        visualSquares: [{ square: 'f6', brush: 'yellow' }],
      },
      4: {
        narracion:
          '3.g3 prepara Ag2 para dominar la gran diagonal h1-a8. Si el negro responde ahora con ...d5, tu alfil de g2 nacerá atacando de lleno la pieza que recaptura en d5.',
        visualArrows: [
          { from: 'f1', to: 'g2', brush: 'blue' },
          { from: 'g2', to: 'd5', brush: 'blue' },
        ],
        visualSquares: [{ square: 'g3', brush: 'green' }],
      },
      5: {
        narracion:
          '3...d5 golpea el centro aprovechando que aún no has jugado d3. Es la respuesta más combativa contra 3.g3.',
        realThreat: 'Ataca el peón de e4 y busca ganar espacio central.',
        visualArrows: [{ from: 'd5', to: 'e4', brush: 'red' }],
        visualSquares: [{ square: 'd5', brush: 'yellow' }],
      },
      6: {
        narracion:
          '4.exd5 despeja la gran diagonal h1-a8 justo antes de que tu alfil ocupe g2, obligando al caballo negro a quedar expuesto en d5.',
        visualArrows: [{ from: 'f1', to: 'g2', brush: 'blue' }],
        visualSquares: [{ square: 'd5', brush: 'green' }],
      },
      7: {
        narracion:
          '4...Cxd5 centraliza el caballo y busca cambiar en c3 para doblarte peones, pero regala tiempos a tu alfil de g2.',
        visualArrows: [{ from: 'd5', to: 'c3', brush: 'yellow' }],
        visualSquares: [{ square: 'd5', brush: 'yellow' }],
        sidelines: [
          {
            id: 'vi-falkbeer-trap-bg4',
            kind: 'trap_punish',
            title: 'Desvío 4...Ag4?: 5.Cge2 bloquea fácil y conserva la diagonal',
            deviator: 'b',
            triggerSan: 'Bg4',
            replacesMainPly: true,
            verdict: 'imprecisa',
            whyTempting:
              'El negro intenta fastidiar a la dama antes de recapturar en d5 para descolocar tus piezas.',
            steps: [
              {
                san: 'Nge2',
                explanation:
                  '5.Cge2! bloquea el ataque sin debilitar f3 y prepara Ag2 + h3 ganando tiempos sobre el alfil.',
                arrows: [
                  { from: 'e2', to: 'c3', brush: 'green' },
                  { from: 'f1', to: 'g2', brush: 'blue' },
                ],
                highlightSquares: [{ square: 'e2', brush: 'green' }],
              },
              {
                san: 'Nxd5',
                explanation:
                  'Las Negras recuperan el peón, pero su alfil de g4 quedó fuera de lugar.',
                arrows: [{ from: 'd5', to: 'c3', brush: 'yellow' }],
                highlightSquares: [{ square: 'd5', brush: 'yellow' }],
              },
              {
                san: 'Bg2',
                explanation:
                  '6.Ag2! ataca d5 y proyecta rayos X hasta b7; si cambian en c3, recapturas con bxc3 manteniendo enorme iniciativa.',
                arrows: [
                  { from: 'g2', to: 'd5', brush: 'red' },
                  { from: 'g2', to: 'b7', brush: 'blue' },
                ],
                highlightSquares: [{ square: 'g2', brush: 'green' }],
              },
            ],
            memoryRule:
              'Si el negro intercala 4...Ag4? antes de retomar en d5, tapa tranquilo con 5.Cge2 y despliega Ag2 con ganancia de tiempo.',
          },
        ],
      },
      8: {
        narracion:
          '5.Ag2 desarrolla con ganancia de tiempo atacando el caballo de d5 y lanzando rayos X sobre el peón de b7.',
        realThreat: 'Ataca al caballo de d5 (dos atacantes contra la sola dama negra) y mira a b7.',
        visualArrows: [
          { from: 'g2', to: 'd5', brush: 'red' },
          { from: 'c3', to: 'd5', brush: 'red' },
          { from: 'g2', to: 'b7', brush: 'blue' },
        ],
        visualSquares: [
          { square: 'g2', brush: 'green' },
          { square: 'd5', brush: 'red' },
        ],
      },
      9: {
        narracion:
          '5...Cxc3 evita perder el caballo y te obliga a doblar peones en la columna c, pero a cambio abrirás la columna b para tu torre.',
        visualArrows: [{ from: 'c3', to: 'd1', brush: 'yellow' }],
        visualSquares: [{ square: 'c3', brush: 'yellow' }],
        sidelines: [
          {
            id: 'vi-falkbeer-trap-nb6',
            kind: 'trap_punish',
            title: 'Retirada pasiva 5...Cb6?: te deja estructura intacta y ventaja de desarrollo',
            deviator: 'b',
            triggerSan: 'Nb6',
            replacesMainPly: true,
            verdict: 'imprecisa',
            whyTempting:
              'Evitar el cambio en c3 parece conservar el caballo, pero cede la iniciativa y te deja sin ninguna debilidad en el ala de dama.',
            steps: [
              {
                san: 'Nf3',
                explanation:
                  '6.Cf3! ataca el peón de e5 y prepara enroque rápido + Te1 + d4.',
                arrows: [{ from: 'f3', to: 'e5', brush: 'red' }],
                highlightSquares: [{ square: 'f3', brush: 'green' }],
              },
              {
                san: 'Nc6',
                explanation:
                  'Las Negras defienden e5, pero su caballo de b6 estorba al peón de b7 y queda pasivo.',
                arrows: [{ from: 'c6', to: 'e5', brush: 'yellow' }],
                highlightSquares: [{ square: 'b6', brush: 'red' }],
              },
              {
                san: 'O-O',
                explanation:
                  '7.O-O deja listo Te1 y d4 con una posición mucho más activa y sin peones doblados.',
                arrows: [{ from: 'd2', to: 'd4', brush: 'blue' }],
                highlightSquares: [{ square: 'g1', brush: 'green' }],
              },
            ],
            memoryRule:
              'Si el rival retira 5...Cb6? en vez de cambiar en c3, juega Cf3, O-O, Te1 y d4 disfrutando de estructura limpia.',
          },
        ],
      },
      10: {
        narracion:
          '6.bxc3! Recaptura hacia el centro: refuerza el futuro avance d4, abre la columna b para Tb1 sobre b7 y mantiene vivas las damas para atacar.',
        visualArrows: [
          { from: 'c3', to: 'd4', brush: 'green' },
          { from: 'a1', to: 'b1', brush: 'blue' },
        ],
        visualSquares: [{ square: 'c3', brush: 'green' }],
        zoneSquares: [
          { square: 'b5', tone: 'blue' },
          { square: 'b6', tone: 'blue' },
          { square: 'b7', tone: 'red' },
        ],
        sidelines: [
          {
            id: 'vi-falkbeer-avoid-dxc3',
            kind: 'trap_avoid',
            title: 'Evita 6.dxc3?: cambia damas y pierdes el derecho al enroque',
            deviator: 'w',
            triggerSan: 'dxc3',
            replacesMainPly: true,
            verdict: 'imprecisa',
            whyTempting:
              'Abrir la diagonal del alfil de c1 parece rápido, pero entrega la iniciativa y deja tu rey sin enroque.',
            steps: [
              {
                san: 'Qxd1+',
                explanation:
                  '6...Dxd1+! fuerza el cambio de damas quitándote el derecho a enrocar y apagando tu ataque.',
                arrows: [{ from: 'd1', to: 'e1', brush: 'red' }],
                highlightSquares: [{ square: 'd1', brush: 'red' }],
              },
              {
                san: 'Kxd1',
                explanation:
                  'Tu rey queda varado en el centro y tus peones doblados de la columna c se vuelven una debilidad de final.',
                arrows: [{ from: 'd1', to: 'e2', brush: 'yellow' }],
                highlightSquares: [{ square: 'd1', brush: 'red' }],
              },
              {
                san: 'Nc6',
                explanation:
                  'Las Negras se desarrollan sin peligro y presionan tu estructura dañada sin temer ningún ataque.',
                arrows: [{ from: 'c6', to: 'd4', brush: 'yellow' }],
                highlightSquares: [{ square: 'c3', brush: 'red' }],
              },
            ],
            memoryRule:
              'En la Falkbeer tras 5...Cxc3, recaptura SIEMPRE 6.bxc3 para abrir la columna b y apoyar d4.',
          },
        ],
      },
      11: {
        narracion:
          '6...Ad6 defiende sólidamente el peón de e5 y despeja el flanco de rey para enrocar.',
        visualArrows: [{ from: 'd6', to: 'e5', brush: 'yellow' }],
        visualSquares: [{ square: 'd6', brush: 'yellow' }],
      },
      12: {
        narracion:
          '7.Cf3 desarrolla el caballo presionando e5 y preparando el enroque rápido para activar la torre en e1.',
        visualArrows: [
          { from: 'f3', to: 'e5', brush: 'green' },
          { from: 'e1', to: 'g1', brush: 'blue' },
        ],
        visualSquares: [{ square: 'f3', brush: 'green' }],
      },
      13: {
        narracion:
          '7...O-O asegura el rey negro antes de sacar las piezas del flanco de dama.',
        visualArrows: [{ from: 'f8', to: 'e8', brush: 'yellow' }],
        visualSquares: [{ square: 'g8', brush: 'yellow' }],
      },
      14: {
        narracion:
          '8.O-O completa el desarrollo del rey y deja libres las dos torres para ocupar las columnas abiertas b1 y e1.',
        visualArrows: [
          { from: 'f1', to: 'e1', brush: 'blue' },
          { from: 'a1', to: 'b1', brush: 'blue' },
        ],
        visualSquares: [{ square: 'g1', brush: 'green' }],
      },
      15: {
        narracion:
          '8...Cc6 desarrolla el segundo caballo sosteniendo e5 y vigilando b4 y d4.',
        visualArrows: [{ from: 'c6', to: 'e5', brush: 'yellow' }],
        visualSquares: [{ square: 'c6', brush: 'yellow' }],
      },
      16: {
        narracion:
          '9.d3 abre la diagonal al alfil de c1, impide ...e4 molesto y prepara Tb1, Te1 y el avance oportuno d4.',
        visualArrows: [
          { from: 'd3', to: 'e4', brush: 'green' },
          { from: 'c1', to: 'e3', brush: 'blue' },
        ],
        visualSquares: [{ square: 'd3', brush: 'green' }],
      },
      17: {
        narracion:
          '9...Te8 sobreprotege e5 y activa la torre. A partir de aquí tu plan es doblar presión con Tb1 sobre b7, Te1 y romper con d4 o c4 en el momento exacto.',
        visualArrows: [{ from: 'e8', to: 'e5', brush: 'yellow' }],
        visualSquares: [{ square: 'e8', brush: 'yellow' }],
      },
    },
    planVisuals: {
      structureZones: [
        { square: 'b5', tone: 'green' },
        { square: 'b6', tone: 'green' },
        { square: 'b7', tone: 'red' },
        { square: 'd4', tone: 'blue' },
      ],
      structureHighlights: [
        { square: 'g2', brush: 'green' },
        { square: 'b7', brush: 'red' },
      ],
      structureArrows: [
        { from: 'g2', to: 'b7', brush: 'green' },
        { from: 'a1', to: 'b1', brush: 'blue' },
      ],
      whiteArrows: [
        { from: 'a1', to: 'b1', brush: 'green' },
        { from: 'f1', to: 'e1', brush: 'blue' },
        { from: 'd3', to: 'd4', brush: 'blue' },
      ],
      whiteHighlights: [
        { square: 'b7', brush: 'red' },
        { square: 'g2', brush: 'green' },
      ],
      whiteZones: [
        { square: 'b6', tone: 'green' },
        { square: 'b7', tone: 'red' },
      ],
      blackArrows: [
        { from: 'c8', to: 'f5', brush: 'yellow' },
        { from: 'e8', to: 'e5', brush: 'yellow' },
      ],
      blackHighlights: [
        { square: 'e5', brush: 'yellow' },
        { square: 'c3', brush: 'red' },
      ],
      blackZones: [
        { square: 'e5', tone: 'yellow' },
        { square: 'd6', tone: 'yellow' },
      ],
      linkedPawnStructureLabel: 'Columna b abierta + alfil fianchetado en g2 contra b7',
      rememberSummary:
        'Tras 3.g3 d5 4.exd5 Cxd5 5.Ag2 Cxc3, recaptura SIEMPRE 6.bxc3 (nunca dxc3) para bombardear b7 con Tb1 + Ag2 y romper con d4.',
    },
  },
};
