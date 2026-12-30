import type { RepertoireEnrichmentMap } from '../enrichmentLoader';

export const SPANISH_ENRICHMENT: RepertoireEnrichmentMap = {
  'sp-exchange': {
    plies: {
      0: {
        narracion:
          'Con 1.e4 ocupas el centro y abres el paso para la presión a largo plazo sobre e5 que define la Apertura Española.',
        visualArrows: [
          { from: 'e4', to: 'd5', brush: 'green' },
          { from: 'e4', to: 'f5', brush: 'green' },
          { from: 'f1', to: 'b5', brush: 'blue' },
        ],
        visualSquares: [{ square: 'e4', brush: 'green' }],
      },
      1: {
        narracion:
          '1...e5 planta cara en el centro controlando d4 y f4: ese peón de e5 será el eje silencioso de toda la Ruy López.',
        visualArrows: [
          { from: 'e5', to: 'd4', brush: 'red' },
          { from: 'e5', to: 'f4', brush: 'red' },
        ],
        visualSquares: [{ square: 'e5', brush: 'yellow' }],
      },
      2: {
        narracion:
          '2.Cf3 desarrolla atacando directamente e5 y preparando el enroque rápido.',
        realThreat: 'Ataca el peón central negro de e5.',
        visualArrows: [{ from: 'f3', to: 'e5', brush: 'red' }],
        visualSquares: [{ square: 'e5', brush: 'red' }],
      },
      3: {
        narracion:
          '2...Cc6 es el guardaespaldas del peón de e5; toda la Apertura Española nace de acosar a este caballo.',
        visualArrows: [{ from: 'c6', to: 'e5', brush: 'green' }],
        visualSquares: [
          { square: 'c6', brush: 'yellow' },
          { square: 'e5', brush: 'green' },
        ],
      },
      4: {
        narracion:
          '¡La firma de Ruy López! 3.Ab5 no amenaza todavía ganar e5 (por ...Dd4), pero ejerce presión indirecta sobre su defensor de c6 y prepara una tortura estratégica duradera.',
        visualArrows: [
          { from: 'b5', to: 'c6', brush: 'red' },
          { from: 'f3', to: 'e5', brush: 'yellow' },
        ],
        visualSquares: [
          { square: 'c6', brush: 'red' },
          { square: 'e5', brush: 'yellow' },
        ],
      },
      5: {
        narracion:
          '3...a6 es la pregunta de Morphy: obliga a tu alfil a definirse entre retirarse manteniendo tensión (4.Aa4) o transformar ya la estructura con la Variante del Cambio.',
        realThreat: 'Ataca al alfil blanco de b5.',
        visualArrows: [{ from: 'a6', to: 'b5', brush: 'red' }],
        visualSquares: [{ square: 'b5', brush: 'red' }],
      },
      6: {
        narracion:
          '4.Axc6! elige el arma de Bobby Fischer: cedes tu pareja de alfiles a cambio de dañar permanentemente la estructura de peones negra para ganar el final.',
        visualArrows: [{ from: 'b5', to: 'c6', brush: 'green' }],
        visualSquares: [
          { square: 'c6', brush: 'green' },
          { square: 'c7', brush: 'red' },
        ],
      },
      7: {
        narracion:
          '4...dxc6 es la recaptura obligada para abrir diagonales a sus alfiles y la columna d; el precio son los peones doblados en c6 y c7 que no podrán crear un peón pasado.',
        visualArrows: [
          { from: 'c8', to: 'g4', brush: 'yellow' },
          { from: 'd8', to: 'd4', brush: 'red' },
        ],
        visualSquares: [
          { square: 'c6', brush: 'red' },
          { square: 'c7', brush: 'red' },
        ],
        zoneSquares: [
          { square: 'c6', tone: 'red' },
          { square: 'c7', tone: 'red' },
          { square: 'e4', tone: 'green' },
          { square: 'f2', tone: 'green' },
          { square: 'g2', tone: 'green' },
          { square: 'h2', tone: 'green' },
        ],
      },
      8: {
        narracion:
          '5.O-O! es la jugada técnica imprescindible: ¡antes de amenazar Cxe5 hay que enrocar para que Te1 castigue la horquilla negra ...Dd4!',
        realThreat: 'Ahora SÍ amenaza 6.Cxe5 porque 6...Dd4 7.Cf3 Dxe4 pierde ante 8.Te1!.',
        visualArrows: [
          { from: 'f1', to: 'e1', brush: 'green' },
          { from: 'f3', to: 'e5', brush: 'red' },
        ],
        visualSquares: [
          { square: 'e5', brush: 'red' },
          { square: 'e1', brush: 'green' },
        ],
        sidelines: [
          {
            id: 'sp-exch-poisoned-e5',
            kind: 'trap_avoid',
            title: '¡Trampa clásica! 5.Cxe5? cae en la horquilla 5...Dd4!',
            deviator: 'w',
            triggerSan: 'Nxe5',
            replacesMainPly: true,
            verdict: 'trampa',
            whyTempting:
              'Acabas de eliminar al caballo defensor de c6 y el peón de e5 parece un regalo gratis, pero tu rey sigue en e1 sin la torre en e1.',
            steps: [
              {
                san: 'Qd4',
                explanation:
                  '¡La horquilla fundamental de la Española! La dama ataca a la vez tu caballo de e5 y el peón de e4.',
                arrows: [
                  { from: 'd4', to: 'e5', brush: 'red' },
                  { from: 'd4', to: 'e4', brush: 'red' },
                ],
                highlightSquares: [
                  { square: 'e5', brush: 'red' },
                  { square: 'e4', brush: 'red' },
                ],
              },
              {
                san: 'Nf3',
                explanation:
                  'Salvas el caballo, pero el peón de e4 cae CON JAQUE porque no enrocaste antes.',
                arrows: [{ from: 'e5', to: 'f3', brush: 'yellow' }],
                highlightSquares: [{ square: 'e4', brush: 'red' }],
              },
              {
                san: 'Qxe4+',
                explanation:
                  'Las Negras recuperan el peón con jaque; tras 7.De2 Dxe2+ 8.Rxe2 pierdes el enroque y ellas dominan con pareja de alfiles.',
                arrows: [{ from: 'e4', to: 'e1', brush: 'red' }],
                highlightSquares: [{ square: 'e1', brush: 'red' }],
              },
            ],
            memoryRule: 'En la Variante del Cambio jamás comas 5.Cxe5? antes de enrocar: 5.O-O! primero convierte Cxe5 en amenaza real.',
          },
        ],
      },
      9: {
        narracion:
          '5...f6 es la defensa más firme de e5: evita la clavada en la columna e sin mover la dama, aunque debilita ligeramente la diagonal a2-g8.',
        visualArrows: [{ from: 'f6', to: 'e5', brush: 'green' }],
        visualSquares: [{ square: 'e5', brush: 'green' }],
        sidelines: [
          {
            id: 'sp-exch-nf6-re1-pin',
            kind: 'trap_punish',
            title: 'Castigar 5...Cf6? con 6.Cxe5! y la clavada letal Te1!',
            deviator: 'b',
            triggerSan: 'Nf6',
            replacesMainPly: true,
            verdict: 'mala',
            whyTempting:
              'Muchos jugadores creen que ...Dd4 sigue defendiendo e5, olvidando que tras 5.O-O la torre blanca llega a e1.',
            steps: [
              {
                san: 'Nxe5',
                explanation:
                  '¡Ahora SÍ es gratis el peón de e5! Si el negro intenta la vieja horquilla ...Dd4, pierde la dama.',
                arrows: [{ from: 'f3', to: 'e5', brush: 'green' }],
                highlightSquares: [{ square: 'e5', brush: 'green' }],
              },
              {
                san: 'Qd4',
                explanation:
                  'Las Negras caen en la trampa intentando recuperar en e4 como si no hubieras enrocado.',
                arrows: [
                  { from: 'd4', to: 'e5', brush: 'yellow' },
                  { from: 'd4', to: 'e4', brush: 'yellow' },
                ],
                highlightSquares: [{ square: 'd4', brush: 'red' }],
              },
              {
                san: 'Nf3',
                explanation:
                  'Retiras el caballo y dejas el peón de e4 completamente envenenado: tras 7...Dxe4? 8.Te1! clavas y ganas la dama negra.',
                arrows: [
                  { from: 'f1', to: 'e1', brush: 'red' },
                  { from: 'e1', to: 'e8', brush: 'red' },
                ],
                highlightSquares: [
                  { square: 'e4', brush: 'red' },
                  { square: 'e8', brush: 'red' },
                ],
              },
            ],
            memoryRule: 'Tras 5.O-O en la Variante del Cambio, 6.Cxe5 ya es amenaza real porque 6...Dd4 7.Cf3 Dxe4?? pierde la dama ante 8.Te1!.',
          },
        ],
      },
      10: {
        narracion:
          '6.d4! abre de golpe la columna d para cambiar damas y acercarte al final ganador de 4 peones contra 3 en el flanco de rey.',
        realThreat: 'Amenaza 7.dxe5 cambiando damas con ventaja estructural permanente.',
        visualArrows: [
          { from: 'd4', to: 'e5', brush: 'red' },
          { from: 'd1', to: 'd8', brush: 'blue' },
        ],
        visualSquares: [{ square: 'd4', brush: 'green' }],
      },
      11: {
        narracion:
          '6...exd4 evita quedar con el peón de e5 aislado, pero deja la columna d abierta para el cambio de damas.',
        visualArrows: [{ from: 'e5', to: 'd4', brush: 'yellow' }],
        visualSquares: [{ square: 'd4', brush: 'yellow' }],
      },
      12: {
        narracion:
          '7.Cxd4 centraliza el caballo mirando a f5 y prepara cambiar damas en d8 en cuanto surja la ocasión.',
        visualArrows: [
          { from: 'd4', to: 'f5', brush: 'green' },
          { from: 'd1', to: 'd8', brush: 'blue' },
        ],
        visualSquares: [{ square: 'd4', brush: 'green' }],
      },
      13: {
        narracion:
          '7...c5 echa el caballo de d4 y desdobla visualmente los peones, pero debilita para siempre las casillas d5 y b5.',
        realThreat: 'Ataca al caballo blanco de d4.',
        visualArrows: [{ from: 'c5', to: 'd4', brush: 'red' }],
        visualSquares: [
          { square: 'd4', brush: 'red' },
          { square: 'd5', brush: 'green' },
        ],
      },
      14: {
        narracion:
          '8.Cb3 apunta inmediatamente al peón avanzado de c5 y evita cualquier simplificación que favorezca al alfil negro.',
        realThreat: 'Presiona el peón de c5.',
        visualArrows: [{ from: 'b3', to: 'c5', brush: 'red' }],
        visualSquares: [{ square: 'c5', brush: 'red' }],
      },
      15: {
        narracion:
          '8...Dxd1 elimina las damas aceptando el duelo técnico: pareja de alfiles negra contra tu mayoría limpia 4 contra 3 en el flanco de rey.',
        visualArrows: [{ from: 'd8', to: 'd1', brush: 'yellow' }],
        visualSquares: [{ square: 'd1', brush: 'yellow' }],
      },
      16: {
        narracion:
          '9.Txd1 toma posesión de la única columna abierta del tablero con la torre de f1, dejando la de a1 libre.',
        visualArrows: [{ from: 'd1', to: 'd8', brush: 'green' }],
        visualSquares: [{ square: 'd1', brush: 'green' }],
      },
      17: {
        narracion:
          '9...Ag4 activa el alfil atacando tu torre con tiempo y despejando el enroque largo negro.',
        realThreat: 'Ataca la torre blanca de d1.',
        visualArrows: [{ from: 'g4', to: 'd1', brush: 'red' }],
        visualSquares: [{ square: 'd1', brush: 'red' }],
        sidelines: [
          {
            id: 'sp-exch-bd7-alt',
            kind: 'rival_alt',
            title: 'Desvío tranquilo: 9...Ad7 preparando ...O-O-O sin provocar f3',
            deviator: 'b',
            triggerSan: 'Bd7',
            replacesMainPly: true,
            verdict: 'buena',
            whyTempting:
              'Evita regalar el tiempo de f3 a las Blancas y prepara enrocar largo defendiendo c6/c7.',
            steps: [
              {
                san: 'Bf4',
                explanation:
                  'Atacas inmediatamente el peón vulnerable de c7 para incomodar el enroque largo negro.',
                arrows: [{ from: 'f4', to: 'c7', brush: 'red' }],
                highlightSquares: [{ square: 'c7', brush: 'red' }],
              },
              {
                san: 'O-O-O',
                explanation:
                  'Las Negras defienden c7 con el rey, disputando la columna d.',
                arrows: [{ from: 'e8', to: 'c8', brush: 'yellow' }],
                highlightSquares: [{ square: 'c7', brush: 'yellow' }],
              },
              {
                san: 'Nc3',
                explanation:
                  'Desarrollas con armonía preparando Ca5 o Cd5 y manteniendo la ventaja estructural de largo plazo.',
                arrows: [{ from: 'c3', to: 'd5', brush: 'green' }],
                highlightSquares: [{ square: 'd5', brush: 'green' }],
              },
            ],
            memoryRule: 'Contra 9...Ad7 en el final de la Variante del Cambio, apunta enseguida al peón débil de c7 con 10.Af4.',
          },
        ],
      },
      18: {
        narracion:
          '10.f3! expulsa el alfil con ganancia de tiempo, protege e4 y prepara que tu rey se acerque al centro vía f2.',
        realThreat: 'Ataca al alfil negro de g4.',
        visualArrows: [
          { from: 'f3', to: 'g4', brush: 'red' },
          { from: 'g1', to: 'f2', brush: 'blue' },
        ],
        visualSquares: [{ square: 'f2', brush: 'blue' }],
      },
      19: {
        narracion:
          '10...Ae6 retira el alfil apuntando hacia el caballo de b3 y sosteniendo el peón avanzado de c4/c5.',
        visualArrows: [{ from: 'e6', to: 'b3', brush: 'yellow' }],
        visualSquares: [{ square: 'e6', brush: 'yellow' }],
      },
      20: {
        narracion:
          '11.Af4 desarrolla atacando directamente el peón atrasado de c7 y obligando a las Negras a resolver la tensión en el flanco de dama.',
        realThreat: 'Ataca el peón indefenso de c7.',
        visualArrows: [{ from: 'f4', to: 'c7', brush: 'red' }],
        visualSquares: [{ square: 'c7', brush: 'red' }],
      },
      21: {
        narracion:
          '11...c4 gana espacio echando el caballo de b3, pero entrega la espléndida casilla central d4.',
        realThreat: 'Ataca al caballo blanco de b3.',
        visualArrows: [{ from: 'c4', to: 'b3', brush: 'red' }],
        visualSquares: [{ square: 'd4', brush: 'green' }],
      },
      22: {
        narracion:
          '12.Cd4 recoloca el caballo en su mejor puesto central atacando al alfil de e6 para intentar eliminar la pareja de alfiles negra.',
        realThreat: 'Ataca al alfil negro de e6.',
        visualArrows: [{ from: 'd4', to: 'e6', brush: 'red' }],
        visualSquares: [
          { square: 'd4', brush: 'green' },
          { square: 'e6', brush: 'red' },
        ],
      },
      23: {
        narracion:
          '12...O-O-O defiende c7 y entra en la columna d antes de retirar el alfil de e6.',
        visualArrows: [{ from: 'd8', to: 'd1', brush: 'yellow' }],
        visualSquares: [{ square: 'd8', brush: 'yellow' }],
      },
      24: {
        narracion:
          '13.Cc3 completa el desarrollo blanco conectando torres y vigilando d5 y e4.',
        visualArrows: [{ from: 'c3', to: 'd5', brush: 'green' }],
        visualSquares: [{ square: 'c3', brush: 'green' }],
      },
      25: {
        narracion:
          '13...Af7 conserva la pareja de alfiles; el final técnico pertenece a quien mejor coordine su rey y aproveche la mayoría blanca 4 contra 3 en el flanco de rey.',
        visualArrows: [
          { from: 'g1', to: 'f2', brush: 'green' },
          { from: 'e4', to: 'e5', brush: 'blue' },
        ],
        visualSquares: [
          { square: 'f2', brush: 'green' },
          { square: 'e4', brush: 'green' },
        ],
      },
    },
    planVisuals: {
      structureHighlights: [
        { square: 'e4', brush: 'green' },
        { square: 'f3', brush: 'green' },
        { square: 'g2', brush: 'green' },
        { square: 'h2', brush: 'green' },
        { square: 'c4', brush: 'red' },
        { square: 'c7', brush: 'red' },
      ],
      structureZones: [
        { square: 'e4', tone: 'green' },
        { square: 'f3', tone: 'green' },
        { square: 'g2', tone: 'green' },
        { square: 'h2', tone: 'green' },
        { square: 'c4', tone: 'red' },
        { square: 'c7', tone: 'red' },
      ],
      structureArrows: [{ from: 'g1', to: 'f2', brush: 'green' }],
      whiteArrows: [
        { from: 'g1', to: 'f2', brush: 'green' },
        { from: 'd4', to: 'f5', brush: 'green' },
        { from: 'f4', to: 'e3', brush: 'blue' },
      ],
      whiteHighlights: [
        { square: 'f2', brush: 'green' },
        { square: 'f5', brush: 'green' },
      ],
      whiteZones: [
        { square: 'e4', tone: 'green' },
        { square: 'f3', tone: 'green' },
        { square: 'g2', tone: 'green' },
      ],
      blackArrows: [
        { from: 'f8', to: 'c5', brush: 'yellow' },
        { from: 'h8', to: 'e8', brush: 'yellow' },
      ],
      blackHighlights: [{ square: 'c5', brush: 'yellow' }],
      blackZones: [{ square: 'c5', tone: 'yellow' }],
      linkedPawnStructureLabel: 'Estructura del Cambio: mayoría blanca 4-3 en el ala de rey vs doblados negros en c4/c7',
      rememberSummary:
        'Enroca (5.O-O!) SIEMPRE antes de amenazar Cxe5; luego abre con d4, cambia damas y haz valer tu mayoría 4 contra 3 en el final.',
    },
  },

  'sp-anti-berlin': {
    plies: {
      3: {
        narracion:
          '2...Cc6 defiende e5 de la manera habitual.',
        visualArrows: [{ from: 'c6', to: 'e5', brush: 'green' }],
        visualSquares: [{ square: 'e5', brush: 'green' }],
      },
      4: {
        narracion:
          '3.Ab5 acosa al defensor del peón de e5 iniciando la Española.',
        visualArrows: [{ from: 'b5', to: 'c6', brush: 'red' }],
        visualSquares: [{ square: 'c6', brush: 'red' }],
      },
      5: {
        narracion:
          '3...Cf6 es la Defensa Berlinesa: las Negras contraatacan tu peón de e4 invitándote al seco final sin damas tras 4.O-O Cxe4.',
        realThreat: 'Ataca el peón blanco de e4.',
        visualArrows: [{ from: 'f6', to: 'e4', brush: 'red' }],
        visualSquares: [{ square: 'e4', brush: 'red' }],
      },
      6: {
        narracion:
          '4.d3! es la Anti-Berlinesa moderna favorita de Carlsen y la élite: sostienes e4 sin permitir cambios de damas y trasladas la partida a un rico medio juego de maniobras.',
        visualArrows: [
          { from: 'd3', to: 'e4', brush: 'green' },
          { from: 'c2', to: 'c3', brush: 'blue' },
        ],
        visualSquares: [{ square: 'e4', brush: 'green' }],
      },
      7: {
        narracion:
          '4...Ac5 desarrolla el alfil a su diagonal más activa antes de cerrar con ...d6, presionando f2 al estilo italiano.',
        visualArrows: [{ from: 'c5', to: 'f2', brush: 'red' }],
        visualSquares: [{ square: 'f2', brush: 'red' }],
        sidelines: [
          {
            id: 'sp-ab-mortimer-trap',
            kind: 'trap_punish',
            title: 'Celada de Mortimer (4...Ce7?!): ¡no comas en e5 y castígala con 5.Cc3!',
            deviator: 'b',
            triggerSan: 'Ne7',
            replacesMainPly: true,
            verdict: 'trampa',
            whyTempting:
              'Las Negras retiran el caballo dejando e5 aparentemente colgado, ¡pero 5.Cxe5?? cae en 5...c6! 6.Ac4 Da5+ perdiendo el caballo de e5!',
            steps: [
              {
                san: 'Nc3',
                explanation:
                  '¡Refutación serena! Ignoras el cebo envenenado de e5 (donde 5.Cxe5?? c6! 6.Ac4 Da5+ pierde pieza) y desarrollas aprovechando que el negro perdió dos tiempos.',
                arrows: [
                  { from: 'c3', to: 'd5', brush: 'green' },
                  { from: 'b5', to: 'a4', brush: 'blue' },
                ],
                highlightSquares: [{ square: 'e5', brush: 'yellow' }],
              },
              {
                san: 'c6',
                explanation:
                  'Las Negras expulsan tu alfil intentando recuperar la coordinación.',
                arrows: [{ from: 'c6', to: 'b5', brush: 'yellow' }],
                highlightSquares: [{ square: 'b5', brush: 'yellow' }],
              },
              {
                san: 'Ba4',
                explanation:
                  'Conservas tu valioso alfil español con dos tiempos de ventaja en desarrollo mientras el alfil negro de f8 sigue encerrado por Ce7.',
                arrows: [{ from: 'a4', to: 'b3', brush: 'green' }],
                highlightSquares: [{ square: 'a4', brush: 'green' }],
              },
            ],
            memoryRule: 'Contra 4...Ce7 (celada de Mortimer), jamás comas 5.Cxe5?? por ...c6 y ...Da5+: juega 5.Cc3! o 5.O-O y disfruta tu ventaja de desarrollo.',
          },
        ],
      },
      8: {
        narracion:
          '5.c3 quita la casilla d4 al caballo negro, prepara d4 en el momento justo y abre refugio para el alfil español.',
        visualArrows: [
          { from: 'c3', to: 'd4', brush: 'green' },
          { from: 'd3', to: 'd4', brush: 'blue' },
        ],
        visualSquares: [{ square: 'd4', brush: 'blue' }],
      },
      9: {
        narracion:
          '5...O-O asegura al rey negro manteniendo la flexibilidad de romper con ...d5 o solidificar con ...d6.',
        visualArrows: [{ from: 'f8', to: 'e8', brush: 'yellow' }],
        visualSquares: [{ square: 'g8', brush: 'yellow' }],
      },
      10: {
        narracion:
          '6.O-O completa tu desarrollo básico del flanco de rey y prepara Te1 y la maniobra Cd2-f1-g3.',
        visualArrows: [{ from: 'f1', to: 'e1', brush: 'blue' }],
        visualSquares: [{ square: 'e1', brush: 'blue' }],
      },
      11: {
        narracion:
          '6...d6 consolida el peón de e5 y libera la diagonal del alfil de c8.',
        visualArrows: [{ from: 'd6', to: 'e5', brush: 'green' }],
        visualSquares: [{ square: 'e5', brush: 'green' }],
      },
      12: {
        narracion:
          '7.h3 es profilaxis exacta contra ...Ag4 antes de decidir si el caballo irá a d2 o el centro se abrirá con d4.',
        visualArrows: [{ from: 'h3', to: 'g4', brush: 'green' }],
        visualSquares: [{ square: 'g4', brush: 'green' }],
      },
      13: {
        narracion:
          '7...a6 expulsa al alfil de b5 y prepara el escondite a7 para su propio alfil de c5.',
        realThreat: 'Ataca al alfil blanco de b5.',
        visualArrows: [
          { from: 'a6', to: 'b5', brush: 'red' },
          { from: 'c5', to: 'a7', brush: 'blue' },
        ],
        visualSquares: [{ square: 'b5', brush: 'red' }],
      },
      14: {
        narracion:
          '8.Aa4 mantiene la presión indirecta sobre el caballo de c6 y prepara conservar el alfil español en la diagonal a2-g8.',
        visualArrows: [{ from: 'a4', to: 'c6', brush: 'green' }],
        visualSquares: [{ square: 'a4', brush: 'green' }],
      },
      15: {
        narracion:
          '8...Aa7 retira preventivamente el alfil antes de tu ruptura d4 para que no pierda tiempos ni la diagonal sobre f2.',
        visualArrows: [{ from: 'a7', to: 'f2', brush: 'red' }],
        visualSquares: [{ square: 'a7', brush: 'yellow' }],
      },
      16: {
        narracion:
          '9.Cbd2 activa el caballo de dama protegiendo e4 y preparando tanto d4 como la ruta f1-g3.',
        visualArrows: [
          { from: 'd2', to: 'e4', brush: 'green' },
          { from: 'd2', to: 'f1', brush: 'blue' },
        ],
        visualSquares: [{ square: 'd2', brush: 'green' }],
      },
      17: {
        narracion:
          '9...Ch5! es el contrajuego dinámico moderno del negro: apunta a la casilla fuerte f4 antes de que puedas consolidar el flanco de rey.',
        visualArrows: [{ from: 'h5', to: 'f4', brush: 'red' }],
        visualSquares: [{ square: 'f4', brush: 'red' }],
        sidelines: [
          {
            id: 'sp-ab-ne7-alt',
            kind: 'rival_alt',
            title: 'Alternativa sólida: 9...Ce7 camino de g6',
            deviator: 'b',
            triggerSan: 'Ne7',
            replacesMainPly: true,
            verdict: 'buena',
            whyTempting:
              'Un jugador más posicional lleva el caballo a g6 sin comprometerse en h5 y prepara ...c6 y ...d5.',
            steps: [
              {
                san: 'Re1',
                explanation:
                  'Colocas la torre detrás de e4 despejando f1 para el clásico viaje del caballo.',
                arrows: [
                  { from: 'e1', to: 'e4', brush: 'green' },
                  { from: 'd2', to: 'f1', brush: 'blue' },
                ],
                highlightSquares: [{ square: 'f1', brush: 'blue' }],
              },
              {
                san: 'Ng6',
                explanation:
                  'Las Negras vigilan f4 y consolidan e5.',
                arrows: [{ from: 'g6', to: 'f4', brush: 'yellow' }],
                highlightSquares: [{ square: 'f4', brush: 'yellow' }],
              },
              {
                san: 'Nf1',
                explanation:
                  'Completas tu reagrupamiento rumbo a g3 manteniendo posición armónica y libre de debilidades.',
                arrows: [{ from: 'f1', to: 'g3', brush: 'green' }],
                highlightSquares: [{ square: 'g3', brush: 'green' }],
              },
            ],
            memoryRule: 'Si el negro juega tranquilo con 9...Ce7, sigue con el plan clásico Te1 y Cd2-f1-g3.',
          },
        ],
      },
      18: {
        narracion:
          '10.d4! es el contragolpe central exacto contra la salida lateral 9...Ch5: golpeas el centro mientras el caballo negro está desplazado en el borde.',
        realThreat: 'Presiona e5 y prepara ganar espacio en el centro.',
        visualArrows: [
          { from: 'd4', to: 'e5', brush: 'red' },
          { from: 'd4', to: 'c5', brush: 'green' },
        ],
        visualSquares: [{ square: 'd4', brush: 'green' }],
        sidelines: [
          {
            id: 'sp-ab-nxe5-fails',
            kind: 'trap_avoid',
            title: 'Evitar 10.Cxe5? (el truco italiano aquí falla por 11...Cxd3!)',
            deviator: 'w',
            triggerSan: 'Nxe5',
            replacesMainPly: true,
            verdict: 'imprecisa',
            whyTempting:
              'En la Italiana Cxe5 caza a menudo al caballo colgado de h5, pero aquí tu peón de d3 queda sin defensa tras el cambio en e5.',
            steps: [
              {
                san: 'Nxe5',
                explanation:
                  'Las Negras aceptan el cambio dejando caer h5 pero preparando un salto demoledor a d3.',
                arrows: [{ from: 'c6', to: 'e5', brush: 'yellow' }],
                highlightSquares: [{ square: 'd3', brush: 'red' }],
              },
              {
                san: 'Qxh5',
                explanation:
                  'Recuperas el caballo creyendo haber ganado un peón gratis, pero tu peón de d3 está indefenso.',
                arrows: [{ from: 'd1', to: 'h5', brush: 'yellow' }],
                highlightSquares: [{ square: 'd3', brush: 'red' }],
              },
              {
                san: 'Nxd3',
                explanation:
                  '¡El caballo entra como una cuña en d3! Recupera el peón atacando tu alfil de c1 y f2 con piezas negras hiperactivas.',
                arrows: [
                  { from: 'd3', to: 'c1', brush: 'red' },
                  { from: 'd3', to: 'f2', brush: 'red' },
                ],
                highlightSquares: [{ square: 'd3', brush: 'red' }],
              },
            ],
            memoryRule: 'Contra 9...Ch5 en la Anti-Berlinesa, golpea el centro con 10.d4! en vez de 10.Cxe5? que cede la casilla d3.',
          },
        ],
      },
      19: {
        narracion:
          '10...Cf4 instala el caballo en una casilla agresiva mirando a d3 y g2.',
        visualArrows: [
          { from: 'f4', to: 'd3', brush: 'red' },
          { from: 'f4', to: 'g2', brush: 'red' },
        ],
        visualSquares: [{ square: 'f4', brush: 'red' }],
      },
      20: {
        narracion:
          '11.Te1 protege e4 y habilita el salto de la torre a e3 en caso de que el caballo negro invada d3.',
        visualArrows: [
          { from: 'e1', to: 'e4', brush: 'green' },
          { from: 'e1', to: 'e3', brush: 'blue' },
        ],
        visualSquares: [{ square: 'e3', brush: 'blue' }],
      },
      21: {
        narracion:
          '11...Cd3 ataca tu torre de e1 y al alfil de c1 buscando cazar la pareja de alfiles.',
        realThreat: 'Ataca simultáneamente la torre de e1 y el alfil de c1.',
        visualArrows: [
          { from: 'd3', to: 'e1', brush: 'red' },
          { from: 'd3', to: 'c1', brush: 'red' },
        ],
        visualSquares: [{ square: 'd3', brush: 'red' }],
      },
      22: {
        narracion:
          '12.Te3! jugada precisa y moderna: salva la torre atacando al caballo invasor de d3 y obligándolo a definirse.',
        realThreat: 'Ataca al caballo negro de d3.',
        visualArrows: [{ from: 'e3', to: 'd3', brush: 'red' }],
        visualSquares: [{ square: 'e3', brush: 'green' }],
      },
      23: {
        narracion:
          '12...Cxc1 elimina tu alfil de casillas oscuras, pero antes de recapturar tienes una jugada intermedia estratégica muy fina.',
        visualArrows: [{ from: 'd3', to: 'c1', brush: 'yellow' }],
        visualSquares: [{ square: 'c1', brush: 'yellow' }],
      },
      24: {
        narracion:
          '13.Axc6! jugada intermedia clave: antes de recapturar en c1, doblas los peones negros del flanco de dama para compensar con creces el cambio de tu alfil.',
        visualArrows: [{ from: 'a4', to: 'c6', brush: 'green' }],
        visualSquares: [
          { square: 'c6', brush: 'green' },
          { square: 'c7', brush: 'red' },
        ],
      },
      25: {
        narracion:
          '13...bxc6 deja a las Negras con peones débiles en a6 y c6; tras 14.Txc1 las Blancas mantienen un centro excelente y gran solidez.',
        visualArrows: [{ from: 'a1', to: 'c1', brush: 'green' }],
        visualSquares: [
          { square: 'a6', brush: 'red' },
          { square: 'c6', brush: 'red' },
        ],
      },
    },
    planVisuals: {
      structureHighlights: [
        { square: 'd4', brush: 'green' },
        { square: 'e4', brush: 'green' },
        { square: 'a6', brush: 'red' },
        { square: 'c6', brush: 'red' },
      ],
      structureZones: [
        { square: 'd4', tone: 'green' },
        { square: 'e4', tone: 'green' },
        { square: 'a6', tone: 'red' },
        { square: 'c6', tone: 'red' },
      ],
      structureArrows: [{ from: 'a1', to: 'c1', brush: 'green' }],
      whiteArrows: [
        { from: 'a1', to: 'c1', brush: 'green' },
        { from: 'd2', to: 'f1', brush: 'blue' },
        { from: 'd4', to: 'e5', brush: 'green' },
      ],
      whiteHighlights: [
        { square: 'c6', brush: 'red' },
        { square: 'd4', brush: 'green' },
      ],
      whiteZones: [
        { square: 'd4', tone: 'green' },
        { square: 'c6', tone: 'red' },
      ],
      blackArrows: [
        { from: 'e5', to: 'd4', brush: 'yellow' },
        { from: 'c6', to: 'c5', brush: 'yellow' },
      ],
      blackHighlights: [{ square: 'a7', brush: 'yellow' }],
      blackZones: [{ square: 'a7', tone: 'yellow' }],
      linkedPawnStructureLabel: 'Anti-Berlinesa: centro fuerte blanco d4-e4 frente a peones doblados negros a6/c6/c7',
      rememberSummary:
        'En la Anti-Berlinesa (4.d3) vigila la celada de Mortimer (4...Ce7 -> ¡no comas en e5!), responde a ...Ch5 con 10.d4! y usa la intermedia 13.Axc6!.',
    },
  },

  'sp-steinitz-deferred': {
    plies: {
      3: {
        narracion:
          '2...Cc6 defiende e5 de forma clásica.',
        visualArrows: [{ from: 'c6', to: 'e5', brush: 'green' }],
        visualSquares: [{ square: 'e5', brush: 'green' }],
      },
      4: {
        narracion:
          '3.Ab5 acosa al defensor de e5.',
        visualArrows: [{ from: 'b5', to: 'c6', brush: 'red' }],
        visualSquares: [{ square: 'c6', brush: 'red' }],
      },
      5: {
        narracion:
          '3...a6 pregunta al alfil antes de definir la estructura central.',
        visualArrows: [{ from: 'a6', to: 'b5', brush: 'red' }],
        visualSquares: [{ square: 'b5', brush: 'red' }],
      },
      6: {
        narracion:
          '4.Aa4 conserva el alfil español manteniendo la presión indirecta sobre c6 y e5.',
        visualArrows: [{ from: 'a4', to: 'c6', brush: 'green' }],
        visualSquares: [{ square: 'a4', brush: 'green' }],
      },
      7: {
        narracion:
          '4...d6 entra en la Defensa Steinitz Diferida: las Negras eligen solidez extrema alrededor de e5, aceptando quedar algo apretadas sin crear debilidades.',
        visualArrows: [{ from: 'd6', to: 'e5', brush: 'green' }],
        visualSquares: [
          { square: 'd6', brush: 'yellow' },
          { square: 'e5', brush: 'green' },
        ],
      },
      8: {
        narracion:
          '5.O-O despeja la columna e y mantiene flexibles tanto c3+d4 como un rápido ataque central.',
        visualArrows: [{ from: 'f1', to: 'e1', brush: 'blue' }],
        visualSquares: [{ square: 'e1', brush: 'blue' }],
      },
      9: {
        narracion:
          '5...Ad7 desclava preventivamente el caballo de c6 (así Axc6 ya no dobla peones) y prepara sacar el caballo de g8.',
        visualArrows: [{ from: 'd7', to: 'c6', brush: 'green' }],
        visualSquares: [{ square: 'd7', brush: 'yellow' }],
      },
      10: {
        narracion:
          '6.c3! jugada esencial contra la Steinitz: prepara el centro d4-e4 y, sobre todo, abre la retirada c2 al alfil para evitar la trampa del Arca de Noé.',
        visualArrows: [
          { from: 'c3', to: 'd4', brush: 'green' },
          { from: 'a4', to: 'c2', brush: 'blue' },
        ],
        visualSquares: [
          { square: 'c2', brush: 'blue' },
          { square: 'd4', brush: 'green' },
        ],
        sidelines: [
          {
            id: 'sp-st-noahs-ark-risk',
            kind: 'trap_avoid',
            title: 'Por qué 6.c3! va antes de 6.d4? (evitar el Arca de Noé)',
            deviator: 'w',
            triggerSan: 'd4',
            replacesMainPly: true,
            verdict: 'imprecisa',
            whyTempting:
              'Como las Negras jugaron pasivo con ...d6 y ...Ad7, romper ya con 6.d4 parece natural, pero sin c3 tu alfil en b3 puede quedar encerrado.',
            steps: [
              {
                san: 'b5',
                explanation:
                  'Las Negras expulsan tu alfil hacia b3 antes de resolver el centro.',
                arrows: [{ from: 'b5', to: 'a4', brush: 'red' }],
                highlightSquares: [{ square: 'b3', brush: 'yellow' }],
              },
              {
                san: 'Bb3',
                explanation:
                  'Tu alfil en b3 no tiene casilla de escape en c2 porque el peón sigue en c2.',
                arrows: [{ from: 'a4', to: 'b3', brush: 'yellow' }],
                highlightSquares: [{ square: 'b3', brush: 'red' }],
              },
              {
                san: 'Nxd4',
                explanation:
                  'Tras 8.Cxd4 exd4, si recapturas 9.Dxd4?? cae 9...c5! seguido de ...c4 encerrando tu alfil de b3 (¡Arca de Noé!); y si no capturas, pierdes el peón de d4.',
                arrows: [
                  { from: 'c6', to: 'd4', brush: 'red' },
                  { from: 'c7', to: 'c5', brush: 'red' },
                ],
                highlightSquares: [{ square: 'b3', brush: 'red' }],
              },
            ],
            memoryRule: 'En la Steinitz Diferida juega siempre 6.c3! antes de d4 para garantizar el escape Ac2 y burlar el Arca de Noé.',
          },
        ],
      },
      11: {
        narracion:
          '6...Cf6 desarrolla el caballo atacando e4, confiando en la solidez de su estructura.',
        realThreat: 'Ataca el peón de e4.',
        visualArrows: [{ from: 'f6', to: 'e4', brush: 'red' }],
        visualSquares: [{ square: 'e4', brush: 'red' }],
      },
      12: {
        narracion:
          '7.d4! toma por fin el centro ideal d4-e4 con el sostén perfecto de c3 detrás.',
        visualArrows: [
          { from: 'd4', to: 'e5', brush: 'red' },
          { from: 'd4', to: 'd5', brush: 'blue' },
        ],
        visualSquares: [
          { square: 'd4', brush: 'green' },
          { square: 'e4', brush: 'green' },
        ],
        zoneSquares: [
          { square: 'd4', tone: 'green' },
          { square: 'e4', tone: 'green' },
        ],
      },
      13: {
        narracion:
          '7...Ae7 completa el desarrollo del flanco de rey para poder enrocar antes de que el centro se abra.',
        visualArrows: [{ from: 'e8', to: 'g8', brush: 'yellow' }],
        visualSquares: [{ square: 'e7', brush: 'yellow' }],
        sidelines: [
          {
            id: 'sp-st-nxe4-greed',
            kind: 'trap_punish',
            title: 'Castigar 7...Cxe4? con el rey negro en e8 mediante 8.Te1!',
            deviator: 'b',
            triggerSan: 'Nxe4',
            replacesMainPly: true,
            verdict: 'mala',
            whyTempting:
              'El peón de e4 parece sin defender, pero capturarlo con el rey aún en el centro abre la columna e contra e8.',
            steps: [
              {
                san: 'Re1',
                explanation:
                  'Clavas inmediatamente al caballo de e4 contra el rey negro y amenazas recuperar el material con enorme ventaja.',
                arrows: [{ from: 'e1', to: 'e8', brush: 'red' }],
                highlightSquares: [
                  { square: 'e4', brush: 'red' },
                  { square: 'e8', brush: 'red' },
                ],
              },
              {
                san: 'Nf6',
                explanation:
                  'Si 8...f5 9.dxe5 dxe5 10.Cbd2 destroza al rey; retroceder a f6 deja caer el peón de e5.',
                arrows: [{ from: 'e4', to: 'f6', brush: 'yellow' }],
                highlightSquares: [{ square: 'e5', brush: 'red' }],
              },
              {
                san: 'Bxc6',
                explanation:
                  'Eliminas al defensor de e5 (tras 9...Axc6 10.dxe5 dxe5 11.Dxd8+ Txd8 12.Cxe5 ganas un peón limpio con posición superior).',
                arrows: [{ from: 'a4', to: 'c6', brush: 'green' }],
                highlightSquares: [{ square: 'e5', brush: 'red' }],
              },
            ],
            memoryRule: 'En la Steinitz, si las Negras comen 7...Cxe4? antes de enrocar, clava de inmediato con 8.Te1!.',
          },
        ],
      },
      14: {
        narracion:
          '8.Te1 defiende e4 de verdad, apoya la presión sobre e5 y deja lista la retirada del alfil a c2.',
        visualArrows: [
          { from: 'e1', to: 'e4', brush: 'green' },
          { from: 'a4', to: 'c2', brush: 'blue' },
        ],
        visualSquares: [{ square: 'e4', brush: 'green' }],
      },
      15: {
        narracion:
          '8...O-O asegura al rey negro manteniendo el centro cerrado por el momento.',
        visualArrows: [{ from: 'f8', to: 'e8', brush: 'yellow' }],
        visualSquares: [{ square: 'g8', brush: 'yellow' }],
        sidelines: [
          {
            id: 'sp-st-exd4-alt',
            kind: 'rival_alt',
            title: 'Desvío típico: 8...exd4 entregando el centro',
            deviator: 'b',
            triggerSan: 'exd4',
            replacesMainPly: true,
            verdict: 'imprecisa',
            whyTempting:
              'Cambiar en d4 quita presión sobre e5, pero concede a las Blancas el centro clásico d4-e4 sin oposición.',
            steps: [
              {
                san: 'cxd4',
                explanation:
                  'Recapturas con peón consolidando un centro móvil formidable y abriendo c3 para tu caballo.',
                arrows: [
                  { from: 'd4', to: 'e5', brush: 'green' },
                  { from: 'b1', to: 'c3', brush: 'blue' },
                ],
                highlightSquares: [
                  { square: 'd4', brush: 'green' },
                  { square: 'e4', brush: 'green' },
                ],
              },
              {
                san: 'O-O',
                explanation:
                  'Las Negras enrocan, pero su falta de espacio es ya muy notable.',
                arrows: [{ from: 'e8', to: 'g8', brush: 'yellow' }],
                highlightSquares: [{ square: 'g8', brush: 'yellow' }],
              },
              {
                san: 'Nc3',
                explanation:
                  'Desarrollas con gran ventaja espacial, listo para presionar con Af4/h3 y eventualmente e5.',
                arrows: [{ from: 'c3', to: 'd5', brush: 'green' }],
                highlightSquares: [{ square: 'd5', brush: 'green' }],
              },
            ],
            memoryRule: 'Si la Steinitz entrega el centro con ...exd4, recaptura cxd4 y desarrolla Cc3 con ventaja espacial limpia.',
          },
        ],
      },
      16: {
        narracion:
          '9.Ac2 retira el alfil español preventivamente a su diagonal dorada b1-h7 (sin perder tiempo con Ab3) y refuerza e4.',
        visualArrows: [
          { from: 'c2', to: 'h7', brush: 'red' },
          { from: 'c2', to: 'e4', brush: 'green' },
        ],
        visualSquares: [
          { square: 'c2', brush: 'green' },
          { square: 'h7', brush: 'red' },
        ],
      },
      17: {
        narracion:
          '9...Te8 sobreprotege e5 y despeja f8 para reagrupar el alfil negro de e7.',
        visualArrows: [
          { from: 'e8', to: 'e5', brush: 'green' },
          { from: 'e7', to: 'f8', brush: 'blue' },
        ],
        visualSquares: [{ square: 'f8', brush: 'blue' }],
      },
      18: {
        narracion:
          '10.h3 impide ...Ag4 y garantiza total libertad para desplegar tus piezas sin clavadas.',
        visualArrows: [{ from: 'h3', to: 'g4', brush: 'green' }],
        visualSquares: [{ square: 'g4', brush: 'green' }],
      },
      19: {
        narracion:
          '10...Af8 despeja la columna e para la torre negra y defiende g7 preparando un fianchetto ...g6.',
        visualArrows: [{ from: 'g7', to: 'g6', brush: 'blue' }],
        visualSquares: [{ square: 'f8', brush: 'yellow' }],
      },
      20: {
        narracion:
          '11.Cbd2 inicia la clásica ruta del caballo español (d2-f1-g3) manteniendo la tensión central.',
        visualArrows: [
          { from: 'd2', to: 'f1', brush: 'green' },
          { from: 'f1', to: 'g3', brush: 'blue' },
        ],
        visualSquares: [{ square: 'f1', brush: 'blue' }],
      },
      21: {
        narracion:
          '11...a5 frena cualquier expansión blanca b4 en el flanco de dama antes de fianchettar en g7.',
        visualArrows: [{ from: 'a5', to: 'b4', brush: 'yellow' }],
        visualSquares: [{ square: 'b4', brush: 'yellow' }],
      },
      22: {
        narracion:
          '12.b3 controla a4/c4 y abre la alternativa de desarrollar tu alfil de c1 por b2 apuntando a e5.',
        visualArrows: [
          { from: 'c1', to: 'b2', brush: 'blue' },
          { from: 'b2', to: 'e5', brush: 'blue' },
        ],
        visualSquares: [{ square: 'b2', brush: 'blue' }],
      },
      23: {
        narracion:
          '12...g6 prepara ...Ag7 para disputar la gran diagonal y controlar f5.',
        visualArrows: [{ from: 'f8', to: 'g7', brush: 'yellow' }],
        visualSquares: [{ square: 'f5', brush: 'yellow' }],
      },
      24: {
        narracion:
          '13.d5! cierra el centro en el momento óptimo: ganas espacio masivo, expulsas al caballo de c6 y preparas abrir el flanco de dama con c4 o el de rey con Cf1-g3.',
        realThreat: 'Ataca al caballo negro de c6 ganando espacio central.',
        visualArrows: [
          { from: 'd5', to: 'c6', brush: 'red' },
          { from: 'c3', to: 'c4', brush: 'blue' },
        ],
        visualSquares: [
          { square: 'd5', brush: 'green' },
          { square: 'c6', brush: 'red' },
        ],
      },
      25: {
        narracion:
          '13...Ce7 retira el caballo con poca movilidad; las Blancas salen con clara ventaja de espacio (+0.58) y plan muy cómodo (c4, Cf1-g3, Ae3).',
        visualArrows: [
          { from: 'c3', to: 'c4', brush: 'green' },
          { from: 'd2', to: 'f1', brush: 'green' },
        ],
        visualSquares: [{ square: 'd5', brush: 'green' }],
      },
    },
    planVisuals: {
      structureHighlights: [
        { square: 'd5', brush: 'green' },
        { square: 'e4', brush: 'green' },
        { square: 'e5', brush: 'yellow' },
        { square: 'd6', brush: 'yellow' },
      ],
      structureZones: [
        { square: 'd5', tone: 'green' },
        { square: 'e4', tone: 'green' },
        { square: 'c4', tone: 'blue' },
      ],
      structureArrows: [
        { from: 'c3', to: 'c4', brush: 'blue' },
        { from: 'd2', to: 'f1', brush: 'green' },
      ],
      whiteArrows: [
        { from: 'c3', to: 'c4', brush: 'green' },
        { from: 'd2', to: 'f1', brush: 'green' },
        { from: 'f1', to: 'g3', brush: 'green' },
        { from: 'c1', to: 'b2', brush: 'blue' },
      ],
      whiteHighlights: [
        { square: 'd5', brush: 'green' },
        { square: 'c4', brush: 'blue' },
      ],
      whiteZones: [
        { square: 'd5', tone: 'green' },
        { square: 'c4', tone: 'green' },
      ],
      blackArrows: [
        { from: 'f7', to: 'f5', brush: 'red' },
        { from: 'c7', to: 'c6', brush: 'yellow' },
      ],
      blackHighlights: [{ square: 'f5', brush: 'red' }],
      blackZones: [{ square: 'f5', tone: 'red' }],
      linkedPawnStructureLabel: 'Centro cerrado español (d5-e4 vs d6-e5) con gran ventaja espacial blanca',
      rememberSummary:
        'Contra la Steinitz juega 6.c3! antes de 7.d4! (evitando el Arca de Noé), retira directo a 9.Ac2 y aprieta el espacio con d5 y c4.',
    },
  },

  'sp-anti-marshall': {
    plies: {
      3: {
        narracion:
          '2...Cc6 defiende e5 de forma clásica.',
        visualArrows: [{ from: 'c6', to: 'e5', brush: 'green' }],
        visualSquares: [{ square: 'e5', brush: 'green' }],
      },
      4: {
        narracion:
          '3.Ab5 presiona al defensor del centro negro.',
        visualArrows: [{ from: 'b5', to: 'c6', brush: 'red' }],
        visualSquares: [{ square: 'c6', brush: 'red' }],
      },
      5: {
        narracion:
          '3...a6 pregunta al alfil español.',
        visualArrows: [{ from: 'a6', to: 'b5', brush: 'red' }],
        visualSquares: [{ square: 'b5', brush: 'red' }],
      },
      6: {
        narracion:
          '4.Aa4 mantiene la presión indirecta sobre c6.',
        visualArrows: [{ from: 'a4', to: 'c6', brush: 'green' }],
        visualSquares: [{ square: 'a4', brush: 'green' }],
      },
      7: {
        narracion:
          '4...Cf6 desarrolla atacando e4.',
        realThreat: 'Ataca el peón de e4.',
        visualArrows: [{ from: 'f6', to: 'e4', brush: 'red' }],
        visualSquares: [{ square: 'e4', brush: 'red' }],
      },
      8: {
        narracion:
          '5.O-O deja e4 cebado (si 5...Cxe4, 6.d4 abre el centro) y prepara Te1.',
        visualArrows: [{ from: 'f1', to: 'e1', brush: 'blue' }],
        visualSquares: [{ square: 'e1', brush: 'blue' }],
      },
      9: {
        narracion:
          '5...Ae7 cierra el paso a cualquier ataque en la columna e y prepara enrocar.',
        visualArrows: [{ from: 'e8', to: 'g8', brush: 'yellow' }],
        visualSquares: [{ square: 'e7', brush: 'yellow' }],
      },
      10: {
        narracion:
          '6.Te1 defiende e4 de verdad y ahora sí amenaza ganar el peón negro de e5 (Axc6 + Cxe5).',
        realThreat: 'Amenaza 7.Axc6 dxc6 8.Cxe5 ganando el peón central.',
        visualArrows: [
          { from: 'e1', to: 'e4', brush: 'green' },
          { from: 'f3', to: 'e5', brush: 'red' },
        ],
        visualSquares: [{ square: 'e5', brush: 'red' }],
      },
      11: {
        narracion:
          '6...b5 expulsa tu alfil para cortar la amenaza sobre c6 y e5, a cambio de dejar casillas y peones avanzados en el flanco de dama.',
        realThreat: 'Ataca al alfil blanco de a4.',
        visualArrows: [{ from: 'b5', to: 'a4', brush: 'red' }],
        visualSquares: [{ square: 'b5', brush: 'yellow' }],
      },
      12: {
        narracion:
          '7.Ab3 conserva el alfil español en la diagonal dorada apuntando a f7 y d5.',
        visualArrows: [
          { from: 'b3', to: 'f7', brush: 'red' },
          { from: 'b3', to: 'd5', brush: 'green' },
        ],
        visualSquares: [{ square: 'b3', brush: 'green' }],
      },
      13: {
        narracion:
          '7...O-O! ¡Atención máxima! En vez de 7...d6, las Negras enrocan invitándote a 8.c3 d5! (el feroz Ataque Marshall).',
        realThreat: 'Si juegas 8.c3, las Negras lanzan el Gambito Marshall con 8...d5!.',
        visualArrows: [{ from: 'd7', to: 'd5', brush: 'red' }],
        visualSquares: [{ square: 'd5', brush: 'red' }],
      },
      14: {
        narracion:
          '8.a4! es el Anti-Marshall de Campeonato Mundial: atacas el peón avanzado de b5 y obligas a las Negras a atender su flanco de dama en vez de sacrificar en d5.',
        realThreat: 'Amenaza 9.axb5 ganando peón o destrozando el flanco de dama negro.',
        visualArrows: [
          { from: 'a4', to: 'b5', brush: 'red' },
          { from: 'a1', to: 'a6', brush: 'blue' },
        ],
        visualSquares: [
          { square: 'a4', brush: 'green' },
          { square: 'b5', brush: 'red' },
        ],
        zoneSquares: [
          { square: 'a4', tone: 'green' },
          { square: 'b5', tone: 'red' },
          { square: 'a6', tone: 'red' },
        ],
        sidelines: [
          {
            id: 'sp-am-avoid-marshall',
            kind: 'trap_avoid',
            title: 'Por qué 8.a4! esquiva el feroz Gambito Marshall (8.c3 d5!)',
            deviator: 'w',
            triggerSan: 'c3',
            replacesMainPly: true,
            verdict: 'trampa',
            whyTempting:
              '8.c3 es la jugada automática de la Española cerrada, pero cuando el negro jugó 7...O-O sin ...d6 desata el ataque de sacrificio más temido de la Ruy López.',
            steps: [
              {
                san: 'd5',
                explanation:
                  '¡El Gambito Marshall! Las Negras sacrifican el peón de e5 para abrir todas las líneas hacia tu rey.',
                arrows: [{ from: 'd5', to: 'e4', brush: 'red' }],
                highlightSquares: [{ square: 'd5', brush: 'red' }],
              },
              {
                san: 'exd5',
                explanation:
                  'Capturas aceptando el reto del gambito.',
                arrows: [{ from: 'e4', to: 'd5', brush: 'yellow' }],
                highlightSquares: [{ square: 'd5', brush: 'yellow' }],
              },
              {
                san: 'Nxd5',
                explanation:
                  'Tras 10.Cxe5 Cxe5 11.Txe5 c6 12.d4 Ad6 13.Te1 Dh4!, las Negras desatan un ataque directo contra g3/h2 donde un solo fallo (como hxg3? en vez de fxg3!) pierde en el acto.',
                arrows: [
                  { from: 'e7', to: 'd6', brush: 'red' },
                  { from: 'd8', to: 'h4', brush: 'red' },
                ],
                highlightSquares: [{ square: 'h2', brush: 'red' }],
              },
            ],
            memoryRule: 'Ante 7...O-O, juega 8.a4! (Anti-Marshall) para impedir 8...d5! y llevar la batalla a un medio juego estratégico limpio.',
          },
        ],
      },
      15: {
        narracion:
          '8...Ab7 es la respuesta principal: defiende b5 indirectamente, desarrolla el alfil por la gran diagonal y presiona sobre e4.',
        visualArrows: [{ from: 'b7', to: 'e4', brush: 'red' }],
        visualSquares: [{ square: 'b7', brush: 'yellow' }],
        sidelines: [
          {
            id: 'sp-am-d5-fails',
            kind: 'trap_punish',
            title: 'Castigar 8...d5?! si intentan el Marshall igual contra 8.a4!',
            deviator: 'b',
            triggerSan: 'd5',
            replacesMainPly: true,
            verdict: 'mala',
            whyTempting:
              'Un jugador de Marshall en piloto automático puede lanzar ...d5 igual, olvidando que su peón de b5 y su caballo de c6 están colgados.',
            steps: [
              {
                san: 'axb5',
                explanation:
                  '¡Refutación inmediata! Capturas atacando al caballo de c6 mientras la torre de a1 ya amenaza a8.',
                arrows: [
                  { from: 'b5', to: 'c6', brush: 'red' },
                  { from: 'a1', to: 'a8', brush: 'red' },
                ],
                highlightSquares: [{ square: 'c6', brush: 'red' }],
              },
              {
                san: 'dxe4',
                explanation:
                  'Las Negras intentan contraatacar tu caballo de f3 desesperadas.',
                arrows: [{ from: 'e4', to: 'f3', brush: 'yellow' }],
                highlightSquares: [{ square: 'f3', brush: 'yellow' }],
              },
              {
                san: 'Ng5',
                explanation:
                  '¡Doble amenaza devastadora! Atacas e4 y f7 mientras el peón de b5 sigue amenazando comerse el caballo de c6 o la torre de a8.',
                arrows: [
                  { from: 'g5', to: 'f7', brush: 'red' },
                  { from: 'b5', to: 'c6', brush: 'red' },
                ],
                highlightSquares: [
                  { square: 'f7', brush: 'red' },
                  { square: 'c6', brush: 'red' },
                ],
              },
            ],
            memoryRule: 'Si el rival intenta ...d5 contra tu 8.a4!, castígalo de inmediato con 9.axb5! destruyendo su flanco de dama.',
          },
        ],
      },
      16: {
        narracion:
          '9.d3 consolida e4 contra el alfil de b7 sin gastar aún un tiempo en c3 y prepara un juego posicional paciente de élite.',
        visualArrows: [
          { from: 'd3', to: 'e4', brush: 'green' },
          { from: 'b1', to: 'd2', brush: 'blue' },
        ],
        visualSquares: [{ square: 'e4', brush: 'green' }],
      },
      17: {
        narracion:
          '9...d6 cierra el centro sosteniendo e5 y prepara liberar el caballo de c6 hacia a5.',
        visualArrows: [
          { from: 'd6', to: 'e5', brush: 'green' },
          { from: 'c6', to: 'a5', brush: 'yellow' },
        ],
        visualSquares: [{ square: 'e5', brush: 'green' }],
        sidelines: [
          {
            id: 'sp-am-re8-alt',
            kind: 'rival_alt',
            title: 'Desvío típico: 9...Te8 buscando ...Af8 y ...d5',
            deviator: 'b',
            triggerSan: 'Re8',
            replacesMainPly: true,
            verdict: 'buena',
            whyTempting:
              'Las Negras evitan cerrar con ...d6 esperando poder romper todavía con ...d5 tras defender e5 con la torre.',
            steps: [
              {
                san: 'Nbd2',
                explanation:
                  'Sigues con tu esquema flexible: proteges e4 y preparas Cf1-g3 o axb5.',
                arrows: [
                  { from: 'd2', to: 'f1', brush: 'blue' },
                  { from: 'd2', to: 'e4', brush: 'green' },
                ],
                highlightSquares: [{ square: 'd2', brush: 'green' }],
              },
              {
                san: 'Bf8',
                explanation:
                  'Las Negras despejan la columna e y defienden g7.',
                arrows: [{ from: 'e7', to: 'f8', brush: 'yellow' }],
                highlightSquares: [{ square: 'f8', brush: 'yellow' }],
              },
              {
                san: 'Nf1',
                explanation:
                  'Completas la ruta española rumbo a g3 manteniendo presión sobre b5 y cero debilidades.',
                arrows: [{ from: 'f1', to: 'g3', brush: 'green' }],
                highlightSquares: [{ square: 'g3', brush: 'green' }],
              },
            ],
            memoryRule: 'En el Anti-Marshall con 9.d3, si el negro juega ...Te8-Af8, sigue tranquilo con Cbd2-f1-g3.',
          },
        ],
      },
      18: {
        narracion:
          '10.Cbd2 inicia el reagrupamiento español hacia f1-g3 y defiende c4 y e4.',
        visualArrows: [
          { from: 'd2', to: 'f1', brush: 'green' },
          { from: 'f1', to: 'g3', brush: 'blue' },
        ],
        visualSquares: [{ square: 'f1', brush: 'blue' }],
      },
      19: {
        narracion:
          '10...Ca5 acosa a tu alfil de b3 para liberar el avance temático ...c5 en el flanco de dama.',
        realThreat: 'Ataca al alfil blanco de b3.',
        visualArrows: [
          { from: 'a5', to: 'b3', brush: 'red' },
          { from: 'c7', to: 'c5', brush: 'yellow' },
        ],
        visualSquares: [{ square: 'b3', brush: 'red' }],
      },
      20: {
        narracion:
          '11.Aa2! conserva el valioso alfil español en la diagonal a2-g8 evitando el cambio por el caballo de a5.',
        visualArrows: [{ from: 'a2', to: 'f7', brush: 'green' }],
        visualSquares: [{ square: 'a2', brush: 'green' }],
      },
      21: {
        narracion:
          '11...c5 gana espacio central y en el flanco de dama, el contrajuego típico negro en todas las Españolas cerradas.',
        visualArrows: [{ from: 'c5', to: 'd4', brush: 'yellow' }],
        visualSquares: [{ square: 'c5', brush: 'yellow' }],
      },
      22: {
        narracion:
          '12.Cf1 continúa la ruta española rumbo a g3 o e3 (controlando d5 y f5) y despeja al alfil de c1.',
        visualArrows: [
          { from: 'f1', to: 'g3', brush: 'green' },
          { from: 'f1', to: 'e3', brush: 'blue' },
          { from: 'c1', to: 'g5', brush: 'blue' },
        ],
        visualSquares: [{ square: 'g3', brush: 'green' }],
      },
      23: {
        narracion:
          '12...Tb8 sobreprotege b5 y el alfil de b7 antes de definir la tensión en la columna a.',
        visualArrows: [{ from: 'b8', to: 'b5', brush: 'yellow' }],
        visualSquares: [{ square: 'b5', brush: 'yellow' }],
      },
      24: {
        narracion:
          '13.Ag5 activa el alfil clavando al caballo de f6 y preparando el salto Ce3-d5 o Cg3-f5.',
        visualArrows: [
          { from: 'g5', to: 'f6', brush: 'red' },
          { from: 'f1', to: 'e3', brush: 'blue' },
        ],
        visualSquares: [{ square: 'f6', brush: 'red' }],
      },
      25: {
        narracion:
          '13...h6 pregunta al alfil; tras 14.Ad2 o 14.Ah4 y Cg3 las Blancas disfrutan de una rica batalla estratégica sin haber concedido el Gambito Marshall.',
        visualArrows: [
          { from: 'g5', to: 'd2', brush: 'blue' },
          { from: 'f1', to: 'g3', brush: 'green' },
        ],
        visualSquares: [{ square: 'g3', brush: 'green' }],
      },
    },
    planVisuals: {
      structureHighlights: [
        { square: 'a4', brush: 'green' },
        { square: 'b5', brush: 'red' },
        { square: 'c5', brush: 'yellow' },
        { square: 'd3', brush: 'green' },
      ],
      structureZones: [
        { square: 'a4', tone: 'green' },
        { square: 'b5', tone: 'red' },
        { square: 'd5', tone: 'blue' },
      ],
      structureArrows: [
        { from: 'a4', to: 'b5', brush: 'red' },
        { from: 'f1', to: 'g3', brush: 'green' },
      ],
      whiteArrows: [
        { from: 'f1', to: 'g3', brush: 'green' },
        { from: 'f1', to: 'e3', brush: 'blue' },
        { from: 'a4', to: 'b5', brush: 'red' },
      ],
      whiteHighlights: [
        { square: 'f5', brush: 'green' },
        { square: 'd5', brush: 'blue' },
        { square: 'b5', brush: 'red' },
      ],
      whiteZones: [
        { square: 'f5', tone: 'green' },
        { square: 'b5', tone: 'red' },
      ],
      blackArrows: [
        { from: 'c5', to: 'c4', brush: 'yellow' },
        { from: 'b5', to: 'b4', brush: 'yellow' },
      ],
      blackHighlights: [{ square: 'b4', brush: 'yellow' }],
      blackZones: [{ square: 'c4', tone: 'yellow' }],
      linkedPawnStructureLabel: 'Anti-Marshall moderno: tensión en la columna a (a4 vs b5) y maniobra Cf1-g3',
      rememberSummary:
        'Contra 7...O-O juega 8.a4! para cancelar el Marshall; castiga 8...d5?! con 9.axb5!, guarda el alfil en Aa2 y maniobra Cf1-g3/e3.',
    },
  },

  'sp-berlin-endgame': {
    plies: {
      3: {
        narracion:
          '2...Cc6 defiende e5 de forma clásica.',
        visualArrows: [{ from: 'c6', to: 'e5', brush: 'green' }],
        visualSquares: [{ square: 'e5', brush: 'green' }],
      },
      4: {
        narracion:
          '3.Ab5 inicia la presión española sobre c6.',
        visualArrows: [{ from: 'b5', to: 'c6', brush: 'red' }],
        visualSquares: [{ square: 'c6', brush: 'red' }],
      },
      5: {
        narracion:
          '3...Cf6 lanza el Muro de Berlín: contraataca e4 buscando simplificar rápido hacia el célebre final sin damas.',
        realThreat: 'Ataca el peón blanco de e4.',
        visualArrows: [{ from: 'f6', to: 'e4', brush: 'red' }],
        visualSquares: [{ square: 'e4', brush: 'red' }],
      },
      6: {
        narracion:
          '4.O-O acepta el reto principal del Muro de Berlín dejando e4 cebado para abrir el centro con d4.',
        visualArrows: [
          { from: 'f1', to: 'e1', brush: 'blue' },
          { from: 'd2', to: 'd4', brush: 'blue' },
        ],
        visualSquares: [{ square: 'e4', brush: 'yellow' }],
      },
      7: {
        narracion:
          '4...Cxe4 acepta el peón siguiendo el plan forzado de la Berlinesa.',
        visualArrows: [{ from: 'f6', to: 'e4', brush: 'yellow' }],
        visualSquares: [{ square: 'e4', brush: 'red' }],
      },
      8: {
        narracion:
          '5.d4! abre el centro de inmediato atacando e5 y dejando al caballo de e4 sin sostén seguro.',
        realThreat: 'Amenaza 6.Te1 o 6.dxe5 con fuerte presión central.',
        visualArrows: [
          { from: 'd4', to: 'e5', brush: 'red' },
          { from: 'f1', to: 'e1', brush: 'blue' },
        ],
        visualSquares: [
          { square: 'e5', brush: 'red' },
          { square: 'e4', brush: 'red' },
        ],
      },
      9: {
        narracion:
          '5...Cd6! es la jugada defensiva clave del Muro de Berlín: parece fea al retroceder, pero ataca tu alfil de b5 y fuerza el trueque de estructura por pareja de alfiles.',
        realThreat: 'Ataca al alfil blanco de b5.',
        visualArrows: [{ from: 'd6', to: 'b5', brush: 'red' }],
        visualSquares: [{ square: 'b5', brush: 'red' }],
        sidelines: [
          {
            id: 'sp-ber-exd4-blunder',
            kind: 'trap_punish',
            title: 'Castigar 5...exd4? abriendo la columna e con 6.Te1!',
            deviator: 'b',
            triggerSan: 'exd4',
            replacesMainPly: true,
            verdict: 'mala',
            whyTempting:
              'Quedarse con un peón central de más parece sencillo, pero deja al caballo de e4 clavado mortalmente frente a su propio rey en e8.',
            steps: [
              {
                san: 'Re1',
                explanation:
                  '¡Clavada instantánea en la columna e! El caballo de e4 no puede moverse y el rey negro sigue atrapado en el centro.',
                arrows: [{ from: 'e1', to: 'e8', brush: 'red' }],
                highlightSquares: [
                  { square: 'e4', brush: 'red' },
                  { square: 'e8', brush: 'red' },
                ],
              },
              {
                san: 'd5',
                explanation:
                  'Única forma de sostener el caballo clavado, pero deja sin defensa d4.',
                arrows: [{ from: 'd5', to: 'e4', brush: 'yellow' }],
                highlightSquares: [{ square: 'd4', brush: 'red' }],
              },
              {
                san: 'Nxd4',
                explanation:
                  'Recuperas d4 amenazando 8.Cxc6 y 9.f3: las piezas negras quedan totalmente atadas y en grave peligro táctico.',
                arrows: [
                  { from: 'd4', to: 'c6', brush: 'red' },
                  { from: 'f2', to: 'f3', brush: 'blue' },
                ],
                highlightSquares: [
                  { square: 'c6', brush: 'red' },
                  { square: 'e4', brush: 'red' },
                ],
              },
            ],
            memoryRule: 'Si contra 5.d4 en la Berlinesa el rival come 5...exd4?, clava al instante con 6.Te1! y 7.Cxd4!.',
          },
        ],
      },
      10: {
        narracion:
          '6.Axc6 acepta el cambio para recuperar el peón de e5 y dañar la estructura negra en la columna c.',
        visualArrows: [{ from: 'b5', to: 'c6', brush: 'green' }],
        visualSquares: [{ square: 'c6', brush: 'green' }],
      },
      11: {
        narracion:
          '6...dxc6 es obligada para liberar al alfil de c8 y la columna d, aceptando los peones doblados c6/c7.',
        visualArrows: [{ from: 'c8', to: 'f5', brush: 'yellow' }],
        visualSquares: [
          { square: 'c6', brush: 'red' },
          { square: 'c7', brush: 'red' },
        ],
        sidelines: [
          {
            id: 'sp-ber-bxc6-mistake',
            kind: 'trap_punish',
            title: 'Castigar 6...bxc6? aprovechando el encierro del alfil de c8',
            deviator: 'b',
            triggerSan: 'bxc6',
            replacesMainPly: true,
            verdict: 'mala',
            whyTempting:
              'Capturar hacia el centro suele ser buena regla, pero aquí sepulta al alfil de c8 detrás de d7 y deja al caballo de d6 sin buenas casillas.',
            steps: [
              {
                san: 'dxe5',
                explanation:
                  'Recuperas el peón atacando al caballo de d6 con ganancia de tiempo.',
                arrows: [{ from: 'e5', to: 'd6', brush: 'red' }],
                highlightSquares: [{ square: 'd6', brush: 'red' }],
              },
              {
                san: 'Nb7',
                explanation:
                  'El caballo debe retirarse pasivo (si 7...Cf5 8.Dxd8+ Rxd8 el alfil de c8 sigue encerrado y sin actividad).',
                arrows: [{ from: 'd6', to: 'b7', brush: 'yellow' }],
                highlightSquares: [{ square: 'c8', brush: 'red' }],
              },
              {
                san: 'Nc3',
                explanation:
                  'Desarrollas con dominio central total mientras el alfil negro de c8 sigue sepultado detrás de d7 y el caballo en b7 no hace nada.',
                arrows: [
                  { from: 'c3', to: 'e4', brush: 'green' },
                  { from: 'c3', to: 'd5', brush: 'green' },
                ],
                highlightSquares: [
                  { square: 'c8', brush: 'red' },
                  { square: 'b7', brush: 'red' },
                ],
              },
            ],
            memoryRule: 'En el Muro de Berlín, si el rival recaptura 6...bxc6?, gana tiempos con 7.dxe5 y 8.Cc3 dejando sepultado al alfil de c8.',
          },
        ],
      },
      12: {
        narracion:
          '7.dxe5 recupera el peón con ganancia de tiempo sobre el caballo de d6 y establece tu valiosa mayoría 4 contra 3 en el flanco de rey.',
        realThreat: 'Ataca al caballo negro de d6.',
        visualArrows: [{ from: 'e5', to: 'd6', brush: 'red' }],
        visualSquares: [{ square: 'e5', brush: 'green' }],
        zoneSquares: [
          { square: 'e5', tone: 'green' },
          { square: 'f2', tone: 'green' },
          { square: 'g2', tone: 'green' },
          { square: 'h2', tone: 'green' },
        ],
      },
      13: {
        narracion:
          '7...Cf5 coloca el caballo en su puesto ideal del final berlinés, desde donde vigila d4 y controla la mayoría blanca.',
        visualArrows: [{ from: 'f5', to: 'd4', brush: 'yellow' }],
        visualSquares: [{ square: 'f5', brush: 'yellow' }],
      },
      14: {
        narracion:
          '8.Dxd8+ define el Final de Berlín: quitas el enroque al rey negro y llevas la lucha al terreno donde tu mayoría 4 contra 3 del ala de rey puede crear un peón pasado.',
        realThreat: 'Jaque al rey negro en e8.',
        visualArrows: [{ from: 'd1', to: 'd8', brush: 'green' }],
        visualSquares: [{ square: 'd8', brush: 'green' }],
      },
      15: {
        narracion:
          '8...Rxd8 es única; sin damas en el tablero el rey negro ya no sufre mate y se prepara para refugiarse en e8.',
        visualArrows: [{ from: 'd8', to: 'e8', brush: 'yellow' }],
        visualSquares: [{ square: 'd8', brush: 'yellow' }],
      },
      16: {
        narracion:
          '9.Td1+ ocupa la columna d abierta antes que las torres negras, obligando al rey a definirse de inmediato.',
        realThreat: 'Jaque al rey negro en d8.',
        visualArrows: [{ from: 'd1', to: 'd8', brush: 'red' }],
        visualSquares: [{ square: 'd1', brush: 'green' }],
        sidelines: [
          {
            id: 'sp-ber-ng5-early',
            kind: 'trap_avoid',
            title: 'Evitar 9.Cg5?! prematuro atacando f7 sin desarrollo',
            deviator: 'w',
            triggerSan: 'Ng5',
            replacesMainPly: true,
            verdict: 'imprecisa',
            whyTempting:
              'Saltar a g5 parece amenazar Cxf7+ ganando la torre de h8, pero el rey negro simplemente se aparta a e8 defendiendo todo.',
            steps: [
              {
                san: 'Ke8',
                explanation:
                  'El rey se coloca en la casilla exacta que quería de todas formas, cubriendo f7 y conectando sus piezas.',
                arrows: [{ from: 'e8', to: 'f7', brush: 'green' }],
                highlightSquares: [{ square: 'e8', brush: 'yellow' }],
              },
              {
                san: 'Nc3',
                explanation:
                  'Desarrollas el caballo, pero tu caballo de g5 ha quedado descolocado y expuesto.',
                arrows: [{ from: 'b1', to: 'c3', brush: 'yellow' }],
                highlightSquares: [{ square: 'g5', brush: 'red' }],
              },
              {
                san: 'h6',
                explanation:
                  'Las Negras echan tu caballo ganando espacio y tiempos gratis para activar sus dos alfiles.',
                arrows: [{ from: 'h6', to: 'g5', brush: 'red' }],
                highlightSquares: [{ square: 'g5', brush: 'red' }],
              },
            ],
            memoryRule: 'En el Final de Berlín no lances 9.Cg5?! a por f7: 9...Re8 lo para gratis; desarrolla primero con 9.Td1+ o 9.Cc3.',
          },
        ],
      },
      17: {
        narracion:
          '9...Re8 aparta el rey de la columna d, protege f7 y completa la célebre «marcha del rey» berlinesa.',
        visualArrows: [{ from: 'e8', to: 'f7', brush: 'green' }],
        visualSquares: [{ square: 'e8', brush: 'yellow' }],
      },
      18: {
        narracion:
          '10.h3 quita la casilla g4 al alfil negro y prepara desplegar tu flanco de rey (g4 o Af4) con seguridad.',
        visualArrows: [{ from: 'h3', to: 'g4', brush: 'green' }],
        visualSquares: [{ square: 'g4', brush: 'green' }],
      },
      19: {
        narracion:
          '10...Ce7 recoloca el caballo hacia g6 para atacar tu peón avanzado de e5 y despejar f5 para el alfil de c8.',
        visualArrows: [
          { from: 'e7', to: 'g6', brush: 'yellow' },
          { from: 'c8', to: 'f5', brush: 'yellow' },
        ],
        visualSquares: [{ square: 'g6', brush: 'yellow' }],
      },
      20: {
        narracion:
          '11.a4 frena ...b5 y prepara fijar la estructura negra del flanco de dama para que sus alfiles tengan menos objetivos.',
        visualArrows: [{ from: 'a4', to: 'b5', brush: 'green' }],
        visualSquares: [{ square: 'a4', brush: 'green' }],
      },
      21: {
        narracion:
          '11...a5 detiene tu avance a5 y fija el flanco de dama negro.',
        visualArrows: [{ from: 'a5', to: 'b4', brush: 'yellow' }],
        visualSquares: [{ square: 'a5', brush: 'yellow' }],
      },
      22: {
        narracion:
          '12.Cc3 desarrolla el caballo vigilando d5 y e4 y conectando tus dos torres.',
        visualArrows: [
          { from: 'c3', to: 'd5', brush: 'green' },
          { from: 'c3', to: 'e4', brush: 'green' },
        ],
        visualSquares: [{ square: 'c3', brush: 'green' }],
      },
      23: {
        narracion:
          '12...Cg6 presiona sobre e5 obligándote a coordinar piezas en torno al centro.',
        realThreat: 'Ataca el peón blanco de e5.',
        visualArrows: [{ from: 'g6', to: 'e5', brush: 'red' }],
        visualSquares: [{ square: 'e5', brush: 'red' }],
      },
      24: {
        narracion:
          '13.Cd4 centraliza el caballo mirando a c6 y f5, despejando el camino para el futuro avance de tu mayoría con f4.',
        visualArrows: [
          { from: 'd4', to: 'f5', brush: 'green' },
          { from: 'f2', to: 'f4', brush: 'blue' },
        ],
        visualSquares: [
          { square: 'd4', brush: 'green' },
          { square: 'f4', brush: 'blue' },
        ],
      },
      25: {
        narracion:
          '13...Ae7 desarrolla el segundo alfil negro; se alcanza el duelo estratégico puro de Kramnik: mayoría blanca 4-3 en el ala de rey contra pareja de alfiles negra.',
        visualArrows: [
          { from: 'f2', to: 'f4', brush: 'blue' },
          { from: 'e7', to: 'c5', brush: 'yellow' },
        ],
        visualSquares: [{ square: 'e5', brush: 'green' }],
      },
    },
    planVisuals: {
      structureHighlights: [
        { square: 'e5', brush: 'green' },
        { square: 'f2', brush: 'green' },
        { square: 'g2', brush: 'green' },
        { square: 'c6', brush: 'red' },
        { square: 'c7', brush: 'red' },
      ],
      structureZones: [
        { square: 'e5', tone: 'green' },
        { square: 'f4', tone: 'green' },
        { square: 'c6', tone: 'red' },
        { square: 'c7', tone: 'red' },
      ],
      structureArrows: [{ from: 'f2', to: 'f4', brush: 'blue' }],
      whiteArrows: [
        { from: 'f2', to: 'f4', brush: 'green' },
        { from: 'c1', to: 'e3', brush: 'green' },
        { from: 'd4', to: 'f5', brush: 'blue' },
      ],
      whiteHighlights: [
        { square: 'f4', brush: 'green' },
        { square: 'e5', brush: 'green' },
      ],
      whiteZones: [
        { square: 'e5', tone: 'green' },
        { square: 'f4', tone: 'green' },
      ],
      blackArrows: [
        { from: 'g6', to: 'e5', brush: 'red' },
        { from: 'c8', to: 'd7', brush: 'yellow' },
      ],
      blackHighlights: [{ square: 'e5', brush: 'red' }],
      blackZones: [{ square: 'e5', tone: 'red' }],
      linkedPawnStructureLabel: 'Final de Berlín: mayoría blanca 4-3 (e5-f2-g2-h3) vs pareja de alfiles y c6/c7 doblados',
      rememberSummary:
        'En el Final de Berlín activa primero torres y caballos (Td1+, Cc3, Cd4), frena los alfiles rivales y pon en marcha tu mayoría con f4.',
    },
  },

  'sp-closed-chigorin': {
    plies: {
      3: {
        narracion:
          '2...Cc6 defiende e5 de forma clásica.',
        visualArrows: [{ from: 'c6', to: 'e5', brush: 'green' }],
        visualSquares: [{ square: 'e5', brush: 'green' }],
      },
      4: {
        narracion:
          '3.Ab5 inicia la presión indirecta sobre el centro negro.',
        visualArrows: [{ from: 'b5', to: 'c6', brush: 'red' }],
        visualSquares: [{ square: 'c6', brush: 'red' }],
      },
      5: {
        narracion:
          '3...a6 plantea la pregunta de Morphy.',
        visualArrows: [{ from: 'a6', to: 'b5', brush: 'red' }],
        visualSquares: [{ square: 'b5', brush: 'red' }],
      },
      6: {
        narracion:
          '4.Aa4 mantiene la presión sobre c6 conservando el alfil español.',
        visualArrows: [{ from: 'a4', to: 'c6', brush: 'green' }],
        visualSquares: [{ square: 'a4', brush: 'green' }],
      },
      7: {
        narracion:
          '4...Cf6 desarrolla atacando e4.',
        realThreat: 'Ataca el peón de e4.',
        visualArrows: [{ from: 'f6', to: 'e4', brush: 'red' }],
        visualSquares: [{ square: 'e4', brush: 'red' }],
      },
      8: {
        narracion:
          '5.O-O pone el rey a salvo y prepara Te1 sin defender e4 pasivamente.',
        visualArrows: [{ from: 'f1', to: 'e1', brush: 'blue' }],
        visualSquares: [{ square: 'e1', brush: 'blue' }],
      },
      9: {
        narracion:
          '5...Ae7 elige la vía cerrada y sólida de la Española.',
        visualArrows: [{ from: 'e8', to: 'g8', brush: 'yellow' }],
        visualSquares: [{ square: 'e7', brush: 'yellow' }],
      },
      10: {
        narracion:
          '6.Te1 defiende e4 de verdad, amenaza ya Axc6 + Cxe5 y despeja f1 para la futura ruta del caballo.',
        realThreat: 'Amenaza 7.Axc6 dxc6 8.Cxe5.',
        visualArrows: [
          { from: 'e1', to: 'e4', brush: 'green' },
          { from: 'f3', to: 'e5', brush: 'red' },
        ],
        visualSquares: [{ square: 'e5', brush: 'red' }],
      },
      11: {
        narracion:
          '6...b5 expulsa tu alfil para desactivar la amenaza sobre e5 a cambio de debilitar las casillas a5 y b6.',
        realThreat: 'Ataca al alfil blanco de a4.',
        visualArrows: [{ from: 'b5', to: 'a4', brush: 'red' }],
        visualSquares: [{ square: 'b5', brush: 'yellow' }],
      },
      12: {
        narracion:
          '7.Ab3 conserva el alfil español apuntando a f7 y controlando d5.',
        visualArrows: [
          { from: 'b3', to: 'f7', brush: 'red' },
          { from: 'b3', to: 'd5', brush: 'green' },
        ],
        visualSquares: [{ square: 'b3', brush: 'green' }],
      },
      13: {
        narracion:
          '7...d6 cierra el centro sosteniendo e5 y descartando el Gambito Marshall.',
        visualArrows: [{ from: 'd6', to: 'e5', brush: 'green' }],
        visualSquares: [{ square: 'e5', brush: 'green' }],
      },
      14: {
        narracion:
          '8.c3! prepara el centro d4-e4 y, ante todo, abre la casilla de escape c2 para que tu alfil de b3 jamás caiga en el Arca de Noé.',
        visualArrows: [
          { from: 'c3', to: 'd4', brush: 'green' },
          { from: 'b3', to: 'c2', brush: 'blue' },
        ],
        visualSquares: [
          { square: 'c2', brush: 'blue' },
          { square: 'd4', brush: 'green' },
        ],
        sidelines: [
          {
            id: 'sp-chig-noahs-ark',
            kind: 'trap_avoid',
            title: '¡El Arca de Noé! Por qué 8.d4?? sin 8.c3 encierra tu alfil de b3',
            deviator: 'w',
            triggerSan: 'd4',
            replacesMainPly: true,
            verdict: 'trampa',
            whyTempting:
              'Como ya tienes Te1, apetece golpear enseguida con d4 ahorrándote c3, pero sin c3 tu alfil de b3 no tiene salida hacia c2.',
            steps: [
              {
                san: 'Nxd4',
                explanation:
                  'Las Negras cambian en d4 para atraer a tu dama a d4 y ganar tiempos cerrando la jaula.',
                arrows: [{ from: 'c6', to: 'd4', brush: 'red' }],
                highlightSquares: [{ square: 'd4', brush: 'red' }],
              },
              {
                san: 'Nxd4',
                explanation:
                  'Recapturas el caballo, pero tras 9...exd4 tu peón de c sigue en c2 sin poder apoyar d4.',
                arrows: [{ from: 'f3', to: 'd4', brush: 'yellow' }],
                highlightSquares: [{ square: 'd4', brush: 'yellow' }],
              },
              {
                san: 'exd4',
                explanation:
                  'Si ahora recapturas 10.Dxd4?? llega 10...c5! 11.Dd5 Ae6 12.Dc6+ Ad7 13.Dd5 c4! encerrando para siempre a tu alfil de b3 en el Arca de Noé.',
                arrows: [
                  { from: 'c7', to: 'c5', brush: 'red' },
                  { from: 'c5', to: 'c4', brush: 'red' },
                ],
                highlightSquares: [{ square: 'b3', brush: 'red' }],
              },
            ],
            memoryRule: 'La ley sagrada de la Española: juega SIEMPRE c3 antes de d4 para que el alfil de b3 pueda escapar a c2.',
          },
        ],
      },
      15: {
        narracion:
          '8...O-O completa el desarrollo del rey negro y llega a la gran encrucijada de la Española Cerrada.',
        visualArrows: [{ from: 'e8', to: 'g8', brush: 'yellow' }],
        visualSquares: [{ square: 'g8', brush: 'yellow' }],
      },
      16: {
        narracion:
          '9.h3! profilaxis indispensable antes de d4: quita g4 al alfil de c8 para que la clavada ...Ag4 no desmonte tu centro d4-e4.',
        visualArrows: [{ from: 'h3', to: 'g4', brush: 'green' }],
        visualSquares: [{ square: 'g4', brush: 'green' }],
        sidelines: [
          {
            id: 'sp-chig-9d4-bg4',
            kind: 'trap_avoid',
            title: 'Evitar 9.d4?! sin h3 permitiendo la molesta clavada 9...Ag4',
            deviator: 'w',
            triggerSan: 'd4',
            replacesMainPly: true,
            verdict: 'imprecisa',
            whyTempting:
              'Como ya jugaste c3, parece que puedes ahorrar h3 y romper ya con d4, pero dejas libre g4.',
            steps: [
              {
                san: 'Bg4',
                explanation:
                  '¡Clavada directa al defensor de d4! Ahora el peón de d4 sufre enorme presión inmediata.',
                arrows: [
                  { from: 'g4', to: 'd1', brush: 'red' },
                  { from: 'c6', to: 'd4', brush: 'red' },
                ],
                highlightSquares: [
                  { square: 'f3', brush: 'red' },
                  { square: 'd4', brush: 'red' },
                ],
              },
              {
                san: 'd5',
                explanation:
                  'Si cierras para salvar d4, las Negras ganan contrajuego cómodo porque tu alfil de b3 queda algo pasivo.',
                arrows: [{ from: 'd4', to: 'd5', brush: 'yellow' }],
                highlightSquares: [{ square: 'c6', brush: 'yellow' }],
              },
              {
                san: 'Na5',
                explanation:
                  'El caballo echa a tu alfil y prepara ...c6 atacando la base de tu cadena con excelente posición negra.',
                arrows: [
                  { from: 'a5', to: 'b3', brush: 'red' },
                  { from: 'c7', to: 'c6', brush: 'yellow' },
                ],
                highlightSquares: [{ square: 'b3', brush: 'red' }],
              },
            ],
            memoryRule: 'En la Española cerrada juega 9.h3! antes de 10.d4! para eliminar la clavada ...Ag4.',
          },
        ],
      },
      17: {
        narracion:
          '9...Ca5 inicia la clásica Variante Chigorin: el caballo aparta a tu alfil de b3 para liberar inmediatamente el avance liberador ...c5.',
        realThreat: 'Ataca al alfil blanco de b3 y prepara 10...c5.',
        visualArrows: [
          { from: 'a5', to: 'b3', brush: 'red' },
          { from: 'c7', to: 'c5', brush: 'blue' },
        ],
        visualSquares: [
          { square: 'b3', brush: 'red' },
          { square: 'c5', brush: 'blue' },
        ],
      },
      18: {
        narracion:
          '10.Ac2 guarda el alfil español en la gran diagonal b1-h7 sosteniendo e4; en cuanto se abra el centro apuntará directo al rey negro.',
        visualArrows: [
          { from: 'c2', to: 'h7', brush: 'red' },
          { from: 'c2', to: 'e4', brush: 'green' },
        ],
        visualSquares: [{ square: 'c2', brush: 'green' }],
      },
      19: {
        narracion:
          '10...c5 golpea tu casilla d4 y gana espacio en el flanco de dama: es el alma del contrajuego Chigorin.',
        visualArrows: [{ from: 'c5', to: 'd4', brush: 'red' }],
        visualSquares: [{ square: 'd4', brush: 'red' }],
      },
      20: {
        narracion:
          '11.d4! ocupa por fin el centro ideal con todas tus piezas preparadas detrás y obliga a las Negras a sostener la tensión en e5.',
        realThreat: 'Presiona e5 y amenaza 12.d5 ganando espacio.',
        visualArrows: [
          { from: 'd4', to: 'e5', brush: 'red' },
          { from: 'd4', to: 'd5', brush: 'blue' },
        ],
        visualSquares: [
          { square: 'd4', brush: 'green' },
          { square: 'e5', brush: 'red' },
        ],
      },
      21: {
        narracion:
          '11...Dc7 defiende e5 por tercera vez, conecta torres y prepara disputar la columna c cuando se abra.',
        visualArrows: [{ from: 'c7', to: 'e5', brush: 'green' }],
        visualSquares: [{ square: 'c7', brush: 'yellow' }],
        sidelines: [
          {
            id: 'sp-chig-cxd4-alt',
            kind: 'rival_alt',
            title: 'Alternativa clásica: 11...cxd4 abriendo pronto la columna c',
            deviator: 'b',
            triggerSan: 'cxd4',
            replacesMainPly: true,
            verdict: 'buena',
            whyTempting:
              'Abrir la columna c permite a las Negras devolver su caballo de a5 a c6 y activar ...Tc8.',
            steps: [
              {
                san: 'cxd4',
                explanation:
                  'Recapturas conservando el centro ideal d4-e4 y abriendo el camino para tu caballo de dama.',
                arrows: [
                  { from: 'd4', to: 'e5', brush: 'green' },
                  { from: 'b1', to: 'c3', brush: 'blue' },
                ],
                highlightSquares: [
                  { square: 'd4', brush: 'green' },
                  { square: 'e4', brush: 'green' },
                ],
              },
              {
                san: 'Nc6',
                explanation:
                  'El caballo regresa al centro presionando sobre d4.',
                arrows: [{ from: 'c6', to: 'd4', brush: 'yellow' }],
                highlightSquares: [{ square: 'd4', brush: 'yellow' }],
              },
              {
                san: 'd5',
                explanation:
                  'Cierras el centro ganando espacio y desplazando al caballo negro a b4 mientras preparas Cbd2-f1-g3.',
                arrows: [{ from: 'd5', to: 'c6', brush: 'red' }],
                highlightSquares: [{ square: 'd5', brush: 'green' }],
              },
            ],
            memoryRule: 'Si la Chigorin cambia 11...cxd4 y vuelve ...Cc6, avanza 12.d5! para ganar espacio y dejar sin juego al caballo.',
          },
        ],
      },
      22: {
        narracion:
          '12.d5! cierra el centro cuando el caballo negro está apartado en a5: ganas espacio masivo y preparas tanto la ruta Cd2-f1-g3 como el control del flanco de dama.',
        visualArrows: [
          { from: 'd5', to: 'c6', brush: 'green' },
          { from: 'b1', to: 'd2', brush: 'blue' },
        ],
        visualSquares: [
          { square: 'd5', brush: 'green' },
          { square: 'a5', brush: 'red' },
        ],
        zoneSquares: [
          { square: 'd5', tone: 'green' },
          { square: 'e4', tone: 'green' },
          { square: 'a5', tone: 'red' },
        ],
      },
      23: {
        narracion:
          '12...Rh8 despeja g8 para la torre y prepara un eventual contrajuego en el flanco de rey con ...g6 y ...f5.',
        visualArrows: [
          { from: 'g7', to: 'g6', brush: 'yellow' },
          { from: 'f7', to: 'f5', brush: 'red' },
        ],
        visualSquares: [{ square: 'f5', brush: 'red' }],
      },
      24: {
        narracion:
          '13.b3! jugada posicional fina que cierra definitivamente la casilla c4 al caballo varado de a5 y prepara Cbd2-f1-g3.',
        visualArrows: [
          { from: 'b3', to: 'c4', brush: 'green' },
          { from: 'b1', to: 'd2', brush: 'blue' },
        ],
        visualSquares: [
          { square: 'c4', brush: 'green' },
          { square: 'a5', brush: 'red' },
        ],
      },
      25: {
        narracion:
          '13...g6 frena el salto Cf5 y prepara ...Cg7/...f5; las Blancas mantienen clara ventaja de espacio (+0.99) y lanzan Cbd2-f1-g3 y g4/Ah6.',
        visualArrows: [
          { from: 'b1', to: 'd2', brush: 'green' },
          { from: 'd2', to: 'f1', brush: 'green' },
          { from: 'f1', to: 'g3', brush: 'green' },
        ],
        visualSquares: [{ square: 'g3', brush: 'green' }],
      },
    },
    planVisuals: {
      structureHighlights: [
        { square: 'd5', brush: 'green' },
        { square: 'e4', brush: 'green' },
        { square: 'a5', brush: 'red' },
        { square: 'c4', brush: 'green' },
      ],
      structureZones: [
        { square: 'd5', tone: 'green' },
        { square: 'c4', tone: 'green' },
        { square: 'a5', tone: 'red' },
      ],
      structureArrows: [
        { from: 'b1', to: 'd2', brush: 'green' },
        { from: 'd2', to: 'f1', brush: 'green' },
        { from: 'f1', to: 'g3', brush: 'green' },
      ],
      whiteArrows: [
        { from: 'b1', to: 'd2', brush: 'green' },
        { from: 'd2', to: 'f1', brush: 'green' },
        { from: 'f1', to: 'g3', brush: 'green' },
        { from: 'c1', to: 'h6', brush: 'red' },
      ],
      whiteHighlights: [
        { square: 'c4', brush: 'green' },
        { square: 'a5', brush: 'red' },
      ],
      whiteZones: [
        { square: 'c4', tone: 'green' },
        { square: 'g3', tone: 'green' },
      ],
      blackArrows: [
        { from: 'f6', to: 'g8', brush: 'yellow' },
        { from: 'f7', to: 'f5', brush: 'red' },
      ],
      blackHighlights: [{ square: 'f5', brush: 'red' }],
      blackZones: [{ square: 'f5', tone: 'red' }],
      linkedPawnStructureLabel: 'Chigorin cerrada (d5-e4 vs d6-e5-c5) con caballo negro fuera de juego en a5',
      rememberSummary:
        'Contra la Chigorin recuerda: c3 antes de d4 (¡Arca de Noé!), h3 antes de d4 (¡evita ...Ag4!), cierra con d5 + b3 encerrando al caballo de a5.',
    },
  },

  'sp-closed-breyer': {
    plies: {
      3: {
        narracion:
          '2...Cc6 defiende e5 de forma clásica.',
        visualArrows: [{ from: 'c6', to: 'e5', brush: 'green' }],
        visualSquares: [{ square: 'e5', brush: 'green' }],
      },
      4: {
        narracion:
          '3.Ab5 acosa al defensor del centro negro.',
        visualArrows: [{ from: 'b5', to: 'c6', brush: 'red' }],
        visualSquares: [{ square: 'c6', brush: 'red' }],
      },
      5: {
        narracion:
          '3...a6 obliga a definir la posición del alfil.',
        visualArrows: [{ from: 'a6', to: 'b5', brush: 'red' }],
        visualSquares: [{ square: 'b5', brush: 'red' }],
      },
      6: {
        narracion:
          '4.Aa4 conserva el alfil español y la presión sobre c6.',
        visualArrows: [{ from: 'a4', to: 'c6', brush: 'green' }],
        visualSquares: [{ square: 'a4', brush: 'green' }],
      },
      7: {
        narracion:
          '4...Cf6 desarrolla atacando e4.',
        realThreat: 'Ataca el peón de e4.',
        visualArrows: [{ from: 'f6', to: 'e4', brush: 'red' }],
        visualSquares: [{ square: 'e4', brush: 'red' }],
      },
      8: {
        narracion:
          '5.O-O pone a salvo al rey y prepara Te1.',
        visualArrows: [{ from: 'f1', to: 'e1', brush: 'blue' }],
        visualSquares: [{ square: 'e1', brush: 'blue' }],
      },
      9: {
        narracion:
          '5...Ae7 opta por la sólida estructura cerrada.',
        visualArrows: [{ from: 'e8', to: 'g8', brush: 'yellow' }],
        visualSquares: [{ square: 'e7', brush: 'yellow' }],
      },
      10: {
        narracion:
          '6.Te1 protege e4 de verdad, amenaza e5 y despeja f1.',
        realThreat: 'Amenaza 7.Axc6 dxc6 8.Cxe5.',
        visualArrows: [{ from: 'e1', to: 'e4', brush: 'green' }],
        visualSquares: [{ square: 'e4', brush: 'green' }],
      },
      11: {
        narracion:
          '6...b5 expulsa al alfil de a4 ganando espacio lateral.',
        realThreat: 'Ataca al alfil blanco de a4.',
        visualArrows: [{ from: 'b5', to: 'a4', brush: 'red' }],
        visualSquares: [{ square: 'b5', brush: 'yellow' }],
      },
      12: {
        narracion:
          '7.Ab3 mantiene al alfil español en la diagonal de f7.',
        visualArrows: [{ from: 'b3', to: 'f7', brush: 'red' }],
        visualSquares: [{ square: 'b3', brush: 'green' }],
      },
      13: {
        narracion:
          '7...d6 sostiene e5 y cierra el centro.',
        visualArrows: [{ from: 'd6', to: 'e5', brush: 'green' }],
        visualSquares: [{ square: 'e5', brush: 'green' }],
      },
      14: {
        narracion:
          '8.c3 prepara d4 y asegura la retirada Ac2 contra el Arca de Noé.',
        visualArrows: [
          { from: 'c3', to: 'd4', brush: 'green' },
          { from: 'b3', to: 'c2', brush: 'blue' },
        ],
        visualSquares: [{ square: 'c2', brush: 'blue' }],
      },
      15: {
        narracion:
          '8...O-O asegura al rey negro antes de iniciar el reciclaje Breyer.',
        visualArrows: [{ from: 'e8', to: 'g8', brush: 'yellow' }],
        visualSquares: [{ square: 'g8', brush: 'yellow' }],
      },
      16: {
        narracion:
          '9.h3 impide ...Ag4 antes de lanzar la ruptura central d4.',
        visualArrows: [{ from: 'h3', to: 'g4', brush: 'green' }],
        visualSquares: [{ square: 'g4', brush: 'green' }],
      },
      17: {
        narracion:
          '9...Cb8! es la célebre maniobra Breyer: el caballo regresa a casa para ir a d7, despejando la columna c para ...c5 y la gran diagonal para ...Ab7.',
        visualArrows: [
          { from: 'b8', to: 'd7', brush: 'blue' },
          { from: 'c8', to: 'b7', brush: 'yellow' },
          { from: 'c7', to: 'c5', brush: 'yellow' },
        ],
        visualSquares: [
          { square: 'd7', brush: 'blue' },
          { square: 'b7', brush: 'yellow' },
        ],
      },
      18: {
        narracion:
          '10.d4! aprovecha el ritmo pausado del reciclaje negro para ocupar inmediatamente el centro con tus dos peones.',
        realThreat: 'Presiona e5 y amenaza ganar espacio central.',
        visualArrows: [
          { from: 'd4', to: 'e5', brush: 'red' },
          { from: 'd4', to: 'd5', brush: 'blue' },
        ],
        visualSquares: [
          { square: 'd4', brush: 'green' },
          { square: 'e4', brush: 'green' },
        ],
      },
      19: {
        narracion:
          '10...Cbd7 completa el viaje Breyer: ahora el caballo defiende e5, apoya ...c5 y no estorba al alfil de c8.',
        visualArrows: [
          { from: 'd7', to: 'e5', brush: 'green' },
          { from: 'c7', to: 'c5', brush: 'blue' },
        ],
        visualSquares: [{ square: 'd7', brush: 'yellow' }],
        sidelines: [
          {
            id: 'sp-bre-exd4-early',
            kind: 'trap_punish',
            title: 'Castigar 10...exd4? antes de sacar Cb8-d7 tomando el centro',
            deviator: 'b',
            triggerSan: 'exd4',
            replacesMainPly: true,
            verdict: 'imprecisa',
            whyTempting:
              'Abrir el centro parece aliviar la presión, pero con el caballo negro aún dormido en b8 cede un centro ideal blanco.',
            steps: [
              {
                san: 'cxd4',
                explanation:
                  'Construyes el centro soñado d4-e4 y liberas la casilla c3 para tu caballo de dama.',
                arrows: [
                  { from: 'b1', to: 'c3', brush: 'blue' },
                  { from: 'd4', to: 'd5', brush: 'green' },
                ],
                highlightSquares: [
                  { square: 'd4', brush: 'green' },
                  { square: 'e4', brush: 'green' },
                ],
              },
              {
                san: 'Bb7',
                explanation:
                  'Las Negras intentan presionar e4, pero les falta coordinación en el desarrollo.',
                arrows: [{ from: 'b7', to: 'e4', brush: 'yellow' }],
                highlightSquares: [{ square: 'e4', brush: 'yellow' }],
              },
              {
                san: 'Nc3',
                explanation:
                  'Defiendes e4 desarrollándote con ventaja clara de espacio y amenaza de e5 o Af4.',
                arrows: [{ from: 'c3', to: 'd5', brush: 'green' }],
                highlightSquares: [{ square: 'c3', brush: 'green' }],
              },
            ],
            memoryRule: 'Si contra 10.d4 la Breyer cede el centro con 10...exd4?, recaptura cxd4 y saca el caballo por c3 con ventaja limpia.',
          },
        ],
      },
      20: {
        narracion:
          '11.Cbd2 inicia la ruta clásica Cd2-f1-g3 porque el peón ocupa c3; desde d2 también sobreprotege e4.',
        visualArrows: [
          { from: 'd2', to: 'f1', brush: 'green' },
          { from: 'f1', to: 'g3', brush: 'blue' },
        ],
        visualSquares: [{ square: 'f1', brush: 'blue' }],
      },
      21: {
        narracion:
          '11...Ab7 activa por fin la mejor pieza negra sobre la gran diagonal a8-h1 presionando e4.',
        visualArrows: [{ from: 'b7', to: 'e4', brush: 'red' }],
        visualSquares: [
          { square: 'b7', brush: 'yellow' },
          { square: 'e4', brush: 'red' },
        ],
      },
      22: {
        narracion:
          '12.Ac2! retirada profiláctica magistral: el alfil refuerza e4 contra ...Ab7 y apunta ya hacia h7 por la diagonal b1-h7.',
        visualArrows: [
          { from: 'c2', to: 'e4', brush: 'green' },
          { from: 'c2', to: 'h7', brush: 'red' },
        ],
        visualSquares: [
          { square: 'c2', brush: 'green' },
          { square: 'h7', brush: 'red' },
        ],
      },
      23: {
        narracion:
          '12...Te8 coloca la torre detrás de e5 preparando ...Af8 y futuras rupturas centrales.',
        visualArrows: [
          { from: 'e8', to: 'e5', brush: 'green' },
          { from: 'e7', to: 'f8', brush: 'blue' },
        ],
        visualSquares: [{ square: 'e8', brush: 'yellow' }],
      },
      24: {
        narracion:
          '13.Cf1 avanza a la segunda estación del viaje del caballo (f1-g3 o e3) y despeja la salida del alfil de c1 sin comprometer el centro.',
        visualArrows: [
          { from: 'f1', to: 'g3', brush: 'green' },
          { from: 'c1', to: 'e3', brush: 'blue' },
        ],
        visualSquares: [{ square: 'g3', brush: 'green' }],
        sidelines: [
          {
            id: 'sp-bre-premature-d5',
            kind: 'trap_avoid',
            title: 'Evitar 13.d5? prematuro encerrando tu propio alfil de c2',
            deviator: 'w',
            triggerSan: 'd5',
            replacesMainPly: true,
            verdict: 'imprecisa',
            whyTempting:
              'Empujar d5 parece ganar espacio de inmediato, pero sin piezas en g3/f5 deja al negro romper tranquilamente la cadena con ...c6.',
            steps: [
              {
                san: 'c6',
                explanation:
                  'Las Negras golpean de inmediato la cabeza de tu cadena de peones antes de que tu caballo llegue al flanco de rey.',
                arrows: [{ from: 'c6', to: 'd5', brush: 'red' }],
                highlightSquares: [{ square: 'd5', brush: 'red' }],
              },
              {
                san: 'dxc6',
                explanation:
                  'Si capturas para no perder d5, liberas por completo la gran diagonal al alfil negro de b7.',
                arrows: [{ from: 'b7', to: 'c6', brush: 'yellow' }],
                highlightSquares: [{ square: 'c6', brush: 'yellow' }],
              },
              {
                san: 'Bxc6',
                explanation:
                  'El alfil de c6 y la futura ...d5 dan a las Negras total comodidad e igualdad sin esfuerzo.',
                arrows: [{ from: 'c6', to: 'e4', brush: 'red' }],
                highlightSquares: [{ square: 'c6', brush: 'yellow' }],
              },
            ],
            memoryRule: 'En la Breyer mantén la tensión en d4 mientras completas Cf1-g3; cerrar con d5 demasiado pronto invita a ...c6.',
          },
        ],
      },
      25: {
        narracion:
          '13...d5! es un golpe central enérgico aprovechando la tensión en e4; tras 14.Cxe5 o 14.dxe5 las Blancas conservan ligera ventaja (+0.40) con piezas mejor coordinadas.',
        realThreat: 'Cuestiona inmediatamente el centro blanco en e4.',
        visualArrows: [
          { from: 'd5', to: 'e4', brush: 'red' },
          { from: 'f3', to: 'e5', brush: 'green' },
        ],
        visualSquares: [{ square: 'd5', brush: 'red' }],
        sidelines: [
          {
            id: 'sp-bre-bf8-classic',
            kind: 'rival_alt',
            title: 'Línea clásica Breyer: 13...Af8 preparando ...g6 y ...Ag7',
            deviator: 'b',
            triggerSan: 'Bf8',
            replacesMainPly: true,
            verdict: 'buena',
            whyTempting:
              'La jugada más frecuente de la Breyer clásica: despeja la columna e, blinda g7 y prepara el fianchetto defensivo.',
            steps: [
              {
                san: 'Ng3',
                explanation:
                  'Completas la maniobra estrella española: el caballo vigila f5 y h5 desde su casilla soñada.',
                arrows: [{ from: 'g3', to: 'f5', brush: 'green' }],
                highlightSquares: [{ square: 'g3', brush: 'green' }],
              },
              {
                san: 'g6',
                explanation:
                  'Las Negras quitan la casilla f5 a tu caballo y preparan ...Ag7.',
                arrows: [{ from: 'f8', to: 'g7', brush: 'yellow' }],
                highlightSquares: [{ square: 'f5', brush: 'yellow' }],
              },
              {
                san: 'a4',
                explanation:
                  'Presionas el flanco de dama negro mientras mantienes intacta la tensión central d4/e4.',
                arrows: [{ from: 'a4', to: 'b5', brush: 'red' }],
                highlightSquares: [{ square: 'b5', brush: 'red' }],
              },
            ],
            memoryRule: 'Contra la Breyer clásica (13...Af8), completa 14.Cg3 y abre presión en el ala de dama con 15.a4.',
          },
        ],
      },
    },
    planVisuals: {
      structureHighlights: [
        { square: 'd4', brush: 'green' },
        { square: 'e4', brush: 'green' },
        { square: 'd5', brush: 'red' },
        { square: 'e5', brush: 'yellow' },
      ],
      structureZones: [
        { square: 'd4', tone: 'green' },
        { square: 'e4', tone: 'green' },
        { square: 'd5', tone: 'red' },
      ],
      structureArrows: [
        { from: 'f3', to: 'e5', brush: 'green' },
        { from: 'f1', to: 'g3', brush: 'blue' },
      ],
      whiteArrows: [
        { from: 'f3', to: 'e5', brush: 'green' },
        { from: 'f1', to: 'g3', brush: 'green' },
        { from: 'c2', to: 'h7', brush: 'red' },
      ],
      whiteHighlights: [
        { square: 'e5', brush: 'green' },
        { square: 'g3', brush: 'green' },
      ],
      whiteZones: [
        { square: 'e5', tone: 'green' },
        { square: 'g3', tone: 'green' },
      ],
      blackArrows: [
        { from: 'd5', to: 'e4', brush: 'red' },
        { from: 'c7', to: 'c5', brush: 'yellow' },
      ],
      blackHighlights: [{ square: 'e4', brush: 'red' }],
      blackZones: [{ square: 'c5', tone: 'yellow' }],
      linkedPawnStructureLabel: 'Breyer española: tensión central viva (d4-e4 vs d5-e5) y maniobra Cf1-g3',
      rememberSummary:
        'Contra la Breyer (9...Cb8-d7) monta la foto completa: d4, Cbd2, Ac2 y Cf1-g3 sin cerrar prematuramente con d5.',
    },
  },

  'sp-closed-zaitsev': {
    plies: {
      3: {
        narracion:
          '2...Cc6 defiende e5 de forma clásica.',
        visualArrows: [{ from: 'c6', to: 'e5', brush: 'green' }],
        visualSquares: [{ square: 'e5', brush: 'green' }],
      },
      4: {
        narracion:
          '3.Ab5 acosa al defensor del centro negro.',
        visualArrows: [{ from: 'b5', to: 'c6', brush: 'red' }],
        visualSquares: [{ square: 'c6', brush: 'red' }],
      },
      5: {
        narracion:
          '3...a6 obliga a definir la posición del alfil.',
        visualArrows: [{ from: 'a6', to: 'b5', brush: 'red' }],
        visualSquares: [{ square: 'b5', brush: 'red' }],
      },
      6: {
        narracion:
          '4.Aa4 mantiene la presión indirecta sobre c6.',
        visualArrows: [{ from: 'a4', to: 'c6', brush: 'green' }],
        visualSquares: [{ square: 'a4', brush: 'green' }],
      },
      7: {
        narracion:
          '4...Cf6 desarrolla atacando e4.',
        realThreat: 'Ataca el peón de e4.',
        visualArrows: [{ from: 'f6', to: 'e4', brush: 'red' }],
        visualSquares: [{ square: 'e4', brush: 'red' }],
      },
      8: {
        narracion:
          '5.O-O despeja la columna e para Te1.',
        visualArrows: [{ from: 'f1', to: 'e1', brush: 'blue' }],
        visualSquares: [{ square: 'e1', brush: 'blue' }],
      },
      9: {
        narracion:
          '5...Ae7 opta por la Española Cerrada.',
        visualArrows: [{ from: 'e8', to: 'g8', brush: 'yellow' }],
        visualSquares: [{ square: 'e7', brush: 'yellow' }],
      },
      10: {
        narracion:
          '6.Te1 protege e4 de verdad y amenaza ganar en e5.',
        realThreat: 'Amenaza 7.Axc6 dxc6 8.Cxe5.',
        visualArrows: [{ from: 'e1', to: 'e4', brush: 'green' }],
        visualSquares: [{ square: 'e4', brush: 'green' }],
      },
      11: {
        narracion:
          '6...b5 expulsa al alfil español ganando espacio lateral.',
        realThreat: 'Ataca al alfil blanco de a4.',
        visualArrows: [{ from: 'b5', to: 'a4', brush: 'red' }],
        visualSquares: [{ square: 'b5', brush: 'yellow' }],
      },
      12: {
        narracion:
          '7.Ab3 mantiene al alfil en su mejor diagonal hacia f7.',
        visualArrows: [{ from: 'b3', to: 'f7', brush: 'red' }],
        visualSquares: [{ square: 'b3', brush: 'green' }],
      },
      13: {
        narracion:
          '7...d6 cierra el centro sosteniendo e5.',
        visualArrows: [{ from: 'd6', to: 'e5', brush: 'green' }],
        visualSquares: [{ square: 'e5', brush: 'green' }],
      },
      14: {
        narracion:
          '8.c3 prepara d4 y asegura Ac2.',
        visualArrows: [
          { from: 'c3', to: 'd4', brush: 'green' },
          { from: 'b3', to: 'c2', brush: 'blue' },
        ],
        visualSquares: [{ square: 'c2', brush: 'blue' }],
      },
      15: {
        narracion:
          '8...O-O asegura al rey negro antes de lanzar el sistema Zaitsev.',
        visualArrows: [{ from: 'e8', to: 'g8', brush: 'yellow' }],
        visualSquares: [{ square: 'g8', brush: 'yellow' }],
      },
      16: {
        narracion:
          '9.h3 impide ...Ag4 antes de abrir la lucha central.',
        visualArrows: [{ from: 'h3', to: 'g4', brush: 'green' }],
        visualSquares: [{ square: 'g4', brush: 'green' }],
      },
      17: {
        narracion:
          '9...Ab7 es el Sistema Zaitsev de Anatoly Karpov: sin perder tiempos moviendo el caballo de c6, el alfil sale directo a presionar e4.',
        visualArrows: [{ from: 'b7', to: 'e4', brush: 'red' }],
        visualSquares: [
          { square: 'b7', brush: 'yellow' },
          { square: 'e4', brush: 'red' },
        ],
      },
      18: {
        narracion:
          '10.d4! golpea el centro aprovechando que todas tus piezas están listas para sostener e4 y presionar e5.',
        visualArrows: [
          { from: 'd4', to: 'e5', brush: 'red' },
          { from: 'd4', to: 'd5', brush: 'blue' },
        ],
        visualSquares: [
          { square: 'd4', brush: 'green' },
          { square: 'e4', brush: 'green' },
        ],
      },
      19: {
        narracion:
          '10...Te8! es la clave dinámica de Karpov: al mover la torre de f8 libera la casilla f8 para el alfil y sobreprotege e5 (ojo: f7 queda ahora solo con el rey).',
        visualArrows: [
          { from: 'e8', to: 'e5', brush: 'green' },
          { from: 'e7', to: 'f8', brush: 'blue' },
        ],
        visualSquares: [
          { square: 'e8', brush: 'yellow' },
          { square: 'f7', brush: 'red' },
        ],
        sidelines: [
          {
            id: 'sp-zai-exd4-early',
            kind: 'trap_punish',
            title: 'Castigar 10...exd4? prematuro antes de ...Te8-Af8',
            deviator: 'b',
            triggerSan: 'exd4',
            replacesMainPly: true,
            verdict: 'imprecisa',
            whyTempting:
              'Abrir la columna e parece activar al alfil de b7, pero regala el centro d4-e4 y la casilla c3 al caballo blanco.',
            steps: [
              {
                san: 'cxd4',
                explanation:
                  'Mantienes un centro de dos peones formidable y despejas c3 para el caballo.',
                arrows: [{ from: 'b1', to: 'c3', brush: 'blue' }],
                highlightSquares: [
                  { square: 'd4', brush: 'green' },
                  { square: 'e4', brush: 'green' },
                ],
              },
              {
                san: 'Re8',
                explanation:
                  'Las Negras traen la torre tarde, cuando ya puedes defender e4 desarrollando activamente.',
                arrows: [{ from: 'e8', to: 'e4', brush: 'yellow' }],
                highlightSquares: [{ square: 'e4', brush: 'yellow' }],
              },
              {
                san: 'Nc3',
                explanation:
                  'Desarrollas sosteniendo e4 con ventaja de espacio y piezas mucho más activas.',
                arrows: [{ from: 'c3', to: 'd5', brush: 'green' }],
                highlightSquares: [{ square: 'c3', brush: 'green' }],
              },
            ],
            memoryRule: 'Si la Zaitsev cambia 10...exd4? demasiado pronto, recaptura cxd4 y desarrolla Cc3 con ventaja central clara.',
          },
        ],
      },
      20: {
        narracion:
          '11.Cbd2 sostiene e4 contra la presión creciente de ...Ab7 y ...Cf6, y prepara abrir el flanco de dama o completar la ruta española.',
        visualArrows: [
          { from: 'd2', to: 'e4', brush: 'green' },
          { from: 'a2', to: 'a4', brush: 'blue' },
        ],
        visualSquares: [{ square: 'e4', brush: 'green' }],
      },
      21: {
        narracion:
          '11...Af8! completa el esquema de Karpov: despeja la columna e de forma que la torre de e8, el alfil de b7 y el caballo de f6 presionan todos sobre e4.',
        realThreat: 'Prepara 12...exd4 13.cxd4 y presión intensa sobre e4 y d4.',
        visualArrows: [
          { from: 'e8', to: 'e4', brush: 'red' },
          { from: 'b7', to: 'e4', brush: 'red' },
        ],
        visualSquares: [{ square: 'e4', brush: 'red' }],
      },
      22: {
        narracion:
          '12.a4! es la receta moderna contra la Zaitsev: ¡NO juegues 12.Cf1? colgando e4! Primero atacas el flanco de dama negro aprovechando que el caballo sigue en c6 y aún sostienes e4 con Cd2.',
        realThreat: 'Presiona b5 y prepara abrir la columna a para la torre de a1.',
        visualArrows: [
          { from: 'a4', to: 'b5', brush: 'red' },
          { from: 'd2', to: 'e4', brush: 'green' },
        ],
        visualSquares: [
          { square: 'a4', brush: 'green' },
          { square: 'b5', brush: 'red' },
        ],
        sidelines: [
          {
            id: 'sp-zai-nf1-blunder',
            kind: 'trap_avoid',
            title: '¡Trampa táctica de la Zaitsev! 12.Cf1? en piloto automático cuelga e4',
            deviator: 'w',
            triggerSan: 'Nf1',
            replacesMainPly: true,
            verdict: 'trampa',
            whyTempting:
              'Jugar Cd2-f1-g3 es tan automático en la Española que muchos olvidan que al mover el caballo de d2 dejan el peón de e4 con un defensor menos.',
            steps: [
              {
                san: 'exd4',
                explanation:
                  'Las Negras despejan de golpe la columna e y la diagonal del alfil de b7 sobre tu peón de e4.',
                arrows: [
                  { from: 'e8', to: 'e4', brush: 'red' },
                  { from: 'b7', to: 'e4', brush: 'red' },
                ],
                highlightSquares: [{ square: 'e4', brush: 'red' }],
              },
              {
                san: 'cxd4',
                explanation:
                  'Recapturas en d4, pero tu peón de e4 solo tiene a la torre de e1 defendiéndolo frente a caballo, alfil y torre negra.',
                arrows: [{ from: 'e1', to: 'e4', brush: 'yellow' }],
                highlightSquares: [{ square: 'e4', brush: 'red' }],
              },
              {
                san: 'Nxe4',
                explanation:
                  '¡Cae el peón central de e4 limpio! (Si 14.Txe4 Txe4, las Negras ganan calidad y peón). En la Zaitsev hay que cuidar e4 antes de jugar Cf1.',
                arrows: [{ from: 'f6', to: 'e4', brush: 'red' }],
                highlightSquares: [{ square: 'e4', brush: 'red' }],
              },
            ],
            memoryRule: 'En la Zaitsev tras 11...Af8, jamás juegues 12.Cf1? en piloto automático: suelta e4 y cae ante ...exd4 y ...Cxe4!.',
          },
        ],
      },
      23: {
        narracion:
          '12...exd4 cede el centro buscando actividad inmediata con ...Cb4 y presión sobre e4.',
        visualArrows: [
          { from: 'e5', to: 'd4', brush: 'yellow' },
          { from: 'c6', to: 'b4', brush: 'yellow' },
        ],
        visualSquares: [{ square: 'd4', brush: 'yellow' }],
        sidelines: [
          {
            id: 'sp-zai-h6-karpov',
            kind: 'rival_alt',
            title: 'Desvío de Campeonato Mundial: 12...h6 (Karpov) frenando Cg5',
            deviator: 'b',
            triggerSan: 'h6',
            replacesMainPly: true,
            verdict: 'buena',
            whyTempting:
              'Antes de definir el centro, Karpov siempre quitaba g5 para anular el truco táctico Cg5 sobre f7.',
            steps: [
              {
                san: 'Bc2',
                explanation:
                  'Refuerzas e4 con el alfil para ahora SÍ poder liberar al caballo de d2 hacia f1-g3.',
                arrows: [
                  { from: 'c2', to: 'e4', brush: 'green' },
                  { from: 'd2', to: 'f1', brush: 'blue' },
                ],
                highlightSquares: [{ square: 'c2', brush: 'green' }],
              },
              {
                san: 'exd4',
                explanation:
                  'Las Negras abren la columna e para llevar el caballo a b4 atacando tu alfil de c2.',
                arrows: [{ from: 'c6', to: 'b4', brush: 'yellow' }],
                highlightSquares: [{ square: 'b4', brush: 'yellow' }],
              },
              {
                san: 'cxd4',
                explanation:
                  'Quedas con centro ideal d4-e4 (ante ...Cb4 salvas el alfil en b1) y rica lucha de élite.',
                arrows: [{ from: 'c2', to: 'b1', brush: 'blue' }],
                highlightSquares: [
                  { square: 'd4', brush: 'green' },
                  { square: 'e4', brush: 'green' },
                ],
              },
            ],
            memoryRule: 'Si la Zaitsev juega 12...h6, protege primero e4 con 13.Ac2 antes de seguir con Cf1-g3.',
          },
        ],
      },
      24: {
        narracion:
          '13.cxd4 reconstruye el centro d4-e4 abriendo la columna c y manteniendo presión tanto en b5 como sobre f7.',
        visualArrows: [
          { from: 'a4', to: 'b5', brush: 'red' },
          { from: 'b3', to: 'f7', brush: 'red' },
        ],
        visualSquares: [
          { square: 'd4', brush: 'green' },
          { square: 'e4', brush: 'green' },
        ],
      },
      25: {
        narracion:
          '13...h6 previene Cg5; las Blancas conservan ligera ventaja (+0.37) con centro fuerte, presión en la columna a y planes como Ac2/axb5.',
        visualArrows: [
          { from: 'a4', to: 'b5', brush: 'green' },
          { from: 'b3', to: 'c2', brush: 'blue' },
        ],
        visualSquares: [{ square: 'b5', brush: 'red' }],
      },
    },
    planVisuals: {
      structureHighlights: [
        { square: 'd4', brush: 'green' },
        { square: 'e4', brush: 'green' },
        { square: 'a4', brush: 'green' },
        { square: 'b5', brush: 'red' },
      ],
      structureZones: [
        { square: 'd4', tone: 'green' },
        { square: 'e4', tone: 'green' },
        { square: 'b5', tone: 'red' },
      ],
      structureArrows: [
        { from: 'a4', to: 'b5', brush: 'red' },
        { from: 'd4', to: 'd5', brush: 'blue' },
      ],
      whiteArrows: [
        { from: 'a4', to: 'b5', brush: 'green' },
        { from: 'b3', to: 'c2', brush: 'blue' },
        { from: 'd4', to: 'd5', brush: 'blue' },
      ],
      whiteHighlights: [
        { square: 'b5', brush: 'red' },
        { square: 'd4', brush: 'green' },
      ],
      whiteZones: [
        { square: 'd4', tone: 'green' },
        { square: 'e4', tone: 'green' },
      ],
      blackArrows: [
        { from: 'c6', to: 'b4', brush: 'yellow' },
        { from: 'd6', to: 'd5', brush: 'red' },
      ],
      blackHighlights: [
        { square: 'b4', brush: 'yellow' },
        { square: 'e4', brush: 'red' },
      ],
      blackZones: [{ square: 'e4', tone: 'red' }],
      linkedPawnStructureLabel: 'Zaitsev: centro blanco d4-e4 y ataque lateral a4 contra la presión negra en e4',
      rememberSummary:
        'Contra la Zaitsev (9...Ab7, 10...Te8, 11...Af8) vigila siempre el peón de e4 (¡nunca 12.Cf1? colgándolo!) y golpea el ala de dama con 12.a4!.',
    },
  },

  'sp-open-defense': {
    plies: {
      3: {
        narracion:
          '2...Cc6 defiende e5 de forma clásica.',
        visualArrows: [{ from: 'c6', to: 'e5', brush: 'green' }],
        visualSquares: [{ square: 'e5', brush: 'green' }],
      },
      4: {
        narracion:
          '3.Ab5 acosa al defensor del centro negro.',
        visualArrows: [{ from: 'b5', to: 'c6', brush: 'red' }],
        visualSquares: [{ square: 'c6', brush: 'red' }],
      },
      5: {
        narracion:
          '3...a6 pregunta al alfil español.',
        visualArrows: [{ from: 'a6', to: 'b5', brush: 'red' }],
        visualSquares: [{ square: 'b5', brush: 'red' }],
      },
      6: {
        narracion:
          '4.Aa4 mantiene la presión indirecta sobre c6.',
        visualArrows: [{ from: 'a4', to: 'c6', brush: 'green' }],
        visualSquares: [{ square: 'a4', brush: 'green' }],
      },
      7: {
        narracion:
          '4...Cf6 desarrolla atacando e4.',
        realThreat: 'Ataca el peón de e4.',
        visualArrows: [{ from: 'f6', to: 'e4', brush: 'red' }],
        visualSquares: [{ square: 'e4', brush: 'red' }],
      },
      8: {
        narracion:
          '5.O-O deja el peón de e4 cebado preparando abrir el centro si el negro lo acepta.',
        visualArrows: [{ from: 'd2', to: 'd4', brush: 'blue' }],
        visualSquares: [{ square: 'e4', brush: 'yellow' }],
      },
      9: {
        narracion:
          '5...Cxe4! entra en la Defensa Abierta de la Española: las Negras toman e4 buscando actividad libre de piezas en lugar de aguantar la tortura cerrada.',
        visualArrows: [{ from: 'f6', to: 'e4', brush: 'yellow' }],
        visualSquares: [{ square: 'e4', brush: 'red' }],
      },
      10: {
        narracion:
          '6.d4! es el golpe correcto y enérgico: abres el centro de inmediato atacando e5 y preparando recuperar el peón con ventaja de espacio y desarrollo.',
        realThreat: 'Amenaza 7.Te1 o 7.dxe5 con iniciativa en el centro.',
        visualArrows: [
          { from: 'd4', to: 'e5', brush: 'red' },
          { from: 'f1', to: 'e1', brush: 'blue' },
        ],
        visualSquares: [{ square: 'e5', brush: 'red' }],
        sidelines: [
          {
            id: 'sp-open-re1-early',
            kind: 'trap_avoid',
            title: 'Evitar 6.Te1?! antes de d4 porque 6...Cc5! caza tu alfil español',
            deviator: 'w',
            triggerSan: 'Re1',
            replacesMainPly: true,
            verdict: 'imprecisa',
            whyTempting:
              'Clavar al caballo de e4 de inmediato con 6.Te1 parece ganar rápido, pero olvida que el caballo puede saltar atacando tu alfil de a4.',
            steps: [
              {
                san: 'Nc5',
                explanation:
                  '¡Salto liberador! El caballo escapa de la columna e atacando a tu precioso alfil español de a4.',
                arrows: [{ from: 'c5', to: 'a4', brush: 'red' }],
                highlightSquares: [{ square: 'a4', brush: 'red' }],
              },
              {
                san: 'Bxc6',
                explanation:
                  'Te ves forzado a entregar el alfil español antes de haber abierto el centro con d4.',
                arrows: [{ from: 'a4', to: 'c6', brush: 'yellow' }],
                highlightSquares: [{ square: 'c6', brush: 'yellow' }],
              },
              {
                san: 'dxc6',
                explanation:
                  'Tras 8.Cxe5 Ae7 las Negras tienen pareja de alfiles, desarrollo fácil e igualdad completa.',
                arrows: [{ from: 'd7', to: 'c6', brush: 'green' }],
                highlightSquares: [{ square: 'e7', brush: 'yellow' }],
              },
            ],
            memoryRule: 'Contra 5...Cxe4 juega SIEMPRE 6.d4! primero (y nunca 6.Te1?! permitiendo 6...Cc5!).',
          },
        ],
      },
      11: {
        narracion:
          '6...b5 es imprescindible para echar el alfil de a4 y quitar la clavada antes de defender el centro con ...d5.',
        realThreat: 'Ataca al alfil blanco de a4.',
        visualArrows: [
          { from: 'b5', to: 'a4', brush: 'red' },
          { from: 'd7', to: 'd5', brush: 'blue' },
        ],
        visualSquares: [{ square: 'b5', brush: 'yellow' }],
        sidelines: [
          {
            id: 'sp-open-exd4-blunder',
            kind: 'trap_punish',
            title: 'Castigar 6...exd4? con la clavada 7.Te1! y ganancia de pieza',
            deviator: 'b',
            triggerSan: 'exd4',
            replacesMainPly: true,
            verdict: 'trampa',
            whyTempting:
              'Comerse un segundo peón central parece irresistible, pero abre la columna e contra el rey negro todavía en e8.',
            steps: [
              {
                san: 'Re1',
                explanation:
                  '¡Clavada mortal en la columna e! El caballo de e4 queda atado al rey de e8.',
                arrows: [{ from: 'e1', to: 'e8', brush: 'red' }],
                highlightSquares: [
                  { square: 'e4', brush: 'red' },
                  { square: 'e8', brush: 'red' },
                ],
              },
              {
                san: 'd5',
                explanation:
                  'Único intento para sostener al caballo clavado.',
                arrows: [{ from: 'd5', to: 'e4', brush: 'yellow' }],
                highlightSquares: [{ square: 'e4', brush: 'yellow' }],
              },
              {
                san: 'Nxd4',
                explanation:
                  'Amenazas 9.Cxc6 seguido de f3 cazando la pieza clavada; si 8...Ad7, 9.Cxc6 Axc6 10.Axc6+ bxc6 11.f3 gana el caballo limpio.',
                arrows: [
                  { from: 'd4', to: 'c6', brush: 'red' },
                  { from: 'f2', to: 'f3', brush: 'blue' },
                ],
                highlightSquares: [
                  { square: 'c6', brush: 'red' },
                  { square: 'e4', brush: 'red' },
                ],
              },
            ],
            memoryRule: 'En la Defensa Abierta, si el negro come 6...exd4? antes de ...b5, 7.Te1! d5 8.Cxd4! gana material en la columna e.',
          },
        ],
      },
      12: {
        narracion:
          '7.Ab3 conserva el alfil español apuntando a f7 y a la diagonal crítica a2-g8.',
        visualArrows: [{ from: 'b3', to: 'f7', brush: 'red' }],
        visualSquares: [{ square: 'b3', brush: 'green' }],
      },
      13: {
        narracion:
          '7...d5! sostiene el caballo avanzado de e4 y da vida a las piezas negras, aceptando que el peón de e5 caerá.',
        visualArrows: [{ from: 'd5', to: 'e4', brush: 'green' }],
        visualSquares: [{ square: 'd5', brush: 'yellow' }],
      },
      14: {
        narracion:
          '8.dxe5 recupera el peón dejando una cuña molesta en e5 que restringe el flanco de rey negro y prepara presionar d5 y c5.',
        visualArrows: [{ from: 'e5', to: 'f6', brush: 'green' }],
        visualSquares: [
          { square: 'e5', brush: 'green' },
          { square: 'c5', brush: 'blue' },
        ],
      },
      15: {
        narracion:
          '8...Ae6 defiende el peón de d5 y prepara activar las piezas menores negras.',
        visualArrows: [{ from: 'e6', to: 'd5', brush: 'green' }],
        visualSquares: [{ square: 'd5', brush: 'yellow' }],
      },
      16: {
        narracion:
          '9.Cbd2! es la opción sólida y práctica de élite: desarrolla atacando al caballo de e4, esquiva el explosivo sacrificio Dilworth (9.c3 Ac5 10.Cbd2 O-O 11.Ac2 Cxf2!) y prepara c3 + Ac2.',
        realThreat: 'Presiona al caballo negro de e4.',
        visualArrows: [
          { from: 'd2', to: 'e4', brush: 'red' },
          { from: 'c2', to: 'c3', brush: 'blue' },
        ],
        visualSquares: [{ square: 'e4', brush: 'red' }],
      },
      17: {
        narracion:
          '9...Cc5 aparta el caballo del cambio para acosar tu alfil de b3 y evitar quedar pasivo.',
        realThreat: 'Ataca al alfil blanco de b3.',
        visualArrows: [{ from: 'c5', to: 'b3', brush: 'red' }],
        visualSquares: [{ square: 'b3', brush: 'red' }],
        sidelines: [
          {
            id: 'sp-open-bc5-alt',
            kind: 'rival_alt',
            title: 'Alternativa aguda: 9...Ac5 preparando presión sobre f2',
            deviator: 'b',
            triggerSan: 'Bc5',
            replacesMainPly: true,
            verdict: 'buena',
            whyTempting:
              'Las Negras activan el alfil mirando f2 y buscan sacrificar en f2 si te descuidas.',
            steps: [
              {
                san: 'c3',
                explanation:
                  'Aseguras el refugio c2 para el alfil español y controlas d4.',
                arrows: [{ from: 'b3', to: 'c2', brush: 'blue' }],
                highlightSquares: [{ square: 'c2', brush: 'blue' }],
              },
              {
                san: 'O-O',
                explanation:
                  'Las Negras completan su desarrollo amenazando tácticas sobre f2.',
                arrows: [{ from: 'c5', to: 'f2', brush: 'red' }],
                highlightSquares: [{ square: 'f2', brush: 'red' }],
              },
              {
                san: 'Bc2',
                explanation:
                  'Atacas al caballo de e4 neutralizando su actividad y apuntando al flanco de rey negro.',
                arrows: [{ from: 'c2', to: 'e4', brush: 'red' }],
                highlightSquares: [{ square: 'e4', brush: 'red' }],
              },
            ],
            memoryRule: 'Contra 9...Ac5 en la Defensa Abierta, juega tranquilo c3 y Ac2 para echar al caballo de e4.',
          },
        ],
      },
      18: {
        narracion:
          '10.c3 habilita la retirada clásica del alfil español a c2 y prepara el control central de d4.',
        visualArrows: [
          { from: 'b3', to: 'c2', brush: 'green' },
          { from: 'c3', to: 'd4', brush: 'green' },
        ],
        visualSquares: [{ square: 'c2', brush: 'green' }],
      },
      19: {
        narracion:
          '10...Ae7 prepara el enroque y libera la ruptura central ...d4.',
        visualArrows: [{ from: 'd5', to: 'd4', brush: 'yellow' }],
        visualSquares: [{ square: 'd4', brush: 'yellow' }],
      },
      20: {
        narracion:
          '11.Ac2 salva el alfil español en la diagonal b1-h7 apuntando hacia el futuro enroque negro.',
        visualArrows: [{ from: 'c2', to: 'h7', brush: 'red' }],
        visualSquares: [{ square: 'c2', brush: 'green' }],
      },
      21: {
        narracion:
          '11...d4! es la ruptura táctica típica del negro para disolver la tensión y abrir la columna d.',
        visualArrows: [{ from: 'd4', to: 'c3', brush: 'red' }],
        visualSquares: [{ square: 'd4', brush: 'red' }],
      },
      22: {
        narracion:
          '12.Cxd4 fuerza simplificaciones centrales donde la estructura blanca y el alfil de c2 brillan.',
        visualArrows: [{ from: 'f3', to: 'd4', brush: 'green' }],
        visualSquares: [{ square: 'd4', brush: 'green' }],
      },
      23: {
        narracion:
          '12...Cxd4 elimina el caballo blanco buscando activar su dama en el centro.',
        visualArrows: [{ from: 'c6', to: 'd4', brush: 'yellow' }],
        visualSquares: [{ square: 'd4', brush: 'yellow' }],
      },
      24: {
        narracion:
          '13.cxd4 abre la casilla c3/b3 y ataca al caballo negro de c5 si la dama no recaptura.',
        visualArrows: [{ from: 'd4', to: 'c5', brush: 'red' }],
        visualSquares: [{ square: 'd4', brush: 'green' }],
      },
      25: {
        narracion:
          '13...Dxd4 recupera el peón; las Blancas continúan con Cf3 ganando tiempo sobre la dama y mantienen ligera ventaja (+0.35) por su mejor desarrollo y la cuña en e5.',
        visualArrows: [{ from: 'd2', to: 'f3', brush: 'green' }],
        visualSquares: [
          { square: 'd4', brush: 'red' },
          { square: 'e5', brush: 'green' },
        ],
      },
    },
    planVisuals: {
      structureHighlights: [
        { square: 'e5', brush: 'green' },
        { square: 'b5', brush: 'yellow' },
        { square: 'c5', brush: 'yellow' },
      ],
      structureZones: [
        { square: 'e5', tone: 'green' },
        { square: 'd4', tone: 'blue' },
        { square: 'c5', tone: 'red' },
      ],
      structureArrows: [
        { from: 'd2', to: 'f3', brush: 'green' },
        { from: 'c2', to: 'h7', brush: 'red' },
      ],
      whiteArrows: [
        { from: 'd2', to: 'f3', brush: 'green' },
        { from: 'c1', to: 'e3', brush: 'green' },
        { from: 'c2', to: 'h7', brush: 'red' },
      ],
      whiteHighlights: [
        { square: 'e5', brush: 'green' },
        { square: 'd4', brush: 'red' },
      ],
      whiteZones: [
        { square: 'e5', tone: 'green' },
        { square: 'h7', tone: 'red' },
      ],
      blackArrows: [
        { from: 'e8', to: 'g8', brush: 'yellow' },
        { from: 'd4', to: 'd5', brush: 'yellow' },
      ],
      blackHighlights: [{ square: 'c5', brush: 'yellow' }],
      blackZones: [{ square: 'c5', tone: 'yellow' }],
      linkedPawnStructureLabel: 'Defensa Abierta: cuña blanca en e5 y desarrollo rápido frente a piezas activas negras',
      rememberSummary:
        'Contra 5...Cxe4 golpea primero 6.d4! (¡nunca 6.Te1?! por ...Cc5!), castiga 6...exd4? con 7.Te1! y evita el Dilworth con 9.Cbd2!.',
    },
  },

  'sp-schliemann': {
    plies: {
      3: {
        narracion:
          '2...Cc6 defiende e5 de forma clásica.',
        visualArrows: [{ from: 'c6', to: 'e5', brush: 'green' }],
        visualSquares: [{ square: 'e5', brush: 'green' }],
      },
      4: {
        narracion:
          '3.Ab5 plantea la Española sobre el caballo de c6.',
        visualArrows: [{ from: 'b5', to: 'c6', brush: 'red' }],
        visualSquares: [{ square: 'c6', brush: 'red' }],
      },
      5: {
        narracion:
          '3...f5! es el explosivo Gambito Schliemann (Jaenisch): las Negras lanzan un contraataque brutal sobre tu centro e4 a costa de debilitar la diagonal mortal e8-h5.',
        realThreat: 'Ataca e4 y prepara abrir la columna f.',
        visualArrows: [
          { from: 'f5', to: 'e4', brush: 'red' },
          { from: 'd1', to: 'h5', brush: 'blue' },
        ],
        visualSquares: [
          { square: 'e4', brush: 'red' },
          { square: 'h5', brush: 'blue' },
        ],
      },
      6: {
        narracion:
          '4.Cc3! es la refutación moderna más limpia: en vez de aceptar en f5 (que cede el centro), desarrollas defendiendo e4 y preparando castigar la debilidad de e8-h5.',
        visualArrows: [
          { from: 'c3', to: 'e4', brush: 'green' },
          { from: 'c3', to: 'd5', brush: 'green' },
        ],
        visualSquares: [{ square: 'e4', brush: 'green' }],
        sidelines: [
          {
            id: 'sp-sch-exf5-blunder',
            kind: 'trap_avoid',
            title: 'Evitar 4.exf5? porque 4...e4! echa tu caballo y cede el centro',
            deviator: 'w',
            triggerSan: 'exf5',
            replacesMainPly: true,
            verdict: 'mala',
            whyTempting:
              'Comerse un peón gratis en f5 parece castigar el gambito, pero entrega el control del centro y deja sin casillas a tu caballo de f3.',
            steps: [
              {
                san: 'e4',
                explanation:
                  '¡Justo lo que el jugador de Schliemann sueña! Tu caballo de f3 queda expulsado sin ninguna casilla buena en el centro.',
                arrows: [{ from: 'e4', to: 'f3', brush: 'red' }],
                highlightSquares: [{ square: 'f3', brush: 'red' }],
              },
              {
                san: 'Qe2',
                explanation:
                  'Clavas el peón de e4 para intentar salvar al caballo, pero pierdes tiempos valiosos.',
                arrows: [{ from: 'e2', to: 'e8', brush: 'yellow' }],
                highlightSquares: [{ square: 'e4', brush: 'yellow' }],
              },
              {
                san: 'Qe7',
                explanation:
                  'Desclava atacando otra vez al caballo: tras 6.Axc6 dxc6 7.Cd4 De5 las Negras recuperan f5 con desarrollo arrollador.',
                arrows: [{ from: 'e7', to: 'e4', brush: 'green' }],
                highlightSquares: [{ square: 'f3', brush: 'red' }],
              },
            ],
            memoryRule: 'Contra el Schliemann (3...f5), jamás tomes 4.exf5? permitiendo 4...e4!: juega 4.Cc3!.',
          },
        ],
      },
      7: {
        narracion:
          '4...fxe4 liquida el peón de e4 buscando tomar el centro con ...d5.',
        visualArrows: [{ from: 'f5', to: 'e4', brush: 'yellow' }],
        visualSquares: [{ square: 'e4', brush: 'yellow' }],
      },
      8: {
        narracion:
          '5.Cxe4 centraliza el caballo mirando a la diagonal debilitada y preparando el golpe táctico Cxe5.',
        visualArrows: [{ from: 'e4', to: 'c5', brush: 'green' }],
        visualSquares: [{ square: 'e4', brush: 'green' }],
      },
      9: {
        narracion:
          '5...d5 ataca al caballo de e4 intentando apoderarse del centro... pero desprotege fatalmente el peón de e5 y la diagonal a4-e8.',
        realThreat: 'Ataca al caballo blanco de e4.',
        visualArrows: [{ from: 'd5', to: 'e4', brush: 'red' }],
        visualSquares: [{ square: 'e5', brush: 'red' }],
      },
      10: {
        narracion:
          '6.Cxe5!! ¡Golpe táctico magistral! Sacrificas el caballo de e4 porque el caballo negro de c6 está clavado contra el rey y ahora amenazas Cxc6 + Dh5+.',
        realThreat: 'Ataca al caballo clavado de c6 y amenaza 7.Dh5+.',
        visualArrows: [
          { from: 'e5', to: 'c6', brush: 'red' },
          { from: 'b5', to: 'e8', brush: 'red' },
          { from: 'd1', to: 'h5', brush: 'red' },
        ],
        visualSquares: [
          { square: 'c6', brush: 'red' },
          { square: 'h5', brush: 'red' },
        ],
      },
      11: {
        narracion:
          '6...dxe4 captura el caballo ofrecido aceptando la tormenta táctica sobre su rey sin enrocar.',
        visualArrows: [{ from: 'd5', to: 'e4', brush: 'yellow' }],
        visualSquares: [{ square: 'e4', brush: 'yellow' }],
      },
      12: {
        narracion:
          '7.Cxc6! amenaza la dama de d8 y un jaque descubierto demoledor con el alfil de b5; las Negras NO pueden recapturar con el peón b.',
        realThreat: 'Ataca a la dama negra de d8 y amenaza 8.Cxa7+ o 8.Axc6+.',
        visualArrows: [
          { from: 'c6', to: 'd8', brush: 'red' },
          { from: 'b5', to: 'e8', brush: 'red' },
        ],
        visualSquares: [
          { square: 'c6', brush: 'green' },
          { square: 'd8', brush: 'red' },
        ],
      },
      13: {
        narracion:
          '7...Dd5! es la única jugada salvadora: aparta la dama atacando tu alfil de b5 y evitando que 7...bxc6? pierda la torre y la partida.',
        realThreat: 'Ataca al alfil blanco de b5.',
        visualArrows: [{ from: 'd5', to: 'b5', brush: 'red' }],
        visualSquares: [{ square: 'b5', brush: 'red' }],
        sidelines: [
          {
            id: 'sp-sch-bxc6-blunder',
            kind: 'trap_punish',
            title: 'Castigar 7...bxc6? con la horquilla mortal 8.Axc6+! y 9.Dh5+!',
            deviator: 'b',
            triggerSan: 'bxc6',
            replacesMainPly: true,
            verdict: 'trampa',
            whyTempting:
              'Recapturar el caballo de c6 parece automático, pero abre la diagonal entera contra el rey negro y la torre de a8.',
            steps: [
              {
                san: 'Bxc6+',
                explanation:
                  '¡Horquilla letal sobre el rey de e8 y la torre de a8! Y todavía viene lo peor.',
                arrows: [
                  { from: 'c6', to: 'e8', brush: 'red' },
                  { from: 'c6', to: 'a8', brush: 'red' },
                ],
                highlightSquares: [
                  { square: 'e8', brush: 'red' },
                  { square: 'a8', brush: 'red' },
                ],
              },
              {
                san: 'Bd7',
                explanation:
                  'Única forma de tapar el jaque protegiendo la torre de a8.',
                arrows: [{ from: 'c8', to: 'd7', brush: 'yellow' }],
                highlightSquares: [{ square: 'd7', brush: 'yellow' }],
              },
              {
                san: 'Qh5+',
                explanation:
                  '¡Remate en la diagonal debilitada por 3...f5! Tras 9...g6 10.De5+ haces doble al rey y a la torre de h8 ganando material decisivo.',
                arrows: [
                  { from: 'h5', to: 'e8', brush: 'red' },
                  { from: 'h5', to: 'e5', brush: 'blue' },
                ],
                highlightSquares: [
                  { square: 'e8', brush: 'red' },
                  { square: 'h8', brush: 'red' },
                ],
              },
            ],
            memoryRule: 'En el Schliemann tras 7.Cxc6, si recapturan 7...bxc6?, remata al instante con 8.Axc6+ Ad7 9.Dh5+!.',
          },
        ],
      },
      14: {
        narracion:
          '8.c4! defiende el alfil de b5 ganando otro tiempo sobre la dama negra y manteniéndote con el caballo intacto en c6.',
        realThreat: 'Ataca a la dama negra de d5 y sostiene el alfil de b5.',
        visualArrows: [
          { from: 'c4', to: 'd5', brush: 'red' },
          { from: 'c4', to: 'b5', brush: 'green' },
        ],
        visualSquares: [{ square: 'd5', brush: 'red' }],
      },
      15: {
        narracion:
          '8...Dd6 retira la dama defendiendo el alfil y preparando cubrir la diagonal.',
        visualArrows: [{ from: 'd6', to: 'c6', brush: 'yellow' }],
        visualSquares: [{ square: 'd6', brush: 'yellow' }],
        sidelines: [
          {
            id: 'sp-sch-qg5-blunder',
            kind: 'trap_punish',
            title: 'Castigar 8...Dg5? con 9.d4! y el doble ganador Dh5+ / De5+',
            deviator: 'b',
            triggerSan: 'Qg5',
            replacesMainPly: true,
            verdict: 'mala',
            whyTempting:
              'Atacar el peón de g2 parece generar contrajuego rápido contra tu flanco de rey.',
            steps: [
              {
                san: 'd4',
                explanation:
                  '¡Jugada de doble propósito! Despejas el ataque descubierto del alfil de c1 sobre la dama negra y abres líneas contra e8.',
                arrows: [{ from: 'c1', to: 'g5', brush: 'red' }],
                highlightSquares: [{ square: 'g5', brush: 'red' }],
              },
              {
                san: 'Qxg2',
                explanation:
                  'Las Negras comen g2 atacando la torre de h1, pero olvidan la vulnerabilidad de su propio rey.',
                arrows: [{ from: 'g2', to: 'h1', brush: 'yellow' }],
                highlightSquares: [{ square: 'h1', brush: 'yellow' }],
              },
              {
                san: 'Qh5+',
                explanation:
                  '¡Jaque decisivo! Si 10...g6 viene 11.De5+ cazando la torre de h8; y si 10...Rd7, 11.Ce5+ destroza al rey negro.',
                arrows: [
                  { from: 'h5', to: 'e8', brush: 'red' },
                  { from: 'h5', to: 'e5', brush: 'blue' },
                ],
                highlightSquares: [{ square: 'e8', brush: 'red' }],
              },
            ],
            memoryRule: 'Si tras 8.c4 la dama negra va a g5 buscando g2, abre con 9.d4! y castiga con 10.Dh5+!.',
          },
        ],
      },
      16: {
        narracion:
          '9.Cxa7+! jaque descubierto ganando el peón de a7 y forzando a las Negras a bloquear con el alfil de c8.',
        realThreat: 'Jaque descubierto al rey negro en e8.',
        visualArrows: [
          { from: 'b5', to: 'e8', brush: 'red' },
          { from: 'c6', to: 'a7', brush: 'green' },
        ],
        visualSquares: [{ square: 'a7', brush: 'green' }],
      },
      17: {
        narracion:
          '9...Ad7 bloquea el jaque ofreciendo el cambio de alfiles para sobrevivir.',
        visualArrows: [{ from: 'd7', to: 'b5', brush: 'yellow' }],
        visualSquares: [{ square: 'd7', brush: 'yellow' }],
      },
      18: {
        narracion:
          '10.Axd7+ elimina al defensor y atrae a la dama negra a d7 antes de dar el jaque decisivo en h5.',
        realThreat: 'Jaque al rey negro en e8.',
        visualArrows: [{ from: 'b5', to: 'd7', brush: 'green' }],
        visualSquares: [{ square: 'd7', brush: 'green' }],
      },
      19: {
        narracion:
          '10...Dxd7 recaptura intentando completar el desarrollo, pero deja sin defensa la diagonal e8-h5.',
        visualArrows: [{ from: 'd1', to: 'h5', brush: 'red' }],
        visualSquares: [{ square: 'h5', brush: 'red' }],
      },
      20: {
        narracion:
          '11.Dh5+! quita para siempre el enroque al rey negro (si 11...g6, 12.De5+ gana la torre de h8).',
        realThreat: 'Jaque al rey negro en e8 obligándolo a moverse.',
        visualArrows: [
          { from: 'h5', to: 'e8', brush: 'red' },
          { from: 'h5', to: 'e5', brush: 'blue' },
        ],
        visualSquares: [{ square: 'e8', brush: 'red' }],
      },
      21: {
        narracion:
          '11...Rd8 pierde el derecho a enrocar y deja al rey negro atascado en el centro.',
        visualArrows: [{ from: 'e8', to: 'd8', brush: 'yellow' }],
        visualSquares: [{ square: 'd8', brush: 'red' }],
      },
      22: {
        narracion:
          '12.Cb5! salva el caballo de a7 con el peón extra en el bolsillo y lo recoloca vigilando d4 y c7.',
        visualArrows: [
          { from: 'a7', to: 'b5', brush: 'green' },
          { from: 'b5', to: 'd4', brush: 'blue' },
        ],
        visualSquares: [{ square: 'b5', brush: 'green' }],
      },
      23: {
        narracion:
          '12...Cf6 desarrolla atacando tu dama de h5 buscando alivio táctico.',
        realThreat: 'Ataca a la dama blanca de h5.',
        visualArrows: [{ from: 'f6', to: 'h5', brush: 'red' }],
        visualSquares: [{ square: 'h5', brush: 'red' }],
      },
      24: {
        narracion:
          '13.De2 coloca la dama en seguridad defendiendo el centro y preparando O-O y d4 con ventaja material y estratégica clara.',
        visualArrows: [
          { from: 'e2', to: 'e4', brush: 'green' },
          { from: 'e1', to: 'g1', brush: 'blue' },
        ],
        visualSquares: [{ square: 'e2', brush: 'green' }],
      },
      25: {
        narracion:
          '13...Ac5 busca contrajuego desesperado; las Blancas salen de la apertura con clara ventaja (+1.25), peón limpio de más y el rey negro sin enroque.',
        visualArrows: [
          { from: 'e1', to: 'g1', brush: 'green' },
          { from: 'd2', to: 'd4', brush: 'blue' },
        ],
        visualSquares: [{ square: 'd8', brush: 'red' }],
      },
    },
    planVisuals: {
      structureHighlights: [
        { square: 'd8', brush: 'red' },
        { square: 'e4', brush: 'red' },
        { square: 'b5', brush: 'green' },
      ],
      structureZones: [
        { square: 'd8', tone: 'red' },
        { square: 'c4', tone: 'green' },
        { square: 'd4', tone: 'blue' },
      ],
      structureArrows: [
        { from: 'e1', to: 'g1', brush: 'green' },
        { from: 'd2', to: 'd4', brush: 'blue' },
      ],
      whiteArrows: [
        { from: 'e1', to: 'g1', brush: 'green' },
        { from: 'd2', to: 'd4', brush: 'green' },
        { from: 'c1', to: 'e3', brush: 'blue' },
      ],
      whiteHighlights: [
        { square: 'd8', brush: 'red' },
        { square: 'd4', brush: 'green' },
      ],
      whiteZones: [
        { square: 'd8', tone: 'red' },
        { square: 'g1', tone: 'green' },
      ],
      blackArrows: [
        { from: 'c5', to: 'f2', brush: 'red' },
        { from: 'h8', to: 'f8', brush: 'yellow' },
      ],
      blackHighlights: [{ square: 'f2', brush: 'red' }],
      blackZones: [{ square: 'f2', tone: 'red' }],
      linkedPawnStructureLabel: 'Refutación del Schliemann: peón de más blanco y rey negro sin enroque en d8',
      rememberSummary:
        'Contra 3...f5 jamás comas 4.exf5?: juega 4.Cc3! fxe4 5.Cxe4 d5 6.Cxe5!! y explota la diagonal e8-h5 con Cxc6, c4 y Dh5+.',
    },
  },
};
