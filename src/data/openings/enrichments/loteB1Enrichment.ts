import type { RepertoireEnrichmentMap } from '../enrichmentLoader';

/**
 * Curated, non-generic explanations, 1:1 synchronized legal visuals,
 * authentic traps/sidelines, and strategic planVisuals for Lote B1:
 * - Defensa Caro-Kann (10 lines)
 * - Apertura Escocesa (6 lines)
 * - Defensa Escandinava (6 lines)
 * - Defensa Petrov / Rusa (6 lines)
 * - Gambito de Rey (6 lines)
 */

// ============================================================================
// 1. DEFENSA CARO-KANN (10 LINES)
// ============================================================================

export const CARO_KANN_ENRICHMENT: RepertoireEnrichmentMap = {
  // -------------------------------------------------------------------------
  // 1.1 Variante de los Dos Caballos (ck-two-knights)
  // 0:e4 1:c6 2:Nc3 3:d5 4:Nf3 5:Bg4 6:h3 7:Bxf3 8:Qxf3 9:e6 10:d3 11:Nf6
  // 12:Bd2 13:Be7 14:g4 15:d4 16:Ne2 17:c5 18:Bg2 19:Nc6 20:O-O 21:O-O
  // 22:Qg3 23:Nd7 24:f4 25:Bh4 26:Qf3 27:f6 28:Ng3 29:Rc8
  // FINAL: 2rq1rk1/pp1n2pp/2n1pp2/2p5/3pPPPb/3P1QNP/PPPB2B1/R4RK1 w - - 2 16
  // -------------------------------------------------------------------------
  'ck-two-knights': {
    plies: {
      1: {
        narracion:
          '1...c6 prepara el golpe ...d5 con apoyo de peón sin encerrar al alfil de c8, a diferencia de 1...e6 en la Francesa. Si las Blancas evitan 2.d4, tu estructura seguirá igual de sana y flexible.',
        visualArrows: [
          { from: 'd7', to: 'd5', brush: 'green' },
          { from: 'c8', to: 'g4', brush: 'blue' },
        ],
        visualSquares: [{ square: 'c6', brush: 'green' }],
        zoneSquares: [{ square: 'd5', tone: 'blue' }],
      },
      5: {
        narracion:
          '3...Ag4! es la respuesta clásica que justifica la Caro-Kann contra los Dos Caballos: sacas el alfil fuera de la cadena antes de cerrar con ...e6 y clavas al defensor de d4 y e5.',
        realThreat: 'Clava el caballo de f3 y presiona indirectamente el centro blanco.',
        visualArrows: [
          { from: 'g4', to: 'f3', brush: 'red' },
          { from: 'e7', to: 'e6', brush: 'blue' },
        ],
        visualSquares: [
          { square: 'g4', brush: 'green' },
          { square: 'f3', brush: 'yellow' },
        ],
        sidelines: [
          {
            id: 'ck-twoknights-avoid-dxe4',
            kind: 'rival_alt',
            title: 'Alternativa de club: 3...dxe4 4.Cxe4 deja al blanco iniciativa sin esfuerzo',
            deviator: 'b',
            triggerSan: 'dxe4',
            replacesMainPly: true,
            verdict: 'imprecisa',
            whyTempting:
              'Cambiar en e4 parece simplificar el centro, pero al no haber jugado 2.d4 las Blancas ya tienen Cf3 desarrollado y pueden presionar f7 y e5 muy rápido.',
            steps: [
              {
                san: 'Nxe4',
                explanation:
                  '4.Cxe4 centraliza el caballo con total comodidad; ahora 4...Af5 5.Cg3 Ag6 6.h4 h6 7.Ce5! obliga a ceder el buen alfil negro.',
                arrows: [{ from: 'e4', to: 'g3', brush: 'blue' }],
                highlightSquares: [{ square: 'e4', brush: 'green' }],
              },
              {
                san: 'Bf5',
                explanation:
                  'Si intentas el esquema clásico con ...Af5, el caballo blanco ya en f3 acelera el plan Cg3 y Ce5.',
                arrows: [{ from: 'f5', to: 'e4', brush: 'yellow' }],
                highlightSquares: [{ square: 'f5', brush: 'yellow' }],
              },
              {
                san: 'Ng3',
                explanation:
                  '5.Cg3 gana tiempo sobre el alfil y despeja el salto Ce5 antes de que ...Cd7 lo impida.',
                arrows: [{ from: 'g3', to: 'f5', brush: 'red' }],
                highlightSquares: [{ square: 'g3', brush: 'green' }],
              },
            ],
            memoryRule:
              'Contra 2.Cc3 d5 3.Cf3, juega 3...Ag4 para clavar primero en f3 y no regalar tiempos a Ce5.',
          },
        ],
      },
      7: {
        narracion:
          '4...Axf3 cede conscientemente la pareja de alfiles, pero a cambio no pierdes tiempos retirando a h5 (donde g4 y Ce5 cazan o incomodan el alfil) y fijas tus peones en casillas claras.',
        visualArrows: [
          { from: 'e7', to: 'e6', brush: 'green' },
          { from: 'd5', to: 'd4', brush: 'blue' },
        ],
        visualSquares: [{ square: 'f3', brush: 'yellow' }],
        sidelines: [
          {
            id: 'ck-twoknights-avoid-bh5',
            kind: 'trap_avoid',
            title: 'Trampa a evitar: 4...Ah5? pierde el alfil o la estructura tras 5.exd5 cxd5 6.Ab5+',
            deviator: 'b',
            triggerSan: 'Bh5',
            replacesMainPly: true,
            verdict: 'mala',
            whyTempting:
              'Mantener la clavada parece lógico para conservar la pareja de alfiles, pero deja indefenso b7 y vulnerables las casillas oscuras del rey.',
            steps: [
              {
                san: 'exd5',
                explanation:
                  '5.exd5! abre el centro de inmediato mientras tu rey sigue sin enrocar y tu alfil quedó lejos del flanco de dama.',
                arrows: [{ from: 'd5', to: 'c6', brush: 'red' }],
                highlightSquares: [{ square: 'd5', brush: 'green' }],
              },
              {
                san: 'cxd5',
                explanation:
                  'Al recapturar con peón queda descubierta la diagonal a4-e8 y la casilla b5.',
                arrows: [{ from: 'f1', to: 'b5', brush: 'red' }],
                highlightSquares: [{ square: 'b5', brush: 'red' }],
              },
              {
                san: 'Bb5+',
                explanation:
                  '6.Ab5+! obliga a 6...Cc6 y tras 7.g4 Ag6 8.Ce5 las Blancas golpean c6 y g6 a la vez con ventaja decisiva.',
                arrows: [{ from: 'b5', to: 'e8', brush: 'red' }],
                highlightSquares: [{ square: 'b5', brush: 'green' }],
              },
            ],
            memoryRule:
              'Tras 3...Ag4 4.h3, cambia siempre 4...Axf3: retirar a h5 cae en 5.exd5 cxd5 6.Ab5+ y g4-Ce5.',
          },
        ],
      },
      9: {
        narracion:
          '5...e6 sella las casillas claras d5 y f5 sin ningún remordimiento porque ya cambiaste tu alfil de casillas claras. El rey negro queda en una futura fortaleza sin huecos claros.',
        visualArrows: [
          { from: 'e6', to: 'd5', brush: 'green' },
          { from: 'e6', to: 'f5', brush: 'green' },
        ],
        visualSquares: [
          { square: 'e6', brush: 'green' },
          { square: 'd5', brush: 'green' },
        ],
      },
      15: {
        narracion:
          '¡Principio clásico en acción! Ante el ataque de flanco 8.g4, 8...d4! golpea el centro ganando un tiempo sobre Cc3 y construye un muro de peones en casillas claras que ahoga al futuro alfil blanco de g2.',
        realThreat: 'Ataca al caballo de c3 y amenaza consolidar la cuña con ...c5.',
        visualArrows: [
          { from: 'd4', to: 'c3', brush: 'red' },
          { from: 'c6', to: 'c5', brush: 'blue' },
        ],
        visualSquares: [
          { square: 'd4', brush: 'green' },
          { square: 'c3', brush: 'red' },
        ],
        zoneSquares: [
          { square: 'd4', tone: 'green' },
          { square: 'c5', tone: 'blue' },
        ],
      },
      17: {
        narracion:
          '9...c5 fija definitivamente el centro cerrado en casillas claras (e6-d4-c5) y libera c6 para el caballo. El alfil blanco de g2 morderá granito en d4.',
        visualArrows: [
          { from: 'c5', to: 'd4', brush: 'green' },
          { from: 'b8', to: 'c6', brush: 'blue' },
        ],
        visualSquares: [
          { square: 'c5', brush: 'green' },
          { square: 'd4', brush: 'green' },
        ],
      },
      23: {
        narracion:
          '12...Cd7! es profilaxis fina: te apartas antes de que g5 llegue con tiempo, refuerzas e5 contra la ruptura e4-e5 y despejas la diagonal f8-h4 para neutralizar la dama blanca.',
        visualArrows: [
          { from: 'd7', to: 'e5', brush: 'green' },
          { from: 'e7', to: 'h4', brush: 'blue' },
        ],
        visualSquares: [
          { square: 'd7', brush: 'green' },
          { square: 'e5', brush: 'blue' },
        ],
      },
      25: {
        narracion:
          '13...Ah4! interrumpe el empuje f4-f5 echando la dama de g3 y ganando un tiempo crucial. Además impide que las Blancas doblen cómodamente en la columna f.',
        realThreat: 'Ataca directamente a la dama blanca de g3.',
        visualArrows: [{ from: 'h4', to: 'g3', brush: 'red' }],
        visualSquares: [
          { square: 'h4', brush: 'green' },
          { square: 'g3', brush: 'red' },
        ],
      },
      27: {
        narracion:
          '14...f6! cierra la gran diagonal del alfil de g2, impide e5 y g5, y garantiza una seguridad del rey envidiable: sin alfil blanco de casillas claras atacando f7-g8, el enroque negro en g8 es una roca.',
        visualArrows: [
          { from: 'f6', to: 'e5', brush: 'green' },
          { from: 'f6', to: 'g5', brush: 'green' },
        ],
        visualSquares: [
          { square: 'f6', brush: 'green' },
          { square: 'g8', brush: 'blue' },
        ],
        zoneSquares: [
          { square: 'f6', tone: 'green' },
          { square: 'g7', tone: 'green' },
          { square: 'h7', tone: 'green' },
        ],
      },
      29: {
        narracion:
          '15...Tc8 inicia la contraofensiva real en el flanco de dama: con el ala de rey blanca neutralizada por ...Ah4 y ...f6, tus avances ...b5 y ...c4 llegarán antes que cualquier ataque rival.',
        visualArrows: [
          { from: 'c8', to: 'c5', brush: 'green' },
          { from: 'c5', to: 'c4', brush: 'blue' },
          { from: 'b7', to: 'b5', brush: 'blue' },
        ],
        visualSquares: [{ square: 'c8', brush: 'green' }],
        zoneSquares: [
          { square: 'b5', tone: 'blue' },
          { square: 'c4', tone: 'blue' },
        ],
      },
    },
    planVisuals: {
      structureZones: [
        { square: 'e6', tone: 'green' },
        { square: 'd4', tone: 'green' },
        { square: 'c5', tone: 'green' },
        { square: 'f6', tone: 'green' },
        { square: 'e4', tone: 'yellow' },
        { square: 'f4', tone: 'yellow' },
      ],
      structureHighlights: [
        { square: 'd4', brush: 'green' },
        { square: 'e5', brush: 'blue' },
      ],
      structureArrows: [
        { from: 'f6', to: 'e5', brush: 'green' },
        { from: 'c5', to: 'd4', brush: 'green' },
      ],
      whiteArrows: [
        { from: 'g3', to: 'f5', brush: 'red' },
        { from: 'f4', to: 'f5', brush: 'yellow' },
        { from: 'g4', to: 'g5', brush: 'blue' },
      ],
      whiteHighlights: [{ square: 'f5', brush: 'red' }],
      whiteZones: [
        { square: 'f5', tone: 'red' },
        { square: 'g5', tone: 'yellow' },
      ],
      blackArrows: [
        { from: 'c8', to: 'c5', brush: 'green' },
        { from: 'b7', to: 'b5', brush: 'green' },
        { from: 'c5', to: 'c4', brush: 'blue' },
      ],
      blackHighlights: [
        { square: 'c4', brush: 'green' },
        { square: 'h4', brush: 'blue' },
      ],
      blackZones: [
        { square: 'b5', tone: 'green' },
        { square: 'c4', tone: 'green' },
        { square: 'g8', tone: 'blue' },
      ],
      linkedPawnStructureLabel: 'Centro cerrado en casillas claras (...c5-d4-e6-f6)',
      rememberSummary:
        'Cambia en f3 sin miedo tras 3...Ag4 4.h3, responde a g4 cerrando con ...d4 y ...c5, frena el flanco de rey con ...Ah4 y ...f6, y ataca en el ala de dama con ...Tc8, ...b5 y ...c4.',
    },
  },

  // -------------------------------------------------------------------------
  // 1.2 Variante del Cambio — Estructura Carlsbad (ck-exchange-classic)
  // 0:e4 1:c6 2:d4 3:d5 4:exd5 5:cxd5 6:Bd3 7:Nc6 8:c3 9:Nf6 10:Bf4 11:Bg4
  // 12:Qb3 13:Qd7 14:Nd2 15:e6 16:Ngf3 17:Bd6 18:Bxd6 19:Qxd6 20:O-O 21:O-O
  // 22:h3 23:Bh5 24:Rfe1 25:Qc7
  // FINAL: r4rk1/ppq2ppp/2n1pn2/3p3b/3P4/1QPB1N1P/PP1N1PP1/R3R1K1 w - - 3 14
  // -------------------------------------------------------------------------
  'ck-exchange-classic': {
    plies: {
      5: {
        narracion:
          '3...cxd5 instala la clásica estructura Carlsbad con colores invertidos: abres la columna c para tus torres y liberas c6 para el caballo mientras mantienes un peón central sólido en d5.',
        visualArrows: [
          { from: 'b8', to: 'c6', brush: 'green' },
          { from: 'c8', to: 'g4', brush: 'blue' },
        ],
        visualSquares: [{ square: 'd5', brush: 'green' }],
        zoneSquares: [
          { square: 'c6', tone: 'blue' },
          { square: 'c8', tone: 'blue' },
        ],
      },
      7: {
        narracion:
          '4...Cc6 ataca de inmediato el peón de d4 aprovechando que 4.Ad3 dejó indefenso el centro. Obligas a las Blancas a gastar un tiempo en 5.c3, lo que además quita c3 a su caballo de dama.',
        realThreat: 'Amenaza 5...Cxd4 ganando un peón central limpio.',
        visualArrows: [{ from: 'c6', to: 'd4', brush: 'red' }],
        visualSquares: [
          { square: 'c6', brush: 'green' },
          { square: 'd4', brush: 'red' },
        ],
      },
      11: {
        narracion:
          '6...Ag4! desarrolla tu alfil de casillas claras fuera de la cadena antes de cerrar con ...e6. A diferencia de ...Af5 (que permitiría Axf5 exf5 doblando peones), desde g4 mantienes el alfil vivo y miras e2/d1.',
        visualArrows: [
          { from: 'g4', to: 'd1', brush: 'green' },
          { from: 'e7', to: 'e6', brush: 'blue' },
        ],
        visualSquares: [{ square: 'g4', brush: 'green' }],
        sidelines: [
          {
            id: 'ck-exchange-avoid-bf5',
            kind: 'trap_avoid',
            title: 'Error mortal de piloto automático: 6...Af5?? cuelga el alfil',
            deviator: 'b',
            triggerSan: 'Bf5',
            replacesMainPly: true,
            verdict: 'mala',
            whyTempting:
              'Sacar el alfil a f5 funciona en casi toda la Caro-Kann, pero aquí todavía no has jugado ...e6: el alfil de d3 vigila f5 y no hay ningún peón en e6 que recaptura.',
            steps: [
              {
                san: 'Bxf5',
                explanation:
                  '7.Axf5! captura el alfil gratis: como tu peón sigue en e7, no tienes recaptura y pierdes pieza limpia.',
                arrows: [{ from: 'f5', to: 'e6', brush: 'yellow' }],
                highlightSquares: [{ square: 'f5', brush: 'green' }],
              },
              {
                san: 'e6',
                explanation:
                  'Solo puedes atacar el alfil después con ...e6, ya con una pieza entera menos.',
                arrows: [{ from: 'e6', to: 'f5', brush: 'yellow' }],
                highlightSquares: [{ square: 'e6', brush: 'red' }],
              },
              {
                san: 'Bd3',
                explanation:
                  '8.Ad3 retira el alfil sano y salvo con una ventaja decisiva de pieza de más.',
                arrows: [{ from: 'd3', to: 'h7', brush: 'green' }],
                highlightSquares: [{ square: 'd3', brush: 'green' }],
              },
            ],
            memoryRule:
              'En la Variante del Cambio con Ad3 y Af4, saca el alfil a g4 —jamás a f5 con el peón aún en e7— porque 7.Axf5 regala el alfil.',
          },
        ],
      },
      13: {
        narracion:
          '7...Dd7! es la defensa exacta contra 7.Db3 (que atacaba b7 aprovechando la salida del alfil de c8). Proteges b7 con desarrollo, conectas las futuras torres y evitas el debilitador ...b6.',
        visualArrows: [
          { from: 'd7', to: 'b7', brush: 'green' },
          { from: 'd7', to: 'g4', brush: 'blue' },
        ],
        visualSquares: [
          { square: 'd7', brush: 'green' },
          { square: 'b7', brush: 'green' },
        ],
        sidelines: [
          {
            id: 'ck-exchange-avoid-na5',
            kind: 'trap_avoid',
            title: 'Trampa de club: 7...Ca5? pierde pieza o peón por 8.Da4+!',
            deviator: 'b',
            triggerSan: 'Na5',
            replacesMainPly: true,
            verdict: 'mala',
            whyTempting:
              'Atacar a la dama de b3 y despejar b7 parece muy activo, pero deja el rey negro expuesto a un jaque doble letal.',
            steps: [
              {
                san: 'Qa4+',
                explanation:
                  '8.Da4+! da jaque y ataca al caballo desprotegido de a5 a la vez.',
                arrows: [
                  { from: 'a4', to: 'e8', brush: 'red' },
                  { from: 'a4', to: 'a5', brush: 'red' },
                ],
                highlightSquares: [
                  { square: 'a4', brush: 'green' },
                  { square: 'a5', brush: 'red' },
                ],
              },
              {
                san: 'Bd7',
                explanation:
                  'Si 8...Cc6 vuelve perdiendo dos tiempos; tras 8...Ad7 las Blancas clavan con Ab5.',
                arrows: [{ from: 'd7', to: 'a4', brush: 'yellow' }],
                highlightSquares: [{ square: 'd7', brush: 'yellow' }],
              },
              {
                san: 'Bb5',
                explanation:
                  '9.Ab5! ataca el alfil clavado de d7 y deja al caballo de a5 colgando, ganando material o destrozando la posición.',
                arrows: [
                  { from: 'b5', to: 'd7', brush: 'red' },
                  { from: 'a4', to: 'a5', brush: 'red' },
                ],
                highlightSquares: [{ square: 'b5', brush: 'green' }],
              },
            ],
            memoryRule:
              'Ante 7.Db3 en el Cambio, defiende b7 con 7...Dd7; jamás saltes a a5 porque 8.Da4+ caza el caballo.',
          },
        ],
      },
      17: {
        narracion:
          '9...Ad6! ofrece el cambio del activo alfil blanco de f4 que controlaba e5 y miraba tu enroque. Si las Blancas evitan el cambio, tú cambias en f4 y aseguras el dominio de e5.',
        visualArrows: [{ from: 'd6', to: 'f4', brush: 'red' }],
        visualSquares: [
          { square: 'd6', brush: 'green' },
          { square: 'f4', brush: 'yellow' },
        ],
      },
      19: {
        narracion:
          '10...Dxd6 retoma activando la dama sin dañar la estructura y preparando el enroque corto inmediato. Además mantienes vigilada la casilla e5 contra un salto prematuro del caballo blanco.',
        visualArrows: [
          { from: 'd6', to: 'e5', brush: 'green' },
          { from: 'd6', to: 'h2', brush: 'blue' },
        ],
        visualSquares: [{ square: 'd6', brush: 'green' }],
      },
      23: {
        narracion:
          '12...Ah5 mantiene viva la diagonal d1-h5 y conserva el alfil para cambiarlo por el peligroso alfil blanco de d3 mediante ...Ag6, desactivando el ataque blanco sobre h7.',
        visualArrows: [
          { from: 'h5', to: 'g6', brush: 'blue' },
          { from: 'h5', to: 'f3', brush: 'yellow' },
        ],
        visualSquares: [{ square: 'h5', brush: 'green' }],
      },
      25: {
        narracion:
          '13...Dc7 quita la dama de futuros tiempos con Ce5 o c4, libera d6/c8 y se coordina con la futura ...Tac8 y el ataque de minorías ...b5-b4. Tu rey en g8 está impecablemente resguardado con todos los peones en su base.',
        visualArrows: [
          { from: 'a8', to: 'c8', brush: 'blue' },
          { from: 'h5', to: 'g6', brush: 'green' },
          { from: 'b7', to: 'b5', brush: 'blue' },
        ],
        visualSquares: [{ square: 'c7', brush: 'green' }],
        zoneSquares: [
          { square: 'c8', tone: 'blue' },
          { square: 'b5', tone: 'green' },
          { square: 'g8', tone: 'green' },
        ],
      },
    },
    planVisuals: {
      structureZones: [
        { square: 'c3', tone: 'yellow' },
        { square: 'd4', tone: 'yellow' },
        { square: 'd5', tone: 'green' },
        { square: 'e6', tone: 'green' },
        { square: 'e5', tone: 'red' },
      ],
      structureHighlights: [
        { square: 'c3', brush: 'red' },
        { square: 'e5', brush: 'yellow' },
      ],
      structureArrows: [
        { from: 'f3', to: 'e5', brush: 'red' },
        { from: 'e6', to: 'd5', brush: 'green' },
      ],
      whiteArrows: [
        { from: 'f3', to: 'e5', brush: 'red' },
        { from: 'e1', to: 'e5', brush: 'blue' },
        { from: 'b3', to: 'b7', brush: 'yellow' },
      ],
      whiteHighlights: [{ square: 'e5', brush: 'red' }],
      whiteZones: [
        { square: 'e5', tone: 'red' },
        { square: 'e1', tone: 'blue' },
      ],
      blackArrows: [
        { from: 'a8', to: 'c8', brush: 'green' },
        { from: 'h5', to: 'g6', brush: 'green' },
        { from: 'b7', to: 'b5', brush: 'blue' },
      ],
      blackHighlights: [
        { square: 'g6', brush: 'green' },
        { square: 'c3', brush: 'yellow' },
      ],
      blackZones: [
        { square: 'c8', tone: 'green' },
        { square: 'b5', tone: 'blue' },
        { square: 'g6', tone: 'green' },
      ],
      linkedPawnStructureLabel: 'Estructura Carlsbad invertida (c3-d4 vs d5-e6)',
      rememberSummary:
        'En el Cambio juega 4...Cc6, saca el alfil a g4 (no a f5), defiende b7 con ...Dd7, cambia el alfil de d3 vía ...Ag6 y lanza el ataque de minorías ...b5-b4 apoyado por ...Tac8.',
    },
  },

  // -------------------------------------------------------------------------
  // 1.3 Variante del Avance — Sistema Short (ck-advance-short)
  // 0:e4 1:c6 2:d4 3:d5 4:e5 5:Bf5 6:Nf3 7:e6 8:Be2 9:c5 10:Be3 11:cxd4
  // 12:Nxd4 13:Ne7 14:Nd2 15:Nbc6 16:N2f3 17:Be4 18:O-O 19:Bxf3 20:Nxf3
  // 21:Nf5 22:Bd2 23:Qc7 24:Rc1 25:Be7 26:c4 27:dxc4 28:Bxc4 29:O-O
  // FINAL: r4rk1/ppq1bppp/2n1p3/4Pn2/2B5/5N2/PP1B1PPP/2RQ1RK1 w - - 1 16
  // -------------------------------------------------------------------------
  'ck-advance-short': {
    plies: {
      5: {
        narracion:
          '3...Af5 cumple la regla de oro de la Caro-Kann: sacas tu alfil de casillas claras fuera de la cadena ANTES de cerrar con ...e6. Así resuelves de raíz el problema crónico del alfil malo de la Francesa.',
        visualArrows: [
          { from: 'f5', to: 'c2', brush: 'green' },
          { from: 'e7', to: 'e6', brush: 'blue' },
        ],
        visualSquares: [{ square: 'f5', brush: 'green' }],
        sidelines: [
          {
            id: 'ck-short-avoid-e6-early',
            kind: 'trap_avoid',
            title: 'Error de principiante: 3...e6? encierra tu propio alfil de c8',
            deviator: 'b',
            triggerSan: 'e6',
            replacesMainPly: true,
            verdict: 'imprecisa',
            whyTempting:
              'Parece natural consolidar d5 y sacar el alfil de f8, pero conviertes la Caro-Kann en una Defensa Francesa con un tiempo de menos (c7-c6-c5).',
            steps: [
              {
                san: 'Nf3',
                explanation:
                  'Las Blancas desarrollan tranquilamente con su cuña e5 intacta mientras tu alfil de c8 chocará con e6 toda la apertura.',
                arrows: [{ from: 'f3', to: 'd4', brush: 'green' }],
                highlightSquares: [{ square: 'c8', brush: 'red' }],
              },
              {
                san: 'c5',
                explanation:
                  'Ahora tienes que gastar un segundo tiempo con el peón c para romper el centro.',
                arrows: [{ from: 'c5', to: 'd4', brush: 'yellow' }],
                highlightSquares: [{ square: 'c5', brush: 'yellow' }],
              },
              {
                san: 'c3',
                explanation:
                  '5.c3 blinda d4: es una Francesa del Avance donde el blanco ha ganado un tiempo entero de desarrollo gratis.',
                arrows: [{ from: 'c3', to: 'd4', brush: 'green' }],
                highlightSquares: [{ square: 'd4', brush: 'green' }],
              },
            ],
            memoryRule:
              'Contra 3.e5 juega 3...Af5 (o 3...c5 directo), pero nunca 3...e6 encerrando el alfil de c8.',
          },
        ],
      },
      9: {
        narracion:
          '5...c5! ataca la base d4 de la cadena blanca antes de que el rival pueda blindarla con c3. En las estructuras del Avance, golpear la base es lo que impide morir asfixiado por e5.',
        realThreat: 'Presiona d4 y amenaza destruir la cadena blanca con ...cxd4.',
        visualArrows: [
          { from: 'c5', to: 'd4', brush: 'red' },
          { from: 'b8', to: 'c6', brush: 'blue' },
        ],
        visualSquares: [
          { square: 'c5', brush: 'green' },
          { square: 'd4', brush: 'red' },
        ],
      },
      11: {
        narracion:
          '6...cxd4 es la resolución exacta ante 6.Ae3 (que amenazaba dxc5). Al capturar ahora liberas la casilla c6 para tu caballo y evitas que el blanco fije una mayoría estable en el flanco de dama.',
        visualArrows: [
          { from: 'b8', to: 'c6', brush: 'green' },
          { from: 'g8', to: 'e7', brush: 'blue' },
        ],
        visualSquares: [{ square: 'd4', brush: 'yellow' }],
        sidelines: [
          {
            id: 'ck-short-punish-oo',
            kind: 'rival_alt',
            title: 'Despiste táctico rival: 7.O-O?? regala el alfil de e3 tras 7...dxe3',
            deviator: 'w',
            triggerSan: 'O-O',
            replacesMainPly: false,
            verdict: 'mala',
            whyTempting:
              'El blanco enroca por inercia olvidando que tras ...cxd4 tu peón de d4 ataca directamente al alfil de e3.',
            steps: [
              {
                san: 'dxe3',
                explanation:
                  'Capturas un alfil limpio y abres la columna f dejando al rey blanco desnudo en pleno enroque.',
                arrows: [{ from: 'e3', to: 'f2', brush: 'red' }],
                highlightSquares: [{ square: 'e3', brush: 'green' }],
              },
              {
                san: 'fxe3',
                explanation:
                  'La recaptura forzada dobla y destroza los peones centrales blancos.',
                arrows: [{ from: 'b8', to: 'c6', brush: 'blue' }],
                highlightSquares: [{ square: 'e3', brush: 'red' }],
              },
              {
                san: 'Nc6',
                explanation:
                  'Desarrollas atacando e5 con una pieza entera de ventaja y una posición completamente ganadora.',
                arrows: [{ from: 'c6', to: 'e5', brush: 'red' }],
                highlightSquares: [{ square: 'c6', brush: 'green' }],
              },
            ],
            memoryRule:
              'Tras ...cxd4 frente a Ae3, recuerda siempre si el rival ignora la amenaza con O-O??: castiga al instante con ...dxe3.',
          },
        ],
      },
      13: {
        narracion:
          '7...Ce7! protege al alfil de f5 con pieza para poder retomar ...Cxf5 (y no ...exf5 doblando peones) y traza la ruta clásica Ce7-f5 hacia el corazón del campo blanco.',
        visualArrows: [
          { from: 'e7', to: 'f5', brush: 'green' },
          { from: 'b8', to: 'c6', brush: 'blue' },
        ],
        visualSquares: [
          { square: 'e7', brush: 'green' },
          { square: 'f5', brush: 'green' },
        ],
      },
      15: {
        narracion:
          '8...Cbc6 mete presión directa a d4 y e5 a la vez. Dos piezas negras miran el peón avanzado de e5, obligando al blanco a coordinar con cuidado.',
        realThreat: 'Ataca el caballo de d4 y presiona la cuña blanca de e5.',
        visualArrows: [
          { from: 'c6', to: 'd4', brush: 'red' },
          { from: 'c6', to: 'e5', brush: 'red' },
        ],
        visualSquares: [
          { square: 'c6', brush: 'green' },
          { square: 'e5', brush: 'red' },
        ],
      },
      17: {
        narracion:
          '9...Ae4! es la fineza posicional del Sistema Short: en vez de dejar que te cambien en f5, llevas el alfil a e4 para cambiarlo por el caballo de f3 y dejar la casilla f5 alfombrada para tu caballo de e7.',
        visualArrows: [
          { from: 'e4', to: 'f3', brush: 'red' },
          { from: 'e7', to: 'f5', brush: 'blue' },
        ],
        visualSquares: [
          { square: 'e4', brush: 'green' },
          { square: 'f5', brush: 'blue' },
        ],
      },
      21: {
        narracion:
          '11...Cf5! corona la maniobra: el caballo se instala en su puesto soñado atacando al alfil de e3, vigilando d4 y bloqueando cualquier ataque blanco en el flanco de rey.',
        realThreat: 'Ataca al alfil de casillas negras de e3.',
        visualArrows: [
          { from: 'f5', to: 'e3', brush: 'red' },
          { from: 'f5', to: 'd4', brush: 'green' },
        ],
        visualSquares: [
          { square: 'f5', brush: 'green' },
          { square: 'e3', brush: 'red' },
        ],
      },
      23: {
        narracion:
          '12...Dc7 suma una tercera presión contra e5 y se coloca en la columna c lista para coordinarse con las torres. Mantienes al blanco atado a la defensa de su cuña.',
        realThreat: 'Ataca el peón avanzado de e5 junto con Cc6.',
        visualArrows: [{ from: 'c7', to: 'e5', brush: 'red' }],
        visualSquares: [
          { square: 'c7', brush: 'green' },
          { square: 'e5', brush: 'red' },
        ],
      },
      27: {
        narracion:
          '14...dxc4 acepta de buen grado la apertura del centro: evitas que el blanco gane espacio con c5 y abres la columna d para tus torres, dejando la casilla d5 disponible para tus caballos.',
        visualArrows: [
          { from: 'f5', to: 'd4', brush: 'blue' },
          { from: 'c6', to: 'd4', brush: 'blue' },
        ],
        visualSquares: [{ square: 'c4', brush: 'yellow' }],
      },
      29: {
        narracion:
          '15...O-O culmina el Sistema Short con igualdad absoluta: tu rey queda blindado detrás de f7-g7-h7 con el caballo guardián en f5 impidiendo cualquier ofensiva blanca, y ...Tfd8 entra con tiempo en la columna d.',
        visualArrows: [
          { from: 'f8', to: 'd8', brush: 'green' },
          { from: 'f5', to: 'd4', brush: 'blue' },
        ],
        visualSquares: [{ square: 'g8', brush: 'green' }],
        zoneSquares: [
          { square: 'f5', tone: 'green' },
          { square: 'g8', tone: 'green' },
          { square: 'd8', tone: 'blue' },
        ],
      },
    },
    planVisuals: {
      structureZones: [
        { square: 'e5', tone: 'yellow' },
        { square: 'e6', tone: 'green' },
        { square: 'f5', tone: 'green' },
        { square: 'd4', tone: 'blue' },
        { square: 'd5', tone: 'blue' },
      ],
      structureHighlights: [
        { square: 'f5', brush: 'green' },
        { square: 'e5', brush: 'yellow' },
      ],
      structureArrows: [
        { from: 'c7', to: 'e5', brush: 'red' },
        { from: 'c6', to: 'e5', brush: 'red' },
      ],
      whiteArrows: [
        { from: 'c4', to: 'd3', brush: 'blue' },
        { from: 'c1', to: 'c6', brush: 'red' },
        { from: 'd1', to: 'e2', brush: 'blue' },
      ],
      whiteHighlights: [{ square: 'c6', brush: 'red' }],
      whiteZones: [
        { square: 'c4', tone: 'blue' },
        { square: 'e5', tone: 'yellow' },
      ],
      blackArrows: [
        { from: 'f8', to: 'd8', brush: 'green' },
        { from: 'a8', to: 'c8', brush: 'green' },
        { from: 'f5', to: 'd4', brush: 'blue' },
      ],
      blackHighlights: [
        { square: 'f5', brush: 'green' },
        { square: 'd4', brush: 'blue' },
      ],
      blackZones: [
        { square: 'd8', tone: 'green' },
        { square: 'c8', tone: 'green' },
        { square: 'f5', tone: 'green' },
      ],
      linkedPawnStructureLabel: 'Cuña blanca aislada en e5 con columna d abierta',
      rememberSummary:
        'Contra el Sistema Short saca 3...Af5, rompe la base con 5...c5, recicla el caballo vía ...Ce7, cambia el alfil en f3 desde e4 e instala tu caballo estrella en f5.',
    },
  },

  // -------------------------------------------------------------------------
  // 1.4 Ataque Panov-Botvinnik — Línea Principal (ck-panov-botvinnik)
  // 0:e4 1:c6 2:d4 3:d5 4:exd5 5:cxd5 6:c4 7:Nf6 8:Nc3 9:Nc6 10:Bg5 11:e6
  // 12:Nf3 13:Be7 14:c5 15:O-O 16:Bb5 17:Ne4 18:Bxe7 19:Qxe7 20:Rc1 21:Bd7
  // 22:O-O 23:Nxc3 24:Rxc3 25:b6 26:Bxc6 27:Bxc6 28:Ne5 29:Rfc8
  // FINAL: r1r3k1/p3qppp/1pb1p3/2PpN3/3P4/2R5/PP3PPP/3Q1RK1 w - - 2 16
  // -------------------------------------------------------------------------
  'ck-panov-botvinnik': {
    plies: {
      6: {
        narracion:
          '4.c4 lanza el Ataque Panov-Botvinnik: las Blancas aceptan un futuro peón de dama aislado o empujan c5 para evitar una Variante del Cambio tranquila y someter d5 a presión inmediata.',
        realThreat: 'Presiona d5 y amenaza cxd5 o avanzar c5 ganando espacio.',
        visualArrows: [
          { from: 'c4', to: 'd5', brush: 'red' },
          { from: 'c4', to: 'c5', brush: 'blue' },
        ],
        visualSquares: [
          { square: 'c4', brush: 'yellow' },
          { square: 'd5', brush: 'red' },
        ],
      },
      7: {
        narracion:
          '4...Cf6 desarrolla protegiendo d5 con pieza. Evitas capturar ...dxc4 tan pronto para no regalar el centro e4-d4 y el desarrollo gratuito Axc4 al blanco.',
        visualArrows: [{ from: 'f6', to: 'd5', brush: 'green' }],
        visualSquares: [{ square: 'f6', brush: 'green' }],
        sidelines: [
          {
            id: 'ck-panov-avoid-dxc4',
            kind: 'trap_avoid',
            title: 'Error de orden: 4...dxc4? 5.Axc4 activa gratis al alfil blanco',
            deviator: 'b',
            triggerSan: 'dxc4',
            replacesMainPly: true,
            verdict: 'imprecisa',
            whyTempting:
              'Aislar el peón de d4 en la jugada cuatro parece muy goloso, pero desarrollas al alfil blanco de f1 en un solo tiempo mirando a f7.',
            steps: [
              {
                san: 'Bxc4',
                explanation:
                  '5.Axc4 desarrolla con total fluidez y apunta ya a f7 mientras tus piezas menores siguen en casa.',
                arrows: [{ from: 'c4', to: 'f7', brush: 'red' }],
                highlightSquares: [{ square: 'c4', brush: 'green' }],
              },
              {
                san: 'Nf6',
                explanation:
                  'Ahora desarrollas el caballo, pero el blanco ya prepara Cf3, O-O y Db3 con fuerte iniciativa.',
                arrows: [{ from: 'f6', to: 'd5', brush: 'yellow' }],
                highlightSquares: [{ square: 'f6', brush: 'yellow' }],
              },
              {
                san: 'Nf3',
                explanation:
                  '6.Cf3 consolida d4 y deja lista Db3 o Ce5 atacando f7 antes de que puedas enrocar.',
                arrows: [
                  { from: 'f3', to: 'e5', brush: 'blue' },
                  { from: 'd1', to: 'b3', brush: 'blue' },
                ],
                highlightSquares: [{ square: 'f3', brush: 'green' }],
              },
            ],
            memoryRule:
              'En el Panov, desarrolla primero ...Cf6 y ...Cc6; solo captura en c4 cuando el alfil blanco haya movido o cuando convenga tácticamente.',
          },
        ],
      },
      11: {
        narracion:
          '6...e6! es la respuesta más sólida contra la clavada 6.Ag5: refuerzas d5 con peón y preparas ...Ae7 para desclavar. Aunque el alfil de c8 queda temporalmente atrás, cobrará vida por d7-c6 tras ...b6.',
        visualArrows: [
          { from: 'e6', to: 'd5', brush: 'green' },
          { from: 'f8', to: 'e7', brush: 'blue' },
        ],
        visualSquares: [
          { square: 'e6', brush: 'green' },
          { square: 'd5', brush: 'green' },
        ],
        sidelines: [
          {
            id: 'ck-panov-rival-cxd5',
            kind: 'rival_alt',
            title: 'Desvío rival: si 7.cxd5 exd5, pasas a la batalla clásica del peón aislado',
            deviator: 'w',
            triggerSan: 'cxd5',
            replacesMainPly: false,
            verdict: 'buena',
            whyTempting:
              'Muchos rivales cambian en d5 buscando doblar peones en f6 o entrar en un duelo abierto de piezas.',
            steps: [
              {
                san: 'exd5',
                explanation:
                  'Recapturas abriendo la diagonal de tu alfil de c8 y la columna e: ahora tu alfil de casillas claras ya no tiene ningún problema.',
                arrows: [
                  { from: 'c8', to: 'f5', brush: 'green' },
                  { from: 'f8', to: 'e7', brush: 'blue' },
                ],
                highlightSquares: [{ square: 'd5', brush: 'green' }],
              },
              {
                san: 'Nf3',
                explanation:
                  'El blanco desarrolla con naturalidad y prepara Ab5 o Ae2.',
                arrows: [{ from: 'f3', to: 'e5', brush: 'yellow' }],
                highlightSquares: [{ square: 'f3', brush: 'yellow' }],
              },
              {
                san: 'Be7',
                explanation:
                  'Desclavas el caballo, preparas ...O-O y tendrás un juego libre de piezas contra el centro blanco.',
                arrows: [{ from: 'e7', to: 'f6', brush: 'green' }],
                highlightSquares: [{ square: 'e7', brush: 'green' }],
              },
            ],
            memoryRule:
              'Si el blanco cambia cxd5 tras 6...e6, retoma ...exd5 liberando al instante el alfil de c8.',
          },
        ],
      },
      14: {
        narracion:
          '8.c5 cierra el ala de dama para fijar una mayoría 3 contra 2 y comprimir tu posición. No debes quedarte pasivo: tu antídoto serán dos jugadas exactas, simplificar con ...Ce4 y minar c5 con ...b6.',
        visualArrows: [
          { from: 'c5', to: 'b6', brush: 'red' },
          { from: 'b7', to: 'b6', brush: 'blue' },
        ],
        visualSquares: [{ square: 'c5', brush: 'yellow' }],
      },
      17: {
        narracion:
          '9...Ce4! aplica una regla estratégica de oro: cuando el rival tiene más espacio (c5), cambiar piezas menores quita oxígeno a su presión y despeja casillas para tus propias piezas.',
        realThreat: 'Ataca al alfil blanco de g5 y busca simplificaciones favorables.',
        visualArrows: [
          { from: 'e4', to: 'g5', brush: 'red' },
          { from: 'e4', to: 'c3', brush: 'red' },
        ],
        visualSquares: [{ square: 'e4', brush: 'green' }],
      },
      21: {
        narracion:
          '11...Ad7 rompe la clavada de Ab5, conecta tus torres y prepara el reciclaje del alfil a c6 una vez que golpees con ...b6.',
        visualArrows: [
          { from: 'd7', to: 'c6', brush: 'blue' },
          { from: 'd7', to: 'b5', brush: 'green' },
        ],
        visualSquares: [{ square: 'd7', brush: 'green' }],
      },
      25: {
        narracion:
          '13...b6! es la ruptura obligatoria contra el Panov cerrado: ataca la cuña de c5 antes de que las Blancas doblen torres en c y te asfixien en el flanco de dama.',
        realThreat: 'Amenaza 14...bxc5 demoliendo la cuña blanca y abriendo líneas.',
        visualArrows: [{ from: 'b6', to: 'c5', brush: 'red' }],
        visualSquares: [
          { square: 'b6', brush: 'green' },
          { square: 'c5', brush: 'red' },
        ],
      },
      27: {
        narracion:
          '14...Axc6 transforma tu antiguo alfil encerrado en una pieza activa sobre la gran diagonal a8-h1, defendiendo b7 y mirando de reojo hacia el flanco de rey blanco.',
        visualArrows: [
          { from: 'c6', to: 'b5', brush: 'blue' },
          { from: 'c6', to: 'd5', brush: 'green' },
        ],
        visualSquares: [{ square: 'c6', brush: 'green' }],
      },
      29: {
        narracion:
          '15...Tfc8 defiende el alfil de c6, opone tu torre a la columna c y deja lista la ruptura ...bxc5 o la maniobra ...Ae8 seguido de ...f6 para desalojar el caballo blanco de e5.',
        visualArrows: [
          { from: 'c8', to: 'c6', brush: 'green' },
          { from: 'b6', to: 'c5', brush: 'blue' },
          { from: 'f7', to: 'f6', brush: 'blue' },
        ],
        visualSquares: [{ square: 'c8', brush: 'green' }],
        zoneSquares: [
          { square: 'c6', tone: 'green' },
          { square: 'c5', tone: 'yellow' },
          { square: 'e5', tone: 'red' },
        ],
      },
    },
    planVisuals: {
      structureZones: [
        { square: 'c5', tone: 'yellow' },
        { square: 'd4', tone: 'yellow' },
        { square: 'd5', tone: 'green' },
        { square: 'b6', tone: 'green' },
        { square: 'e5', tone: 'red' },
      ],
      structureHighlights: [
        { square: 'c5', brush: 'yellow' },
        { square: 'e5', brush: 'red' },
      ],
      structureArrows: [
        { from: 'b6', to: 'c5', brush: 'green' },
        { from: 'e5', to: 'c6', brush: 'red' },
      ],
      whiteArrows: [
        { from: 'e5', to: 'c6', brush: 'red' },
        { from: 'd1', to: 'c2', brush: 'blue' },
        { from: 'f1', to: 'c1', brush: 'blue' },
      ],
      whiteHighlights: [
        { square: 'e5', brush: 'red' },
        { square: 'c6', brush: 'red' },
      ],
      whiteZones: [
        { square: 'c5', tone: 'yellow' },
        { square: 'e5', tone: 'red' },
      ],
      blackArrows: [
        { from: 'b6', to: 'c5', brush: 'green' },
        { from: 'c8', to: 'c6', brush: 'green' },
        { from: 'f7', to: 'f6', brush: 'blue' },
      ],
      blackHighlights: [
        { square: 'b6', brush: 'green' },
        { square: 'c6', brush: 'green' },
      ],
      blackZones: [
        { square: 'c8', tone: 'green' },
        { square: 'b6', tone: 'green' },
        { square: 'f6', tone: 'blue' },
      ],
      linkedPawnStructureLabel: 'Panov cerrado (c5-d4 vs b6-d5-e6)',
      rememberSummary:
        'Contra 8.c5 en el Panov no te quedes pasivo: enroca, cambia piezas con ...Ce4 y ...Cxc3, rompe la cuña con ...b6 y disputa la columna c con ...Tfc8.',
    },
  },

  // -------------------------------------------------------------------------
  // 1.5 Variante Clásica — Línea Principal Capablanca (ck-classical-capablanca)
  // 0:e4 1:c6 2:d4 3:d5 4:Nc3 5:dxe4 6:Nxe4 7:Bf5 8:Ng3 9:Bg6 10:h4 11:h6
  // 12:Nf3 13:Nd7 14:h5 15:Bh7 16:Bd3 17:Bxd3 18:Qxd3 19:e6 20:Bf4 21:Qa5+
  // 22:Bd2 23:Bb4 24:c3 25:Be7 26:c4 27:Qc7 28:O-O-O 29:Ngf6 30:Ne4 31:O-O
  // FINAL: r4rk1/ppqnbpp1/2p1pn1p/7P/2PPN3/3Q1N2/PP1B1PP1/2KR3R w - - 5 17
  // -------------------------------------------------------------------------
  'ck-classical-capablanca': {
    plies: {
      7: {
        narracion:
          '4...Af5 es el corazón clásico de Capablanca: sacas el alfil atacando el caballo centralizado de e4 con ganancia de tiempo para retirarlo luego a g6-h7 sin encerrarlo tras ...e6.',
        realThreat: 'Ataca al caballo blanco centralizado en e4.',
        visualArrows: [
          { from: 'f5', to: 'e4', brush: 'red' },
          { from: 'f5', to: 'g6', brush: 'blue' },
        ],
        visualSquares: [
          { square: 'f5', brush: 'green' },
          { square: 'e4', brush: 'red' },
        ],
      },
      11: {
        narracion:
          '6...h6! es profilaxis obligatoria ante 6.h4: abres el pasillo h7 para que tu alfil escape de h5 y controlas además la casilla g5. Olvidar esta jugada pierde el alfil en el acto.',
        visualArrows: [
          { from: 'g6', to: 'h7', brush: 'green' },
          { from: 'h6', to: 'g5', brush: 'blue' },
        ],
        visualSquares: [
          { square: 'h6', brush: 'green' },
          { square: 'h7', brush: 'blue' },
        ],
        sidelines: [
          {
            id: 'ck-classical-avoid-nd7-early',
            kind: 'trap_avoid',
            title: 'Trampa clásica: 6...Cd7? olvida ...h6 y pierde el alfil con 7.h5!',
            deviator: 'b',
            triggerSan: 'Nd7',
            replacesMainPly: true,
            verdict: 'trampa',
            whyTempting:
              'Desarrollar el caballo para frenar Ce5 es correcto una jugada después, pero en la jugada seis el peón h4 ya amenaza atrapar tu alfil de g6.',
            steps: [
              {
                san: 'h5',
                explanation:
                  '7.h5! encierra por completo al alfil de g6: h7 está cubierta por el peón y f5 por el caballo de g3.',
                arrows: [{ from: 'h5', to: 'g6', brush: 'red' }],
                highlightSquares: [
                  { square: 'h5', brush: 'green' },
                  { square: 'g6', brush: 'red' },
                ],
              },
              {
                san: 'Bf5',
                explanation:
                  'Solo queda entregarse en f5 o resignarse a perder pieza.',
                arrows: [{ from: 'g3', to: 'f5', brush: 'red' }],
                highlightSquares: [{ square: 'f5', brush: 'red' }],
              },
              {
                san: 'Nxf5',
                explanation:
                  '8.Cxf5 gana una pieza limpia si no hay ...Da5+; incluso tras 8...Da5+ 9.Ad2 Dxf5 el blanco tiene enorme ventaja de desarrollo y pareja de alfiles.',
                arrows: [{ from: 'f5', to: 'd6', brush: 'blue' }],
                highlightSquares: [{ square: 'f5', brush: 'green' }],
              },
            ],
            memoryRule:
              'Ante 6.h4 en la Clásica, responde SIEMPRE 6...h6 primero para crear el refugio h7.',
          },
        ],
      },
      13: {
        narracion:
          '7...Cd7! controla e5 antes de sacar el caballo de g8. Si jugaras 7...Cf6?, 8.Ce5! atacaría tu alfil de g6 doblando tus peones y arruinando la estructura de tu flanco de rey.',
        visualArrows: [
          { from: 'd7', to: 'e5', brush: 'green' },
          { from: 'g8', to: 'f6', brush: 'blue' },
        ],
        visualSquares: [
          { square: 'd7', brush: 'green' },
          { square: 'e5', brush: 'blue' },
        ],
        sidelines: [
          {
            id: 'ck-classical-avoid-nf6-early',
            kind: 'trap_avoid',
            title: 'Error típico: 7...Cf6? permite 8.Ce5! desmantelando el alfil de g6',
            deviator: 'b',
            triggerSan: 'Nf6',
            replacesMainPly: true,
            verdict: 'mala',
            whyTempting:
              'Sacar el caballo de rey parece natural, pero deja la casilla e5 sin vigilancia justo cuando tu alfil sigue en g6.',
            steps: [
              {
                san: 'Ne5',
                explanation:
                  '8.Ce5! ataca el alfil de g6 y amenaza Cxg6 rompiendo tu estructura de peones.',
                arrows: [{ from: 'e5', to: 'g6', brush: 'red' }],
                highlightSquares: [
                  { square: 'e5', brush: 'green' },
                  { square: 'g6', brush: 'red' },
                ],
              },
              {
                san: 'Bh7',
                explanation:
                  'El alfil huye a h7, pero el caballo de e5 se ha instalado como un coloso y el alfil blanco de d3 dominará la diagonal.',
                arrows: [{ from: 'f1', to: 'd3', brush: 'blue' }],
                highlightSquares: [{ square: 'h7', brush: 'yellow' }],
              },
              {
                san: 'Bd3',
                explanation:
                  '9.Ad3 fuerza el cambio de tu buen alfil mientras el caballo blanco en e5 presiona f7 y domina el centro.',
                arrows: [
                  { from: 'd3', to: 'h7', brush: 'red' },
                  { from: 'e5', to: 'f7', brush: 'red' },
                ],
                highlightSquares: [{ square: 'd3', brush: 'green' }],
              },
            ],
            memoryRule:
              'En la Clásica, tras 7.Cf3 juega 7...Cd7 (no 7...Cf6) para prohibir 8.Ce5.',
          },
        ],
      },
      17: {
        narracion:
          '9...Axd3 cambia tu alfil de casillas claras justo a tiempo: ya cumplió su misión y evitas que 10.Axh7 Txh7 descoloque tu torre. Ahora ...e6 no dejará ninguna pieza mala.',
        visualArrows: [
          { from: 'e7', to: 'e6', brush: 'green' },
          { from: 'd8', to: 'a5', brush: 'blue' },
        ],
        visualSquares: [{ square: 'd3', brush: 'yellow' }],
      },
      21: {
        narracion:
          '11...Da5+! es una intermedia táctica magistral: desvías al alfil blanco de su ideal casilla f4 (desde donde controlaba e5 y d6) obligándolo a retroceder a d2.',
        realThreat: 'Jaque al rey de e1 que descoloca al alfil de f4.',
        visualArrows: [
          { from: 'a5', to: 'e1', brush: 'red' },
          { from: 'f8', to: 'b4', brush: 'blue' },
        ],
        visualSquares: [
          { square: 'a5', brush: 'green' },
          { square: 'e1', brush: 'red' },
        ],
      },
      23: {
        narracion:
          '12...Ab4! clava al alfil de d2 y provoca 13.c3. Con ese truco obligas al blanco a gastar dos tiempos para hacer c3-c4 y además dejas un futuro punto de contacto contra su enroque largo.',
        visualArrows: [
          { from: 'b4', to: 'd2', brush: 'red' },
          { from: 'b4', to: 'e7', brush: 'blue' },
        ],
        visualSquares: [{ square: 'b4', brush: 'green' }],
      },
      27: {
        narracion:
          '14...Dc7 recoloca la dama fuera de los rayos X del alfil de d2 (tras 14.c4), controla e5 y apoya directamente la futura ruptura liberadora ...c5.',
        visualArrows: [
          { from: 'c7', to: 'e5', brush: 'green' },
          { from: 'c6', to: 'c5', brush: 'blue' },
        ],
        visualSquares: [{ square: 'c7', brush: 'green' }],
      },
      31: {
        narracion:
          '16...O-O entra en la lucha de enroques opuestos con excelente seguridad del rey: el peón blanco en h5 fija h6, sí, pero tus dos caballos en d7 y f6 junto a Ae7 blindan g7/h7 y te permiten golpear primero el enroque largo blanco con ...c5 o ...Tfd8.',
        visualArrows: [
          { from: 'c6', to: 'c5', brush: 'green' },
          { from: 'f8', to: 'd8', brush: 'blue' },
          { from: 'f6', to: 'e4', brush: 'yellow' },
        ],
        visualSquares: [{ square: 'g8', brush: 'green' }],
        zoneSquares: [
          { square: 'g8', tone: 'green' },
          { square: 'c5', tone: 'green' },
          { square: 'c1', tone: 'red' },
        ],
      },
    },
    planVisuals: {
      structureZones: [
        { square: 'c4', tone: 'yellow' },
        { square: 'd4', tone: 'yellow' },
        { square: 'h5', tone: 'red' },
        { square: 'c6', tone: 'green' },
        { square: 'e6', tone: 'green' },
        { square: 'h6', tone: 'blue' },
      ],
      structureHighlights: [
        { square: 'c5', brush: 'green' },
        { square: 'h5', brush: 'red' },
      ],
      structureArrows: [
        { from: 'c6', to: 'c5', brush: 'green' },
        { from: 'd4', to: 'd5', brush: 'yellow' },
      ],
      whiteArrows: [
        { from: 'g2', to: 'g4', brush: 'red' },
        { from: 'd2', to: 'c3', brush: 'blue' },
        { from: 'e4', to: 'f6', brush: 'red' },
      ],
      whiteHighlights: [
        { square: 'g4', brush: 'red' },
        { square: 'h6', brush: 'red' },
      ],
      whiteZones: [
        { square: 'g4', tone: 'red' },
        { square: 'h6', tone: 'red' },
        { square: 'c1', tone: 'blue' },
      ],
      blackArrows: [
        { from: 'c6', to: 'c5', brush: 'green' },
        { from: 'f8', to: 'd8', brush: 'green' },
        { from: 'f6', to: 'e4', brush: 'blue' },
      ],
      blackHighlights: [
        { square: 'c5', brush: 'green' },
        { square: 'c1', brush: 'red' },
      ],
      blackZones: [
        { square: 'c5', tone: 'green' },
        { square: 'd8', tone: 'blue' },
        { square: 'g8', tone: 'green' },
      ],
      linkedPawnStructureLabel: 'Enroques opuestos Clásica (c4-d4-h5 vs c6-e6-h6)',
      rememberSummary:
        'En la Clásica recuerda la secuencia exacta: 6...h6 (ante h4), 7...Cd7 (frenando Ce5), 9...Axd3, 11...Da5+ 12...Ab4 provocando c3, y tras 16...O-O contragolpea el centro con ...c5.',
    },
  },

  // -------------------------------------------------------------------------
  // 1.6 Variante del Avance — Botvinnik-Carls (ck-advance-c5)
  // 0:e4 1:c6 2:d4 3:d5 4:e5 5:c5 6:dxc5 7:e6 8:Nf3 9:Bxc5 10:Bd3 11:Nc6
  // 12:O-O 13:Nge7 14:c3 15:Ng6 16:Re1 17:O-O 18:b4 19:Be7 20:b5 21:Na5
  // 22:h4 23:Nxh4 24:Nxh4 25:Bxh4
  // FINAL: r1bq1rk1/pp3ppp/4p3/nP1pP3/7b/2PB4/P4PP1/RNBQR1K1 w - - 0 14
  // -------------------------------------------------------------------------
  'ck-advance-c5': {
    plies: {
      5: {
        narracion:
          '3...c5! es el arma moderna predilecta de Firouzja y Carlsen: en vez de sacar el alfil a f5 (donde el Ataque Tal 4.h4 complica la vida), golpeas de inmediato la base blanca d4 buscando juego abierto y dinámico.',
        realThreat: 'Ataca d4 y amenaza ...cxd4 o presionar e5 con desarrollo ultrarrápido.',
        visualArrows: [
          { from: 'c5', to: 'd4', brush: 'red' },
          { from: 'b8', to: 'c6', brush: 'blue' },
        ],
        visualSquares: [
          { square: 'c5', brush: 'green' },
          { square: 'd4', brush: 'red' },
        ],
        sidelines: [
          {
            id: 'ck-advc5-rival-c3',
            kind: 'rival_alt',
            title: 'Desvío rival: contra 4.c3 las Negras igualan fácil con 4...Cc6 y 5...Ag4',
            deviator: 'w',
            triggerSan: 'c3',
            replacesMainPly: false,
            verdict: 'buena',
            whyTempting:
              'Sostener la cadena con 4.c3 es la jugada más frecuente en el club, intentando volver a una Francesa del Avance normal.',
            steps: [
              {
                san: 'Nc6',
                explanation:
                  'Aumentas la presión sobre d4 sin haber cerrado todavía la diagonal de tu alfil de c8.',
                arrows: [{ from: 'c6', to: 'd4', brush: 'red' }],
                highlightSquares: [{ square: 'c6', brush: 'green' }],
              },
              {
                san: 'Nf3',
                explanation:
                  'El blanco defiende d4 desarrollando su caballo de rey.',
                arrows: [{ from: 'f3', to: 'd4', brush: 'yellow' }],
                highlightSquares: [{ square: 'f3', brush: 'yellow' }],
              },
              {
                san: 'Bg4',
                explanation:
                  '¡Clave de 3...c5! Ahora sacas tu alfil fuera de la cadena clavando al defensor de d4 antes de jugar ...e6.',
                arrows: [{ from: 'g4', to: 'f3', brush: 'red' }],
                highlightSquares: [{ square: 'g4', brush: 'green' }],
              },
            ],
            memoryRule:
              'Si el blanco defiende d4 con 4.c3 tras 3...c5, juega 4...Cc6 y 5...Ag4 clavando al defensor del centro antes de cerrar con ...e6.',
          },
        ],
      },
      7: {
        narracion:
          '4...e6 abre la diagonal del alfil de f8 para recuperar c5 en un solo tiempo y protege f7 y d5. No importa que el alfil de c8 quede momentáneamente detrás: cobrará vida después vía d7 o b7 tras romper e5.',
        visualArrows: [
          { from: 'f8', to: 'c5', brush: 'green' },
          { from: 'e6', to: 'd5', brush: 'green' },
        ],
        visualSquares: [{ square: 'e6', brush: 'green' }],
      },
      9: {
        narracion:
          '5...Axc5 recupera el peón con ganancia de actividad: el alfil domina la diagonal a7-g1 mirando f2 y deja lista la rápida movilización ...Cc6 y ...Ce7-g6 contra e5.',
        visualArrows: [
          { from: 'c5', to: 'f2', brush: 'green' },
          { from: 'b8', to: 'c6', brush: 'blue' },
        ],
        visualSquares: [{ square: 'c5', brush: 'green' }],
      },
      13: {
        narracion:
          '7...Cge7! elige la casilla e7 (en vez de h6) para saltar a g6 y acumular doble presión junto a Cc6 sobre el peón aislado blanco de e5.',
        visualArrows: [
          { from: 'e7', to: 'g6', brush: 'green' },
          { from: 'c6', to: 'e5', brush: 'red' },
        ],
        visualSquares: [
          { square: 'e7', brush: 'green' },
          { square: 'g6', brush: 'blue' },
        ],
      },
      15: {
        narracion:
          '8...Cg6 coloca el caballo mirando e5 y f4 a la vez, obligando a las Blancas a invertir 9.Te1 para defender su cuña central.',
        realThreat: 'Ataca directamente el peón blanco de e5 junto con Cc6.',
        visualArrows: [
          { from: 'g6', to: 'e5', brush: 'red' },
          { from: 'c6', to: 'e5', brush: 'red' },
        ],
        visualSquares: [
          { square: 'g6', brush: 'green' },
          { square: 'e5', brush: 'red' },
        ],
      },
      19: {
        narracion:
          '10...Ae7 se retira con tranquilidad evitando b5 con doble ganancia de tiempo y dejando al alfil protegiendo f6 y g5 frente a posibles ataques blancos en el flanco de rey.',
        visualArrows: [
          { from: 'e7', to: 'h4', brush: 'blue' },
          { from: 'f7', to: 'f6', brush: 'blue' },
        ],
        visualSquares: [{ square: 'e7', brush: 'green' }],
      },
      21: {
        narracion:
          '11...Ca5 esquiva el avance b5 y prepara saltar a la fuerte casilla c4 bloqueando el flanco de dama blanco. Además mantiene la diagonal b7-g2 y la casilla b3 bajo control.',
        visualArrows: [
          { from: 'a5', to: 'c4', brush: 'green' },
          { from: 'c8', to: 'd7', brush: 'blue' },
        ],
        visualSquares: [
          { square: 'a5', brush: 'green' },
          { square: 'c4', brush: 'blue' },
        ],
      },
      23: {
        narracion:
          '12...Cxh4! acepta con cálculo frío el sacrificio del peón h4: como el caballo de f3 defiende h4 y el alfil de e7 mira h4, no hay mate en h7 tras el cambio y te quedas con un peón sano y contrajuego sobre f2.',
        realThreat: 'Gana el peón de h4 y fuerza el cambio de caballos.',
        visualArrows: [
          { from: 'h4', to: 'f3', brush: 'red' },
          { from: 'e7', to: 'h4', brush: 'green' },
        ],
        visualSquares: [{ square: 'h4', brush: 'green' }],
        sidelines: [
          {
            id: 'ck-advc5-avoid-f6-early',
            kind: 'trap_avoid',
            title: 'Cuidado con la prisa: 12...f6? deja vulnerable g6 y el enroque tras 13.h5!',
            deviator: 'b',
            triggerSan: 'f6',
            replacesMainPly: true,
            verdict: 'imprecisa',
            whyTempting:
              'Romper e5 con ...f6 es una idea temática, pero dejar que h4 avance a h5 con ganancia de tiempo abre brechas delante de tu rey.',
            steps: [
              {
                san: 'h5',
                explanation:
                  '13.h5! expulsa al caballo defensor de g6 con tiempo y debilita e6 y las casillas claras del enroque.',
                arrows: [{ from: 'h5', to: 'g6', brush: 'red' }],
                highlightSquares: [
                  { square: 'h5', brush: 'green' },
                  { square: 'g6', brush: 'red' },
                ],
              },
              {
                san: 'Ngxe5',
                explanation:
                  'Si tomas en e5, el blanco captura y el rey negro queda desnudo en las diagonales.',
                arrows: [{ from: 'f3', to: 'e5', brush: 'red' }],
                highlightSquares: [{ square: 'e5', brush: 'yellow' }],
              },
              {
                san: 'Nxe5',
                explanation:
                  '14.Cxe5 fxe5 15.Txe5 y las piezas blancas invaden el flanco de rey con un peón de h5 que paraliza el enroque.',
                arrows: [{ from: 'e5', to: 'g6', brush: 'red' }],
                highlightSquares: [{ square: 'e5', brush: 'green' }],
              },
            ],
            memoryRule:
              'Cuando el blanco lance 12.h4 en la Botvinnik-Carls, captura 12...Cxh4! con valentía en lugar de dejarle empujar h5.',
          },
        ],
      },
      25: {
        narracion:
          '13...Axh4 asegura tu ventaja material temporal mientras f7 queda firme y tu rey en g8 no corre peligro real si respondes a Dh5 con ...g6 (el blanco ya no tiene caballo en f3 para rematar el ataque).',
        visualArrows: [
          { from: 'h4', to: 'f2', brush: 'red' },
          { from: 'a5', to: 'c4', brush: 'blue' },
          { from: 'f7', to: 'f6', brush: 'blue' },
        ],
        visualSquares: [{ square: 'h4', brush: 'green' }],
        zoneSquares: [
          { square: 'f2', tone: 'red' },
          { square: 'c4', tone: 'green' },
          { square: 'g8', tone: 'green' },
        ],
      },
    },
    planVisuals: {
      structureZones: [
        { square: 'e5', tone: 'yellow' },
        { square: 'b5', tone: 'yellow' },
        { square: 'd5', tone: 'green' },
        { square: 'e6', tone: 'green' },
        { square: 'c4', tone: 'blue' },
      ],
      structureHighlights: [
        { square: 'e5', brush: 'yellow' },
        { square: 'c4', brush: 'green' },
      ],
      structureArrows: [
        { from: 'a5', to: 'c4', brush: 'green' },
        { from: 'd3', to: 'h7', brush: 'red' },
      ],
      whiteArrows: [
        { from: 'd1', to: 'h5', brush: 'red' },
        { from: 'd3', to: 'h7', brush: 'red' },
        { from: 'c1', to: 'a3', brush: 'blue' },
      ],
      whiteHighlights: [{ square: 'h7', brush: 'red' }],
      whiteZones: [
        { square: 'h5', tone: 'red' },
        { square: 'h7', tone: 'red' },
      ],
      blackArrows: [
        { from: 'a5', to: 'c4', brush: 'green' },
        { from: 'f7', to: 'f6', brush: 'green' },
        { from: 'c8', to: 'd7', brush: 'blue' },
      ],
      blackHighlights: [
        { square: 'c4', brush: 'green' },
        { square: 'f6', brush: 'green' },
      ],
      blackZones: [
        { square: 'c4', tone: 'green' },
        { square: 'f6', tone: 'blue' },
        { square: 'g8', tone: 'green' },
      ],
      linkedPawnStructureLabel: 'Avance abierto Botvinnik-Carls (cuña e5 bajo ataque)',
      rememberSummary:
        'Contra 3.e5, el moderno 3...c5! dinamita el centro desde el inicio: recupera con ...Axc5, presiona e5 con ...Cc6 y ...Ce7-g6, acepta 12...Cxh4! y bloquea el ala de dama desde c4.',
    },
  },

  // -------------------------------------------------------------------------
  // 1.7 Variante Karpov / Smyslov (ck-karpov-smyslov)
  // 0:e4 1:c6 2:d4 3:d5 4:Nc3 5:dxe4 6:Nxe4 7:Nd7 8:Ng5 9:Ngf6 10:Bd3 11:e6
  // 12:N1f3 13:Bd6 14:Qe2 15:h6 16:Ne4 17:Nxe4 18:Qxe4 19:c5 20:Be3 21:Qa5+
  // 22:c3 23:Nf6 24:Qh4 25:cxd4
  // FINAL: r1b1k2r/pp3pp1/3bpn1p/q7/3p3Q/2PBBN2/PP3PPP/R3K2R w KQkq - 0 14
  // -------------------------------------------------------------------------
  'ck-karpov-smyslov': {
    plies: {
      7: {
        narracion:
          '4...Cd7! es el sello de Anatoly Karpov: preparas ...Cgf6 para que, si el blanco cambia en f6, puedas recapturar con el otro caballo manteniendo tu estructura totalmente virgen.',
        visualArrows: [
          { from: 'g8', to: 'f6', brush: 'green' },
          { from: 'd7', to: 'f6', brush: 'blue' },
        ],
        visualSquares: [{ square: 'd7', brush: 'green' }],
      },
      8: {
        narracion:
          '5.Cg5 es la prueba crítica de la Variante Karpov: el caballo apunta al vulnerable punto f7 (y e6) intentando provocar debilidades antes de que completes tu desarrollo.',
        realThreat: 'Vigila f7 y prepara sacrificios sobre e6 si las Negras no desarrollan con precisión.',
        visualArrows: [
          { from: 'g5', to: 'f7', brush: 'red' },
          { from: 'g5', to: 'e6', brush: 'yellow' },
        ],
        visualSquares: [
          { square: 'g5', brush: 'yellow' },
          { square: 'f7', brush: 'red' },
        ],
        sidelines: [
          {
            id: 'ck-karpov-trap-smothered',
            kind: 'trap_avoid',
            title: 'Celada mortal de la Karpov: tras 5.De2, ¡5...Cgf6?? recibe 6.Cd6#!',
            deviator: 'w',
            triggerSan: 'Qe2',
            replacesMainPly: true,
            verdict: 'trampa',
            whyTempting:
              'Muchísimos rivales juegan 5.De2 esperando que desarrolles automáticamente el caballo de g8 a f6... pero la dama en e2 clava el peón de e7 contra tu rey.',
            steps: [
              {
                san: 'Ngf6',
                explanation:
                  '¡El error más famoso de la Caro-Kann! Desarrollas el caballo equivocado dejando al rey sin escape en d7 y el peón de e7 clavado.',
                arrows: [{ from: 'e2', to: 'e8', brush: 'red' }],
                highlightSquares: [
                  { square: 'd6', brush: 'red' },
                  { square: 'e7', brush: 'red' },
                ],
              },
              {
                san: 'Nd6#',
                explanation:
                  '¡Mate ahogado en la jugada 6! El peón e7 no puede comer por la clavada de De2. La jugada correcta era 5...Cdf6! (o 5...e6) dejando libre d7.',
                arrows: [{ from: 'd6', to: 'e8', brush: 'red' }],
                highlightSquares: [
                  { square: 'd6', brush: 'green' },
                  { square: 'e8', brush: 'red' },
                ],
              },
            ],
            memoryRule:
              'Contra 4...Cd7 5.De2, NUNCA juegues 5...Cgf6?? (6.Cd6# es mate ahogado): juega 5...Cdf6! o 5...e6.',
          },
        ],
      },
      9: {
        narracion:
          '5...Cgf6! ignora la provocación en g5 y cubre h7 y e4 con calma. Jamás caigas en la tentación de expulsar el caballo de inmediato con 5...h6?? porque 6.Ce6! atrapa tu dama.',
        visualArrows: [
          { from: 'f6', to: 'h7', brush: 'green' },
          { from: 'e7', to: 'e6', brush: 'blue' },
        ],
        visualSquares: [{ square: 'f6', brush: 'green' }],
        sidelines: [
          {
            id: 'ck-karpov-trap-h6',
            kind: 'trap_avoid',
            title: 'Trampa letal: 5...h6?? cae en el sacrificio 6.Ce6! cazando la dama',
            deviator: 'b',
            triggerSan: 'h6',
            replacesMainPly: true,
            verdict: 'trampa',
            whyTempting:
              'Echar al caballo intruso de g5 en el acto parece súper lógico, pero debilita mortalmente la casilla g6 y la diagonal e8-h5.',
            steps: [
              {
                san: 'Ne6',
                explanation:
                  '6.Ce6! ataca tu dama de d8 y no puede capturarse: si 6...fxe6?? sigue 7.Dh5+ g6 8.Dxg6#.',
                arrows: [
                  { from: 'e6', to: 'd8', brush: 'red' },
                  { from: 'd1', to: 'h5', brush: 'red' },
                ],
                highlightSquares: [
                  { square: 'e6', brush: 'green' },
                  { square: 'd8', brush: 'red' },
                ],
              },
              {
                san: 'Qa5+',
                explanation:
                  'La dama huye con jaque intentando salvarse, pero el caballo blanco ya paralizó toda la posición negra.',
                arrows: [{ from: 'a5', to: 'e1', brush: 'yellow' }],
                highlightSquares: [{ square: 'a5', brush: 'yellow' }],
              },
              {
                san: 'Bd2',
                explanation:
                  '7.Ad2 cubre el jaque ganando otro tiempo sobre la dama y manteniendo vivo Cxf8 o Cxg7+.',
                arrows: [{ from: 'd2', to: 'a5', brush: 'red' }],
                highlightSquares: [{ square: 'd2', brush: 'green' }],
              },
            ],
            memoryRule:
              'Contra 5.Cg5 en la Karpov, desarrolla primero 5...Cgf6 y 6...e6; solo juega ...h6 cuando ya tengas f6, e6 y Ad6 cubriendo h5 y g6.',
          },
        ],
      },
      13: {
        narracion:
          '7...Ad6 coloca el alfil mirando h2 y e5, y prepara ...h6 ahora que g6 y h5 están bajo control (el caballo de f6 cubre h5 y e6 cierra el paso).',
        visualArrows: [
          { from: 'd6', to: 'h2', brush: 'green' },
          { from: 'h7', to: 'h6', brush: 'blue' },
        ],
        visualSquares: [{ square: 'd6', brush: 'green' }],
      },
      15: {
        narracion:
          '8...h6! ahora sí llega en el momento perfecto: como 8.De2 apunta sobre e6, expulsas al caballo de g5 de una vez por todas sin temor a sacrificios (si 9.Cxe6 fxe6 10.Dxe6+ De7 clavas y cambias damas salvando todo).',
        realThreat: 'Expulsa al caballo blanco de g5.',
        visualArrows: [{ from: 'h6', to: 'g5', brush: 'red' }],
        visualSquares: [
          { square: 'h6', brush: 'green' },
          { square: 'g5', brush: 'red' },
        ],
      },
      19: {
        narracion:
          '10...c5! es la ruptura liberadora de Karpov: apenas las Blancas cambian caballos y llevan su dama a e4, golpeas d4 para abrir la gran diagonal al alfil de c8 y quitar estabilidad al centro blanco.',
        realThreat: 'Ataca d4 y prepara ...Da5+ o ...cxd4 abriendo líneas.',
        visualArrows: [
          { from: 'c5', to: 'd4', brush: 'red' },
          { from: 'd8', to: 'a5', brush: 'blue' },
        ],
        visualSquares: [
          { square: 'c5', brush: 'green' },
          { square: 'd4', brush: 'red' },
        ],
      },
      21: {
        narracion:
          '11...Da5+! provoca 12.c3 (restringiendo la movilidad del centro blanco y quitando c3 a sus piezas) mientras activa la dama antes de enrocar.',
        realThreat: 'Jaque al rey blanco forzando c3 o Ad2.',
        visualArrows: [{ from: 'a5', to: 'e1', brush: 'red' }],
        visualSquares: [{ square: 'a5', brush: 'green' }],
      },
      25: {
        narracion:
          '13...cxd4 liquida el centro en condiciones óptimas: tras 14.Axd4 o 14.Cxd4, las Negras enrocan (...O-O), completan ...Ad7/...Tc8 y disfrutan de una estructura sin grietas y un rey totalmente seguro.',
        visualArrows: [
          { from: 'e8', to: 'g8', brush: 'green' },
          { from: 'c8', to: 'd7', brush: 'blue' },
          { from: 'd4', to: 'c3', brush: 'red' },
        ],
        visualSquares: [{ square: 'd4', brush: 'green' }],
        zoneSquares: [
          { square: 'g8', tone: 'green' },
          { square: 'd7', tone: 'blue' },
        ],
      },
    },
    planVisuals: {
      structureZones: [
        { square: 'c3', tone: 'yellow' },
        { square: 'd4', tone: 'green' },
        { square: 'e6', tone: 'green' },
        { square: 'g8', tone: 'blue' },
      ],
      structureHighlights: [
        { square: 'd4', brush: 'green' },
        { square: 'e6', brush: 'green' },
      ],
      structureArrows: [
        { from: 'e3', to: 'd4', brush: 'yellow' },
        { from: 'f3', to: 'd4', brush: 'yellow' },
      ],
      whiteArrows: [
        { from: 'e3', to: 'd4', brush: 'blue' },
        { from: 'e1', to: 'g1', brush: 'blue' },
        { from: 'h4', to: 'd4', brush: 'red' },
      ],
      whiteHighlights: [{ square: 'd4', brush: 'yellow' }],
      whiteZones: [
        { square: 'd4', tone: 'yellow' },
        { square: 'g1', tone: 'blue' },
      ],
      blackArrows: [
        { from: 'e8', to: 'g8', brush: 'green' },
        { from: 'c8', to: 'd7', brush: 'green' },
        { from: 'f6', to: 'd5', brush: 'blue' },
      ],
      blackHighlights: [
        { square: 'd7', brush: 'green' },
        { square: 'g8', brush: 'green' },
      ],
      blackZones: [
        { square: 'g8', tone: 'green' },
        { square: 'd7', tone: 'blue' },
        { square: 'c8', tone: 'blue' },
      ],
      linkedPawnStructureLabel: 'Estructura Karpov sana tras ruptura ...c5-cxd4',
      rememberSummary:
        'En la Karpov recuerda los dos peligros mortales: contra 5.De2 juega 5...Cdf6 (nunca ...Cgf6?? por Cd6#), y contra 5.Cg5 desarrolla primero 5...Cgf6 y 6...e6 antes de jugar ...h6 y romper con ...c5.',
    },
  },

  // -------------------------------------------------------------------------
  // 1.8 Variante Tartakower / Korchnoi (ck-tartakower)
  // 0:e4 1:c6 2:d4 3:d5 4:Nc3 5:dxe4 6:Nxe4 7:Nf6 8:Nxf6+ 9:exf6 10:c3 11:Bd6
  // 12:Bd3 13:O-O 14:Qc2 15:Re8+ 16:Ne2 17:h5 18:Be3 19:Nd7 20:O-O-O 21:Nf8
  // 22:Kb1 23:Be6 24:c4 25:Rc8 26:Nc3 27:Qa5 28:h3 29:b5
  // FINAL: 2r1rnk1/p4pp1/2pbbp2/qp5p/2PP4/2NBB2P/PPQ2PP1/1K1R3R w - - 0 16
  // -------------------------------------------------------------------------
  'ck-tartakower': {
    plies: {
      7: {
        narracion:
          '4...Cf6! entra en el sistema Tartakower/Korchnoi, la elección estrella de la élite actual: desafías de inmediato al caballo de e4, dispuesto a aceptar peones doblados a cambio de una enorme ventaja de actividad y seguridad del rey.',
        realThreat: 'Ataca al caballo centralizado de e4.',
        visualArrows: [{ from: 'f6', to: 'e4', brush: 'red' }],
        visualSquares: [{ square: 'f6', brush: 'green' }],
      },
      9: {
        narracion:
          '5...exf6! parece feo a primera vista, pero es un trueque magistral: abres la columna e para ...Te8+, activas ambos alfiles sin ningún bloqueo y, clave en seguridad del rey, los peones en f6-f7-g7-h7 crean un escudo aún más denso que impide que las Blancas abran columnas fácilmente.',
        visualArrows: [
          { from: 'f8', to: 'd6', brush: 'green' },
          { from: 'c8', to: 'e6', brush: 'blue' },
        ],
        visualSquares: [{ square: 'f6', brush: 'green' }],
        zoneSquares: [
          { square: 'e8', tone: 'blue' },
          { square: 'f6', tone: 'green' },
          { square: 'g7', tone: 'green' },
        ],
        sidelines: [
          {
            id: 'ck-tartakower-rival-gxf6',
            kind: 'rival_alt',
            title: 'Alternativa Bronstein-Larsen: 5...gxf6 abre la columna g pero deja al rey sin refugio corto',
            deviator: 'b',
            triggerSan: 'gxf6',
            replacesMainPly: true,
            verdict: 'buena',
            whyTempting:
              'Capturar con el peón g abre la columna g para la torre y controla e5, creando un juego súper táctico.',
            steps: [
              {
                san: 'Nf3',
                explanation:
                  'Las Blancas desarrollan con calma sabiendo que el rey negro tendrá que refugiarse en el centro o enrocar largo.',
                arrows: [{ from: 'f3', to: 'd4', brush: 'blue' }],
                highlightSquares: [{ square: 'g8', brush: 'red' }],
              },
              {
                san: 'Bg4',
                explanation:
                  'Las Negras buscan actividad directa con ...Ag4, ...Dc7 y ...O-O-O.',
                arrows: [{ from: 'g4', to: 'f3', brush: 'red' }],
                highlightSquares: [{ square: 'g4', brush: 'green' }],
              },
              {
                san: 'Be2',
                explanation:
                  'El blanco enroca seguro y luchará contra un rey negro mucho más expuesto que en 5...exf6.',
                arrows: [{ from: 'e1', to: 'g1', brush: 'green' }],
                highlightSquares: [{ square: 'e2', brush: 'green' }],
              },
            ],
            memoryRule:
              '5...exf6 (Tartakower) da un rey ultra seguro y contrajuego claro; 5...gxf6 (Bronstein-Larsen) es mucho más arriesgado para tu rey.',
          },
        ],
      },
      15: {
        narracion:
          '8...Te8+! es una intermedia de gran precisión: antes de salvar el peón de h7 (atacado por Dc2+Ad3), metes la torre en la columna abierta con jaque obligando al caballo blanco a ir a la casilla menos natural e2.',
        realThreat: 'Jaque por la columna e que fuerza 9.Ce2.',
        visualArrows: [{ from: 'e8', to: 'e1', brush: 'red' }],
        visualSquares: [
          { square: 'e8', brush: 'green' },
          { square: 'e1', brush: 'red' },
        ],
      },
      17: {
        narracion:
          '9...h5! es la joya profiláctica popularizada por Carlsen: salvas el peón de h7 sin crear el peligroso gancho ...g6 (que debilitaría las casillas negras f6/h6 y daría objetivo a h4-h5) y frenas la expansión blanca g4.',
        visualArrows: [
          { from: 'h5', to: 'g4', brush: 'green' },
          { from: 'b8', to: 'd7', brush: 'blue' },
        ],
        visualSquares: [{ square: 'h5', brush: 'green' }],
        sidelines: [
          {
            id: 'ck-tartakower-avoid-g6',
            kind: 'trap_avoid',
            title: 'Error estructural: 9...g6? regala el punto de contacto h4-h5 al ataque blanco',
            deviator: 'b',
            triggerSan: 'g6',
            replacesMainPly: true,
            verdict: 'imprecisa',
            whyTempting:
              'Defender h7 bloqueando la diagonal b1-h7 parece el reflejo más natural, pero deja las casillas negras alrededor de tu rey sin peón y ofrece un gancho directo en g6.',
            steps: [
              {
                san: 'h4',
                explanation:
                  '10.h4! anuncia inmediatamente h5 para abrir la columna h contra tu rey enrocado.',
                arrows: [{ from: 'h4', to: 'h5', brush: 'red' }],
                highlightSquares: [
                  { square: 'h4', brush: 'green' },
                  { square: 'g6', brush: 'red' },
                ],
              },
              {
                san: 'Nd7',
                explanation:
                  'Aunque intentes reagrupar el caballo a f8, el ariete blanco ya llegó a la quinta fila.',
                arrows: [{ from: 'd7', to: 'f8', brush: 'yellow' }],
                highlightSquares: [{ square: 'd7', brush: 'yellow' }],
              },
              {
                san: 'h5',
                explanation:
                  '11.h5! crea una tensión muy desagradable en la columna h antes de que tu ataque en el flanco de dama ni siquiera haya empezado.',
                arrows: [{ from: 'h5', to: 'g6', brush: 'red' }],
                highlightSquares: [{ square: 'h5', brush: 'green' }],
              },
            ],
            memoryRule:
              'Ante la batería Dc2+Ad3 sobre h7 en la Tartakower, defiende con 8...Te8+ y 9...h5! (no 9...g6? que regala el gancho a h4-h5).',
          },
        ],
      },
      21: {
        narracion:
          '11...Cf8! completa el famoso búnker de la Tartakower: desde f8 el caballo vigila h7, g6 y e6, despeja la diagonal para ...Ae6 y convierte tu rey en g8 en una fortaleza casi imposible de asaltar, incluso en enroques opuestos.',
        visualArrows: [
          { from: 'f8', to: 'h7', brush: 'green' },
          { from: 'f8', to: 'g6', brush: 'green' },
          { from: 'c8', to: 'e6', brush: 'blue' },
        ],
        visualSquares: [
          { square: 'f8', brush: 'green' },
          { square: 'g8', brush: 'green' },
        ],
        zoneSquares: [
          { square: 'f8', tone: 'green' },
          { square: 'g7', tone: 'green' },
          { square: 'g8', tone: 'green' },
        ],
      },
      23: {
        narracion:
          '12...Ae6 saca tu última pieza menor apuntando directo hacia el enroque largo blanco en a2 y controlando d5 contra el avance c4-d5.',
        visualArrows: [
          { from: 'e6', to: 'a2', brush: 'red' },
          { from: 'e6', to: 'd5', brush: 'green' },
        ],
        visualSquares: [{ square: 'e6', brush: 'green' }],
      },
      25: {
        narracion:
          '13...Tc8 alinea tu torre con la dama blanca en c2 y apunta al peón avanzado de c4. El ataque en el flanco de dama toma velocidad.',
        visualArrows: [{ from: 'c8', to: 'c4', brush: 'red' }],
        visualSquares: [
          { square: 'c8', brush: 'green' },
          { square: 'c4', brush: 'red' },
        ],
      },
      27: {
        narracion:
          '14...Da5 suma la dama a la ofensiva sobre b1 y prepara el golpe de demolición ...b5 aprovechando que el rey blanco está justo en la columna b.',
        visualArrows: [
          { from: 'a5', to: 'b5', brush: 'green' },
          { from: 'b7', to: 'b5', brush: 'blue' },
        ],
        visualSquares: [{ square: 'a5', brush: 'green' }],
      },
      29: {
        narracion:
          '15...b5! abre las compuertas contra el rey de b1: con tu propio rey blindado por ...Cf8 y ...h5, ahora son las Blancas quienes sufren un ataque directo en las columnas b y c.',
        realThreat: 'Amenaza 16...bxc4 abriendo la columna b y atacando la estructura del enroque.',
        visualArrows: [
          { from: 'b5', to: 'c4', brush: 'red' },
          { from: 'c8', to: 'c4', brush: 'red' },
        ],
        visualSquares: [
          { square: 'b5', brush: 'green' },
          { square: 'b1', brush: 'red' },
        ],
        zoneSquares: [
          { square: 'b1', tone: 'red' },
          { square: 'b5', tone: 'green' },
          { square: 'c4', tone: 'red' },
        ],
      },
    },
    planVisuals: {
      structureZones: [
        { square: 'c4', tone: 'red' },
        { square: 'd4', tone: 'yellow' },
        { square: 'f6', tone: 'green' },
        { square: 'f7', tone: 'green' },
        { square: 'b5', tone: 'green' },
        { square: 'b1', tone: 'red' },
      ],
      structureHighlights: [
        { square: 'b5', brush: 'green' },
        { square: 'c4', brush: 'red' },
      ],
      structureArrows: [
        { from: 'b5', to: 'c4', brush: 'green' },
        { from: 'd4', to: 'd5', brush: 'yellow' },
      ],
      whiteArrows: [
        { from: 'd4', to: 'd5', brush: 'blue' },
        { from: 'c3', to: 'e4', brush: 'blue' },
        { from: 'g2', to: 'g4', brush: 'red' },
      ],
      whiteHighlights: [{ square: 'd5', brush: 'blue' }],
      whiteZones: [
        { square: 'd5', tone: 'blue' },
        { square: 'g4', tone: 'red' },
      ],
      blackArrows: [
        { from: 'b5', to: 'c4', brush: 'green' },
        { from: 'c8', to: 'c4', brush: 'green' },
        { from: 'e6', to: 'a2', brush: 'red' },
      ],
      blackHighlights: [
        { square: 'b1', brush: 'red' },
        { square: 'f8', brush: 'green' },
      ],
      blackZones: [
        { square: 'b1', tone: 'red' },
        { square: 'f8', tone: 'green' },
        { square: 'g8', tone: 'green' },
      ],
      linkedPawnStructureLabel: 'Tartakower (...exf6 y ataque ...b5 contra O-O-O)',
      rememberSummary:
        'En la Tartakower (4...Cf6 5.Cxf6+ exf6) mete la intermedia 8...Te8+, defiende h7 con 9...h5! (no ...g6), blinda tu rey con ...Cd7-f8 y destruye el enroque largo rival con ...Ae6, ...Tc8, ...Da5 y ...b5!.',
    },
  },

  // -------------------------------------------------------------------------
  // 1.9 Variante Fantasía (ck-fantasy)
  // 0:e4 1:c6 2:d4 3:d5 4:f3 5:dxe4 6:fxe4 7:e5 8:Nf3 9:Bg4 10:Bc4 11:Nd7
  // 12:O-O 13:Ngf6 14:c3 15:Bd6 16:Bg5 17:O-O 18:Nbd2 19:Qc7 20:Qe1 21:h6
  // 22:Bh4 23:Rae8 24:Kh1 25:Be6 26:Bxe6 27:Rxe6 28:a4 29:Rfe8
  // FINAL: 4r1k1/ppqn1pp1/2pbrn1p/4p3/P2PP2B/2P2N2/1P1N2PP/R3QR1K w - - 1 16
  // -------------------------------------------------------------------------
  'ck-fantasy': {
    plies: {
      4: {
        narracion:
          '3.f3 es la audaz Variante Fantasía: las Blancas sueñan con un centro masivo d4-e4 y la columna f abierta, pero pagan un precio inmediato en seguridad del rey al debilitar la diagonal e1-h4 y a7-g1.',
        visualArrows: [
          { from: 'f3', to: 'e4', brush: 'yellow' },
          { from: 'd8', to: 'h4', brush: 'red' },
        ],
        visualSquares: [
          { square: 'f3', brush: 'yellow' },
          { square: 'h4', brush: 'red' },
        ],
        zoneSquares: [
          { square: 'e1', tone: 'red' },
          { square: 'g3', tone: 'red' },
          { square: 'h4', tone: 'red' },
        ],
      },
      7: {
        narracion:
          '4...e5! es el golpe estrella que castiga 3.f3 antes de que el blanco se consolide: explotas la debilidad de la diagonal e1-h4 porque 5.dxe5?? cae en el fulminante 5...Dh4+! ganando peón o torre.',
        realThreat: 'Ataca d4 y amenaza ...Dh4+ si las Blancas capturan en e5.',
        visualArrows: [
          { from: 'e5', to: 'd4', brush: 'red' },
          { from: 'd8', to: 'h4', brush: 'red' },
        ],
        visualSquares: [
          { square: 'e5', brush: 'green' },
          { square: 'h4', brush: 'red' },
        ],
      },
      8: {
        narracion:
          '5.Cf3 es prácticamente obligatoria para cubrir la casilla mortal h4 y defender d4 a la vez. Cualquier codicia en e5 se castiga de inmediato.',
        visualArrows: [
          { from: 'f3', to: 'h4', brush: 'green' },
          { from: 'f3', to: 'd4', brush: 'green' },
        ],
        visualSquares: [{ square: 'f3', brush: 'yellow' }],
        sidelines: [
          {
            id: 'ck-fantasy-trap-dxe5',
            kind: 'trap_punish',
            title: 'Trampa clásica de la Fantasía: 5.dxe5?? cae en 5...Dh4+!',
            deviator: 'w',
            triggerSan: 'dxe5',
            replacesMainPly: true,
            verdict: 'trampa',
            whyTempting:
              'Parece que las Negras regalaron un peón central en e5, pero el peón f blanco ya no está en f2 para proteger el rey ni el punto e4.',
            steps: [
              {
                san: 'Qh4+',
                explanation:
                  '5...Dh4+! entra por la diagonal debilitada por 3.f3 atacando rey y peón de e4.',
                arrows: [
                  { from: 'h4', to: 'e1', brush: 'red' },
                  { from: 'h4', to: 'e4', brush: 'red' },
                ],
                highlightSquares: [
                  { square: 'h4', brush: 'green' },
                  { square: 'e1', brush: 'red' },
                ],
              },
              {
                san: 'g3',
                explanation:
                  'Si 6.Rd2 Df4+ el rey blanco queda destrozado en el centro; 6.g3 intenta tapar pero abre la diagonal e4-h1.',
                arrows: [{ from: 'g3', to: 'h4', brush: 'yellow' }],
                highlightSquares: [{ square: 'g3', brush: 'red' }],
              },
              {
                san: 'Qxe4+',
                explanation:
                  '6...Dxe4+! tenedor de dama: da jaque al rey de e1 y ataca simultáneamente la torre indefensa de h1.',
                arrows: [
                  { from: 'e4', to: 'e1', brush: 'red' },
                  { from: 'e4', to: 'h1', brush: 'red' },
                ],
                highlightSquares: [
                  { square: 'e4', brush: 'green' },
                  { square: 'h1', brush: 'red' },
                ],
              },
              {
                san: 'Qe2',
                explanation:
                  'Incluso cubriendo con la dama, 7...Dxh1 gana una torre limpia y decide la partida en siete jugadas.',
                arrows: [{ from: 'e4', to: 'h1', brush: 'red' }],
                highlightSquares: [{ square: 'h1', brush: 'red' }],
              },
            ],
            memoryRule:
              'En la Fantasía (3.f3 dxe4 4.fxe4 e5!), si el blanco come 5.dxe5?? responde 5...Dh4+! 6.g3 Dxe4+ ganando la torre de h1.',
          },
        ],
      },
      9: {
        narracion:
          '5...Ag4 clava al caballo defensor de d4 y renueva la presión táctica en el centro. Obligas al rival a coordinar su desarrollo mientras tu alfil de casillas claras está activísimo.',
        realThreat: 'Clava el caballo de f3 y presiona indirectamente d4.',
        visualArrows: [{ from: 'g4', to: 'f3', brush: 'red' }],
        visualSquares: [{ square: 'g4', brush: 'green' }],
      },
      11: {
        narracion:
          '6...Cd7! es mucho más preciso que 6...exd4? (que permitiría 7.Axf7+! Rxf7 8.Ce5+ ganando el alfil de g4). Con ...Cd7 sostienes e5 y cierras trucos tácticos sobre f7.',
        visualArrows: [
          { from: 'd7', to: 'e5', brush: 'green' },
          { from: 'g8', to: 'f6', brush: 'blue' },
        ],
        visualSquares: [{ square: 'd7', brush: 'green' }],
        sidelines: [
          {
            id: 'ck-fantasy-avoid-exd4',
            kind: 'trap_avoid',
            title: 'Trampa a evitar: 6...exd4? cae en el sacrificio 7.Axf7+! Rxf7 8.Ce5+',
            deviator: 'b',
            triggerSan: 'exd4',
            replacesMainPly: true,
            verdict: 'trampa',
            whyTempting:
              'Comer el peón central d4 parece gratis porque f3 está clavado, pero el alfil de g4 queda indefenso frente al doble táctico Ce5+.',
            steps: [
              {
                san: 'Bxf7+',
                explanation:
                  '7.Axf7+! desvía al rey negro al centro dejando la casilla e5 con jaque descubierto.',
                arrows: [{ from: 'f7', to: 'e8', brush: 'red' }],
                highlightSquares: [{ square: 'f7', brush: 'green' }],
              },
              {
                san: 'Kxf7',
                explanation:
                  'Si el rey captura el alfil, entra el golpe táctico decisivo.',
                arrows: [{ from: 'f3', to: 'e5', brush: 'red' }],
                highlightSquares: [{ square: 'f7', brush: 'red' }],
              },
              {
                san: 'Ne5+',
                explanation:
                  '8.Ce5+! da jaque al rey en f7 y ataca al alfil indefenso de g4: las Blancas recuperan la pieza con rey negro desnudo y gran ataque.',
                arrows: [
                  { from: 'e5', to: 'f7', brush: 'red' },
                  { from: 'e5', to: 'g4', brush: 'red' },
                ],
                highlightSquares: [
                  { square: 'e5', brush: 'green' },
                  { square: 'g4', brush: 'red' },
                ],
              },
            ],
            memoryRule:
              'Con Ac4 y Ag4 en el tablero, no comas en d4 antes de proteger e5 con 6...Cd7: evita siempre Axf7+ seguido de Ce5+.',
          },
        ],
      },
      15: {
        narracion:
          '8...Ad6 blinda e5, apunta a la diagonal b8-h2 y deja listo el enroque corto. Ahora el ataque blanco por la columna f se choca con un muro de piezas activas.',
        visualArrows: [
          { from: 'd6', to: 'e5', brush: 'green' },
          { from: 'd6', to: 'h2', brush: 'blue' },
        ],
        visualSquares: [{ square: 'd6', brush: 'green' }],
      },
      23: {
        narracion:
          '12...Tae8 ocupa la columna e mirando directamente a la dama blanca de e1. Esto ya prepara abrir la columna con ...exd4 en el momento justo.',
        visualArrows: [{ from: 'e8', to: 'e1', brush: 'red' }],
        visualSquares: [{ square: 'e8', brush: 'green' }],
      },
      25: {
        narracion:
          '13...Ae6! es el remate posicional de toda la defensa contra la Fantasía: neutralizas al peligrosísimo alfil blanco de c4 (el alma de los ataques sobre f7) y te preparas para doblar torres en e.',
        visualArrows: [{ from: 'e6', to: 'c4', brush: 'red' }],
        visualSquares: [
          { square: 'e6', brush: 'green' },
          { square: 'c4', brush: 'yellow' },
        ],
      },
      29: {
        narracion:
          '15...Tfe8 completa el doblaje de torres en la columna e con una estructura de enroque intacta (g7-f7-h6) y sin el alfil blanco de casillas claras atacando f7. Estás listo para romper con ...exd4.',
        visualArrows: [
          { from: 'e8', to: 'e6', brush: 'green' },
          { from: 'e5', to: 'd4', brush: 'blue' },
        ],
        visualSquares: [{ square: 'e8', brush: 'green' }],
        zoneSquares: [
          { square: 'e6', tone: 'green' },
          { square: 'e8', tone: 'green' },
          { square: 'd4', tone: 'yellow' },
        ],
      },
    },
    planVisuals: {
      structureZones: [
        { square: 'd4', tone: 'yellow' },
        { square: 'e4', tone: 'yellow' },
        { square: 'e5', tone: 'green' },
        { square: 'e6', tone: 'green' },
        { square: 'e8', tone: 'green' },
      ],
      structureHighlights: [
        { square: 'e4', brush: 'red' },
        { square: 'e5', brush: 'green' },
      ],
      structureArrows: [
        { from: 'e5', to: 'd4', brush: 'green' },
        { from: 'f1', to: 'f6', brush: 'red' },
      ],
      whiteArrows: [
        { from: 'd2', to: 'c4', brush: 'blue' },
        { from: 'f1', to: 'f6', brush: 'red' },
        { from: 'e1', to: 'e2', brush: 'blue' },
      ],
      whiteHighlights: [{ square: 'f6', brush: 'red' }],
      whiteZones: [
        { square: 'f6', tone: 'red' },
        { square: 'a4', tone: 'blue' },
      ],
      blackArrows: [
        { from: 'e5', to: 'd4', brush: 'green' },
        { from: 'e6', to: 'e4', brush: 'green' },
        { from: 'c6', to: 'c5', brush: 'blue' },
      ],
      blackHighlights: [
        { square: 'd4', brush: 'red' },
        { square: 'e4', brush: 'red' },
      ],
      blackZones: [
        { square: 'e6', tone: 'green' },
        { square: 'e8', tone: 'green' },
        { square: 'g8', tone: 'green' },
      ],
      linkedPawnStructureLabel: 'Centro abierto Fantasía (columna f blanca vs columna e negra)',
      rememberSummary:
        'Castiga 3.f3 de inmediato con 3...dxe4 4.fxe4 e5! (si 5.dxe5?? 5...Dh4+!), evita ...exd4 prematuro por Axf7+, elimina el alfil de c4 con ...Ae6 y dobla torres en la columna e.',
    },
  },

  // -------------------------------------------------------------------------
  // 1.10 Variante del Avance — Ataque Tal (ck-advance-tal)
  // 0:e4 1:c6 2:d4 3:d5 4:e5 5:Bf5 6:h4 7:h5 8:c4 9:e6 10:Nc3 11:Ne7
  // 12:Bg5 13:dxc4 14:Bxc4 15:Nd7 16:Nge2 17:Nb6 18:Bb3 19:Qd7 20:O-O 21:Ned5
  // 22:Ng3 23:Bg6 24:Nce4 25:Be7 26:Bxe7 27:Qxe7 28:Nd6+ 29:Kf8
  // FINAL: r4k1r/pp2qpp1/1npNp1b1/3nP2p/3P3P/1B4N1/PP3PP1/R2Q1RK1 w - - 2 16
  // -------------------------------------------------------------------------
  'ck-advance-tal': {
    plies: {
      6: {
        narracion:
          '4.h4 lanza el temible Ataque Tal: las Blancas amenazan 5.g4 y 6.h5 cazando tu alfil de f5. Esta es la prueba táctica más agresiva contra 3...Af5 y exige profilaxis inmediata.',
        realThreat: 'Amenaza 5.g4 seguido de 6.h5 encerrando el alfil de f5.',
        visualArrows: [
          { from: 'g2', to: 'g4', brush: 'red' },
          { from: 'h4', to: 'h5', brush: 'red' },
        ],
        visualSquares: [
          { square: 'h4', brush: 'yellow' },
          { square: 'f5', brush: 'red' },
        ],
      },
      7: {
        narracion:
          '4...h5! frena en seco la avalancha blanca y asegura el refugio g6/h7 para tu alfil. Además, el peón blanco en h4 ha debilitado la casilla g4 y el futuro enroque corto blanco.',
        visualArrows: [
          { from: 'h5', to: 'g4', brush: 'green' },
          { from: 'f5', to: 'g6', brush: 'blue' },
        ],
        visualSquares: [{ square: 'h5', brush: 'green' }],
        sidelines: [
          {
            id: 'ck-tal-trap-e6',
            kind: 'trap_avoid',
            title: 'Trampa clásica del Tal: 4...e6? permite 5.g4! y 6.h5 atrapando el alfil',
            deviator: 'b',
            triggerSan: 'e6',
            replacesMainPly: true,
            verdict: 'trampa',
            whyTempting:
              'Jugar 4...e6 en piloto automático es el reflejo de otras líneas del Avance, pero aquí cierra el retorno de tu alfil y lo deja en una jaula.',
            steps: [
              {
                san: 'g4',
                explanation:
                  '5.g4! ataca al alfil de f5 y le obliga a ir a e4 o g6.',
                arrows: [{ from: 'g4', to: 'f5', brush: 'red' }],
                highlightSquares: [
                  { square: 'g4', brush: 'green' },
                  { square: 'f5', brush: 'red' },
                ],
              },
              {
                san: 'Bg6',
                explanation:
                  'Si 5...Be4 6.f3 Bg6 7.h5 llega al mismo encierro; retirarse a g6 no salva al alfil.',
                arrows: [{ from: 'h4', to: 'h5', brush: 'red' }],
                highlightSquares: [{ square: 'g6', brush: 'red' }],
              },
              {
                san: 'h5',
                explanation:
                  '6.h5! caza al alfil de g6: solo tiene e4, donde tras 7.f3 queda definitivamente perdido.',
                arrows: [{ from: 'h5', to: 'g6', brush: 'red' }],
                highlightSquares: [{ square: 'h5', brush: 'green' }],
              },
              {
                san: 'Be4',
                explanation:
                  'Tras 7.f3! el alfil no tiene una sola casilla sana en todo el tablero y las Negras pierden pieza en la jugada siete.',
                arrows: [{ from: 'f2', to: 'f3', brush: 'red' }],
                highlightSquares: [{ square: 'e4', brush: 'red' }],
              },
            ],
            memoryRule:
              'Contra 4.h4 en el Avance, frena SIEMPRE con 4...h5 (o 4...h6) ANTES de jugar ...e6.',
          },
        ],
      },
      13: {
        narracion:
          '7...dxc4! es la concepción profunda de gran maestro: cedes el centro de peones a propósito para vaciar la casilla d5, donde instalarás un caballo bloqueador inexpugnable.',
        visualArrows: [
          { from: 'e7', to: 'd5', brush: 'green' },
          { from: 'b8', to: 'd7', brush: 'blue' },
        ],
        visualSquares: [{ square: 'd5', brush: 'blue' }],
        zoneSquares: [{ square: 'd5', tone: 'green' }],
      },
      17: {
        narracion:
          '9...Cb6 ataca con tiempo al alfil de c4 y refuerza el control absoluto sobre la casilla clave d5. Aunque el blanco tiene ventaja espacial, tus piezas menores ya tienen puntos de apoyo concretos.',
        realThreat: 'Ataca al alfil blanco de c4 y domina d5.',
        visualArrows: [
          { from: 'b6', to: 'c4', brush: 'red' },
          { from: 'b6', to: 'd5', brush: 'green' },
        ],
        visualSquares: [
          { square: 'b6', brush: 'green' },
          { square: 'd5', brush: 'blue' },
        ],
      },
      19: {
        narracion:
          '10...Dd7 desclava al caballo de e7 de la molesta Ag5 y deja lista la ocupación definitiva de d5 con ...Ced5.',
        visualArrows: [
          { from: 'e7', to: 'd5', brush: 'green' },
          { from: 'd7', to: 'e7', brush: 'green' },
        ],
        visualSquares: [{ square: 'd7', brush: 'green' }],
      },
      21: {
        narracion:
          '11...Ced5 planta el bloqueador soñado en el centro del tablero: defendido por b6 y e6, detiene en seco la expansión d4-d5 y divide el tablero en dos.',
        visualArrows: [
          { from: 'd5', to: 'c3', brush: 'green' },
          { from: 'b6', to: 'd5', brush: 'green' },
        ],
        visualSquares: [{ square: 'd5', brush: 'green' }],
      },
      23: {
        narracion:
          '12...Ag6 mantiene defendido el peón de h5 frente a Cg3 y conserva el alfil en una buena diagonal. Como ya existe el bloqueador en d5, el rey negro no teme perder el enroque en f8.',
        visualArrows: [{ from: 'g6', to: 'h5', brush: 'green' }],
        visualSquares: [
          { square: 'g6', brush: 'green' },
          { square: 'h5', brush: 'green' },
        ],
      },
      28: {
        narracion:
          '15.Cd6+ es el golpe estrella del Ataque Tal: el caballo se incrusta en sexta fila dando jaque y cortando el enroque negro. A primera vista asusta, pero sin peón de apoyo podrá ser expulsado.',
        realThreat: 'Jaque en d6 privando al rey negro del derecho a enrocar.',
        visualArrows: [
          { from: 'd6', to: 'e8', brush: 'red' },
          { from: 'd6', to: 'b7', brush: 'red' },
        ],
        visualSquares: [
          { square: 'd6', brush: 'red' },
          { square: 'e8', brush: 'red' },
        ],
        sidelines: [
          {
            id: 'ck-tal-avoid-kd7',
            kind: 'trap_avoid',
            title: 'Error de rey: 15...Rd7? expone al rey en la columna d y pierde b7',
            deviator: 'b',
            triggerSan: 'Kd7',
            replacesMainPly: false,
            verdict: 'mala',
            whyTempting:
              'Conectar las torres llevando el rey a d7 y atacar al caballo de d6 parece activo, pero deja b7 colgado y al rey en la línea de fuego de las torres blancas.',
            steps: [
              {
                san: 'Nxb7',
                explanation:
                  '16.Cxb7 gana un peón limpio y deja al caballo blanco amenazando Cc5+ con un ataque terrible contra el rey expuesto en d7.',
                arrows: [{ from: 'b7', to: 'c5', brush: 'red' }],
                highlightSquares: [
                  { square: 'b7', brush: 'green' },
                  { square: 'd7', brush: 'red' },
                ],
              },
              {
                san: 'Kc7',
                explanation:
                  'Si intentas encerrar el caballo con el rey, el blanco salta con jaque o gana la casilla c5.',
                arrows: [{ from: 'b7', to: 'c5', brush: 'red' }],
                highlightSquares: [{ square: 'c7', brush: 'red' }],
              },
              {
                san: 'Nc5',
                explanation:
                  '17.Cc5 instala un puesto eterno apoyado por el peón y las piezas blancas barren el flanco de dama.',
                arrows: [{ from: 'c5', to: 'a6', brush: 'red' }],
                highlightSquares: [{ square: 'c5', brush: 'green' }],
              },
            ],
            memoryRule:
              'Ante 15.Cd6+ en el Ataque Tal, retira el rey siempre a 15...Rf8 (donde f7-g7 lo cubren y b7 sigue defendido), nunca a d7.',
          },
        ],
      },
      29: {
        narracion:
          '15...Rf8! es una lección magistral de seguridad relativa del rey: aunque pierdes el enroque, el centro está cerrado en d5 y los peones f7-g7-h5 junto a Ag6 hacen que tu rey en f8/g8 esté sorprendentemente seguro, listo para ...Td8 y ...Rg8-h7.',
        visualArrows: [
          { from: 'a8', to: 'd8', brush: 'green' },
          { from: 'f8', to: 'g8', brush: 'blue' },
          { from: 'g6', to: 'h5', brush: 'green' },
        ],
        visualSquares: [
          { square: 'f8', brush: 'green' },
          { square: 'd5', brush: 'green' },
        ],
        zoneSquares: [
          { square: 'f8', tone: 'green' },
          { square: 'g7', tone: 'green' },
          { square: 'd5', tone: 'green' },
        ],
      },
    },
    planVisuals: {
      structureZones: [
        { square: 'e5', tone: 'yellow' },
        { square: 'h4', tone: 'yellow' },
        { square: 'h5', tone: 'green' },
        { square: 'd5', tone: 'green' },
        { square: 'd6', tone: 'red' },
      ],
      structureHighlights: [
        { square: 'd5', brush: 'green' },
        { square: 'd6', brush: 'red' },
      ],
      structureArrows: [
        { from: 'b6', to: 'd5', brush: 'green' },
        { from: 'd6', to: 'b7', brush: 'red' },
      ],
      whiteArrows: [
        { from: 'd1', to: 'f3', brush: 'red' },
        { from: 'f1', to: 'e1', brush: 'blue' },
        { from: 'a1', to: 'c1', brush: 'blue' },
      ],
      whiteHighlights: [
        { square: 'd6', brush: 'red' },
        { square: 'f7', brush: 'red' },
      ],
      whiteZones: [
        { square: 'd6', tone: 'red' },
        { square: 'f7', tone: 'red' },
      ],
      blackArrows: [
        { from: 'a8', to: 'd8', brush: 'green' },
        { from: 'f8', to: 'g8', brush: 'green' },
        { from: 'c6', to: 'c5', brush: 'blue' },
      ],
      blackHighlights: [
        { square: 'd5', brush: 'green' },
        { square: 'f8', brush: 'green' },
      ],
      blackZones: [
        { square: 'd5', tone: 'green' },
        { square: 'f8', tone: 'green' },
        { square: 'd8', tone: 'blue' },
      ],
      linkedPawnStructureLabel: 'Ataque Tal (bloqueador en d5 vs puesto blanco en d6)',
      rememberSummary:
        'Ante 4.h4 juega siempre 4...h5!, cede el centro con 7...dxc4 para instalar un bloqueador indestructible en d5 (...Cb6 y ...Ced5), y tras 15.Cd6+ retira el rey serenamente a 15...Rf8.',
    },
  },
};

