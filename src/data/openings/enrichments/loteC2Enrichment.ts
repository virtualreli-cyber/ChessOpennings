import type { RepertoireEnrichmentMap } from '../enrichmentLoader';

// ============================================================================
// 1. APERTURA BIRD (bird) — 6 LÍNEAS ENRIQUECIDAS + TRAMPAS DEL PDF
// ============================================================================

export const BIRD_ENRICHMENT: RepertoireEnrichmentMap = {
  // 1. GAMBITO FROM PRINCIPAL
  // 0:f4 1:e5 2:fxe5 3:d6 4:exd6 5:Bxd6 6:Nf3 7:g5 8:g3 9:g4 10:Nh4 11:Ne7 12:d4 13:Ng6 14:Nxg6 15:hxg6 16:Qd3 17:Nc6
  'bird-from-main': {
    plies: {
      0: {
        narracion:
          'Con 1.f4 planteas una Holandesa con colores cambiados y un tiempo extra: dominas e5 desde el primer movimiento, pero el precio es inmediato y real —la diagonal e1-h4 queda expuesta y exige atención constante.',
        visualArrows: [
          { from: 'f4', to: 'e5', brush: 'green' },
          { from: 'f4', to: 'g5', brush: 'blue' },
        ],
        visualSquares: [
          { square: 'f4', brush: 'green' },
          { square: 'e5', brush: 'yellow' },
        ],
        zoneSquares: [
          { square: 'e1', tone: 'red' },
          { square: 'f2', tone: 'red' },
          { square: 'g3', tone: 'red' },
          { square: 'h4', tone: 'red' },
        ],
      },
      1: {
        narracion:
          '1...e5 lanza el Gambito From: el negro entrega un peón para abrir la diagonal e1-h4 antes de que puedas enrocar. Es objetivamente arriesgado para el negro, pero castiga con mate cualquier improvisación blanca.',
        realThreat: 'Ataca f4 y prepara abrir la diagonal hacia h4 si las Blancas cometen un descuido.',
        visualArrows: [
          { from: 'e5', to: 'f4', brush: 'red' },
          { from: 'd8', to: 'h4', brush: 'red' },
        ],
        visualSquares: [
          { square: 'e5', brush: 'yellow' },
          { square: 'h4', brush: 'red' },
        ],
      },
      2: {
        narracion:
          '2.fxe5 acepta el reto. Jamás avances 2.g4?? aquí (sería mate en una con 2...Dh4#). Con el peón en e5 controlas d6 y f6, pero a partir de ahora cada jugada blanca debe vigilar h4 por encima de todo.',
        visualArrows: [
          { from: 'e5', to: 'd6', brush: 'green' },
          { from: 'e5', to: 'f6', brush: 'green' },
        ],
        visualSquares: [{ square: 'e5', brush: 'green' }],
        zoneSquares: [{ square: 'h4', tone: 'red' }],
        sidelines: [
          {
            id: 'bird-from-own-e4-kg',
            kind: 'own_alt',
            title: 'Alternativa práctica: 2.e4 transpone al Gambito de Rey',
            deviator: 'w',
            triggerSan: 'e4',
            replacesMainPly: true,
            verdict: 'buena',
            whyTempting:
              'Si no deseas memorizar la receta táctica exacta contra el Gambito From, 2.e4 lleva de inmediato a posiciones conocidas del Gambito de Rey.',
            steps: [
              {
                san: 'exf4',
                explanation:
                  'Las Negras aceptan el Gambito de Rey abriendo líneas, pero tu peón central ya controla d5 y f5.',
                arrows: [{ from: 'f4', to: 'e3', brush: 'yellow' }],
                highlightSquares: [{ square: 'f4', brush: 'yellow' }],
              },
              {
                san: 'Nf3',
                explanation:
                  '3.Cf3 vuelve a sellar h4 con naturalidad y prepara d4 y Ac4 con juego romántico muy activo.',
                arrows: [
                  { from: 'f3', to: 'h4', brush: 'green' },
                  { from: 'd2', to: 'd4', brush: 'blue' },
                ],
                highlightSquares: [{ square: 'f3', brush: 'green' }],
              },
            ],
            memoryRule:
              'Si prefieres evitar el camino estrecho del From, 2.e4 transpone limpiamente al Gambito de Rey.',
          },
        ],
      },
      6: {
        narracion:
          '4.Cf3 es el tapón imprescindible del From: controla h4 y frena de golpe la entrada de la dama negra. Desarrollar primero 4.Cc3?? o tapar con 4.g3? sin caballo en f3 permite ataques ganadores sobre tu rey en e1.',
        visualArrows: [
          { from: 'f3', to: 'h4', brush: 'green' },
          { from: 'f3', to: 'e5', brush: 'blue' },
        ],
        visualSquares: [
          { square: 'f3', brush: 'green' },
          { square: 'h4', brush: 'green' },
        ],
        sidelines: [
          {
            id: 'bird-from-trap-nc3',
            kind: 'trap_avoid',
            title: 'Trampa 1 del PDF: 4.Cc3?? en el From recibe mate en tres',
            deviator: 'w',
            triggerSan: 'Nc3',
            replacesMainPly: true,
            verdict: 'trampa',
            whyTempting:
              'Sacar el caballo de dama parece un desarrollo natural y activo, pero deja completamente abierta la casilla h4.',
            steps: [
              {
                san: 'Qh4+',
                explanation:
                  '4...Dh4+ castiga al instante el olvido de Cf3 y obliga a interponer el peón de g.',
                arrows: [{ from: 'h4', to: 'e1', brush: 'red' }],
                highlightSquares: [{ square: 'h4', brush: 'red' }],
              },
              {
                san: 'g3',
                explanation:
                  'Única respuesta legal, pero el alfil negro de d6 ya esperaba justo este momento.',
                arrows: [{ from: 'd6', to: 'g3', brush: 'red' }],
                highlightSquares: [{ square: 'g3', brush: 'red' }],
              },
              {
                san: 'Qxg3+',
                explanation:
                  '5...Dxg3+! sacrifica la dama para demoler el escudo del rey blanco.',
                arrows: [{ from: 'g3', to: 'e1', brush: 'red' }],
                highlightSquares: [{ square: 'g3', brush: 'red' }],
              },
              {
                san: 'hxg3',
                explanation: 'La captura es forzada y despeja la diagonal mortal para el alfil de d6.',
                arrows: [{ from: 'd6', to: 'g3', brush: 'red' }],
              },
              {
                san: 'Bxg3#',
                explanation: '6...Axg3# es jaque mate puro gracias a la batería sobre la diagonal e1-h4.',
                arrows: [{ from: 'g3', to: 'e1', brush: 'red' }],
                highlightSquares: [{ square: 'e1', brush: 'red' }],
              },
            ],
            memoryRule:
              'En el Gambito From, 4.Cf3 va SIEMPRE antes que cualquier otra pieza: 4.Cc3?? es mate forzado.',
          },
          {
            id: 'bird-from-trap-g3',
            kind: 'trap_avoid',
            title: 'Trampa 2 del PDF: 4.g3? sin Cf3 abre la columna h',
            deviator: 'w',
            triggerSan: 'g3',
            replacesMainPly: true,
            verdict: 'mala',
            whyTempting:
              'Avanzar 4.g3 parece cerrar la diagonal de forma definitiva sin mover el caballo, pero crea un gancho perfecto para la avalancha negra ...h5-h4.',
            steps: [
              {
                san: 'h5',
                explanation:
                  '4...h5! lanza el peón ariete para demoler el soporte de g3 y abrir la columna h a la torre de h8.',
                arrows: [{ from: 'h5', to: 'h4', brush: 'red' }],
                highlightSquares: [{ square: 'h5', brush: 'yellow' }],
              },
              {
                san: 'Nf3',
                explanation:
                  'Ahora Cf3 llega tarde porque el golpe ...h4 ya destroza la coordinación defensiva del flanco de rey.',
                arrows: [{ from: 'f3', to: 'h4', brush: 'yellow' }],
              },
              {
                san: 'h4',
                explanation:
                  '5...h4! ataca g3 y fuerza la apertura de la columna h con gran ventaja táctica para las Negras.',
                arrows: [
                  { from: 'h4', to: 'g3', brush: 'red' },
                  { from: 'h8', to: 'h4', brush: 'red' },
                ],
                highlightSquares: [{ square: 'h4', brush: 'red' }],
              },
            ],
            memoryRule:
              'Primero 4.Cf3 y solo ante 4...g5 se responde 5.g3: jugar 4.g3 antes entrega la columna h a ...h5-h4.',
          },
        ],
      },
      8: {
        narracion:
          '5.g3 es la respuesta exacta ante 4...g5: frena el ataque de la batería negra en d6 y prepara la retirada salvadora Ch4 cuando llegue ...g4. Aunque debilita casillas claras, tu rey aún no ha enrocado y la prioridad es cerrar la diagonal.',
        visualArrows: [
          { from: 'g3', to: 'h4', brush: 'green' },
          { from: 'f3', to: 'h4', brush: 'blue' },
        ],
        visualSquares: [
          { square: 'g3', brush: 'green' },
          { square: 'h4', brush: 'blue' },
        ],
      },
      10: {
        narracion:
          '6.Ch4 parece una retirada extraña al borde, pero es el portero oficial del Gambito From: vuelve a sellar la diagonal e1-h4, desactiva todo riesgo de mate y obliga al negro a perder tiempos con ...Ce7-g6.',
        visualArrows: [
          { from: 'h4', to: 'f5', brush: 'blue' },
          { from: 'h4', to: 'g6', brush: 'blue' },
        ],
        visualSquares: [{ square: 'h4', brush: 'green' }],
      },
      12: {
        narracion:
          '7.d4 marca el cambio de guion: sobreviviste al asalto inicial y ahora reclamas el centro con peón de más, abriendo paso al alfil de c1 y a Dd3.',
        visualArrows: [
          { from: 'd4', to: 'e5', brush: 'green' },
          { from: 'c1', to: 'f4', brush: 'blue' },
        ],
        visualSquares: [{ square: 'd4', brush: 'green' }],
      },
      16: {
        narracion:
          '9.Dd3 cierra el dispositivo defensivo: protege g3, vigila la columna h de reojo y prepara c3 y De3. No enroques corto mientras la columna h siga abierta; tu rey está más seguro esperando al centro o rumbo al enroque largo.',
        visualArrows: [
          { from: 'd3', to: 'g3', brush: 'green' },
          { from: 'd3', to: 'g6', brush: 'yellow' },
          { from: 'c2', to: 'c3', brush: 'blue' },
        ],
        visualSquares: [
          { square: 'd3', brush: 'green' },
          { square: 'g3', brush: 'green' },
        ],
      },
    },
    planVisuals: {
      structureHighlights: [
        { square: 'd4', brush: 'green' },
        { square: 'g3', brush: 'yellow' },
        { square: 'h2', brush: 'red' },
      ],
      structureZones: [
        { square: 'h4', tone: 'red' },
        { square: 'h3', tone: 'red' },
      ],
      structureArrows: [{ from: 'd3', to: 'g3', brush: 'green' }],
      whiteArrows: [
        { from: 'c2', to: 'c3', brush: 'green' },
        { from: 'd3', to: 'e3', brush: 'blue' },
        { from: 'c1', to: 'd2', brush: 'blue' },
      ],
      whiteHighlights: [
        { square: 'c3', brush: 'green' },
        { square: 'd4', brush: 'green' },
      ],
      blackArrows: [
        { from: 'c8', to: 'f5', brush: 'red' },
        { from: 'h8', to: 'h2', brush: 'red' },
      ],
      blackHighlights: [{ square: 'f5', brush: 'yellow' }],
      linkedPawnStructureLabel: 'Gambito From Neutralizado (peón extra blanco)',
      rememberSummary:
        'Receta cerrada contra el From: fxe5, exd6, Cf3 tapando h4, g3, Ch4, d4, Cxg6 y Dd3. Jamás Cc3 ni g3 antes de Cf3; luego cambia damas para imponer el peón de más.',
    },
  },

  // 2. VARIANTE LASKER CONTRA EL FROM
  // 0:f4 1:e5 2:fxe5 3:d6 4:Nf3 5:dxe5 6:e4 7:Bc5 8:c3 9:Nf6 10:d4 11:exd4 12:cxd4 13:Bb6 14:Nc3 15:O-O 16:Be2 17:Nc6
  'bird-from-lasker': {
    plies: {
      4: {
        narracion:
          '3.Cf3 inaugura la Variante Lasker: devuelves el peón de e5 en vez de aceptar la lucha a muerte de 3.exd6. Tapas h4 desde ya y cambias material por un gran centro d4-e4 y desarrollo limpio.',
        visualArrows: [
          { from: 'f3', to: 'h4', brush: 'green' },
          { from: 'f3', to: 'e5', brush: 'green' },
          { from: 'e2', to: 'e4', brush: 'blue' },
        ],
        visualSquares: [
          { square: 'f3', brush: 'green' },
          { square: 'e4', brush: 'blue' },
        ],
      },
      6: {
        narracion:
          '4.e4 ocupa el centro sin debilidades y abre la diagonal al alfil de f1. A diferencia del From principal, aquí no temes jaques en h4 y tu rey enrocará corto con completa serenidad.',
        visualArrows: [
          { from: 'e4', to: 'd5', brush: 'green' },
          { from: 'e4', to: 'f5', brush: 'green' },
          { from: 'f1', to: 'e2', brush: 'blue' },
        ],
        visualSquares: [{ square: 'e4', brush: 'green' }],
        sidelines: [
          {
            id: 'bird-lasker-trap-nxe5',
            kind: 'trap_avoid',
            title: 'Desvío tentador: 4.Cxe5? permite ...Dh4+ o ...Ad6 con iniciativa',
            deviator: 'w',
            triggerSan: 'Nxe5',
            replacesMainPly: true,
            verdict: 'imprecisa',
            whyTempting:
              'Comer el peón de e5 parece ganar material gratis, pero el caballo deja de vigilar h4 y regala un ataque peligroso sobre tu rey sin enrocar.',
            steps: [
              {
                san: 'Qh4+',
                explanation:
                  '4...Dh4+ aprovecha de inmediato que el caballo abandonó f3 y desordena tu posición.',
                arrows: [{ from: 'h4', to: 'e1', brush: 'red' }],
                highlightSquares: [{ square: 'h4', brush: 'red' }],
              },
              {
                san: 'g3',
                explanation: 'Obligado a debilitar las casillas claras del flanco de rey.',
                arrows: [{ from: 'g3', to: 'h4', brush: 'yellow' }],
              },
              {
                san: 'Qe4',
                explanation:
                  '5...De4! ataca a la vez el caballo de e5 y la torre indefensa de h1, ganando material decisivo.',
                arrows: [
                  { from: 'e4', to: 'e5', brush: 'red' },
                  { from: 'e4', to: 'h1', brush: 'red' },
                ],
                highlightSquares: [
                  { square: 'e4', brush: 'red' },
                  { square: 'h1', brush: 'red' },
                ],
              },
            ],
            memoryRule:
              'En la Lasker jamás comas en e5 con 4.Cxe5?: sueltas h4 y pierdes la torre tras ...Dh4+ y ...De4!',
          },
        ],
      },
      8: {
        narracion:
          '5.c3 prepara 6.d4 con respaldo sólido y bloquea cualquier salto a b4. Así el alfil negro de c5 perderá un tiempo valioso al ser expulsado del centro.',
        visualArrows: [
          { from: 'c3', to: 'd4', brush: 'green' },
          { from: 'd2', to: 'd4', brush: 'blue' },
        ],
        visualSquares: [{ square: 'd4', brush: 'blue' }],
      },
      10: {
        narracion:
          '6.d4 golpea el centro y al alfil de c5 a la vez. Es la recompensa directa de la filosofía Lasker: renunciaste a un peón envenenado para gobernar d4 y e4.',
        realThreat: 'Ataca el peón de e5 y el alfil negro de c5 simultáneamente.',
        visualArrows: [
          { from: 'd4', to: 'e5', brush: 'red' },
          { from: 'd4', to: 'c5', brush: 'red' },
        ],
        visualSquares: [
          { square: 'd4', brush: 'green' },
          { square: 'c5', brush: 'red' },
        ],
        sidelines: [
          {
            id: 'bird-lasker-rival-bb4',
            kind: 'rival_alt',
            title: 'Desvío rival: 6...Ab4+? en vez de cambiar en d4',
            deviator: 'b',
            triggerSan: 'Bb4+',
            replacesMainPly: false,
            verdict: 'imprecisa',
            whyTempting:
              'Dar jaque en b4 parece activar el alfil salvándolo con tiempo, pero las Blancas cubren desarrollando y sostienen todo su centro.',
            steps: [
              {
                san: 'Bd2',
                explanation:
                  '7.Ad2 cubre el jaque con desarrollo y deja viva la amenaza sobre el peón de e5.',
                arrows: [{ from: 'd2', to: 'b4', brush: 'green' }],
                highlightSquares: [{ square: 'd2', brush: 'green' }],
              },
              {
                san: 'exd4',
                explanation:
                  'Si el negro captura ahora en d4, las Blancas recuperan de inmediato y el alfil de b4 queda expuesto.',
                arrows: [{ from: 'd4', to: 'c3', brush: 'yellow' }],
              },
              {
                san: 'cxd4',
                explanation:
                  '8.cxd4 sostiene todo tu centro y deja al negro con un alfil inestable en b4.',
                arrows: [{ from: 'd4', to: 'e5', brush: 'green' }],
                highlightSquares: [{ square: 'd4', brush: 'green' }],
              },
            ],
            memoryRule:
              'Ante un jaque ...Ab4+ en la Lasker, cubre con Ad2 (no con Cc3, que ocupa el peón) y sostén el centro con cxd4.',
          },
        ],
      },
      12: {
        narracion:
          '7.cxd4 mantiene intacto el dúo central d4-e4 y vuelve a ganar un tiempo sobre el alfil de c5. La columna c abierta queda además disponible para tus torres.',
        realThreat: 'Ataca el alfil de c5 obligándolo a retirarse a b6.',
        visualArrows: [
          { from: 'd4', to: 'c5', brush: 'red' },
          { from: 'd4', to: 'e5', brush: 'green' },
        ],
        visualSquares: [
          { square: 'd4', brush: 'green' },
          { square: 'e4', brush: 'green' },
        ],
      },
      16: {
        narracion:
          '9.Ae2 completa el desarrollo del flanco de rey con total sobriedad, preparando O-O y dejando el avance e5 listo para incomodar al caballo de f6.',
        visualArrows: [
          { from: 'e1', to: 'g1', brush: 'blue' },
          { from: 'e4', to: 'e5', brush: 'blue' },
        ],
        visualSquares: [
          { square: 'e2', brush: 'green' },
          { square: 'e5', brush: 'blue' },
        ],
      },
    },
    planVisuals: {
      structureHighlights: [
        { square: 'd4', brush: 'green' },
        { square: 'e4', brush: 'green' },
        { square: 'e5', brush: 'blue' },
      ],
      structureZones: [
        { square: 'd5', tone: 'blue' },
        { square: 'e5', tone: 'blue' },
      ],
      structureArrows: [{ from: 'e4', to: 'e5', brush: 'blue' }],
      whiteArrows: [
        { from: 'e1', to: 'g1', brush: 'green' },
        { from: 'e4', to: 'e5', brush: 'blue' },
        { from: 'c1', to: 'e3', brush: 'blue' },
      ],
      whiteHighlights: [
        { square: 'd4', brush: 'green' },
        { square: 'e4', brush: 'green' },
      ],
      blackArrows: [
        { from: 'c6', to: 'd4', brush: 'red' },
        { from: 'b6', to: 'd4', brush: 'red' },
      ],
      blackHighlights: [{ square: 'd4', brush: 'red' }],
      linkedPawnStructureLabel: 'Centro Abierto Clásico (d4-e4)',
      rememberSummary:
        'Variante Lasker = devolver el peón con 3.Cf3 (nunca 4.Cxe5? por ...Dh4+ y ...De4!) para levantar el gran centro d4-e4 con desarrollo libre y enroque seguro.',
    },
  },

  // 3. BIRD CLÁSICA CON PUESTO CENTRAL
  // 0:f4 1:d5 2:Nf3 3:Nf6 4:e3 5:g6 6:b3 7:Bg7 8:Bb2 9:O-O 10:Be2 11:c5 12:O-O 13:Nc6 14:Ne5 15:Qc7 16:Bf3 17:Bd7
  'bird-classical': {
    plies: {
      1: {
        narracion:
          '1...d5 es la respuesta clásica más seria contra la Bird: ocupa el centro y frena cualquier expansión fácil con e4, invitando a una lucha estratégica por el control de la casilla e5.',
        visualArrows: [
          { from: 'd5', to: 'e4', brush: 'yellow' },
          { from: 'd5', to: 'c4', brush: 'yellow' },
        ],
        visualSquares: [{ square: 'd5', brush: 'yellow' }],
      },
      4: {
        narracion:
          '3.e3 cierra temporalmente la diagonal c1-h6, pero con una intención clara: tu alfil de dama no irá al flanco de rey, sino al fianchetto en b2 para sumar fuego sobre e5.',
        visualArrows: [
          { from: 'b2', to: 'b3', brush: 'blue' },
          { from: 'f1', to: 'e2', brush: 'blue' },
        ],
        visualSquares: [{ square: 'e3', brush: 'green' }],
      },
      8: {
        narracion:
          '5.Ab2 instala tu mejor pieza estratégica: desde b2 controla e5, neutraliza al futuro alfil negro de g7 en la gran diagonal y prepara un ataque latente sobre el enroque corto negro.',
        visualArrows: [
          { from: 'b2', to: 'e5', brush: 'green' },
          { from: 'b2', to: 'g7', brush: 'blue' },
        ],
        visualSquares: [
          { square: 'b2', brush: 'green' },
          { square: 'e5', brush: 'yellow' },
        ],
        sidelines: [
          {
            id: 'bird-classical-trap-d4-early',
            kind: 'trap_avoid',
            title: 'Error típico: cerrar con d4 antes de tiempo bloquea a tu propio Ab2',
            deviator: 'w',
            triggerSan: 'd4',
            replacesMainPly: true,
            verdict: 'imprecisa',
            whyTempting:
              'Parece atractivo mezclar el fianchetto b3-Ab2 con la muralla d4-f4, pero el peón en d4 convierte al alfil de b2 en un espectador pasivo si el negro fija con ...c5.',
            steps: [
              {
                san: 'O-O',
                explanation:
                  'Las Negras enrocan tranquilamente y preparan ...c5 y ...Ce4 con cómodo contrajuego.',
                arrows: [{ from: 'c7', to: 'c5', brush: 'yellow' }],
              },
              {
                san: 'Bd3',
                explanation:
                  'Aunque desarrolles el alfil a d3, el peón de d4 sigue tapando la diagonal principal de tu alfil de b2.',
                arrows: [{ from: 'b2', to: 'd4', brush: 'red' }],
                highlightSquares: [{ square: 'b2', brush: 'red' }],
              },
              {
                san: 'c5',
                explanation:
                  'Con ...c5 las Negras disputan d4 y obtienen un juego activo superior al de la Clásica elástica.',
                arrows: [{ from: 'c5', to: 'd4', brush: 'red' }],
              },
            ],
            memoryRule:
              'En la Bird Clásica con Ab2, mantén el peón en d2/d3 para no enterrar tu gran diagonal.',
          },
        ],
      },
      12: {
        narracion:
          '7.O-O pone a salvo al rey antes de comprometer el centro. En la Bird Clásica el enroque corto es seguro porque mantienes control de e5 y no has creado huecos en g3.',
        visualArrows: [
          { from: 'f3', to: 'e5', brush: 'blue' },
          { from: 'b2', to: 'e5', brush: 'green' },
        ],
        visualSquares: [{ square: 'g1', brush: 'green' }],
      },
      14: {
        narracion:
          '8.Ce5 ocupa por fin el puesto avanzado que justifica toda la apertura: ataca c6, despeja la diagonal para Af3 y amenaza tanto doblar peones negros como pasar la dama al flanco de rey.',
        realThreat: 'Presiona el caballo de c6 y amenaza cambiar debilitando el ala de dama negro.',
        visualArrows: [
          { from: 'e5', to: 'c6', brush: 'red' },
          { from: 'f4', to: 'e5', brush: 'green' },
          { from: 'b2', to: 'e5', brush: 'green' },
        ],
        visualSquares: [
          { square: 'e5', brush: 'green' },
          { square: 'c6', brush: 'red' },
        ],
        sidelines: [
          {
            id: 'bird-classical-rival-nxe5',
            kind: 'rival_alt',
            title: 'Desvío rival: 8...Cxe5? abre gratis la gran diagonal de Ab2',
            deviator: 'b',
            triggerSan: 'Nxe5',
            replacesMainPly: false,
            verdict: 'imprecisa',
            whyTempting:
              'Eliminar el molesto caballo de e5 parece aliviar la posición negra, pero permite que tu alfil de b2 cobre vida absoluta.',
            steps: [
              {
                san: 'Bxe5',
                explanation:
                  '9.Axe5! mantiene el dominio de e5, apunta a f6 y g7 y prepara d3-Cd2 con clara ventaja de actividad.',
                arrows: [
                  { from: 'e5', to: 'g7', brush: 'red' },
                  { from: 'e5', to: 'f6', brush: 'yellow' },
                ],
                highlightSquares: [{ square: 'e5', brush: 'green' }],
              },
              {
                san: 'Qb6',
                explanation:
                  'Si las Negras intentan buscar contrajuego lateral, el centro y el flanco de rey siguen bajo presión blanca.',
                arrows: [{ from: 'b6', to: 'd4', brush: 'yellow' }],
              },
              {
                san: 'Bf3',
                explanation:
                  '10.Af3 refuerza la presión sobre d5 y deja a las Blancas con una pareja de alfiles envidiable.',
                arrows: [{ from: 'f3', to: 'd5', brush: 'red' }],
                highlightSquares: [{ square: 'f3', brush: 'green' }],
              },
            ],
            memoryRule:
              'Si el rival cambia en e5, recaptura con Axe5 o fxe5 según quieras dominar la diagonal larga o abrir la columna f.',
          },
        ],
      },
      16: {
        narracion:
          '9.Af3 activa el segundo alfil sobre la diagonal a8-h1, presiona d5 y coordina un esquema muy flexible con d3 y Cd2 sin conceder objetivos.',
        visualArrows: [
          { from: 'f3', to: 'd5', brush: 'red' },
          { from: 'd2', to: 'd3', brush: 'blue' },
        ],
        visualSquares: [{ square: 'f3', brush: 'green' }],
      },
    },
    planVisuals: {
      structureHighlights: [
        { square: 'e5', brush: 'green' },
        { square: 'f4', brush: 'green' },
        { square: 'd5', brush: 'yellow' },
      ],
      structureZones: [
        { square: 'e5', tone: 'green' },
        { square: 'f5', tone: 'blue' },
      ],
      structureArrows: [
        { from: 'f4', to: 'e5', brush: 'green' },
        { from: 'b2', to: 'e5', brush: 'green' },
      ],
      whiteArrows: [
        { from: 'd2', to: 'd3', brush: 'green' },
        { from: 'b1', to: 'd2', brush: 'blue' },
        { from: 'e5', to: 'c6', brush: 'blue' },
      ],
      whiteHighlights: [
        { square: 'e5', brush: 'green' },
        { square: 'b2', brush: 'green' },
      ],
      blackArrows: [
        { from: 'a8', to: 'd8', brush: 'red' },
        { from: 'd5', to: 'd4', brush: 'yellow' },
      ],
      blackHighlights: [{ square: 'c5', brush: 'yellow' }],
      linkedPawnStructureLabel: 'Holandesa Clásica Invertida (puesto en e5)',
      rememberSummary:
        'Bird Clásica = e3, b3, Ab2, Ae2, O-O y Ce5 sostenido por f4 y el alfil de b2. Nunca entierres a Ab2 jugando d4 temprano.',
    },
  },

  // 4. MURALLA STONEWALL
  // 0:f4 1:d5 2:Nf3 3:Nf6 4:e3 5:e6 6:d4 7:c5 8:c3 9:Nc6 10:Bd3 11:Bd6 12:O-O 13:O-O 14:Ne5 15:Qc7 16:Nd2 17:b6
  'bird-stonewall': {
    plies: {
      6: {
        narracion:
          '4.d4 levanta la célebre Muralla Stonewall: f4 y d4 forman una tenaza de hierro sobre e5. El precio posicional es evidente —cederás la casilla e4 y el alfil de c1 tardará en salir—, pero ganas un ataque temático muy directo sobre el rey negro.',
        visualArrows: [
          { from: 'd4', to: 'e5', brush: 'green' },
          { from: 'f4', to: 'e5', brush: 'green' },
        ],
        visualSquares: [
          { square: 'e5', brush: 'green' },
          { square: 'e4', brush: 'red' },
        ],
        zoneSquares: [{ square: 'e4', tone: 'red' }],
      },
      8: {
        narracion:
          '5.c3 blinda d4 contra ...c5 y completa el muro triangular c3-d4-e3-f4. Con el centro inmóvil, tus piezas podrán volcarse al flanco de rey con calma.',
        visualArrows: [
          { from: 'c3', to: 'd4', brush: 'green' },
          { from: 'f1', to: 'd3', brush: 'blue' },
        ],
        visualSquares: [
          { square: 'c3', brush: 'green' },
          { square: 'd4', brush: 'green' },
        ],
      },
      10: {
        narracion:
          '6.Ad3 apunta como un láser a h7 y controla la casilla sensible e4. Este alfil es tu principal arma atacante: evita cambiarlo a la ligera contra ...Ab7 o ...Aa6.',
        visualArrows: [
          { from: 'd3', to: 'h7', brush: 'red' },
          { from: 'd3', to: 'e4', brush: 'green' },
        ],
        visualSquares: [
          { square: 'd3', brush: 'green' },
          { square: 'h7', brush: 'red' },
        ],
      },
      14: {
        narracion:
          '8.Ce5 ancla el caballo en el puesto central una vez asegurado el enroque. Ojo a la trampa de impaciencia: romper aquí con 8.e4?? pierde pieza o estructura por el tenedor ...dxe4.',
        visualArrows: [
          { from: 'e5', to: 'c6', brush: 'yellow' },
          { from: 'e5', to: 'f7', brush: 'blue' },
          { from: 'b1', to: 'd2', brush: 'blue' },
        ],
        visualSquares: [{ square: 'e5', brush: 'green' }],
        sidelines: [
          {
            id: 'bird-stonewall-trap-e4',
            kind: 'trap_avoid',
            title: 'Trampa 3 del PDF: 8.e4?? prematuro cae en el tenedor ...dxe4',
            deviator: 'w',
            triggerSan: 'e4',
            replacesMainPly: true,
            verdict: 'trampa',
            whyTempting:
              'Empujar e4 parece liberar de golpe al alfil encerrado de c1 y abrir el centro con ataque, pero ni Cd2 ni Te1 respaldan todavía la casilla.',
            steps: [
              {
                san: 'dxe4',
                explanation:
                  '8...dxe4! lanza un tenedor letal contra el alfil de d3 y el caballo de f3 a la vez.',
                arrows: [
                  { from: 'e4', to: 'd3', brush: 'red' },
                  { from: 'e4', to: 'f3', brush: 'red' },
                ],
                highlightSquares: [
                  { square: 'd3', brush: 'red' },
                  { square: 'f3', brush: 'red' },
                ],
              },
              {
                san: 'Bc2',
                explanation:
                  'Para no perder el alfil hay que retirarlo, pero el caballo de f3 cae o la estructura queda arruinada.',
                arrows: [{ from: 'e4', to: 'f3', brush: 'red' }],
              },
              {
                san: 'exf3',
                explanation:
                  '9...exf3 captura el caballo blanco dejando a las Negras con pieza limpia de ventaja.',
                arrows: [{ from: 'd1', to: 'f3', brush: 'yellow' }],
                highlightSquares: [{ square: 'f3', brush: 'red' }],
              },
            ],
            memoryRule:
              'En la Stonewall jamás rompas con e4 mientras Ad3 y Cf3 puedan sufrir el tenedor ...dxe4: primero Ce5 y Cd2.',
          },
          {
            id: 'bird-stonewall-rival-cxd4',
            kind: 'rival_alt',
            title: 'Desvío rival: 8...cxd4 buscando abrir la columna c',
            deviator: 'b',
            triggerSan: 'cxd4',
            replacesMainPly: false,
            verdict: 'buena',
            whyTempting:
              'Cambiar en d4 fija la estructura y busca activar ...Cb4 o la torre en c8.',
            steps: [
              {
                san: 'exd4',
                explanation:
                  '9.exd4! es la recaptura exacta: abre la columna e y libera por fin la diagonal del alfil de c1 sin perder el puesto de e5.',
                arrows: [
                  { from: 'd4', to: 'e5', brush: 'green' },
                  { from: 'c1', to: 'e3', brush: 'blue' },
                ],
                highlightSquares: [{ square: 'd4', brush: 'green' }],
              },
              {
                san: 'Qc7',
                explanation:
                  'Las Negras vigilan e5 y preparan ...b6-...Ab7, mientras tú completas Cd2 y el traslado de la dama al flanco de rey.',
                arrows: [{ from: 'c7', to: 'e5', brush: 'yellow' }],
              },
              {
                san: 'Nd2',
                explanation:
                  '10.Cd2 consolida e5 y deja lista la ofensiva De1-Dh4 o Tf3-Th3.',
                arrows: [{ from: 'd2', to: 'f3', brush: 'blue' }],
                highlightSquares: [{ square: 'd2', brush: 'green' }],
              },
            ],
            memoryRule:
              'Si en la Stonewall el negro cambia ...cxd4, recaptura exd4 para liberar gratis al alfil de c1.',
          },
        ],
      },
      16: {
        narracion:
          '9.Cd2 cumple una misión doble: respalda e5 (si cambian ...Cxe5, el peón f retoma abriendo la columna f o el caballo vuelve a ocupar e5) y despeja el salto clásico De1-Dh4.',
        visualArrows: [
          { from: 'd2', to: 'f3', brush: 'blue' },
          { from: 'd1', to: 'e1', brush: 'blue' },
        ],
        visualSquares: [{ square: 'd2', brush: 'green' }],
      },
      17: {
        narracion:
          '9...b6 anuncia el contraplan negro: sacar el alfil a b7 o a6 para cambiar tu precioso alfil de d3. Tu respuesta temática ya está lista: 10.De1 seguido de Dh4 y Tf3.',
        visualArrows: [
          { from: 'c8', to: 'b7', brush: 'yellow' },
          { from: 'c8', to: 'a6', brush: 'red' },
        ],
        visualSquares: [{ square: 'a6', brush: 'red' }],
      },
    },
    planVisuals: {
      structureHighlights: [
        { square: 'c3', brush: 'green' },
        { square: 'd4', brush: 'green' },
        { square: 'e3', brush: 'green' },
        { square: 'f4', brush: 'green' },
      ],
      structureZones: [
        { square: 'e5', tone: 'green' },
        { square: 'e4', tone: 'red' },
      ],
      structureArrows: [
        { from: 'd4', to: 'e5', brush: 'green' },
        { from: 'f4', to: 'e5', brush: 'green' },
      ],
      whiteArrows: [
        { from: 'd1', to: 'e1', brush: 'green' },
        { from: 'd3', to: 'h7', brush: 'red' },
        { from: 'f1', to: 'f3', brush: 'blue' },
      ],
      whiteHighlights: [
        { square: 'e5', brush: 'green' },
        { square: 'h7', brush: 'red' },
      ],
      blackArrows: [
        { from: 'c8', to: 'b7', brush: 'yellow' },
        { from: 'c8', to: 'a6', brush: 'red' },
      ],
      blackHighlights: [{ square: 'e4', brush: 'yellow' }],
      linkedPawnStructureLabel: 'Muralla Stonewall (c3-d4-e3-f4)',
      rememberSummary:
        'Stonewall = muralla d4-e3-f4, Ce5 sostenido por Cd2 y ataque De1-Dh4 + Tf3. Jamás juegues e4 prematuro cuando ...dxe4 hace tenedor a Ad3 y Cf3.',
    },
  },

  // 5. FIANCHETTO LENINGRADO
  // 0:f4 1:d5 2:Nf3 3:g6 4:g3 5:Bg7 6:Bg2 7:Nf6 8:O-O 9:O-O 10:d3 11:c5 12:c3 13:Nc6 14:Qe1 15:d4 16:cxd4 17:cxd4
  'bird-leningrad': {
    plies: {
      4: {
        narracion:
          '3.g3 anuncia la Holandesa Leningrado con colores cambiados: en vez de bloquear el centro con d4, preparas el fianchetto Ag2 para dinamitar la posición luego con e4.',
        visualArrows: [
          { from: 'f1', to: 'g2', brush: 'green' },
          { from: 'f4', to: 'e5', brush: 'blue' },
        ],
        visualSquares: [{ square: 'g2', brush: 'blue' }],
      },
      6: {
        narracion:
          '4.Ag2 coloca el alfil en la gran diagonal h1-a8. Ojo a la seguridad del rey: mientras conserves este alfil, tu enroque es una roca; si lo cambias sin compensación, f3 y h3 quedarán débiles.',
        visualArrows: [
          { from: 'g2', to: 'd5', brush: 'green' },
          { from: 'g2', to: 'b7', brush: 'blue' },
        ],
        visualSquares: [{ square: 'g2', brush: 'green' }],
      },
      10: {
        narracion:
          '6.d3 frena saltos molestos, abre la diagonal del alfil de c1 y coloca el primer ladrillo de la ruptura central 8.De1 seguido de e4.',
        visualArrows: [
          { from: 'd3', to: 'e4', brush: 'green' },
          { from: 'c1', to: 'd2', brush: 'blue' },
        ],
        visualSquares: [{ square: 'e4', brush: 'blue' }],
        sidelines: [
          {
            id: 'bird-leningrad-trap-e4-early',
            kind: 'trap_avoid',
            title: 'Imprecisión típica: 6.e4? antes de d3 regala un peón',
            deviator: 'w',
            triggerSan: 'e4',
            replacesMainPly: true,
            verdict: 'mala',
            whyTempting:
              'Lanzar e4 sin preparación parece ganar espacio inmediato, pero d5 y Cf6 ya controlan esa casilla dos veces.',
            steps: [
              {
                san: 'dxe4',
                explanation:
                  '6...dxe4 captura gratis y ataca al caballo de f3 obligándolo a moverse sin compensación.',
                arrows: [{ from: 'e4', to: 'f3', brush: 'red' }],
                highlightSquares: [{ square: 'e4', brush: 'red' }],
              },
              {
                san: 'Ng5',
                explanation:
                  'Intentar recuperar el peón con 7.Cg5 permite al negro defenderlo y ganar desarrollo.',
                arrows: [{ from: 'g5', to: 'e4', brush: 'yellow' }],
              },
              {
                san: 'Qd4+',
                explanation:
                  '7...Dd4+ protege e4 con jaque y deja al negro con peón limpio de más y gran iniciativa.',
                arrows: [
                  { from: 'd4', to: 'g1', brush: 'red' },
                  { from: 'd4', to: 'e4', brush: 'green' },
                ],
                highlightSquares: [{ square: 'd4', brush: 'red' }],
              },
            ],
            memoryRule:
              'En el Leningrado, prepara siempre e4 con d3 y De1 antes de empujar el peón.',
          },
        ],
      },
      12: {
        narracion:
          '7.c3 sostiene d4, vigila b4 y evita que un caballo negro invada d4 con fuerza cuando la tensión central se abra.',
        visualArrows: [
          { from: 'c3', to: 'd4', brush: 'green' },
          { from: 'c3', to: 'b4', brush: 'green' },
        ],
        visualSquares: [{ square: 'c3', brush: 'green' }],
      },
      14: {
        narracion:
          '8.De1 es la firma técnica del Leningrado: respalda directamente el avance 9.e4 y prepara el traslado de la dama hacia h4 o f2 según evolucione el centro.',
        visualArrows: [
          { from: 'e1', to: 'e4', brush: 'green' },
          { from: 'e2', to: 'e4', brush: 'blue' },
        ],
        visualSquares: [
          { square: 'e1', brush: 'green' },
          { square: 'e4', brush: 'blue' },
        ],
        sidelines: [
          {
            id: 'bird-leningrad-rival-re8',
            kind: 'rival_alt',
            title: 'Desvío rival: 8...Te8 dejando libre el centro para 9.e4',
            deviator: 'b',
            triggerSan: 'Re8',
            replacesMainPly: false,
            verdict: 'buena',
            whyTempting:
              'Las Negras preparan ...e5 para golpear primero en el centro.',
            steps: [
              {
                san: 'e4',
                explanation:
                  '9.e4! responde con energía ocupando el centro y abriendo la posición para el alfil de g2.',
                arrows: [
                  { from: 'e4', to: 'd5', brush: 'red' },
                  { from: 'e4', to: 'e5', brush: 'blue' },
                ],
                highlightSquares: [{ square: 'e4', brush: 'green' }],
              },
              {
                san: 'dxe4',
                explanation:
                  'Si el negro captura para evitar e5, el centro se despeja con buen juego de piezas blancas.',
                arrows: [{ from: 'd3', to: 'e4', brush: 'green' }],
              },
              {
                san: 'dxe4',
                explanation:
                  '10.dxe4 deja un sólido dúo central e4-f4 y prepara e5 o Ae3 con excelente armonía.',
                arrows: [{ from: 'e4', to: 'e5', brush: 'blue' }],
                highlightSquares: [{ square: 'e4', brush: 'green' }],
              },
            ],
            memoryRule:
              'Tras 8.De1, si el negro no avanza ...d4, ejecuta de inmediato 9.e4 con gran dinamismo.',
          },
        ],
      },
      16: {
        narracion:
          '9.cxd4 disuelve la tensión y evita que la cuña negra ahogue tu ala de dama. Tras 9...cxd4 seguirás con Ad2, Ca3 y e4, usando la columna c y la diagonal de g2.',
        visualArrows: [
          { from: 'c1', to: 'd2', brush: 'blue' },
          { from: 'b1', to: 'a3', brush: 'blue' },
        ],
        visualSquares: [{ square: 'd4', brush: 'yellow' }],
      },
    },
    planVisuals: {
      structureHighlights: [
        { square: 'f4', brush: 'green' },
        { square: 'd3', brush: 'green' },
        { square: 'd4', brush: 'yellow' },
      ],
      structureZones: [
        { square: 'e4', tone: 'blue' },
        { square: 'c4', tone: 'blue' },
      ],
      structureArrows: [{ from: 'g2', to: 'b7', brush: 'green' }],
      whiteArrows: [
        { from: 'c1', to: 'd2', brush: 'green' },
        { from: 'b1', to: 'a3', brush: 'blue' },
        { from: 'e2', to: 'e4', brush: 'blue' },
      ],
      whiteHighlights: [
        { square: 'e4', brush: 'blue' },
        { square: 'g2', brush: 'green' },
      ],
      blackArrows: [
        { from: 'f6', to: 'd5', brush: 'red' },
        { from: 'e7', to: 'e5', brush: 'yellow' },
      ],
      blackHighlights: [{ square: 'd5', brush: 'yellow' }],
      linkedPawnStructureLabel: 'Holandesa Leningrado Invertida',
      rememberSummary:
        'Leningrado = g3, Ag2, O-O, d3, c3 y De1 para lanzar e4. Si el negro clava la cuña ...d4, cambia en d4 y reorganiza con Ad2 y Ca3.',
    },
  },

  // 6. CONTRA LA SICILIANA INVERTIDA (1...c5)
  // 0:f4 1:c5 2:Nf3 3:Nc6 4:e3 5:Nf6 6:d4 7:cxd4 8:exd4 9:d5 10:c3 11:Bg4 12:Be2 13:e6 14:O-O 15:Bd6 16:Ne5 17:Bxe2
  'bird-vs-c5': {
    plies: {
      1: {
        narracion:
          '1...c5 responde desde el flanco luchando por d4. Lejos de incomodar a la Bird, te permite construir una estructura sana con e3 y d4 donde tu alfil de c1 sí tendrá salida libre.',
        visualArrows: [{ from: 'c5', to: 'd4', brush: 'yellow' }],
        visualSquares: [{ square: 'c5', brush: 'yellow' }],
      },
      6: {
        narracion:
          '4.d4 golpea el centro en el momento oportuno: invita al cambio en d4 para abrir la columna e y la diagonal del alfil de dama.',
        visualArrows: [
          { from: 'd4', to: 'c5', brush: 'red' },
          { from: 'd4', to: 'e5', brush: 'green' },
        ],
        visualSquares: [{ square: 'd4', brush: 'green' }],
      },
      8: {
        narracion:
          '5.exd4! es la captura clave de esta línea: al abrir la columna e, tu alfil de c1 queda completamente libre y la casilla e5 gana todavía más fuerza.',
        visualArrows: [
          { from: 'd4', to: 'e5', brush: 'green' },
          { from: 'c1', to: 'e3', brush: 'blue' },
        ],
        visualSquares: [
          { square: 'd4', brush: 'green' },
          { square: 'e5', brush: 'blue' },
        ],
        sidelines: [
          {
            id: 'bird-c5-trap-nxd4',
            kind: 'trap_avoid',
            title: 'Desvío inferior: 5.Cxd4? permite ...e5 o simplificación pasiva',
            deviator: 'w',
            triggerSan: 'Nxd4',
            replacesMainPly: true,
            verdict: 'imprecisa',
            whyTempting:
              'Recapturar con el caballo parece centralizar una pieza, pero renuncia al soporte de peón sobre e5 y deja al alfil de c1 encerrado tras e3.',
            steps: [
              {
                san: 'd5',
                explanation:
                  '5...d5 conquista el centro de inmediato con comodidad mientras tu peón de e3 sigue tapando a Ac1.',
                arrows: [{ from: 'd5', to: 'e4', brush: 'yellow' }],
                highlightSquares: [{ square: 'd5', brush: 'yellow' }],
              },
              {
                san: 'Bb5',
                explanation:
                  'Incluso intentando clavar en b5, las Negras consolidan fácilmente con ...Ad7 y ...e6.',
                arrows: [{ from: 'b5', to: 'c6', brush: 'yellow' }],
              },
              {
                san: 'Bd7',
                explanation:
                  '6...Ad7 iguala con total facilidad sin que las Blancas disfruten de la columna e abierta.',
                arrows: [{ from: 'd7', to: 'c6', brush: 'green' }],
              },
            ],
            memoryRule:
              'Contra 1...c5 y ...cxd4, recaptura siempre 5.exd4! para abrir la columna e y liberar tu alfil de dama.',
          },
        ],
      },
      10: {
        narracion:
          '6.c3 cementa d4, quita b4 al caballo negro y te da una fortaleza central sin debilidades antes de enrocar.',
        visualArrows: [{ from: 'c3', to: 'd4', brush: 'green' }],
        visualSquares: [{ square: 'c3', brush: 'green' }],
      },
      12: {
        narracion:
          '7.Ae2 rompe la clavada de g4 con calma y prepara el enroque corto. No hace falta debilitar el flanco de rey con h3-g4 cuando el salto Ce5 ya resuelve la clavada de forma natural.',
        visualArrows: [
          { from: 'e2', to: 'g4', brush: 'green' },
          { from: 'e1', to: 'g1', brush: 'blue' },
        ],
        visualSquares: [{ square: 'e2', brush: 'green' }],
      },
      16: {
        narracion:
          '9.Ce5 corona el dispositivo: ocupa el puesto central con respaldo de d4 y f4, desafía al alfil de g4 y garantiza un medio juego activo por la columna e.',
        realThreat: 'Ataca al alfil de g4 y presiona el caballo de c6.',
        visualArrows: [
          { from: 'e5', to: 'g4', brush: 'red' },
          { from: 'e5', to: 'c6', brush: 'red' },
          { from: 'f4', to: 'e5', brush: 'green' },
        ],
        visualSquares: [{ square: 'e5', brush: 'green' }],
        sidelines: [
          {
            id: 'bird-c5-rival-bf5',
            kind: 'rival_alt',
            title: 'Desvío rival: 9...Af5 en vez de cambiar en e2',
            deviator: 'b',
            triggerSan: 'Bf5',
            replacesMainPly: false,
            verdict: 'buena',
            whyTempting:
              'Las Negras conservan su alfil de casillas claras vigilando e4.',
            steps: [
              {
                san: 'Nd2',
                explanation:
                  '10.Cd2 apoya e5 y prepara g4 o Cdf3 con iniciativa limpia en el flanco de rey.',
                arrows: [{ from: 'd2', to: 'f3', brush: 'blue' }],
                highlightSquares: [{ square: 'd2', brush: 'green' }],
              },
              {
                san: 'O-O',
                explanation:
                  'Las Negras enrocan para proteger el rey y conectar las torres.',
                arrows: [{ from: 'f8', to: 'e8', brush: 'yellow' }],
              },
              {
                san: 'g4',
                explanation:
                  '11.g4! aprovecha la estabilidad central para ganar espacio y acosar al alfil de f5.',
                arrows: [{ from: 'g4', to: 'f5', brush: 'red' }],
                highlightSquares: [{ square: 'g4', brush: 'green' }],
              },
            ],
            memoryRule:
              'Tras 9.Ce5, tanto 9...Axe2 Dxe2 como 9...Af5 Cd2 te dejan una columna e abierta y fuerte control central.',
          },
        ],
      },
    },
    planVisuals: {
      structureHighlights: [
        { square: 'c3', brush: 'green' },
        { square: 'd4', brush: 'green' },
        { square: 'f4', brush: 'green' },
        { square: 'e5', brush: 'blue' },
      ],
      structureZones: [
        { square: 'e5', tone: 'green' },
        { square: 'e3', tone: 'blue' },
      ],
      structureArrows: [
        { from: 'd4', to: 'e5', brush: 'green' },
        { from: 'f4', to: 'e5', brush: 'green' },
      ],
      whiteArrows: [
        { from: 'd1', to: 'e2', brush: 'green' },
        { from: 'b1', to: 'd2', brush: 'blue' },
        { from: 'c1', to: 'e3', brush: 'blue' },
      ],
      whiteHighlights: [
        { square: 'e5', brush: 'green' },
        { square: 'e2', brush: 'blue' },
      ],
      blackArrows: [
        { from: 'e8', to: 'g8', brush: 'yellow' },
        { from: 'd6', to: 'e5', brush: 'red' },
      ],
      blackHighlights: [{ square: 'e5', brush: 'red' }],
      linkedPawnStructureLabel: 'Centro Semiabierto con Columna e Libre',
      rememberSummary:
        'Contra 1...c5: d4 y 5.exd4! (abriendo la columna e y al alfil de c1), c3, Ae2, O-O y 9.Ce5 dominando el tablero.',
    },
  },
};