// ============================================================================
// 2. APERTURA ESCOCESA (6 LINES)
// ============================================================================

export const SCOTCH_ENRICHMENT: RepertoireEnrichmentMap = {
  // -------------------------------------------------------------------------
  // 2.1 Escocesa — Variante Clásica (sc-classical)
  // 0:e4 1:e5 2:Nf3 3:Nc6 4:d4 5:exd4 6:Nxd4 7:Bc5 8:Be3 9:Qf6 10:c3 11:Nge7
  // 12:Bc4 13:Ne5 14:Be2 15:d6 16:O-O 17:O-O
  // FINAL: r1b2rk1/ppp1nppp/3p1q2/2b1n3/3NP3/2P1B3/PP2BPPP/RN1Q1RK1 w - - 2 10
  // -------------------------------------------------------------------------
  'sc-classical': {
    plies: {
      4: {
        narracion:
          '3.d4 es la firma de la Escocesa: a diferencia de la Española o la Italiana, no esperas para abrir el centro. Obligas a las Negras a resolver la tensión sobre e5 en la jugada tres, ganando espacio y líneas abiertas.',
        realThreat: 'Ataca directamente el peón central negro de e5.',
        visualArrows: [
          { from: 'd4', to: 'e5', brush: 'red' },
          { from: 'c1', to: 'e3', brush: 'blue' },
        ],
        visualSquares: [
          { square: 'd4', brush: 'green' },
          { square: 'e5', brush: 'red' },
        ],
      },
      6: {
        narracion:
          '4.Cxd4 centraliza tu caballo con un peón sólido en e4 ya garantizado. Como e5 desapareció, tu ventaja de espacio en el centro será la brújula de todo el medio juego.',
        visualArrows: [
          { from: 'd4', to: 'c6', brush: 'yellow' },
          { from: 'e4', to: 'd5', brush: 'green' },
        ],
        visualSquares: [
          { square: 'd4', brush: 'green' },
          { square: 'e4', brush: 'green' },
        ],
      },
      8: {
        narracion:
          '5.Ae3 es más incisiva que 5.Cb3: defiendes d4 desarrollando y creas la amenaza táctica 6.Cxc6 seguido de 7.Axc5 (ganando pieza si el negro se descuida).',
        realThreat: 'Amenaza 6.Cxc6 seguido de 7.Axc5 si las Negras no protegen su alfil.',
        visualArrows: [
          { from: 'e3', to: 'd4', brush: 'green' },
          { from: 'e3', to: 'c5', brush: 'red' },
        ],
        visualSquares: [
          { square: 'e3', brush: 'green' },
          { square: 'c5', brush: 'red' },
        ],
      },
      9: {
        narracion:
          '5...Df6 defiende el alfil de c5 indirectamente y suma un tercer atacante sobre tu caballo de d4, forzando una definición en el centro.',
        realThreat: 'Presiona el caballo de d4 junto con Cc6 y Ac5.',
        visualArrows: [
          { from: 'f6', to: 'd4', brush: 'red' },
          { from: 'c5', to: 'd4', brush: 'red' },
        ],
        visualSquares: [
          { square: 'f6', brush: 'yellow' },
          { square: 'd4', brush: 'red' },
        ],
        sidelines: [
          {
            id: 'sc-classical-trap-nf6',
            kind: 'trap_punish',
            title: 'Trampa de club: 5...Cf6?? pierde pieza limpia tras 6.Cxc6!',
            deviator: 'b',
            triggerSan: 'Nf6',
            replacesMainPly: true,
            verdict: 'trampa',
            whyTempting:
              'Desarrollar el caballo atacando e4 parece súper natural, pero las Negras olvidan que su alfil de c5 está en el aire y la dama de d8 queda sobrecargada.',
            steps: [
              {
                san: 'Nxc6',
                explanation:
                  '6.Cxc6! ataca la dama negra y descubre al alfil de e3 mirando al alfil indefenso de c5.',
                arrows: [
                  { from: 'c6', to: 'd8', brush: 'red' },
                  { from: 'e3', to: 'c5', brush: 'red' },
                ],
                highlightSquares: [
                  { square: 'c6', brush: 'green' },
                  { square: 'c5', brush: 'red' },
                ],
              },
              {
                san: 'bxc6',
                explanation:
                  'Si 6...Axe3?? 7.Cxd8 pierde la dama; si 6...dxc6 7.Dxd8+ Rxd8 8.Axc5 pierde el alfil igual.',
                arrows: [{ from: 'e3', to: 'c5', brush: 'red' }],
                highlightSquares: [{ square: 'c5', brush: 'red' }],
              },
              {
                san: 'Bxc5',
                explanation:
                  '7.Axc5 captura una pieza limpia gratis en la jugada siete.',
                arrows: [{ from: 'c5', to: 'e7', brush: 'green' }],
                highlightSquares: [{ square: 'c5', brush: 'green' }],
              },
            ],
            memoryRule:
              'Tras 4...Ac5 5.Ae3, si el negro juega 5...Cf6??, castiga siempre con 6.Cxc6! y 7.Axc5 ganando pieza.',
          },
        ],
      },
      10: {
        narracion:
          '6.c3 cementa tu caballo en d4 como un pilar central y quita la casilla d4 a las piezas negras. A diferencia del arriesgado 6.Cb5 (Blumenfeld), mantienes intacta la seguridad de tu rey.',
        visualArrows: [
          { from: 'c3', to: 'd4', brush: 'green' },
          { from: 'f1', to: 'c4', brush: 'blue' },
        ],
        visualSquares: [
          { square: 'c3', brush: 'green' },
          { square: 'd4', brush: 'green' },
        ],
        sidelines: [
          {
            id: 'sc-classical-avoid-nb5',
            kind: 'trap_avoid',
            title: 'Cuidado con el Blumenfeld: 6.Cb5 entrega e4 y h1 si no calculas hasta el final',
            deviator: 'w',
            triggerSan: 'Nb5',
            replacesMainPly: true,
            verdict: 'imprecisa',
            whyTempting:
              'Amenazar Cxc7+ parece demoledor, pero deja tu diagonal a7-g1 y tu peón de e4 vulnerables.',
            steps: [
              {
                san: 'Bxe3',
                explanation:
                  'Las Negras eliminan tu defensor de f2 y dejan tu estructura rota tras 7.fxe3.',
                arrows: [{ from: 'e3', to: 'f2', brush: 'red' }],
                highlightSquares: [{ square: 'e3', brush: 'yellow' }],
              },
              {
                san: 'fxe3',
                explanation:
                  'Ahora tu diagonal e1-h4 está abierta de par en par.',
                arrows: [{ from: 'f6', to: 'h4', brush: 'red' }],
                highlightSquares: [{ square: 'e1', brush: 'red' }],
              },
              {
                san: 'Qh4+',
                explanation:
                  '7...Dh4+ entra con jaque forzando 8.g3 Dxe4, donde el negro ataca la torre de h1 y tu rey queda expuesto en un caos táctico innecesario.',
                arrows: [
                  { from: 'h4', to: 'e1', brush: 'red' },
                  { from: 'h4', to: 'e4', brush: 'red' },
                ],
                highlightSquares: [{ square: 'h4', brush: 'red' }],
              },
            ],
            memoryRule:
              'Contra 5...Df6 en la Escocesa, consolida primero con 6.c3 en vez de lanzarte a ciegas con 6.Cb5.',
          },
        ],
      },
      12: {
        narracion:
          '7.Ac4 activa el alfil en la diagonal a2-g8 mirando a f7 y despeja el enroque corto. Si el negro salta a e5, podrás retirarte con calma a e2 manteniendo toda tu ventaja de espacio.',
        visualArrows: [
          { from: 'c4', to: 'f7', brush: 'red' },
          { from: 'e1', to: 'g1', brush: 'blue' },
        ],
        visualSquares: [{ square: 'c4', brush: 'green' }],
      },
      14: {
        narracion:
          '8.Ae2 evita cambios forzados en c4 y protege g4/f3: como ya tienes el espacio central con e4, conservar el alfil y preparar el futuro golpe f4 te da un medio juego muy superior.',
        visualArrows: [
          { from: 'e1', to: 'g1', brush: 'green' },
          { from: 'f2', to: 'f4', brush: 'blue' },
        ],
        visualSquares: [{ square: 'e2', brush: 'green' }],
      },
      16: {
        narracion:
          '9.O-O pone a tu rey bajo un escudo intacto f2-g2-h2 y prepara el plan ganador de la Clásica: f4 para expulsar al caballo de e5 y abrir la columna f con la torre ya lista en f1.',
        visualArrows: [
          { from: 'f2', to: 'f4', brush: 'green' },
          { from: 'f1', to: 'f4', brush: 'blue' },
        ],
        visualSquares: [{ square: 'g1', brush: 'green' }],
        zoneSquares: [
          { square: 'f4', tone: 'green' },
          { square: 'g1', tone: 'green' },
        ],
      },
    },
    planVisuals: {
      structureZones: [
        { square: 'e4', tone: 'green' },
        { square: 'c3', tone: 'green' },
        { square: 'd4', tone: 'green' },
        { square: 'd6', tone: 'yellow' },
        { square: 'f4', tone: 'blue' },
      ],
      structureHighlights: [
        { square: 'e4', brush: 'green' },
        { square: 'd4', brush: 'green' },
      ],
      structureArrows: [
        { from: 'f2', to: 'f4', brush: 'green' },
        { from: 'd6', to: 'd5', brush: 'yellow' },
      ],
      whiteArrows: [
        { from: 'f2', to: 'f4', brush: 'green' },
        { from: 'b1', to: 'd2', brush: 'blue' },
        { from: 'f1', to: 'f4', brush: 'green' },
      ],
      whiteHighlights: [
        { square: 'f4', brush: 'green' },
        { square: 'e5', brush: 'red' },
      ],
      whiteZones: [
        { square: 'f4', tone: 'green' },
        { square: 'e4', tone: 'green' },
      ],
      blackArrows: [
        { from: 'd6', to: 'd5', brush: 'yellow' },
        { from: 'f6', to: 'g6', brush: 'red' },
        { from: 'c8', to: 'd7', brush: 'blue' },
      ],
      blackHighlights: [{ square: 'g6', brush: 'red' }],
      blackZones: [
        { square: 'd5', tone: 'yellow' },
        { square: 'g6', tone: 'red' },
      ],
      linkedPawnStructureLabel: 'Centro Escocés clásico (e4+c3 vs d6)',
      rememberSummary:
        'Contra 4...Ac5 responde 5.Ae3 (amenazando Cxc6 y Axc5) y tras 5...Df6 cementa d4 con 6.c3; enroca rápido y lanza f4 para echar al caballo de e5 y abrir la columna f.',
    },
  },

  // -------------------------------------------------------------------------
  // 2.2 Escocesa — Variante Schmidt (sc-schmidt)
  // 0:e4 1:e5 2:Nf3 3:Nc6 4:d4 5:exd4 6:Nxd4 7:Nf6 8:Nxc6 9:bxc6 10:Bd3 11:d5
  // 12:exd5 13:cxd5 14:O-O 15:Be7 16:c4 17:O-O
  // FINAL: r1bq1rk1/p1p1bppp/5n2/3p4/2P5/3B4/PP3PPP/RNBQ1RK1 w - - 1 10
  // -------------------------------------------------------------------------
  'sc-schmidt': {
    plies: {
      7: {
        narracion:
          '4...Cf6 contraataca tu peón de e4 intentando igualar por velocidad de desarrollo. Ahora puedes elegir entre la aguda Mieses (6.e5) o el sólido tratamiento posicional 6.Ad3.',
        realThreat: 'Ataca directamente el peón blanco de e4.',
        visualArrows: [{ from: 'f6', to: 'e4', brush: 'red' }],
        visualSquares: [
          { square: 'f6', brush: 'yellow' },
          { square: 'e4', brush: 'red' },
        ],
      },
      8: {
        narracion:
          '5.Cxc6 es la decisión estructural clave de la Escocesa moderna: dañas de inmediato la estructura negra del flanco de dama para cobrar esa ventaja en el medio juego o el final.',
        visualArrows: [{ from: 'c6', to: 'd8', brush: 'yellow' }],
        visualSquares: [{ square: 'c6', brush: 'green' }],
      },
      9: {
        narracion:
          '5...bxc6 recaptura hacia el centro abriendo la columna b y preparando ...d5, pero deja un peón de c6 retrasado/vulnerable y entrega a las Blancas una sana mayoría de 4 contra 3 en el flanco de rey.',
        visualArrows: [
          { from: 'd7', to: 'd5', brush: 'yellow' },
          { from: 'a8', to: 'b8', brush: 'yellow' },
        ],
        visualSquares: [{ square: 'c6', brush: 'red' }],
        sidelines: [
          {
            id: 'sc-schmidt-punish-dxc6',
            kind: 'trap_punish',
            title: 'Desvío rival: 5...dxc6? entrega el final tras 6.Dxd8+ Rxd8',
            deviator: 'b',
            triggerSan: 'dxc6',
            replacesMainPly: true,
            verdict: 'imprecisa',
            whyTempting:
              'Abrir las líneas para la dama y el alfil de c8 parece liberar el juego negro, pero te permite forzar un final sin damas con mejor estructura.',
            steps: [
              {
                san: 'Qxd8+',
                explanation:
                  '6.Dxd8+! cambia damas de inmediato y obliga al rey negro a perder el enroque.',
                arrows: [{ from: 'd8', to: 'e8', brush: 'red' }],
                highlightSquares: [{ square: 'd8', brush: 'green' }],
              },
              {
                san: 'Kxd8',
                explanation:
                  'El rey queda en d8 y tu mayoría limpia en el flanco de rey ya es una ventaja técnica permanente.',
                arrows: [{ from: 'b1', to: 'c3', brush: 'blue' }],
                highlightSquares: [{ square: 'd8', brush: 'red' }],
              },
              {
                san: 'Nc3',
                explanation:
                  '7.Cc3 desarrolla con calma preparando Af4, O-O-O y f3: cada cambio de piezas te acerca a un final ganado.',
                arrows: [{ from: 'c3', to: 'e4', brush: 'green' }],
                highlightSquares: [{ square: 'c3', brush: 'green' }],
              },
            ],
            memoryRule:
              'Si ante 5.Cxc6 el rival retoma 5...dxc6?, cambia damas 6.Dxd8+ y disfruta de un final superior con tu mayoría en el flanco de rey.',
          },
        ],
      },
      10: {
        narracion:
          '6.Ad3 defiende e4 con desarrollo limpio, apunta al futuro enroque negro en h7 y prepara el enroque corto rápido antes de atacar el centro negro con c4.',
        visualArrows: [
          { from: 'd3', to: 'e4', brush: 'green' },
          { from: 'd3', to: 'h7', brush: 'blue' },
        ],
        visualSquares: [{ square: 'd3', brush: 'green' }],
      },
      12: {
        narracion:
          '7.exd5 evita que el negro tome en e4 con tiempos y abre la columna e para una futura Te1. A diferencia de 7.e5? (que permite 7...Cg4!), mantienes tu estructura y tu rey totalmente limpios.',
        visualArrows: [
          { from: 'e1', to: 'g1', brush: 'green' },
          { from: 'c2', to: 'c4', brush: 'blue' },
        ],
        visualSquares: [{ square: 'd5', brush: 'green' }],
        sidelines: [
          {
            id: 'sc-schmidt-avoid-e5',
            kind: 'trap_avoid',
            title: 'Imprecisión a evitar: 7.e5? deja al alfil de d3 bloqueado y cede actividad a 7...Cg4!',
            deviator: 'w',
            triggerSan: 'e5',
            replacesMainPly: true,
            verdict: 'imprecisa',
            whyTempting:
              'Empujar e5 atacando el caballo parece ganar espacio como en la Mieses, pero aquí el negro ya tiene d5 y su caballo salta activo a g4 atacando e5.',
            steps: [
              {
                san: 'Ng4',
                explanation:
                  '7...Cg4! ataca e5 y despeja la diagonal para ...Ac5 mirando a tu sensible punto f2.',
                arrows: [
                  { from: 'g4', to: 'e5', brush: 'red' },
                  { from: 'g4', to: 'f2', brush: 'red' },
                ],
                highlightSquares: [{ square: 'g4', brush: 'red' }],
              },
              {
                san: 'O-O',
                explanation:
                  'Aunque enroques rápido, el alfil negro de f8 sale gratis a c5 atacando f2.',
                arrows: [{ from: 'f8', to: 'c5', brush: 'red' }],
                highlightSquares: [{ square: 'f2', brush: 'red' }],
              },
              {
                san: 'Bc5',
                explanation:
                  '8...Ac5 acumula presión inmediata sobre f2 y e5; el peón de e5 se ha vuelto una debilidad en lugar de una fuerza.',
                arrows: [{ from: 'c5', to: 'f2', brush: 'red' }],
                highlightSquares: [{ square: 'c5', brush: 'red' }],
              },
            ],
            memoryRule:
              'Tras 6.Ad3 d5 no empujes 7.e5? (7...Cg4! y ...Ac5); cambia limpio 7.exd5 cxd5 8.O-O y golpea con 9.c4!.',
          },
        ],
      },
      14: {
        narracion:
          '8.O-O asegura tu rey detrás de f2-g2-h2 y habilita Te1 en la columna e abierta antes de desencadenar la ruptura en el centro.',
        visualArrows: [
          { from: 'f1', to: 'e1', brush: 'blue' },
          { from: 'c2', to: 'c4', brush: 'green' },
        ],
        visualSquares: [{ square: 'g1', brush: 'green' }],
      },
      16: {
        narracion:
          '9.c4! golpea de raíz la base central negra d5: si el negro cambia ...dxc4, queda con peones aislados en a7 y c7; si mantiene d5, tras Cc3 y cxd5 tendrá un peón de dama aislado bajo fuego.',
        realThreat: 'Ataca d5 buscando aislar el centro negro y activar Cc3.',
        visualArrows: [
          { from: 'c4', to: 'd5', brush: 'red' },
          { from: 'b1', to: 'c3', brush: 'blue' },
        ],
        visualSquares: [
          { square: 'c4', brush: 'green' },
          { square: 'd5', brush: 'red' },
        ],
        zoneSquares: [
          { square: 'd5', tone: 'red' },
          { square: 'c4', tone: 'green' },
        ],
      },
    },
    planVisuals: {
      structureZones: [
        { square: 'c4', tone: 'green' },
        { square: 'd5', tone: 'red' },
        { square: 'c7', tone: 'yellow' },
        { square: 'e1', tone: 'blue' },
      ],
      structureHighlights: [
        { square: 'd5', brush: 'red' },
        { square: 'c4', brush: 'green' },
      ],
      structureArrows: [
        { from: 'c4', to: 'd5', brush: 'green' },
        { from: 'f1', to: 'e1', brush: 'blue' },
      ],
      whiteArrows: [
        { from: 'c4', to: 'd5', brush: 'green' },
        { from: 'b1', to: 'c3', brush: 'green' },
        { from: 'f1', to: 'e1', brush: 'blue' },
      ],
      whiteHighlights: [
        { square: 'd5', brush: 'red' },
        { square: 'c3', brush: 'green' },
      ],
      whiteZones: [
        { square: 'd5', tone: 'red' },
        { square: 'e1', tone: 'blue' },
      ],
      blackArrows: [
        { from: 'c7', to: 'c6', brush: 'yellow' },
        { from: 'c8', to: 'g4', brush: 'red' },
        { from: 'a8', to: 'b8', brush: 'yellow' },
      ],
      blackHighlights: [{ square: 'b2', brush: 'yellow' }],
      blackZones: [
        { square: 'c6', tone: 'yellow' },
        { square: 'b8', tone: 'yellow' },
      ],
      linkedPawnStructureLabel: 'Centro móvil Escocés (9.c4 contra peón d5/c7)',
      rememberSummary:
        'En la Schmidt posicional cambia 5.Cxc6 bxc6, defiende con 6.Ad3, resuelve limpio 7.exd5 cxd5 8.O-O y rompe el centro negro con 9.c4! seguido de Cc3 y Te1.',
    },
  },

  // -------------------------------------------------------------------------
  // 2.3 Escocesa — Variante Mieses (sc-mieses)
  // 0:e4 1:e5 2:Nf3 3:Nc6 4:d4 5:exd4 6:Nxd4 7:Nf6 8:Nxc6 9:bxc6 10:e5 11:Qe7
  // 12:Qe2 13:Nd5 14:c4 15:Ba6 16:b3 17:g6
  // FINAL: r3kb1r/p1ppqp1p/b1p3p1/3nP3/2P5/1P6/P3QPPP/RNB1KB1R w KQkq - 0 10
  // -------------------------------------------------------------------------
  'sc-mieses': {
    plies: {
      10: {
        narracion:
          '6.e5! es el arma legendaria de Kasparov (Variante Mieses): ganas espacio de golpe, expulsas al caballo de f6 y obligas a las Negras a tapar su propio alfil de f8 con 6...De7.',
        realThreat: 'Ataca al caballo negro de f6; cualquier retirada imprudente pierde pieza.',
        visualArrows: [
          { from: 'e5', to: 'f6', brush: 'red' },
          { from: 'd1', to: 'g4', brush: 'blue' },
        ],
        visualSquares: [
          { square: 'e5', brush: 'green' },
          { square: 'f6', brush: 'red' },
        ],
      },
      11: {
        narracion:
          '6...De7 es la única defensa seria: clava el peón de e5 contra tu rey para que el caballo pueda saltar a d5 tras 7.De2. Si el negro salta impaciente a g4, pierde el caballo en el acto.',
        visualArrows: [
          { from: 'e7', to: 'e5', brush: 'red' },
          { from: 'f6', to: 'd5', brush: 'yellow' },
        ],
        visualSquares: [{ square: 'e7', brush: 'yellow' }],
        sidelines: [
          {
            id: 'sc-mieses-trap-ng4',
            kind: 'trap_punish',
            title: 'Trampa 1 de la Mieses: 6...Cg4?? regala el caballo a 7.Dxg4!',
            deviator: 'b',
            triggerSan: 'Ng4',
            replacesMainPly: true,
            verdict: 'trampa',
            whyTempting:
              'Saltar a g4 atacando e5 y f2 parece un contraataque feroz, pero al avanzar tu peón de e4 a e5 quedó abierta la diagonal d1-h5 de tu dama.',
            steps: [
              {
                san: 'Qxg4',
                explanation:
                  '7.Dxg4 captura un caballo limpio gratis: ninguna pieza negra defiende g4.',
                arrows: [{ from: 'g4', to: 'e6', brush: 'green' }],
                highlightSquares: [{ square: 'g4', brush: 'green' }],
              },
              {
                san: 'Qe7',
                explanation:
                  'Incluso intentando recuperar algo de actividad clavando e5, estás con pieza limpia de ventaja.',
                arrows: [{ from: 'e7', to: 'e5', brush: 'yellow' }],
                highlightSquares: [{ square: 'e7', brush: 'yellow' }],
              },
              {
                san: 'Be2',
                explanation:
                  '8.Ae2 desclava con calma y te deja listo para enrocar con una pieza entera de más.',
                arrows: [{ from: 'e1', to: 'g1', brush: 'green' }],
                highlightSquares: [{ square: 'e2', brush: 'green' }],
              },
            ],
            memoryRule:
              'En la Mieses tras 6.e5, recuerda que la diagonal d1-h5 está abierta: 6...Cg4?? pierde el caballo en el acto ante 7.Dxg4!.',
          },
        ],
      },
      12: {
        narracion:
          '7.De2 desclava el peón de e5 y renueva la amenaza sobre el caballo de f6. Además prepara expulsar al caballo de d5 con c4 sin perder control de la columna e.',
        visualArrows: [
          { from: 'e2', to: 'e5', brush: 'green' },
          { from: 'c2', to: 'c4', brush: 'blue' },
        ],
        visualSquares: [{ square: 'e2', brush: 'green' }],
      },
      14: {
        narracion:
          '8.c4 gana otro tiempo sobre el caballo central de d5 y consolida un fuerte espacio central. Ojo: ahora el negro responderá 8...Aa6 clavando c4 contra tu dama de e2.',
        realThreat: 'Ataca directamente al caballo negro de d5.',
        visualArrows: [{ from: 'c4', to: 'd5', brush: 'red' }],
        visualSquares: [
          { square: 'c4', brush: 'green' },
          { square: 'd5', brush: 'red' },
        ],
      },
      15: {
        narracion:
          '8...Aa6! es el recurso táctico que mantiene viva la Mieses negra: el alfil clava tu peón de c4 contra la dama de e2 para salvar al caballo de d5.',
        realThreat: 'Clava el peón de c4 contra la dama blanca de e2.',
        visualArrows: [{ from: 'a6', to: 'e2', brush: 'red' }],
        visualSquares: [
          { square: 'a6', brush: 'yellow' },
          { square: 'e2', brush: 'red' },
        ],
      },
      16: {
        narracion:
          '9.b3! sostiene firmemente c4 contra la clavada, prepara Ab2 (apuntando a g7) y despeja el fianchetto g3-Ag2 para enrocar con seguridad. Nunca comas en d5 mientras c4 esté clavado.',
        visualArrows: [
          { from: 'b3', to: 'c4', brush: 'green' },
          { from: 'c1', to: 'b2', brush: 'blue' },
        ],
        visualSquares: [
          { square: 'b3', brush: 'green' },
          { square: 'c4', brush: 'green' },
        ],
        sidelines: [
          {
            id: 'sc-mieses-avoid-cxd5',
            kind: 'trap_avoid',
            title: 'Blunder fatal de club: 9.cxd5?? olvida la clavada de Aa6 y pierde la dama',
            deviator: 'w',
            triggerSan: 'cxd5',
            replacesMainPly: true,
            verdict: 'trampa',
            whyTempting:
              'Ver un caballo aparentemente colgado en d5 dispara el reflejo de comerlo, olvidando que el alfil de a6 apunta en línea recta a tu dama de e2.',
            steps: [
              {
                san: 'Bxe2',
                explanation:
                  '9...Axe2 captura tu dama de inmediato gracias a la clavada en la diagonal a6-f1.',
                arrows: [{ from: 'e2', to: 'f1', brush: 'red' }],
                highlightSquares: [{ square: 'e2', brush: 'red' }],
              },
              {
                san: 'Bxe2',
                explanation:
                  'Recuperas el alfil y el caballo queda atacado, pero tienes dama de menos por pieza menor.',
                arrows: [{ from: 'e7', to: 'e5', brush: 'red' }],
                highlightSquares: [{ square: 'e2', brush: 'yellow' }],
              },
              {
                san: 'Qxe5',
                explanation:
                  '10...Dxe5 además ataca la torre indefensa de a1 y cierra la partida por completo.',
                arrows: [{ from: 'e5', to: 'a1', brush: 'red' }],
                highlightSquares: [{ square: 'a1', brush: 'red' }],
              },
            ],
            memoryRule:
              'Cuando el negro juegue 8...Aa6 en la Mieses, c4 está clavado contra De2: defiende con 9.b3! y nunca comas en d5.',
          },
        ],
      },
      17: {
        narracion:
          '9...g6 prepara el fianchetto ...Ag7 para atacar tu cuña de e5. Desde aquí tu plan de Kasparov es cristalino: f4 o g3-Ag2-Ab2-O-O sosteniendo e5 y disfrutando de tu superior estructura.',
        visualArrows: [
          { from: 'f8', to: 'g7', brush: 'yellow' },
          { from: 'c1', to: 'b2', brush: 'green' },
          { from: 'g2', to: 'g3', brush: 'blue' },
        ],
        visualSquares: [{ square: 'g6', brush: 'yellow' }],
        zoneSquares: [
          { square: 'e5', tone: 'green' },
          { square: 'b2', tone: 'blue' },
          { square: 'g2', tone: 'blue' },
        ],
      },
    },
    planVisuals: {
      structureZones: [
        { square: 'e5', tone: 'green' },
        { square: 'c4', tone: 'green' },
        { square: 'c6', tone: 'red' },
        { square: 'c7', tone: 'red' },
        { square: 'd5', tone: 'yellow' },
      ],
      structureHighlights: [
        { square: 'e5', brush: 'green' },
        { square: 'c6', brush: 'red' },
      ],
      structureArrows: [
        { from: 'b3', to: 'c4', brush: 'green' },
        { from: 'e7', to: 'e5', brush: 'red' },
      ],
      whiteArrows: [
        { from: 'g2', to: 'g3', brush: 'green' },
        { from: 'c1', to: 'b2', brush: 'green' },
        { from: 'f2', to: 'f4', brush: 'blue' },
      ],
      whiteHighlights: [
        { square: 'e5', brush: 'green' },
        { square: 'b2', brush: 'blue' },
      ],
      whiteZones: [
        { square: 'g2', tone: 'green' },
        { square: 'b2', tone: 'blue' },
        { square: 'e5', tone: 'green' },
      ],
      blackArrows: [
        { from: 'f8', to: 'g7', brush: 'red' },
        { from: 'a6', to: 'e2', brush: 'yellow' },
        { from: 'f7', to: 'f6', brush: 'red' },
      ],
      blackHighlights: [{ square: 'g7', brush: 'yellow' }],
      blackZones: [
        { square: 'g7', tone: 'yellow' },
        { square: 'f6', tone: 'red' },
      ],
      linkedPawnStructureLabel: 'Cuña Mieses (e5-c4 vs peones doblados c6-c7)',
      rememberSummary:
        'En la Mieses (6.e5) castiga 6...Cg4?? con 7.Dxg4!, respeta siempre la clavada 8...Aa6 respondiendo 9.b3! (jamás cxd5??), y completa g3-Ag2-Ab2-O-O defendiendo tu valiosa cuña de e5.',
    },
  },

  // -------------------------------------------------------------------------
  // 2.4 Gambito Escocés (sc-gambit)
  // 0:e4 1:e5 2:Nf3 3:Nc6 4:d4 5:exd4 6:Bc4 7:Nf6 8:e5 9:d5 10:Bb5 11:Ne4
  // 12:Nxd4 13:Bd7 14:Bxc6 15:bxc6 16:O-O 17:Bc5
  // FINAL: r2qk2r/p1pb1ppp/2p5/2bpP3/3Nn3/8/PPP2PPP/RNBQ1RK1 w kq - 2 10
  // -------------------------------------------------------------------------
  'sc-gambit': {
    plies: {
      6: {
        narracion:
          '4.Ac4 lanza el Gambito Escocés: no pierdes tiempo retomando en d4; apuntas directo al vulnerable punto f7 y aceleras el enroque para castigar cualquier codicia negra.',
        realThreat: 'Apunta a f7 y prepara O-O o e5 con fuerte ventaja de desarrollo.',
        visualArrows: [
          { from: 'c4', to: 'f7', brush: 'red' },
          { from: 'e1', to: 'g1', brush: 'blue' },
        ],
        visualSquares: [
          { square: 'c4', brush: 'green' },
          { square: 'f7', brush: 'red' },
        ],
      },
      7: {
        narracion:
          '4...Cf6 es la defensa más precisa contra el Gambito Escocés: desarrolla atacando e4 y prepara responder a 5.e5 con el contragolpe 5...d5.',
        visualArrows: [{ from: 'f6', to: 'e4', brush: 'red' }],
        visualSquares: [{ square: 'f6', brush: 'yellow' }],
        sidelines: [
          {
            id: 'sc-gambit-trap-bc5-dxc3',
            kind: 'trap_punish',
            title: 'Trampa clásica del Gambito Escocés: 4...Ac5 5.c3 dxc3? cae en 6.Axf7+!',
            deviator: 'b',
            triggerSan: 'Bc5',
            replacesMainPly: true,
            verdict: 'trampa',
            whyTempting:
              'Tras 4...Ac5 5.c3 muchos jugadores de club devoran el segundo peón en c3 sin ver la geometría letal de f7 y d5.',
            steps: [
              {
                san: 'c3',
                explanation:
                  '5.c3 ofrece un segundo peón (Gambito Göring/Escocés) para abrir líneas sobre el rey negro sin enrocar.',
                arrows: [{ from: 'c3', to: 'd4', brush: 'red' }],
                highlightSquares: [{ square: 'c3', brush: 'green' }],
              },
              {
                san: 'dxc3',
                explanation:
                  '¡Codicia fatal! Al abrir la diagonal del alfil y la columna d, las Negras quedan expuestas al golpe táctico.',
                arrows: [{ from: 'c4', to: 'f7', brush: 'red' }],
                highlightSquares: [{ square: 'f7', brush: 'red' }],
              },
              {
                san: 'Bxf7+',
                explanation:
                  '6.Axf7+! desvía al rey negro hacia f7, donde quedará alineado en la quinta fila con el alfil de c5.',
                arrows: [{ from: 'f7', to: 'e8', brush: 'red' }],
                highlightSquares: [{ square: 'f7', brush: 'green' }],
              },
              {
                san: 'Kxf7',
                explanation:
                  'Ahora 7.Dd5+! da jaque al rey en f7 y ataca a la vez al alfil indefenso de c5: recuperas la pieza con rey negro en el centro y ataque ganador.',
                arrows: [{ from: 'd1', to: 'd5', brush: 'red' }],
                highlightSquares: [
                  { square: 'd5', brush: 'green' },
                  { square: 'c5', brush: 'red' },
                ],
              },
            ],
            memoryRule:
              'Contra 4...Ac5 5.c3 dxc3??, sacrifica siempre 6.Axf7+! Rxf7 7.Dd5+ ganando el alfil de c5 y el rey negro.',
          },
        ],
      },
      8: {
        narracion:
          '5.e5! ataca el caballo de f6 con iniciativa: solo 5...d5 mantiene la igualdad negra, pues cualquier retirada pasiva o salto prematuro a g4 recibe castigo táctico inmediato.',
        realThreat: 'Ataca al caballo de f6 obligando a 5...d5.',
        visualArrows: [{ from: 'e5', to: 'f6', brush: 'red' }],
        visualSquares: [
          { square: 'e5', brush: 'green' },
          { square: 'f6', brush: 'red' },
        ],
      },
      9: {
        narracion:
          '5...d5! contraataca tu alfil de c4 con la jugada única teórica, conduciendo a un duelo dinámico muy parecido a los Dos Caballos.',
        visualArrows: [{ from: 'd5', to: 'c4', brush: 'red' }],
        visualSquares: [{ square: 'd5', brush: 'yellow' }],
        sidelines: [
          {
            id: 'sc-gambit-trap-ng4',
            kind: 'trap_punish',
            title: 'Trampa de club: 5...Cg4? cae en 6.Axf7+! Rxf7 7.Cg5+',
            deviator: 'b',
            triggerSan: 'Ng4',
            replacesMainPly: true,
            verdict: 'trampa',
            whyTempting:
              'Atacar e5 con el caballo parece ahorrar el contragolpe ...d5, pero deja al caballo desprotegido en g4 y el punto f7 vulnerable.',
            steps: [
              {
                san: 'Bxf7+',
                explanation:
                  '6.Axf7+! arranca el escudo del rey negro aprovechando la táctica de atracción.',
                arrows: [{ from: 'f7', to: 'e8', brush: 'red' }],
                highlightSquares: [{ square: 'f7', brush: 'green' }],
              },
              {
                san: 'Kxf7',
                explanation:
                  'El rey captura, pero queda en la diana del caballo de f3 y la dama blanca.',
                arrows: [{ from: 'f3', to: 'g5', brush: 'red' }],
                highlightSquares: [{ square: 'f7', brush: 'red' }],
              },
              {
                san: 'Ng5+',
                explanation:
                  '7.Cg5+! da jaque al rey y descubre el ataque de tu dama de d1 sobre el caballo negro de g4.',
                arrows: [
                  { from: 'g5', to: 'f7', brush: 'red' },
                  { from: 'd1', to: 'g4', brush: 'red' },
                ],
                highlightSquares: [
                  { square: 'g5', brush: 'green' },
                  { square: 'g4', brush: 'red' },
                ],
              },
              {
                san: 'Kg8',
                explanation:
                  'Tras 8.Dxg4 recuperas la pieza con rey negro sin enroque y ataque arrollador.',
                arrows: [{ from: 'd1', to: 'g4', brush: 'red' }],
                highlightSquares: [{ square: 'g4', brush: 'red' }],
              },
            ],
            memoryRule:
              'Tras 4.Ac4 Cf6 5.e5, si el rival salta 5...Cg4?, castiga con 6.Axf7+! Rxf7 7.Cg5+ y 8.Dxg4.',
          },
        ],
      },
      10: {
        narracion:
          '6.Ab5 salva el alfil clavando al caballo de c6 contra el rey negro y renovando la amenaza sobre el caballo de f6.',
        visualArrows: [
          { from: 'b5', to: 'e8', brush: 'red' },
          { from: 'e5', to: 'f6', brush: 'red' },
        ],
        visualSquares: [{ square: 'b5', brush: 'green' }],
      },
      14: {
        narracion:
          '8.Axc6 daña de forma permanente el flanco de dama negro: a cambio de la pareja de alfiles, dejas peones doblados en c6-c7 y un peón de d5 fácil de bloquear.',
        visualArrows: [{ from: 'c6', to: 'b7', brush: 'yellow' }],
        visualSquares: [{ square: 'c6', brush: 'green' }],
      },
      16: {
        narracion:
          '9.O-O pone a tu rey a salvo mientras el rey negro sigue en e8. Ahora tu plan es quirúrgico: f3 para echar al caballo de e4, Ae3 y Cd2/c4 presionando los peones doblados de c6.',
        visualArrows: [
          { from: 'f2', to: 'f3', brush: 'green' },
          { from: 'c1', to: 'e3', brush: 'blue' },
        ],
        visualSquares: [{ square: 'g1', brush: 'green' }],
        zoneSquares: [
          { square: 'c6', tone: 'red' },
          { square: 'e4', tone: 'yellow' },
          { square: 'g1', tone: 'green' },
        ],
      },
    },
    planVisuals: {
      structureZones: [
        { square: 'e5', tone: 'green' },
        { square: 'd4', tone: 'green' },
        { square: 'c6', tone: 'red' },
        { square: 'c7', tone: 'red' },
        { square: 'e4', tone: 'yellow' },
      ],
      structureHighlights: [
        { square: 'c6', brush: 'red' },
        { square: 'd4', brush: 'green' },
      ],
      structureArrows: [
        { from: 'f2', to: 'f3', brush: 'green' },
        { from: 'c5', to: 'd4', brush: 'yellow' },
      ],
      whiteArrows: [
        { from: 'f2', to: 'f3', brush: 'green' },
        { from: 'c1', to: 'e3', brush: 'green' },
        { from: 'b1', to: 'd2', brush: 'blue' },
      ],
      whiteHighlights: [
        { square: 'e4', brush: 'red' },
        { square: 'c6', brush: 'red' },
      ],
      whiteZones: [
        { square: 'f3', tone: 'green' },
        { square: 'c6', tone: 'red' },
      ],
      blackArrows: [
        { from: 'e8', to: 'g8', brush: 'yellow' },
        { from: 'c5', to: 'b6', brush: 'blue' },
        { from: 'f7', to: 'f6', brush: 'red' },
      ],
      blackHighlights: [{ square: 'e5', brush: 'yellow' }],
      blackZones: [
        { square: 'f6', tone: 'red' },
        { square: 'g8', tone: 'yellow' },
      ],
      linkedPawnStructureLabel: 'Gambito Escocés (bloqueo en d4 vs peones doblados c6)',
      rememberSummary:
        'En el Gambito Escocés (4.Ac4) castiga la codicia (...dxc3? o ...Cg4?) con el patrón Axf7+!, y contra la línea principal 4...Cf6 5.e5 d5 dobla en c6, enroca rápido y expulsa el caballo de e4 con f3.',
    },
  },

  // -------------------------------------------------------------------------
  // 2.5 Escocesa — Variante Steinitz (sc-steinitz)
  // 0:e4 1:e5 2:Nf3 3:Nc6 4:d4 5:exd4 6:Nxd4 7:Qh4 8:Nc3 9:Bb4 10:Be2 11:Qxe4
  // 12:Nb5 13:Bxc3+ 14:bxc3 15:Kd8 16:O-O 17:Nf6
  // FINAL: r1bk3r/pppp1ppp/2n2n2/1N6/4q3/2P5/P1P1BPPP/R1BQ1RK1 w - - 3 10
  // -------------------------------------------------------------------------
  'sc-steinitz': {
    plies: {
      7: {
        narracion:
          '4...Dh4 es la provocadora Variante Steinitz: la dama ataca tu peón de e4 y mira el punto f2, tentándote a cometer el error mortal 5.g3??.',
        realThreat: 'Ataca directamente el peón central blanco de e4.',
        visualArrows: [
          { from: 'h4', to: 'e4', brush: 'red' },
          { from: 'h4', to: 'f2', brush: 'yellow' },
        ],
        visualSquares: [
          { square: 'h4', brush: 'yellow' },
          { square: 'e4', brush: 'red' },
        ],
      },
      8: {
        narracion:
          '5.Cc3! es la respuesta clásica correcta: defiendes e4 con desarrollo (sin tocar jamás los peones delante de tu rey) y preparas castigar la salida prematura de la dama negra.',
        visualArrows: [
          { from: 'c3', to: 'e4', brush: 'green' },
          { from: 'd4', to: 'b5', brush: 'blue' },
        ],
        visualSquares: [{ square: 'c3', brush: 'green' }],
        sidelines: [
          {
            id: 'sc-steinitz-avoid-g3',
            kind: 'trap_avoid',
            title: 'Trampa mortal de club: 5.g3?? pierde la torre de h1 tras 5...Dxe4+!',
            deviator: 'w',
            triggerSan: 'g3',
            replacesMainPly: true,
            verdict: 'trampa',
            whyTempting:
              'Expulsar a la dama adelantada con un peón parece lógico y gratuito, pero abre la diagonal e4-h1 contra tu torre indefensa y deja e4 colgando con jaque.',
            steps: [
              {
                san: 'Qxe4+',
                explanation:
                  '5...Dxe4+! gana el peón central con jaque y ataca a la vez la torre indefensa de h1.',
                arrows: [
                  { from: 'e4', to: 'e1', brush: 'red' },
                  { from: 'e4', to: 'h1', brush: 'red' },
                ],
                highlightSquares: [
                  { square: 'e4', brush: 'red' },
                  { square: 'h1', brush: 'red' },
                ],
              },
              {
                san: 'Be2',
                explanation:
                  'Interponer el alfil (o la dama) salva el rey, pero no hay forma de salvar la torre de h1.',
                arrows: [{ from: 'e4', to: 'h1', brush: 'red' }],
                highlightSquares: [{ square: 'e2', brush: 'yellow' }],
              },
              {
                san: 'Qxh1+',
                explanation:
                  '6...Dxh1+ gana la torre con jaque y decide la partida en la jugada seis.',
                arrows: [{ from: 'h1', to: 'e1', brush: 'red' }],
                highlightSquares: [{ square: 'h1', brush: 'red' }],
              },
            ],
            memoryRule:
              'Contra 4...Dh4 en la Escocesa, jamás juegues 5.g3?? (pierde la torre por 5...Dxe4+); desarrolla 5.Cc3!.',
          },
        ],
      },
      10: {
        narracion:
          '6.Ae2! es el sacrificio teórico más venenoso contra la Steinitz: cedes el peón de e4 porque ahora 6...Dxe4 deja la casilla b5 y el punto c7 indefensos frente a 7.Cb5!.',
        visualArrows: [
          { from: 'd4', to: 'b5', brush: 'green' },
          { from: 'e1', to: 'g1', brush: 'blue' },
        ],
        visualSquares: [{ square: 'e2', brush: 'green' }],
      },
      12: {
        narracion:
          '7.Cb5! desata el contraataque: amenazas el doble letal 8.Cxc7+ ganando la torre de a8, obligando a las Negras a ceder su buen alfil de casillas negras y arruinar el enroque de su rey.',
        realThreat: 'Amenaza 8.Cxc7+ con doble a rey y torre de a8.',
        visualArrows: [{ from: 'b5', to: 'c7', brush: 'red' }],
        visualSquares: [
          { square: 'b5', brush: 'green' },
          { square: 'c7', brush: 'red' },
        ],
      },
      13: {
        narracion:
          '7...Axc3+ intenta estropear tu estructura de peones antes de defender c7 con 8...Rd8, pero entrega la pareja de alfiles en un tablero totalmente abierto.',
        visualArrows: [{ from: 'c3', to: 'e1', brush: 'yellow' }],
        visualSquares: [{ square: 'c3', brush: 'yellow' }],
        sidelines: [
          {
            id: 'sc-steinitz-punish-qe5',
            kind: 'trap_punish',
            title: 'Desvío rival: si 7...De5?, 8.f4! expulsa la dama y deja c7 indefenso',
            deviator: 'b',
            triggerSan: 'Qe5',
            replacesMainPly: true,
            verdict: 'mala',
            whyTempting:
              'Volver con la dama a e5 parece defender c7 y mantener el alfil de b4, pero la dama queda expuesta al golpe de peón 8.f4!.',
            steps: [
              {
                san: 'f4',
                explanation:
                  '8.f4! ataca a la dama negra con ganancia de tiempo y la obliga a abandonar la defensa de c7.',
                arrows: [{ from: 'f4', to: 'e5', brush: 'red' }],
                highlightSquares: [
                  { square: 'f4', brush: 'green' },
                  { square: 'e5', brush: 'red' },
                ],
              },
              {
                san: 'Bxc3+',
                explanation:
                  'El negro intercala el jaque en c3 buscando aire para su dama.',
                arrows: [{ from: 'c3', to: 'e1', brush: 'yellow' }],
                highlightSquares: [{ square: 'c3', brush: 'yellow' }],
              },
              {
                san: 'bxc3',
                explanation:
                  '9.bxc3 mantiene el ataque sobre la dama de e5 y la amenaza Cxc7+.',
                arrows: [{ from: 'f4', to: 'e5', brush: 'red' }],
                highlightSquares: [{ square: 'e5', brush: 'red' }],
              },
              {
                san: 'Qc5',
                explanation:
                  'Tras 9...Dc5 ya entra 10.Cxc7+ ganando la torre de a8 con ataque ganador.',
                arrows: [{ from: 'b5', to: 'c7', brush: 'red' }],
                highlightSquares: [{ square: 'c7', brush: 'red' }],
              },
            ],
            memoryRule:
              'Si el negro intenta defender c7 con 7...De5?, golpea de inmediato con 8.f4! para desviar la dama y entrar en c7.',
          },
        ],
      },
      15: {
        narracion:
          '8...Rd8 salva c7 a un precio enorme en seguridad del rey: el rey negro pierde el enroque en un centro abierto, las torres negras quedan desconectadas y tu pareja de alfiles dominará todas las diagonales.',
        visualArrows: [
          { from: 'e1', to: 'g1', brush: 'green' },
          { from: 'f1', to: 'e1', brush: 'blue' },
        ],
        visualSquares: [{ square: 'd8', brush: 'red' }],
        zoneSquares: [
          { square: 'd8', tone: 'red' },
          { square: 'e8', tone: 'red' },
        ],
      },
      16: {
        narracion:
          '9.O-O completa la seguridad de tu rey y mete la torre en la columna f/e lista para saltar a e1 con ganancia de tiempo sobre la dama de e4. Un peón de menos es barato por un ataque así.',
        visualArrows: [
          { from: 'f1', to: 'e1', brush: 'green' },
          { from: 'e2', to: 'f3', brush: 'blue' },
        ],
        visualSquares: [{ square: 'g1', brush: 'green' }],
      },
    },
    planVisuals: {
      structureZones: [
        { square: 'd8', tone: 'red' },
        { square: 'e4', tone: 'red' },
        { square: 'c7', tone: 'red' },
        { square: 'g1', tone: 'green' },
      ],
      structureHighlights: [
        { square: 'd8', brush: 'red' },
        { square: 'e4', brush: 'red' },
      ],
      structureArrows: [
        { from: 'f1', to: 'e1', brush: 'green' },
        { from: 'e2', to: 'f3', brush: 'green' },
      ],
      whiteArrows: [
        { from: 'f1', to: 'e1', brush: 'green' },
        { from: 'e2', to: 'f3', brush: 'green' },
        { from: 'c1', to: 'a3', brush: 'blue' },
      ],
      whiteHighlights: [
        { square: 'd8', brush: 'red' },
        { square: 'e1', brush: 'green' },
      ],
      whiteZones: [
        { square: 'e1', tone: 'green' },
        { square: 'd8', tone: 'red' },
      ],
      blackArrows: [
        { from: 'a7', to: 'a6', brush: 'yellow' },
        { from: 'h8', to: 'e8', brush: 'yellow' },
        { from: 'e4', to: 'f5', brush: 'blue' },
      ],
      blackHighlights: [{ square: 'b5', brush: 'yellow' }],
      blackZones: [
        { square: 'd8', tone: 'red' },
        { square: 'e8', tone: 'yellow' },
      ],
      linkedPawnStructureLabel: 'Sacrificio Steinitz (rey negro en d8 vs pareja de alfiles)',
      rememberSummary:
        'Contra 4...Dh4 jamás juegues 5.g3?? (pierde la torre); desarrolla 5.Cc3, sacrifica e4 con 6.Ae2! y golpea 7.Cb5! forzando 8...Rd8, para luego barrer el tablero con Te1, Af3 y Aa3.',
    },
  },

  // -------------------------------------------------------------------------
  // 2.6 Escocesa — Línea Malaniuk (sc-malaniuk)
  // 0:e4 1:e5 2:Nf3 3:Nc6 4:d4 5:exd4 6:Nxd4 7:Bb4+ 8:c3 9:Be7 10:Bc4 11:d6
  // 12:O-O 13:Nf6 14:Nd2 15:O-O 16:Re1 17:Re8
  // FINAL: r1bqr1k1/ppp1bppp/2np1n2/8/2BNP3/2P5/PP1N1PPP/R1BQR1K1 w - - 6 10
  // -------------------------------------------------------------------------
  'sc-malaniuk': {
    plies: {
      7: {
        narracion:
          '4...Ab4+ (Variante Malaniuk) busca provocar 5.c3 para quitar la casilla c3 a tu caballo de dama antes de retirarse a e7. La trampa estratégica para el negro es que pierde un tiempo valioso.',
        realThreat: 'Jaque que obliga a responder con c3 o Cc3.',
        visualArrows: [{ from: 'b4', to: 'e1', brush: 'red' }],
        visualSquares: [{ square: 'b4', brush: 'yellow' }],
      },
      8: {
        narracion:
          '5.c3 gana un tiempo sobre el alfil negro, blinda d4 de por vida y deja tu centro listo para desplegar Ac4, O-O y Cd2 con gran armonía.',
        realThreat: 'Ataca al alfil negro de b4 obligándolo a retroceder.',
        visualArrows: [
          { from: 'c3', to: 'b4', brush: 'red' },
          { from: 'c3', to: 'd4', brush: 'green' },
        ],
        visualSquares: [{ square: 'c3', brush: 'green' }],
      },
      9: {
        narracion:
          '5...Ae7 es la retirada sólida de Malaniuk, aunque pasiva: ahora las Blancas pueden desarrollar con plena comodidad y sin amenazas inmediatas.',
        visualArrows: [{ from: 'f1', to: 'c4', brush: 'green' }],
        visualSquares: [{ square: 'e7', brush: 'yellow' }],
        sidelines: [
          {
            id: 'sc-malaniuk-punish-ba5',
            kind: 'trap_punish',
            title: 'Desvío de club: 5...Aa5? deja débil g7 tras 6.Cxc6 bxc6 7.Dd4!',
            deviator: 'b',
            triggerSan: 'Ba5',
            replacesMainPly: true,
            verdict: 'imprecisa',
            whyTempting:
              'Mantener el alfil activo en la diagonal a5-e1 parece más enérgico que volver a e7, pero aleja al alfil del flanco de rey.',
            steps: [
              {
                san: 'Nxc6',
                explanation:
                  '6.Cxc6 dobla los peones negros y despeja la gran diagonal central para tu dama.',
                arrows: [{ from: 'd1', to: 'd4', brush: 'blue' }],
                highlightSquares: [{ square: 'c6', brush: 'green' }],
              },
              {
                san: 'bxc6',
                explanation:
                  'La estructura negra del flanco de dama queda fracturada y g7 sin defensor.',
                arrows: [{ from: 'd1', to: 'd4', brush: 'red' }],
                highlightSquares: [{ square: 'g7', brush: 'red' }],
              },
              {
                san: 'Qd4',
                explanation:
                  '7.Dd4! ataca el peón de g7 y centraliza la dama con fuerza mientras el alfil negro de a5 mira al vacío.',
                arrows: [{ from: 'd4', to: 'g7', brush: 'red' }],
                highlightSquares: [
                  { square: 'd4', brush: 'green' },
                  { square: 'g7', brush: 'red' },
                ],
              },
            ],
            memoryRule:
              'Si ante 5.c3 el negro retira a 5...Aa5?, cambia 6.Cxc6 bxc6 y golpea de inmediato g7 con 7.Dd4!.',
          },
        ],
      },
      10: {
        narracion:
          '6.Ac4 coloca tu alfil en la diagonal más activa mirando a f7 y controlando d5. A diferencia de la Clásica, el negro ya gastó un tiempo en ...Ab4+-Ae7 y no puede presionar d4 fácilmente.',
        visualArrows: [
          { from: 'c4', to: 'f7', brush: 'red' },
          { from: 'c4', to: 'd5', brush: 'green' },
        ],
        visualSquares: [{ square: 'c4', brush: 'green' }],
      },
      11: {
        narracion:
          '6...d6 defiende e5/c5 y evita que 7.Cxc6 bxc6 8.e5! expulse al caballo rey. Es la jugada precisa antes de desarrollar ...Cf6.',
        visualArrows: [{ from: 'd6', to: 'e5', brush: 'yellow' }],
        visualSquares: [{ square: 'd6', brush: 'yellow' }],
        sidelines: [
          {
            id: 'sc-malaniuk-punish-nf6',
            kind: 'trap_punish',
            title: 'Error de orden: 6...Cf6? permite 7.Cxc6 bxc6 8.e5! con enorme iniciativa',
            deviator: 'b',
            triggerSan: 'Nf6',
            replacesMainPly: true,
            verdict: 'imprecisa',
            whyTempting:
              'Sacar el caballo de rey atacando e4 es reflejo automático, pero sin ...d6 el peón blanco de e4 puede saltar a e5 ganando tiempos.',
            steps: [
              {
                san: 'Nxc6',
                explanation:
                  '7.Cxc6 dobla los peones del ala de dama antes de lanzar el empuje central.',
                arrows: [{ from: 'e4', to: 'e5', brush: 'blue' }],
                highlightSquares: [{ square: 'c6', brush: 'green' }],
              },
              {
                san: 'bxc6',
                explanation:
                  'Al retomar con peón, la casilla e5 queda libre para tu avance.',
                arrows: [{ from: 'e4', to: 'e5', brush: 'red' }],
                highlightSquares: [{ square: 'e5', brush: 'blue' }],
              },
              {
                san: 'e5',
                explanation:
                  '8.e5! desaloja al caballo de f6 con ganancia de tiempo (si 8...Cd5 9.Axd5 cxd5 10.Dxd5 ganas peón y atacas a8).',
                arrows: [{ from: 'e5', to: 'f6', brush: 'red' }],
                highlightSquares: [
                  { square: 'e5', brush: 'green' },
                  { square: 'f6', brush: 'red' },
                ],
              },
            ],
            memoryRule:
              'Si el negro juega 6...Cf6 sin ...d6 en la Malaniuk, castiga con 7.Cxc6 bxc6 8.e5!.',
          },
        ],
      },
      14: {
        narracion:
          '8.Cd2 desarrolla el caballo de dama con flexibilidad: defiende e4, prepara Cf1-g3-f5 (o Cc4) y despeja el camino para Te1 y h3.',
        visualArrows: [
          { from: 'd2', to: 'e4', brush: 'green' },
          { from: 'd2', to: 'f1', brush: 'blue' },
        ],
        visualSquares: [{ square: 'd2', brush: 'green' }],
      },
      16: {
        narracion:
          '9.Te1 domina la columna e semiabierta y sobreprotege e4, liberando tus caballos y tu alfil de c4 para empezar la presión en el flanco de rey con Cf1-g3 o Cf5.',
        visualArrows: [
          { from: 'e1', to: 'e4', brush: 'green' },
          { from: 'd4', to: 'f5', brush: 'blue' },
        ],
        visualSquares: [{ square: 'e1', brush: 'green' }],
        zoneSquares: [
          { square: 'f5', tone: 'blue' },
          { square: 'e4', tone: 'green' },
        ],
      },
    },
    planVisuals: {
      structureZones: [
        { square: 'e4', tone: 'green' },
        { square: 'c3', tone: 'green' },
        { square: 'd6', tone: 'yellow' },
        { square: 'f5', tone: 'blue' },
      ],
      structureHighlights: [
        { square: 'e4', brush: 'green' },
        { square: 'f5', brush: 'blue' },
      ],
      structureArrows: [
        { from: 'd4', to: 'f5', brush: 'green' },
        { from: 'e1', to: 'e4', brush: 'green' },
      ],
      whiteArrows: [
        { from: 'd4', to: 'f5', brush: 'green' },
        { from: 'd2', to: 'f1', brush: 'blue' },
        { from: 'h2', to: 'h3', brush: 'blue' },
      ],
      whiteHighlights: [
        { square: 'f5', brush: 'green' },
        { square: 'd5', brush: 'blue' },
      ],
      whiteZones: [
        { square: 'f5', tone: 'green' },
        { square: 'e4', tone: 'green' },
      ],
      blackArrows: [
        { from: 'c6', to: 'e5', brush: 'yellow' },
        { from: 'd6', to: 'd5', brush: 'red' },
        { from: 'e7', to: 'f8', brush: 'blue' },
      ],
      blackHighlights: [{ square: 'd5', brush: 'red' }],
      blackZones: [
        { square: 'd5', tone: 'red' },
        { square: 'e5', tone: 'yellow' },
      ],
      linkedPawnStructureLabel: 'Centro Escocés con ventaja de espacio (e4-c3 vs d6)',
      rememberSummary:
        'Contra 4...Ab4+ responde 5.c3 y tras 5...Ae7 toma el mando con 6.Ac4, O-O, Cd2 y Te1; vigila 6...Cf6? (castigado con Cxc6 y e5!) y prepara maniobras hacia f5 o f4.',
    },
  },
};


// ============================================================================
// 3. DEFENSA ESCANDINAVA (scandinavian) — 6 LÍNEAS ENRIQUECIDAS + TRAMPAS
// ============================================================================

export const SCANDINAVIAN_ENRICHMENT: RepertoireEnrichmentMap = {
  // 3.1 Variante Clásica (scand-classical)
  // 0:e4 1:d5 2:exd5 3:Qxd5 4:Nc3 5:Qa5 6:d4 7:Nf6 8:Nf3 9:c6 10:Bc4 11:Bf5 12:Bd2 13:e6 14:Qe2 15:Bb4
  'scand-classical': {
    plies: {
      1: {
        narracion:
          '1...d5 desafía el centro desde el primer movimiento: impides que las Blancas construyan una pareja cómoda de peones y abres de inmediato la columna d para tu futura dama y torre.',
        visualArrows: [{ from: 'd5', to: 'e4', brush: 'red' }],
        visualSquares: [{ square: 'd5', brush: 'green' }],
      },
      5: {
        narracion:
          '3...Da5 es la retirada clásica que da sentido a la Escandinava: la dama queda activa clavando al caballo de c3 (cuando salga el peón de d) y se aleja de futuros ataques por el centro.',
        visualArrows: [{ from: 'a5', to: 'e1', brush: 'blue' }],
        visualSquares: [{ square: 'a5', brush: 'green' }],
        sidelines: [
          {
            id: 'scand-classical-trap-qa5-b4',
            kind: 'rival_alt',
            title: 'Desvío rival: 4.b4?! es un truco falso que se refuta con 4...Dxb4',
            deviator: 'w',
            triggerSan: 'b4',
            replacesMainPly: false,
            verdict: 'imprecisa',
            whyTempting:
              'Algunos jugadores lanzan b4 buscando atacar a tu dama y ganar tiempos con Tb1.',
            steps: [
              {
                san: 'Qxb4',
                explanation:
                  'Capturas un peón central de regalo: tu dama siempre tiene retirada segura hacia d6 o a5.',
                arrows: [{ from: 'b4', to: 'c3', brush: 'red' }],
                highlightSquares: [{ square: 'b4', brush: 'green' }],
              },
              {
                san: 'Rb1',
                explanation:
                  'El blanco intenta recuperar el tiempo atacando la dama por la columna b.',
                arrows: [{ from: 'b1', to: 'b4', brush: 'red' }],
              },
              {
                san: 'Qd6',
                explanation:
                  '5...Dd6 pone a salvo la dama dejando al negro con un peón extra limpio y cero compensación clara.',
                arrows: [{ from: 'd6', to: 'd4', brush: 'green' }],
                highlightSquares: [{ square: 'd6', brush: 'green' }],
              },
            ],
            memoryRule:
              'En la Escandinava, si el rival entrega b4 prematuramente antes de d4, come tranquilo 4...Dxb4 y retírate a d6 o a5.',
          },
        ],
      },
      9: {
        narracion:
          '5...c6 es tu seguro de vida en la Escandinava: construye un muro junto a ...e6 que niega d5 y b5 al caballo blanco y abre una ruta de escape c7 para tu dama si el rival ataca con Ad2.',
        visualArrows: [
          { from: 'a5', to: 'c7', brush: 'blue' },
          { from: 'c6', to: 'd5', brush: 'green' },
        ],
        visualSquares: [{ square: 'c6', brush: 'green' }],
      },
      11: {
        narracion:
          '6...Af5 saca tu alfil de dama fuera de la futura cadena de peones ANTES de cerrar con ...e6. Esta es la joya posicional que hace sólida a la Escandinava.',
        visualArrows: [{ from: 'f5', to: 'c2', brush: 'green' }],
        visualSquares: [{ square: 'f5', brush: 'green' }],
      },
      12: {
        narracion:
          '7.Ad2 prepara la amenaza típica de descubierta (Cd5 o Cb5 si la dama se duerme). A partir de aquí toca jugar con precisión ...e6 y ...Ab4.',
        realThreat: 'Prepara descubiertas tácticas con Cd5 aprovechando la columna a5-e1.',
        visualArrows: [{ from: 'd2', to: 'a5', brush: 'red' }],
        visualSquares: [{ square: 'd2', brush: 'yellow' }],
        sidelines: [
          {
            id: 'scand-classical-trap-nd5',
            kind: 'trap_avoid',
            title: 'Trampa mortal: tras 7.Ad2 e6 8.Cd5? cuida tu dama en a5',
            deviator: 'b',
            triggerSan: 'e6',
            replacesMainPly: false,
            verdict: 'buena',
            whyTempting:
              'Jugar ...e6 es correcto, pero exige conocer al dedillo qué hacer si el blanco salta con 8.Cd5 o 8.d5 buscando la descubierta.',
            steps: [
              {
                san: 'Nd5',
                explanation:
                  '8.Cd5 descubre el ataque del alfil de d2 contra tu dama en a5.',
                arrows: [
                  { from: 'd2', to: 'a5', brush: 'red' },
                  { from: 'd5', to: 'c7', brush: 'red' },
                ],
              },
              {
                san: 'Qd8',
                explanation:
                  '8...Dd8! es la única retirada exacta: ataca el caballo de d5 y protege c7 sin perder material.',
                arrows: [{ from: 'd8', to: 'd5', brush: 'green' }],
                highlightSquares: [{ square: 'd8', brush: 'green' }],
              },
              {
                san: 'Nxf6+',
                explanation:
                  'Si el blanco cambia en f6, recapturas tranquilo con ...gxf6 o ...Dxf6 manteniendo sólida la posición.',
                arrows: [{ from: 'd8', to: 'f6', brush: 'blue' }],
              },
            ],
            memoryRule:
              'Si tras 7.Ad2 e6 el blanco dispara 8.Cd5 buscando doblete, retira sin miedo 8...Dd8!.',
          },
        ],
      },
      15: {
        narracion:
          '8...Ab4 desarrolla el alfil con actividad y prepara ...O-O y ...Cbd7. Como tu peón de c6 y el alfil de f5 blindan las casillas claras, tu rey en g8 estará mucho más sólido de lo que parece frente a un eventual enroque largo blanco.',
        visualArrows: [
          { from: 'b4', to: 'c3', brush: 'red' },
          { from: 'e8', to: 'g8', brush: 'blue' },
        ],
        visualSquares: [{ square: 'b4', brush: 'green' }],
      },
    },
    planVisuals: {
      linkedPawnStructureLabel: 'Muro Caro-Kann Escandinavo (c6-e6)',
      whiteArrows: [
        { from: 'e1', to: 'g1', brush: 'blue' },
        { from: 'f3', to: 'e5', brush: 'red' },
      ],
      blackArrows: [
        { from: 'b8', to: 'd7', brush: 'blue' },
        { from: 'e8', to: 'g8', brush: 'green' },
      ],
      structureZones: [
        { square: 'c7', tone: 'green' },
        { square: 'e5', tone: 'yellow' },
      ],
      rememberSummary:
        'Completa siempre la secuencia ...Da5 → ...c6 → ...Af5 → ...e6; ante la descubierta Cd5 recuerda volver a d8.',
    },
  },

  // 3.2 Variante Moderna Dama d6 (scand-modern-qd6)
  // 0:e4 1:d5 2:exd5 3:Qxd5 4:Nc3 5:Qd6 6:d4 7:Nf6 8:Nf3 9:c6 10:g3 11:Bf5 12:Bg2 13:e6 14:O-O 15:Be7
  'scand-modern-qd6': {
    plies: {
      5: {
        narracion:
          '3...Dd6 es la elección favorita moderna (popularizada por Tiviakov): tu dama se coloca protegida de los saltos Cc3/Ad2, vigila e5 y deja la columna c libre para ...c6 y ...Af5.',
        visualArrows: [
          { from: 'd6', to: 'e5', brush: 'green' },
          { from: 'd6', to: 'f4', brush: 'blue' },
        ],
        visualSquares: [{ square: 'd6', brush: 'green' }],
      },
      10: {
        narracion:
          '6.g3 busca fianchettar el alfil en g2 para presionar tu flanco de dama y preparar Af4 echando a tu dama de d6.',
        realThreat: 'Amenaza Af4 ganando un tiempo sobre tu dama en d6.',
        visualArrows: [{ from: 'c1', to: 'f4', brush: 'red' }],
        visualSquares: [{ square: 'f4', brush: 'yellow' }],
        sidelines: [
          {
            id: 'scand-qd6-trap-bf4',
            kind: 'rival_alt',
            title: 'Plan típico rival: 7.Af4 ataca tu dama y 7...Dxf4?? pierde la dama',
            deviator: 'b',
            triggerSan: 'Bf5',
            replacesMainPly: false,
            verdict: 'buena',
            whyTempting:
              'Con ...Af5 ya preparas la retirada a d8 o b4 antes de que el rival pueda jugar Af4.',
            steps: [
              {
                san: 'Bf4',
                explanation:
                  'Si el blanco ataca tu dama de inmediato con 7.Af4, no te asustes: tienes ...Dd8 y ...Db4.',
                arrows: [{ from: 'f4', to: 'd6', brush: 'red' }],
              },
              {
                san: 'Qb4',
                explanation:
                  '7...Db4! contraataca b2 y obliga al blanco a defender el peón sin ganar iniciativa.',
                arrows: [{ from: 'b4', to: 'b2', brush: 'red' }],
                highlightSquares: [{ square: 'b4', brush: 'green' }],
              },
              {
                san: 'Rb1',
                explanation:
                  'El blanco debe colocar su torre pasivamente en b1 para sostener b2.',
                arrows: [{ from: 'b1', to: 'b2', brush: 'yellow' }],
              },
            ],
            memoryRule:
              'Con la dama en d6, ante un rápido Af4 mira siempre el contraataque ...Db4 sobre b2.',
          },
        ],
      },
      11: {
        narracion:
          '6...Af5 controla e4 antes de cerrar con ...e6, asegurando la salida del alfil de dama y cubriendo f4 frente a ideas agresivas blancas.',
        visualArrows: [{ from: 'f5', to: 'c2', brush: 'green' }],
        visualSquares: [{ square: 'f5', brush: 'green' }],
      },
      13: {
        narracion:
          '7...e6 consolida el muro sólido c6-e6: ahora ningún caballo blanco podrá asentarse fácilmente en d5 o b5 y puedes completar ...Ae7 y ...O-O.',
        visualArrows: [{ from: 'f8', to: 'e7', brush: 'blue' }],
        visualSquares: [{ square: 'e6', brush: 'green' }],
      },
      15: {
        narracion:
          '8...Ae7 prepara el enroque corto. Gracias al peón en e6 y al alfil de f5 aún activo, el rey negro tendrá un escudo compacto y podrás preparar ...h6 para darle una retirada al alfil ante Ch4.',
        visualArrows: [
          { from: 'e8', to: 'g8', brush: 'blue' },
          { from: 'h7', to: 'h6', brush: 'yellow' },
        ],
        visualSquares: [{ square: 'e7', brush: 'green' }],
        sidelines: [
          {
            id: 'scand-qd6-avoid-ch4',
            kind: 'own_alt',
            title: 'Idea profiláctica: ante 9.Af4, retira tranquilo a d8 o b4',
            deviator: 'w',
            triggerSan: 'Bf4',
            replacesMainPly: false,
            verdict: 'buena',
            whyTempting:
              'Es el intento más frecuente del blanco tras completar el enroque.',
            steps: [
              {
                san: 'Qd8',
                explanation:
                  '9...Dd8 mantiene el muro c6-e6 intacto y evita cualquier pérdida adicional de tiempos.',
                arrows: [{ from: 'd8', to: 'd5', brush: 'yellow' }],
              },
              {
                san: 'Nh4',
                explanation:
                  'Si el blanco intenta cazar tu alfil de f5 con Ch4, responde con ...Ag4 o ...Ag6.',
                arrows: [{ from: 'h4', to: 'f5', brush: 'red' }],
              },
              {
                san: 'Bg6',
                explanation:
                  'Si el blanco cambia Cxg6 hxg6, tu torre de h8 se activa sola por la columna h.',
                arrows: [{ from: 'h8', to: 'h2', brush: 'green' }],
                highlightSquares: [{ square: 'g6', brush: 'green' }],
              },
            ],
            memoryRule:
              'En la Escandinava moderna no temas Ch4 contra tu alfil en g6: ...hxg6 abre la columna h gratis para tu torre.',
          },
        ],
      },
    },
    planVisuals: {
      linkedPawnStructureLabel: 'Estructura Sólida c6-e6 vs Fianchetto',
      whiteArrows: [
        { from: 'c1', to: 'f4', brush: 'red' },
        { from: 'f1', to: 'e1', brush: 'blue' },
      ],
      blackArrows: [
        { from: 'e8', to: 'g8', brush: 'green' },
        { from: 'b8', to: 'd7', brush: 'blue' },
      ],
      structureZones: [
        { square: 'd6', tone: 'green' },
        { square: 'f4', tone: 'yellow' },
      ],
      rememberSummary:
        '3...Dd6 evita las descubiertas sobre a5: saca ...Af5, arma ...c6-...e6 y guarda ...h6/...Ag6 si buscan cazar tu alfil.',
    },
  },

  // 3.3 Retirada Sólida (scand-qd8)
  // 0:e4 1:d5 2:exd5 3:Qxd5 4:Nc3 5:Qd8 6:d4 7:Nf6 8:Nf3 9:Bg4 10:h3 11:Bxf3 12:Qxf3 13:c6 14:Be3 15:e6
  'scand-qd8': {
    plies: {
      5: {
        narracion:
          '3...Dd8 regresa a casa: admites ceder dos tiempos de apertura a cambio de dejar tu dama completamente inmune a todo truco táctico y conservar una estructura de roca.',
        visualArrows: [{ from: 'd8', to: 'd4', brush: 'yellow' }],
        visualSquares: [{ square: 'd8', brush: 'green' }],
      },
      9: {
        narracion:
          '5...Ag4 busca simplificar una pieza menor y clava al caballo que sostiene d4. Cuantas menos piezas queden, menos importa la ligera ventaja de espacio blanca.',
        visualArrows: [{ from: 'g4', to: 'f3', brush: 'red' }],
        visualSquares: [{ square: 'g4', brush: 'green' }],
      },
      11: {
        narracion:
          '6...Axf3 es obligada tras 6.h3 para mantener la presión sobre d4 y evitar perder tiempos retrocediendo a h5, donde g4 podría encerrarte.',
        visualArrows: [{ from: 'f3', to: 'd1', brush: 'red' }],
        visualSquares: [{ square: 'f3', brush: 'yellow' }],
      },
      13: {
        narracion:
          '7...c6 es la defensa vital: tu dama ya está atacando d4 y ...c6 impide tanto Dxb7! como el salto Cb5.',
        realThreat: 'Si descuidas b7, Dxb7 gana el peón y atrapa tu torre de a8.',
        visualArrows: [{ from: 'c6', to: 'd5', brush: 'green' }],
        visualSquares: [{ square: 'c6', brush: 'green' }],
        sidelines: [
          {
            id: 'scand-qd8-trap-qxb7',
            kind: 'trap_avoid',
            title: 'Error fatal de club: 7...e6?? permite 8.Dxb7 ganando torre',
            deviator: 'b',
            triggerSan: 'e6',
            replacesMainPly: true,
            verdict: 'mala',
            whyTempting:
              'Cerrar con ...e6 para desarrollar rápido el alfil de f8 parece natural, pero deja totalmente desprotegido el peón de b7.',
            steps: [
              {
                san: 'Qxb7',
                explanation:
                  '8.Dxb7! captura el peón y ataca directamente tu torre de a8.',
                arrows: [{ from: 'b7', to: 'a8', brush: 'red' }],
                highlightSquares: [{ square: 'b7', brush: 'green' }],
              },
              {
                san: 'Nbd7',
                explanation:
                  'Si intentas salvar la torre bloqueando la diagonal, pierdes espacio y material en c6 o a7.',
                arrows: [{ from: 'c3', to: 'b5', brush: 'red' }],
              },
              {
                san: 'Nb5',
                explanation:
                  '9.Cb5 amenaza Cc7+ y el colapso inmediato del flanco de dama negro.',
                arrows: [{ from: 'b5', to: 'c7', brush: 'red' }],
                highlightSquares: [{ square: 'c7', brush: 'red' }],
              },
            ],
            memoryRule:
              'Cuando la dama blanca está en f3 mirando b7, defiende SIEMPRE b7 con 7...c6 antes de jugar ...e6.',
          },
          {
            id: 'scand-qd8-punish-nxd4',
            kind: 'rival_alt',
            title: 'Cuidado con la trampa: 7...Dxd4?? abre la dama a 8.Dxb7',
            deviator: 'b',
            triggerSan: 'Qxd4',
            replacesMainPly: true,
            verdict: 'mala',
            whyTempting:
              'Comer el peón central d4 parece gratis tras ...Axf3, pero olvidas que b7 queda en el aire bajo el fuego directo de Df3.',
            steps: [
              {
                san: 'Qxb7',
                explanation:
                  '8.Dxb7! amenaza tomar la torre en a8 y dar mate o ganar pieza.',
                arrows: [{ from: 'b7', to: 'a8', brush: 'red' }],
              },
              {
                san: 'Qe5+',
                explanation:
                  'El jaque desesperado no salva la posición porque el blanco cubre cómodo.',
                arrows: [{ from: 'e5', to: 'e1', brush: 'yellow' }],
              },
              {
                san: 'Be2',
                explanation:
                  '9.Ae2 deja a tu torre de a8 completamente atrapada sin escape.',
                arrows: [{ from: 'b7', to: 'a8', brush: 'red' }],
                highlightSquares: [{ square: 'a8', brush: 'red' }],
              },
            ],
            memoryRule:
              '¡Nunca comas 7...Dxd4? con la dama blanca en f3! 8.Dxb7 atrapa tu torre de a8.',
          },
        ],
      },
      15: {
        narracion:
          '8...e6 blinda el centro y prepara ...Cbd7, ...Ae7 y ...O-O. Aunque las Blancas tienen la pareja de alfiles, tu falta de debilidades y tus caballos sólidos convierten esta variante en una fortaleza difícil de derribar.',
        visualArrows: [
          { from: 'b8', to: 'd7', brush: 'blue' },
          { from: 'f8', to: 'e7', brush: 'blue' },
        ],
        visualSquares: [{ square: 'e6', brush: 'green' }],
      },
    },
    planVisuals: {
      linkedPawnStructureLabel: 'Fortaleza c6-e6 contra Pareja de Alfiles',
      whiteArrows: [
        { from: 'f1', to: 'd3', brush: 'blue' },
        { from: 'e1', to: 'c1', brush: 'blue' },
      ],
      blackArrows: [
        { from: 'b8', to: 'd7', brush: 'blue' },
        { from: 'c6', to: 'c5', brush: 'yellow' },
      ],
      structureZones: [
        { square: 'b7', tone: 'red' },
        { square: 'd4', tone: 'yellow' },
      ],
      rememberSummary:
        'En 3...Dd8 recuerda la regla de oro: tras 6.h3 Axf3 7.Dxf3 juega 7...c6! obligatorio (nunca ...Dxd4?? ni ...e6?? por Dxb7).',
    },
  },

  // 3.4 Variante del Caballo (scand-marshall-nf6)
  // 0:e4 1:d5 2:exd5 3:Nf6 4:d4 5:Nxd5 6:Nf3 7:g6 8:Be2 9:Bg7 10:O-O 11:O-O 12:c4 13:Nb6 14:Nc3 15:Nc6
  'scand-marshall-nf6': {
    plies: {
      3: {
        narracion:
          '2...Cf6 evita sacar la dama pronto: el objetivo es recuperar en d5 con pieza menor (o lanzar un gambito si el blanco defiende d5 con c4).',
        visualArrows: [{ from: 'f6', to: 'd5', brush: 'green' }],
        visualSquares: [{ square: 'f6', brush: 'green' }],
      },
      7: {
        narracion:
          '4...g6 prepara el fianchetto moderno en g7 para transformar la Escandinava en una batalla hipermoderna: cedes el centro c4-d4 ahora para minarlo después desde g7 y c6.',
        visualArrows: [{ from: 'f8', to: 'g7', brush: 'blue' }],
        visualSquares: [{ square: 'g6', brush: 'green' }],
      },
      12: {
        narracion:
          '7.c4 gana espacio atacando el caballo de d5. Retirarse a b6 es la elección más elástica porque sigue vigilando d5 y c4.',
        realThreat: 'Desaloja el caballo de d5 para consolidar un centro amplio.',
        visualArrows: [{ from: 'c4', to: 'd5', brush: 'red' }],
        visualSquares: [{ square: 'c4', brush: 'yellow' }],
      },
      13: {
        narracion:
          '7...Cb6 mira directamente al peón de d4 y a c4 mientras prepara ...Cc6 para multiplicar el fuego sobre d4.',
        visualArrows: [
          { from: 'b6', to: 'd5', brush: 'blue' },
          { from: 'b6', to: 'c4', brush: 'blue' },
        ],
        visualSquares: [{ square: 'b6', brush: 'green' }],
        sidelines: [
          {
            id: 'scand-marshall-avoid-nf4',
            kind: 'rival_alt',
            title: 'Error de club: 7...Cf6 deja el peón de d4 sin presión',
            deviator: 'b',
            triggerSan: 'Nf6',
            replacesMainPly: true,
            verdict: 'imprecisa',
            whyTempting:
              'Volver a f6 parece seguro, pero encierra tu alfil de g7 y deja libre a las Blancas para consolidar.',
            steps: [
              {
                san: 'Nc3',
                explanation:
                  'Las Blancas desarrollan con ventaja de espacio sin ninguna presión real sobre d4.',
                arrows: [{ from: 'c3', to: 'd5', brush: 'green' }],
              },
              {
                san: 'Nc6',
                explanation:
                  'Si ahora intentas golpear d4 con ...Cc6, el blanco ya dispone de Ae3 o d5.',
                arrows: [{ from: 'd4', to: 'd5', brush: 'red' }],
              },
              {
                san: 'Be3',
                explanation:
                  '8.Ae3 blinda d4 por completo y las Blancas disfrutan de una estructura superior.',
                arrows: [{ from: 'e3', to: 'd4', brush: 'green' }],
                highlightSquares: [{ square: 'd4', brush: 'green' }],
              },
            ],
            memoryRule:
              'Ante 7.c4 retira el caballo a b6 (no a f6): desde b6 despejas la gran diagonal de Ag7 y atacas c4.',
          },
        ],
      },
      15: {
        narracion:
          '8...Cc6 culmina la presión indirecta sobre d4 (combinando ...Cc6, ...Ag7 y ...Ag4). Ten en cuenta la seguridad del rey: tu enroque en g8 depende del alfil de g7, así que evita cambiarlo sin necesidad para no dejar huecos en las casillas oscuras.',
        visualArrows: [
          { from: 'c6', to: 'd4', brush: 'red' },
          { from: 'g7', to: 'd4', brush: 'red' },
        ],
        visualSquares: [{ square: 'd4', brush: 'red' }],
        sidelines: [
          {
            id: 'scand-marshall-punish-d5',
            kind: 'trap_punish',
            title: 'Empuje prematuro rival: 9.d5? entrega c4 y la casilla e5',
            deviator: 'w',
            triggerSan: 'd5',
            replacesMainPly: false,
            verdict: 'imprecisa',
            whyTempting:
              'Avanzar d5 echando a tu caballo parece ganar espacio, pero desprotege c4 y deja un agujero enorme en e5.',
            steps: [
              {
                san: 'Ne5',
                explanation:
                  '9...Ce5! ataca c4 aprovechando que tu caballo de b6 también apunta allí.',
                arrows: [
                  { from: 'e5', to: 'c4', brush: 'red' },
                  { from: 'b6', to: 'c4', brush: 'red' },
                ],
                highlightSquares: [{ square: 'e5', brush: 'green' }],
              },
              {
                san: 'Nxe5',
                explanation:
                  'Si el blanco cambia caballos, tu alfil de g7 revive como un monstruo en toda la gran diagonal.',
                arrows: [{ from: 'g7', to: 'e5', brush: 'green' }],
              },
              {
                san: 'Bxe5',
                explanation:
                  'Las Negras recuperan control absoluto de las casillas oscuras y amenazan ...e6 contra d5.',
                arrows: [{ from: 'e5', to: 'b2', brush: 'green' }],
                highlightSquares: [{ square: 'e5', brush: 'green' }],
              },
            ],
            memoryRule:
              'En la Escandinava fianchetto, si el rival se lanza con d5 prematuro, salta ...Ce5! atacando c4.',
          },
        ],
      },
    },
    planVisuals: {
      linkedPawnStructureLabel: 'Centro Blanco c4-d4 vs Fianchetto Ag7',
      whiteArrows: [
        { from: 'c1', to: 'e3', brush: 'green' },
        { from: 'd4', to: 'd5', brush: 'blue' },
      ],
      blackArrows: [
        { from: 'c8', to: 'g4', brush: 'red' },
        { from: 'c6', to: 'd4', brush: 'red' },
      ],
      structureZones: [
        { square: 'd4', tone: 'red' },
        { square: 'e5', tone: 'green' },
      ],
      rememberSummary:
        'Mantén viva la diagonal de g7 retirando ...Cb6 y presiona d4 con ...Cc6 y ...Ag4; castiga d5 prematuro con ...Ce5!.',
    },
  },

  // 3.5 Gambito Islandés (scand-icelandic)
  // 0:e4 1:d5 2:exd5 3:Nf6 4:c4 5:e6 6:dxe6 7:Bxe6 8:Nf3 9:Nc6 10:d4 11:Bb4+ 12:Nc3 13:Qe7
  'scand-icelandic': {
    plies: {
      5: {
        narracion:
          '3...e6! es el Gambito Islandés: ante la defensa codiciosa 3.c4, sacrificas el peón para destrozar el desarrollo blanco y abrir todas tus líneas contra e1.',
        visualArrows: [{ from: 'e6', to: 'd5', brush: 'red' }],
        visualSquares: [{ square: 'e6', brush: 'green' }],
      },
      7: {
        narracion:
          '4...Axe6 ya pone en juego un alfil muy activo apuntando a c4 mientras las Blancas todavía no desarrollan ni un solo caballo.',
        visualArrows: [{ from: 'e6', to: 'c4', brush: 'red' }],
        visualSquares: [{ square: 'e6', brush: 'green' }],
      },
      11: {
        narracion:
          '6...Ab4+ clava al caballo o fuerza una cobertura incómoda preparando la jugada clave de la variante: ...De7 con amenaza mortal de descubierta.',
        visualArrows: [{ from: 'b4', to: 'e1', brush: 'red' }],
        visualSquares: [{ square: 'b4', brush: 'green' }],
        sidelines: [
          {
            id: 'scand-icelandic-trap-bd2',
            kind: 'trap_punish',
            title: 'Error blanco: 7.Ad2? permite 7...De7 y pierde actividad contra el rey en e1',
            deviator: 'w',
            triggerSan: 'Bd2',
            replacesMainPly: false,
            verdict: 'imprecisa',
            whyTempting:
              'Cubrir el jaque con Ad2 parece natural para mantener libre Cc3.',
            steps: [
              {
                san: 'Qe7',
                explanation:
                  '7...De7! clava el alfil y prepara ...O-O-O o ...Axc4+ contra el rey en e1.',
                arrows: [{ from: 'e7', to: 'e1', brush: 'red' }],
                highlightSquares: [{ square: 'e7', brush: 'green' }],
              },
              {
                san: 'Bxb4',
                explanation:
                  'Si el blanco cambia tu alfil de b4 para librarse de la clavada...',
                arrows: [{ from: 'b4', to: 'd2', brush: 'yellow' }],
              },
              {
                san: 'Qxb4+',
                explanation:
                  '8...Dxb4+ recupera con jaque, ataca b2 y deja al blanco sin enrocar ni desarrollo.',
                arrows: [{ from: 'b4', to: 'e1', brush: 'red' }],
                highlightSquares: [{ square: 'b4', brush: 'green' }],
              },
            ],
            memoryRule:
              'En el Islandés tras 6...Ab4+, si el rival cubre 7.Ad2?, mete 7...De7! para responder a Axb4 con ...Dxb4+.',
          },
        ],
      },
      13: {
        narracion:
          '7...De7 es la jugada veneno del Gambito Islandés: clava al rey blanco en e1 y amenaza ...Axc4+ (descubierta ganadora sobre la dama o mate). Aquí los segundos de retraso en el enroque blanco valen mucho más que un peón.',
        realThreat: 'Amenaza la descubierta mortal ...Axc4+ contra el rey en e1.',
        visualArrows: [
          { from: 'e7', to: 'e1', brush: 'red' },
          { from: 'e6', to: 'c4', brush: 'red' },
        ],
        visualSquares: [{ square: 'e7', brush: 'green' }],
        zoneSquares: [{ square: 'e1', tone: 'red' }],
        sidelines: [
          {
            id: 'scand-icelandic-trap-be2',
            kind: 'trap_punish',
            title: 'Descubierta mortal: si 8.d5? juega 8...O-O-O! clavando d5 contra la dama',
            deviator: 'w',
            triggerSan: 'd5',
            replacesMainPly: false,
            verdict: 'mala',
            whyTempting:
              'Las Blancas olvidan el rayo X de tu dama en e7 sobre e1 y empujan d5 atacando el alfil de e6.',
            steps: [
              {
                san: 'O-O-O',
                explanation:
                  '8...O-O-O! clava el peón de d5 contra la dama blanca de d1 y mete la torre de lleno en el ataque.',
                arrows: [
                  { from: 'd8', to: 'd5', brush: 'red' },
                  { from: 'e7', to: 'e1', brush: 'red' },
                ],
                highlightSquares: [{ square: 'c8', brush: 'green' }],
              },
              {
                san: 'Bd2',
                explanation:
                  'Única forma de intentar desclavar y cubrir la columna d.',
                arrows: [{ from: 'd2', to: 'b4', brush: 'yellow' }],
              },
              {
                san: 'Bxd5',
                explanation:
                  '9...Axd5! destruye el centro blanco y deja el rey en e1 totalmente desnudo.',
                arrows: [{ from: 'd5', to: 'f3', brush: 'red' }],
                highlightSquares: [{ square: 'd5', brush: 'green' }],
              },
            ],
            memoryRule:
              'Con ...De7 frente al rey en e1, si el rival apura 8.d5, enroca largo 8...O-O-O! clavando d5 a su dama.',
          },
        ],
      },
    },
    planVisuals: {
      linkedPawnStructureLabel: 'Gambito Islandés — Columna e Abierta',
      whiteArrows: [
        { from: 'f1', to: 'e2', brush: 'green' },
        { from: 'e1', to: 'g1', brush: 'green' },
      ],
      blackArrows: [
        { from: 'e8', to: 'c8', brush: 'red' },
        { from: 'e6', to: 'c4', brush: 'red' },
      ],
      structureZones: [
        { square: 'e1', tone: 'red' },
        { square: 'c4', tone: 'red' },
      ],
      rememberSummary:
        'Contra 3.c4 en la Escandinava juega 3...e6! ...Axe6 ...Ab4+ ...De7 y usa las descubiertas por la columna e.',
    },
  },

  // 3.6 Gambito Portugués (scand-portuguese)
  // 0:e4 1:d5 2:exd5 3:Nf6 4:d4 5:Bg4 6:f3 7:Bf5 8:Bb5+ 9:Nbd7 10:c4 11:e6 12:dxe6 13:Bxe6
  'scand-portuguese': {
    plies: {
      5: {
        narracion:
          '3...Ag4 es el Gambito Portugués: en lugar de recuperar d5, sacas el alfil atacando la dama blanca para forzar 4.f3 (que debilita g1-a7) o 4.Ae2.',
        visualArrows: [{ from: 'g4', to: 'd1', brush: 'red' }],
        visualSquares: [{ square: 'g4', brush: 'green' }],
      },
      7: {
        narracion:
          '4...Af5 retira el alfil dejando una debilidad permanente en las casillas claras del flanco de rey blanco tras f3 (e3, g3 y la diagonal a7-g1).',
        visualArrows: [{ from: 'f5', to: 'c2', brush: 'green' }],
        visualSquares: [{ square: 'f5', brush: 'green' }],
        sidelines: [
          {
            id: 'scand-port-avoid-bb5',
            kind: 'own_alt',
            title: 'Línea crítica: si el rival insiste en 5.c4 sin jaque, rompe con 5...e6',
            deviator: 'w',
            triggerSan: 'c4',
            replacesMainPly: false,
            verdict: 'buena',
            whyTempting:
              'Intentar retener el peón de d5 sin dar jaque abre la diagonal para tu contraataque.',
            steps: [
              {
                san: 'e6',
                explanation:
                  '5...e6 mina la cuña de d5 de inmediato y prepara ...exd5 o ...Ab4+.',
                arrows: [{ from: 'e6', to: 'd5', brush: 'red' }],
                highlightSquares: [{ square: 'e6', brush: 'green' }],
              },
              {
                san: 'dxe6',
                explanation:
                  'Abrir la columna e contra un rey que aún no mueve caballos ni alfil de rey es puro fuego.',
                arrows: [{ from: 'b8', to: 'c6', brush: 'blue' }],
              },
              {
                san: 'Nc6',
                explanation:
                  '6...Cc6 amenaza ...Cxd4 y ...Dxd4 dejando a las Blancas con desarrollo atrasadísimo.',
                arrows: [{ from: 'c6', to: 'd4', brush: 'red' }],
                highlightSquares: [{ square: 'c6', brush: 'green' }],
              },
            ],
            memoryRule:
              'En el Gambito Portugués nunca te encierres: ante c4 rompe al instante con ...e6 y activa ...Cc6 / ...Ab4+.',
          },
        ],
      },
      11: {
        narracion:
          '6...e6! golpea la cadena blanca justo cuando el peón en f3 estorba al caballo de g1. Tu objetivo es abrir líneas rápidas hacia el rey en e1.',
        visualArrows: [{ from: 'e6', to: 'd5', brush: 'red' }],
        visualSquares: [{ square: 'e6', brush: 'green' }],
      },
      13: {
        narracion:
          '7...Axe6 desarrolla con armonía y deja listos ...Ab4+, ...O-O y ...Te8. Observa la seguridad relativa de los reyes: al haber jugado f3, las Blancas han debilitado la diagonal a7-g1 y su enroque corto quedará siempre más expuesto que el tuyo.',
        visualArrows: [
          { from: 'f8', to: 'b4', brush: 'blue' },
          { from: 'e6', to: 'c4', brush: 'red' },
        ],
        visualSquares: [{ square: 'e6', brush: 'green' }],
        sidelines: [
          {
            id: 'scand-port-punish-d5',
            kind: 'trap_punish',
            title: 'Error blanco: 8.d5? permite 8...Axd5! o 8...Ab4+ demoliendo el centro',
            deviator: 'w',
            triggerSan: 'd5',
            replacesMainPly: false,
            verdict: 'imprecisa',
            whyTempting:
              'Avanzar d5 parece echar a tu alfil con ganancia de tiempo.',
            steps: [
              {
                san: 'Bf5',
                explanation:
                  '8...Af5 mantiene viva la presión sobre c2 y deja un agujero gigante en c5 para tu alfil de f8.',
                arrows: [{ from: 'f8', to: 'c5', brush: 'green' }],
                highlightSquares: [{ square: 'c5', brush: 'green' }],
              },
              {
                san: 'Ne2',
                explanation:
                  'Si el blanco intenta completar desarrollo, ya le falta energía en el centro.',
                arrows: [{ from: 'f8', to: 'b4', brush: 'red' }],
              },
              {
                san: 'Bc5',
                explanation:
                  '9...Ac5! bloquea el enroque corto blanco apuntando como un rayo a g1 y f2.',
                arrows: [{ from: 'c5', to: 'g1', brush: 'red' }],
                highlightSquares: [{ square: 'c5', brush: 'green' }],
              },
            ],
            memoryRule:
              'Si el blanco empuja d5 en el Portugués, disfruta instalando el alfil en c5 impidiendo su enroque corto.',
          },
        ],
      },
    },
    planVisuals: {
      linkedPawnStructureLabel: 'Peón de Menos con Diagonal a7-g1 Débil',
      whiteArrows: [
        { from: 'g1', to: 'e2', brush: 'blue' },
        { from: 'b1', to: 'c3', brush: 'green' },
      ],
      blackArrows: [
        { from: 'f8', to: 'c5', brush: 'red' },
        { from: 'e8', to: 'g8', brush: 'green' },
      ],
      structureZones: [
        { square: 'g1', tone: 'red' },
        { square: 'e3', tone: 'red' },
      ],
      rememberSummary:
        'Tras provocar 4.f3 con ...Ag4, rompe con ...e6 y toma la diagonal c5-g1 para impedir el enroque blanco.',
    },
  },
};