// ============================================================================
// 2. SISTEMA COLLE (colle) — 6 LÍNEAS ENRIQUECIDAS + TRAMPAS DEL PDF
// ============================================================================

export const COLLE_ENRICHMENT: RepertoireEnrichmentMap = {
  // 1. COLLE-KOLTANOWSKI PRINCIPAL
  // 0:d4 1:Nf6 2:Nf3 3:e6 4:e3 5:d5 6:Bd3 7:c5 8:c3 9:Nc6 10:Nbd2 11:Bd6 12:O-O 13:O-O 14:dxc5 15:Bxc5 16:e4 17:Qc7
  'colle-koltanowski': {
    plies: {
      4: {
        narracion:
          '3.e3 define la identidad del Sistema Colle frente al Londres: aceptas encerrar temporalmente al alfil de c1 a cambio de apuntar con Ad3 a h7 y liberar ese alfil de golpe cuando explote la ruptura e4.',
        visualArrows: [
          { from: 'e3', to: 'd4', brush: 'green' },
          { from: 'f1', to: 'd3', brush: 'blue' },
        ],
        visualSquares: [
          { square: 'e3', brush: 'green' },
          { square: 'c1', brush: 'yellow' },
        ],
      },
      6: {
        narracion:
          '4.Ad3 es la pieza estrella del sistema: mira directamente a h7 y espera agazapado detrás del peón de e3 para desatar toda su fuerza en cuanto el centro se abra.',
        visualArrows: [
          { from: 'd3', to: 'h7', brush: 'red' },
          { from: 'd3', to: 'e4', brush: 'green' },
        ],
        visualSquares: [
          { square: 'd3', brush: 'green' },
          { square: 'h7', brush: 'yellow' },
        ],
      },
      8: {
        narracion:
          '5.c3 completa la pirámide c3-d4-e3: una base de hormigón que sostiene d4 y evita que la futura ruptura e4 deje colgando el centro.',
        visualArrows: [{ from: 'c3', to: 'd4', brush: 'green' }],
        visualSquares: [
          { square: 'c3', brush: 'green' },
          { square: 'd4', brush: 'green' },
          { square: 'e3', brush: 'green' },
        ],
      },
      10: {
        narracion:
          '6.Cbd2 es el motor mecánico del Colle: apoya e4 y recapturará allí cuando el negro tome ...dxe4, destapando por fin al alfil de c1 hacia g5.',
        visualArrows: [
          { from: 'd2', to: 'e4', brush: 'green' },
          { from: 'e3', to: 'e4', brush: 'blue' },
        ],
        visualSquares: [{ square: 'd2', brush: 'green' }],
        sidelines: [
          {
            id: 'colle-trap-qb6-b2',
            kind: 'trap_punish',
            title: 'Trampa 4 del PDF: 6...Db6 y el peón envenenado de b2',
            deviator: 'b',
            triggerSan: 'Qb6',
            replacesMainPly: false,
            verdict: 'imprecisa',
            whyTempting:
              'La dama presiona b2 y d4 al estilo de la Eslava, pero si el negro se vuelve codicioso con ...Dxb2 queda sin escape.',
            steps: [
              {
                san: 'Rb1',
                explanation:
                  '7.Tb1 defiende indirectamente b2 y prepara b4 o e4; si el negro comete el error de comer en b2...',
                arrows: [{ from: 'b1', to: 'b2', brush: 'green' }],
                highlightSquares: [{ square: 'b1', brush: 'green' }],
              },
              {
                san: 'Qxb2',
                explanation:
                  '7...Dxb2?? es un error garrafal de principiante: la torre blanca simplemente captura la dama.',
                arrows: [{ from: 'b1', to: 'b2', brush: 'red' }],
                highlightSquares: [{ square: 'b2', brush: 'red' }],
              },
              {
                san: 'Rxb2',
                explanation: '8.Txb2 gana la dama limpia y decide la partida al instante.',
                arrows: [{ from: 'b2', to: 'b7', brush: 'green' }],
                highlightSquares: [{ square: 'b2', brush: 'green' }],
              },
            ],
            memoryRule:
              'Ante 6...Db6, no te asustes: defiende con De2 o Tb1 y mantén tu plan dxc5 + e4.',
          },
        ],
      },
      14: {
        narracion:
          '8.dxc5! es la precisión clave recomendada por la teoría moderna: obliga al alfil negro a desviarse a c5 (lejos de h7) justo antes de tu ruptura e4.',
        visualArrows: [
          { from: 'c5', to: 'd6', brush: 'yellow' },
          { from: 'e3', to: 'e4', brush: 'blue' },
        ],
        visualSquares: [{ square: 'c5', brush: 'green' }],
      },
      16: {
        narracion:
          '9.e4! es la explosión para la que armaste toda la pirámide: ataca d5, amenaza e5 echando al caballo de f6 y abre las diagonales de ambos alfiles blancos sobre el rey negro.',
        realThreat: 'Amenaza 10.e5 expulsando al caballo defensor de f6 y abriendo la diagonal a h7.',
        visualArrows: [
          { from: 'e4', to: 'd5', brush: 'red' },
          { from: 'e4', to: 'e5', brush: 'blue' },
          { from: 'd3', to: 'h7', brush: 'red' },
        ],
        visualSquares: [
          { square: 'e4', brush: 'green' },
          { square: 'h7', brush: 'red' },
        ],
        sidelines: [
          {
            id: 'colle-trap-greek-gift-setup',
            kind: 'trap_punish',
            title: 'Trampa 1 y 2 del PDF: 9...dxe4 10.Cxe4 Cxe4 11.Axe4 f5? debilita el muro',
            deviator: 'b',
            triggerSan: 'dxe4',
            replacesMainPly: false,
            verdict: 'buena',
            whyTempting:
              'Cambiar en e4 parece simplificar el ataque, pero abre de par en par la diagonal d3-h7 y tienta al negro a empujar ...f5 debilitando e6.',
            steps: [
              {
                san: 'Nxe4',
                explanation:
                  '10.Cxe4 cumple la misión de Cbd2: centraliza el caballo y destapa al alfil de c1.',
                arrows: [
                  { from: 'e4', to: 'f6', brush: 'red' },
                  { from: 'c1', to: 'g5', brush: 'blue' },
                ],
                highlightSquares: [{ square: 'e4', brush: 'green' }],
              },
              {
                san: 'Nxe4',
                explanation:
                  'Al cambiar el defensor de f6, el punto h7 queda expuesto a Cg5 y Dh5.',
                arrows: [{ from: 'd3', to: 'e4', brush: 'green' }],
              },
              {
                san: 'Bxe4',
                explanation:
                  '11.Axe4 centraliza el alfil apuntando a h7 y c6; si ahora el negro juega 11...f5?, 12.Axc6 bxc6 13.Ce5 cobra las casillas débiles.',
                arrows: [
                  { from: 'e4', to: 'h7', brush: 'red' },
                  { from: 'e4', to: 'c6', brush: 'yellow' },
                ],
                highlightSquares: [{ square: 'e4', brush: 'green' }],
              },
            ],
            memoryRule:
              'Tras 9.e4 dxe4 10.Cxe4 Cxe4 11.Axe4, tu alfil domina ambas alas y tu alfil de c1 por fin sale a g5.',
          },
        ],
      },
    },
    planVisuals: {
      structureHighlights: [
        { square: 'e4', brush: 'green' },
        { square: 'c3', brush: 'green' },
        { square: 'h7', brush: 'red' },
      ],
      structureZones: [
        { square: 'e5', tone: 'blue' },
        { square: 'h7', tone: 'red' },
      ],
      structureArrows: [
        { from: 'e4', to: 'd5', brush: 'red' },
        { from: 'd3', to: 'h7', brush: 'red' },
      ],
      whiteArrows: [
        { from: 'd1', to: 'e2', brush: 'green' },
        { from: 'f1', to: 'e1', brush: 'blue' },
        { from: 'c1', to: 'g5', brush: 'blue' },
      ],
      whiteHighlights: [
        { square: 'e4', brush: 'green' },
        { square: 'e2', brush: 'blue' },
      ],
      blackArrows: [
        { from: 'd5', to: 'e4', brush: 'yellow' },
        { from: 'c8', to: 'd7', brush: 'yellow' },
      ],
      blackHighlights: [{ square: 'd5', brush: 'yellow' }],
      linkedPawnStructureLabel: 'Ruptura Central Colle-Koltanowski (e4)',
      rememberSummary:
        'Colle principal en una frase: pirámide c3-d4-e3 completa, O-O, dxc5 desviando al alfil negro y 9.e4 con Cbd2 listo para recapturar y destapar a Ac1.',
    },
  },

  // 2. SISTEMA COLLE-ZUKERTORT
  // 0:d4 1:Nf6 2:Nf3 3:e6 4:e3 5:d5 6:Bd3 7:c5 8:b3 9:Nc6 10:O-O 11:Bd6 12:Bb2 13:O-O 14:Nbd2 15:Qe7 16:Ne5 17:Bd7
  'colle-zukertort': {
    plies: {
      8: {
        narracion:
          '5.b3 abre la variante favorita de los atacantes: el Colle-Zukertort. En vez de sufrir con el alfil de c1 encerrado, lo sacas por b2 hacia la gran diagonal para apuntar junto a Ad3 contra el rey negro.',
        visualArrows: [
          { from: 'c1', to: 'b2', brush: 'green' },
          { from: 'd3', to: 'h7', brush: 'red' },
        ],
        visualSquares: [{ square: 'b2', brush: 'blue' }],
      },
      12: {
        narracion:
          '7.Ab2 forma la temible doble diagonal: Ab2 apunta a g7 y e5 mientras Ad3 apunta a h7. Ahora el plan blanco ya no es e4, sino clavar un caballo en e5 y lanzar f4.',
        visualArrows: [
          { from: 'b2', to: 'e5', brush: 'green' },
          { from: 'b2', to: 'g7', brush: 'red' },
          { from: 'd3', to: 'h7', brush: 'red' },
        ],
        visualSquares: [
          { square: 'b2', brush: 'green' },
          { square: 'e5', brush: 'yellow' },
        ],
      },
      14: {
        narracion:
          '8.Cbd2 desarrolla el segundo caballo sin obstruir al alfil de b2 (¡jamás Cc3 aquí!) y vigila c4 y e4 por si el negro intenta abrir el centro.',
        visualArrows: [
          { from: 'd2', to: 'f3', brush: 'blue' },
          { from: 'b2', to: 'g7', brush: 'green' },
        ],
        visualSquares: [{ square: 'd2', brush: 'green' }],
        sidelines: [
          {
            id: 'colle-zuk-trap-nc3',
            kind: 'trap_avoid',
            title: 'Error de esquema: 8.Cc3? bloquea tu propio alfil de b2',
            deviator: 'w',
            triggerSan: 'Nc3',
            replacesMainPly: true,
            verdict: 'imprecisa',
            whyTempting:
              'Cc3 presiona d5 de inmediato, pero tapa el cañón de b2 y deja al caballo expuesto tras ...cxd4 y ...Ab4.',
            steps: [
              {
                san: 'cxd4',
                explanation:
                  '8...cxd4 aprovecha para abrir la columna c y activar las piezas negras contra tu caballo de c3.',
                arrows: [{ from: 'c5', to: 'd4', brush: 'yellow' }],
              },
              {
                san: 'exd4',
                explanation:
                  'Ahora tu peón en d4 y tu caballo en c3 bloquean por completo la gran diagonal de tu alfil de b2.',
                arrows: [{ from: 'b2', to: 'c3', brush: 'red' }],
                highlightSquares: [{ square: 'b2', brush: 'red' }],
              },
              {
                san: 'Nb4',
                explanation:
                  '9...Cb4! elimina además tu peligroso alfil atacante de d3, apagando toda la ofensiva blanca.',
                arrows: [{ from: 'b4', to: 'd3', brush: 'red' }],
                highlightSquares: [{ square: 'd3', brush: 'red' }],
              },
            ],
            memoryRule:
              'En el Colle-Zukertort el caballo de dama va SIEMPRE a d2 para dejar despejada la diagonal a1-h8.',
          },
        ],
      },
      15: {
        narracion:
          '8...De7 busca preparar ...e5 abriendo el centro antes de que el ataque blanco cristalice. Precisamente por eso tu siguiente jugada frena ...e5 de golpe.',
        visualArrows: [{ from: 'e7', to: 'e5', brush: 'yellow' }],
        visualSquares: [{ square: 'e5', brush: 'yellow' }],
      },
      16: {
        narracion:
          '9.Ce5! aterriza en el corazón del tablero: frena ...e5, despeja la diagonal para f4 y Tf3-h3 y mantiene ambos alfiles disparando al enroque enemigo.',
        visualArrows: [
          { from: 'e5', to: 'c6', brush: 'yellow' },
          { from: 'f2', to: 'f4', brush: 'blue' },
          { from: 'b2', to: 'e5', brush: 'green' },
        ],
        visualSquares: [{ square: 'e5', brush: 'green' }],
        sidelines: [
          {
            id: 'colle-zuk-rival-bxe5',
            kind: 'rival_alt',
            title: 'Desvío rival: 9...Axe5? 10.dxe5 Cd7 deja a h7 sin defensor',
            deviator: 'b',
            triggerSan: 'Bxe5',
            replacesMainPly: false,
            verdict: 'mala',
            whyTempting:
              'Cambiar el molesto caballo parece lógico, pero abre la diagonal de d3 y expulsa al caballo de f6 que defendía h7.',
            steps: [
              {
                san: 'dxe5',
                explanation:
                  '10.dxe5! ataca al caballo de f6 y abre un ataque brutal con Dh5 o Axh7+.',
                arrows: [
                  { from: 'e5', to: 'f6', brush: 'red' },
                  { from: 'd3', to: 'h7', brush: 'red' },
                ],
                highlightSquares: [{ square: 'e5', brush: 'green' }],
              },
              {
                san: 'Nd7',
                explanation:
                  'El caballo defensor se ve obligado a abandonar f6, dejando desprotegido el enroque negro.',
                arrows: [{ from: 'd1', to: 'h5', brush: 'red' }],
              },
              {
                san: 'f4',
                explanation:
                  '11.f4 sostiene e5 y prepara Tf3-Th3 y Dh5 con un ataque directo muy difícil de parar.',
                arrows: [{ from: 'f4', to: 'e5', brush: 'green' }],
                highlightSquares: [{ square: 'f4', brush: 'green' }],
              },
            ],
            memoryRule:
              'Si en el Zukertort el negro come en e5 con el alfil, retoma 10.dxe5! expulsando al defensor de f6 y desatando el ataque al rey.',
          },
        ],
      },
      17: {
        narracion:
          '9...Ad7 completa el desarrollo negro con cautela; ahora 10.f4 consolidará el puesto en e5 y abrirá paso al elevador de torre Tf3-Th3.',
        visualArrows: [
          { from: 'f2', to: 'f4', brush: 'blue' },
          { from: 'd3', to: 'h7', brush: 'red' },
        ],
        visualSquares: [{ square: 'f4', brush: 'blue' }],
      },
    },
    planVisuals: {
      structureHighlights: [
        { square: 'e5', brush: 'green' },
        { square: 'b2', brush: 'green' },
        { square: 'd3', brush: 'green' },
      ],
      structureZones: [
        { square: 'g7', tone: 'red' },
        { square: 'h7', tone: 'red' },
      ],
      structureArrows: [
        { from: 'b2', to: 'g7', brush: 'red' },
        { from: 'd3', to: 'h7', brush: 'red' },
      ],
      whiteArrows: [
        { from: 'f2', to: 'f4', brush: 'green' },
        { from: 'd1', to: 'f3', brush: 'blue' },
        { from: 'f1', to: 'f3', brush: 'blue' },
      ],
      whiteHighlights: [
        { square: 'e5', brush: 'green' },
        { square: 'f4', brush: 'blue' },
      ],
      blackArrows: [
        { from: 'a8', to: 'c8', brush: 'yellow' },
        { from: 'c5', to: 'd4', brush: 'red' },
      ],
      blackHighlights: [{ square: 'c5', brush: 'yellow' }],
      linkedPawnStructureLabel: 'Batería Zukertort (Ab2 + Ad3 + Ce5)',
      rememberSummary:
        'Colle-Zukertort = b3, Ab2, Cbd2 (nunca Cc3), Ce5 y f4. Si capturan en e5 con el alfil, dxe5 expulsa a Cf6 y abre el ataque sobre h7.',
    },
  },

  // 3. CONTRA ESTRUCTURA ESLAVA (4...c6)
  // 0:d4 1:Nf6 2:Nf3 3:e6 4:e3 5:d5 6:Bd3 7:c6 8:c3 9:Bd6 10:Nbd2 11:Nbd7 12:O-O 13:O-O 14:Qc2 15:e5 16:dxe5 17:Nxe5
  'colle-vs-slav': {
    plies: {
      7: {
        narracion:
          '4...c6 levanta el muro Eslavo: a diferencia de 4...c5, el negro no ataca d4 sino que blinda d5 para lanzarse luego con ...Cbd7 y ...e5.',
        visualArrows: [
          { from: 'c6', to: 'd5', brush: 'yellow' },
          { from: 'e6', to: 'e5', brush: 'red' },
        ],
        visualSquares: [{ square: 'c6', brush: 'yellow' }],
      },
      10: {
        narracion:
          '6.Cbd2 sigue el plan con firmeza: controla e4 y prepara Dc2 + e4 para no quedar por detrás en la carrera por abrir el centro.',
        visualArrows: [{ from: 'd2', to: 'e4', brush: 'green' }],
        visualSquares: [{ square: 'e4', brush: 'blue' }],
      },
      14: {
        narracion:
          '8.Dc2 es la jugada clave contra la Eslava: refuerza e4 (listo para jugarse si el negro duda) y forma batería con Ad3 hacia h7.',
        visualArrows: [
          { from: 'c2', to: 'e4', brush: 'green' },
          { from: 'c2', to: 'h7', brush: 'blue' },
        ],
        visualSquares: [{ square: 'c2', brush: 'green' }],
        sidelines: [
          {
            id: 'colle-slav-own-e4-direct',
            kind: 'own_alt',
            title: 'Alternativa blanca: 8.e4 directo sin Dc2 previo',
            deviator: 'w',
            triggerSan: 'e4',
            replacesMainPly: true,
            verdict: 'buena',
            whyTempting:
              'Romper en la jugada 8 se adelanta a ...e5 y fuerza simplificaciones inmediatas en el centro.',
            steps: [
              {
                san: 'dxe4',
                explanation:
                  'Las Negras cambian en e4 para no quedar con poco espacio tras e5.',
                arrows: [{ from: 'd2', to: 'e4', brush: 'green' }],
              },
              {
                san: 'Nxe4',
                explanation:
                  '9.Cxe4 centraliza el caballo y destapa a tu alfil de c1 con juego muy fluido.',
                arrows: [
                  { from: 'e4', to: 'd6', brush: 'red' },
                  { from: 'c1', to: 'g5', brush: 'blue' },
                ],
                highlightSquares: [{ square: 'e4', brush: 'green' }],
              },
            ],
            memoryRule:
              'Contra la Eslava, tanto 8.Dc2 como 8.e4 directo son sanos; Dc2 además prepara h7 y responde bien a 8...e5.',
          },
        ],
      },
      15: {
        narracion:
          '8...e5 es el golpe liberador que las Negras prepararon desde 4...c6: amenaza ...e4 con tenedor a tu alfil y caballo si te despistas.',
        realThreat: 'Amenaza 9...e4 ganando pieza mediante un tenedor a Ad3 y Cf3.',
        visualArrows: [
          { from: 'e5', to: 'e4', brush: 'red' },
          { from: 'e5', to: 'd4', brush: 'red' },
        ],
        visualSquares: [
          { square: 'e5', brush: 'red' },
          { square: 'e4', brush: 'red' },
        ],
        sidelines: [
          {
            id: 'colle-slav-trap-ignore-e5',
            kind: 'trap_avoid',
            title: 'Trampa táctica: ignorar 8...e5 con 9.Te1? cae en 9...e4!',
            deviator: 'w',
            triggerSan: 'Re1',
            replacesMainPly: false,
            verdict: 'trampa',
            whyTempting:
              'Preparar e4 con 9.Te1 parece lógico, pero olvida que el peón negro de e5 amenaza avanzar con tenedor.',
            steps: [
              {
                san: 'e4',
                explanation:
                  '9...e4! ataca a la vez al alfil de d3 y al caballo de f3, ganando una pieza menor.',
                arrows: [
                  { from: 'e4', to: 'd3', brush: 'red' },
                  { from: 'e4', to: 'f3', brush: 'red' },
                ],
                highlightSquares: [
                  { square: 'e4', brush: 'red' },
                  { square: 'd3', brush: 'red' },
                ],
              },
              {
                san: 'Be2',
                explanation:
                  'Al retirar el alfil, las Negras simplemente capturan el caballo de f3.',
                arrows: [{ from: 'e4', to: 'f3', brush: 'red' }],
              },
              {
                san: 'exf3',
                explanation: '10...exf3 deja a las Negras con pieza limpia de más.',
                highlightSquares: [{ square: 'f3', brush: 'red' }],
              },
            ],
            memoryRule:
              'Cuando el negro juega ...e5 frente a Ad3 y Cf3, captura SIEMPRE 9.dxe5 para evitar el tenedor ...e4!',
          },
        ],
      },
      16: {
        narracion:
          '9.dxe5 corta de raíz el tenedor ...e4 y despeja el camino para simplificar en e5 y jugar luego tu propia ruptura e4 con el alfil de c1 libre.',
        visualArrows: [
          { from: 'f3', to: 'e5', brush: 'blue' },
          { from: 'e3', to: 'e4', brush: 'blue' },
        ],
        visualSquares: [{ square: 'e5', brush: 'green' }],
      },
      17: {
        narracion:
          '9...Cxe5 invita a 10.Cxe5 Axe5 11.e4, abriendo la posición para tus torres y tu alfil de dama con plena comodidad.',
        visualArrows: [
          { from: 'f3', to: 'e5', brush: 'green' },
          { from: 'e3', to: 'e4', brush: 'blue' },
        ],
        visualSquares: [{ square: 'e5', brush: 'yellow' }],
      },
    },
    planVisuals: {
      structureHighlights: [
        { square: 'c3', brush: 'green' },
        { square: 'e3', brush: 'green' },
        { square: 'e4', brush: 'blue' },
      ],
      structureZones: [{ square: 'e4', tone: 'blue' }],
      structureArrows: [{ from: 'e3', to: 'e4', brush: 'blue' }],
      whiteArrows: [
        { from: 'f3', to: 'e5', brush: 'green' },
        { from: 'e3', to: 'e4', brush: 'blue' },
        { from: 'c1', to: 'g5', brush: 'blue' },
      ],
      whiteHighlights: [
        { square: 'c2', brush: 'green' },
        { square: 'e4', brush: 'blue' },
      ],
      blackArrows: [
        { from: 'e5', to: 'd3', brush: 'yellow' },
        { from: 'c8', to: 'g4', brush: 'yellow' },
      ],
      blackHighlights: [{ square: 'e5', brush: 'yellow' }],
      linkedPawnStructureLabel: 'Centro Abierto tras Simplificación Eslava',
      rememberSummary:
        'Contra 4...c6 (Eslava): monta Dc2 y, en cuanto el negro golpee con ...e5, captura SIEMPRE dxe5 para evitar el tenedor ...e4 y luego rompe con e4.',
    },
  },

  // 4. CONTRA CLAVADA TEMPRANA (3...Bg4)
  // 0:d4 1:Nf6 2:Nf3 3:d5 4:e3 5:Bg4 6:h3 7:Bh5 8:c3 9:e6 10:Bd3 11:c5 12:Nbd2 13:Nc6 14:O-O 15:Bd6 16:dxc5 17:Bxc5
  'colle-vs-bg4': {
    plies: {
      5: {
        narracion:
          '3...Ag4 es la reacción lógica para no encerrar al alfil de c8: clava tu caballo de f3 antes de jugar ...e6.',
        realThreat: 'Clava el caballo de f3 contra la dama de d1 para incomodar la ruptura e4.',
        visualArrows: [{ from: 'g4', to: 'f3', brush: 'red' }],
        visualSquares: [{ square: 'g4', brush: 'yellow' }],
      },
      6: {
        narracion:
          '4.h3 interroga al alfil de inmediato y crea una casilla de escape útil para tu futuro enroque. Si el negro cambia en f3 te regala la pareja de alfiles; si vuelve a h5, abandona el flanco de dama.',
        realThreat: 'Ataca al alfil de g4 obligándolo a definir su destino.',
        visualArrows: [{ from: 'h3', to: 'g4', brush: 'red' }],
        visualSquares: [
          { square: 'h3', brush: 'green' },
          { square: 'g4', brush: 'red' },
        ],
        sidelines: [
          {
            id: 'colle-bg4-rival-bxf3',
            kind: 'rival_alt',
            title: 'Desvío rival: 4...Axf3 cede la pareja de alfiles gratis',
            deviator: 'b',
            triggerSan: 'Bxf3',
            replacesMainPly: false,
            verdict: 'imprecisa',
            whyTempting:
              'Eliminar el caballo parece simplificar, pero concede la pareja de alfiles sin debilitar la estructura blanca.',
            steps: [
              {
                san: 'Qxf3',
                explanation:
                  '5.Dxf3 activa la dama mirando d5 y b7 y conserva intacta la pareja de alfiles.',
                arrows: [
                  { from: 'f3', to: 'd5', brush: 'yellow' },
                  { from: 'f3', to: 'b7', brush: 'blue' },
                ],
                highlightSquares: [{ square: 'f3', brush: 'green' }],
              },
              {
                san: 'e6',
                explanation:
                  'Las Negras consolidan el centro, pero ahora puedes abrir el tablero con c4 o e4 a favor de tus dos alfiles.',
                arrows: [{ from: 'c2', to: 'c4', brush: 'blue' }],
              },
              {
                san: 'c4',
                explanation:
                  '6.c4 presiona el centro de inmediato aprovechando la ventaja de la pareja de alfiles.',
                arrows: [{ from: 'c4', to: 'd5', brush: 'red' }],
                highlightSquares: [{ square: 'c4', brush: 'green' }],
              },
            ],
            memoryRule:
              'Si ante 4.h3 el rival cede su alfil con 4...Axf3, retoma 5.Dxf3 y disfruta de la pareja de alfiles abriendo con c4 o e4.',
          },
        ],
      },
      10: {
        narracion:
          '6.Ad3 mantiene intacto el guion del Colle: el alfil apunta a h7 y prepara la ruptura e4. No te apresures con g4 ahora, porque debilitaría el flanco donde vas a enrocar.',
        visualArrows: [
          { from: 'd3', to: 'h7', brush: 'red' },
          { from: 'd3', to: 'e4', brush: 'green' },
        ],
        visualSquares: [{ square: 'd3', brush: 'green' }],
      },
      14: {
        narracion:
          '8.O-O pone al rey en seguridad antes de abrir líneas. Gracias a 4.h3 y a la solidez de la pirámide, tu enroque resiste sin problemas mientras el rey negro sigue en e8.',
        visualArrows: [
          { from: 'd4', to: 'c5', brush: 'blue' },
          { from: 'e3', to: 'e4', brush: 'blue' },
        ],
        visualSquares: [{ square: 'g1', brush: 'green' }],
      },
      16: {
        narracion:
          '9.dxc5! castiga el pequeño retraso del enroque negro: desvía al alfil de d6 y deja lista 10.e4 abriendo el centro contra un rey todavía sin enrocar.',
        visualArrows: [
          { from: 'c5', to: 'd6', brush: 'yellow' },
          { from: 'e3', to: 'e4', brush: 'blue' },
        ],
        visualSquares: [{ square: 'c5', brush: 'green' }],
        sidelines: [
          {
            id: 'colle-bg4-trap-g4-early',
            kind: 'trap_avoid',
            title: 'Imprecisión de club: 9.g4? desnuda tu propio rey recién enrocado',
            deviator: 'w',
            triggerSan: 'g4',
            replacesMainPly: true,
            verdict: 'imprecisa',
            whyTempting:
              'Desclavarte con g4 y quitar el alfil de h5 parece enérgico, pero abre tu escudo de peones con el centro aún sin resolver.',
            steps: [
              {
                san: 'Bg6',
                explanation:
                  '9...Ag6! invita a cambiar tu valioso alfil atacante de d3 mientras tu enroque queda con casillas débiles.',
                arrows: [{ from: 'g6', to: 'd3', brush: 'red' }],
                highlightSquares: [{ square: 'g6', brush: 'yellow' }],
              },
              {
                san: 'Qe2',
                explanation:
                  'Aunque sostengas el alfil, el negro enroca o golpea con ...h5 aprovechando el gancho de g4.',
                arrows: [{ from: 'h7', to: 'h5', brush: 'red' }],
              },
              {
                san: 'O-O',
                explanation:
                  'El rey negro queda mucho más seguro que el tuyo y ...cxd4 o ...e5 castigarán el avance prematuro g4.',
                highlightSquares: [{ square: 'g4', brush: 'red' }],
              },
            ],
            memoryRule:
              'Con el rey ya enrocado en g1, resuelve la clavada con dxc5 + e4 en el centro, no debilitando tu enroque con g4.',
          },
        ],
      },
      17: {
        narracion:
          '9...Axc5 deja servida 10.e4!, abriendo la columna e y la diagonal de tu alfil de c1 con una versión mejorada del Colle-Koltanowski.',
        visualArrows: [
          { from: 'e3', to: 'e4', brush: 'green' },
          { from: 'd3', to: 'h7', brush: 'blue' },
        ],
        visualSquares: [{ square: 'e4', brush: 'blue' }],
      },
    },
    planVisuals: {
      structureHighlights: [
        { square: 'c3', brush: 'green' },
        { square: 'e3', brush: 'green' },
        { square: 'e4', brush: 'blue' },
      ],
      structureZones: [
        { square: 'e4', tone: 'blue' },
        { square: 'e8', tone: 'red' },
      ],
      structureArrows: [{ from: 'e3', to: 'e4', brush: 'green' }],
      whiteArrows: [
        { from: 'e3', to: 'e4', brush: 'green' },
        { from: 'd1', to: 'e2', brush: 'blue' },
        { from: 'd2', to: 'b3', brush: 'blue' },
      ],
      whiteHighlights: [
        { square: 'e4', brush: 'green' },
        { square: 'c5', brush: 'yellow' },
      ],
      blackArrows: [
        { from: 'e8', to: 'g8', brush: 'yellow' },
        { from: 'd5', to: 'e4', brush: 'red' },
      ],
      blackHighlights: [{ square: 'h5', brush: 'yellow' }],
      linkedPawnStructureLabel: 'Colle con h3 frente a Clavada ...Ah5',
      rememberSummary:
        'Contra 3...Ag4: 4.h3, pirámide normal y 9.dxc5 + 10.e4 antes de que el negro consolide. No debilites tu enroque con g4 innecesario.',
    },
  },

  // 5. CONTRA FIANCHETTO DE REY (2...g6)
  // 0:d4 1:Nf6 2:Nf3 3:g6 4:e3 5:Bg7 6:Bd3 7:O-O 8:O-O 9:d6 10:c3 11:Nbd7 12:Nbd2 13:e5 14:dxe5 15:dxe5 16:e4 17:Nc5
  'colle-vs-fianchetto': {
    plies: {
      3: {
        narracion:
          '2...g6 anuncia la India de Rey: el alfil en g7 blinda la diagonal d3-h7, así que aquí el Colle cambia de objetivo —en lugar de soñar con mate en h7, jugarás por un centro limpio y armónico con e4.',
        visualArrows: [{ from: 'f8', to: 'g7', brush: 'yellow' }],
        visualSquares: [{ square: 'g6', brush: 'yellow' }],
      },
      10: {
        narracion:
          '6.c3 da solidez a d4 y prepara Cbd2 y e4. Como el centro sigue flexible, mantienes al rey completamente resguardado.',
        visualArrows: [
          { from: 'c3', to: 'd4', brush: 'green' },
          { from: 'b1', to: 'd2', brush: 'blue' },
        ],
        visualSquares: [{ square: 'c3', brush: 'green' }],
      },
      13: {
        narracion:
          '7...e5 golpea el centro al estilo India de Rey. Al igual que frente a la Eslava, conviene cambiar en e5 para no permitir ...e4 con ganancia de tiempo.',
        realThreat: 'Amenaza 8...e4 haciendo tenedor al alfil de d3 y al caballo de f3.',
        visualArrows: [
          { from: 'e5', to: 'd4', brush: 'red' },
          { from: 'e5', to: 'e4', brush: 'red' },
        ],
        visualSquares: [{ square: 'e5', brush: 'red' }],
        sidelines: [
          {
            id: 'colle-fianchetto-trap-e4-blunder',
            kind: 'trap_avoid',
            title: 'Error típico: jugar 8.e4? sin cambiar primero en e5',
            deviator: 'w',
            triggerSan: 'e4',
            replacesMainPly: false,
            verdict: 'imprecisa',
            whyTempting:
              'Ocupar e4 de golpe parece natural, pero permite a las Negras abrir el centro y activar su alfil de g7 sobre d4.',
            steps: [
              {
                san: 'exd4',
                explanation:
                  '8...exd4 disuelve tu centro y activa de inmediato al alfil fianchettado de g7.',
                arrows: [{ from: 'g7', to: 'd4', brush: 'red' }],
              },
              {
                san: 'cxd4',
                explanation:
                  'Recapturas formando un centro amplio, pero ahora el negro contraataca de inmediato.',
                arrows: [{ from: 'c7', to: 'c5', brush: 'red' }],
              },
              {
                san: 'c5',
                explanation:
                  '9...c5! bombardea tu centro con gran presión sobre d4 y b2.',
                arrows: [
                  { from: 'c5', to: 'd4', brush: 'red' },
                  { from: 'g7', to: 'd4', brush: 'red' },
                ],
                highlightSquares: [{ square: 'd4', brush: 'red' }],
              },
            ],
            memoryRule:
              'Ante 7...e5, cambia primero 8.dxe5 dxe5 y solo entonces juega 9.e4 para mantener bloqueado al alfil de g7.',
          },
        ],
      },
      14: {
        narracion:
          '8.dxe5 simplifica en el momento exacto: evita ...e4 y deja al alfil negro de g7 mirando contra su propio peón de e5 tras 8...dxe5.',
        visualArrows: [{ from: 'e5', to: 'f6', brush: 'yellow' }],
        visualSquares: [{ square: 'e5', brush: 'green' }],
      },
      16: {
        narracion:
          '9.e4 completa el esquema estratégico: abre por fin al alfil de c1, fija la estructura simétrica y deja una casilla limpia en c2 para el alfil de d3 si viene ...Cc5.',
        visualArrows: [
          { from: 'e4', to: 'd5', brush: 'green' },
          { from: 'd3', to: 'c2', brush: 'blue' },
        ],
        visualSquares: [{ square: 'e4', brush: 'green' }],
      },
      17: {
        narracion:
          '9...Cc5 ataca tu alfil de d3, pero no hay problema: 10.Ac2 conserva el alfil en la diagonal buena y prepara De2 y Cc4 con gran armonía.',
        realThreat: 'Ataca el alfil de d3 y vigila el peón de e4.',
        visualArrows: [
          { from: 'c5', to: 'd3', brush: 'red' },
          { from: 'd3', to: 'c2', brush: 'green' },
        ],
        visualSquares: [{ square: 'c5', brush: 'yellow' }],
        sidelines: [
          {
            id: 'colle-fianchetto-own-bc2',
            kind: 'own_alt',
            title: 'Continuación modelo: 10.Ac2 conservando la diagonal y la armonía',
            deviator: 'w',
            triggerSan: 'Bc2',
            replacesMainPly: false,
            verdict: 'buena',
            whyTempting:
              'Mantener vivo tu alfil de casillas claras en c2 evita ceder la pareja de alfiles y deja defendido e4.',
            steps: [
              {
                san: 'a5',
                explanation:
                  'Las Negras aseguran la casilla c5 para su caballo impidiendo b4.',
                arrows: [{ from: 'a5', to: 'b4', brush: 'yellow' }],
              },
              {
                san: 'Qe2',
                explanation:
                  '11.De2 conecta las torres, respalda e4 y prepara Cc4 presionando el centro negro.',
                arrows: [
                  { from: 'e2', to: 'e4', brush: 'green' },
                  { from: 'd2', to: 'c4', brush: 'blue' },
                ],
                highlightSquares: [{ square: 'e2', brush: 'green' }],
              },
            ],
            memoryRule:
              'Ante ...Cc5, retira siempre 10.Ac2: proteges e4 y conservas el alfil activo sin gastar concesiones.',
          },
        ],
      },
    },
    planVisuals: {
      structureHighlights: [
        { square: 'c3', brush: 'green' },
        { square: 'e4', brush: 'green' },
        { square: 'e5', brush: 'yellow' },
      ],
      structureZones: [
        { square: 'd5', tone: 'blue' },
        { square: 'c4', tone: 'blue' },
      ],
      structureArrows: [{ from: 'd3', to: 'c2', brush: 'green' }],
      whiteArrows: [
        { from: 'd3', to: 'c2', brush: 'green' },
        { from: 'd1', to: 'e2', brush: 'blue' },
        { from: 'd2', to: 'c4', brush: 'blue' },
      ],
      whiteHighlights: [
        { square: 'c2', brush: 'green' },
        { square: 'e4', brush: 'green' },
      ],
      blackArrows: [
        { from: 'c5', to: 'd3', brush: 'red' },
        { from: 'c8', to: 'g4', brush: 'yellow' },
      ],
      blackHighlights: [{ square: 'c5', brush: 'yellow' }],
      linkedPawnStructureLabel: 'Centro Simétrico Abierto (e4 vs e5)',
      rememberSummary:
        'Contra 2...g6 (fianchetto): olvida el mate en h7, juega c3-Cbd2, cambia 8.dxe5 ante ...e5, ocupa 9.e4 y retira Ac2 ante ...Cc5.',
    },
  },

  // 6. CONTRA EL CIERRE EN c4 (5...c4)
  // 0:d4 1:Nf6 2:Nf3 3:e6 4:e3 5:d5 6:Bd3 7:c5 8:c3 9:c4 10:Bc2 11:Nc6 12:Nbd2 13:Bd6 14:O-O 15:O-O 16:b3 17:cxb3
  'colle-vs-c4-lock': {
    plies: {
      9: {
        narracion:
          '5...c4 es el antídoto clásico de club contra el Colle: echa a tu alfil de d3 e intenta ahogar tu flanco de dama para que jamás puedas liberar al alfil de c1.',
        realThreat: 'Ataca el alfil de d3 y amenaza consolidar espacio con ...b5.',
        visualArrows: [
          { from: 'c4', to: 'd3', brush: 'red' },
          { from: 'b7', to: 'b5', brush: 'yellow' },
        ],
        visualSquares: [{ square: 'c4', brush: 'red' }],
      },
      10: {
        narracion:
          '6.Ac2! es la única retirada correcta: mantienes el alfil apuntando hacia h7 y apoyando la futura ruptura e4. Retirarse pasivamente a 6.Ae2? regala la iniciativa al negro.',
        visualArrows: [
          { from: 'c2', to: 'h7', brush: 'blue' },
          { from: 'c2', to: 'e4', brush: 'green' },
        ],
        visualSquares: [{ square: 'c2', brush: 'green' }],
        sidelines: [
          {
            id: 'colle-c4-trap-be2',
            kind: 'trap_avoid',
            title: 'Error posicional: 6.Ae2? entrega gratis la iniciativa y el plan',
            deviator: 'w',
            triggerSan: 'Be2',
            replacesMainPly: true,
            verdict: 'imprecisa',
            whyTempting:
              'Ae2 parece seguro y despeja la columna d, pero renuncia por completo a apoyar e4 y a mirar al flanco de rey.',
            steps: [
              {
                san: 'b5',
                explanation:
                  '6...b5! afianza la cuña de c4 ganando mucho espacio sin oposición.',
                arrows: [{ from: 'b5', to: 'c4', brush: 'green' }],
                highlightSquares: [{ square: 'b5', brush: 'yellow' }],
              },
              {
                san: 'O-O',
                explanation:
                  'Mientras enrocas, el negro desarrolla cómodamente y domina todo el flanco de dama.',
                arrows: [{ from: 'c8', to: 'b7', brush: 'yellow' }],
              },
              {
                san: 'Bb7',
                explanation:
                  '7...Ab7 controla e4 y deja tu posición apretada y sin contrajuego claro.',
                arrows: [{ from: 'b7', to: 'e4', brush: 'red' }],
                highlightSquares: [{ square: 'b7', brush: 'yellow' }],
              },
            ],
            memoryRule:
              'Ante 5...c4, retira SIEMPRE 6.Ac2 (nunca Ae2) para conservar el apoyo a e4 y la amenaza sobre h7.',
          },
        ],
      },
      12: {
        narracion:
          '7.Cbd2 prepara tanto la ruptura central e4 como el golpe lateral b3 para deshacer el cerco de c4.',
        visualArrows: [{ from: 'd2', to: 'e4', brush: 'green' }],
        visualSquares: [{ square: 'd2', brush: 'green' }],
      },
      14: {
        narracion:
          '8.O-O asegura tu rey antes de abrir el flanco de dama con b3 o el centro con e4. La paciencia garantiza que el ataque negro no encuentre objetivos.',
        visualArrows: [
          { from: 'b2', to: 'b3', brush: 'blue' },
          { from: 'e3', to: 'e4', brush: 'blue' },
        ],
        visualSquares: [{ square: 'g1', brush: 'green' }],
      },
      16: {
        narracion:
          '9.b3! desmonta el cierre ...c4 en el momento exacto: obliga al negro a entregar la cuña (abriendo tu columna a) o a permitir bxc4 tras ...b5.',
        realThreat: 'Ataca directamente la cuña negra de c4.',
        visualArrows: [
          { from: 'b3', to: 'c4', brush: 'red' },
          { from: 'e3', to: 'e4', brush: 'blue' },
        ],
        visualSquares: [
          { square: 'b3', brush: 'green' },
          { square: 'c4', brush: 'red' },
        ],
        sidelines: [
          {
            id: 'colle-c4-trap-b5',
            kind: 'rival_alt',
            title: 'Trampa 3 del PDF: 9...b5 defendiendo c4 se golpea con 10.bxc4 o 10.a4',
            deviator: 'b',
            triggerSan: 'b5',
            replacesMainPly: false,
            verdict: 'buena',
            whyTempting:
              'Sostener c4 con ...b5 busca mantener cerrado el flanco de dama, pero las Blancas abren el frente de inmediato.',
            steps: [
              {
                san: 'a4',
                explanation:
                  '10.a4! ataca la base b5 de inmediato, impidiendo que el negro consolide su cadena lateral.',
                arrows: [{ from: 'a4', to: 'b5', brush: 'red' }],
                highlightSquares: [
                  { square: 'a4', brush: 'green' },
                  { square: 'b5', brush: 'red' },
                ],
              },
              {
                san: 'Ba6',
                explanation:
                  'Si el negro intenta sostener b5 con ...Aa6, abres columnas y rompes luego en el centro.',
                arrows: [{ from: 'a6', to: 'b5', brush: 'yellow' }],
              },
              {
                san: 'axb5',
                explanation:
                  '11.axb5 Axb5 12.bxc4 desmonta el cerco y prepara e4 con excelente iniciativa.',
                arrows: [{ from: 'b5', to: 'a6', brush: 'red' }],
                highlightSquares: [{ square: 'b5', brush: 'green' }],
              },
            ],
            memoryRule:
              'Contra ...c4 y ...b5, golpea con b3 y a4 a tiempo antes de que el cerco se cierre.',
          },
        ],
      },
      17: {
        narracion:
          '9...cxb3 entrega la cuña: tras 10.axb3 tu torre de a1 cobra vida y la ruptura 11.e4 vuelve a golpear con toda su fuerza.',
        visualArrows: [
          { from: 'a2', to: 'b3', brush: 'green' },
          { from: 'e3', to: 'e4', brush: 'blue' },
        ],
        visualSquares: [{ square: 'b3', brush: 'yellow' }],
      },
    },
    planVisuals: {
      structureHighlights: [
        { square: 'c3', brush: 'green' },
        { square: 'd4', brush: 'green' },
        { square: 'e3', brush: 'green' },
      ],
      structureZones: [
        { square: 'a1', tone: 'blue' },
        { square: 'e4', tone: 'blue' },
      ],
      structureArrows: [{ from: 'a2', to: 'b3', brush: 'green' }],
      whiteArrows: [
        { from: 'a2', to: 'b3', brush: 'green' },
        { from: 'e3', to: 'e4', brush: 'blue' },
        { from: 'c2', to: 'h7', brush: 'red' },
      ],
      whiteHighlights: [
        { square: 'c2', brush: 'green' },
        { square: 'e4', brush: 'blue' },
      ],
      blackArrows: [
        { from: 'd8', to: 'c7', brush: 'yellow' },
        { from: 'e6', to: 'e5', brush: 'red' },
      ],
      blackHighlights: [{ square: 'e5', brush: 'yellow' }],
      linkedPawnStructureLabel: 'Desbloqueo Lateral b3 y Ruptura e4',
      rememberSummary:
        'Contra el cierre 5...c4: retira 6.Ac2 (jamás Ae2), enroca y desmonta la cuña con 9.b3 para abrir la columna a y ejecutar e4.',
    },
  },
};

// ============================================================================
// 3. APERTURA LARSEN (larsen) — 6 LÍNEAS ENRIQUECIDAS + TRAMPAS DEL PDF
// ============================================================================

export const LARSEN_ENRICHMENT: RepertoireEnrichmentMap = {
  // 1. CLÁSICA CON CLAVADA Y CABALLO A3
  // 0:b3 1:e5 2:Bb2 3:Nc6 4:e3 5:Nf6 6:Bb5 7:Bd6 8:Na3 9:Na5 10:Be2 11:c5 12:c4 13:a6 14:d3 15:O-O 16:Nf3 17:Nc6
  'larsen-vs-e5-bb5': {
    plies: {
      0: {
        narracion:
          '1.b3 inaugura el hipermodernismo puro de Bent Larsen: no disputas el centro con peones aún, sino que preparas Ab2 para rodear y socavar lo que el negro construya.',
        visualArrows: [{ from: 'c1', to: 'b2', brush: 'green' }],
        visualSquares: [
          { square: 'b3', brush: 'green' },
          { square: 'b2', brush: 'blue' },
        ],
      },
      2: {
        narracion:
          '2.Ab2 es el protagonista de toda la apertura: ataca e5 desde la jugada 2 y vigila la gran diagonal a1-h8 hasta g7 y h8.',
        realThreat: 'Ataca directamente el peón indefenso de e5.',
        visualArrows: [
          { from: 'b2', to: 'e5', brush: 'red' },
          { from: 'b2', to: 'g7', brush: 'blue' },
        ],
        visualSquares: [
          { square: 'b2', brush: 'green' },
          { square: 'e5', brush: 'red' },
        ],
      },
      4: {
        narracion:
          '3.e3 mantiene la calma hipermoderna: prepara Ab5 y las futuras rupturas d4 o f4 sin caer en la precipitación de 3.f4? antes de desarrollar.',
        visualArrows: [
          { from: 'f1', to: 'b5', brush: 'blue' },
          { from: 'e3', to: 'd4', brush: 'green' },
        ],
        visualSquares: [{ square: 'e3', brush: 'green' }],
        sidelines: [
          {
            id: 'larsen-e5-trap-f4-bxe5',
            kind: 'trap_avoid',
            title: 'Trampa 1 del PDF: 3.f4? y la codicia 5.Axe5? pierden la iniciativa',
            deviator: 'w',
            triggerSan: 'f4',
            replacesMainPly: true,
            verdict: 'mala',
            whyTempting:
              'Atacar e5 desde el flanco con 3.f4 parece mezclar Bird y Larsen con gran agresividad, pero debilita tu diagonal e1-h4 sin desarrollo.',
            steps: [
              {
                san: 'exf4',
                explanation:
                  '3...exf4! acepta el peón y abre líneas directas contra tu rey aún en e1.',
                arrows: [{ from: 'd8', to: 'h4', brush: 'red' }],
                highlightSquares: [{ square: 'f4', brush: 'red' }],
              },
              {
                san: 'Nf3',
                explanation:
                  'Te ves forzado a tapar h4 de inmediato con Cf3 en vez de desarrollar con calma.',
                arrows: [{ from: 'f3', to: 'h4', brush: 'green' }],
              },
              {
                san: 'Nf6',
                explanation:
                  '4...Cf6 desarrolla con facilidad y las Negras quedan con un peón extra y excelente posición.',
                arrows: [{ from: 'f6', to: 'e4', brush: 'yellow' }],
                highlightSquares: [{ square: 'f6', brush: 'yellow' }],
              },
            ],
            memoryRule:
              'En la Larsen contra 1...e5, nunca lances 3.f4 prematuro: prepara con e3, Ab5 y desarrollo completo.',
          },
        ],
      },
      6: {
        narracion:
          '4.Ab5 clava al caballo defensor de e5 al estilo de la Española invertida. Obligas al negro a gastar recursos para sostener el centro.',
        realThreat: 'Clava al caballo de c6, debilitando la defensa del peón central de e5.',
        visualArrows: [
          { from: 'b5', to: 'c6', brush: 'red' },
          { from: 'b2', to: 'e5', brush: 'red' },
        ],
        visualSquares: [
          { square: 'b5', brush: 'green' },
          { square: 'e5', brush: 'red' },
        ],
        sidelines: [
          {
            id: 'larsen-e5-rival-a6',
            kind: 'rival_alt',
            title: 'Desvío rival: 4...a6 — recuerda cambiar Axc6, ¡nunca Aa4!',
            deviator: 'b',
            triggerSan: 'a6',
            replacesMainPly: false,
            verdict: 'buena',
            whyTempting:
              'Las Negras echan al alfil de inmediato para librarse de la clavada.',
            steps: [
              {
                san: 'Bxc6',
                explanation:
                  '5.Axc6! es obligatorio: si retiras 5.Aa4??, 5...b5 atrapa al alfil porque tu propio peón ocupa b3.',
                arrows: [{ from: 'b2', to: 'e5', brush: 'green' }],
                highlightSquares: [{ square: 'c6', brush: 'green' }],
              },
              {
                san: 'dxc6',
                explanation:
                  'El negro dobla peones y defiende e5, pero su estructura queda comprometida para el final.',
                arrows: [{ from: 'd8', to: 'd1', brush: 'yellow' }],
              },
              {
                san: 'Ne2',
                explanation:
                  '6.Ce2 desarrolla manteniendo despejada la gran diagonal y preparando O-O y f4.',
                arrows: [{ from: 'f2', to: 'f4', brush: 'blue' }],
                highlightSquares: [{ square: 'e2', brush: 'green' }],
              },
            ],
            memoryRule:
              'Regla de oro de la Larsen: ante ...a6, cambia Axc6 o vuelve a e2; JAMÁS 5.Aa4?? donde ...b5 caza tu alfil.',
          },
        ],
      },
      8: {
        narracion:
          '5.Ca3 es la maniobra firma de Larsen: el caballo sale por el borde camino de c4 o c2 para jamás bloquear la gran diagonal del alfil de b2.',
        visualArrows: [
          { from: 'a3', to: 'c4', brush: 'blue' },
          { from: 'a3', to: 'c2', brush: 'blue' },
          { from: 'b2', to: 'e5', brush: 'green' },
        ],
        visualSquares: [{ square: 'a3', brush: 'green' }],
      },
      12: {
        narracion:
          '7.c4 disputa d5 ahora que ...d4 ya no duele y empieza a rodear la estructura negra desde el flanco de dama.',
        visualArrows: [{ from: 'c4', to: 'd5', brush: 'green' }],
        visualSquares: [{ square: 'c4', brush: 'green' }],
      },
      16: {
        narracion:
          '9.Cf3 suma la tercera pieza blanca apuntando directa o indirectamente sobre e5 y prepara O-O. Como el negro gastó dos tiempos yendo y volviendo con ...Ca5-c6, llevas iniciativa limpia.',
        visualArrows: [
          { from: 'f3', to: 'e5', brush: 'red' },
          { from: 'e1', to: 'g1', brush: 'blue' },
        ],
        visualSquares: [
          { square: 'f3', brush: 'green' },
          { square: 'e5', brush: 'red' },
        ],
      },
    },
    planVisuals: {
      structureHighlights: [
        { square: 'b3', brush: 'green' },
        { square: 'c4', brush: 'green' },
        { square: 'd3', brush: 'green' },
        { square: 'e5', brush: 'red' },
      ],
      structureZones: [
        { square: 'e5', tone: 'red' },
        { square: 'c4', tone: 'blue' },
      ],
      structureArrows: [
        { from: 'b2', to: 'e5', brush: 'red' },
        { from: 'f3', to: 'e5', brush: 'red' },
      ],
      whiteArrows: [
        { from: 'e1', to: 'g1', brush: 'green' },
        { from: 'a3', to: 'c2', brush: 'blue' },
        { from: 'f2', to: 'f4', brush: 'blue' },
      ],
      whiteHighlights: [
        { square: 'b2', brush: 'green' },
        { square: 'e5', brush: 'red' },
      ],
      blackArrows: [
        { from: 'e5', to: 'e4', brush: 'yellow' },
        { from: 'b7', to: 'b5', brush: 'yellow' },
      ],
      blackHighlights: [{ square: 'e5', brush: 'yellow' }],
      linkedPawnStructureLabel: 'Asedio Hipermoderno sobre e5',
      rememberSummary:
        'Larsen contra 1...e5: Ab2, e3, Ab5 clavando, Ca3 sin tapar la diagonal y c4 cuando ...d4 ya no moleste. Enroca y rompe con f4 o d4.',
    },
  },

  // 2. ESQUEMA INGLÉS CONTRA PEÓN REY
  // 0:b3 1:e5 2:Bb2 3:Nc6 4:c4 5:Nf6 6:e3 7:d5 8:cxd5 9:Nxd5 10:a3 11:Bd6 12:Qc2 13:O-O 14:Nf3 15:Qe7 16:d3 17:f5
  'larsen-vs-e5-c4': {
    plies: {
      4: {
        narracion:
          '3.c4 transpone a una Apertura Inglesa con el alfil ya desplegado en b2: frena el dúo negro e5-d5 y te garantiza mayoría de peones centrales tras el cambio en d5.',
        visualArrows: [
          { from: 'c4', to: 'd5', brush: 'green' },
          { from: 'b2', to: 'e5', brush: 'yellow' },
        ],
        visualSquares: [{ square: 'c4', brush: 'green' }],
      },
      8: {
        narracion:
          '5.cxd5 elimina el peón central negro y obliga a una pieza rival a exponerse en d5 bajo la mirada futura de tus caballos y dama.',
        visualArrows: [{ from: 'b2', to: 'e5', brush: 'yellow' }],
        visualSquares: [{ square: 'd5', brush: 'yellow' }],
        sidelines: [
          {
            id: 'larsen-c4-rival-qxd5',
            kind: 'rival_alt',
            title: 'Desvío rival: 5...Dxd5 expone la dama a ganancia de tiempos',
            deviator: 'b',
            triggerSan: 'Qxd5',
            replacesMainPly: false,
            verdict: 'imprecisa',
            whyTempting:
              'Centralizar la dama parece activo, pero pierde tiempos ante el desarrollo natural del caballo blanco.',
            steps: [
              {
                san: 'Nc3',
                explanation:
                  '6.Cc3 ataca la dama ganando un tiempo de desarrollo vital.',
                arrows: [{ from: 'c3', to: 'd5', brush: 'red' }],
                highlightSquares: [{ square: 'c3', brush: 'green' }],
              },
              {
                san: 'Qd6',
                explanation:
                  'La dama debe retirarse dejando a las Blancas por delante en desarrollo y listas para Ac4 o Cf3.',
                arrows: [{ from: 'f1', to: 'c4', brush: 'blue' }],
              },
              {
                san: 'Nf3',
                explanation:
                  '7.Cf3 continúa el desarrollo fluido con ventaja posicional cómoda.',
                arrows: [{ from: 'f3', to: 'e5', brush: 'blue' }],
                highlightSquares: [{ square: 'f3', brush: 'green' }],
              },
            ],
            memoryRule:
              'Si el rival retoma 5...Dxd5, castígalo de inmediato ganando un tiempo con 6.Cc3.',
          },
        ],
      },
      10: {
        narracion:
          '6.a3 es la profilaxis obligada de toda Inglesa: quita b4 al caballo de d5 y prepara expandir con b4 en el momento justo.',
        visualArrows: [
          { from: 'a3', to: 'b4', brush: 'green' },
          { from: 'b3', to: 'b4', brush: 'blue' },
        ],
        visualSquares: [{ square: 'b4', brush: 'green' }],
      },
      12: {
        narracion:
          '7.Dc2 forma una batería elegante con el alfil de b2: controla e4, vigila h7 y despeja la primera fila para tus torres.',
        visualArrows: [
          { from: 'c2', to: 'e4', brush: 'green' },
          { from: 'c2', to: 'h7', brush: 'blue' },
        ],
        visualSquares: [{ square: 'c2', brush: 'green' }],
      },
      14: {
        narracion:
          '8.Cf3 desarrolla con naturalidad, defiende h4 y presiona e5. Mantienes el rey flexible para enrocar corto en cuanto desarrolles el alfil de f1.',
        visualArrows: [{ from: 'f3', to: 'e5', brush: 'yellow' }],
        visualSquares: [{ square: 'f3', brush: 'green' }],
      },
      16: {
        narracion:
          '9.d3 frena cualquier avance molesto ...e4 y deja tu estructura tipo Erizo invertido lista para Cbd2, Ae2, O-O y la expansión lateral b4.',
        visualArrows: [
          { from: 'd3', to: 'e4', brush: 'green' },
          { from: 'b1', to: 'd2', brush: 'blue' },
        ],
        visualSquares: [{ square: 'd3', brush: 'green' }],
        sidelines: [
          {
            id: 'larsen-c4-own-bd3',
            kind: 'own_alt',
            title: 'Alternativa activa: 9.Ae2 preparando O-O rápido',
            deviator: 'w',
            triggerSan: 'Be2',
            replacesMainPly: true,
            verdict: 'buena',
            whyTempting:
              'Acelerar el enroque corto pone al rey a salvo antes de que el negro empuje ...f5.',
            steps: [
              {
                san: 'f5',
                explanation:
                  'Las Negras siguen con su plan típico en el flanco de rey preparando ...Rh8 y ...Ad7.',
                arrows: [{ from: 'f5', to: 'e4', brush: 'yellow' }],
              },
              {
                san: 'd3',
                explanation:
                  '10.d3 frena ...e4 y transpone de nuevo al mismo esquema sólido con el rey listo para enrocar.',
                arrows: [{ from: 'e1', to: 'g1', brush: 'green' }],
                highlightSquares: [{ square: 'd3', brush: 'green' }],
              },
            ],
            memoryRule:
              'Tanto 9.d3 como 9.Ae2 son órdenes sólidos; la clave es jugar d3 antes de que ...e4 gane espacio.',
          },
        ],
      },
    },
    planVisuals: {
      structureHighlights: [
        { square: 'a3', brush: 'green' },
        { square: 'b3', brush: 'green' },
        { square: 'd3', brush: 'green' },
        { square: 'e3', brush: 'green' },
      ],
      structureZones: [
        { square: 'b4', tone: 'blue' },
        { square: 'e4', tone: 'green' },
      ],
      structureArrows: [{ from: 'c2', to: 'e4', brush: 'green' }],
      whiteArrows: [
        { from: 'b1', to: 'd2', brush: 'green' },
        { from: 'f1', to: 'e2', brush: 'blue' },
        { from: 'b3', to: 'b4', brush: 'blue' },
      ],
      whiteHighlights: [
        { square: 'c2', brush: 'green' },
        { square: 'b2', brush: 'green' },
      ],
      blackArrows: [
        { from: 'f5', to: 'f4', brush: 'red' },
        { from: 'c8', to: 'd7', brush: 'yellow' },
      ],
      blackHighlights: [{ square: 'f5', brush: 'red' }],
      linkedPawnStructureLabel: 'Inglesa / Siciliana Invertida (Dc2 + Ab2)',
      rememberSummary:
        'Larsen con 3.c4 = estructura de Inglesa sana: cxd5, a3 quitando b4, Dc2, Cf3, d3 y Cbd2, expandiendo luego con b4.',
    },
  },

  // 3. INDIA DE DAMA INVERTIDA (1...d5)
  // 0:b3 1:d5 2:Bb2 3:Nf6 4:e3 5:e6 6:Nf3 7:Bd6 8:c4 9:O-O 10:Nc3 11:c6 12:Qc2 13:Nbd7 14:Be2 15:b6 16:O-O 17:Bb7
  'larsen-vs-d5-qia': {
    plies: {
      4: {
        narracion:
          '3.e3 mantiene la serenidad de una India de Dama con tiempo extra. Cuidado con la impaciencia: romper aquí con 3.e4? sin desarrollo regala un peón limpio.',
        visualArrows: [
          { from: 'g1', to: 'f3', brush: 'blue' },
          { from: 'b2', to: 'e5', brush: 'green' },
        ],
        visualSquares: [{ square: 'e3', brush: 'green' }],
        sidelines: [
          {
            id: 'larsen-d5-trap-e4',
            kind: 'trap_avoid',
            title: 'Trampa 3 del PDF: 3.e4? prematuro regala un peón central',
            deviator: 'w',
            triggerSan: 'e4',
            replacesMainPly: true,
            verdict: 'mala',
            whyTempting:
              'Intentar sacrificar un peón al estilo gambito para abrir la diagonal de b2 parece romántico, pero no hay piezas desarrolladas para justificarlo.',
            steps: [
              {
                san: 'dxe4',
                explanation:
                  '3...dxe4 captura limpio sin que tengas compensación táctica real.',
                arrows: [{ from: 'e4', to: 'f3', brush: 'yellow' }],
                highlightSquares: [{ square: 'e4', brush: 'red' }],
              },
              {
                san: 'Nc3',
                explanation:
                  'Aunque intentes atacar el peón de e4, el negro lo sostiene desarrollando.',
                arrows: [{ from: 'c3', to: 'e4', brush: 'yellow' }],
              },
              {
                san: 'Bf5',
                explanation:
                  '4...Af5 defiende e4 con comodidad y deja a las Negras con un peón sólido de más.',
                arrows: [{ from: 'f5', to: 'e4', brush: 'green' }],
                highlightSquares: [{ square: 'f5', brush: 'yellow' }],
              },
            ],
            memoryRule:
              'Contra 1...d5 2.Ab2 Cf6, jamás regales el peón con 3.e4?: desarrolla primero con e3, Cf3 y c4.',
          },
        ],
      },
      6: {
        narracion:
          '4.Cf3 forma la clásica tenaza India de Dama sobre e5 junto a tu alfil de b2, impidiendo que el negro conquiste el centro con ...e5.',
        visualArrows: [
          { from: 'f3', to: 'e5', brush: 'green' },
          { from: 'b2', to: 'e5', brush: 'green' },
        ],
        visualSquares: [{ square: 'e5', brush: 'green' }],
      },
      8: {
        narracion:
          '5.c4 golpea el centro en el momento óptimo: ya con e3 y Cf3 respaldando la estructura, cuestionas d5 sin ceder casillas.',
        visualArrows: [{ from: 'c4', to: 'd5', brush: 'red' }],
        visualSquares: [{ square: 'c4', brush: 'green' }],
      },
      12: {
        narracion:
          '7.Dc2 apunta hacia e4 y prepara la futura ruptura central e4 con el respaldo de las torres una vez enrocado.',
        visualArrows: [
          { from: 'c2', to: 'e4', brush: 'green' },
          { from: 'f1', to: 'e2', brush: 'blue' },
        ],
        visualSquares: [{ square: 'c2', brush: 'green' }],
      },
      16: {
        narracion:
          '9.O-O completa la fase de seguridad del rey. Sin debilidades en tu enroque, ahora puedes preparar d3 y e4 o luchar por la columna c con Tac1.',
        visualArrows: [
          { from: 'd2', to: 'd3', brush: 'blue' },
          { from: 'a1', to: 'c1', brush: 'blue' },
        ],
        visualSquares: [{ square: 'g1', brush: 'green' }],
        sidelines: [
          {
            id: 'larsen-d5-rival-e5',
            kind: 'rival_alt',
            title: 'Desvío rival: 9...e5 abriendo el centro antes de completar ...Ab7',
            deviator: 'b',
            triggerSan: 'e5',
            replacesMainPly: false,
            verdict: 'buena',
            whyTempting:
              'Las Negras intentan ganar espacio central y abrir su alfil de c8 de golpe.',
            steps: [
              {
                san: 'cxd5',
                explanation:
                  '10.cxd5 abre la columna c y crea objetivos claros contra el centro negro.',
                arrows: [{ from: 'c3', to: 'b5', brush: 'blue' }],
                highlightSquares: [{ square: 'd5', brush: 'green' }],
              },
              {
                san: 'cxd5',
                explanation:
                  'Si recapturan con el peón de c, el caballo blanco salta con fuerza hacia b5 atacando el alfil de d6.',
                arrows: [{ from: 'c3', to: 'b5', brush: 'red' }],
              },
              {
                san: 'Nb5',
                explanation:
                  '11.Cb5! ataca el alfil de d6 y la casilla c7, tomando la iniciativa inmediata.',
                arrows: [
                  { from: 'b5', to: 'd6', brush: 'red' },
                  { from: 'b5', to: 'c7', brush: 'red' },
                ],
                highlightSquares: [{ square: 'b5', brush: 'green' }],
              },
            ],
            memoryRule:
              'Si el negro se adelanta con ...e5, cambia cxd5 y salta con Cb5 atacando Ad6 y c7.',
          },
        ],
      },
      17: {
        narracion:
          '9...Ab7 completa el espejo de fianchettos: la batalla de medio juego se decidirá con d3-e4 o el cambio oportuno cxd5.',
        visualArrows: [{ from: 'b7', to: 'e4', brush: 'yellow' }],
        visualSquares: [{ square: 'b7', brush: 'yellow' }],
      },
    },
    planVisuals: {
      structureHighlights: [
        { square: 'b3', brush: 'green' },
        { square: 'c4', brush: 'green' },
        { square: 'e3', brush: 'green' },
        { square: 'e4', brush: 'blue' },
      ],
      structureZones: [
        { square: 'e5', tone: 'green' },
        { square: 'e4', tone: 'blue' },
      ],
      structureArrows: [{ from: 'c4', to: 'd5', brush: 'yellow' }],
      whiteArrows: [
        { from: 'd2', to: 'd3', brush: 'green' },
        { from: 'f1', to: 'd1', brush: 'blue' },
        { from: 'a1', to: 'c1', brush: 'blue' },
      ],
      whiteHighlights: [
        { square: 'c2', brush: 'green' },
        { square: 'e4', brush: 'blue' },
      ],
      blackArrows: [
        { from: 'd8', to: 'e7', brush: 'yellow' },
        { from: 'c6', to: 'c5', brush: 'red' },
      ],
      blackHighlights: [{ square: 'd5', brush: 'yellow' }],
      linkedPawnStructureLabel: 'India de Dama Invertida Clásica',
      rememberSummary:
        'Contra 1...d5: Ab2, e3 (nunca 3.e4?), Cf3, c4, Dc2 y O-O. Luego prepara d3-e4 o castiga ...e5 con cxd5 y Cb5.',
    },
  },

  // 4. NIMZOINDIA CON COLORES CAMBIADOS (1...d5 2...c5)
  // 0:b3 1:d5 2:Bb2 3:c5 4:e3 5:Nc6 6:Bb5 7:Bd7 8:Nf3 9:Nf6 10:O-O 11:e6 12:d3 13:Bd6 14:c4 15:O-O 16:Nbd2 17:a6
  'larsen-vs-d5-c5': {
    plies: {
      4: {
        narracion:
          '3.e3 es obligatorio frente al dúo ...d5-...c5: prepara 4.Ab5 y evita el grave error de orden 3.c4? que permite 3...d4! cerrando para siempre tu alfil de b2.',
        visualArrows: [
          { from: 'f1', to: 'b5', brush: 'blue' },
          { from: 'b2', to: 'e5', brush: 'green' },
        ],
        visualSquares: [{ square: 'e3', brush: 'green' }],
        sidelines: [
          {
            id: 'larsen-d5c5-trap-c4',
            kind: 'trap_avoid',
            title: 'Trampa 4 del PDF: 3.c4? prematuro deja entrar la cuña 3...d4!',
            deviator: 'w',
            triggerSan: 'c4',
            replacesMainPly: true,
            verdict: 'imprecisa',
            whyTempting:
              'Golpear d5 enseguida parece muy dinámico, pero sin e3 jugado el peón negro avanza gratis a d4 bloqueando tu diagonal estrella.',
            steps: [
              {
                san: 'd4',
                explanation:
                  '3...d4! entierra a tu alfil de b2 detrás de una muralla de peones y gana espacio decisivo.',
                arrows: [{ from: 'd4', to: 'e3', brush: 'red' }],
                highlightSquares: [
                  { square: 'd4', brush: 'red' },
                  { square: 'b2', brush: 'red' },
                ],
              },
              {
                san: 'e3',
                explanation:
                  'Intentar disolver ahora la cuña permite que el negro sostenga d4 con ...e5.',
                arrows: [{ from: 'e3', to: 'd4', brush: 'yellow' }],
              },
              {
                san: 'e5',
                explanation:
                  '4...e5 consolida la ventaja de espacio negra y convierte tu alfil de b2 en una pieza pasiva.',
                arrows: [{ from: 'e5', to: 'd4', brush: 'green' }],
                highlightSquares: [{ square: 'e5', brush: 'yellow' }],
              },
            ],
            memoryRule:
              'Contra ...d5 y ...c5, juega SIEMPRE 3.e3 antes que c4 para que ...d4 no entierre a tu alfil de b2.',
          },
        ],
      },
      6: {
        narracion:
          '4.Ab5 clava al caballo de c6 y refuerza el control de e5 al estilo de la Defensa Nimzoindia con colores cambiados.',
        visualArrows: [
          { from: 'b5', to: 'c6', brush: 'red' },
          { from: 'b2', to: 'e5', brush: 'green' },
        ],
        visualSquares: [{ square: 'b5', brush: 'green' }],
      },
      10: {
        narracion:
          '6.O-O asegura al rey rápidamente antes de tocar los peones centrales. La armonía blanca permite elegir c4 y d3 en el orden exacto.',
        visualArrows: [
          { from: 'd2', to: 'd3', brush: 'blue' },
          { from: 'c2', to: 'c4', brush: 'blue' },
        ],
        visualSquares: [{ square: 'g1', brush: 'green' }],
      },
      14: {
        narracion:
          '8.c4 llega ahora en su momento perfecto: ya con d3 y O-O jugados, disputas el centro sin temer la cuña ...d4.',
        visualArrows: [{ from: 'c4', to: 'd5', brush: 'red' }],
        visualSquares: [{ square: 'c4', brush: 'green' }],
      },
      16: {
        narracion:
          '9.Cbd2 desarrolla respetando la regla de oro de la Larsen: jamás tapar al alfil de b2 con Cc3.',
        visualArrows: [
          { from: 'b2', to: 'g7', brush: 'green' },
          { from: 'd2', to: 'f1', brush: 'blue' },
        ],
        visualSquares: [{ square: 'd2', brush: 'green' }],
      },
      17: {
        narracion:
          '9...a6 pregunta al alfil de b5. Recuerda la trampa clásica más famosa de la Larsen: cambia 10.Axc6 Axc6 y JAMÁS juegues 10.Aa4?? (donde 10...b5 atrapa al alfil).',
        realThreat: 'Ataca al alfil de b5 y tiende la celada 10.Aa4?? b5!',
        visualArrows: [
          { from: 'a6', to: 'b5', brush: 'red' },
          { from: 'b5', to: 'c6', brush: 'green' },
        ],
        visualSquares: [{ square: 'b5', brush: 'red' }],
        sidelines: [
          {
            id: 'larsen-d5c5-trap-ba4',
            kind: 'trap_avoid',
            title: 'Trampa 2 del PDF: 10.Aa4?? pierde el alfil tras 10...b5!',
            deviator: 'w',
            triggerSan: 'Ba4',
            replacesMainPly: false,
            verdict: 'trampa',
            whyTempting:
              'Retirar el alfil a a4 manteniendo la clavada es un reflejo de la Española, pero en la Larsen tu propio peón de b3 le corta la retirada.',
            steps: [
              {
                san: 'b5',
                explanation:
                  '10...b5! ataca al alfil de a4 y le quita todas las casillas de escape —b3 está ocupada por tu propio peón.',
                arrows: [{ from: 'b5', to: 'a4', brush: 'red' }],
                highlightSquares: [
                  { square: 'a4', brush: 'red' },
                  { square: 'b3', brush: 'red' },
                ],
              },
              {
                san: 'Bxb5',
                explanation:
                  'Solo puedes entregar el alfil por un peón antes de que desaparezca.',
                arrows: [{ from: 'a6', to: 'b5', brush: 'red' }],
              },
              {
                san: 'axb5',
                explanation: '11...axb5 deja a las Negras con pieza limpia de ventaja.',
                highlightSquares: [{ square: 'b5', brush: 'red' }],
              },
            ],
            memoryRule:
              'En la Larsen, con peón en b3, el alfil de b5 JAMÁS se retira a a4: ante ...a6 cambia siempre 10.Axc6.',
          },
        ],
      },
    },
    planVisuals: {
      structureHighlights: [
        { square: 'b3', brush: 'green' },
        { square: 'c4', brush: 'green' },
        { square: 'd3', brush: 'green' },
        { square: 'e3', brush: 'green' },
      ],
      structureZones: [{ square: 'e5', tone: 'blue' }],
      structureArrows: [{ from: 'b5', to: 'c6', brush: 'green' }],
      whiteArrows: [
        { from: 'b5', to: 'c6', brush: 'green' },
        { from: 'f3', to: 'e5', brush: 'blue' },
        { from: 'd1', to: 'e2', brush: 'blue' },
      ],
      whiteHighlights: [
        { square: 'b2', brush: 'green' },
        { square: 'e5', brush: 'blue' },
      ],
      blackArrows: [
        { from: 'd7', to: 'c6', brush: 'yellow' },
        { from: 'd5', to: 'c4', brush: 'yellow' },
      ],
      blackHighlights: [{ square: 'a6', brush: 'red' }],
      linkedPawnStructureLabel: 'Nimzoindia Invertida (cambio en c6)',
      rememberSummary:
        'Contra ...d5 y ...c5: 3.e3 primero (nunca 3.c4? por ...d4!), 4.Ab5 y ante ...a6 cambia 10.Axc6 —jamás 10.Aa4?? por ...b5!.',
    },
  },

  // 5. DOBLE FIANCHETTO CONTRA INDIA DE REY
  // 0:b3 1:Nf6 2:Bb2 3:g6 4:e4 5:d6 6:g3 7:Bg7 8:Bg2 9:O-O 10:Ne2 11:c5 12:O-O 13:Nc6 14:d3 15:Rb8 16:a4 17:a6
  'larsen-vs-kid': {
    plies: {
      4: {
        narracion:
          '3.e4! aprovecha al instante que el negro no ocupó el centro: tomas espacio con comodidad y preparas el poderoso doble fianchetto Ab2 + Ag2.',
        visualArrows: [
          { from: 'e4', to: 'd5', brush: 'green' },
          { from: 'e4', to: 'f5', brush: 'green' },
        ],
        visualSquares: [{ square: 'e4', brush: 'green' }],
      },
      8: {
        narracion:
          '5.Ag2 completa el doble fianchetto: tus dos alfiles dominan ambas grandes diagonales y protegen firmemente el futuro enroque corto.',
        visualArrows: [
          { from: 'g2', to: 'b7', brush: 'green' },
          { from: 'b2', to: 'g7', brush: 'green' },
        ],
        visualSquares: [
          { square: 'g2', brush: 'green' },
          { square: 'b2', brush: 'green' },
        ],
      },
      10: {
        narracion:
          '6.Ce2 respeta la armonía de la posición: mantiene despejada la diagonal del alfil de g2 y reserva la ruptura f4 para el medio juego.',
        visualArrows: [
          { from: 'g2', to: 'b7', brush: 'green' },
          { from: 'f2', to: 'f4', brush: 'blue' },
        ],
        visualSquares: [{ square: 'e2', brush: 'green' }],
        sidelines: [
          {
            id: 'larsen-kid-own-nf3',
            kind: 'own_alt',
            title: 'Alternativa blanca: 6.Cf3 entrando en un esquema más clásico',
            deviator: 'w',
            triggerSan: 'Nf3',
            replacesMainPly: true,
            verdict: 'buena',
            whyTempting:
              'Cf3 controla d4 y e5 directamente y prepara O-O y d4 en lugar de f4.',
            steps: [
              {
                san: 'c5',
                explanation:
                  'Las Negras pelean por d4 igual que en la principal.',
                arrows: [{ from: 'c5', to: 'd4', brush: 'yellow' }],
              },
              {
                san: 'O-O',
                explanation:
                  '7.O-O deja a las Blancas listas para d4 o c4 con centro activo.',
                arrows: [{ from: 'd2', to: 'd4', brush: 'blue' }],
                highlightSquares: [{ square: 'g1', brush: 'green' }],
              },
            ],
            memoryRule:
              'Con 6.Ce2 reservas f4 y dejas libre a Ag2; con 6.Cf3 orientas el plan hacia d4.',
          },
        ],
      },
      12: {
        narracion:
          '7.O-O blinda al rey detrás del fianchetto. Con ambos alfiles en las esquinas, tu posición es sólida y sumamente flexible.',
        visualArrows: [{ from: 'd2', to: 'd3', brush: 'blue' }],
        visualSquares: [{ square: 'g1', brush: 'green' }],
      },
      14: {
        narracion:
          '8.d3 consolida e4 y deja lista la salida del caballo de b1 a c3 o d2 sin ceder casillas centrales.',
        visualArrows: [
          { from: 'd3', to: 'e4', brush: 'green' },
          { from: 'b1', to: 'd2', brush: 'blue' },
        ],
        visualSquares: [{ square: 'd3', brush: 'green' }],
      },
      16: {
        narracion:
          '9.a4! aplica profilaxis precisa: frena el plan negro ...b5 en el ala de dama y gana tiempo para organizar tu ruptura en el centro o en el flanco de rey.',
        visualArrows: [{ from: 'a4', to: 'b5', brush: 'green' }],
        visualSquares: [
          { square: 'a4', brush: 'green' },
          { square: 'b5', brush: 'green' },
        ],
        sidelines: [
          {
            id: 'larsen-kid-rival-b5-early',
            kind: 'rival_alt',
            title: 'Desvío rival: 9...b5? sin ...a6 entrega peón o estructura',
            deviator: 'b',
            triggerSan: 'b5',
            replacesMainPly: false,
            verdict: 'imprecisa',
            whyTempting:
              'Empujar ...b5 de golpe parece acelerar el contraataque negro en el ala de dama, pero el peón no tiene sostén suficiente.',
            steps: [
              {
                san: 'axb5',
                explanation:
                  '10.axb5 abre la columna a para tu torre y ataca el caballo de c6 si retoman con la torre.',
                arrows: [{ from: 'a1', to: 'a7', brush: 'blue' }],
                highlightSquares: [{ square: 'b5', brush: 'green' }],
              },
              {
                san: 'Rxb5',
                explanation:
                  'La torre negra queda expuesta en b5 y permite a las Blancas ganar tiempos con Cbc3.',
                arrows: [{ from: 'b1', to: 'c3', brush: 'red' }],
              },
              {
                san: 'Nbc3',
                explanation:
                  '11.Cbc3 ataca la torre de b5 y toma el mando del centro y del flanco de dama.',
                arrows: [{ from: 'c3', to: 'b5', brush: 'red' }],
                highlightSquares: [{ square: 'c3', brush: 'green' }],
              },
            ],
            memoryRule:
              'Tras tu profilaxis 9.a4, si el negro insiste en ...b5 sin ...a6, abre con axb5 y gana tiempos con Cbc3.',
          },
        ],
      },
    },
    planVisuals: {
      structureHighlights: [
        { square: 'e4', brush: 'green' },
        { square: 'd3', brush: 'green' },
        { square: 'a4', brush: 'green' },
      ],
      structureZones: [
        { square: 'b5', tone: 'green' },
        { square: 'f4', tone: 'blue' },
      ],
      structureArrows: [
        { from: 'b2', to: 'g7', brush: 'green' },
        { from: 'g2', to: 'b7', brush: 'green' },
      ],
      whiteArrows: [
        { from: 'b1', to: 'd2', brush: 'green' },
        { from: 'f2', to: 'f4', brush: 'blue' },
        { from: 'h2', to: 'h3', brush: 'blue' },
      ],
      whiteHighlights: [
        { square: 'b2', brush: 'green' },
        { square: 'g2', brush: 'green' },
      ],
      blackArrows: [
        { from: 'b7', to: 'b5', brush: 'red' },
        { from: 'c6', to: 'd4', brush: 'yellow' },
      ],
      blackHighlights: [{ square: 'b5', brush: 'yellow' }],
      linkedPawnStructureLabel: 'Doble Fianchetto contra India de Rey',
      rememberSummary:
        'Contra 1...Cf6 y ...g6: ocupa 3.e4, monta el doble fianchetto Ab2 + Ag2, desarrolla 6.Ce2 y frena ...b5 con 9.a4.',
    },
  },

  // 6. INGLESA SIMÉTRICA CON FIANCHETTO (1...c5)
  // 0:b3 1:c5 2:Bb2 3:Nc6 4:c4 5:Nf6 6:g3 7:g6 8:Bg2 9:Bg7 10:Nc3 11:O-O 12:Nf3 13:d6 14:O-O 15:Rb8 16:a3 17:a6
  'larsen-vs-c5': {
    plies: {
      1: {
        narracion:
          '1...c5 busca pelear por d4 desde el primer movimiento y evita que 2.Ab2 ataque un peón central. Tu respuesta natural es unir Ab2 con c4 y Ag2 en una Inglesa Simétrica muy cómoda.',
        visualArrows: [{ from: 'c5', to: 'd4', brush: 'yellow' }],
        visualSquares: [{ square: 'c5', brush: 'yellow' }],
      },
      4: {
        narracion:
          '3.c4 equilibra el espacio lateral y fija el control de d5, llevando la partida hacia el doble fianchetto de la Inglesa Simétrica.',
        visualArrows: [{ from: 'c4', to: 'd5', brush: 'green' }],
        visualSquares: [{ square: 'c4', brush: 'green' }],
      },
      8: {
        narracion:
          '5.Ag2 suma el segundo alfil a la lucha por d5. El enroque corto será un búnker sólido mientras el combate se traslada al centro y el ala de dama.',
        visualArrows: [
          { from: 'g2', to: 'd5', brush: 'green' },
          { from: 'b2', to: 'f6', brush: 'blue' },
        ],
        visualSquares: [{ square: 'g2', brush: 'green' }],
      },
      10: {
        narracion:
          '6.Cc3 es aquí correcto (a diferencia de las líneas contra 1...e5) porque tu prioridad es dominar d5 y preparar la expansión lateral b4 o la ruptura d4.',
        visualArrows: [
          { from: 'c3', to: 'd5', brush: 'green' },
          { from: 'c3', to: 'e4', brush: 'blue' },
        ],
        visualSquares: [{ square: 'c3', brush: 'green' }],
        sidelines: [
          {
            id: 'larsen-c5-rival-d5',
            kind: 'rival_alt',
            title: 'Desvío rival: 6...d5 directo buscando abrir el centro',
            deviator: 'b',
            triggerSan: 'd5',
            replacesMainPly: false,
            verdict: 'buena',
            whyTempting:
              'Golpear el centro pronto intenta aprovechar que las Blancas aún no jugaron Cf3 ni O-O.',
            steps: [
              {
                san: 'cxd5',
                explanation:
                  '7.cxd5 obliga a recapturar en d5 y activa al instante a tu alfil de g2.',
                arrows: [{ from: 'g2', to: 'd5', brush: 'red' }],
                highlightSquares: [{ square: 'd5', brush: 'green' }],
              },
              {
                san: 'Nxd5',
                explanation:
                  'El caballo negro queda expuesto en la gran diagonal de tu alfil de g2.',
                arrows: [{ from: 'c3', to: 'd5', brush: 'yellow' }],
              },
              {
                san: 'Qc1',
                explanation:
                  '8.Dc1! refuerza a Cc3 y al alfil de b2 manteniendo la presión sobre c5 y d5 con ventaja técnica.',
                arrows: [
                  { from: 'c1', to: 'c5', brush: 'red' },
                  { from: 'c1', to: 'b2', brush: 'green' },
                ],
                highlightSquares: [{ square: 'c1', brush: 'green' }],
              },
            ],
            memoryRule:
              'Contra ...d5 temprano en la Simétrica, cambia cxd5 y aprovecha la fuerza de Ag2 con Dc1 o Cxd5.',
          },
        ],
      },
      14: {
        narracion:
          '8.O-O conecta las torres y deja todo listo para el duelo de mayorías: a3-Tb1-b4 frente a ...Tb8-...a6-...b5.',
        visualArrows: [
          { from: 'a2', to: 'a3', brush: 'blue' },
          { from: 'a1', to: 'b1', brush: 'blue' },
        ],
        visualSquares: [{ square: 'g1', brush: 'green' }],
      },
      16: {
        narracion:
          '9.a3 anuncia 10.Tb1 y 11.b4: como mueves primero, llegas antes al choque en el ala de dama y mantienes latente el golpe central d4.',
        visualArrows: [
          { from: 'a3', to: 'b4', brush: 'green' },
          { from: 'a1', to: 'b1', brush: 'blue' },
        ],
        visualSquares: [{ square: 'b4', brush: 'blue' }],
        sidelines: [
          {
            id: 'larsen-c5-own-d4',
            kind: 'own_alt',
            title: 'Alternativa central: 9.d4 abriendo la posición de golpe',
            deviator: 'w',
            triggerSan: 'd4',
            replacesMainPly: true,
            verdict: 'buena',
            whyTempting:
              'En vez de jugar en el flanco con a3-Tb1, puedes abrir el centro justo cuando el negro retiró su torre a b8.',
            steps: [
              {
                san: 'cxd4',
                explanation:
                  'Las Negras cambian para no ceder demasiado espacio central tras d5.',
                arrows: [{ from: 'f3', to: 'd4', brush: 'green' }],
              },
              {
                san: 'Nxd4',
                explanation:
                  '10.Cxd4 centraliza el caballo y despeja la gran diagonal del alfil de g2 con gran actividad.',
                arrows: [
                  { from: 'd4', to: 'c6', brush: 'red' },
                  { from: 'g2', to: 'b7', brush: 'green' },
                ],
                highlightSquares: [{ square: 'd4', brush: 'green' }],
              },
            ],
            memoryRule:
              'En la Larsen Simétrica puedes alternar entre la ruptura de flanco a3-Tb1-b4 o el golpe central 9.d4.',
          },
        ],
      },
    },
    planVisuals: {
      structureHighlights: [
        { square: 'a3', brush: 'green' },
        { square: 'b3', brush: 'green' },
        { square: 'c4', brush: 'green' },
        { square: 'd5', brush: 'blue' },
      ],
      structureZones: [
        { square: 'b4', tone: 'blue' },
        { square: 'd5', tone: 'green' },
      ],
      structureArrows: [{ from: 'g2', to: 'd5', brush: 'green' }],
      whiteArrows: [
        { from: 'a1', to: 'b1', brush: 'green' },
        { from: 'b3', to: 'b4', brush: 'blue' },
        { from: 'd2', to: 'd4', brush: 'blue' },
      ],
      whiteHighlights: [
        { square: 'b4', brush: 'blue' },
        { square: 'g2', brush: 'green' },
      ],
      blackArrows: [
        { from: 'b7', to: 'b5', brush: 'red' },
        { from: 'c6', to: 'd4', brush: 'yellow' },
      ],
      blackHighlights: [{ square: 'b5', brush: 'red' }],
      linkedPawnStructureLabel: 'Inglesa Simétrica con Doble Fianchetto',
      rememberSummary:
        'Contra 1...c5: Ab2, c4, g3, Ag2, Cc3, Cf3 y O-O. Lanza a3-Tb1-b4 en el ala de dama o golpea en el centro con d4.',
    },
  },
};