// ============================================================================
// 4. DEFENSA PETROV / RUSA (petrov) — 6 LÍNEAS ENRIQUECIDAS + TRAMPAS
// ============================================================================

export const PETROV_ENRICHMENT: RepertoireEnrichmentMap = {
  // 4.1 Variante Clásica (petrov-classical)
  // 0:e4 1:e5 2:Nf3 3:Nf6 4:Nxe5 5:d6 6:Nf3 7:Nxe4 8:d4 9:d5 10:Bd3 11:Nc6 12:O-O 13:Be7 14:c4 15:Nb4
  'petrov-classical': {
    plies: {
      3: {
        narracion:
          '2...Cf6 inaugura la Defensa Petrov (Rusa): en vez de defender e5 pasivamente, contraatacas al peón de e4 buscando simetría activa y solidez de élite.',
        visualArrows: [{ from: 'f6', to: 'e4', brush: 'red' }],
        visualSquares: [{ square: 'f6', brush: 'green' }],
      },
      5: {
        narracion:
          '3...d6! es la regla sagrada de la Petrov: ¡JAMÁS captures 3...Cxe4?? directo antes de echar primero al caballo blanco de e5!',
        visualArrows: [{ from: 'd6', to: 'e5', brush: 'red' }],
        visualSquares: [{ square: 'd6', brush: 'green' }],
        sidelines: [
          {
            id: 'petrov-trap-copycat',
            kind: 'trap_avoid',
            title: 'Celada más famosa del ajedrez: 3...Cxe4?? pierde la dama o un peón',
            deviator: 'b',
            triggerSan: 'Nxe4',
            replacesMainPly: true,
            verdict: 'mala',
            whyTempting:
              'Copiar al rival parece mantener la simetría perfecta, pero la columna e abierta convierte a tu caballo en un blanco letal.',
            steps: [
              {
                san: 'Qe2',
                explanation:
                  '4.De2! clava el caballo de e4 contra tu rey en e8: si lo retiras, pierdes la dama con Cc6+.',
                arrows: [{ from: 'e2', to: 'e8', brush: 'red' }],
                highlightSquares: [{ square: 'e4', brush: 'red' }],
              },
              {
                san: 'Nf6',
                explanation:
                  'Si retiras el caballo huyendo, te llevas una descubierta devastadora.',
                arrows: [{ from: 'e5', to: 'c6', brush: 'red' }],
              },
              {
                san: 'Nc6+',
                explanation:
                  '5.Cc6+! da jaque a la descubierta con la dama en e2 y caza tu dama en d8 gratis.',
                arrows: [
                  { from: 'c6', to: 'd8', brush: 'red' },
                  { from: 'e2', to: 'e8', brush: 'red' },
                ],
                highlightSquares: [{ square: 'c6', brush: 'green' }],
              },
            ],
            memoryRule:
              'NUNCA copies 3...Cxe4?? en la Petrov: juega SIEMPRE 3...d6! primero para echar el caballo de e5 antes de recuperar e4.',
          },
        ],
      },
      9: {
        narracion:
          '5...d5 sostiene tu caballo en e4 con un sólido peón central e impide que las Blancas consoliden d4-e4.',
        visualArrows: [{ from: 'd5', to: 'e4', brush: 'green' }],
        visualSquares: [{ square: 'd5', brush: 'green' }],
      },
      11: {
        narracion:
          '6...Cc6 prepara el salto clásico ...Cb4 (cuando llegue c4) para cazar el peligroso alfil blanco de d3 que apunta a h7.',
        visualArrows: [
          { from: 'c6', to: 'b4', brush: 'blue' },
          { from: 'c6', to: 'd4', brush: 'yellow' },
        ],
        visualSquares: [{ square: 'c6', brush: 'green' }],
      },
      15: {
        narracion:
          '8...Cb4! es la maniobra técnica de la Petrov Clásica: atacas el alfil de d3 para simplificar la presión sobre tu enroque y neutralizar el centro c4-d4.',
        visualArrows: [{ from: 'b4', to: 'd3', brush: 'red' }],
        visualSquares: [{ square: 'b4', brush: 'green' }],
        sidelines: [
          {
            id: 'petrov-classical-punish-cxd5',
            kind: 'own_alt',
            title: 'Idea clave: si 9.cxd5? responde 9...Cxd3 ganando la pareja de alfiles',
            deviator: 'w',
            triggerSan: 'cxd5',
            replacesMainPly: false,
            verdict: 'imprecisa',
            whyTempting:
              'Las Blancas intentan mantener su alfil de d3 sin moverlo esperando ...Cxd5.',
            steps: [
              {
                san: 'Nxd3',
                explanation:
                  '9...Cxd3! elimina el mejor alfil atacante blanco y además ataca indirectamente la estructura.',
                arrows: [{ from: 'd3', to: 'e1', brush: 'blue' }],
                highlightSquares: [{ square: 'd3', brush: 'green' }],
              },
              {
                san: 'Qxd3',
                explanation:
                  'Aunque las Blancas recuperan de dama, tu alfil de casillas oscuras y tu enroque respiran aliviados.',
                arrows: [{ from: 'd8', to: 'd5', brush: 'green' }],
              },
              {
                san: 'Qxd5',
                explanation:
                  'Recuperas el peón con una posición comodísima y pareja de alfiles en un tablero semiabierto.',
                arrows: [{ from: 'd5', to: 'd1', brush: 'yellow' }],
                highlightSquares: [{ square: 'd5', brush: 'green' }],
              },
            ],
            memoryRule:
              'En la Petrov con ...Cc6-...Cb4, el objetivo es liquidar el alfil de d3 para lograr igualdad posicional total.',
          },
        ],
      },
    },
    planVisuals: {
      linkedPawnStructureLabel: 'Estructura Simétrica con Caballo en e4',
      whiteArrows: [
        { from: 'b1', to: 'c3', brush: 'blue' },
        { from: 'f1', to: 'e1', brush: 'red' },
      ],
      blackArrows: [
        { from: 'b4', to: 'd3', brush: 'red' },
        { from: 'e8', to: 'g8', brush: 'green' },
      ],
      structureZones: [
        { square: 'e4', tone: 'green' },
        { square: 'd3', tone: 'red' },
      ],
      rememberSummary:
        '3...d6! siempre antes de ...Cxe4; después sostén e4 con ...d5 y elimina el alfil de d3 con ...Cc6-...Cb4.',
    },
  },

  // 4.2 Ataque Steinitz (petrov-steinitz)
  // 0:e4 1:e5 2:Nf3 3:Nf6 4:d4 5:Nxe4 6:Bd3 7:d5 8:Nxe5 9:Nd7 10:Nxd7 11:Bxd7 12:O-O 13:Bd6 14:c4 15:c6
  'petrov-steinitz': {
    plies: {
      4: {
        narracion:
          '3.d4 es el Ataque Steinitz: evita la línea principal 3.Cxe5 y plantea tensión central inmediata. La captura 3...Cxe4 es tu respuesta más enérgica.',
        visualArrows: [{ from: 'd4', to: 'e5', brush: 'red' }],
        visualSquares: [{ square: 'd4', brush: 'yellow' }],
      },
      7: {
        narracion:
          '4...d5 planta un pilar inamovible en el centro para respaldar tu caballo avanzado de e4.',
        visualArrows: [{ from: 'd5', to: 'e4', brush: 'green' }],
        visualSquares: [{ square: 'd5', brush: 'green' }],
        sidelines: [
          {
            id: 'petrov-steinitz-trap-exd4',
            kind: 'rival_alt',
            title: 'Alternativa de club: 4...d6? cede el puesto en e4 tras 5.dxe5',
            deviator: 'b',
            triggerSan: 'd6',
            replacesMainPly: true,
            verdict: 'imprecisa',
            whyTempting:
              'Jugar ...d6 parece imitar la Clásica, pero aquí el peón de d4 blanco te abre la columna d sobre la dama.',
            steps: [
              {
                san: 'Bxe4',
                explanation:
                  '5.Axe4! gana un tiempo y deja un centro blanco dominante.',
                arrows: [{ from: 'e4', to: 'd5', brush: 'green' }],
              },
              {
                san: 'd5',
                explanation:
                  'Recuperas la pieza atacando el alfil, pero quedas algo retrasado en desarrollo.',
                arrows: [{ from: 'd5', to: 'e4', brush: 'yellow' }],
              },
              {
                san: 'Bd3',
                explanation:
                  '6.Ad3 mantiene el alfil activo apuntando a h7 con clara comodidad blanca.',
                arrows: [{ from: 'd3', to: 'h7', brush: 'blue' }],
                highlightSquares: [{ square: 'd3', brush: 'green' }],
              },
            ],
            memoryRule:
              'Contra 3.d4 Cxe4 4.Ad3 juega siempre 4...d5 directo para sostener tu caballo en e4.',
          },
        ],
      },
      9: {
        narracion:
          '5...Cd7! desafía inmediatamente al caballo blanco de e5: si cambian en d7, tu alfil de c8 sale desarrollado con tiempo y tus piezas quedan en plena armonía.',
        visualArrows: [{ from: 'd7', to: 'e5', brush: 'red' }],
        visualSquares: [{ square: 'd7', brush: 'green' }],
      },
      13: {
        narracion:
          '7...Ad6 despliega el alfil de rey a su mejor diagonal ofensiva mirando hacia h2 (equilibrando el alfil blanco de d3 mirando a h7).',
        visualArrows: [{ from: 'd6', to: 'h2', brush: 'green' }],
        visualSquares: [{ square: 'd6', brush: 'green' }],
      },
      15: {
        narracion:
          '8...c6 es la réplica rocosa contra 8.c4: refuerza d5 sin abrir la columna c y prepara ...O-O y ...Dh4 o ...Te8 con total seguridad para el rey.',
        visualArrows: [{ from: 'c6', to: 'd5', brush: 'green' }],
        visualSquares: [{ square: 'c6', brush: 'green' }],
        sidelines: [
          {
            id: 'petrov-steinitz-punish-cxd5',
            kind: 'own_alt',
            title: 'Cuidado con la táctica: 9.cxd5? cxd5 10.Cc3 permite ...Cxc3',
            deviator: 'w',
            triggerSan: 'cxd5',
            replacesMainPly: false,
            verdict: 'buena',
            whyTempting:
              'Cambiar en d5 busca abrir líneas contra el rey todavía en e8.',
            steps: [
              {
                san: 'cxd5',
                explanation:
                  'Mantienes intacto el sostén sobre e4 y d5 sigue sólido.',
                arrows: [{ from: 'e8', to: 'g8', brush: 'green' }],
              },
              {
                san: 'Nc3',
                explanation:
                  'El blanco ataca e4 y d5 buscando complicar antes de tu enroque.',
                arrows: [{ from: 'c3', to: 'd5', brush: 'red' }],
              },
              {
                san: 'Nxc3',
                explanation:
                  '9...Cxc3 10.bxc3 O-O simplifica y deja a las Negras con excelente estructura y cero debilidades.',
                arrows: [{ from: 'e8', to: 'g8', brush: 'green' }],
                highlightSquares: [{ square: 'c3', brush: 'green' }],
              },
            ],
            memoryRule:
              'Frente al Steinitz, sostiene d5 con ...c6; si el blanco apura c4-cxd5 y Cc3, simplifica ...Cxc3 y enroca en paz.',
          },
        ],
      },
    },
    planVisuals: {
      linkedPawnStructureLabel: 'Pilar Sólido c6-d5 vs Presión c4',
      whiteArrows: [
        { from: 'c4', to: 'd5', brush: 'red' },
        { from: 'b1', to: 'c3', brush: 'blue' },
      ],
      blackArrows: [
        { from: 'e8', to: 'g8', brush: 'green' },
        { from: 'd8', to: 'h4', brush: 'red' },
      ],
      structureZones: [
        { square: 'd5', tone: 'green' },
        { square: 'e4', tone: 'green' },
      ],
      rememberSummary:
        'Contra 3.d4 responde 3...Cxe4, 4...d5 y 5...Cd7!; tras ...Ad6 y ...c6 tienes igualdad sólida y contrajuego con ...Dh4.',
    },
  },

  // 4.3 Tres Caballos (petrov-three-knights)
  // 0:e4 1:e5 2:Nf3 3:Nf6 4:Nc3 5:Bb4 6:Nxe5 7:O-O 8:Be2 9:Re8 10:Nd3 11:Bxc3 12:dxc3 13:Nxe4 14:O-O 15:d6
  'petrov-three-knights': {
    plies: {
      5: {
        narracion:
          '3...Ab4 mantiene la filosofía agresiva de la Petrov: ante 3.Cc3 no defiendes e5 pasivamente, sino que clavas/presionas al caballo defensor de e4.',
        visualArrows: [{ from: 'b4', to: 'c3', brush: 'red' }],
        visualSquares: [{ square: 'b4', brush: 'green' }],
      },
      7: {
        narracion:
          '4...O-O ignora temporalmente la pérdida del peón de e5 porque tu torre saldrá enseguida a e8 clavando al caballo blanco y recuperando el peón con creces.',
        visualArrows: [{ from: 'f8', to: 'e8', brush: 'blue' }],
        visualSquares: [{ square: 'g8', brush: 'green' }],
      },
      9: {
        narracion:
          '5...Te8 amenaza recuperar en e4 y obliga al caballo blanco de e5 a retirarse.',
        visualArrows: [{ from: 'e8', to: 'e5', brush: 'red' }],
        visualSquares: [{ square: 'e8', brush: 'green' }],
        sidelines: [
          {
            id: 'petrov-3k-trap-nc6',
            kind: 'own_alt',
            title: 'No olvides el truco: tras 6.d4? ganas ventaja inmediata con 6...Cxe4',
            deviator: 'w',
            triggerSan: 'd4',
            replacesMainPly: false,
            verdict: 'imprecisa',
            whyTempting:
              'Un jugador que olvida la clavada busca sostener el centro con d4.',
            steps: [
              {
                san: 'Nxe4',
                explanation:
                  '6...Cxe4! recupera el peón aprovechando que el caballo de c3 está clavado a la dama/rey.',
                arrows: [{ from: 'e4', to: 'c3', brush: 'red' }],
                highlightSquares: [{ square: 'e4', brush: 'green' }],
              },
              {
                san: 'O-O',
                explanation:
                  'Si el blanco intenta enrocar tarde para salir de la clavada...',
                arrows: [{ from: 'e4', to: 'c3', brush: 'red' }],
              },
              {
                san: 'Nxc3',
                explanation:
                  '7...Cxc3 8.bxc3 Bxc3 gana un peón limpio y destroza la estructura blanca.',
                arrows: [{ from: 'b4', to: 'e1', brush: 'red' }],
                highlightSquares: [{ square: 'c3', brush: 'green' }],
              },
            ],
            memoryRule:
              'Ante 4.Cxe5 no te asustes: 4...O-O y 5...Te8 recuperan el material con ventaja de seguridad real.',
          },
        ],
      },
      11: {
        narracion:
          '6...Axc3 dobla los peones blancos en la columna c y elimina al único defensor del peón de e4.',
        visualArrows: [{ from: 'c3', to: 'e1', brush: 'red' }],
        visualSquares: [{ square: 'c3', brush: 'yellow' }],
      },
      15: {
        narracion:
          '8...d6 abre paso al alfil de c8 y fija una estructura sanísima. Aunque las Blancas tienen pareja de alfiles, sus peones doblados de c3-c2 y tu dominio de la columna e equilibran la partida por completo.',
        visualArrows: [{ from: 'c8', to: 'f5', brush: 'blue' }],
        visualSquares: [{ square: 'd6', brush: 'green' }],
      },
    },
    planVisuals: {
      linkedPawnStructureLabel: 'Peones Doblados Blancos c2/c3 vs Pareja de Alfiles',
      whiteArrows: [
        { from: 'd3', to: 'f4', brush: 'blue' },
        { from: 'f1', to: 'e1', brush: 'green' },
      ],
      blackArrows: [
        { from: 'b8', to: 'c6', brush: 'blue' },
        { from: 'c8', to: 'f5', brush: 'green' },
      ],
      structureZones: [
        { square: 'c3', tone: 'yellow' },
        { square: 'e4', tone: 'green' },
      ],
      rememberSummary:
        'Ante 3.Cc3 juega 3...Ab4; si comen e5 responde 4...O-O, 5...Te8 y 6...Axc3 para recuperar en e4 con gran estructura.',
    },
  },

  // 4.4 Variante Cozio (petrov-cozio)
  // 0:e4 1:e5 2:Nf3 3:Nf6 4:Nxe5 5:d6 6:Nf3 7:Nxe4 8:Qe2 9:Qe7 10:d3 11:Nf6 12:Bg5 13:Qxe2+ 14:Bxe2 15:Be7
  'petrov-cozio': {
    plies: {
      8: {
        narracion:
          '5.De2 busca la simplificación rápida clavando el caballo de e4: es la línea preferida de quienes quieren esquivar toda la teoría de 5.d4.',
        visualArrows: [{ from: 'e2', to: 'e4', brush: 'red' }],
        visualSquares: [{ square: 'e2', brush: 'yellow' }],
      },
      9: {
        narracion:
          '5...De7 neutraliza la clavada al instante: si el blanco toma 6.d3, tu caballo simplemente vuelve a f6 sin perder nada.',
        visualArrows: [{ from: 'e7', to: 'e4', brush: 'green' }],
        visualSquares: [{ square: 'e7', brush: 'green' }],
        sidelines: [
          {
            id: 'petrov-cozio-trap-d5',
            kind: 'trap_avoid',
            title: 'Error de despiste: 5...d5? permite 6.d3 y pierdes el caballo de e4',
            deviator: 'b',
            triggerSan: 'd5',
            replacesMainPly: true,
            verdict: 'mala',
            whyTempting:
              'Sostener el caballo con un peón funciona tras 5.d4, pero aquí el caballo está clavado al rey en e8.',
            steps: [
              {
                san: 'd3',
                explanation:
                  '6.d3 ataca el caballo clavado: ¡si se mueve deja en jaque al rey!',
                arrows: [
                  { from: 'd3', to: 'e4', brush: 'red' },
                  { from: 'e2', to: 'e8', brush: 'red' },
                ],
                highlightSquares: [{ square: 'e4', brush: 'red' }],
              },
              {
                san: 'Qe7',
                explanation:
                  'Ahora ...De7 llega una jugada tarde porque ya puedes capturar en e4.',
                arrows: [{ from: 'd3', to: 'e4', brush: 'green' }],
              },
              {
                san: 'dxe4',
                explanation:
                  '7.dxe4 deja a las Blancas con una pieza de ventaja limpia.',
                arrows: [{ from: 'e4', to: 'd5', brush: 'green' }],
                highlightSquares: [{ square: 'e4', brush: 'green' }],
              },
            ],
            memoryRule:
              'Frente a 5.De2 no sostengas con 5...d5?? (cae por 6.d3): desclava SIEMPRE de inmediato con 5...De7!.',
          },
        ],
      },
      13: {
        narracion:
          '7...Dxe2+ acepta el cambio de damas entrando en un final simétrico comodísimo donde el negro iguala con extrema facilidad.',
        visualArrows: [{ from: 'e2', to: 'f1', brush: 'yellow' }],
        visualSquares: [{ square: 'e2', brush: 'green' }],
        sidelines: [
          {
            id: 'petrov-cozio-avoid-bxf6',
            kind: 'own_alt',
            title: 'Idea clave: si 8.Axe2 no temas 8...Ae7 seguido de ...h6 y ...O-O',
            deviator: 'b',
            triggerSan: 'Nbd7',
            replacesMainPly: true,
            verdict: 'buena',
            whyTempting:
              'Desarrollar rápido el caballo en lugar de cambiar damas mantiene más tensión si quieres jugar a ganar.',
            steps: [
              {
                san: 'Nc3',
                explanation:
                  'Las Blancas desarrollan y amenazan simplificar en e7 o jugar O-O-O.',
                arrows: [{ from: 'c3', to: 'd5', brush: 'blue' }],
              },
              {
                san: 'Qxe2+',
                explanation:
                  'Aún puedes entrar en el final seguro cuando te convenga.',
                arrows: [{ from: 'e2', to: 'f1', brush: 'green' }],
              },
              {
                san: 'Bxe2',
                explanation:
                  'El final queda totalmente igualado y sin peligros tácticos.',
                arrows: [{ from: 'f8', to: 'e7', brush: 'green' }],
              },
            ],
            memoryRule:
              'La Variante Cozio con 5...De7 elimina todo peligro táctico; tras ...Dxe2+ igualas sin esfuerzo.',
          },
        ],
      },
      15: {
        narracion:
          '8...Ae7 prepara ...O-O, ...h6 y ...Ae6 o ...Te8: el rey negro tiene cero problemas de seguridad porque ya no existen damas sobre el tablero.',
        visualArrows: [
          { from: 'e8', to: 'g8', brush: 'green' },
          { from: 'h7', to: 'h6', brush: 'yellow' },
        ],
        visualSquares: [{ square: 'e7', brush: 'green' }],
      },
    },
    planVisuals: {
      linkedPawnStructureLabel: 'Final Simétrico sin Damas',
      whiteArrows: [
        { from: 'b1', to: 'c3', brush: 'blue' },
        { from: 'e1', to: 'g1', brush: 'green' },
      ],
      blackArrows: [
        { from: 'e8', to: 'g8', brush: 'green' },
        { from: 'h7', to: 'h6', brush: 'yellow' },
      ],
      structureZones: [{ square: 'e4', tone: 'green' }],
      rememberSummary:
        'Ante 5.De2 desclava con 5...De7 (nunca ...d5?? por 6.d3); cambia damas en e2 y disfruta de un final igualado.',
    },
  },

  // 4.5 Ataque Nimzowitsch (petrov-nimzowitsch)
  // 0:e4 1:e5 2:Nf3 3:Nf6 4:Nxe5 5:d6 6:Nf3 7:Nxe4 8:Nc3 9:Nxc3 10:dxc3 11:Be7 12:Be3 13:O-O 14:Qd2 15:Nd7
  'petrov-nimzowitsch': {
    plies: {
      8: {
        narracion:
          '5.Cc3 (Ataque Nimzowitsch / Stafford invertido) ofrece doblar sus peones en la columna c a cambio de líneas rápidas para las dos torres, los dos alfiles y enroque largo.',
        visualArrows: [{ from: 'c3', to: 'e4', brush: 'red' }],
        visualSquares: [{ square: 'c3', brush: 'yellow' }],
      },
      9: {
        narracion:
          '5...Cxc3 elimina el caballo activo de inmediato: tu reto a partir de aquí no es ganar un peón, sino enrocar tranquilo y evitar un ataque salvaje por las columnas abiertas.',
        visualArrows: [{ from: 'c3', to: 'd1', brush: 'blue' }],
        visualSquares: [{ square: 'c3', brush: 'green' }],
        sidelines: [
          {
            id: 'petrov-nimz-avoid-d5',
            kind: 'own_alt',
            title: 'Alternativa sólida: 5...Cf6 evita abrir la diagonal del alfil de c1',
            deviator: 'b',
            triggerSan: 'Nf6',
            replacesMainPly: true,
            verdict: 'buena',
            whyTempting:
              'Si no te gusta defender contra un posible O-O-O agresivo, puedes retirar el caballo a f6.',
            steps: [
              {
                san: 'd4',
                explanation:
                  'Las Blancas ganan algo de espacio en d4 y mantienen las piezas menores sobre el tablero.',
                arrows: [{ from: 'd4', to: 'e5', brush: 'blue' }],
              },
              {
                san: 'Be7',
                explanation:
                  'Desarrollas con total solidez preparando ...O-O.',
                arrows: [{ from: 'e8', to: 'g8', brush: 'green' }],
              },
              {
                san: 'Bd3',
                explanation:
                  'El blanco conserva una ligera ventaja de espacio, pero sin amenazas de mate.',
                arrows: [{ from: 'd3', to: 'h7', brush: 'yellow' }],
              },
            ],
            memoryRule:
              'Tras 5.Cc3 puedes aceptar ...Cxc3 (para luchar en el final contra los peones doblados) o retirar ...Cf6 si prefieres calma.',
          },
        ],
      },
      11: {
        narracion:
          '6...Ae7 prepara ...O-O rápido antes de que las Blancas lancen Ae3, Dd2 y O-O-O.',
        visualArrows: [{ from: 'e8', to: 'g8', brush: 'green' }],
        visualSquares: [{ square: 'e7', brush: 'green' }],
      },
      13: {
        narracion:
          '7...O-O resguarda al rey en el momento justo: frente a un futuro enroque largo blanco (O-O-O), tu ventaja estratégica de largo plazo será el esqueleto blanco dañado (c2-c3) si logras contener el asalto en el flanco de rey.',
        visualArrows: [{ from: 'b8', to: 'd7', brush: 'blue' }],
        visualSquares: [{ square: 'g8', brush: 'green' }],
      },
      15: {
        narracion:
          '8...Cd7 (mejor que ...Cc6 en muchos casos) permite trasladar el caballo a f6 o e5/c5 para vigilar las diagonales contra tu rey y preparar ...c6 y ...d5.',
        visualArrows: [
          { from: 'd7', to: 'c5', brush: 'blue' },
          { from: 'd7', to: 'f6', brush: 'blue' },
        ],
        visualSquares: [{ square: 'd7', brush: 'green' }],
        sidelines: [
          {
            id: 'petrov-nimz-trap-ooo',
            kind: 'rival_alt',
            title: 'Plan de ataque blanco: si 9.O-O-O, responde sólido con 9...Ce5',
            deviator: 'w',
            triggerSan: 'O-O-O',
            replacesMainPly: false,
            verdict: 'buena',
            whyTempting:
              'Las Blancas enrocan largo para lanzar h4 y g4 contra tu rey en g8.',
            steps: [
              {
                san: 'Ne5',
                explanation:
                  '9...Ce5! ocupa el centro y amenaza cambiar el alfil o el caballo defensor blanco.',
                arrows: [{ from: 'e5', to: 'f3', brush: 'red' }],
                highlightSquares: [{ square: 'e5', brush: 'green' }],
              },
              {
                san: 'Nxe5',
                explanation:
                  'Si cambian caballos, tus peones centrales ganan fuerza y se reduce el ataque blanco.',
                arrows: [{ from: 'd6', to: 'e5', brush: 'green' }],
              },
              {
                san: 'dxe5',
                explanation:
                  'Ofreces el cambio de damas en la columna d: sin damas, los peones doblados blancos de c2-c3 pierden el final.',
                arrows: [{ from: 'd8', to: 'd2', brush: 'green' }],
                highlightSquares: [{ square: 'e5', brush: 'green' }],
              },
            ],
            memoryRule:
              'En el Nimzowitsch con enroques opuestos, salta ...Ce5 buscando simplificar hacia un final donde los peones doblados c2/c3 sufran.',
          },
        ],
      },
    },
    planVisuals: {
      linkedPawnStructureLabel: 'Peones Doblados c2/c3 vs Enroques Opuestos',
      whiteArrows: [
        { from: 'e1', to: 'c1', brush: 'red' },
        { from: 'h2', to: 'h4', brush: 'red' },
      ],
      blackArrows: [
        { from: 'd7', to: 'e5', brush: 'green' },
        { from: 'd8', to: 'd2', brush: 'blue' },
      ],
      structureZones: [
        { square: 'c3', tone: 'yellow' },
        { square: 'h7', tone: 'red' },
      ],
      rememberSummary:
        'Tras 5.Cc3 Cxc3 6.dxc3 enroca rápido y busca simplificar damas y piezas con ...Cd7-e5 para castigar c2-c3 en el final.',
    },
  },

  // 4.6 Línea Moderna (petrov-modern)
  // 0:e4 1:e5 2:Nf3 3:Nf6 4:Nxe5 5:d6 6:Nf3 7:Nxe4 8:d4 9:d5 10:Bd3 11:Bd6 12:O-O 13:O-O 14:c4 15:c6
  'petrov-modern': {
    plies: {
      9: {
        narracion:
          '5...d5 cementa tu caballo en e4 y define la estructura asimétrica de la Petrov Moderna.',
        visualArrows: [{ from: 'd5', to: 'e4', brush: 'green' }],
        visualSquares: [{ square: 'd5', brush: 'green' }],
      },
      11: {
        narracion:
          '6...Ad6 es más activa que ...Ae7: apunta a h2, vigila e5 y permite ...Te8 o ...f5 cuando se abra la partida.',
        visualArrows: [{ from: 'd6', to: 'h2', brush: 'green' }],
        visualSquares: [{ square: 'd6', brush: 'green' }],
      },
      13: {
        narracion:
          '7...O-O asegura tu rey en paralelo al blanco. Mientras tus alfiles de d6 y c8 (hacia f5 o g4) sigan vigilando el centro, tu enroque está bien defendido por el caballo de e4.',
        visualArrows: [{ from: 'f8', to: 'e8', brush: 'blue' }],
        visualSquares: [{ square: 'g8', brush: 'green' }],
      },
      15: {
        narracion:
          '8...c6 completa el bastión clásico contra 8.c4: sostienes d5 sin crear debilidades y mantienes una sólida mayoría de peones negros en el ala de dama tras los eventuales cambios.',
        visualArrows: [{ from: 'c6', to: 'd5', brush: 'green' }],
        visualSquares: [{ square: 'c6', brush: 'green' }],
        sidelines: [
          {
            id: 'petrov-modern-trap-re1',
            kind: 'rival_alt',
            title: 'Cuidado con la clavada: si 9.Te1, defiende firme con 9...Af5 o 9...f5',
            deviator: 'w',
            triggerSan: 'Re1',
            replacesMainPly: false,
            verdict: 'buena',
            whyTempting:
              'Presionar por la columna e contra el caballo de e4 es el plan más lógico del blanco.',
            steps: [
              {
                san: 'Bf5',
                explanation:
                  '9...Af5! añade un defensor sólido a e4 y activa tu alfil de dama.',
                arrows: [{ from: 'f5', to: 'e4', brush: 'green' }],
                highlightSquares: [{ square: 'f5', brush: 'green' }],
              },
              {
                san: 'Nc3',
                explanation:
                  'El blanco aumenta la presión sobre d5 y e4 a la vez.',
                arrows: [{ from: 'c3', to: 'e4', brush: 'red' }],
              },
              {
                san: 'Nxc3',
                explanation:
                  '10...Cxc3 11.bxc3 Axd3 12.Dxd3 iguala sin una sola grieta estructural.',
                arrows: [{ from: 'f5', to: 'd3', brush: 'green' }],
                highlightSquares: [{ square: 'c3', brush: 'green' }],
              },
            ],
            memoryRule:
              'En la Petrov Moderna, sostiene e4 con ...Af5 (no temas ...Cxc3 y ...Axd3 para simplificar).',
          },
          {
            id: 'petrov-modern-avoid-dxc4',
            kind: 'trap_avoid',
            title: 'Error estructural: 8...dxc4? deja aislado tu caballo de e4',
            deviator: 'b',
            triggerSan: 'dxc4',
            replacesMainPly: true,
            verdict: 'imprecisa',
            whyTempting:
              'Comer en c4 parece ganar actividad y desarmar la presión blanca sobre d5.',
            steps: [
              {
                san: 'Bxe4',
                explanation:
                  '9.Axe4! elimina el caballo que quedó huérfano al abandonar d5.',
                arrows: [{ from: 'e4', to: 'c6', brush: 'red' }],
                highlightSquares: [{ square: 'e4', brush: 'green' }],
              },
              {
                san: 'Re8',
                explanation:
                  'Aunque ataques al alfil por la columna e, ya perdiste un peón o la iniciativa.',
                arrows: [{ from: 'e8', to: 'e4', brush: 'yellow' }],
              },
              {
                san: 'Re1',
                explanation:
                  '10.Te1 sostiene todo cómodamente con el centro y las piezas blancas dominando.',
                arrows: [{ from: 'e1', to: 'e4', brush: 'green' }],
                highlightSquares: [{ square: 'e1', brush: 'green' }],
              },
            ],
            memoryRule:
              'Jamás entregues d5 comiendo ...dxc4 antes de tiempo: sostén d5 con ...c6 o ...Cc6 para que tu caballo en e4 no caiga.',
          },
        ],
      },
    },
    planVisuals: {
      linkedPawnStructureLabel: 'Pilar Central c6-d5 con Caballo en e4',
      whiteArrows: [
        { from: 'c4', to: 'd5', brush: 'red' },
        { from: 'f1', to: 'e1', brush: 'red' },
      ],
      blackArrows: [
        { from: 'c8', to: 'f5', brush: 'green' },
        { from: 'b8', to: 'd7', brush: 'blue' },
      ],
      structureZones: [
        { square: 'd5', tone: 'green' },
        { square: 'e4', tone: 'green' },
      ],
      rememberSummary:
        'Tras 6...Ad6 y 7...O-O, defiende d5 con ...c6 (¡no ...dxc4!) y apoya tu caballo de e4 con ...Af5.',
    },
  },
};