// ============================================================================
// 4. ATAQUE DE REY INDIO (kings-indian-attack) — 6 LÍNEAS ENRIQUECIDAS + TRAMPAS
// ============================================================================

export const KINGS_INDIAN_ATTACK_ENRICHMENT: RepertoireEnrichmentMap = {
  // 4.1 Ataque Clásico contra la Francesa (kia-vs-french)
  // 0:g3 1:e6 2:Bg2 3:d5 4:Nf3 5:Nf6 6:O-O 7:Be7 8:d3 9:O-O 10:Nbd2 11:c5 12:e4 13:Nc6 14:Re1 15:b5 16:e5 17:Nd7
  'kia-vs-french': {
    plies: {
      0: {
        narracion:
          '1.g3 inaugura el Ataque de Rey Indio: un sistema universal donde primero construyes una fortaleza flexible (Ag2, Cf3, O-O, d3, Cbd2) y solo después eliges dónde romper el centro con e4.',
        visualArrows: [{ from: 'f1', to: 'g2', brush: 'green' }],
        visualSquares: [{ square: 'g3', brush: 'green' }],
      },
      12: {
        narracion:
          '7.e4! pone en marcha la maquinaria clásica contra la Francesa: tu objetivo es ganar espacio con e5 y montar el asalto en el flanco de rey con Te1, Cf1, h4, Af4 y Ch2/Cg5.',
        visualArrows: [{ from: 'e4', to: 'e5', brush: 'green' }],
        visualSquares: [{ square: 'e4', brush: 'green' }],
      },
      14: {
        narracion:
          '8.Te1 prepara e5 sin permitir cambios en e4 ni en d1, además de liberar la casilla f1 para el clásico viaje del caballo Cbd2-f1-e3-g4 (o h2-g4).',
        visualArrows: [
          { from: 'd2', to: 'f1', brush: 'blue' },
          { from: 'e1', to: 'e5', brush: 'green' },
        ],
        visualSquares: [{ square: 'e1', brush: 'green' }],
        sidelines: [
          {
            id: 'kia-french-trap-dxe4',
            kind: 'rival_alt',
            title: 'Desvío rival: si 8...dxe4 9.dxe4 e5 deja d5 y f5 libres para tus caballos',
            deviator: 'b',
            triggerSan: 'dxe4',
            replacesMainPly: false,
            verdict: 'buena',
            whyTempting:
              'Cambiar en e4 busca quitar el peligro del ataque de mate de e5.',
            steps: [
              {
                san: 'dxe4',
                explanation:
                  'Mantienes una estructura muy sana y la columna d abierta para tus piezas.',
                arrows: [{ from: 'e4', to: 'e5', brush: 'blue' }],
              },
              {
                san: 'e5',
                explanation:
                  'El negro bloquea el centro esperando frenar tu ataque.',
                arrows: [{ from: 'e5', to: 'f4', brush: 'yellow' }],
              },
              {
                san: 'c3',
                explanation:
                  '10.c3 controla d4 y prepara el reciclaje del caballo d2-f1-e3 rumbo a f5 o d5.',
                arrows: [{ from: 'd2', to: 'f1', brush: 'blue' }],
                highlightSquares: [{ square: 'd5', brush: 'green' }],
              },
            ],
            memoryRule:
              'Si el negro cambia ...dxe4 y fija ...e5 contra tu KIA, maniobra c3 + Cd2-f1-e3 rumbo a d5 y f5.',
          },
        ],
      },
      16: {
        narracion:
          '9.e5! sella el centro y parte el tablero en dos: mientras el negro ataca en el flanco de dama con ...b5-...b4-...a5, tú preparas h4, Cf1-h2/e3, Af4 y Dd2/g4 contra su rey. Observa la seguridad relativa: tu alfil de g2 protege tus casillas claras en g1 y f3, mientras que el rey negro en g8 pronto sufrirá la falta del caballo de f6 (desalojado por e5).',
        visualArrows: [
          { from: 'e5', to: 'f6', brush: 'red' },
          { from: 'h2', to: 'h4', brush: 'red' },
        ],
        visualSquares: [{ square: 'e5', brush: 'green' }],
        zoneSquares: [
          { square: 'f6', tone: 'red' },
          { square: 'h7', tone: 'red' },
        ],
      },
    },
    planVisuals: {
      linkedPawnStructureLabel: 'Cuña e5 del KIA — Ataque al Rey vs ...b5',
      whiteArrows: [
        { from: 'd2', to: 'f1', brush: 'blue' },
        { from: 'h2', to: 'h4', brush: 'red' },
      ],
      blackArrows: [
        { from: 'b5', to: 'b4', brush: 'yellow' },
        { from: 'c5', to: 'c4', brush: 'yellow' },
      ],
      structureZones: [
        { square: 'e5', tone: 'green' },
        { square: 'h7', tone: 'red' },
      ],
      rememberSummary:
        'En el KIA contra ...e6/...d5 ejecuta e4-Te1-e5, manda el caballo por f1 hacia h2/g4 o e3 y lanza h4-h5 contra el enroque.',
    },
  },

  // 4.2 Ruptura Lateral contra Centro Abierto (kia-vs-open-center)
  // 0:g3 1:d5 2:Bg2 3:e5 4:d3 5:Nf6 6:Nf3 7:Nc6 8:O-O 9:Be7 10:c4 11:d4 12:e3 13:dxe3 14:Bxe3 15:O-O 16:Nc3 17:Re8
  'kia-vs-open-center': {
    plies: {
      3: {
        narracion:
          '2...e5 ocupa el centro clásico completo: en vez de quedarte pasivo, vas a golpear su pareja d5-e5 desde los costados con c4 y e3.',
        visualArrows: [{ from: 'c2', to: 'c4', brush: 'blue' }],
        visualSquares: [{ square: 'e5', brush: 'yellow' }],
      },
      10: {
        narracion:
          '6.c4! es el martillo hipermoderno contra el centro negro: si empujan ...d4, abres luego la gran diagonal del alfil de g2 con e3 o b4.',
        visualArrows: [{ from: 'c4', to: 'd5', brush: 'red' }],
        visualSquares: [{ square: 'c4', brush: 'green' }],
        sidelines: [
          {
            id: 'kia-open-rival-dxc4',
            kind: 'rival_alt',
            title: 'Desvío rival: 6...dxc4? permite 7.Da4! recuperando el peón con iniciativa',
            deviator: 'b',
            triggerSan: 'dxc4',
            replacesMainPly: false,
            verdict: 'imprecisa',
            whyTempting:
              'Comer en c4 parece ganar un peón gratis antes de completar desarrollo.',
            steps: [
              {
                san: 'Qa4',
                explanation:
                  '7.Da4! ataca c4 y e5 aprovechando la presión de tu torre futura y tu alfil de g2.',
                arrows: [{ from: 'a4', to: 'c4', brush: 'red' }],
                highlightSquares: [{ square: 'a4', brush: 'green' }],
              },
              {
                san: 'O-O',
                explanation:
                  'El negro pone a salvo el rey antes de perder más tiempos.',
                arrows: [{ from: 'e8', to: 'g8', brush: 'yellow' }],
              },
              {
                san: 'Qxc4',
                explanation:
                  '8.Dxc4 recupera el peón dejando una excelente posición central y la gran diagonal despejada.',
                arrows: [{ from: 'g2', to: 'c6', brush: 'green' }],
              },
            ],
            memoryRule:
              'Contra 6.c4 en el KIA, si el negro come ...dxc4?, recupera activo con 7.Da4 y Dxc4.',
          },
        ],
      },
      12: {
        narracion:
          '7.e3! demuele inmediatamente la cuña de d4 aprovechando el fuego combinado de tu torre futura y tu alfil de g2.',
        visualArrows: [{ from: 'e3', to: 'd4', brush: 'red' }],
        visualSquares: [{ square: 'e3', brush: 'green' }],
      },
      16: {
        narracion:
          '9.Cc3 completa el desarrollo armónico: ahora tienes columnas centrales despejadas, alfiles súper activos en e3 y g2 y la casilla d5 vigilada contra toda expansión negra.',
        visualArrows: [
          { from: 'c3', to: 'd5', brush: 'green' },
          { from: 'g2', to: 'c6', brush: 'blue' },
        ],
        visualSquares: [{ square: 'c3', brush: 'green' }],
      },
    },
    planVisuals: {
      linkedPawnStructureLabel: 'Ruptura Lateral c4 + e3 contra Centro Negro',
      whiteArrows: [
        { from: 'f1', to: 'e1', brush: 'green' },
        { from: 'd3', to: 'd4', brush: 'blue' },
      ],
      blackArrows: [
        { from: 'c8', to: 'f5', brush: 'red' },
        { from: 'f6', to: 'g4', brush: 'red' },
      ],
      structureZones: [
        { square: 'd5', tone: 'green' },
        { square: 'e4', tone: 'yellow' },
      ],
      rememberSummary:
        'Contra un centro amplio ...d5/...e5, golpea con c4 y tras ...d4 mina la punta con e3 para liberar tu Ag2.',
    },
  },

  // 4.3 Inglesa con Fianchetto y Expansión (kia-vs-sicilian)
  // 0:g3 1:c5 2:Bg2 3:Nc6 4:c4 5:g6 6:Nc3 7:Bg7 8:d3 9:Nf6 10:e4 11:d6 12:Nge2 13:O-O 14:O-O 15:Rb8 16:a3 17:a6
  'kia-vs-sicilian': {
    plies: {
      4: {
        narracion:
          '3.c4 une el fianchetto de rey con el agarre típico de la Inglesa sobre d5, creando una estructura Botvinnik/Simétrica donde tú marcas el ritmo.',
        visualArrows: [{ from: 'c4', to: 'd5', brush: 'green' }],
        visualSquares: [{ square: 'c4', brush: 'green' }],
      },
      10: {
        narracion:
          '6.e4 instala el triángulo Botvinnik (c4-d3-e4): controlas de hierro d5, aunque debes recordar que la casilla d4 queda vigilada por tu alfil de g2 y tus caballos.',
        visualArrows: [
          { from: 'e4', to: 'd5', brush: 'green' },
          { from: 'c4', to: 'd5', brush: 'green' },
        ],
        visualSquares: [{ square: 'd5', brush: 'green' }],
      },
      12: {
        narracion:
          '7.Cge2 deja libre el avance f4 (la gran ruptura ofensiva del sistema Botvinnik) y permite saltar a f4 o d4 según convenga.',
        visualArrows: [{ from: 'f2', to: 'f4', brush: 'red' }],
        visualSquares: [{ square: 'e2', brush: 'green' }],
        sidelines: [
          {
            id: 'kia-sic-avoid-nf3',
            kind: 'trap_avoid',
            title: 'Error de orden: 7.Cf3? bloquea la ruptura temática f4 del triángulo Botvinnik',
            deviator: 'w',
            triggerSan: 'Nf3',
            replacesMainPly: true,
            verdict: 'imprecisa',
            whyTempting:
              'Sacar el caballo por f3 es natural en casi todas las aperturas, pero aquí te quita el plan agresivo f4.',
            steps: [
              {
                san: 'O-O',
                explanation:
                  'Las Negras enrocan tranquilamente sabiendo que tu flanco de rey perdió pegada.',
                arrows: [{ from: 'a8', to: 'b8', brush: 'blue' }],
              },
              {
                san: 'O-O',
                explanation:
                  'Aunque completes tu enroque, el negro llega primero al contrajuego.',
                arrows: [{ from: 'a7', to: 'a6', brush: 'blue' }],
              },
              {
                san: 'Rb8',
                explanation:
                  'Las Negras preparan ...b5 mientras tú ya no puedes empujar f4 sin retirar el caballo.',
                arrows: [{ from: 'b7', to: 'b5', brush: 'red' }],
                highlightSquares: [{ square: 'b8', brush: 'green' }],
              },
            ],
            memoryRule:
              'Con el triángulo Botvinnik (c4-d3-e4), desarrolla el caballo por e2 (Cge2!) para conservar viva la ruptura f4.',
          },
        ],
      },
      16: {
        narracion:
          '9.a3 prepara Tb1 y b4 en el flanco de dama para contener la expansión negra ...b5 mientras reservas f4 para el ala de rey.',
        visualArrows: [{ from: 'b2', to: 'b4', brush: 'blue' }],
        visualSquares: [{ square: 'a3', brush: 'green' }],
      },
    },
    planVisuals: {
      linkedPawnStructureLabel: 'Triángulo Botvinnik (c4-d3-e4) vs ...b5',
      whiteArrows: [
        { from: 'a1', to: 'b1', brush: 'blue' },
        { from: 'f2', to: 'f4', brush: 'red' },
      ],
      blackArrows: [
        { from: 'b7', to: 'b5', brush: 'yellow' },
        { from: 'f6', to: 'd7', brush: 'blue' },
      ],
      structureZones: [
        { square: 'd5', tone: 'green' },
        { square: 'd4', tone: 'red' },
      ],
      rememberSummary:
        'Contra ...c5 adopta el triángulo c4-d3-e4 con Cge2; frena ...b5 con a3-Tb1 y prepara f4 en el flanco de rey.',
    },
  },

  // 4.4 Fianchetto Espejo y Ataque de Flanco (kia-vs-mirror)
  // 0:g3 1:g6 2:Bg2 3:Bg7 4:e4 5:e5 6:Nc3 7:Nc6 8:d3 9:d6 10:f4 11:f5 12:Nf3 13:Nf6 14:O-O 15:O-O 16:Be3 17:exf4
  'kia-vs-mirror': {
    plies: {
      4: {
        narracion:
          '3.e4 aprovecha la respuesta espejo ...g6 para reclamar el centro sin oposición.',
        visualArrows: [{ from: 'e4', to: 'd5', brush: 'green' }],
        visualSquares: [{ square: 'e4', brush: 'green' }],
      },
      10: {
        narracion:
          '6.f4! introduce desequilibrio inmediato en la simetría: preparas f5 o exf5 y abres la columna f para la torre enrocada.',
        visualArrows: [{ from: 'f4', to: 'e5', brush: 'red' }],
        visualSquares: [{ square: 'f4', brush: 'green' }],
        sidelines: [
          {
            id: 'kia-mirror-rival-exf4',
            kind: 'rival_alt',
            title: 'Desvío rival: 6...exf4?! abre la columna f y activa tu alfil de c1',
            deviator: 'b',
            triggerSan: 'exf4',
            replacesMainPly: false,
            verdict: 'buena',
            whyTempting:
              'Comer en f4 busca simplificar y evitar que empujes f5.',
            steps: [
              {
                san: 'Bxf4',
                explanation:
                  '7.Axf4 desarrolla el alfil con ganancia de actividad y deja tu columna f abierta.',
                arrows: [{ from: 'f4', to: 'd6', brush: 'green' }],
                highlightSquares: [{ square: 'f4', brush: 'green' }],
              },
              {
                san: 'Nf6',
                explanation:
                  'El negro completa su desarrollo para enrocar rápido.',
                arrows: [{ from: 'e8', to: 'g8', brush: 'yellow' }],
              },
              {
                san: 'Nf3',
                explanation:
                  '8.Cf3 prepara Dd2 y O-O con ligera ventaja de desarrollo y líneas abiertas.',
                arrows: [{ from: 'd1', to: 'd2', brush: 'blue' }],
              },
            ],
            memoryRule:
              'Ante 6.f4 exf4 en el espejo 1.g3 g6, recaptura activo con Axf4 o gxf4 para abrir líneas al ataque.',
          },
        ],
      },
      16: {
        narracion:
          '9.Ae3 prepara Dd2 y la conexión total de torres; el cambio 9...exf4 de tu rival te permitirá retomar con gxf4 o Axf4 abriendo la columna g/f sobre un rey negro en g8 ligeramente debilitado por ...f5.',
        visualArrows: [{ from: 'g3', to: 'f4', brush: 'green' }],
        visualSquares: [{ square: 'e3', brush: 'green' }],
      },
    },
    planVisuals: {
      linkedPawnStructureLabel: 'Simetría Rota con f4-f5',
      whiteArrows: [
        { from: 'g3', to: 'f4', brush: 'green' },
        { from: 'd1', to: 'd2', brush: 'blue' },
      ],
      blackArrows: [
        { from: 'c8', to: 'd7', brush: 'yellow' },
        { from: 'f6', to: 'g4', brush: 'red' },
      ],
      structureZones: [
        { square: 'f4', tone: 'green' },
        { square: 'e5', tone: 'yellow' },
      ],
      rememberSummary:
        'Ante el espejo 1...g6 ocupa e4 y rompe la simetría con f4; tras ...exf4 recaptura activo buscando las columnas f/g.',
    },
  },

  // 4.5 Contra la Pirámide Eslava (kia-vs-slav)
  // 0:g3 1:d5 2:Bg2 3:c6 4:Nf3 5:Nf6 6:O-O 7:Bg4 8:d3 9:e6 10:Nbd2 11:Nbd7 12:e4 13:dxe4 14:dxe4 15:e5 16:Qe2 17:Bc5
  'kia-vs-slav': {
    plies: {
      7: {
        narracion:
          '4...Ag4 resuelve el alfil de c8 antes de cerrar con ...e6. Esta vez el plan blanco de e4-e5 requerirá prudencia porque el alfil de g4 presiona tu caballo de f3.',
        visualArrows: [{ from: 'g4', to: 'f3', brush: 'red' }],
        visualSquares: [{ square: 'g4', brush: 'yellow' }],
      },
      12: {
        narracion:
          '7.e4 golpea el centro aprovechando tu desarrollo completado; aunque el negro cambie en e4, tus piezas fluyen con total naturalidad.',
        visualArrows: [{ from: 'e4', to: 'd5', brush: 'red' }],
        visualSquares: [{ square: 'e4', brush: 'green' }],
        sidelines: [
          {
            id: 'kia-slav-rival-bxf3',
            kind: 'rival_alt',
            title: 'Desvío rival: 7...Axf3? entrega la pareja de alfiles y despierta tu Dama',
            deviator: 'b',
            triggerSan: 'Bxf3',
            replacesMainPly: false,
            verdict: 'imprecisa',
            whyTempting:
              'Las Negras cambian para presionar d4 o evitar e5.',
            steps: [
              {
                san: 'Qxf3',
                explanation:
                  '8.Dxf3 recupera conservando la pareja de alfiles y activando tu dama en la gran diagonal.',
                arrows: [{ from: 'f3', to: 'd5', brush: 'red' }],
                highlightSquares: [{ square: 'f3', brush: 'green' }],
              },
              {
                san: 'Be7',
                explanation:
                  'El negro intenta enrocar, pero sus casillas claras quedan débiles.',
                arrows: [{ from: 'e8', to: 'g8', brush: 'yellow' }],
              },
              {
                san: 'Qe2',
                explanation:
                  '9.De2 consolida e4 y deja ambos alfiles blancos dominando todo el tablero.',
                arrows: [{ from: 'e2', to: 'e4', brush: 'green' }],
              },
            ],
            memoryRule:
              'Si ante 7.e4 en el KIA el negro cede 7...Axf3?, retoma activo con Dxf3 conservando la pareja de alfiles.',
          },
        ],
      },
      16: {
        narracion:
          '9.De2 se quita de cualquier clavada, conecta las torres y prepara h3 para cuestionar al alfil de g4 mientras vigila c4 y f2.',
        visualArrows: [
          { from: 'h2', to: 'h3', brush: 'blue' },
          { from: 'e2', to: 'c4', brush: 'green' },
        ],
        visualSquares: [{ square: 'e2', brush: 'green' }],
      },
    },
    planVisuals: {
      linkedPawnStructureLabel: 'Centro Abierto tras dxe4 frente a Pirámide',
      whiteArrows: [
        { from: 'h2', to: 'h3', brush: 'red' },
        { from: 'd2', to: 'c4', brush: 'green' },
      ],
      blackArrows: [
        { from: 'd7', to: 'c5', brush: 'blue' },
        { from: 'e8', to: 'g8', brush: 'green' },
      ],
      structureZones: [
        { square: 'c4', tone: 'green' },
        { square: 'e5', tone: 'yellow' },
      ],
      rememberSummary:
        'Ante la Eslava con ...Ag4 prepara e4, quita la dama con De2 y recicla tu caballo d2-c4 con gran actividad.',
    },
  },

  // 4.6 Golpe Central contra la Holandesa (kia-vs-dutch)
  // 0:g3 1:f5 2:Bg2 3:Nf6 4:d3 5:d6 6:e4 7:fxe4 8:dxe4 9:e5 10:Nc3 11:Be7 12:Nge2 13:O-O 14:O-O 15:c6 16:a4 17:Be6
  'kia-vs-dutch': {
    plies: {
      6: {
        narracion:
          '4.e4! es la reacción dinámica contra la Holandesa: aprovechas que el negro jugó ...f5 y ...d6 sin controlar e4 para abrir líneas sobre su rey.',
        visualArrows: [{ from: 'e4', to: 'f5', brush: 'red' }],
        visualSquares: [{ square: 'e4', brush: 'green' }],
        sidelines: [
          {
            id: 'kia-dutch-rival-e5',
            kind: 'rival_alt',
            title: 'Error rival: 4...e5? regala un peón limpio tras 5.exf5',
            deviator: 'b',
            triggerSan: 'e5',
            replacesMainPly: false,
            verdict: 'imprecisa',
            whyTempting:
              'Responder con ...e5 intenta contraatacar el centro sin ceder espacio.',
            steps: [
              {
                san: 'exf5',
                explanation:
                  '5.exf5! gana un peón y despeja la gran diagonal h1-a8 sobre b7.',
                arrows: [{ from: 'g2', to: 'b7', brush: 'red' }],
                highlightSquares: [{ square: 'f5', brush: 'green' }],
              },
              {
                san: 'c6',
                explanation:
                  'El negro se ve forzado a tapar la diagonal de b7 a costa de retrasar desarrollo.',
                arrows: [{ from: 'g2', to: 'b7', brush: 'yellow' }],
              },
              {
                san: 'g4',
                explanation:
                  '6.g4 sostiene el peón extra con facilidad y mantiene ventaja clara.',
                arrows: [{ from: 'g4', to: 'f5', brush: 'green' }],
                highlightSquares: [{ square: 'g4', brush: 'green' }],
              },
            ],
            memoryRule:
              'Contra la Holandesa con 4.e4, si el rival se lanza con 4...e5?, captura 5.exf5 aprovechando el rayo X de Ag2.',
          },
        ],
      },
      12: {
        narracion:
          '7.Cge2 desarrolla sin bloquear f2 ni g3 y deja abierta la opción de h3, f4 o O-O con excelente armonía.',
        visualArrows: [{ from: 'f2', to: 'f4', brush: 'blue' }],
        visualSquares: [{ square: 'e2', brush: 'green' }],
      },
      16: {
        narracion:
          '9.a4 frena ...b5 y asegura la casilla c4. Observa la estructura: al cambiar ...fxe4 dxe4 el negro cedió la casilla d5 y un flanco de rey ligeramente aireado en la diagonal g1-a7.',
        visualArrows: [
          { from: 'a4', to: 'b5', brush: 'green' },
          { from: 'c3', to: 'd5', brush: 'blue' },
        ],
        visualSquares: [{ square: 'a4', brush: 'green' }],
      },
    },
    planVisuals: {
      linkedPawnStructureLabel: 'Centro Abierto tras e4 fxe4 dxe4',
      whiteArrows: [
        { from: 'b2', to: 'b3', brush: 'blue' },
        { from: 'f2', to: 'f4', brush: 'red' },
      ],
      blackArrows: [
        { from: 'b8', to: 'a6', brush: 'yellow' },
        { from: 'd8', to: 'd7', brush: 'blue' },
      ],
      structureZones: [
        { square: 'd5', tone: 'green' },
        { square: 'f4', tone: 'green' },
      ],
      rememberSummary:
        'Contra la Holandesa (1...f5) juega 4.e4! para abrir la diagonal de g2, frenar ...b5 con a4 y preparar f4.',
    },
  },
};