// ============================================================================
// 5. GAMBITO DE REY (kings-gambit) — 6 LÍNEAS ENRIQUECIDAS + TRAMPAS
// ============================================================================

export const KINGS_GAMBIT_ENRICHMENT: RepertoireEnrichmentMap = {
  // 5.1 Gambito Aceptado Clásico (kg-accepted-classical)
  // 0:e4 1:e5 2:f4 3:exf4 4:Nf3 5:g5 6:Bc4 7:Bg7 8:d4 9:d6 10:O-O 11:h6 12:c3 13:Nc6 14:Qb3 15:Qe7
  'kg-accepted-classical': {
    plies: {
      2: {
        narracion:
          '2.f4 es el romántico Gambito de Rey: ofreces un peón lateral para desviar al peón negro de e5, levantar un centro d4-e4 y abrir la columna f hacia el punto más débil negro (f7). El precio es real: debilitas la diagonal e1-h4.',
        realThreat: 'Desvía el peón de e5 y abre la columna f.',
        visualArrows: [
          { from: 'f4', to: 'e5', brush: 'red' },
          { from: 'f1', to: 'c4', brush: 'blue' },
        ],
        visualSquares: [{ square: 'f4', brush: 'green' }],
        zoneSquares: [
          { square: 'e1', tone: 'red' },
          { square: 'f2', tone: 'red' },
          { square: 'g3', tone: 'red' },
          { square: 'h4', tone: 'red' },
        ],
      },
      4: {
        narracion:
          '3.Cf3 es el orden vital que impide el molesto jaque 3...Dh4+ (si hubieras jugado 3.Ac4??, 3...Dh4+ te quitaba el enroque). Controla h4 y prepara d4.',
        visualArrows: [{ from: 'f3', to: 'h4', brush: 'green' }],
        visualSquares: [{ square: 'h4', brush: 'green' }],
      },
      6: {
        narracion:
          '4.Ac4 apunta directo a f7 justo después de que el negro debilitara su flanco de rey con ...g5.',
        visualArrows: [{ from: 'c4', to: 'f7', brush: 'red' }],
        visualSquares: [{ square: 'f7', brush: 'red' }],
        sidelines: [
          {
            id: 'kg-accepted-trap-g4',
            kind: 'rival_alt',
            title: 'Gambito Muzio: ante 4...g4?! puedes sacrificar en 5.O-O!',
            deviator: 'b',
            triggerSan: 'g4',
            replacesMainPly: false,
            verdict: 'imprecisa',
            whyTempting:
              'Expulsar tu caballo de f3 parece ganar un peón o la iniciativa.',
            steps: [
              {
                san: 'O-O',
                explanation:
                  '5.O-O! (Gambito Muzio): ofreces el caballo entero para abrir la columna f con tres piezas apuntando a f7.',
                arrows: [{ from: 'f1', to: 'f7', brush: 'red' }],
                highlightSquares: [{ square: 'g1', brush: 'green' }],
              },
              {
                san: 'gxf3',
                explanation:
                  'Si el negro se lo come, tu dama cae como un rayo en f3 atacando f7 y f4.',
                arrows: [{ from: 'd1', to: 'f3', brush: 'red' }],
              },
              {
                san: 'Qxf3',
                explanation:
                  '6.Dxf3 genera un ataque tremendo sobre f7 y f4 donde el menor error negro es mate en pocas.',
                arrows: [{ from: 'f3', to: 'f7', brush: 'red' }],
                highlightSquares: [{ square: 'f7', brush: 'red' }],
              },
            ],
            memoryRule:
              'Ante 4...g4 en el Gambito de Rey con Ac4, recuerda el legendario Gambito Muzio: 5.O-O! y 6.Dxf3 contra f7.',
          },
        ],
      },
      10: {
        narracion:
          '6.O-O resguarda el rey y mete tu torre en la columna f apuntando directamente al peón de f4 y a f7.',
        visualArrows: [{ from: 'f1', to: 'f4', brush: 'red' }],
        visualSquares: [{ square: 'g1', brush: 'green' }],
      },
      14: {
        narracion:
          '8.Db3 forma la batería clásica Ac4 + Db3 contra f7 y ataca de paso el peón de b7 dejado atrás por ...Ag7.',
        visualArrows: [
          { from: 'b3', to: 'f7', brush: 'red' },
          { from: 'b3', to: 'b7', brush: 'red' },
        ],
        visualSquares: [{ square: 'b3', brush: 'green' }],
        sidelines: [
          {
            id: 'kg-accepted-trap-qf6',
            kind: 'trap_punish',
            title: 'Error negro: 8...Dd7? no frena 9.g3 y 9...g4 abre el rey negro',
            deviator: 'b',
            triggerSan: 'Qd7',
            replacesMainPly: false,
            verdict: 'imprecisa',
            whyTempting:
              'La dama quiere defender f7 y conectarse con las torres, pero abandona e7 y d8.',
            steps: [
              {
                san: 'g3',
                explanation:
                  '9.g3 golpea la base de la cadena negra en f4 para abrir la columna f al instante.',
                arrows: [{ from: 'g3', to: 'f4', brush: 'red' }],
                highlightSquares: [{ square: 'g3', brush: 'green' }],
              },
              {
                san: 'g4',
                explanation:
                  'Si el negro empuja ...g4 dejando atrás f4, se dispara el ataque.',
                arrows: [{ from: 'g4', to: 'f3', brush: 'red' }],
              },
              {
                san: 'Nh4',
                explanation:
                  'El caballo regresa mirando a f5 y g6 mientras la columna f ya pertenece a tus torres.',
                arrows: [{ from: 'h4', to: 'f5', brush: 'green' }],
                highlightSquares: [{ square: 'h4', brush: 'green' }],
              },
            ],
            memoryRule:
              'Tras Db3 en el Gambito de Rey, usa siempre la ruptura g3! para volar el escudo f4-g5 y activar tu torre de f1.',
          },
        ],
      },
    },
    planVisuals: {
      linkedPawnStructureLabel: 'Centro d4-e4 vs Cadena Negra f4-g5',
      whiteArrows: [
        { from: 'g2', to: 'g3', brush: 'red' },
        { from: 'b3', to: 'f7', brush: 'red' },
      ],
      blackArrows: [
        { from: 'g5', to: 'g4', brush: 'yellow' },
        { from: 'c8', to: 'g4', brush: 'blue' },
      ],
      structureZones: [
        { square: 'f7', tone: 'red' },
        { square: 'f4', tone: 'yellow' },
      ],
      rememberSummary:
        'Asegura h4 con 3.Cf3, apunta a f7 con Ac4 y Db3, y mina el peón de f4 con la ruptura temática g3!.',
    },
  },

  // 5.2 Defensa Fischer (kg-fischer)
  // 0:e4 1:e5 2:f4 3:exf4 4:Nf3 5:d6 6:Bc4 7:h6 8:d4 9:g5 10:O-O 11:Bg7 12:c3 13:Nc6 14:g3 15:g4 16:Nh4 17:f3
  'kg-fischer': {
    plies: {
      5: {
        narracion:
          '3...d6 es la Defensa Fischer: prepara ...g5 sin permitir los sacrificios fáciles en e5 ni Cg5 sobre f7, buscando refutar estratégicamente el gambito.',
        visualArrows: [{ from: 'g7', to: 'g5', brush: 'blue' }],
        visualSquares: [{ square: 'd6', brush: 'yellow' }],
      },
      7: {
        narracion:
          '4...h6 blinda g5 antes de jugar ...g5, impidiendo cualquier salto molesto Cg5.',
        visualArrows: [{ from: 'h6', to: 'g5', brush: 'green' }],
        visualSquares: [{ square: 'h6', brush: 'yellow' }],
      },
      12: {
        narracion:
          '7.c3 refuerza d4 y abre la diagonal d1-b3 para la futura dama atacante sobre b7 y f7.',
        visualArrows: [{ from: 'c3', to: 'd4', brush: 'green' }],
        visualSquares: [{ square: 'c3', brush: 'green' }],
      },
      14: {
        narracion:
          '8.g3! es el golpe temático indispensable contra la Defensa Fischer: aunque el negro empuje ...g4, abres la columna f y dejas su rey sin refugio natural en ambos flancos.',
        visualArrows: [{ from: 'g3', to: 'f4', brush: 'red' }],
        visualSquares: [{ square: 'g3', brush: 'green' }],
        sidelines: [
          {
            id: 'kg-fischer-trap-fxg3',
            kind: 'rival_alt',
            title: 'Desvío rival: 8...fxg3?? abre la columna f y regala mate rápido',
            deviator: 'b',
            triggerSan: 'fxg3',
            replacesMainPly: false,
            verdict: 'mala',
            whyTempting:
              'Comer en g3 parece destrozar el escudo del rey blanco en g1.',
            steps: [
              {
                san: 'Bxf7+',
                explanation:
                  '¡9.Axf7+! desbarata el rey negro antes de que pueda defender nada.',
                arrows: [{ from: 'f7', to: 'e8', brush: 'red' }],
                highlightSquares: [{ square: 'f7', brush: 'green' }],
              },
              {
                san: 'Kxf7',
                explanation:
                  'El rey sale al centro bajo una lluvia de jaques.',
                arrows: [{ from: 'f3', to: 'e5', brush: 'red' }],
              },
              {
                san: 'Ne5+',
                explanation:
                  '10.Ce5+! da jaque doble mortal con la torre de f1 —ataque absolutamente ganador.',
                arrows: [
                  { from: 'e5', to: 'f7', brush: 'red' },
                  { from: 'f1', to: 'f7', brush: 'red' },
                ],
                highlightSquares: [{ square: 'e5', brush: 'green' }],
              },
            ],
            memoryRule:
              'En la Defensa Fischer tras 8.g3, si el negro come ...fxg3??, golpea al instante con Axf7+ y Ce5+ doble.',
          },
        ],
      },
      16: {
        narracion:
          '9.Ch4 aparta el caballo hacia f5, donde dominará todo el flanco de rey negro sin preocuparse por la aparente pérdida de f3.',
        visualArrows: [{ from: 'h4', to: 'f5', brush: 'green' }],
        visualSquares: [{ square: 'h4', brush: 'green' }],
      },
      17: {
        narracion:
          '9...f3 cierra momentáneamente la columna f, pero deja el centro e4-d4 en tus manos y tu caballo de h4 listo para saltar a f5 o dejar paso a Cxf3/h3. Tu rey en g1 queda temporalmente seguro detrás del propio peón negro de f3.',
        visualArrows: [{ from: 'b1', to: 'a3', brush: 'blue' }],
        visualSquares: [{ square: 'f3', brush: 'red' }],
      },
    },
    planVisuals: {
      linkedPawnStructureLabel: 'Cuña Negra f3 vs Centro d4-e4',
      whiteArrows: [
        { from: 'h4', to: 'f5', brush: 'green' },
        { from: 'd1', to: 'b3', brush: 'red' },
      ],
      blackArrows: [
        { from: 'g8', to: 'f6', brush: 'blue' },
        { from: 'e8', to: 'g8', brush: 'yellow' },
      ],
      structureZones: [
        { square: 'f5', tone: 'green' },
        { square: 'f7', tone: 'red' },
      ],
      rememberSummary:
        'Contra la Defensa Fischer prepara siempre 8.g3!; si el negro abre con ...fxg3?? tienes Axf7+ y Ce5+ ganando.',
    },
  },

  // 5.3 Defensa Moderna (kg-modern)
  // 0:e4 1:e5 2:f4 3:exf4 4:Nf3 5:d5 6:exd5 7:Nf6 8:Bb5+ 9:c6 10:dxc6 11:bxc6 12:Bc4 13:Nd5 14:O-O 15:Bd6 16:d4 17:O-O
  'kg-modern': {
    plies: {
      5: {
        narracion:
          '3...d5 (Defensa Moderna Abbazia) es la receta posicional contra el Gambito de Rey: devuelve el peón para abrir el centro cuando tu rey sigue en e1.',
        visualArrows: [{ from: 'd5', to: 'e4', brush: 'red' }],
        visualSquares: [{ square: 'd5', brush: 'yellow' }],
      },
      8: {
        narracion:
          '5.Ab5+ desordena la coordinación del flanco de dama negro: si cubren con ...c6, debilitas su estructura antes de retirar tu alfil a c4.',
        visualArrows: [{ from: 'b5', to: 'e8', brush: 'red' }],
        visualSquares: [{ square: 'b5', brush: 'green' }],
        sidelines: [
          {
            id: 'kg-modern-trap-bd7',
            kind: 'rival_alt',
            title: 'Si 5...Ad7, cambia 6.Axd7+ y conserva una estructura limpia',
            deviator: 'b',
            triggerSan: 'Bd7',
            replacesMainPly: false,
            verdict: 'buena',
            whyTempting:
              'Cubrir de alfil evita doblar peones en c6.',
            steps: [
              {
                san: 'Bxd7+',
                explanation:
                  '6.Axd7+ obliga a recapturar de caballo o dama eliminando su mejor defensor central.',
                arrows: [{ from: 'd7', to: 'e8', brush: 'yellow' }],
              },
              {
                san: 'Nbxd7',
                explanation:
                  'Si retoma de caballo, c4 y d4 te dan iniciativa central.',
                arrows: [{ from: 'c2', to: 'c4', brush: 'blue' }],
              },
              {
                san: 'c4',
                explanation:
                  '7.c4 gana terreno en el centro y limita el salto ...Cd5.',
                arrows: [{ from: 'c4', to: 'd5', brush: 'green' }],
                highlightSquares: [{ square: 'c4', brush: 'green' }],
              },
            ],
            memoryRule:
              'Si ante 5.Ab5+ el negro cubre con ...Ad7, simplifica Axd7+ y reclama el centro con c4.',
          },
        ],
      },
      12: {
        narracion:
          '7.Ac4 pone el alfil en su mejor diagonal apuntando a f7 y dejando dañada la estructura negra en a7 y c6.',
        visualArrows: [{ from: 'c4', to: 'f7', brush: 'red' }],
        visualSquares: [{ square: 'c6', brush: 'red' }],
      },
      16: {
        narracion:
          '9.d4 completa un centro clásico y deja listo Cc3 para expulsar al caballo de d5 o jugar Axd5.',
        visualArrows: [{ from: 'd4', to: 'c5', brush: 'blue' }],
        visualSquares: [{ square: 'd4', brush: 'green' }],
      },
    },
    planVisuals: {
      linkedPawnStructureLabel: 'Peones Negros Aislados a7/c6 vs Centro d4',
      whiteArrows: [
        { from: 'b1', to: 'c3', brush: 'blue' },
        { from: 'f1', to: 'e1', brush: 'green' },
      ],
      blackArrows: [
        { from: 'f8', to: 'e8', brush: 'blue' },
        { from: 'c8', to: 'g4', brush: 'red' },
      ],
      structureZones: [
        { square: 'c6', tone: 'red' },
        { square: 'f4', tone: 'yellow' },
      ],
      rememberSummary:
        'Contra 3...d5 golpea 5.Ab5+, fuerza ...c6 y explota los peones débiles negros de c6 y a7 con d4, Cc3 y Te1.',
    },
  },

  // 5.4 Contragambito Falkbeer (kg-falkbeer)
  // 0:e4 1:e5 2:f4 3:d5 4:exd5 5:e4 6:d3 7:Nf6 8:Nd2 9:exd3 10:Bxd3 11:Nxd5 12:Ne4 13:Be7 14:Nf3 15:O-O 16:O-O 17:Nc6
  'kg-falkbeer': {
    plies: {
      3: {
        narracion:
          '2...d5 es el agresivo Contragambito Falkbeer: rehúsa aceptar el peón y abre el centro en plena cara de tu peón adelantado en f4.',
        visualArrows: [{ from: 'd5', to: 'e4', brush: 'red' }],
        visualSquares: [{ square: 'd5', brush: 'yellow' }],
      },
      6: {
        narracion:
          '4.d3! es la jugada exacta para derrumbar la cuña negra de e4: evita que el negro encierre tu flanco de rey.',
        visualArrows: [{ from: 'd3', to: 'e4', brush: 'red' }],
        visualSquares: [{ square: 'd3', brush: 'green' }],
        sidelines: [
          {
            id: 'kg-falkbeer-trap-c4',
            kind: 'trap_avoid',
            title: 'Error de orden: 4.c4? retrasa el desarrollo y deja viva la cuña e4',
            deviator: 'w',
            triggerSan: 'c4',
            replacesMainPly: true,
            verdict: 'imprecisa',
            whyTempting:
              'Intentar aferrarte al peón extra con c4 ignora que la cuña negra en e4 bloquea tu caballo de g1 y abre vías contra e1.',
            steps: [
              {
                san: 'Nf6',
                explanation:
                  'Las Negras desarrollan con comodidad apuntando a d5 y preparando ...Ac5.',
                arrows: [{ from: 'f6', to: 'd5', brush: 'red' }],
              },
              {
                san: 'd3',
                explanation:
                  'Ahora 5.d3 llega tarde y con demasiadas casillas claras debilitadas en tu ala de rey.',
                arrows: [{ from: 'd3', to: 'e4', brush: 'yellow' }],
              },
              {
                san: 'Bb4+',
                explanation:
                  '5...Ab4+! impide tu enroque cómodo y da a las Negras una iniciativa duradera.',
                arrows: [{ from: 'b4', to: 'e1', brush: 'red' }],
                highlightSquares: [{ square: 'b4', brush: 'green' }],
              },
            ],
            memoryRule:
              'Ante el Falkbeer (2...d5 3.exd5 e4), rompe SIEMPRE con 4.d3 para abrir tu alfil y eliminar la cuña.',
          },
        ],
      },
      8: {
        narracion:
          '5.Cd2 presiona e4 con pieza menor y libera c3/dxe4 si el negro se demora.',
        visualArrows: [{ from: 'd2', to: 'e4', brush: 'red' }],
        visualSquares: [{ square: 'd2', brush: 'green' }],
      },
      12: {
        narracion:
          '7.Ce4 centraliza el caballo en un trono protegido, evitando el molesto jaque ...Ac5 y mirando a f6 y c5.',
        visualArrows: [{ from: 'e4', to: 'c5', brush: 'green' }],
        visualSquares: [{ square: 'e4', brush: 'green' }],
      },
      16: {
        narracion:
          '9.O-O pone al rey a salvo. Con la columna e despejada y las piezas negras sin un peón que bloquee, tu posición es sana y equilibrada —con ventaja de espacio si controlas e4 y c5.',
        visualArrows: [{ from: 'f1', to: 'e1', brush: 'blue' }],
        visualSquares: [{ square: 'g1', brush: 'green' }],
      },
    },
    planVisuals: {
      linkedPawnStructureLabel: 'Centro Abierto sin Peón de e4 Negro',
      whiteArrows: [
        { from: 'c2', to: 'c3', brush: 'blue' },
        { from: 'f1', to: 'e1', brush: 'green' },
      ],
      blackArrows: [
        { from: 'c6', to: 'b4', brush: 'red' },
        { from: 'f8', to: 'e8', brush: 'blue' },
      ],
      structureZones: [
        { square: 'e4', tone: 'green' },
        { square: 'd3', tone: 'yellow' },
      ],
      rememberSummary:
        'Ante el Falkbeer juega 4.d3 y 5.Cd2 para disolver la cuña e4; después centraliza Ce4 y enroca rápido.',
    },
  },

  // 5.5 Defensa Clásica (kg-classical-declined)
  // 0:e4 1:e5 2:f4 3:Bc5 4:Nf3 5:d6 6:Nc3 7:Nf6 8:Bc4 9:Nc6 10:d3 11:Bg4 12:Na4 13:Bb6 14:Nxb6 15:axb6 16:c3 17:O-O
  'kg-classical-declined': {
    plies: {
      3: {
        narracion:
          '2...Ac5 es la defensa clásica rehusada: impide el enroque corto blanco inmediato vigilando la diagonal a7-g1.',
        visualArrows: [{ from: 'c5', to: 'g1', brush: 'red' }],
        visualSquares: [{ square: 'c5', brush: 'yellow' }],
      },
      6: {
        narracion:
          '4.Cc3 prepara desarrollar el alfil de casillas claras a c4 o b5 mientras impide ...exf4 inmediato sin concesiones.',
        visualArrows: [{ from: 'c3', to: 'd5', brush: 'blue' }],
        visualSquares: [{ square: 'c3', brush: 'green' }],
      },
      12: {
        narracion:
          '7.Ca4! es la maniobra típica para cazar al peligroso alfil negro de c5: al eliminarlo, recuperarás por fin el derecho a enrocarte corto.',
        realThreat: 'Amenaza cambiar el alfil clave de c5 con Cxb6 o Cxc5.',
        visualArrows: [{ from: 'a4', to: 'c5', brush: 'red' }],
        visualSquares: [{ square: 'a4', brush: 'green' }],
        sidelines: [
          {
            id: 'kg-declined-avoid-exf4',
            kind: 'rival_alt',
            title: 'Desvío rival: si 7...exf4, recapturas 8.Cxb6 axb6 9.Axf4 con pareja de alfiles',
            deviator: 'b',
            triggerSan: 'exf4',
            replacesMainPly: false,
            verdict: 'buena',
            whyTempting:
              'Abrir la columna f permite activar al caballo de e5 o aliviar la presión sobre d5.',
            steps: [
              {
                san: 'Nxc5',
                explanation:
                  '8.Cxc5! elimina primero el alfil de la diagonal a7-g1: ¡tu enroque corto queda despejado!',
                arrows: [{ from: 'e1', to: 'g1', brush: 'green' }],
              },
              {
                san: 'dxc5',
                explanation:
                  'Dobla los peones negros y despeja d1-d8 con ventaja posicional.',
                arrows: [{ from: 'd1', to: 'd8', brush: 'blue' }],
              },
              {
                san: 'Bxf4',
                explanation:
                  '9.Axf4 desarrolla el alfil con pareja de alfiles y enroque seguro.',
                arrows: [{ from: 'e1', to: 'g1', brush: 'green' }],
                highlightSquares: [{ square: 'f4', brush: 'green' }],
              },
            ],
            memoryRule:
              'Contra ...Ac5 en el Gambito de Rey rehusado, maniobra Ca4-Cxb6 para reconquistar tu enroque corto y la pareja de alfiles.',
          },
        ],
      },
      16: {
        narracion:
          '9.c3 construye una base sólida, prepara O-O y h3 para despejar la clavada de g4 y deja tu pareja de alfiles lista para brillar cuando se abra el centro.',
        visualArrows: [
          { from: 'h2', to: 'h3', brush: 'blue' },
          { from: 'e1', to: 'g1', brush: 'green' },
        ],
        visualSquares: [{ square: 'c3', brush: 'green' }],
      },
    },
    planVisuals: {
      linkedPawnStructureLabel: 'Pareja de Alfiles Blanca vs Peones b6/b7 Doblados',
      whiteArrows: [
        { from: 'h2', to: 'h3', brush: 'red' },
        { from: 'e1', to: 'g1', brush: 'green' },
      ],
      blackArrows: [
        { from: 'd6', to: 'd5', brush: 'yellow' },
        { from: 'c6', to: 'a5', brush: 'blue' },
      ],
      structureZones: [
        { square: 'g1', tone: 'green' },
        { square: 'b6', tone: 'red' },
      ],
      rememberSummary:
        'Contra 2...Ac5 busca siempre Ca4 para eliminar el alfil de c5, ganar la pareja de alfiles y enrocar corto.',
    },
  },

  // 5.6 Gambito Kieseritzky (kg-kieseritzky)
  // 0:e4 1:e5 2:f4 3:exf4 4:Nf3 5:g5 6:h4 7:g4 8:Ne5 9:Nf6 10:d4 11:d6 12:Nd3 13:Nxe4 14:Bxf4 15:Bg7 16:c3 17:O-O
  'kg-kieseritzky': {
    plies: {
      6: {
        narracion:
          '4.h4! inaugura el Gambito Kieseritzky, favorito de los maestros modernos: desafías la cadena negra f4-g5 antes de permitir ...Ag7 tranquilo.',
        visualArrows: [{ from: 'h4', to: 'g5', brush: 'red' }],
        visualSquares: [{ square: 'h4', brush: 'green' }],
      },
      8: {
        narracion:
          '5.Ce5! instala el caballo en una casilla fortísima atacando g4 y f7 sin dejarse encerrar.',
        visualArrows: [
          { from: 'e5', to: 'g4', brush: 'red' },
          { from: 'e5', to: 'f7', brush: 'red' },
        ],
        visualSquares: [{ square: 'e5', brush: 'green' }],
      },
      10: {
        narracion:
          '6.d4 recupera el protagonismo central y libera al alfil de c1 para comerse el peón de f4.',
        visualArrows: [{ from: 'c1', to: 'f4', brush: 'green' }],
        visualSquares: [{ square: 'd4', brush: 'green' }],
      },
      12: {
        narracion:
          '7.Cd3 retira el caballo a su casilla ideal: ataca el peón de f4 y controla f2, e5 y c5.',
        visualArrows: [{ from: 'd3', to: 'f4', brush: 'red' }],
        visualSquares: [{ square: 'd3', brush: 'green' }],
      },
      14: {
        narracion:
          '8.Axf4 recupera el peón sacrificado en pleno centro abierto: tu alfil de f4 y el de f1 preparan una presión formidable sobre c7 y d6 mientras el flanco de rey negro ha perdido su escudo natural por g4 y ...fxe.',
        visualArrows: [{ from: 'f4', to: 'd6', brush: 'blue' }],
        visualSquares: [{ square: 'f4', brush: 'green' }],
        sidelines: [
          {
            id: 'kg-kieseritzky-trap-qxh4',
            kind: 'rival_alt',
            title: 'Trampa clásica: si 8...De7?! clava el rey, cubre con 9.De2',
            deviator: 'b',
            triggerSan: 'Qe7',
            replacesMainPly: false,
            verdict: 'buena',
            whyTempting:
              'Clavar al caballo de e4 parece ganar una pieza en la columna e.',
            steps: [
              {
                san: 'Qe2',
                explanation:
                  '9.De2! desclava de inmediato y defiende el flanco de rey con precisión.',
                arrows: [{ from: 'e2', to: 'e4', brush: 'red' }],
                highlightSquares: [{ square: 'e2', brush: 'green' }],
              },
              {
                san: 'd5',
                explanation:
                  'El negro intenta sostener su caballo activo en e4.',
                arrows: [{ from: 'd5', to: 'e4', brush: 'green' }],
              },
              {
                san: 'Nd2',
                explanation:
                  '10.Cd2 prepara enroque largo (O-O-O) y la demolición del puesto avanzado de e4.',
                arrows: [{ from: 'd2', to: 'e4', brush: 'red' }],
                highlightSquares: [{ square: 'd2', brush: 'green' }],
              },
            ],
            memoryRule:
              'En el Kieseritzky tras ...Cxe4 Axf4, no temas ...De7: cubre con De2 y combate el caballo con Cd2.',
          },
        ],
      },
      16: {
        narracion:
          '9.c3 blinda d4 y prepara Cd2 y Ae2 seguido de O-O (o O-O-O). En comparación con otros gambitos, tu rey puede refugiarse mejor y la posición es sumamente equilibrada.',
        visualArrows: [{ from: 'b1', to: 'd2', brush: 'blue' }],
        visualSquares: [{ square: 'c3', brush: 'green' }],
      },
    },
    planVisuals: {
      linkedPawnStructureLabel: 'Centro Abierto tras Recuperación en f4',
      whiteArrows: [
        { from: 'b1', to: 'd2', brush: 'blue' },
        { from: 'f1', to: 'e2', brush: 'green' },
      ],
      blackArrows: [
        { from: 'f8', to: 'e8', brush: 'blue' },
        { from: 'c7', to: 'c5', brush: 'yellow' },
      ],
      structureZones: [
        { square: 'f4', tone: 'green' },
        { square: 'e4', tone: 'red' },
      ],
      rememberSummary:
        'Contra 3...g5 lanza 4.h4 g4 5.Ce5!; tras ...d6 baja a d3 y recupera en f4 con juego sólido y ambicioso.',
    },
  },
};