// ============================================================================
// 5. DEFENSA INDIA DE DAMA (queens-indian) — 6 LÍNEAS ENRIQUECIDAS + TRAMPAS
// ============================================================================

export const QUEENS_INDIAN_ENRICHMENT: RepertoireEnrichmentMap = {
  // 5.1 Principal Moderna de Presión Lateral (qid-modern-ba6)
  // 0:d4 1:Nf6 2:c4 3:e6 4:Nf3 5:b6 6:g3 7:Ba6 8:b3 9:Bb4+ 10:Bd2 11:Be7 12:Bg2 13:c6 14:Bc3 15:d5 16:Ne5 17:Nfd7
  'qid-modern-ba6': {
    plies: {
      5: {
        narracion:
          '3...b6 inaugura la Defensa India de Dama: frena el avance blanco e4 controlando la casilla con el alfil por b7 o incomodando c4 desde a6.',
        visualArrows: [{ from: 'c8', to: 'a6', brush: 'green' }],
        visualSquares: [{ square: 'b6', brush: 'green' }],
      },
      7: {
        narracion:
          '4...Aa6! es la revolución moderna: atacas c4 de inmediato obligando al blanco a elegir entre el incómodo b3, Da4 o Dc2.',
        realThreat: 'Ataca directamente el peón blanco de c4.',
        visualArrows: [{ from: 'a6', to: 'c4', brush: 'red' }],
        visualSquares: [{ square: 'a6', brush: 'green' }],
      },
      9: {
        narracion:
          '5...Ab4+ descoloca al alfil de c1: una vez que el blanco cubra con Ad2, tu alfil vuelve a e7 dejando al alfil blanco estorbando en d2 (en vez de b2).',
        visualArrows: [{ from: 'b4', to: 'e1', brush: 'red' }],
        visualSquares: [{ square: 'b4', brush: 'green' }],
      },
      15: {
        narracion:
          '8...d5 construye un bastión central sólido tipo Eslava mientras tus alfiles de a6 y e7 y tu futura ruptura ...c5 combaten el centro blanco.',
        visualArrows: [{ from: 'd5', to: 'c4', brush: 'red' }],
        visualSquares: [{ square: 'd5', brush: 'green' }],
      },
      17: {
        narracion:
          '9...Cfd7! desafía de golpe al molesto caballo de e5 y libera el alfil de e7 y ...f6/...c5 en la siguiente jugada.',
        visualArrows: [{ from: 'd7', to: 'e5', brush: 'red' }],
        visualSquares: [{ square: 'd7', brush: 'green' }],
        sidelines: [
          {
            id: 'qid-ba6-trap-nxd7',
            kind: 'own_alt',
            title: 'Idea clave: si 10.Cxd7 Cxd7 y preparas ...Tc8 y ...c5',
            deviator: 'w',
            triggerSan: 'Nxd7',
            replacesMainPly: false,
            verdict: 'buena',
            whyTempting:
              'Cambiar caballos simplifica la presión en el centro.',
            steps: [
              {
                san: 'Nxd7',
                explanation:
                  'Mantienes tu alfil de a6 activo y tu estructura intacta.',
                arrows: [{ from: 'c6', to: 'c5', brush: 'red' }],
              },
              {
                san: 'O-O',
                explanation:
                  'El blanco asegura su rey esperando presionar por la columna c.',
                arrows: [{ from: 'c1', to: 'c5', brush: 'blue' }],
              },
              {
                san: 'O-O',
                explanation:
                  '11...O-O resguarda tu rey con cero puntos débiles antes de romper con ...c5.',
                arrows: [{ from: 'c6', to: 'c5', brush: 'green' }],
                highlightSquares: [{ square: 'g8', brush: 'green' }],
              },
            ],
            memoryRule:
              'En la India de Dama con ...Aa6, usa la maniobra ...Ab4+-...Ae7 para descolocar Ad2 y combate Ce5 con ...Cfd7!.',
          },
        ],
      },
    },
    planVisuals: {
      linkedPawnStructureLabel: 'Bastión c6-d5 con Presión Lateral Aa6',
      whiteArrows: [
        { from: 'e1', to: 'g1', brush: 'green' },
        { from: 'b1', to: 'd2', brush: 'blue' },
      ],
      blackArrows: [
        { from: 'c6', to: 'c5', brush: 'red' },
        { from: 'e8', to: 'g8', brush: 'green' },
      ],
      structureZones: [
        { square: 'c4', tone: 'red' },
        { square: 'e5', tone: 'yellow' },
      ],
      rememberSummary:
        'Contra 4.g3 lanza 4...Aa6! y 5...Ab4+ para descolocar Ad2; luego planta ...c6-...d5 y expulsa Ce5 con ...Cfd7!.',
    },
  },

  // 5.2 India de Dama Clásica (qid-classical-bb7)
  // 0:d4 1:Nf6 2:c4 3:e6 4:Nf3 5:b6 6:g3 7:Bb7 8:Bg2 9:Be7 10:O-O 11:O-O 12:Nc3 13:Ne4 14:Qc2 15:Nxc3 16:Qxc3 17:f5
  'qid-classical-bb7': {
    plies: {
      7: {
        narracion:
          '4...Ab7 es la India de Dama pura: tu alfil y tu caballo de f6 cierran con llave el control de la casilla e4.',
        visualArrows: [{ from: 'b7', to: 'e4', brush: 'green' }],
        visualSquares: [{ square: 'b7', brush: 'green' }],
      },
      13: {
        narracion:
          '7...Ce4! es la jugada estratégica fundamental: clavas un caballo en el corazón del tablero aprovechando la protección de ...Ab7.',
        visualArrows: [{ from: 'e4', to: 'c3', brush: 'red' }],
        visualSquares: [{ square: 'e4', brush: 'green' }],
        sidelines: [
          {
            id: 'qid-bb7-rival-nxe4',
            kind: 'rival_alt',
            title: 'Desvío rival: 8.Cxe4? deja un monstruo negro en la diagonal tras 8...Axe4',
            deviator: 'w',
            triggerSan: 'Nxe4',
            replacesMainPly: false,
            verdict: 'imprecisa',
            whyTempting:
              'Eliminar el incómodo caballo de e4 parece simplificar hacia una posición tranquila.',
            steps: [
              {
                san: 'Bxe4',
                explanation:
                  '8...Axe4! clava tu alfil en el centro apuntando a g2 y controlando d5 y f3.',
                arrows: [{ from: 'e4', to: 'g2', brush: 'red' }],
                highlightSquares: [{ square: 'e4', brush: 'green' }],
              },
              {
                san: 'Ne1',
                explanation:
                  'El blanco intenta expulsarte o cambiar alfiles con g2.',
                arrows: [{ from: 'g2', to: 'e4', brush: 'yellow' }],
              },
              {
                san: 'Bxg2',
                explanation:
                  '9...Axg2 deja debilitado el enroque blanco y tus piezas negras coordinan con total soltura.',
                arrows: [{ from: 'g2', to: 'h1', brush: 'green' }],
                highlightSquares: [{ square: 'g2', brush: 'green' }],
              },
            ],
            memoryRule:
              'Si el blanco cambia Cxe4 frente a tu alfil en b7, retoma ...Axe4 y apunta a g2 para igualar con creces.',
          },
        ],
      },
      17: {
        narracion:
          '9...f5! (idea clásica de Holandesa/India de Dama) blinda para siempre la casilla e4: ahora impedirás e4 blanco y prepararás ...d6, ...Cd7 y ...Af6 presionando d4.',
        visualArrows: [
          { from: 'e7', to: 'f6', brush: 'blue' },
          { from: 'f5', to: 'e4', brush: 'green' },
        ],
        visualSquares: [{ square: 'f5', brush: 'green' }],
      },
    },
    planVisuals: {
      linkedPawnStructureLabel: 'Control Total de e4 con ...f5 y ...Ab7',
      whiteArrows: [
        { from: 'b2', to: 'b3', brush: 'blue' },
        { from: 'd4', to: 'd5', brush: 'red' },
      ],
      blackArrows: [
        { from: 'e7', to: 'f6', brush: 'blue' },
        { from: 'b8', to: 'd7', brush: 'green' },
      ],
      structureZones: [
        { square: 'e4', tone: 'green' },
        { square: 'd5', tone: 'yellow' },
      ],
      rememberSummary:
        'Tras ...Ab7, ...Ce4 y ...Cxc3, fija el control de e4 con ...f5 y maniobra ...Af6/...Cd7.',
    },
  },

  // 5.3 Contra el Sistema Petrosian (qid-petrosian)
  // 0:d4 1:Nf6 2:c4 3:e6 4:Nf3 5:b6 6:a3 7:Bb7 8:Nc3 9:d5 10:cxd5 11:Nxd5 12:e3 13:Be7 14:Bb5+ 15:c6 16:Bd3 17:O-O
  'qid-petrosian': {
    plies: {
      6: {
        narracion:
          '4.a3 (Sistema Petrosian) es la variante más ambiciosa contra la India de Dama: niega la casilla b4 a tu alfil para jugar 5.Cc3 y 6.e4 sin clavadas.',
        visualArrows: [{ from: 'a3', to: 'b4', brush: 'red' }],
        visualSquares: [{ square: 'a3', brush: 'yellow' }],
      },
      9: {
        narracion:
          '5...d5! responde inmediatamente en el centro impidiendo que las Blancas puedan ejecutar e4 gratis.',
        visualArrows: [{ from: 'd5', to: 'e4', brush: 'green' }],
        visualSquares: [{ square: 'd5', brush: 'green' }],
        sidelines: [
          {
            id: 'qid-petrosian-avoid-be7',
            kind: 'trap_avoid',
            title: 'Error de pasividad: 5...Ae7? permite 6.e4! regalando el centro completo',
            deviator: 'b',
            triggerSan: 'Be7',
            replacesMainPly: true,
            verdict: 'imprecisa',
            whyTempting:
              'Desarrollar ...Ae7 prepara enrocar rápido, pero entrega sin pelea el objetivo entero de 4.a3: jugar e4.',
            steps: [
              {
                san: 'e4',
                explanation:
                  '6.e4! levanta un centro abrumador mientras tu alfil en b7 queda estorbado.',
                arrows: [{ from: 'e4', to: 'e5', brush: 'red' }],
                highlightSquares: [{ square: 'e4', brush: 'green' }],
              },
              {
                san: 'O-O',
                explanation:
                  'El negro intenta enrocar a tiempo para frenar la avalancha.',
                arrows: [{ from: 'e8', to: 'g8', brush: 'yellow' }],
              },
              {
                san: 'e5',
                explanation:
                  '7.e5 expulsa tu caballo de f6 y da a las Blancas una gran ventaja de espacio.',
                arrows: [{ from: 'e5', to: 'f6', brush: 'red' }],
                highlightSquares: [{ square: 'e5', brush: 'green' }],
              },
            ],
            memoryRule:
              'Contra 4.a3 (Sistema Petrosian), frena e4 SIEMPRE con 5...d5! (nunca ...Ae7 pasivo).',
          },
        ],
      },
      15: {
        narracion:
          '8...c6 bloquea el jaque de forma rocosa: en el futuro romperás con ...c5 abriendo la diagonal de tu alfil de b7.',
        visualArrows: [{ from: 'c6', to: 'c5', brush: 'blue' }],
        visualSquares: [{ square: 'c6', brush: 'green' }],
      },
      17: {
        narracion:
          '9...O-O termina tu desarrollo con el rey a salvo y listo para ...c5. Al no haber cedido peones ni debilitado g7/f7, tu enroque corto es tan seguro como el blanco.',
        visualArrows: [{ from: 'c6', to: 'c5', brush: 'red' }],
        visualSquares: [{ square: 'g8', brush: 'green' }],
      },
    },
    planVisuals: {
      linkedPawnStructureLabel: 'Centro Sólido con Ruptura ...c5',
      whiteArrows: [
        { from: 'e3', to: 'e4', brush: 'red' },
        { from: 'e1', to: 'g1', brush: 'green' },
      ],
      blackArrows: [
        { from: 'c6', to: 'c5', brush: 'red' },
        { from: 'b8', to: 'd7', brush: 'blue' },
      ],
      structureZones: [
        { square: 'c5', tone: 'green' },
        { square: 'e4', tone: 'yellow' },
      ],
      rememberSummary:
        'Contra 4.a3 frena e4 al instante con 5...d5!, cubre Ab5+ con ...c6 y prepara la liberación con ...c5.',
    },
  },

  // 5.4 Contra el Esquema Tranquilo sin Fianchetto (qid-quiet-e3)
  // 0:d4 1:Nf6 2:c4 3:e6 4:Nf3 5:b6 6:e3 7:Bb7 8:Bd3 9:d5 10:O-O 11:Be7 12:b3 13:O-O 14:Bb2 15:Nbd7 16:Nbd2 17:c5
  'qid-quiet-e3': {
    plies: {
      9: {
        narracion:
          '5...d5 evita que el blanco controle e4 cómodamente y convierte el choque en un Gambito de Dama / Colle muy sólido.',
        visualArrows: [{ from: 'd5', to: 'e4', brush: 'green' }],
        visualSquares: [{ square: 'd5', brush: 'green' }],
        sidelines: [
          {
            id: 'qid-quiet-rival-cxd5',
            kind: 'rival_alt',
            title: 'Alternativa rival: 6.cxd5 exd5 despeja tu alfil de f8 hacia d6',
            deviator: 'w',
            triggerSan: 'cxd5',
            replacesMainPly: false,
            verdict: 'buena',
            whyTempting:
              'Las Blancas simplifican pronto buscando fijar el centro.',
            steps: [
              {
                san: 'exd5',
                explanation:
                  'Mantienes un puesto sólido en e4 y abres la diagonal de tu alfil de f8.',
                arrows: [{ from: 'f8', to: 'd6', brush: 'green' }],
              },
              {
                san: 'O-O',
                explanation:
                  'El blanco enroca tranquilo esperando luchar por la columna c.',
                arrows: [{ from: 'a1', to: 'c1', brush: 'blue' }],
              },
              {
                san: 'Bd6',
                explanation:
                  '7...Ad6 coloca tu alfil mirando directamente a h2 con total igualdad.',
                arrows: [{ from: 'd6', to: 'h2', brush: 'green' }],
                highlightSquares: [{ square: 'd6', brush: 'green' }],
              },
            ],
            memoryRule:
              'Si ante 4.e3 y 5...d5 el rival cambia cxd5, retoma ...exd5 y activa el alfil en d6.',
          },
        ],
      },
      17: {
        narracion:
          '9...c5 completa la clásica estructura simétrica (peones colgantes o tensión central): tus piezas menores están en sus mejores casillas y tienes ...Tc8 listo para disputar la columna c.',
        visualArrows: [{ from: 'c5', to: 'd4', brush: 'red' }],
        visualSquares: [{ square: 'c5', brush: 'green' }],
      },
    },
    planVisuals: {
      linkedPawnStructureLabel: 'Estructura Clásica Simétrica (d5-c5)',
      whiteArrows: [
        { from: 'c4', to: 'd5', brush: 'yellow' },
        { from: 'd1', to: 'e2', brush: 'blue' },
      ],
      blackArrows: [
        { from: 'a8', to: 'c8', brush: 'green' },
        { from: 'd8', to: 'c7', brush: 'blue' },
      ],
      structureZones: [
        { square: 'c5', tone: 'green' },
        { square: 'd4', tone: 'red' },
      ],
      rememberSummary:
        'Contra el tranquilo 4.e3, responde en bloque ...Ab7, ...d5, ...Ae7, ...O-O, ...Cbd7 y ...c5 para igualdad cómoda.',
    },
  },

  // 5.5 Contra Presión con Clavada de Dama (qid-nc3-bg5)
  // 0:d4 1:Nf6 2:c4 3:e6 4:Nf3 5:b6 6:Nc3 7:Bb7 8:Bg5 9:h6 10:Bh4 11:Be7 12:e3 13:O-O 14:Rc1 15:d6 16:Bd3 17:Nbd7
  'qid-nc3-bg5': {
    plies: {
      9: {
        narracion:
          '5...h6 pregunta inmediatamente al alfil de g5 para ganar la opción de desclavar con ...g5 si alguna vez fuera necesario o simplificar cómodo.',
        visualArrows: [{ from: 'h6', to: 'g5', brush: 'red' }],
        visualSquares: [{ square: 'h6', brush: 'green' }],
        sidelines: [
          {
            id: 'qid-nc3-rival-bxf6',
            kind: 'rival_alt',
            title: 'Concesión rival: 6.Axf6? entrega la pareja de alfiles gratis',
            deviator: 'w',
            triggerSan: 'Bxf6',
            replacesMainPly: false,
            verdict: 'imprecisa',
            whyTempting:
              'Las Blancas cambian rápido para acelerar su avance central e4.',
            steps: [
              {
                san: 'Qxf6',
                explanation:
                  '6...Dxf6 mantiene sana la estructura de peones y te regala la pareja de alfiles.',
                arrows: [{ from: 'f6', to: 'd4', brush: 'green' }],
                highlightSquares: [{ square: 'f6', brush: 'green' }],
              },
              {
                san: 'e4',
                explanation:
                  'El blanco intenta justificar el cambio ocupando el centro.',
                arrows: [{ from: 'e4', to: 'e5', brush: 'yellow' }],
              },
              {
                san: 'Bb4',
                explanation:
                  '7...Ab4! clava el caballo de c3 y neutraliza por completo el centro blanco.',
                arrows: [{ from: 'b4', to: 'c3', brush: 'red' }],
                highlightSquares: [{ square: 'b4', brush: 'green' }],
              },
            ],
            memoryRule:
              'Ante ...h6 en la India de Dama, si el rival cede 6.Axf6?, retoma ...Dxf6 y clava con ...Ab4!.',
          },
        ],
      },
      15: {
        narracion:
          '8...d6 adopta el sólido esquema "erizo"/Tartakower: preparas ...Cbd7, ...c5 y ...a6 con total ausencia de puntos débiles.',
        visualArrows: [{ from: 'b8', to: 'd7', brush: 'blue' }],
        visualSquares: [{ square: 'd6', brush: 'green' }],
      },
      17: {
        narracion:
          '9...Cbd7 termina la coordinación básica. Al conservar ambos alfiles y tu peón en e6-d6, tu rey está bien cubierto y listo para romper con ...c5 o ...e5 (o ...Ch5 cambiando el alfil blanco de h4).',
        visualArrows: [{ from: 'f6', to: 'h5', brush: 'red' }],
        visualSquares: [{ square: 'd7', brush: 'green' }],
      },
    },
    planVisuals: {
      linkedPawnStructureLabel: 'Esquema Sólido e6-d6 con ...Cbd7',
      whiteArrows: [
        { from: 'e1', to: 'g1', brush: 'green' },
        { from: 'd4', to: 'd5', brush: 'red' },
      ],
      blackArrows: [
        { from: 'c7', to: 'c5', brush: 'red' },
        { from: 'f6', to: 'h5', brush: 'blue' },
      ],
      structureZones: [
        { square: 'c5', tone: 'green' },
        { square: 'h4', tone: 'yellow' },
      ],
      rememberSummary:
        'Contra 4.Cc3 Ab7 5.Ag5 juega ...h6, ...Ae7, ...O-O, ...d6 y ...Cbd7; prepara ...c5 o ...Ch5 para neutralizar Ah4.',
    },
  },

  // 5.6 Contra el Alfil de Dama Activo (qid-bf4)
  // 0:d4 1:Nf6 2:c4 3:e6 4:Nf3 5:b6 6:Bf4 7:Bb7 8:e3 9:Be7 10:Nc3 11:O-O 12:Bd3 13:d5 14:cxd5 15:Nxd5 16:Nxd5 17:Qxd5
  'qid-bf4': {
    plies: {
      6: {
        narracion:
          '4.Af4 saca el alfil fuera de la cadena de peones apuntando a c7 y d6 (estilo Londres/QGD).',
        visualArrows: [{ from: 'f4', to: 'c7', brush: 'red' }],
        visualSquares: [{ square: 'f4', brush: 'yellow' }],
      },
      13: {
        narracion:
          '7...d5! golpea el centro una vez asegurada la casilla g8 para tu rey y evita que el blanco pueda jugar e4 en condiciones cómodas.',
        visualArrows: [{ from: 'd5', to: 'c4', brush: 'red' }],
        visualSquares: [{ square: 'd5', brush: 'green' }],
      },
      17: {
        narracion:
          '9...Dxd5! aprovecha el cambio de caballos para colocar tu dama en el centro apuntando directo a g2 —ganando un tiempo valioso o forzando O-O/e4 precipitado.',
        visualArrows: [{ from: 'd5', to: 'g2', brush: 'red' }],
        visualSquares: [{ square: 'd5', brush: 'green' }],
        sidelines: [
          {
            id: 'qid-bf4-trap-c7',
            kind: 'rival_alt',
            title: 'Ojo táctico: si 10.Axc7? pierde tiempos y deja iniciativa con 10...Tc8!',
            deviator: 'w',
            triggerSan: 'Bxc7',
            replacesMainPly: false,
            verdict: 'imprecisa',
            whyTempting:
              'Comer el peón de c7 parece un regalo gratis que deja al blanco con ventaja material.',
            steps: [
              {
                san: 'Rc8',
                explanation:
                  '10...Tc8! ataca el alfil y clava la columna c contra la dama/caballo blancos con desarrollo gratis.',
                arrows: [{ from: 'c8', to: 'c7', brush: 'red' }],
                highlightSquares: [{ square: 'c8', brush: 'green' }],
              },
              {
                san: 'Bg3',
                explanation:
                  'El alfil debe retroceder y el blanco pierde el ritmo de su enroque.',
                arrows: [{ from: 'e7', to: 'b4', brush: 'red' }],
              },
              {
                san: 'Bb4+',
                explanation:
                  '11...Ab4+! arrasa con el rey blanco en e1: fuerte iniciativa por un simple peón.',
                arrows: [{ from: 'b4', to: 'e1', brush: 'red' }],
                highlightSquares: [{ square: 'b4', brush: 'green' }],
              },
            ],
            memoryRule:
              'Tras ...Dxd5 con tu alfil en b7, si el rival se entretiene comiendo c7, activa ...Tc8! y ...Ab4+ contra el rey en e1.',
          },
        ],
      },
    },
    planVisuals: {
      linkedPawnStructureLabel: 'Dama Central en d5 + Batería Ab7',
      whiteArrows: [
        { from: 'e1', to: 'g1', brush: 'green' },
        { from: 'e3', to: 'e4', brush: 'red' },
      ],
      blackArrows: [
        { from: 'b8', to: 'd7', brush: 'blue' },
        { from: 'c7', to: 'c5', brush: 'red' },
      ],
      structureZones: [
        { square: 'g2', tone: 'red' },
        { square: 'd5', tone: 'green' },
      ],
      rememberSummary:
        'Contra 4.Af4 enroca rápido, rompe ...d5 y recaptura ...Dxd5!; amenaza ...Dxg2 si el rival se descuida con Axc7??.',
    },
  },
};

// ============================================================================
// 6. DEFENSA MODERNA (modern) — 6 LÍNEAS ENRIQUECIDAS + TRAMPAS
// ============================================================================

export const MODERN_ENRICHMENT: RepertoireEnrichmentMap = {
  // 6.1 Sistema del Tigre contra el Ataque 150 (mod-tiger-150)
  // 0:e4 1:g6 2:d4 3:Bg7 4:Nc3 5:d6 6:Be3 7:a6 8:Qd2 9:b5 10:O-O-O 11:Bb7 12:f3 13:Nd7 14:h4 15:h5 16:Nh3 17:Rc8
  'mod-tiger-150': {
    plies: {
      1: {
        narracion:
          '1...g6 inaugura la camaleónica Defensa Moderna: retrasas ...Cf6 a propósito para conservar la máxima flexibilidad contra todo esquema blanco.',
        visualArrows: [{ from: 'f8', to: 'g7', brush: 'green' }],
        visualSquares: [{ square: 'g6', brush: 'green' }],
      },
      7: {
        narracion:
          '4...a6 anuncia el Sistema del Tigre (Tiger Hillarp Persson): lanzas inmediatamente la expansión ...b5, ...Ab7, ...Cd7 y ...c5 contra el futuro enroque largo blanco.',
        visualArrows: [{ from: 'b7', to: 'b5', brush: 'red' }],
        visualSquares: [{ square: 'a6', brush: 'green' }],
        sidelines: [
          {
            id: 'mod-tiger-rival-h4',
            kind: 'rival_alt',
            title: 'Impaciencia rival: 5.h4? sin Dd2 se frena en seco con 5...h5!',
            deviator: 'w',
            triggerSan: 'h4',
            replacesMainPly: false,
            verdict: 'imprecisa',
            whyTempting:
              'Lanzar h4 pronto busca asustar tu fianchetto antes de completar desarrollo.',
            steps: [
              {
                san: 'h5',
                explanation:
                  '5...h5! detiene h5 para siempre y deja el peón de g4/h4 sin soporte.',
                arrows: [{ from: 'h5', to: 'g4', brush: 'green' }],
                highlightSquares: [{ square: 'h5', brush: 'green' }],
              },
              {
                san: 'Nf3',
                explanation:
                  'El blanco debe volver al desarrollo normal habiendo debilitado g4.',
                arrows: [{ from: 'g1', to: 'f3', brush: 'blue' }],
              },
              {
                san: 'b5',
                explanation:
                  '6...b5! gana la carrera de flancos con enorme actividad.',
                arrows: [{ from: 'b5', to: 'b4', brush: 'red' }],
                highlightSquares: [{ square: 'b5', brush: 'green' }],
              },
            ],
            memoryRule:
              'En el Sistema del Tigre, si el blanco empuja h4 prematuro, frénalo en seco con ...h5! y acelera ...b5.',
          },
        ],
      },
      15: {
        narracion:
          '8...h5! es la profilaxis indispensable contra el Ataque 150: frena la apertura automática de la columna h con h5-hxg6 y protege la casilla g4.',
        visualArrows: [{ from: 'h5', to: 'g4', brush: 'green' }],
        visualSquares: [{ square: 'h5', brush: 'green' }],
      },
      17: {
        narracion:
          '9...Tc8 prepara la ruptura explosiva ...c5! apuntando de lleno al rey blanco en c1. Tu rey sigue todavía en e8 sin comprometerse en el flanco de rey donde el blanco gastó sus tiempos en h4.',
        visualArrows: [{ from: 'c7', to: 'c5', brush: 'red' }],
        visualSquares: [{ square: 'c8', brush: 'green' }],
        zoneSquares: [{ square: 'c1', tone: 'red' }],
      },
    },
    planVisuals: {
      linkedPawnStructureLabel: 'Sistema del Tigre — Contraataque ...c5 vs Rey en c1',
      whiteArrows: [
        { from: 'h3', to: 'g5', brush: 'red' },
        { from: 'e3', to: 'h6', brush: 'yellow' },
      ],
      blackArrows: [
        { from: 'c7', to: 'c5', brush: 'red' },
        { from: 'b5', to: 'b4', brush: 'red' },
      ],
      structureZones: [
        { square: 'c1', tone: 'red' },
        { square: 'c5', tone: 'green' },
      ],
      rememberSummary:
        'En el Tigre contra el 150 frena h4 con ...h5!, mete ...Tc8 y dispara ...c5 antes de decidir dónde guardar tu rey.',
    },
  },

  // 6.2 El Tigre contra el Ataque Austriaco (mod-austrian-tiger)
  // 0:e4 1:g6 2:d4 3:Bg7 4:Nc3 5:d6 6:f4 7:a6 8:Nf3 9:b5 10:Bd3 11:Bb7 12:O-O 13:Nd7 14:e5 15:c5
  'mod-austrian-tiger': {
    plies: {
      6: {
        narracion:
          '4.f4 es el Ataque Austriaco contra la Moderna: ambición total buscando e5 y ataque directo.',
        visualArrows: [{ from: 'e4', to: 'e5', brush: 'red' }],
        visualSquares: [{ square: 'f4', brush: 'yellow' }],
      },
      11: {
        narracion:
          '6...Ab7 añade presión directa sobre el peón de e4 y prepara ...c5 para volar la base d4.',
        visualArrows: [{ from: 'b7', to: 'e4', brush: 'red' }],
        visualSquares: [{ square: 'b7', brush: 'green' }],
      },
      15: {
        narracion:
          '8...c5! es el golpe justo contra el prematuro 8.e5: mientras el blanco se estiró demasiado en el centro, tú demueles d4 y dejas abierto el camino para ...cxd4 y ...Db6 contra su rey en g1.',
        realThreat: 'Demuele la base d4 y abre la diagonal a7-g1.',
        visualArrows: [{ from: 'c5', to: 'd4', brush: 'red' }],
        visualSquares: [{ square: 'c5', brush: 'green' }],
        sidelines: [
          {
            id: 'mod-austrian-rival-dxc5',
            kind: 'rival_alt',
            title: 'Desvío rival: 9.dxc5? regala la casilla c5 y abre tu alfil de b7',
            deviator: 'w',
            triggerSan: 'dxc5',
            replacesMainPly: false,
            verdict: 'imprecisa',
            whyTempting:
              'Comer en c5 parece aliviar la presión sobre d4 y ganar un peón momentáneo.',
            steps: [
              {
                san: 'Nxc5',
                explanation:
                  '9...Cxc5! recupera con ganancia de tiempo atacando directamente tu alfil de d3.',
                arrows: [{ from: 'c5', to: 'd3', brush: 'red' }],
                highlightSquares: [{ square: 'c5', brush: 'green' }],
              },
              {
                san: 'Be3',
                explanation:
                  'El blanco intenta sostener d3 y proteger la diagonal de b7.',
                arrows: [{ from: 'e3', to: 'c5', brush: 'yellow' }],
              },
              {
                san: 'Rc8',
                explanation:
                  '10...Tc8 activa la torre y deja a tus piezas negras dominando c5 y la gran diagonal.',
                arrows: [{ from: 'c8', to: 'c3', brush: 'red' }],
                highlightSquares: [{ square: 'c8', brush: 'green' }],
              },
            ],
            memoryRule:
              'Si ante 8...c5 el rival come dxc5, retoma ...Cxc5! atacando d3 y activando tu batería de flanco.',
          },
        ],
      },
    },
    planVisuals: {
      linkedPawnStructureLabel: 'Ataque contra la Base d4 tras e5',
      whiteArrows: [
        { from: 'd3', to: 'e4', brush: 'blue' },
        { from: 'd4', to: 'c5', brush: 'yellow' },
      ],
      blackArrows: [
        { from: 'c5', to: 'd4', brush: 'red' },
        { from: 'd8', to: 'b6', brush: 'red' },
      ],
      structureZones: [
        { square: 'd4', tone: 'red' },
        { square: 'e5', tone: 'yellow' },
      ],
      rememberSummary:
        'Contra el Ataque Austriaco prepara ...a6, ...b5, ...Ab7 y ...Cd7; ante e5 rompe sin miedo con 8...c5!.',
    },
  },

  // 6.3 Contra la Variante Averbakh (mod-averbakh)
  // 0:e4 1:g6 2:d4 3:Bg7 4:c4 5:d6 6:Nc3 7:Nc6 8:Be3 9:e5 10:d5 11:Nce7 12:g4 13:Nf6 14:g5 15:Nh5 16:Nge2 17:f5
  'mod-averbakh': {
    plies: {
      9: {
        narracion:
          '5...e5 ataca el centro aprovechando la presión de ...Cc6 y ...Ag7 sobre d4, forzando al blanco a cerrar con d5 o ceder tensión.',
        visualArrows: [{ from: 'e5', to: 'd4', brush: 'red' }],
        visualSquares: [{ square: 'e5', brush: 'green' }],
      },
      12: {
        narracion:
          '7.g4 es el intento agresivo de la Averbakh para impedir ...f5 antes de tiempo. Sin embargo, adelantar g4 deja huecos en el flanco de rey blanco.',
        visualArrows: [{ from: 'g4', to: 'f5', brush: 'red' }],
        visualSquares: [{ square: 'g4', brush: 'yellow' }],
        sidelines: [
          {
            id: 'mod-averbakh-own-h5',
            kind: 'own_alt',
            title: 'Ruptura alternativa: 7...h5 mina al instante el flanco de rey blanco',
            deviator: 'b',
            triggerSan: 'h5',
            replacesMainPly: false,
            verdict: 'buena',
            whyTempting:
              'Cuando el rival adelanta g4 antes de enrocar, golpear con ...h5 abre líneas hacia su rey o gana g4.',
            steps: [
              {
                san: 'g5',
                explanation:
                  'Si el blanco cierra con g5, pierde flexibilidad sobre las casillas oscuras de su ala de rey.',
                arrows: [{ from: 'g5', to: 'f6', brush: 'yellow' }],
              },
              {
                san: 'c6',
                explanation:
                  'Minas la base d5 con calma mientras el rey blanco no tiene refugio seguro.',
                arrows: [{ from: 'c6', to: 'd5', brush: 'red' }],
              },
              {
                san: 'Qd2',
                explanation:
                  'El negro mantiene una posición rica con opciones tanto en ...cxd5 como en ...f5.',
                arrows: [{ from: 'f7', to: 'f5', brush: 'blue' }],
              },
            ],
            memoryRule:
              'Ante g4 temprano en la Averbakh puedes elegir tanto ...Cf6-h5 seguido de ...f5 como la ruptura directa ...h5.',
          },
        ],
      },
      17: {
        narracion:
          '9...f5! responde sin miedo en plena cara de g5: tras 10.gxf6, tu caballo de h5 recaptura en f6 o e7 manteniendo un contrajuego feroz sobre un rey blanco sin refugio natural en ninguno de los dos flancos.',
        visualArrows: [{ from: 'f5', to: 'e4', brush: 'red' }],
        visualSquares: [{ square: 'f5', brush: 'green' }],
      },
    },
    planVisuals: {
      linkedPawnStructureLabel: 'Centro Cerrado d5-e5 con Ruptura ...f5',
      whiteArrows: [
        { from: 'g5', to: 'f6', brush: 'yellow' },
        { from: 'd1', to: 'd2', brush: 'blue' },
      ],
      blackArrows: [
        { from: 'e8', to: 'g8', brush: 'green' },
        { from: 'f5', to: 'f4', brush: 'red' },
      ],
      structureZones: [
        { square: 'f4', tone: 'green' },
        { square: 'g5', tone: 'yellow' },
      ],
      rememberSummary:
        'Contra la Averbakh (4.c4) usa el orden ...Cc6 y ...e5; incluso ante 7.g4, contesta ...Cf6-h5 y golpea con ...f5!.',
    },
  },

  // 6.4 Contra el Esquema Clásico de Maniobras (mod-classical-nf3)
  // 0:e4 1:g6 2:d4 3:Bg7 4:Nc3 5:d6 6:Nf3 7:a6 8:a4 9:b6 10:Bc4 11:e6 12:O-O 13:Ne7 14:Qe2 15:Bb7 16:Rd1 17:O-O
  'mod-classical-nf3': {
    plies: {
      9: {
        narracion:
          '5...b6 adapta el plan del Tigre al freno 5.a4: en lugar de insistir con ...b5, desarrollas el alfil por b7 para crear un doble fianchetto tipo Hipopótamo.',
        visualArrows: [{ from: 'c8', to: 'b7', brush: 'green' }],
        visualSquares: [{ square: 'b6', brush: 'green' }],
      },
      13: {
        narracion:
          '7...Ce7 (en vez de ...Cf6) evita cualquier avance molesto e5 y mantiene despejada la diagonal de tu alfil de g7.',
        visualArrows: [{ from: 'g7', to: 'd4', brush: 'blue' }],
        visualSquares: [{ square: 'e7', brush: 'green' }],
        sidelines: [
          {
            id: 'mod-classical-rival-e5',
            kind: 'rival_alt',
            title: 'Empuje rival: ante 8.e5? responde con 8...d5! echando el alfil de c4',
            deviator: 'w',
            triggerSan: 'e5',
            replacesMainPly: false,
            verdict: 'imprecisa',
            whyTempting:
              'Empujar e5 intenta ganar espacio antes de que completes ...Ab7 y ...O-O.',
            steps: [
              {
                san: 'd5',
                explanation:
                  '8...d5! golpea al alfil de c4 con ganancia de tiempo y bloquea el centro.',
                arrows: [{ from: 'd5', to: 'c4', brush: 'red' }],
                highlightSquares: [{ square: 'd5', brush: 'green' }],
              },
              {
                san: 'Bd3',
                explanation:
                  'El alfil debe retroceder a d3 cediendo iniciativa.',
                arrows: [{ from: 'd3', to: 'c4', brush: 'yellow' }],
              },
              {
                san: 'c5',
                explanation:
                  '9...c5! ataca d4 y convierte tu erizo en una excelente estructura de contraataque.',
                arrows: [{ from: 'c5', to: 'd4', brush: 'red' }],
                highlightSquares: [{ square: 'c5', brush: 'green' }],
              },
            ],
            memoryRule:
              'Contra un e5 prematuro en la Moderna clásica, golpea primero ...d5! y rompe luego con ...c5.',
          },
        ],
      },
      17: {
        narracion:
          '9...O-O completa el erizo/hipopótamo moderno: tu rey queda blindado detrás de g6-f7-e6-Ag7 y tus piezas esperan pacientes el momento de golpear con ...d5 o ...c5.',
        visualArrows: [
          { from: 'b8', to: 'd7', brush: 'blue' },
          { from: 'd6', to: 'd5', brush: 'red' },
        ],
        visualSquares: [{ square: 'g8', brush: 'green' }],
      },
    },
    planVisuals: {
      linkedPawnStructureLabel: 'Doble Fianchetto Elástico (b6/g6)',
      whiteArrows: [
        { from: 'c1', to: 'f4', brush: 'blue' },
        { from: 'd4', to: 'd5', brush: 'red' },
      ],
      blackArrows: [
        { from: 'b8', to: 'd7', brush: 'blue' },
        { from: 'c7', to: 'c5', brush: 'red' },
      ],
      structureZones: [
        { square: 'd5', tone: 'yellow' },
        { square: 'e4', tone: 'green' },
      ],
      rememberSummary:
        'Si el blanco frena ...b5 con a4, muta al doble fianchetto (...b6-...Ab7-...e6-...Ce7) y prepara ...Cd7 + ...c5/...d5.',
    },
  },

  // 6.5 Contra el Fianchetto Blanco (mod-fianchetto)
  // 0:e4 1:g6 2:d4 3:Bg7 4:Nc3 5:d6 6:g3 7:a6 8:Bg2 9:b5 10:Nge2 11:Bb7 12:O-O 13:Nd7 14:a3 15:e6 16:h3 17:Ne7
  'mod-fianchetto': {
    plies: {
      9: {
        narracion:
          '5...b5 aprovecha que el blanco eligió el tranquilo fianchetto g3 para ganar espacio inmediato en el flanco de dama.',
        visualArrows: [{ from: 'c8', to: 'b7', brush: 'green' }],
        visualSquares: [{ square: 'b5', brush: 'green' }],
        sidelines: [
          {
            id: 'mod-fianchetto-rival-e5',
            kind: 'rival_alt',
            title: 'Desvío rival: 6.e5?! se bloquea cómodo con 6...d5 dejando el centro firme',
            deviator: 'w',
            triggerSan: 'e5',
            replacesMainPly: false,
            verdict: 'buena',
            whyTempting:
              'Abrir la gran diagonal de g2 hacia a8 parece ganar la torre de golpe.',
            steps: [
              {
                san: 'd5',
                explanation:
                  '6...d5! tapa la diagonal de Ag2 al instante y sostiene tu espacio en el ala de dama.',
                arrows: [{ from: 'd5', to: 'e4', brush: 'green' }],
                highlightSquares: [{ square: 'd5', brush: 'green' }],
              },
              {
                san: 'Nxd5',
                explanation:
                  'Si el blanco captura, activas el alfil de b7 mirando directo a d5 y g2.',
                arrows: [{ from: 'c8', to: 'b7', brush: 'blue' }],
              },
              {
                san: 'Bb7',
                explanation:
                  '7...Ab7 activa el alfil mirando hacia d5 y g2 con posición muy viva.',
                arrows: [{ from: 'b7', to: 'g2', brush: 'red' }],
                highlightSquares: [{ square: 'b7', brush: 'green' }],
              },
            ],
            memoryRule:
              'Si el blanco dispara e5 buscando la diagonal de g2 hacia a8, ciérrala firme con ...d5 o ...c6.',
          },
        ],
      },
      15: {
        narracion:
          '8...e6 y 9...Ce7 conforman la clásica estructura flexible de la Moderna: cubres d5 y f5 mientras esperas el momento ideal para romper con ...c5.',
        visualArrows: [{ from: 'c7', to: 'c5', brush: 'red' }],
        visualSquares: [{ square: 'e6', brush: 'green' }],
      },
      17: {
        narracion:
          '9...Ce7 despeja la diagonal de Ag7 y se prepara para saltar a c6 o f5 según rompas en el centro con ...c5.',
        visualArrows: [
          { from: 'c7', to: 'c5', brush: 'red' },
          { from: 'e8', to: 'g8', brush: 'green' },
        ],
        visualSquares: [{ square: 'e7', brush: 'green' }],
      },
    },
    planVisuals: {
      linkedPawnStructureLabel: 'Doble Fianchetto vs Fianchetto Blanco',
      whiteArrows: [
        { from: 'c1', to: 'e3', brush: 'blue' },
        { from: 'f2', to: 'f4', brush: 'red' },
      ],
      blackArrows: [
        { from: 'c7', to: 'c5', brush: 'red' },
        { from: 'e8', to: 'g8', brush: 'green' },
      ],
      structureZones: [
        { square: 'c5', tone: 'green' },
        { square: 'd4', tone: 'red' },
      ],
      rememberSummary:
        'Contra el fianchetto g3 expande ...a6-...b5-...Ab7, asegura con ...e6-...Ce7 y lucha por la ruptura ...c5.',
    },
  },

  // 6.6 Estructura Gurgenidze (mod-gurgenidze)
  // 0:e4 1:g6 2:d4 3:Bg7 4:Nc3 5:c6 6:Nf3 7:d5 8:exd5 9:cxd5 10:Be2 11:Nc6 12:O-O 13:Nf6 14:Re1 15:O-O 16:Bg5 17:Qb6
  'mod-gurgenidze': {
    plies: {
      5: {
        narracion:
          '3...c6 anuncia la sólida variante Gurgenidze: en lugar de jugar un esquema hipermoderno puro, preparas golpear el centro enseguida con ...d5 (estilo Caro-Kann con Ag7).',
        visualArrows: [{ from: 'd7', to: 'd5', brush: 'green' }],
        visualSquares: [{ square: 'c6', brush: 'green' }],
      },
      7: {
        narracion:
          '4...d5 planta el bloque c6-d5 obligando al blanco a elegir entre cerrar (e5) o cambiar (exd5).',
        visualArrows: [{ from: 'd5', to: 'e4', brush: 'red' }],
        visualSquares: [{ square: 'd5', brush: 'green' }],
      },
      17: {
        narracion:
          '9...Db6! castiga la salida temprana del alfil de c1 a g5: la dama ataca directamente el peón indefenso de b2 y suma presión sobre d4.',
        realThreat: 'Ataca simultáneamente los peones blancos de b2 y d4.',
        visualArrows: [
          { from: 'b6', to: 'b2', brush: 'red' },
          { from: 'b6', to: 'd4', brush: 'red' },
        ],
        visualSquares: [{ square: 'b6', brush: 'green' }],
        sidelines: [
          {
            id: 'mod-gurgenidze-trap-bxb2',
            kind: 'own_alt',
            title: 'Idea táctica clave: ante 10.Ab5/10.Ca4 evalúa ...Dxb2 o ...Dd6',
            deviator: 'w',
            triggerSan: 'Rb1',
            replacesMainPly: false,
            verdict: 'buena',
            whyTempting:
              'Tb1 es la forma natural de defender b2.',
            steps: [
              {
                san: 'Ne4',
                explanation:
                  '10...Ce4! aprovecha la actividad de todas tus piezas y presiona g5 y d4.',
                arrows: [{ from: 'e4', to: 'g5', brush: 'red' }],
                highlightSquares: [{ square: 'e4', brush: 'green' }],
              },
              {
                san: 'Be3',
                explanation:
                  'Si el blanco retrocede el alfil para defender d4.',
                arrows: [{ from: 'e3', to: 'd4', brush: 'green' }],
              },
              {
                san: 'Bg4',
                explanation:
                  'Tu presión sobre el centro blanco d4 se vuelve molestísima.',
                arrows: [{ from: 'g4', to: 'f3', brush: 'red' }],
                highlightSquares: [{ square: 'g4', brush: 'green' }],
              },
            ],
            memoryRule:
              'En la Gurgenidze, cuando el blanco saque Ag5 dejando b2 suelto, castiga al instante con ...Db6! atacando b2 y d4.',
          },
        ],
      },
    },
    planVisuals: {
      linkedPawnStructureLabel: 'Estructura Gurgenidze Simétrica (d5 vs d4)',
      whiteArrows: [
        { from: 'a1', to: 'b1', brush: 'blue' },
        { from: 'g5', to: 'f6', brush: 'yellow' },
      ],
      blackArrows: [
        { from: 'f6', to: 'e4', brush: 'red' },
        { from: 'c8', to: 'g4', brush: 'red' },
      ],
      structureZones: [
        { square: 'b2', tone: 'red' },
        { square: 'd4', tone: 'red' },
      ],
      rememberSummary:
        'Con 3...c6 y 4...d5 entras en una Caro-Kann con fianchetto muy sólida; aprovecha ...Db6! ante Ag5.',
    },
  },
};
