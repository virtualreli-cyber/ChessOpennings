import type { RepertoireEnrichmentMap } from '../enrichmentLoader';

export const ITALIAN_ENRICHMENT: RepertoireEnrichmentMap = {
  'it-giuoco-pianissimo': {
    plies: {
      0: {
        narracion:
          'Con 1.e4 ocupas el centro desde la jugada uno, dominas d5 y f5 y abres de golpe las diagonales del alfil de f1 y de la dama.',
        visualArrows: [
          { from: 'e4', to: 'd5', brush: 'green' },
          { from: 'e4', to: 'f5', brush: 'green' },
          { from: 'f1', to: 'c4', brush: 'blue' },
        ],
        visualSquares: [
          { square: 'e4', brush: 'green' },
          { square: 'd5', brush: 'yellow' },
          { square: 'f5', brush: 'yellow' },
        ],
        zoneSquares: [
          { square: 'd5', tone: 'blue' },
          { square: 'f5', tone: 'blue' },
        ],
      },
      1: {
        narracion:
          'Las Negras responden en espejo con 1...e5 para frenar un d4 gratuito y disputarte las casillas centrales d4 y f4.',
        visualArrows: [
          { from: 'e5', to: 'd4', brush: 'red' },
          { from: 'e5', to: 'f4', brush: 'red' },
        ],
        visualSquares: [
          { square: 'e5', brush: 'yellow' },
          { square: 'd4', brush: 'red' },
        ],
      },
      2: {
        narracion:
          '2.Cf3 desarrolla con pregunta concreta: ataca e5 de inmediato, controla d4 y despeja el enroque corto.',
        realThreat: 'Ataca directamente el peón central negro de e5.',
        visualArrows: [
          { from: 'f3', to: 'e5', brush: 'red' },
          { from: 'f3', to: 'd4', brush: 'green' },
        ],
        visualSquares: [
          { square: 'e5', brush: 'red' },
          { square: 'd4', brush: 'green' },
        ],
      },
      3: {
        narracion:
          '2...Cc6 es la defensa más natural de e5 porque desarrolla una pieza sin encerrar al alfil de f8 y mantiene viva la batalla por d4.',
        visualArrows: [
          { from: 'c6', to: 'e5', brush: 'green' },
          { from: 'c6', to: 'd4', brush: 'yellow' },
        ],
        visualSquares: [
          { square: 'e5', brush: 'green' },
          { square: 'd4', brush: 'yellow' },
        ],
      },
      4: {
        narracion:
          '¡La firma de la Apertura Italiana! 3.Ac4 coloca el alfil en su diagonal más punzante a2-g8, apuntando a f7 —el peón que solo defiende el rey— y dominando d5.',
        visualArrows: [
          { from: 'c4', to: 'f7', brush: 'red' },
          { from: 'c4', to: 'd5', brush: 'green' },
        ],
        visualSquares: [
          { square: 'f7', brush: 'red' },
          { square: 'd5', brush: 'green' },
        ],
        zoneSquares: [
          { square: 'f7', tone: 'red' },
          { square: 'e6', tone: 'yellow' },
          { square: 'd5', tone: 'green' },
        ],
      },
      5: {
        narracion:
          'Con 3...Ac5 las Negras imitan la diagonal: su alfil mira ahora a tu punto sensible f2 y disputa el control de d4.',
        visualArrows: [
          { from: 'c5', to: 'f2', brush: 'red' },
          { from: 'c5', to: 'd4', brush: 'yellow' },
        ],
        visualSquares: [
          { square: 'f2', brush: 'red' },
          { square: 'd4', brush: 'yellow' },
        ],
      },
      6: {
        narracion:
          '4.d3 elige el Giuoco Pianissimo: blindas e4 sin abrir líneas antes de tiempo, sostienes al alfil de c4 y liberas la diagonal del alfil de c1.',
        visualArrows: [
          { from: 'd3', to: 'e4', brush: 'green' },
          { from: 'd3', to: 'c4', brush: 'green' },
          { from: 'c1', to: 'e3', brush: 'blue' },
        ],
        visualSquares: [
          { square: 'e4', brush: 'green' },
          { square: 'c4', brush: 'green' },
        ],
      },
      7: {
        narracion:
          '4...Cf6 desarrolla con actividad sobre e4 y prepara el enroque; como ya defendiste e4 con d3, este ataque ya no te obliga a reaccionar.',
        visualArrows: [
          { from: 'f6', to: 'e4', brush: 'yellow' },
          { from: 'f6', to: 'd5', brush: 'yellow' },
        ],
        visualSquares: [{ square: 'e4', brush: 'green' }],
      },
      8: {
        narracion:
          '5.c3 cumple tres misiones a la vez: quita d4 al caballo negro, habilita el refugio b3/c2 para tu alfil de c4 y prepara la ruptura futura d4.',
        visualArrows: [
          { from: 'c3', to: 'd4', brush: 'blue' },
          { from: 'c4', to: 'b3', brush: 'green' },
          { from: 'd3', to: 'd4', brush: 'blue' },
        ],
        visualSquares: [
          { square: 'd4', brush: 'blue' },
          { square: 'b3', brush: 'green' },
        ],
        zoneSquares: [
          { square: 'c3', tone: 'green' },
          { square: 'd3', tone: 'green' },
          { square: 'e4', tone: 'green' },
        ],
      },
      9: {
        narracion:
          '5...d6 consolida e5 y abre la diagonal del alfil de c8. La estructura queda cerrada y la partida pasa al terreno de las maniobras finas.',
        visualArrows: [
          { from: 'd6', to: 'e5', brush: 'green' },
          { from: 'c8', to: 'e6', brush: 'yellow' },
        ],
        visualSquares: [
          { square: 'e5', brush: 'green' },
          { square: 'e6', brush: 'yellow' },
        ],
      },
      10: {
        narracion:
          '6.O-O despeja la casilla f1 para la torre y prepara Te1, pieza indispensable para sostener e4 y liberar después la ruta del caballo Cd2-f1-g3.',
        visualArrows: [
          { from: 'f1', to: 'e1', brush: 'blue' },
          { from: 'b1', to: 'd2', brush: 'green' },
        ],
        visualSquares: [
          { square: 'e1', brush: 'blue' },
          { square: 'f1', brush: 'green' },
        ],
      },
      11: {
        narracion:
          '6...a6 es profilaxis pura: antes de que lances d4 o b4, las Negras abren la casilla de escape a7 para que su alfil no pierda la diagonal a7-g1.',
        visualArrows: [
          { from: 'c5', to: 'a7', brush: 'blue' },
          { from: 'a6', to: 'b5', brush: 'yellow' },
        ],
        visualSquares: [
          { square: 'a7', brush: 'blue' },
          { square: 'b5', brush: 'yellow' },
        ],
        sidelines: [
          {
            id: 'it-gp-bg4-qb3',
            kind: 'trap_punish',
            title: 'Castigar 6...Ag4? sin enrocar con 7.Db3!',
            deviator: 'b',
            triggerSan: 'Bg4',
            replacesMainPly: true,
            verdict: 'mala',
            whyTempting:
              'Clavar el caballo de f3 antes de enrocar parece molesto, pero deja desprotegido el peón de b7 mientras f7 sigue bajo fuego del alfil de c4.',
            steps: [
              {
                san: 'Qb3',
                explanation:
                  '¡Doble ataque clásico de la Italiana! La dama presiona a la vez sobre f7 (con el alfil de c4) y sobre el peón indefenso de b7.',
                arrows: [
                  { from: 'b3', to: 'f7', brush: 'red' },
                  { from: 'b3', to: 'b7', brush: 'red' },
                ],
                highlightSquares: [
                  { square: 'f7', brush: 'red' },
                  { square: 'b7', brush: 'red' },
                ],
              },
              {
                san: 'O-O',
                explanation:
                  'Las Negras deben salvar f7 enrocando (si 7...Dd7, 8.Axf7+ Dxf7 9.Dxb7 destroza su flanco de dama), pero abandonan b7.',
                arrows: [{ from: 'f8', to: 'f7', brush: 'yellow' }],
                highlightSquares: [{ square: 'b7', brush: 'red' }],
              },
              {
                san: 'Qxb7',
                explanation:
                  'Capturas un peón limpio atacando el caballo de c6. Si 8...Ca5, la dama escapa por a6 o b5 manteniendo el peón de ventaja.',
                arrows: [{ from: 'b7', to: 'c6', brush: 'green' }],
                highlightSquares: [
                  { square: 'b7', brush: 'green' },
                  { square: 'c6', brush: 'red' },
                ],
              },
            ],
            memoryRule: 'Si el rival juega ...Ag4 antes de enrocar y con su alfil en c5, busca siempre Db3 atacando f7 y b7 a la vez.',
          },
        ],
      },
      12: {
        narracion:
          '7.Ab3 retira el alfil preventivamente antes de que ...Ca5 lo cace o ...d5 lo golpee con tiempo; desde b3 sigue mirando f7 y d5 intacto.',
        visualArrows: [
          { from: 'b3', to: 'f7', brush: 'red' },
          { from: 'b3', to: 'd5', brush: 'green' },
        ],
        visualSquares: [
          { square: 'b3', brush: 'green' },
          { square: 'f7', brush: 'red' },
        ],
      },
      13: {
        narracion:
          '7...Aa7 imita tu retirada profiláctica: el alfil negro queda fuera del alcance de b4 o d4 y mantiene su rayo latente hacia f2.',
        visualArrows: [{ from: 'a7', to: 'f2', brush: 'red' }],
        visualSquares: [
          { square: 'a7', brush: 'yellow' },
          { square: 'f2', brush: 'red' },
        ],
      },
      14: {
        narracion:
          '8.h3 corta de raíz las dos molestias negras en g4: ni ...Ag4 podrá clavar tu caballo de f3 ni ...Cg4 presionará f2.',
        visualArrows: [{ from: 'h3', to: 'g4', brush: 'green' }],
        visualSquares: [{ square: 'g4', brush: 'green' }],
        zoneSquares: [{ square: 'g4', tone: 'green' }],
        sidelines: [
          {
            id: 'it-gp-premature-d4',
            kind: 'trap_avoid',
            title: 'Evitar 8.d4? prematuro sin h3 ni Te1',
            deviator: 'w',
            triggerSan: 'd4',
            replacesMainPly: true,
            verdict: 'mala',
            whyTempting:
              'Como ya pusiste c3 y Ab3, parece que ha llegado la hora de romper con d4, pero sin h3 ni Te1 el caballo de f3 queda indefenso frente a la clavada ...Ag4.',
            steps: [
              {
                san: 'Bg4',
                explanation:
                  '¡Justo lo que 8.h3 impedía! El alfil clava el caballo de f3, que es el principal defensor de d4, dejando tu centro tambaleándose.',
                arrows: [
                  { from: 'g4', to: 'd1', brush: 'red' },
                  { from: 'g4', to: 'f3', brush: 'red' },
                ],
                highlightSquares: [
                  { square: 'f3', brush: 'red' },
                  { square: 'd4', brush: 'red' },
                ],
              },
              {
                san: 'Be3',
                explanation:
                  'Intentas sostener d4, pero tu peón de e4 no tiene torre detrás en e1 y queda vulnerable.',
                arrows: [{ from: 'e3', to: 'd4', brush: 'yellow' }],
                highlightSquares: [{ square: 'e4', brush: 'red' }],
              },
              {
                san: 'exd4',
                explanation:
                  'Al abrir el centro, tras 10.cxd4 Cxe4 las Negras ganan el peón de e4 o destrozan tu estructura aprovechando la clavada sobre f3.',
                arrows: [{ from: 'f6', to: 'e4', brush: 'red' }],
                highlightSquares: [{ square: 'e4', brush: 'red' }],
              },
            ],
            memoryRule: 'En el Pianissimo, juega h3 y Te1 antes de romper con d4 para que ...Ag4 nunca desmonte tu centro.',
          },
        ],
      },
      15: {
        narracion:
          '8...O-O completa el desarrollo básico negro y deja lista la torre de f8 para apoyar e5 desde e8.',
        visualArrows: [{ from: 'f8', to: 'e8', brush: 'blue' }],
        visualSquares: [{ square: 'e8', brush: 'blue' }],
      },
      16: {
        narracion:
          '9.Te1 hace tres trabajos decisivos: sobreprotege e4, apoya una futura apertura central y despeja f1 para la clásica ruta del caballo Cd2-f1-g3.',
        visualArrows: [
          { from: 'e1', to: 'e4', brush: 'green' },
          { from: 'b1', to: 'd2', brush: 'blue' },
          { from: 'd2', to: 'f1', brush: 'blue' },
          { from: 'f1', to: 'g3', brush: 'blue' },
        ],
        visualSquares: [
          { square: 'f1', brush: 'blue' },
          { square: 'g3', brush: 'blue' },
        ],
      },
      17: {
        narracion:
          '9...Ae6 disputa la diagonal a2-g8 y ofrece cambiar su alfil menos activo por tu valioso alfil de b3.',
        visualArrows: [{ from: 'e6', to: 'b3', brush: 'yellow' }],
        visualSquares: [
          { square: 'e6', brush: 'yellow' },
          { square: 'b3', brush: 'yellow' },
        ],
      },
      18: {
        narracion:
          '10.Cbd2 inicia el famoso viaje del caballo (d2-f1-g3 o e3). No tienes prisa por cambiar en e6: si el rival toma en b3, tu dama o peón a ganan actividad.',
        visualArrows: [
          { from: 'd2', to: 'f1', brush: 'green' },
          { from: 'f1', to: 'e3', brush: 'green' },
          { from: 'f1', to: 'g3', brush: 'blue' },
        ],
        visualSquares: [
          { square: 'd2', brush: 'green' },
          { square: 'f1', brush: 'green' },
        ],
      },
      19: {
        narracion:
          '10...h6 impide que un alfil o caballo blanco llegue a g5, imitando tu profilaxis antes de emprender maniobras en el centro.',
        visualArrows: [{ from: 'h6', to: 'g5', brush: 'yellow' }],
        visualSquares: [{ square: 'g5', brush: 'yellow' }],
      },
      20: {
        narracion:
          '11.Cf1 es la segunda etapa de la ruta: aprovecha la casilla que liberó Te1 y despeja por completo la salida del alfil de c1 hacia e3.',
        visualArrows: [
          { from: 'f1', to: 'e3', brush: 'green' },
          { from: 'f1', to: 'g3', brush: 'blue' },
          { from: 'c1', to: 'e3', brush: 'blue' },
        ],
        visualSquares: [
          { square: 'e3', brush: 'green' },
          { square: 'g3', brush: 'blue' },
        ],
      },
      21: {
        narracion:
          '11...Te8 sobreprotege e5 y prepara un eventual ...d5 abriendo la columna e si las Blancas aflojan la presión central.',
        visualArrows: [
          { from: 'e8', to: 'e5', brush: 'green' },
          { from: 'd6', to: 'd5', brush: 'blue' },
        ],
        visualSquares: [{ square: 'd5', brush: 'blue' }],
      },
      22: {
        narracion:
          '12.Ae3 neutraliza al alfil negro de a7 que miraba hacia f2 y prepara instalar el caballo de f1 en la casilla centralizada e3 si hay cambio.',
        visualArrows: [
          { from: 'e3', to: 'a7', brush: 'green' },
          { from: 'f1', to: 'e3', brush: 'blue' },
        ],
        visualSquares: [
          { square: 'e3', brush: 'green' },
          { square: 'a7', brush: 'yellow' },
        ],
      },
      23: {
        narracion:
          '12...Axe3 elimina al alfil blanco, pero te regala un salto automático del caballo a e3 apuntando a las casillas fuertes d5 y f5.',
        visualArrows: [{ from: 'f1', to: 'e3', brush: 'green' }],
        visualSquares: [
          { square: 'd5', brush: 'green' },
          { square: 'f5', brush: 'green' },
        ],
        sidelines: [
          {
            id: 'it-gp-12-qd7-alt',
            kind: 'rival_alt',
            title: 'Desvío típico: 12...Dd7 manteniendo ambos alfiles',
            deviator: 'b',
            triggerSan: 'Qd7',
            replacesMainPly: true,
            verdict: 'buena',
            whyTempting:
              'En vez de ceder e3 al caballo blanco, las Negras conectan torres y esperan que seas tú quien resuelva la tensión de alfiles.',
            steps: [
              {
                san: 'Bxa7',
                explanation:
                  'Eliminas el activo alfil negro que presionaba f2 y desvías momentáneamente la torre de a8.',
                arrows: [{ from: 'e3', to: 'a7', brush: 'green' }],
                highlightSquares: [{ square: 'a7', brush: 'green' }],
              },
              {
                san: 'Rxa7',
                explanation:
                  'La torre recaptura, pero queda apartada en a7 mientras tus piezas menores se coordinan sobre el centro.',
                arrows: [{ from: 'a8', to: 'a7', brush: 'yellow' }],
                highlightSquares: [{ square: 'a7', brush: 'yellow' }],
              },
              {
                san: 'Ng3',
                explanation:
                  'Completas la maniobra clásica a g3 apuntando a f5 y preparando d4 en condiciones ideales.',
                arrows: [
                  { from: 'g3', to: 'f5', brush: 'green' },
                  { from: 'd3', to: 'd4', brush: 'blue' },
                ],
                highlightSquares: [{ square: 'f5', brush: 'green' }],
              },
            ],
            memoryRule: 'Si el rival evita cambiar en e3 con ...Dd7, toma en a7 y completa Cg3 buscando f5 y d4.',
          },
        ],
      },
      24: {
        narracion:
          '13.Cxe3 planta el caballo en una casilla soñada: domina a la vez d5 y f5, defiende c2 y apoya una futura ruptura central d4.',
        visualArrows: [
          { from: 'e3', to: 'd5', brush: 'green' },
          { from: 'e3', to: 'f5', brush: 'green' },
          { from: 'd3', to: 'd4', brush: 'blue' },
        ],
        visualSquares: [
          { square: 'e3', brush: 'green' },
          { square: 'd5', brush: 'green' },
          { square: 'f5', brush: 'green' },
        ],
        zoneSquares: [
          { square: 'd5', tone: 'green' },
          { square: 'f5', tone: 'green' },
        ],
      },
      25: {
        narracion:
          '13...Axb3 cierra la fase de apertura: tras 14.Dxb3 o 14.axb3 las Blancas quedan con piezas armónicas, control de f5 y libertad para preparar d4.',
        visualArrows: [
          { from: 'd1', to: 'b3', brush: 'blue' },
          { from: 'e3', to: 'f5', brush: 'green' },
        ],
        visualSquares: [
          { square: 'b3', brush: 'yellow' },
          { square: 'f5', brush: 'green' },
        ],
      },
    },
    planVisuals: {
      structureHighlights: [
        { square: 'e4', brush: 'green' },
        { square: 'd3', brush: 'green' },
        { square: 'c3', brush: 'green' },
        { square: 'e5', brush: 'yellow' },
        { square: 'd6', brush: 'yellow' },
      ],
      structureZones: [
        { square: 'c3', tone: 'green' },
        { square: 'd3', tone: 'green' },
        { square: 'e4', tone: 'green' },
        { square: 'd4', tone: 'blue' },
      ],
      structureArrows: [{ from: 'd3', to: 'd4', brush: 'blue' }],
      whiteArrows: [
        { from: 'e3', to: 'f5', brush: 'green' },
        { from: 'e3', to: 'd5', brush: 'green' },
        { from: 'd3', to: 'd4', brush: 'blue' },
        { from: 'd1', to: 'b3', brush: 'green' },
      ],
      whiteHighlights: [
        { square: 'f5', brush: 'green' },
        { square: 'd5', brush: 'green' },
        { square: 'd4', brush: 'blue' },
      ],
      whiteZones: [
        { square: 'd5', tone: 'green' },
        { square: 'f5', tone: 'green' },
      ],
      blackArrows: [
        { from: 'd6', to: 'd5', brush: 'red' },
        { from: 'c6', to: 'e7', brush: 'yellow' },
        { from: 'e7', to: 'g6', brush: 'yellow' },
      ],
      blackHighlights: [
        { square: 'd5', brush: 'red' },
        { square: 'f4', brush: 'yellow' },
      ],
      blackZones: [{ square: 'd5', tone: 'red' }],
      linkedPawnStructureLabel: 'Centro simétrico cerrado italiano (c3-d3-e4 vs d6-e5)',
      rememberSummary:
        'Monta la foto c3, d3, O-O, Ab3, h3, Te1 y la ruta Cd2-f1-e3/g3; no rompas con d4 hasta que tus piezas estén detrás y el alfil esté a salvo.',
    },
  },

  'it-hungarian': {
    plies: {
      3: {
        narracion:
          '2...Cc6 defiende e5 de forma clásica, manteniendo abiertas las diagonales del alfil de f8.',
        visualArrows: [{ from: 'c6', to: 'e5', brush: 'green' }],
        visualSquares: [{ square: 'e5', brush: 'green' }],
      },
      4: {
        narracion:
          '3.Ac4 apunta de inmediato a f7 y prepara un desarrollo rapidísimo antes de definir el centro.',
        visualArrows: [{ from: 'c4', to: 'f7', brush: 'red' }],
        visualSquares: [{ square: 'f7', brush: 'red' }],
      },
      5: {
        narracion:
          '3...Ae7 es la Defensa Húngara: las Negras renuncian a la actividad de ...Ac5 para blindar f7 y evitar tácticas, pero ceden el control de d4.',
        visualArrows: [{ from: 'e7', to: 'f6', brush: 'yellow' }],
        visualSquares: [
          { square: 'e7', brush: 'yellow' },
          { square: 'd4', brush: 'blue' },
        ],
        zoneSquares: [{ square: 'd4', tone: 'blue' }],
      },
      6: {
        narracion:
          '¡Castigo inmediato a la pasividad! Como no hay alfil negro en c5 que ataque d4 ni caballo en f6, 4.d4 toma el centro entero sin necesidad de preparar c3.',
        realThreat: 'Amenaza 5.dxe5 ganando ventaja central o 5.d5 echando el caballo de c6.',
        visualArrows: [
          { from: 'd4', to: 'e5', brush: 'red' },
          { from: 'd4', to: 'c5', brush: 'green' },
        ],
        visualSquares: [
          { square: 'd4', brush: 'green' },
          { square: 'e5', brush: 'red' },
        ],
        zoneSquares: [
          { square: 'd4', tone: 'green' },
          { square: 'e4', tone: 'green' },
        ],
      },
      7: {
        narracion:
          '4...d6 sostiene e5 para no entregar el centro con ...exd4, pero encierra todavía más al alfil de e7.',
        visualArrows: [{ from: 'd6', to: 'e5', brush: 'green' }],
        visualSquares: [
          { square: 'e5', brush: 'green' },
          { square: 'e7', brush: 'yellow' },
        ],
        sidelines: [
          {
            id: 'it-hun-exd4-trap',
            kind: 'trap_punish',
            title: 'Castigar 4...exd4? con el gambito relámpago 5.c3!',
            deviator: 'b',
            triggerSan: 'exd4',
            replacesMainPly: true,
            verdict: 'imprecisa',
            whyTempting:
              'Cambiar en d4 parece aliviar la presión central, pero deja al rey negro sin desarrollo y abre líneas justo cuando f7 es vulnerable.',
            steps: [
              {
                san: 'c3',
                explanation:
                  'Ofreces un peón para despejar la diagonal de la dama y c3 para el caballo; si el rival es codicioso cae en un ataque fulminante.',
                arrows: [
                  { from: 'c3', to: 'd4', brush: 'green' },
                  { from: 'd1', to: 'd5', brush: 'blue' },
                ],
                highlightSquares: [{ square: 'f7', brush: 'red' }],
              },
              {
                san: 'dxc3',
                explanation:
                  'Aceptar el segundo peón es un error grave: abre la columna d y regala la casilla d5 a tu dama.',
                arrows: [{ from: 'd4', to: 'c3', brush: 'red' }],
                highlightSquares: [{ square: 'c3', brush: 'red' }],
              },
              {
                san: 'Qd5',
                explanation:
                  '¡Amenaza directa de mate en f7! Obliga al caballo negro a ir a la horrible casilla h6.',
                arrows: [
                  { from: 'd5', to: 'f7', brush: 'red' },
                  { from: 'c4', to: 'f7', brush: 'red' },
                ],
                highlightSquares: [{ square: 'f7', brush: 'red' }],
              },
              {
                san: 'Nh6',
                explanation:
                  'Única defensa contra el mate, tras lo cual 7.Axh6 O-O 8.Axg7 Rxg7 9.Cxc3 deja al rey negro destrozado.',
                arrows: [{ from: 'c1', to: 'h6', brush: 'green' }],
                highlightSquares: [{ square: 'h6', brush: 'red' }],
              },
            ],
            memoryRule: 'Si contra la Húngara el negro cede el centro con 4...exd4, 5.c3! castiga cualquier codicia con Dd5 sobre f7.',
          },
        ],
      },
      8: {
        narracion:
          '5.Cc3 desarrolla con ventaja espacial limpia: refuerza e4 y d5 sin tocar el peón c porque el centro ya está bajo tu control.',
        visualArrows: [
          { from: 'c3', to: 'e4', brush: 'green' },
          { from: 'c3', to: 'd5', brush: 'green' },
        ],
        visualSquares: [{ square: 'd5', brush: 'green' }],
      },
      9: {
        narracion:
          '5...Cf6 saca el caballo hacia el centro para poder enrocar y empezar a presionar sobre e4.',
        visualArrows: [{ from: 'f6', to: 'e4', brush: 'yellow' }],
        visualSquares: [{ square: 'e4', brush: 'yellow' }],
      },
      10: {
        narracion:
          '6.O-O completa el desarrollo del flanco de rey manteniendo la tensión en d4/e5; no interesa aliviar al rival cambiando en e5 todavía.',
        visualArrows: [{ from: 'f1', to: 'e1', brush: 'blue' }],
        visualSquares: [{ square: 'e1', brush: 'blue' }],
      },
      11: {
        narracion:
          '6...O-O asegura al rey negro y deja listo el recurso táctico ...Cxe4 seguido de ...d5 para romper la presión blanca.',
        visualArrows: [
          { from: 'f6', to: 'e4', brush: 'red' },
          { from: 'd6', to: 'd5', brush: 'yellow' },
        ],
        visualSquares: [
          { square: 'e4', brush: 'red' },
          { square: 'd5', brush: 'yellow' },
        ],
      },
      12: {
        narracion:
          '7.h3 quita la casilla g4 al alfil negro antes de activar tu alfil de c1 por e3, y acepta el reto táctico en el centro.',
        visualArrows: [{ from: 'h3', to: 'g4', brush: 'green' }],
        visualSquares: [{ square: 'g4', brush: 'green' }],
        sidelines: [
          {
            id: 'it-hun-dxe5-imprecise',
            kind: 'trap_avoid',
            title: 'No liberes al rival cambiando 7.dxe5? demasiado pronto',
            deviator: 'w',
            triggerSan: 'dxe5',
            replacesMainPly: true,
            verdict: 'imprecisa',
            whyTempting:
              'Cambiar en e5 y cambiar damas parece garantizar ventaja sin riesgos, pero en realidad libera la falta de espacio de la Defensa Húngara.',
            steps: [
              {
                san: 'dxe5',
                explanation:
                  'Las Negras recapturan abriendo la diagonal del alfil de c8 y cambiando damas por la columna d.',
                arrows: [{ from: 'd8', to: 'd1', brush: 'yellow' }],
                highlightSquares: [{ square: 'd1', brush: 'yellow' }],
              },
              {
                san: 'Qxd8',
                explanation:
                  'Si cambias damas, el alfil negro de e7 deja de ser pasivo y el final queda totalmente igualado.',
                arrows: [{ from: 'd1', to: 'd8', brush: 'yellow' }],
                highlightSquares: [{ square: 'd8', brush: 'yellow' }],
              },
              {
                san: 'Rxd8',
                explanation:
                  'La torre negra entra primero en la columna d abierta y desaparece toda tu ventaja de apertura.',
                arrows: [{ from: 'd8', to: 'd1', brush: 'red' }],
                highlightSquares: [{ square: 'd4', brush: 'yellow' }],
              },
            ],
            memoryRule: 'Contra una defensa apretada como la Húngara, mantén la tensión central y evita simplificaciones gratuitas.',
          },
        ],
      },
      13: {
        narracion:
          '7...Cxe4! es el golpe táctico temático del negro (el «truco del centro»): sacrifica momentáneamente el caballo para recuperar la pieza con ...d5.',
        realThreat: 'Tras 8.Cxe4 prepara 8...d5 atacando el caballo de e4 y el alfil de c4 a la vez.',
        visualArrows: [
          { from: 'e4', to: 'c3', brush: 'red' },
          { from: 'd6', to: 'd5', brush: 'red' },
        ],
        visualSquares: [
          { square: 'e4', brush: 'red' },
          { square: 'd5', brush: 'red' },
        ],
      },
      14: {
        narracion:
          '8.Cxe4 acepta el reto en el centro: ahora veremos cómo responder tácticamente al doble de peón ...d5.',
        visualArrows: [{ from: 'e4', to: 'd6', brush: 'green' }],
        visualSquares: [{ square: 'e4', brush: 'green' }],
      },
      15: {
        narracion:
          '8...d5 ataca al alfil de c4 y al caballo de e4 simultáneamente, confiando en recuperar la pieza con facilidad.',
        realThreat: 'Doble ataque de peón sobre el caballo de e4 y el alfil de c4.',
        visualArrows: [
          { from: 'd5', to: 'e4', brush: 'red' },
          { from: 'd5', to: 'c4', brush: 'red' },
        ],
        visualSquares: [
          { square: 'e4', brush: 'red' },
          { square: 'c4', brush: 'red' },
        ],
      },
      16: {
        narracion:
          '9.Cxe5! es la réplica precisa: en vez de retirarte pasivamente, contraatacas al caballo de c6 y obligas a una cascada de cambios favorable.',
        realThreat: 'Ataca el caballo de c6 y sostiene tácticamente el material.',
        visualArrows: [{ from: 'e5', to: 'c6', brush: 'red' }],
        visualSquares: [
          { square: 'e5', brush: 'green' },
          { square: 'c6', brush: 'red' },
        ],
      },
      17: {
        narracion:
          '9...Cxe5 elimina al caballo blanco, pero ahora tu peón d entra con ganancia de tiempo sobre el nuevo caballo negro.',
        visualArrows: [{ from: 'd4', to: 'e5', brush: 'green' }],
        visualSquares: [{ square: 'e5', brush: 'red' }],
      },
      18: {
        narracion:
          '10.dxe5 recaptura atacando la dama negra por la columna d semiabierta y ganando una cuña avanzada en e5.',
        realThreat: 'Abre la columna d y amenaza 11.Axd5 si el rival descuida su alfil/peón.',
        visualArrows: [
          { from: 'e5', to: 'f6', brush: 'green' },
          { from: 'd1', to: 'd8', brush: 'blue' },
        ],
        visualSquares: [
          { square: 'e5', brush: 'green' },
          { square: 'd8', brush: 'blue' },
        ],
      },
      19: {
        narracion:
          '10...dxc4 recupera la pieza capturando el alfil de c4, pero deja a las Negras con peones doblados y vulnerables en la columna c.',
        visualArrows: [{ from: 'd5', to: 'c4', brush: 'yellow' }],
        visualSquares: [
          { square: 'c4', brush: 'yellow' },
          { square: 'c7', brush: 'yellow' },
        ],
        sidelines: [
          {
            id: 'it-hun-c6-blunder',
            kind: 'trap_punish',
            title: 'Castigar 10...c6? si olvidan capturar el alfil',
            deviator: 'b',
            triggerSan: 'c6',
            replacesMainPly: true,
            verdict: 'mala',
            whyTempting:
              'Sostener d5 primero parece sólido, pero permite que tu alfil escape tranquilamente conservando un peón limpio de ventaja.',
            steps: [
              {
                san: 'Bd3',
                explanation:
                  'Salvas el alfil colocándolo en una diagonal excelente hacia h7 con un peón central limpio de ventaja.',
                arrows: [{ from: 'd3', to: 'h7', brush: 'green' }],
                highlightSquares: [
                  { square: 'd3', brush: 'green' },
                  { square: 'e5', brush: 'green' },
                ],
              },
              {
                san: 'Qc7',
                explanation:
                  'Las Negras intentan presionar sobre tu peón extra de e5.',
                arrows: [{ from: 'c7', to: 'e5', brush: 'yellow' }],
                highlightSquares: [{ square: 'e5', brush: 'yellow' }],
              },
              {
                san: 'Bf4',
                explanation:
                  'Desarrollas defendiendo e5 con naturalidad y consolidando tu peón de más sin contrajuego negro.',
                arrows: [{ from: 'f4', to: 'e5', brush: 'green' }],
                highlightSquares: [{ square: 'e5', brush: 'green' }],
              },
            ],
            memoryRule: 'Tras 10.dxe5, si las Negras no capturan en c4, retira el alfil a d3 y consolida tu peón extra de e5.',
          },
        ],
      },
      20: {
        narracion:
          '11.Dh5 activa la dama mirando hacia f7 y h7, impide que las Negras consoliden con comodidad y despeja d1 para la torre.',
        visualArrows: [
          { from: 'h5', to: 'f7', brush: 'red' },
          { from: 'f1', to: 'd1', brush: 'blue' },
        ],
        visualSquares: [
          { square: 'h5', brush: 'green' },
          { square: 'f7', brush: 'red' },
        ],
      },
      21: {
        narracion:
          '11...a5 prepara activar la torre de a8 por a6 o ganar espacio en el flanco de dama para sostener el peón avanzado de c4.',
        visualArrows: [{ from: 'a8', to: 'a6', brush: 'yellow' }],
        visualSquares: [{ square: 'a5', brush: 'yellow' }],
      },
      22: {
        narracion:
          '12.Td1 conquista de inmediato la columna d abierta con ganancia de tiempo sobre la dama negra.',
        realThreat: 'Ataca directamente a la dama negra de d8.',
        visualArrows: [{ from: 'd1', to: 'd8', brush: 'red' }],
        visualSquares: [
          { square: 'd1', brush: 'green' },
          { square: 'd8', brush: 'red' },
        ],
        zoneSquares: [
          { square: 'd1', tone: 'green' },
          { square: 'd4', tone: 'green' },
          { square: 'd7', tone: 'green' },
        ],
      },
      23: {
        narracion:
          '12...De8 aparta la dama de la columna d buscando activarla por c6 o g6 para disputar el control central.',
        visualArrows: [{ from: 'e8', to: 'c6', brush: 'yellow' }],
        visualSquares: [{ square: 'c6', brush: 'yellow' }],
      },
      24: {
        narracion:
          '13.De2 apunta ahora directamente al peón doblado de c4, que queda sin apoyo de peones y listo para caer.',
        realThreat: 'Amenaza 14.Dxc4 recuperando el peón con estructura superior.',
        visualArrows: [{ from: 'e2', to: 'c4', brush: 'red' }],
        visualSquares: [{ square: 'c4', brush: 'red' }],
      },
      25: {
        narracion:
          '13...Dc6 centraliza la dama para defender c4 y presionar g2; las Blancas siguen con Ae3 y Tad1 manteniendo presión limpia en la columna d.',
        visualArrows: [
          { from: 'c6', to: 'c4', brush: 'yellow' },
          { from: 'c6', to: 'g2', brush: 'red' },
        ],
        visualSquares: [
          { square: 'c4', brush: 'yellow' },
          { square: 'g2', brush: 'red' },
        ],
      },
    },
    planVisuals: {
      structureHighlights: [
        { square: 'e5', brush: 'green' },
        { square: 'c4', brush: 'red' },
        { square: 'c7', brush: 'red' },
      ],
      structureZones: [
        { square: 'd1', tone: 'green' },
        { square: 'd5', tone: 'green' },
        { square: 'c4', tone: 'red' },
      ],
      structureArrows: [{ from: 'd1', to: 'd8', brush: 'green' }],
      whiteArrows: [
        { from: 'e2', to: 'c4', brush: 'red' },
        { from: 'c1', to: 'e3', brush: 'green' },
        { from: 'd1', to: 'd4', brush: 'blue' },
      ],
      whiteHighlights: [
        { square: 'c4', brush: 'red' },
        { square: 'e5', brush: 'green' },
      ],
      whiteZones: [
        { square: 'd4', tone: 'green' },
        { square: 'e5', tone: 'green' },
      ],
      blackArrows: [
        { from: 'c8', to: 'e6', brush: 'yellow' },
        { from: 'f8', to: 'd8', brush: 'yellow' },
      ],
      blackHighlights: [
        { square: 'c4', brush: 'yellow' },
        { square: 'g2', brush: 'red' },
      ],
      blackZones: [{ square: 'c4', tone: 'yellow' }],
      linkedPawnStructureLabel: 'Columna d abierta y cuña e5 contra peones doblados negros en c4/c7',
      rememberSummary:
        'Contra 3...Ae7 golpea enseguida con 4.d4; si responden con el truco ...Cxe4 y ...d5, contraataca con Cxe5 y domina la columna d con Td1.',
    },
  },

  'it-modern-d3-a4': {
    plies: {
      3: {
        narracion:
          '2...Cc6 defiende e5 desarrollando con naturalidad y prepara disputar el centro.',
        visualArrows: [{ from: 'c6', to: 'e5', brush: 'green' }],
        visualSquares: [{ square: 'e5', brush: 'green' }],
      },
      4: {
        narracion:
          '3.Ac4 apunta a f7 y abre la puerta al sistema moderno de élite con c3, d3 y a4.',
        visualArrows: [{ from: 'c4', to: 'f7', brush: 'red' }],
        visualSquares: [{ square: 'f7', brush: 'red' }],
      },
      5: {
        narracion:
          '3...Ac5 coloca el alfil negro en su diagonal más activa apuntando a f2.',
        visualArrows: [{ from: 'c5', to: 'f2', brush: 'red' }],
        visualSquares: [{ square: 'f2', brush: 'red' }],
      },
      6: {
        narracion:
          '4.c3 controla d4 y guarda la opción tanto de romper con d4 como de construir el sistema moderno con d3 y a4.',
        visualArrows: [
          { from: 'c3', to: 'd4', brush: 'green' },
          { from: 'c4', to: 'b3', brush: 'blue' },
        ],
        visualSquares: [{ square: 'd4', brush: 'green' }],
      },
      7: {
        narracion:
          '4...Cf6 ataca inmediatamente el peón de e4 obligándote a definir el ritmo de la partida.',
        realThreat: 'Ataca el peón blanco de e4.',
        visualArrows: [{ from: 'f6', to: 'e4', brush: 'red' }],
        visualSquares: [{ square: 'e4', brush: 'red' }],
      },
      8: {
        narracion:
          '5.d3 sostiene e4 sin ceder simplificaciones; el centro permanece flexible para que tú decidas cuándo y dónde abrir el juego.',
        visualArrows: [
          { from: 'd3', to: 'e4', brush: 'green' },
          { from: 'd3', to: 'c4', brush: 'green' },
        ],
        visualSquares: [{ square: 'e4', brush: 'green' }],
      },
      9: {
        narracion:
          '5...a6 crea el escondite a7 para el alfil negro y prepara la expansión ...b5 en el flanco de dama.',
        visualArrows: [
          { from: 'c5', to: 'a7', brush: 'blue' },
          { from: 'b7', to: 'b5', brush: 'yellow' },
        ],
        visualSquares: [{ square: 'b5', brush: 'yellow' }],
      },
      10: {
        narracion:
          '6.O-O pone al rey a salvo y prepara Te1 sin comprometer aún la posición de tu alfil ni del peón a.',
        visualArrows: [{ from: 'f1', to: 'e1', brush: 'blue' }],
        visualSquares: [{ square: 'e1', brush: 'blue' }],
      },
      11: {
        narracion:
          '6...d6 refuerza e5 y abre la diagonal de c8, manteniendo intacta la amenaza posicional de expandirse con ...b5.',
        visualArrows: [
          { from: 'd6', to: 'e5', brush: 'green' },
          { from: 'b7', to: 'b5', brush: 'red' },
        ],
        visualSquares: [{ square: 'b5', brush: 'red' }],
      },
      12: {
        narracion:
          '7.a4! es la marca registrada de la Italiana Moderna de élite: frena en seco la expansión negra ...b5 y prepara ganar espacio con a5.',
        visualArrows: [
          { from: 'a4', to: 'b5', brush: 'green' },
          { from: 'a4', to: 'a5', brush: 'blue' },
        ],
        visualSquares: [
          { square: 'a4', brush: 'green' },
          { square: 'b5', brush: 'green' },
        ],
        zoneSquares: [
          { square: 'a4', tone: 'green' },
          { square: 'b5', tone: 'green' },
          { square: 'a5', tone: 'blue' },
        ],
      },
      13: {
        narracion:
          '7...Aa7 aparta el alfil antes de que b4 o d4 lo golpeen y mantiene la presión latente sobre f2.',
        visualArrows: [{ from: 'a7', to: 'f2', brush: 'red' }],
        visualSquares: [{ square: 'a7', brush: 'yellow' }],
        sidelines: [
          {
            id: 'it-mod-a5-weak-b5',
            kind: 'rival_alt',
            title: 'Desvío típico: 7...a5?! regalando la casilla b5',
            deviator: 'b',
            triggerSan: 'a5',
            replacesMainPly: true,
            verdict: 'imprecisa',
            whyTempting:
              'Las Negras quieren frenar a5 y b4, pero tras haber jugado ya ...a6 pierden un tiempo entero y abandonan para siempre la casilla b5.',
            steps: [
              {
                san: 'Bb5',
                explanation:
                  'Aprovechas al instante el hueco que dejó ...a5: el alfil se instala en b5 clavando el caballo sin que ningún peón pueda echarlo.',
                arrows: [{ from: 'b5', to: 'e8', brush: 'green' }],
                highlightSquares: [
                  { square: 'b5', brush: 'green' },
                  { square: 'c6', brush: 'red' },
                ],
              },
              {
                san: 'O-O',
                explanation:
                  'Las Negras se ven forzadas a enrocar para salir de la clavada.',
                arrows: [{ from: 'e8', to: 'g8', brush: 'yellow' }],
                highlightSquares: [{ square: 'c6', brush: 'yellow' }],
              },
              {
                san: 'Nbd2',
                explanation:
                  'Sigues con tu desarrollo natural (Te1, Cf1) disfrutando de ventaja espacial gratis y control permanente de b5.',
                arrows: [{ from: 'd2', to: 'c4', brush: 'blue' }],
                highlightSquares: [{ square: 'b5', brush: 'green' }],
              },
            ],
            memoryRule: 'Si el rival juega ...a6 y luego ...a5, ocupa enseguida el hueco de b5 con tu alfil o caballo.',
          },
        ],
      },
      14: {
        narracion:
          '8.Te1 sostiene e4 y despeja la casilla f1 para el clásico reagrupamiento del caballo blanco hacia el flanco de rey.',
        visualArrows: [
          { from: 'e1', to: 'e4', brush: 'green' },
          { from: 'b1', to: 'd2', brush: 'blue' },
        ],
        visualSquares: [{ square: 'f1', brush: 'blue' }],
      },
      15: {
        narracion:
          '8...O-O asegura al rey negro antes de definir la batalla en el centro.',
        visualArrows: [{ from: 'f8', to: 'e8', brush: 'blue' }],
        visualSquares: [{ square: 'g8', brush: 'yellow' }],
      },
      16: {
        narracion:
          '9.h3 previene la clavada ...Ag4 y quita g4 al caballo de f6, garantizando maniobras tranquilas.',
        visualArrows: [{ from: 'h3', to: 'g4', brush: 'green' }],
        visualSquares: [{ square: 'g4', brush: 'green' }],
      },
      17: {
        narracion:
          '9...h6 hace la misma profilaxis sobre g5 para que ni el alfil ni el caballo blanco molesten al caballo de f6.',
        visualArrows: [{ from: 'h6', to: 'g5', brush: 'yellow' }],
        visualSquares: [{ square: 'g5', brush: 'yellow' }],
      },
      18: {
        narracion:
          '10.Cbd2 activa el caballo de dama con flexibilidad total: puede ir a f1-g3 o saltar a c4 en cuanto el alfil negro salga a e6.',
        visualArrows: [
          { from: 'd2', to: 'f1', brush: 'blue' },
          { from: 'd2', to: 'c4', brush: 'green' },
        ],
        visualSquares: [
          { square: 'f1', brush: 'blue' },
          { square: 'c4', brush: 'green' },
        ],
      },
      19: {
        narracion:
          '10...Ae6 reta a tu alfil de c4 por la diagonal a2-g8; ahora llega el momento exacto de retirar a b3 en vez de precipitarte con d4.',
        visualArrows: [{ from: 'e6', to: 'c4', brush: 'red' }],
        visualSquares: [
          { square: 'e6', brush: 'yellow' },
          { square: 'c4', brush: 'red' },
        ],
        sidelines: [
          {
            id: 'it-mod-nh5-nxe5',
            kind: 'trap_punish',
            title: 'Castigar 10...Ch5? con el golpe táctico 11.Cxe5!',
            deviator: 'b',
            triggerSan: 'Nh5',
            replacesMainPly: true,
            verdict: 'mala',
            whyTempting:
              'Saltar a h5 buscando f4 parece muy agresivo en la Italiana, pero deja el caballo de h5 completamente sin defensa.',
            steps: [
              {
                san: 'Nxe5',
                explanation:
                  '¡Truco táctico estrella de la Italiana Moderna! Abres el ataque descubierto de tu dama de d1 contra el caballo colgado de h5.',
                arrows: [
                  { from: 'e5', to: 'c6', brush: 'red' },
                  { from: 'd1', to: 'h5', brush: 'red' },
                ],
                highlightSquares: [
                  { square: 'e5', brush: 'green' },
                  { square: 'h5', brush: 'red' },
                ],
              },
              {
                san: 'Nxe5',
                explanation:
                  'Las Negras capturan tu caballo para no perder material de inmediato, pero no pueden salvar al caballo de h5.',
                arrows: [{ from: 'c6', to: 'e5', brush: 'yellow' }],
                highlightSquares: [{ square: 'h5', brush: 'red' }],
              },
              {
                san: 'Qxh5',
                explanation:
                  'Recuperas el caballo con un peón central limpio de ventaja (el de e5) y posición completamente sana.',
                arrows: [{ from: 'd1', to: 'h5', brush: 'green' }],
                highlightSquares: [{ square: 'h5', brush: 'green' }],
              },
            ],
            memoryRule: 'En la Italiana con c3-d3, si el rival salta ...Ch5 con tu dama libre en d1, revisa siempre Cxe5! atacando h5 a la descubierta.',
          },
        ],
      },
      20: {
        narracion:
          '11.Ab3 salva el alfil conservándolo en la diagonal de f7; si las Negras cambian en b3, tu dama o peón a quedarán muy activos.',
        visualArrows: [
          { from: 'b3', to: 'f7', brush: 'red' },
          { from: 'a4', to: 'a5', brush: 'blue' },
        ],
        visualSquares: [{ square: 'b3', brush: 'green' }],
        sidelines: [
          {
            id: 'it-mod-d4-premature',
            kind: 'trap_avoid',
            title: 'Evitar 11.d4? antes de retirar el alfil de c4',
            deviator: 'w',
            triggerSan: 'd4',
            replacesMainPly: true,
            verdict: 'imprecisa',
            whyTempting:
              'Romper con d4 parece lógico porque ya tienes Te1 y h3, pero el peón de d3 era el único peón que sostenía c4.',
            steps: [
              {
                san: 'Bxc4',
                explanation:
                  'Las Negras eliminan enseguida tu alfil bueno obligando al caballo de d2 a desviarse a c4.',
                arrows: [{ from: 'e6', to: 'c4', brush: 'red' }],
                highlightSquares: [{ square: 'c4', brush: 'red' }],
              },
              {
                san: 'Nxc4',
                explanation:
                  'El caballo recaptura, pero deja de defender e4 y queda expuesto a un golpe central.',
                arrows: [{ from: 'd2', to: 'c4', brush: 'yellow' }],
                highlightSquares: [{ square: 'e4', brush: 'red' }],
              },
              {
                san: 'exd4',
                explanation:
                  'Tras 13.cxd4 d5! las Negras hacen un doble sobre tu centro e4 y tu caballo de c4, tomando la iniciativa.',
                arrows: [
                  { from: 'e5', to: 'd4', brush: 'red' },
                  { from: 'd6', to: 'd5', brush: 'red' },
                ],
                highlightSquares: [{ square: 'd5', brush: 'red' }],
              },
            ],
            memoryRule: 'Con el alfil todavía en c4 frente a ...Ae6, retira primero a Ab3 antes de empujar d4.',
          },
        ],
      },
      21: {
        narracion:
          '11...Te8 apoya e5 y prepara un eventual ...d5 para contragolpear en el centro.',
        visualArrows: [
          { from: 'e8', to: 'e5', brush: 'green' },
          { from: 'd6', to: 'd5', brush: 'blue' },
        ],
        visualSquares: [{ square: 'd5', brush: 'blue' }],
      },
      22: {
        narracion:
          '12.a5! fija definitivamente el flanco de dama negro: inmoviliza el peón de b7, quita la casilla b6 y da espacio extra a tu dama y torres.',
        visualArrows: [{ from: 'a5', to: 'b6', brush: 'green' }],
        visualSquares: [
          { square: 'a5', brush: 'green' },
          { square: 'b6', brush: 'green' },
          { square: 'b7', brush: 'red' },
        ],
        zoneSquares: [
          { square: 'a5', tone: 'green' },
          { square: 'b6', tone: 'green' },
          { square: 'b7', tone: 'red' },
        ],
      },
      23: {
        narracion:
          '12...Axb3 resuelve la tensión de alfiles para liberar la casilla e6 y simplificar un atacante clave.',
        visualArrows: [{ from: 'e6', to: 'b3', brush: 'yellow' }],
        visualSquares: [{ square: 'b3', brush: 'yellow' }],
      },
      24: {
        narracion:
          '13.Dxb3 recaptura con la dama atacando de inmediato el peón fijado de b7 y dejando despejada la primera fila para tus torres.',
        realThreat: 'Presiona el peón de b7 y apunta también hacia f7.',
        visualArrows: [
          { from: 'b3', to: 'b7', brush: 'red' },
          { from: 'b3', to: 'f7', brush: 'yellow' },
        ],
        visualSquares: [{ square: 'b7', brush: 'red' }],
      },
      25: {
        narracion:
          '13...Dd7 defiende b7 y conecta torres; las Blancas siguen con Cf1-g3 y Ae3 manteniendo ventaja de espacio en el flanco de dama sin debilidades.',
        visualArrows: [
          { from: 'd7', to: 'b7', brush: 'yellow' },
          { from: 'd2', to: 'f1', brush: 'blue' },
        ],
        visualSquares: [{ square: 'b7', brush: 'yellow' }],
      },
    },
    planVisuals: {
      structureHighlights: [
        { square: 'a5', brush: 'green' },
        { square: 'b7', brush: 'red' },
        { square: 'c3', brush: 'green' },
        { square: 'd3', brush: 'green' },
        { square: 'e4', brush: 'green' },
      ],
      structureZones: [
        { square: 'a5', tone: 'green' },
        { square: 'b6', tone: 'green' },
        { square: 'b7', tone: 'red' },
      ],
      structureArrows: [
        { from: 'a5', to: 'b6', brush: 'green' },
        { from: 'd3', to: 'd4', brush: 'blue' },
      ],
      whiteArrows: [
        { from: 'd2', to: 'f1', brush: 'green' },
        { from: 'f1', to: 'g3', brush: 'green' },
        { from: 'b3', to: 'b7', brush: 'red' },
        { from: 'c1', to: 'e3', brush: 'blue' },
      ],
      whiteHighlights: [
        { square: 'b7', brush: 'red' },
        { square: 'f5', brush: 'green' },
      ],
      whiteZones: [
        { square: 'a5', tone: 'green' },
        { square: 'b6', tone: 'green' },
        { square: 'f5', tone: 'blue' },
      ],
      blackArrows: [
        { from: 'd6', to: 'd5', brush: 'red' },
        { from: 'c6', to: 'e7', brush: 'yellow' },
        { from: 'e7', to: 'g6', brush: 'yellow' },
      ],
      blackHighlights: [
        { square: 'd5', brush: 'red' },
        { square: 'f2', brush: 'red' },
      ],
      blackZones: [{ square: 'd5', tone: 'red' }],
      linkedPawnStructureLabel: 'Fijación en el flanco de dama (a5 vs a6-b7) y centro flexible c3-d3-e4',
      rememberSummary:
        'Juega a4 en cuanto veas ...a6 para frenar ...b5, retira a Ab3 antes de tocar d4 y fija b7 con a5 mientras reagrupas Cd2-f1-g3.',
    },
  },

  'it-two-knights-d3': {
    plies: {
      3: {
        narracion:
          '2...Cc6 defiende e5 desarrollando con naturalidad.',
        visualArrows: [{ from: 'c6', to: 'e5', brush: 'green' }],
        visualSquares: [{ square: 'e5', brush: 'green' }],
      },
      4: {
        narracion:
          '3.Ac4 coloca el alfil sobre la diagonal de f7 y pregunta a las Negras cómo van a organizar sus piezas.',
        visualArrows: [{ from: 'c4', to: 'f7', brush: 'red' }],
        visualSquares: [{ square: 'f7', brush: 'red' }],
      },
      5: {
        narracion:
          '3...Cf6 es la Defensa de los Dos Caballos: contraataca e4 de inmediato invitándote a la táctica salvaje de 4.Cg5.',
        realThreat: 'Ataca directamente el peón de e4.',
        visualArrows: [{ from: 'f6', to: 'e4', brush: 'red' }],
        visualSquares: [{ square: 'e4', brush: 'red' }],
      },
      6: {
        narracion:
          '4.d3 es la elección práctica de Gran Maestro: defiendes e4 de golpe, niegas los trucos de 4.Cg5 y llevas al rival a tu terreno posicional.',
        visualArrows: [
          { from: 'd3', to: 'e4', brush: 'green' },
          { from: 'd3', to: 'c4', brush: 'green' },
        ],
        visualSquares: [{ square: 'e4', brush: 'green' }],
      },
      7: {
        narracion:
          '4...Ac5 transpone a una estructura de Giuoco Pianissimo donde ambos alfiles miran los puntos débiles f2 y f7.',
        visualArrows: [{ from: 'c5', to: 'f2', brush: 'red' }],
        visualSquares: [{ square: 'f2', brush: 'red' }],
        sidelines: [
          {
            id: 'it-2k-be7-alt',
            kind: 'rival_alt',
            title: 'Desvío sólido: 4...Ae7 evitando tensiones en c5',
            deviator: 'b',
            triggerSan: 'Be7',
            replacesMainPly: true,
            verdict: 'buena',
            whyTempting:
              'Un jugador posicional prefiere colocar el alfil en e7 para evitar golpes sobre c5 y preparar un ...d5 sólido.',
            steps: [
              {
                san: 'O-O',
                explanation:
                  'Enrocas sin prisa manteniendo toda la flexibilidad de tu estructura c3-d3-e4.',
                arrows: [{ from: 'f1', to: 'e1', brush: 'blue' }],
                highlightSquares: [{ square: 'e1', brush: 'blue' }],
              },
              {
                san: 'O-O',
                explanation:
                  'Las Negras aseguran su rey y preparan ...d6 o ...d5.',
                arrows: [{ from: 'd7', to: 'd5', brush: 'yellow' }],
                highlightSquares: [{ square: 'd5', brush: 'yellow' }],
              },
              {
                san: 'Re1',
                explanation:
                  'Sobredifiendes e4, evitas ...d5 táctico y sigues con c3 y Cd2-f1-g3 con ligera ventaja de espacio.',
                arrows: [
                  { from: 'e1', to: 'e4', brush: 'green' },
                  { from: 'c2', to: 'c3', brush: 'blue' },
                ],
                highlightSquares: [{ square: 'e4', brush: 'green' }],
              },
            ],
            memoryRule: 'Contra 4...Ae7 aplica exactamente el mismo esquema tranquilo: O-O, Te1, c3 y Cd2-f1-g3.',
          },
        ],
      },
      8: {
        narracion:
          '5.c3 quita la casilla d4 al caballo negro y prepara el sostén de una futura ruptura central d4.',
        visualArrows: [
          { from: 'c3', to: 'd4', brush: 'green' },
          { from: 'd3', to: 'd4', brush: 'blue' },
        ],
        visualSquares: [{ square: 'd4', brush: 'blue' }],
      },
      9: {
        narracion:
          '5...d6 sostiene e5 y abre paso al alfil de c8 hacia e6 o g4.',
        visualArrows: [
          { from: 'd6', to: 'e5', brush: 'green' },
          { from: 'c8', to: 'e6', brush: 'yellow' },
        ],
        visualSquares: [{ square: 'e6', brush: 'yellow' }],
      },
      10: {
        narracion:
          '6.O-O despeja f1 para Te1 y completa la seguridad del rey antes de iniciar el reagrupamiento de piezas.',
        visualArrows: [{ from: 'f1', to: 'e1', brush: 'blue' }],
        visualSquares: [{ square: 'e1', brush: 'blue' }],
      },
      11: {
        narracion:
          '6...a5 es la alternativa moderna a ...a6: frena de una vez b4 y prepara ...Aa7, pero concede para siempre la casilla b5 a tus piezas.',
        visualArrows: [
          { from: 'a5', to: 'b4', brush: 'yellow' },
          { from: 'c4', to: 'b5', brush: 'green' },
        ],
        visualSquares: [
          { square: 'b4', brush: 'yellow' },
          { square: 'b5', brush: 'green' },
        ],
        zoneSquares: [{ square: 'b5', tone: 'green' }],
      },
      12: {
        narracion:
          '7.Te1 defiende e4 a largo plazo y deja lista la casilla f1 para el caballo de dama.',
        visualArrows: [{ from: 'e1', to: 'e4', brush: 'green' }],
        visualSquares: [{ square: 'e4', brush: 'green' }],
      },
      13: {
        narracion:
          '7...O-O pone a salvo al rey negro antes de retar a tu alfil de c4.',
        visualArrows: [{ from: 'f8', to: 'e8', brush: 'blue' }],
        visualSquares: [{ square: 'g8', brush: 'yellow' }],
      },
      14: {
        narracion:
          '8.h3 quita g4 a las piezas negras para que no haya clavadas ni saltos molestos mientras preparas d4.',
        visualArrows: [{ from: 'h3', to: 'g4', brush: 'green' }],
        visualSquares: [{ square: 'g4', brush: 'green' }],
      },
      15: {
        narracion:
          '8...Ae6 ofrece el cambio de alfiles atacando c4; ¡ojo ahora porque el peón de d3 es el único sostén de tu alfil de c4!',
        realThreat: 'Presiona el alfil blanco de c4 (defendido solo por d3).',
        visualArrows: [{ from: 'e6', to: 'c4', brush: 'red' }],
        visualSquares: [
          { square: 'c4', brush: 'red' },
          { square: 'd3', brush: 'yellow' },
        ],
      },
      16: {
        narracion:
          '9.Ab5! aprovecha el hueco que dejó 6...a5: salvas tu alfil ganando una clavada molesta sobre c6 y despejando el camino para d4 sin perder pieza.',
        visualArrows: [
          { from: 'b5', to: 'c6', brush: 'green' },
          { from: 'd3', to: 'd4', brush: 'blue' },
        ],
        visualSquares: [
          { square: 'b5', brush: 'green' },
          { square: 'c6', brush: 'red' },
        ],
        sidelines: [
          {
            id: 'it-2k-d4-hangs-bishop',
            kind: 'trap_avoid',
            title: '¡Trampa clásica! 9.d4?? cuelga el alfil de c4',
            deviator: 'w',
            triggerSan: 'd4',
            replacesMainPly: true,
            verdict: 'trampa',
            whyTempting:
              'Ya tienes c3, Te1 y h3, así que romper con d4 parece de manual... pero el peón de d3 era el único defensor del alfil de c4 frente a ...Ae6.',
            steps: [
              {
                san: 'exd4',
                explanation:
                  'Las Negras abren primero el centro antes de cobrar la pieza colgada.',
                arrows: [{ from: 'e5', to: 'd4', brush: 'red' }],
                highlightSquares: [{ square: 'c4', brush: 'red' }],
              },
              {
                san: 'cxd4',
                explanation:
                  'Recapturas creyendo haber montado el centro ideal d4-e4, pero el alfil de c4 sigue indefenso y el alfil negro de c5 tiene un jaque intermedio letal.',
                arrows: [{ from: 'c5', to: 'b4', brush: 'red' }],
                highlightSquares: [{ square: 'c4', brush: 'red' }],
              },
              {
                san: 'Bb4+',
                explanation:
                  '¡Jugada intermedia ganadora! El alfil negro escapa del ataque de d4 CON JAQUE y además ataca tu torre de e1.',
                arrows: [
                  { from: 'b4', to: 'e1', brush: 'red' },
                  { from: 'e6', to: 'c4', brush: 'red' },
                ],
                highlightSquares: [
                  { square: 'b4', brush: 'red' },
                  { square: 'c4', brush: 'red' },
                ],
              },
              {
                san: 'Bd2',
                explanation:
                  'Si tapas con 11.Ad2 viene 11...Axc4! (y tras 12.Axb4 axb4 las Negras ganan un alfil limpio); y si 11.Cbd2, 11...Axc4 12.Cxc4 Axe1 gana calidad limpia.',
                arrows: [{ from: 'e6', to: 'c4', brush: 'red' }],
                highlightSquares: [{ square: 'c4', brush: 'red' }],
              },
            ],
            memoryRule: 'Con tu alfil en c4, peón en d3 y alfil rival en e6, d4?? cuelga el alfil tras ...exd4 cxd4 ...Ab4+!: retira el alfil primero.',
          },
        ],
      },
      17: {
        narracion:
          '9...Ce7 aparta el caballo del acoso en c6 para viajar hacia g6 y preparar ...c6 que expulsaría a tu alfil de b5.',
        visualArrows: [
          { from: 'e7', to: 'g6', brush: 'yellow' },
          { from: 'c7', to: 'c6', brush: 'yellow' },
        ],
        visualSquares: [{ square: 'g6', brush: 'yellow' }],
      },
      18: {
        narracion:
          '10.d4! Ahora SÍ es el momento exacto de golpear el centro: tu alfil ya está a salvo en b5 y atacas a la vez al alfil de c5 y al centro negro.',
        realThreat: 'Ataca al alfil de c5 y presiona el peón de e5.',
        visualArrows: [
          { from: 'd4', to: 'c5', brush: 'red' },
          { from: 'd4', to: 'e5', brush: 'red' },
        ],
        visualSquares: [
          { square: 'd4', brush: 'green' },
          { square: 'c5', brush: 'red' },
        ],
        zoneSquares: [
          { square: 'd4', tone: 'green' },
          { square: 'e4', tone: 'green' },
        ],
      },
      19: {
        narracion:
          '10...Ab6 conserva el alfil mirando hacia f2 y evita abrir todavía el centro.',
        visualArrows: [{ from: 'b6', to: 'f2', brush: 'red' }],
        visualSquares: [{ square: 'b6', brush: 'yellow' }],
      },
      20: {
        narracion:
          '11.Cbd2 desarrolla defendiendo e4 y preparando instalar el caballo en f1-g3 o en c4 para incomodar al alfil de b6.',
        visualArrows: [
          { from: 'd2', to: 'e4', brush: 'green' },
          { from: 'd2', to: 'c4', brush: 'blue' },
        ],
        visualSquares: [{ square: 'c4', brush: 'blue' }],
      },
      21: {
        narracion:
          '11...Cg6 completa el viaje del caballo negro al flanco de rey, vigilando f4 y defendiendo e5.',
        visualArrows: [
          { from: 'g6', to: 'f4', brush: 'yellow' },
          { from: 'g6', to: 'e5', brush: 'green' },
        ],
        visualSquares: [{ square: 'f4', brush: 'yellow' }],
      },
      22: {
        narracion:
          '12.a4 fija el peón negro de a5 y quita la casilla b5 a las piezas negras, consolidando tu ventaja de espacio en ambos sectores.',
        visualArrows: [{ from: 'a4', to: 'b5', brush: 'green' }],
        visualSquares: [
          { square: 'a4', brush: 'green' },
          { square: 'a5', brush: 'yellow' },
        ],
      },
      23: {
        narracion:
          '12...exd4 cede la tensión central antes de que cierres con d5, buscando después golpear con ...c6 y ...d5.',
        visualArrows: [{ from: 'e5', to: 'd4', brush: 'yellow' }],
        visualSquares: [{ square: 'd4', brush: 'yellow' }],
        sidelines: [
          {
            id: 'it-2k-d5-mistake',
            kind: 'trap_punish',
            title: 'Castigar 12...d5? prematuro con 13.exd5 y 14.Cxe5!',
            deviator: 'b',
            triggerSan: 'd5',
            replacesMainPly: true,
            verdict: 'imprecisa',
            whyTempting:
              'Contraatacar en el centro parece activo, pero deja el peón de e5 sobrecargado frente a tu torre de e1.',
            steps: [
              {
                san: 'exd5',
                explanation:
                  'Abres de golpe la columna e donde ya espera tu torre de e1.',
                arrows: [{ from: 'e1', to: 'e5', brush: 'green' }],
                highlightSquares: [{ square: 'e5', brush: 'red' }],
              },
              {
                san: 'Bxd5',
                explanation:
                  'El alfil recaptura, pero deja de defender e5 y el centro negro se tambalea.',
                arrows: [{ from: 'e6', to: 'd5', brush: 'yellow' }],
                highlightSquares: [{ square: 'e5', brush: 'red' }],
              },
              {
                san: 'dxe5',
                explanation:
                  'Ganas el peón central atacando al caballo de f6 con clara ventaja de espacio y material.',
                arrows: [{ from: 'e5', to: 'f6', brush: 'red' }],
                highlightSquares: [
                  { square: 'e5', brush: 'green' },
                  { square: 'f6', brush: 'red' },
                ],
              },
            ],
            memoryRule: 'Cuando tu torre ya domina e1 y el rival rompe con ...d5 sin sostén, cambia en d5 y cobra el peón de e5.',
          },
        ],
      },
      24: {
        narracion:
          '13.cxd4 reconstruye el centro ideal blanco d4-e4 con gran dominio espacial y líneas abiertas para tus piezas.',
        visualArrows: [
          { from: 'd4', to: 'e5', brush: 'green' },
          { from: 'e4', to: 'd5', brush: 'green' },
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
      25: {
        narracion:
          '13...c6 pregunta al alfil de b5 y prepara ...d5; tras 14.Af1 o 14.Ad3 las Blancas conservan su imponente centro d4-e4.',
        visualArrows: [
          { from: 'c6', to: 'b5', brush: 'red' },
          { from: 'b5', to: 'd3', brush: 'blue' },
        ],
        visualSquares: [
          { square: 'b5', brush: 'red' },
          { square: 'd3', brush: 'blue' },
        ],
      },
    },
    planVisuals: {
      structureHighlights: [
        { square: 'd4', brush: 'green' },
        { square: 'e4', brush: 'green' },
        { square: 'c6', brush: 'yellow' },
        { square: 'd6', brush: 'yellow' },
      ],
      structureZones: [
        { square: 'd4', tone: 'green' },
        { square: 'e4', tone: 'green' },
        { square: 'd5', tone: 'blue' },
      ],
      structureArrows: [
        { from: 'd4', to: 'd5', brush: 'blue' },
        { from: 'e4', to: 'e5', brush: 'blue' },
      ],
      whiteArrows: [
        { from: 'b5', to: 'd3', brush: 'green' },
        { from: 'd2', to: 'c4', brush: 'green' },
        { from: 'c1', to: 'e3', brush: 'blue' },
      ],
      whiteHighlights: [
        { square: 'd4', brush: 'green' },
        { square: 'e4', brush: 'green' },
      ],
      whiteZones: [
        { square: 'd4', tone: 'green' },
        { square: 'e4', tone: 'green' },
      ],
      blackArrows: [
        { from: 'd6', to: 'd5', brush: 'red' },
        { from: 'g6', to: 'f4', brush: 'yellow' },
      ],
      blackHighlights: [
        { square: 'd5', brush: 'red' },
        { square: 'f4', brush: 'yellow' },
      ],
      blackZones: [{ square: 'd5', tone: 'red' }],
      linkedPawnStructureLabel: 'Centro clásico blanco d4-e4 frente a la barrera negra c6-d6',
      rememberSummary:
        'Contra 3...Cf6, 4.d3 te devuelve a tu terreno; aprovecha 6...a5 saltando con Ab5 antes de romper con d4, ¡y jamás empujes d4 colgando c4!',
    },
  },

  'it-giuoco-piano-c3': {
    plies: {
      3: {
        narracion:
          '2...Cc6 defiende e5 desarrollando de forma natural.',
        visualArrows: [{ from: 'c6', to: 'e5', brush: 'green' }],
        visualSquares: [{ square: 'e5', brush: 'green' }],
      },
      4: {
        narracion:
          '3.Ac4 apunta a f7 preparando el ataque clásico sobre el centro.',
        visualArrows: [{ from: 'c4', to: 'f7', brush: 'red' }],
        visualSquares: [{ square: 'f7', brush: 'red' }],
      },
      5: {
        narracion:
          '3...Ac5 entra en el Giuoco Piano: las Negras colocan su alfil en una casilla activa, pero también expuesta a tu futuro golpe d4.',
        visualArrows: [
          { from: 'c5', to: 'f2', brush: 'red' },
          { from: 'd2', to: 'd4', brush: 'blue' },
        ],
        visualSquares: [{ square: 'c5', brush: 'yellow' }],
      },
      6: {
        narracion:
          '4.c3 anuncia directamente tu intención clásica: sostener la ruptura inmediata 5.d4 para recapturar con peón y apoderarte del centro.',
        visualArrows: [
          { from: 'c3', to: 'd4', brush: 'green' },
          { from: 'd2', to: 'd4', brush: 'blue' },
        ],
        visualSquares: [{ square: 'd4', brush: 'blue' }],
      },
      7: {
        narracion:
          '4...Cf6 ataca e4 intentando no dejarte tiempo gratis para construir el centro; la lucha se vuelve concreta.',
        realThreat: 'Ataca el peón de e4.',
        visualArrows: [{ from: 'f6', to: 'e4', brush: 'red' }],
        visualSquares: [{ square: 'e4', brush: 'red' }],
      },
      8: {
        narracion:
          '5.d4! es el golpe clásico: ignoras el ataque a e4 atacando a la vez al alfil de c5 y al peón central de e5.',
        realThreat: 'Ataca simultáneamente el alfil de c5 y el peón de e5.',
        visualArrows: [
          { from: 'd4', to: 'c5', brush: 'red' },
          { from: 'd4', to: 'e5', brush: 'red' },
        ],
        visualSquares: [
          { square: 'c5', brush: 'red' },
          { square: 'e5', brush: 'red' },
        ],
      },
      9: {
        narracion:
          '5...exd4 es prácticamente obligada: retirar el alfil sin capturar regalaría a las Blancas un centro gigantesco.',
        visualArrows: [{ from: 'e5', to: 'd4', brush: 'yellow' }],
        visualSquares: [{ square: 'd4', brush: 'yellow' }],
      },
      10: {
        narracion:
          '6.cxd4 recupera el peón con ganancia de tiempo sobre el alfil de c5 y levanta el dúo central soñado d4-e4.',
        realThreat: 'Ataca al alfil negro de c5.',
        visualArrows: [
          { from: 'd4', to: 'c5', brush: 'red' },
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
      11: {
        narracion:
          '6...Ab4+ es el recurso indispensable del negro: retira el alfil CON JAQUE para que no puedas empujar d5 con ganancia de tiempo.',
        realThreat: 'Jaque al rey blanco en e1.',
        visualArrows: [{ from: 'b4', to: 'e1', brush: 'red' }],
        visualSquares: [{ square: 'e1', brush: 'red' }],
        sidelines: [
          {
            id: 'it-gpc-bb6-mistake',
            kind: 'trap_punish',
            title: 'Castigar 6...Ab6? sin jaque tomando el centro con 7.d5!',
            deviator: 'b',
            triggerSan: 'Bb6',
            replacesMainPly: true,
            verdict: 'mala',
            whyTempting:
              'Retirar el alfil a b6 parece conservar una diagonal peligrosa sobre f2, pero te deja las manos libres en el centro.',
            steps: [
              {
                san: 'd5',
                explanation:
                  '¡El avance que 6...Ab4+ evitaba! Echas al caballo de c6 ganando espacio masivo y rompiendo la coordinación negra.',
                arrows: [{ from: 'd5', to: 'c6', brush: 'red' }],
                highlightSquares: [
                  { square: 'd5', brush: 'green' },
                  { square: 'c6', brush: 'red' },
                ],
              },
              {
                san: 'Ne7',
                explanation:
                  'Si 7...Ca5, 8.Ad3 deja al caballo negro atrapado en el borde; con 7...Ce7 el caballo bloquea a su propio rey y dama.',
                arrows: [{ from: 'c6', to: 'e7', brush: 'yellow' }],
                highlightSquares: [{ square: 'e7', brush: 'yellow' }],
              },
              {
                san: 'e5',
                explanation:
                  '¡Segundo empujón ganador! Expulsas también al caballo de f6 y asfixias por completo a las piezas negras.',
                arrows: [{ from: 'e5', to: 'f6', brush: 'red' }],
                highlightSquares: [
                  { square: 'e5', brush: 'green' },
                  { square: 'f6', brush: 'red' },
                ],
              },
            ],
            memoryRule: 'Si el negro retira 6...Ab6? en vez de dar jaque en b4, aplasta el centro de inmediato con 7.d5! y 8.e5!.',
          },
        ],
      },
      12: {
        narracion:
          '7.Ad2 es la opción sólida y limpia: evita los sacrificios salvajes de 7.Cc3 (Ataque Greco) y obliga a las Negras a resolver la tensión de inmediato.',
        visualArrows: [{ from: 'd2', to: 'b4', brush: 'green' }],
        visualSquares: [{ square: 'd2', brush: 'green' }],
      },
      13: {
        narracion:
          '7...Axd2+ cambia el alfil antes de perder tiempos y deja lista la ruptura liberadora ...d5.',
        visualArrows: [
          { from: 'b4', to: 'd2', brush: 'yellow' },
          { from: 'd7', to: 'd5', brush: 'blue' },
        ],
        visualSquares: [{ square: 'd2', brush: 'yellow' }],
      },
      14: {
        narracion:
          '8.Cbxd2 desarrolla el caballo de dama con tiempo y defiende e4 —aunque permite ...d5, tu desarrollo queda muy adelantado.',
        visualArrows: [{ from: 'd2', to: 'e4', brush: 'green' }],
        visualSquares: [{ square: 'e4', brush: 'green' }],
      },
      15: {
        narracion:
          '8...d5! es el contraataque central obligatorio del negro: si no rompe ahora, el avance e5 y d5 blanco lo aplastaría.',
        realThreat: 'Ataca el peón de e4 y al alfil de c4.',
        visualArrows: [
          { from: 'd5', to: 'e4', brush: 'red' },
          { from: 'd5', to: 'c4', brush: 'red' },
        ],
        visualSquares: [{ square: 'd5', brush: 'yellow' }],
        sidelines: [
          {
            id: 'it-gpc-oo-passive',
            kind: 'rival_alt',
            title: 'Castigar 8...O-O? pasivo avanzando 9.e5! o 9.d5!',
            deviator: 'b',
            triggerSan: 'O-O',
            replacesMainPly: true,
            verdict: 'imprecisa',
            whyTempting:
              'Enrocar antes de romper con ...d5 parece prudente, pero te regala el tempo necesario para consolidar tu centro gigante.',
            steps: [
              {
                san: 'd5',
                explanation:
                  'Impides para siempre ...d5 y expulsas al caballo de c6 ganando un centro dominante.',
                arrows: [{ from: 'd5', to: 'c6', brush: 'red' }],
                highlightSquares: [{ square: 'd5', brush: 'green' }],
              },
              {
                san: 'Ne7',
                explanation:
                  'El caballo retrocede pasivo y las Negras quedan apretadas sin contrajuego central.',
                arrows: [{ from: 'c6', to: 'e7', brush: 'yellow' }],
                highlightSquares: [{ square: 'e7', brush: 'yellow' }],
              },
              {
                san: 'O-O',
                explanation:
                  'Enrocas con desarrollo completo, gran ventaja espacial y el peón de d5 ahogando la posición negra.',
                arrows: [{ from: 'f1', to: 'e1', brush: 'blue' }],
                highlightSquares: [{ square: 'd5', brush: 'green' }],
              },
            ],
            memoryRule: 'En el Giuoco Piano clásico, si las Negras olvidan romper con 8...d5, impídelo de inmediato con 9.d5!.',
          },
        ],
      },
      16: {
        narracion:
          '9.exd5 abre la columna e y acepta una estructura de peón de dama aislado (IQP) en d4 a cambio de gran actividad de piezas.',
        visualArrows: [{ from: 'd4', to: 'd5', brush: 'blue' }],
        visualSquares: [{ square: 'd4', brush: 'yellow' }],
      },
      17: {
        narracion:
          '9...Cxd5 planta el caballo negro en la casilla de bloqueo delante de tu peón aislado de d4; toda la lucha girará en torno a esa casilla d5.',
        visualArrows: [{ from: 'd5', to: 'c3', brush: 'yellow' }],
        visualSquares: [
          { square: 'd5', brush: 'red' },
          { square: 'd4', brush: 'yellow' },
        ],
      },
      18: {
        narracion:
          '10.O-O despeja la columna e para Te1 y evita cualquier contraataque con jaque en e8 mientras mantienes la presión sobre d5.',
        visualArrows: [{ from: 'f1', to: 'e1', brush: 'blue' }],
        visualSquares: [{ square: 'e1', brush: 'blue' }],
        sidelines: [
          {
            id: 'it-gpc-qb3-early',
            kind: 'trap_avoid',
            title: 'Evitar 10.Db3? antes de enrocar',
            deviator: 'w',
            triggerSan: 'Qb3',
            replacesMainPly: true,
            verdict: 'imprecisa',
            whyTempting:
              'Presionar de inmediato al caballo de d5 y al peón de b7 parece ganar tiempos, pero deja a tu rey todavía en e1.',
            steps: [
              {
                san: 'Na5',
                explanation:
                  '¡Contraataque con doble! El caballo ataca tu dama de b3 y a tu valioso alfil de c4 al mismo tiempo.',
                arrows: [
                  { from: 'a5', to: 'b3', brush: 'red' },
                  { from: 'a5', to: 'c4', brush: 'red' },
                ],
                highlightSquares: [
                  { square: 'b3', brush: 'red' },
                  { square: 'c4', brush: 'red' },
                ],
              },
              {
                san: 'Qa4+',
                explanation:
                  'Intentas salvar ambas piezas con jaque, pero pierdes tiempos y tu alfil de c4 sigue cayendo.',
                arrows: [{ from: 'a4', to: 'e8', brush: 'yellow' }],
                highlightSquares: [{ square: 'c4', brush: 'red' }],
              },
              {
                san: 'c6',
                explanation:
                  'Tapa el jaque, refuerza d5 y amenaza ...b5 o ...Cxc4 dejando a las Negras con estructura y piezas superiores.',
                arrows: [{ from: 'c6', to: 'd5', brush: 'green' }],
                highlightSquares: [{ square: 'd5', brush: 'green' }],
              },
            ],
            memoryRule: 'En posiciones con peón aislado en d4, enroca antes de sacar la dama a b3 para no sufrir ...Ca5 ni jaques en la columna e.',
          },
        ],
      },
      19: {
        narracion:
          '10...O-O pone a salvo el rey negro antes de que tu torre llegue a e1.',
        visualArrows: [{ from: 'f8', to: 'e8', brush: 'yellow' }],
        visualSquares: [{ square: 'g8', brush: 'yellow' }],
      },
      20: {
        narracion:
          '11.Dc2 controla e4, prepara montar la batería con Ad3 hacia h7 y evita que el caballo negro salte con comodidad.',
        visualArrows: [
          { from: 'c2', to: 'h7', brush: 'blue' },
          { from: 'c4', to: 'd3', brush: 'blue' },
        ],
        visualSquares: [{ square: 'h7', brush: 'blue' }],
      },
      21: {
        narracion:
          '11...Cb6 aparta el caballo para atacar tu alfil de c4 y buscar el bloqueo en d5 con el otro caballo o con el alfil.',
        realThreat: 'Ataca al alfil blanco de c4.',
        visualArrows: [{ from: 'b6', to: 'c4', brush: 'red' }],
        visualSquares: [{ square: 'c4', brush: 'red' }],
      },
      22: {
        narracion:
          '12.Ad3 recoloca el alfil en su mejor diagonal de ataque b1-h7, formando batería directa con la dama de c2 sobre h7.',
        realThreat: 'Amenaza 13.Axh7+ ganando el peón del enroque.',
        visualArrows: [
          { from: 'd3', to: 'h7', brush: 'red' },
          { from: 'c2', to: 'h7', brush: 'red' },
        ],
        visualSquares: [{ square: 'h7', brush: 'red' }],
        zoneSquares: [
          { square: 'h7', tone: 'red' },
          { square: 'g7', tone: 'yellow' },
        ],
      },
      23: {
        narracion:
          '12...h6 frena la amenaza sobre h7, pero crea un ligero gancho defensivo en el enroque negro.',
        visualArrows: [{ from: 'h6', to: 'g5', brush: 'yellow' }],
        visualSquares: [{ square: 'h6', brush: 'yellow' }],
      },
      24: {
        narracion:
          '13.Dc5 centraliza la dama impidiendo ...Ae6 cómodamente... y controlando casillas clave en ambos flancos.',
        visualArrows: [
          { from: 'c5', to: 'a5', brush: 'green' },
          { from: 'c5', to: 'e5', brush: 'green' },
        ],
        visualSquares: [{ square: 'c5', brush: 'green' }],
      },
      25: {
        narracion:
          '13...Ae6 consolida la casilla d5 y completa el desarrollo negro; el medio juego gira en torno a la actividad blanca (Tfe1, Tac1) frente al bloqueo negro de d5.',
        visualArrows: [{ from: 'e6', to: 'd5', brush: 'green' }],
        visualSquares: [{ square: 'd5', brush: 'yellow' }],
      },
    },
    planVisuals: {
      structureHighlights: [
        { square: 'd4', brush: 'yellow' },
        { square: 'd5', brush: 'red' },
      ],
      structureZones: [
        { square: 'd4', tone: 'yellow' },
        { square: 'd5', tone: 'red' },
        { square: 'e5', tone: 'green' },
      ],
      structureArrows: [
        { from: 'd4', to: 'd5', brush: 'blue' },
        { from: 'f1', to: 'e1', brush: 'green' },
      ],
      whiteArrows: [
        { from: 'f1', to: 'e1', brush: 'green' },
        { from: 'a1', to: 'c1', brush: 'green' },
        { from: 'd3', to: 'h7', brush: 'red' },
      ],
      whiteHighlights: [
        { square: 'e5', brush: 'green' },
        { square: 'h7', brush: 'red' },
      ],
      whiteZones: [
        { square: 'e1', tone: 'green' },
        { square: 'e5', tone: 'green' },
      ],
      blackArrows: [
        { from: 'e6', to: 'd5', brush: 'yellow' },
        { from: 'b6', to: 'd5', brush: 'yellow' },
      ],
      blackHighlights: [
        { square: 'd5', brush: 'yellow' },
        { square: 'd4', brush: 'red' },
      ],
      blackZones: [{ square: 'd5', tone: 'yellow' }],
      linkedPawnStructureLabel: 'Peón de dama aislado blanco (IQP en d4) con columnas c y e abiertas',
      rememberSummary:
        'Con peón aislado en d4 evita cambiar piezas: activa tus torres en e1 y c1 y usa la batería Dc2+Ad3 para atacar antes del final.',
    },
  },

  'it-scotch-gambit': {
    plies: {
      3: {
        narracion:
          '2...Cc6 defiende e5 de la forma más clásica.',
        visualArrows: [{ from: 'c6', to: 'e5', brush: 'green' }],
        visualSquares: [{ square: 'e5', brush: 'green' }],
      },
      4: {
        narracion:
          '3.Ac4 apunta a f7 y prepara abrir el centro a máxima velocidad si el rival elige los Dos Caballos.',
        visualArrows: [{ from: 'c4', to: 'f7', brush: 'red' }],
        visualSquares: [{ square: 'f7', brush: 'red' }],
      },
      5: {
        narracion:
          '3...Cf6 ataca e4 confiando en el juego activo de piezas.',
        realThreat: 'Ataca el peón de e4.',
        visualArrows: [{ from: 'f6', to: 'e4', brush: 'red' }],
        visualSquares: [{ square: 'e4', brush: 'red' }],
      },
      6: {
        narracion:
          '4.d4! lanza el Gambito Escocés: abres líneas en el centro de inmediato para castigar que el rey negro aún está en e8 y el alfil de f8 sin salir.',
        realThreat: 'Ataca e5 y abre la diagonal del alfil de c1.',
        visualArrows: [
          { from: 'd4', to: 'e5', brush: 'red' },
          { from: 'c1', to: 'g5', brush: 'blue' },
        ],
        visualSquares: [{ square: 'e5', brush: 'red' }],
      },
      7: {
        narracion:
          '4...exd4 es la única captura razonable: no capturar dejaría caer e5 o entregaría el centro entero.',
        visualArrows: [{ from: 'e5', to: 'd4', brush: 'yellow' }],
        visualSquares: [{ square: 'd4', brush: 'yellow' }],
      },
      8: {
        narracion:
          '5.O-O! es la jugada incisiva del gambito: no pierdes tiempo recapturando en d4 todavía porque quieres poner la torre en e1 cuanto antes contra el rey de e8.',
        visualArrows: [
          { from: 'f1', to: 'e1', brush: 'green' },
          { from: 'e1', to: 'e8', brush: 'red' },
        ],
        visualSquares: [
          { square: 'e1', brush: 'green' },
          { square: 'e8', brush: 'red' },
        ],
      },
      9: {
        narracion:
          '5...Cxe4 acepta el peón cebado de e4, sabiendo que tendrás que abrir la columna e con Te1 para demostrar la compensación.',
        visualArrows: [{ from: 'f6', to: 'e4', brush: 'yellow' }],
        visualSquares: [{ square: 'e4', brush: 'red' }],
        sidelines: [
          {
            id: 'it-sg-bc5-maxlange',
            kind: 'rival_alt',
            title: 'Desvío clásico: 5...Ac5 entrando en el Ataque Max Lange',
            deviator: 'b',
            triggerSan: 'Bc5',
            replacesMainPly: true,
            verdict: 'buena',
            whyTempting:
              'Las Negras rechazan el peón de e4 para desarrollar su alfil y preparar el enroque rápido.',
            steps: [
              {
                san: 'e5',
                explanation:
                  '¡Golpe típico del Max Lange! Echas al caballo antes de que las Negras puedan enrocar.',
                arrows: [{ from: 'e5', to: 'f6', brush: 'red' }],
                highlightSquares: [{ square: 'f6', brush: 'red' }],
              },
              {
                san: 'd5',
                explanation:
                  'Único contraataque sano en el centro atacando tu alfil de c4.',
                arrows: [{ from: 'd5', to: 'c4', brush: 'yellow' }],
                highlightSquares: [{ square: 'c4', brush: 'yellow' }],
              },
              {
                san: 'exf6',
                explanation:
                  'Aceptas la batalla táctica: tras 7...dxc4 8.Te1+ Ae6 9.Cg5 el rey negro queda bajo tormenta en el centro.',
                arrows: [
                  { from: 'f1', to: 'e1', brush: 'blue' },
                  { from: 'f3', to: 'g5', brush: 'blue' },
                ],
                highlightSquares: [{ square: 'e8', brush: 'red' }],
              },
            ],
            memoryRule: 'Contra 5...Ac5 en el Gambito Escocés, golpea de inmediato con 6.e5! antes de que el rival enroque.',
          },
        ],
      },
      10: {
        narracion:
          '6.Te1! clava inmediatamente al caballo de e4 contra el rey negro de e8; si las Negras no reaccionan en el centro, pierden pieza.',
        realThreat: 'Clava el caballo de e4 contra el rey negro en e8.',
        visualArrows: [{ from: 'e1', to: 'e8', brush: 'red' }],
        visualSquares: [
          { square: 'e4', brush: 'red' },
          { square: 'e8', brush: 'red' },
        ],
        zoneSquares: [
          { square: 'e4', tone: 'red' },
          { square: 'e8', tone: 'red' },
        ],
      },
      11: {
        narracion:
          '6...d5! es la única defensa seria: sostiene tácticamente el caballo de e4 y ataca tu alfil de c4.',
        realThreat: 'Ataca al alfil blanco de c4.',
        visualArrows: [
          { from: 'd5', to: 'e4', brush: 'green' },
          { from: 'd5', to: 'c4', brush: 'red' },
        ],
        visualSquares: [{ square: 'd5', brush: 'yellow' }],
        sidelines: [
          {
            id: 'it-sg-f5-blunder',
            kind: 'trap_punish',
            title: 'Castigar 6...f5? con 7.Cc3! y el mate sobre f7',
            deviator: 'b',
            triggerSan: 'f5',
            replacesMainPly: true,
            verdict: 'mala',
            whyTempting:
              'Defender el caballo clavado con ...f5 parece natural, pero debilita fatalmente la diagonal e8-h5 y deja el rey completamente indefenso.',
            steps: [
              {
                san: 'Nc3',
                explanation:
                  '¡Ataque a toda velocidad! Sumas una pieza más contra el caballo clavado y ofreces el caballo si comen en c3.',
                arrows: [{ from: 'c3', to: 'e4', brush: 'red' }],
                highlightSquares: [{ square: 'e4', brush: 'red' }],
              },
              {
                san: 'dxc3',
                explanation:
                  'Si aceptan el caballo, la diagonal a2-g8 y la columna d se abren por completo contra su rey.',
                arrows: [{ from: 'd4', to: 'c3', brush: 'red' }],
                highlightSquares: [{ square: 'f7', brush: 'red' }],
              },
              {
                san: 'Qd5',
                explanation:
                  '¡Amenaza brutal de mate en f7! Tras 8...De7 9.Ag5 las Negras pierden la dama o reciben mate.',
                arrows: [
                  { from: 'd5', to: 'f7', brush: 'red' },
                  { from: 'c4', to: 'f7', brush: 'red' },
                ],
                highlightSquares: [{ square: 'f7', brush: 'red' }],
              },
            ],
            memoryRule: 'Si contra 6.Te1 el negro defiende el caballo con 6...f5?, ataca sin piedad con 7.Cc3! y Dd5 sobre f7.',
          },
        ],
      },
      12: {
        narracion:
          '7.Axd5! entrega momentáneamente el alfil para desviar a la dama negra hacia el centro y explotar al máximo la clavada en la columna e.',
        realThreat: 'Elimina el sostén de e4 y atrae la dama negra a d5.',
        visualArrows: [
          { from: 'd5', to: 'e4', brush: 'red' },
          { from: 'e1', to: 'e8', brush: 'red' },
        ],
        visualSquares: [{ square: 'd5', brush: 'green' }],
      },
      13: {
        narracion:
          '7...Dxd5 es obligada para no quedar con pieza de menos, pero deja a la dama expuesta al golpe Cc3.',
        visualArrows: [{ from: 'd5', to: 'e4', brush: 'green' }],
        visualSquares: [{ square: 'd5', brush: 'red' }],
      },
      14: {
        narracion:
          '8.Cc3! es la jugada clave de la combinación: desarrolla atacando la dama de d5 y amenazando Cxe4 al mismo tiempo (el peón de d4 no puede capturar en c3 por la clavada? No, está en d4 y c3 sí puede comerse, ¡pero la dama cuelga en d5!).',
        realThreat: 'Ataca la dama de d5 y amenaza recuperar en e4 con ventaja.',
        visualArrows: [
          { from: 'c3', to: 'd5', brush: 'red' },
          { from: 'c3', to: 'e4', brush: 'red' },
        ],
        visualSquares: [
          { square: 'd5', brush: 'red' },
          { square: 'e4', brush: 'red' },
        ],
        sidelines: [
          {
            id: 'it-sg-rxe4-early',
            kind: 'trap_avoid',
            title: 'No te precipites con 8.Txe4+? regalando desarrollo al negro',
            deviator: 'w',
            triggerSan: 'Rxe4+',
            replacesMainPly: true,
            verdict: 'mala',
            whyTempting:
              'Recuperar el caballo con jaque parece automático, pero permite al negro desarrollar su alfil de c8 ganando tiempos y enrocar largo.',
            steps: [
              {
                san: 'Be6',
                explanation:
                  'Las Negras tapan el jaque desarrollando una pieza, defienden la dama y dejan listo ...O-O-O.',
                arrows: [
                  { from: 'e6', to: 'd5', brush: 'green' },
                  { from: 'e8', to: 'c8', brush: 'blue' },
                ],
                highlightSquares: [{ square: 'e6', brush: 'yellow' }],
              },
              {
                san: 'Nxd4',
                explanation:
                  '¡Cuidado con este error encadenado! Al mover el caballo a d4 cortas la defensa de tu dama sobre la torre de e4.',
                arrows: [{ from: 'd5', to: 'e4', brush: 'red' }],
                highlightSquares: [{ square: 'e4', brush: 'red' }],
              },
              {
                san: 'Qxe4',
                explanation:
                  '¡Cae la torre de e4 gratis! Incluso sin 9.Cxd4, 8.Txe4+? cedía toda la iniciativa que 8.Cc3! mantiene.',
                arrows: [{ from: 'd5', to: 'e4', brush: 'red' }],
                highlightSquares: [{ square: 'e4', brush: 'red' }],
              },
            ],
            memoryRule: 'Tras 7.Axd5 Dxd5, juega siempre 8.Cc3! antes de capturar en e4 para atacar la dama ganando un tiempo decisivo.',
          },
        ],
      },
      15: {
        narracion:
          '8...Da5 salva la dama de d5 y clava momentáneamente al caballo de c3 contra la torre... o evita cambios, dejando al caballo de e4 a tu merced.',
        visualArrows: [{ from: 'a5', to: 'e1', brush: 'yellow' }],
        visualSquares: [{ square: 'e4', brush: 'red' }],
      },
      16: {
        narracion:
          '9.Cxe4 recupera la pieza con ventaja de desarrollo enorme: ahora amenazas un jaque descubierto letal con Cf6+.',
        realThreat: 'Amenaza 10.Cf6+ jaque doble/descubierto mortal sobre el rey negro.',
        visualArrows: [
          { from: 'e4', to: 'f6', brush: 'red' },
          { from: 'e1', to: 'e8', brush: 'red' },
        ],
        visualSquares: [
          { square: 'f6', brush: 'red' },
          { square: 'e8', brush: 'red' },
        ],
      },
      17: {
        narracion:
          '9...Ae6 bloquea la columna e para frenar el jaque descubierto y prepara escapar con enroque largo.',
        visualArrows: [{ from: 'e8', to: 'c8', brush: 'yellow' }],
        visualSquares: [{ square: 'e6', brush: 'yellow' }],
      },
      18: {
        narracion:
          '10.Ceg5! ataca al alfil defensor de e6 con caballo y torre, forzando a las Negras a aceptar peones doblados o perder el alfil.',
        realThreat: 'Ataca al alfil de e6 (defendido solo por f7).',
        visualArrows: [
          { from: 'g5', to: 'e6', brush: 'red' },
          { from: 'e1', to: 'e6', brush: 'red' },
        ],
        visualSquares: [{ square: 'e6', brush: 'red' }],
      },
      19: {
        narracion:
          '10...O-O-O saca al rey del centro asumiendo que el peón de e6 quedará doblado tras el cambio.',
        visualArrows: [{ from: 'e8', to: 'c8', brush: 'yellow' }],
        visualSquares: [{ square: 'c8', brush: 'yellow' }],
      },
      20: {
        narracion:
          '11.Cxe6 elimina la pareja de alfiles negra y destroza su estructura central obligando a recapturar ...fxe6.',
        visualArrows: [{ from: 'g5', to: 'e6', brush: 'green' }],
        visualSquares: [{ square: 'e6', brush: 'green' }],
      },
      21: {
        narracion:
          '11...fxe6 deja a las Negras con un peón aislado en e6 que cae de inmediato bajo la torre blanca.',
        visualArrows: [{ from: 'e1', to: 'e6', brush: 'red' }],
        visualSquares: [{ square: 'e6', brush: 'red' }],
      },
      22: {
        narracion:
          '12.Txe6 recupera el peón con la torre súper activa en sexta fila, cortando al alfil negro de f8.',
        visualArrows: [{ from: 'e6', to: 'c6', brush: 'green' }],
        visualSquares: [{ square: 'e6', brush: 'green' }],
      },
      23: {
        narracion:
          '12...Dd5 centraliza la dama atacando la torre de e6 para intentar aliviar la presión.',
        realThreat: 'Ataca la torre blanca de e6.',
        visualArrows: [{ from: 'd5', to: 'e6', brush: 'red' }],
        visualSquares: [{ square: 'e6', brush: 'red' }],
      },
      24: {
        narracion:
          '13.De2 defiende la torre de e6, dobla piezas mayores en la columna e y deja lista la salida del alfil de c1.',
        visualArrows: [
          { from: 'e2', to: 'e6', brush: 'green' },
          { from: 'c1', to: 'f4', brush: 'blue' },
        ],
        visualSquares: [{ square: 'e6', brush: 'green' }],
      },
      25: {
        narracion:
          '13...h6 frena un eventual Ag5 o Cg5; las Blancas salen de la apertura con la columna e dominada, rey más seguro y clara iniciativa.',
        visualArrows: [{ from: 'h6', to: 'g5', brush: 'yellow' }],
        visualSquares: [{ square: 'g5', brush: 'yellow' }],
      },
    },
    planVisuals: {
      structureHighlights: [
        { square: 'd4', brush: 'yellow' },
        { square: 'e6', brush: 'green' },
        { square: 'c8', brush: 'red' },
      ],
      structureZones: [
        { square: 'e2', tone: 'green' },
        { square: 'e6', tone: 'green' },
        { square: 'c8', tone: 'red' },
      ],
      structureArrows: [{ from: 'e2', to: 'e6', brush: 'green' }],
      whiteArrows: [
        { from: 'c1', to: 'f4', brush: 'green' },
        { from: 'a1', to: 'e1', brush: 'blue' },
        { from: 'e6', to: 'e8', brush: 'red' },
      ],
      whiteHighlights: [
        { square: 'f4', brush: 'green' },
        { square: 'c8', brush: 'red' },
      ],
      whiteZones: [
        { square: 'e6', tone: 'green' },
        { square: 'c7', tone: 'red' },
      ],
      blackArrows: [
        { from: 'f8', to: 'd6', brush: 'yellow' },
        { from: 'h8', to: 'f8', brush: 'yellow' },
      ],
      blackHighlights: [{ square: 'd4', brush: 'yellow' }],
      blackZones: [{ square: 'd4', tone: 'yellow' }],
      linkedPawnStructureLabel: 'Columna e abierta para las Blancas frente al enroque largo negro',
      rememberSummary:
        'Tras 4.d4 exd4 5.O-O Cxe4 6.Te1 d5, recuerda la secuencia exacta 7.Axd5! Dxd5 8.Cc3! (¡nunca 8.Txe4+?) para dominar la columna e.',
    },
  },

  'it-evans-gambit': {
    plies: {
      3: {
        narracion:
          '2...Cc6 defiende e5 de la manera habitual.',
        visualArrows: [{ from: 'c6', to: 'e5', brush: 'green' }],
        visualSquares: [{ square: 'e5', brush: 'green' }],
      },
      4: {
        narracion:
          '3.Ac4 coloca el alfil mirando f7, base indispensable del ataque del Gambito Evans.',
        visualArrows: [{ from: 'c4', to: 'f7', brush: 'red' }],
        visualSquares: [{ square: 'f7', brush: 'red' }],
      },
      5: {
        narracion:
          '3...Ac5 coloca el alfil en una casilla activa, pero precisamente esa casilla es el blanco perfecto del golpe 4.b4!.',
        visualArrows: [{ from: 'b2', to: 'b4', brush: 'blue' }],
        visualSquares: [{ square: 'c5', brush: 'yellow' }],
      },
      6: {
        narracion:
          '¡El inmortal Gambito Evans! 4.b4! sacrifica un peón lateral para desviar al alfil negro de su diagonal, ganar tiempos con c3 y d4 y abrir la autopista a3-f8.',
        realThreat: 'Ataca al alfil de c5 para ganar tiempos de desarrollo y centro.',
        visualArrows: [
          { from: 'b4', to: 'c5', brush: 'red' },
          { from: 'c1', to: 'a3', brush: 'blue' },
        ],
        visualSquares: [
          { square: 'b4', brush: 'green' },
          { square: 'c5', brush: 'red' },
        ],
      },
      7: {
        narracion:
          '4...Axb4 acepta el reto: declinar cedería espacio gratis en el flanco de dama, pero aceptar coloca al alfil en el blanco de 5.c3.',
        visualArrows: [{ from: 'c2', to: 'c3', brush: 'blue' }],
        visualSquares: [{ square: 'b4', brush: 'red' }],
        sidelines: [
          {
            id: 'it-evans-declined-bb6',
            kind: 'rival_alt',
            title: 'Gambito Evans Declinado (4...Ab6): espacio gratis',
            deviator: 'b',
            triggerSan: 'Bb6',
            replacesMainPly: true,
            verdict: 'buena',
            whyTempting:
              'Muchos rivales temen el ataque del Evans y rehúsan el peón para no perder tiempos.',
            steps: [
              {
                san: 'a4',
                explanation:
                  'Aprovechas tu peón en b4 para lanzar una avalancha en el flanco de dama amenazando 6.a5 atrapando al alfil.',
                arrows: [
                  { from: 'a4', to: 'a5', brush: 'red' },
                  { from: 'b4', to: 'b5', brush: 'blue' },
                ],
                highlightSquares: [{ square: 'b6', brush: 'red' }],
              },
              {
                san: 'a6',
                explanation:
                  'Las Negras deben gastar un tiempo abriendo el escondite a7 para su alfil.',
                arrows: [{ from: 'b6', to: 'a7', brush: 'yellow' }],
                highlightSquares: [{ square: 'a7', brush: 'yellow' }],
              },
              {
                san: 'Nc3',
                explanation:
                  'Desarrollas con gran ventaja espacial, listo para presionar d5 y jugar a5 o Cd5 sin haber sacrificado ni un peón.',
                arrows: [{ from: 'c3', to: 'd5', brush: 'green' }],
                highlightSquares: [{ square: 'd5', brush: 'green' }],
              },
            ],
            memoryRule: 'Si declinan el Evans con 4...Ab6, juega enseguida 5.a4! amenazando encerrar el alfil con a5.',
          },
        ],
      },
      8: {
        narracion:
          '5.c3 gana un segundo tiempo atacando el alfil y preparando el golpe central d4 con sostén de peón.',
        realThreat: 'Ataca al alfil negro de b4 y prepara 6.d4.',
        visualArrows: [
          { from: 'c3', to: 'b4', brush: 'red' },
          { from: 'd2', to: 'd4', brush: 'blue' },
        ],
        visualSquares: [
          { square: 'b4', brush: 'red' },
          { square: 'd4', brush: 'blue' },
        ],
      },
      9: {
        narracion:
          '5...Aa5 es la retirada más exigente: mantiene clavado al futuro peón de c3 si el rey sigue en e1 y vigila el centro, aunque aleja al alfil del flanco de rey.',
        visualArrows: [{ from: 'a5', to: 'e1', brush: 'yellow' }],
        visualSquares: [{ square: 'a5', brush: 'yellow' }],
        sidelines: [
          {
            id: 'it-evans-bc5-trap',
            kind: 'trap_punish',
            title: 'Castigar 5...Ac5? con d4, O-O y el golpe Axf7+!',
            deviator: 'b',
            triggerSan: 'Bc5',
            replacesMainPly: true,
            verdict: 'imprecisa',
            whyTempting:
              'Volver a c5 parece natural para seguir mirando f2, pero regala dos tiempos enteros y deja al alfil expuesto a d4 y Dd5+.',
            steps: [
              {
                san: 'd4',
                explanation:
                  'Golpeas el centro atacando al alfil por tercera vez en tres jugadas.',
                arrows: [
                  { from: 'd4', to: 'c5', brush: 'red' },
                  { from: 'd4', to: 'e5', brush: 'red' },
                ],
                highlightSquares: [{ square: 'c5', brush: 'red' }],
              },
              {
                san: 'exd4',
                explanation:
                  'Las Negras capturan abriendo la posición justo cuando su desarrollo está atrasadísimo.',
                arrows: [{ from: 'e5', to: 'd4', brush: 'yellow' }],
                highlightSquares: [{ square: 'd4', brush: 'yellow' }],
              },
              {
                san: 'O-O',
                explanation:
                  'Ignoras d4 para acelerar el ataque; si ahora el rival come 7...dxc3?, ¡cae en 8.Axf7+! Rxf7 9.Dd5+ recuperando el alfil de c5 con ataque ganador!',
                arrows: [
                  { from: 'c4', to: 'f7', brush: 'red' },
                  { from: 'd1', to: 'd5', brush: 'blue' },
                ],
                highlightSquares: [
                  { square: 'f7', brush: 'red' },
                  { square: 'c5', brush: 'red' },
                ],
              },
            ],
            memoryRule: 'Contra 5...Ac5? en el Evans, abre con 6.d4 exd4 7.O-O! y vigila el truco táctico Axf7+ seguido de Dd5+.',
          },
        ],
      },
      10: {
        narracion:
          '6.d4! corona el sacrificio de peón: rompes el centro con el alfil negro desplazado en a5 y el rey enemigo todavía en e8.',
        realThreat: 'Ataca el peón de e5 y despeja la diagonal a3-f8 para el alfil de c1.',
        visualArrows: [
          { from: 'd4', to: 'e5', brush: 'red' },
          { from: 'c1', to: 'a3', brush: 'blue' },
        ],
        visualSquares: [{ square: 'e5', brush: 'red' }],
      },
      11: {
        narracion:
          '6...exd4 abre el centro, pero permite a las Blancas enrocar a toda velocidad y desencadenar la iniciativa.',
        visualArrows: [{ from: 'e5', to: 'd4', brush: 'yellow' }],
        visualSquares: [{ square: 'd4', brush: 'yellow' }],
      },
      12: {
        narracion:
          '7.O-O! es más punzante que recapturar enseguida: pones a salvo al rey, quitas la clavada sobre c3 y dejas listo Te1.',
        visualArrows: [
          { from: 'f1', to: 'e1', brush: 'blue' },
          { from: 'c1', to: 'a3', brush: 'blue' },
        ],
        visualSquares: [{ square: 'e1', brush: 'blue' }],
      },
      13: {
        narracion:
          '7...Cge7 es la defensa más sólida: evita 8.Db3 con ganancia de tiempo sobre f7 y prepara devolver el peón con ...d5 para poder enrocar.',
        visualArrows: [
          { from: 'd7', to: 'd5', brush: 'blue' },
          { from: 'e8', to: 'g8', brush: 'yellow' },
        ],
        visualSquares: [{ square: 'd5', brush: 'blue' }],
        sidelines: [
          {
            id: 'it-evans-dxc3-greed',
            kind: 'trap_punish',
            title: 'Castigar la codicia 7...dxc3? con la batería 8.Db3!',
            deviator: 'b',
            triggerSan: 'dxc3',
            replacesMainPly: true,
            verdict: 'mala',
            whyTempting:
              'Comerse un segundo peón en c3 parece una ganga, pero deja el rey negro completamente solo frente a la batería Db3 + Ac4.',
            steps: [
              {
                san: 'Qb3',
                explanation:
                  '¡Ataque relámpago sobre f7! Las Negras no tienen tiempo de desarrollar y deben sacar la dama a defender.',
                arrows: [
                  { from: 'b3', to: 'f7', brush: 'red' },
                  { from: 'c4', to: 'f7', brush: 'red' },
                ],
                highlightSquares: [{ square: 'f7', brush: 'red' }],
              },
              {
                san: 'Qf6',
                explanation:
                  'Única forma de defender f7 sin perder la partida de golpe, pero la dama queda en el punto de mira de e5.',
                arrows: [{ from: 'f6', to: 'f7', brush: 'yellow' }],
                highlightSquares: [{ square: 'f6', brush: 'red' }],
              },
              {
                san: 'e5',
                explanation:
                  '¡Ganas otro tiempo expulsando la dama y abriendo la columna e! Tras 9...Dg6 10.Cxc3 tienes un ataque arrollador por los peones.',
                arrows: [{ from: 'e5', to: 'f6', brush: 'red' }],
                highlightSquares: [
                  { square: 'e5', brush: 'green' },
                  { square: 'f6', brush: 'red' },
                ],
              },
            ],
            memoryRule: 'En el Evans, si el rival se zampa el segundo peón con 7...dxc3?, castígalo de inmediato con 8.Db3! y 9.e5!.',
          },
        ],
      },
      14: {
        narracion:
          '8.cxd4 recupera el centro ideal d4-e4 abriendo también la casilla c3 para el caballo.',
        visualArrows: [
          { from: 'd4', to: 'e5', brush: 'green' },
          { from: 'e4', to: 'd5', brush: 'green' },
        ],
        visualSquares: [
          { square: 'd4', brush: 'green' },
          { square: 'e4', brush: 'green' },
        ],
      },
      15: {
        narracion:
          '8...d5! es la devolución posicional correcta: las Negras entregan el peón extra a tiempo para romper tu centro y abrir diagonales a sus piezas.',
        realThreat: 'Ataca al alfil de c4 y rompe el centro blanco.',
        visualArrows: [
          { from: 'd5', to: 'c4', brush: 'red' },
          { from: 'd5', to: 'e4', brush: 'red' },
        ],
        visualSquares: [{ square: 'd5', brush: 'yellow' }],
      },
      16: {
        narracion:
          '9.exd5 despeja la columna e y la diagonal a3-f8 antes de que el rey negro pueda enrocar.',
        visualArrows: [{ from: 'c1', to: 'a3', brush: 'blue' }],
        visualSquares: [{ square: 'a3', brush: 'blue' }],
      },
      17: {
        narracion:
          '9...Cxd5 bloquea la columna d, pero deja al rey negro temporalmente vulnerable al alfil de a3.',
        visualArrows: [{ from: 'd5', to: 'f4', brush: 'yellow' }],
        visualSquares: [{ square: 'd5', brush: 'yellow' }],
      },
      18: {
        narracion:
          '10.Aa3! es la jugada estrella del Gambito Evans: corta de raíz el enroque corto negro dominando toda la diagonal a3-f8.',
        realThreat: 'Impide 10...O-O dominando la casilla f8.',
        visualArrows: [{ from: 'a3', to: 'f8', brush: 'red' }],
        visualSquares: [
          { square: 'a3', brush: 'green' },
          { square: 'f8', brush: 'red' },
        ],
        zoneSquares: [
          { square: 'a3', tone: 'green' },
          { square: 'd6', tone: 'green' },
          { square: 'f8', tone: 'red' },
        ],
      },
      19: {
        narracion:
          '10...Ae6 neutraliza tu alfil de c4 y prepara ...Ab4 para sacudirse el bloqueo sobre f8.',
        visualArrows: [{ from: 'a5', to: 'b4', brush: 'yellow' }],
        visualSquares: [{ square: 'b4', brush: 'yellow' }],
      },
      20: {
        narracion:
          '11.Cbd2 desarrolla el caballo apuntando a la ruta e4-c5, donde dominará las casillas oscuras.',
        visualArrows: [
          { from: 'd2', to: 'e4', brush: 'green' },
          { from: 'e4', to: 'c5', brush: 'blue' },
        ],
        visualSquares: [
          { square: 'e4', brush: 'green' },
          { square: 'c5', brush: 'blue' },
        ],
      },
      21: {
        narracion:
          '11...Ab4 fuerza el cambio de tu molesto alfil de a3 para poder enrocar corto de una vez.',
        visualArrows: [{ from: 'b4', to: 'a3', brush: 'yellow' }],
        visualSquares: [{ square: 'a3', brush: 'yellow' }],
      },
      22: {
        narracion:
          '12.Axb4 elimina el alfil negro y desvía uno de los caballos hacia el borde b4.',
        visualArrows: [{ from: 'a3', to: 'b4', brush: 'green' }],
        visualSquares: [{ square: 'b4', brush: 'green' }],
      },
      23: {
        narracion:
          '12...Ccxb4 recaptura manteniendo el caballo de d5 como bloqueador central.',
        visualArrows: [{ from: 'c6', to: 'b4', brush: 'yellow' }],
        visualSquares: [{ square: 'b4', brush: 'yellow' }],
      },
      24: {
        narracion:
          '13.Ce4 centraliza el caballo mirando hacia c5 y g5, listo para presionar el flanco de dama y el enroque rival.',
        visualArrows: [
          { from: 'e4', to: 'c5', brush: 'green' },
          { from: 'e4', to: 'g5', brush: 'blue' },
        ],
        visualSquares: [
          { square: 'c5', brush: 'green' },
          { square: 'g5', brush: 'blue' },
        ],
      },
      25: {
        narracion:
          '13...O-O permite al negro poner a salvo su rey; las Blancas compensan el peón con piezas hiperactivas, dominio de c5 y la columna e abierta.',
        visualArrows: [{ from: 'f1', to: 'e1', brush: 'blue' }],
        visualSquares: [{ square: 'c5', brush: 'green' }],
      },
    },
    planVisuals: {
      structureHighlights: [
        { square: 'd4', brush: 'yellow' },
        { square: 'c5', brush: 'green' },
      ],
      structureZones: [
        { square: 'c5', tone: 'green' },
        { square: 'e5', tone: 'green' },
        { square: 'd5', tone: 'yellow' },
      ],
      structureArrows: [{ from: 'e4', to: 'c5', brush: 'green' }],
      whiteArrows: [
        { from: 'e4', to: 'c5', brush: 'green' },
        { from: 'f1', to: 'e1', brush: 'green' },
        { from: 'd1', to: 'b3', brush: 'blue' },
      ],
      whiteHighlights: [
        { square: 'c5', brush: 'green' },
        { square: 'b7', brush: 'red' },
      ],
      whiteZones: [
        { square: 'c5', tone: 'green' },
        { square: 'e1', tone: 'blue' },
      ],
      blackArrows: [
        { from: 'b4', to: 'c6', brush: 'yellow' },
        { from: 'e6', to: 'd5', brush: 'yellow' },
      ],
      blackHighlights: [
        { square: 'd5', brush: 'yellow' },
        { square: 'd4', brush: 'red' },
      ],
      blackZones: [{ square: 'd5', tone: 'yellow' }],
      linkedPawnStructureLabel: 'Iniciativa blanca de gambito con casilla fuerte c5 frente a peón de más negro',
      rememberSummary:
        'En el Evans compras tiempos con b4 y c3: enroca rápido, corta el enroque rival con Aa3! y castiga cualquier codicia en c3 con Db3!.',
    },
  },

  'it-greco-attack': {
    plies: {
      3: {
        narracion:
          '2...Cc6 defiende e5 de forma clásica.',
        visualArrows: [{ from: 'c6', to: 'e5', brush: 'green' }],
        visualSquares: [{ square: 'e5', brush: 'green' }],
      },
      4: {
        narracion:
          '3.Ac4 apunta al punto vulnerable f7.',
        visualArrows: [{ from: 'c4', to: 'f7', brush: 'red' }],
        visualSquares: [{ square: 'f7', brush: 'red' }],
      },
      5: {
        narracion:
          '3...Ac5 entra en la Italiana abierta donde 4.c3 y 5.d4 desatan la tormenta táctica.',
        visualArrows: [{ from: 'c5', to: 'f2', brush: 'red' }],
        visualSquares: [{ square: 'c5', brush: 'yellow' }],
      },
      6: {
        narracion:
          '4.c3 sostiene el golpe inmediato d4.',
        visualArrows: [
          { from: 'c3', to: 'd4', brush: 'green' },
          { from: 'd2', to: 'd4', brush: 'blue' },
        ],
        visualSquares: [{ square: 'd4', brush: 'blue' }],
      },
      7: {
        narracion:
          '4...Cf6 contraataca e4 buscando iniciativa.',
        realThreat: 'Ataca el peón de e4.',
        visualArrows: [{ from: 'f6', to: 'e4', brush: 'red' }],
        visualSquares: [{ square: 'e4', brush: 'red' }],
      },
      8: {
        narracion:
          '5.d4 golpea el centro y al alfil negro a la vez.',
        realThreat: 'Ataca c5 y e5 simultáneamente.',
        visualArrows: [
          { from: 'd4', to: 'c5', brush: 'red' },
          { from: 'd4', to: 'e5', brush: 'red' },
        ],
        visualSquares: [{ square: 'd4', brush: 'green' }],
      },
      9: {
        narracion:
          '5...exd4 captura abriendo la columna e.',
        visualArrows: [{ from: 'e5', to: 'd4', brush: 'yellow' }],
        visualSquares: [{ square: 'd4', brush: 'yellow' }],
      },
      10: {
        narracion:
          '6.cxd4 recupera el peón con ganancia de tiempo sobre el alfil de c5.',
        realThreat: 'Ataca al alfil negro de c5.',
        visualArrows: [{ from: 'd4', to: 'c5', brush: 'red' }],
        visualSquares: [{ square: 'c5', brush: 'red' }],
      },
      11: {
        narracion:
          '6...Ab4+ salva el alfil con jaque para impedir d5 inmediato.',
        realThreat: 'Jaque al rey blanco en e1.',
        visualArrows: [{ from: 'b4', to: 'e1', brush: 'red' }],
        visualSquares: [{ square: 'e1', brush: 'red' }],
      },
      12: {
        narracion:
          '7.Cc3! es la señal del Ataque Greco: ofreces el peón de e4 —y hasta la torre si el rival se despista— a cambio de atrapar al rey negro en el centro.',
        visualArrows: [
          { from: 'c3', to: 'd5', brush: 'green' },
          { from: 'e1', to: 'g1', brush: 'blue' },
        ],
        visualSquares: [{ square: 'e4', brush: 'yellow' }],
      },
      13: {
        narracion:
          '7...Cxe4 acepta el peón cebado aprovechando la clavada sobre c3; ahora comienza la cascada táctica.',
        realThreat: 'Amenaza capturar en c3 ganando pieza.',
        visualArrows: [{ from: 'e4', to: 'c3', brush: 'red' }],
        visualSquares: [{ square: 'c3', brush: 'red' }],
      },
      14: {
        narracion:
          '8.O-O! desclava el caballo de c3, pone al rey a salvo y prepara Te1 contra el rey negro todavía en e8.',
        realThreat: 'Amenaza 9.Cxe4 o 9.Te1 atrapando al rey enemigo.',
        visualArrows: [
          { from: 'f1', to: 'e1', brush: 'red' },
          { from: 'e1', to: 'e8', brush: 'red' },
        ],
        visualSquares: [{ square: 'e8', brush: 'red' }],
      },
      15: {
        narracion:
          '8...Axc3! es la captura precisa del negro: elimina al caballo con el alfil para poder retirarlo después a f6 sin caer en la trampa de Greco.',
        visualArrows: [{ from: 'b4', to: 'c3', brush: 'yellow' }],
        visualSquares: [{ square: 'c3', brush: 'yellow' }],
        sidelines: [
          {
            id: 'it-greco-nxc3-immortal',
            kind: 'trap_punish',
            title: '¡La trampa inmortal de Greco! Castigar 8...Cxc3? con 9.bxc3 y 10.Aa3!',
            deviator: 'b',
            triggerSan: 'Nxc3',
            replacesMainPly: true,
            verdict: 'trampa',
            whyTempting:
              'Capturar con caballo parece conservar la pareja de alfiles y atacar tu dama y torre, pero deja al rey negro sin escapatoria en e8.',
            steps: [
              {
                san: 'bxc3',
                explanation:
                  'Recapturas abriendo la diagonal mortal a3-f8 y atacando el alfil de b4.',
                arrows: [
                  { from: 'c1', to: 'a3', brush: 'blue' },
                  { from: 'c3', to: 'b4', brush: 'red' },
                ],
                highlightSquares: [{ square: 'a3', brush: 'green' }],
              },
              {
                san: 'Bxc3',
                explanation:
                  'Las Negras comen el peón atacando la torre de a1, creyendo que ganan material.',
                arrows: [{ from: 'c3', to: 'a1', brush: 'red' }],
                highlightSquares: [{ square: 'a1', brush: 'red' }],
              },
              {
                san: 'Ba3',
                explanation:
                  '¡Sacrificio de torre de Greco! Cortas el enroque negro en seco; si 10...Axa1?, 11.Te1+ Ce7 12.Txe7+ Rf8 13.Txd7+ gana la dama o da mate.',
                arrows: [
                  { from: 'a3', to: 'f8', brush: 'red' },
                  { from: 'f1', to: 'e1', brush: 'blue' },
                ],
                highlightSquares: [{ square: 'f8', brush: 'red' }],
              },
            ],
            memoryRule: 'Si en el Ataque Greco el negro come 8...Cxc3? y 9...Axc3?, entrega la torre de a1 con 10.Aa3! y Te1+.',
          },
        ],
      },
      16: {
        narracion:
          '9.d5! es el alma del Ataque Möller/Greco: en vez de recapturar en c3 y dar tiempo a ...d5, contraatacas al caballo de c6 impidiendo que el negro se organice.',
        realThreat: 'Ataca al caballo negro de c6 y mantiene al alfil de c3 bajo presión.',
        visualArrows: [
          { from: 'd5', to: 'c6', brush: 'red' },
          { from: 'b2', to: 'c3', brush: 'blue' },
        ],
        visualSquares: [
          { square: 'd5', brush: 'green' },
          { square: 'c6', brush: 'red' },
        ],
        sidelines: [
          {
            id: 'it-greco-bxc3-mistake',
            kind: 'trap_avoid',
            title: 'Evitar 9.bxc3? porque 9...d5! apaga todo tu ataque',
            deviator: 'w',
            triggerSan: 'bxc3',
            replacesMainPly: true,
            verdict: 'mala',
            whyTempting:
              'Recapturar el alfil de c3 parece automático, pero regala al negro el tiempo exacto para golpear con ...d5 y enrocar.',
            steps: [
              {
                san: 'd5',
                explanation:
                  '¡Golpe liberador! Ataca tu alfil de c4, sostiene al caballo de e4 y despeja el desarrollo del alfil de c8.',
                arrows: [
                  { from: 'd5', to: 'c4', brush: 'red' },
                  { from: 'd5', to: 'e4', brush: 'green' },
                ],
                highlightSquares: [{ square: 'd5', brush: 'red' }],
              },
              {
                san: 'Ba3',
                explanation:
                  'Intentas impedir el enroque como en el Greco, pero ahora el negro simplemente elimina tu alfil atacante.',
                arrows: [{ from: 'a3', to: 'f8', brush: 'yellow' }],
                highlightSquares: [{ square: 'c4', brush: 'red' }],
              },
              {
                san: 'dxc4',
                explanation:
                  'Las Negras quedan con dos peones sanos de más y tu iniciativa ha desaparecido.',
                arrows: [{ from: 'd5', to: 'c4', brush: 'red' }],
                highlightSquares: [{ square: 'c4', brush: 'red' }],
              },
            ],
            memoryRule: 'Tras 8...Axc3, jamás recaptures enseguida con 9.bxc3?: juega siempre la intermedia 9.d5!.',
          },
        ],
      },
      17: {
        narracion:
          '9...Af6 salva el alfil hacia la defensa del flanco de rey antes de que puedas comerlo.',
        visualArrows: [{ from: 'c3', to: 'f6', brush: 'yellow' }],
        visualSquares: [{ square: 'f6', brush: 'yellow' }],
        sidelines: [
          {
            id: 'it-greco-na5-blunder',
            kind: 'trap_punish',
            title: 'Castigar 9...Ca5? con el doble 10.bxc3 y 11.Dd4!',
            deviator: 'b',
            triggerSan: 'Na5',
            replacesMainPly: true,
            verdict: 'mala',
            whyTempting:
              'Salvar el caballo atacando tu alfil de c4 parece astuto, pero deja a ambos caballos negros indefensos tras Dd4.',
            steps: [
              {
                san: 'bxc3',
                explanation:
                  'Recuperas el alfil amenazando ahora Dd4 sobre ambos caballos y sobre g7.',
                arrows: [{ from: 'd1', to: 'd4', brush: 'blue' }],
                highlightSquares: [{ square: 'd4', brush: 'green' }],
              },
              {
                san: 'Nxc4',
                explanation:
                  'Las Negras se comen el alfil, pero dejan su caballo de c4 y el de e4 en la misma cuarta fila.',
                arrows: [{ from: 'a5', to: 'c4', brush: 'yellow' }],
                highlightSquares: [
                  { square: 'c4', brush: 'red' },
                  { square: 'e4', brush: 'red' },
                ],
              },
              {
                san: 'Qd4',
                explanation:
                  '¡Triple amenaza letal! Atacas los dos caballos (c4 y e4) y el punto g7 al mismo tiempo, ganando pieza limpia.',
                arrows: [
                  { from: 'd4', to: 'c4', brush: 'red' },
                  { from: 'd4', to: 'e4', brush: 'red' },
                  { from: 'd4', to: 'g7', brush: 'red' },
                ],
                highlightSquares: [
                  { square: 'c4', brush: 'red' },
                  { square: 'e4', brush: 'red' },
                ],
              },
            ],
            memoryRule: 'Si tras 9.d5 el rival intenta 9...Ca5?, come en c3 y remata con el doble de dama Dd4! sobre c4, e4 y g7.',
          },
        ],
      },
      18: {
        narracion:
          '10.Te1! mete la torre en la columna e clavando al caballo de e4 y preparando recuperar el material con ataque.',
        realThreat: 'Clava al caballo de e4 contra el rey negro.',
        visualArrows: [{ from: 'e1', to: 'e8', brush: 'red' }],
        visualSquares: [{ square: 'e4', brush: 'red' }],
      },
      19: {
        narracion:
          '10...Ce7 aparta el caballo atacado y bloquea la columna e para poder enrocar en la siguiente jugada.',
        visualArrows: [{ from: 'c6', to: 'e7', brush: 'yellow' }],
        visualSquares: [{ square: 'e7', brush: 'yellow' }],
      },
      20: {
        narracion:
          '11.Txe4 recupera la pieza dejando la torre lista para pivotar por la cuarta fila hacia el flanco de rey.',
        visualArrows: [{ from: 'e4', to: 'f4', brush: 'blue' }],
        visualSquares: [{ square: 'e4', brush: 'green' }],
      },
      21: {
        narracion:
          '11...d6 abre paso al alfil de c8 e impide un d6 blanco que ahogaría la posición negra.',
        visualArrows: [{ from: 'c8', to: 'f5', brush: 'yellow' }],
        visualSquares: [{ square: 'd6', brush: 'yellow' }],
      },
      22: {
        narracion:
          '12.Tf4! jugada moderna y venenosa: la torre amenaza directamente destruir el escudo del rey capturando el alfil defensor de f6.',
        realThreat: 'Amenaza 13.Txf6 destruyendo la estructura del enroque negro.',
        visualArrows: [{ from: 'f4', to: 'f6', brush: 'red' }],
        visualSquares: [{ square: 'f6', brush: 'red' }],
      },
      23: {
        narracion:
          '12...O-O pone a salvo al rey... pero acepta el sacrificio de calidad blanco en f6 para intentar sostener la posición.',
        visualArrows: [{ from: 'f4', to: 'f6', brush: 'red' }],
        visualSquares: [{ square: 'g8', brush: 'red' }],
      },
      24: {
        narracion:
          '13.Txf6! sacrificio posicional de calidad que destroza las casillas oscuras del enroque negro y deja a tus piezas listas para asaltar g7 y h6.',
        realThreat: 'Destruye el escudo del rey negro y prepara Dd4 o Ab2.',
        visualArrows: [
          { from: 'f4', to: 'f6', brush: 'green' },
          { from: 'c1', to: 'b2', brush: 'blue' },
        ],
        visualSquares: [
          { square: 'f6', brush: 'green' },
          { square: 'g7', brush: 'red' },
        ],
        zoneSquares: [
          { square: 'f6', tone: 'red' },
          { square: 'g7', tone: 'red' },
          { square: 'h6', tone: 'red' },
        ],
      },
      25: {
        narracion:
          '13...gxf6 abre la columna g para las torres negras, pero su rey queda desnudo frente a Ab2, Dd4 y Ch4 con compensación explosiva.',
        visualArrows: [
          { from: 'c1', to: 'b2', brush: 'green' },
          { from: 'd1', to: 'd4', brush: 'green' },
        ],
        visualSquares: [
          { square: 'f6', brush: 'red' },
          { square: 'g8', brush: 'red' },
        ],
      },
    },
    planVisuals: {
      structureHighlights: [
        { square: 'd5', brush: 'green' },
        { square: 'f6', brush: 'red' },
        { square: 'g8', brush: 'red' },
      ],
      structureZones: [
        { square: 'f6', tone: 'red' },
        { square: 'g7', tone: 'red' },
        { square: 'h6', tone: 'red' },
      ],
      structureArrows: [{ from: 'c1', to: 'b2', brush: 'green' }],
      whiteArrows: [
        { from: 'c1', to: 'b2', brush: 'green' },
        { from: 'd1', to: 'd4', brush: 'red' },
        { from: 'f3', to: 'h4', brush: 'blue' },
      ],
      whiteHighlights: [
        { square: 'f6', brush: 'red' },
        { square: 'h6', brush: 'red' },
      ],
      whiteZones: [
        { square: 'f6', tone: 'red' },
        { square: 'g7', tone: 'red' },
      ],
      blackArrows: [
        { from: 'e7', to: 'g6', brush: 'yellow' },
        { from: 'g8', to: 'h8', brush: 'yellow' },
      ],
      blackHighlights: [{ square: 'g6', brush: 'yellow' }],
      blackZones: [{ square: 'g6', tone: 'yellow' }],
      linkedPawnStructureLabel: 'Cuña blanca en d5 y enroque negro destrozado tras Txf6 gxf6',
      rememberSummary:
        'En el Ataque Greco recuerda las dos reglas de oro: contra 8...Cxc3? juega 9.bxc3 y 10.Aa3!; contra 8...Axc3 intercala siempre 9.d5!.',
    },
  },

  'it-two-knights-polerio': {
    plies: {
      3: {
        narracion:
          '2...Cc6 defiende e5 de la forma habitual.',
        visualArrows: [{ from: 'c6', to: 'e5', brush: 'green' }],
        visualSquares: [{ square: 'e5', brush: 'green' }],
      },
      4: {
        narracion:
          '3.Ac4 apunta directamente al punto débil f7.',
        visualArrows: [{ from: 'c4', to: 'f7', brush: 'red' }],
        visualSquares: [{ square: 'f7', brush: 'red' }],
      },
      5: {
        narracion:
          '3...Cf6 ataca e4 e invita a la batalla más antigua de la teoría: 4.Cg5.',
        realThreat: 'Ataca el peón de e4.',
        visualArrows: [{ from: 'f6', to: 'e4', brush: 'red' }],
        visualSquares: [{ square: 'e4', brush: 'red' }],
      },
      6: {
        narracion:
          '4.Cg5! ataca f7 con dos piezas a la vez (caballo y alfil) obligando a las Negras a cortar la diagonal de inmediato con 4...d5.',
        realThreat: 'Amenaza 5.Cxf7 (horquilla a dama y torre) o 5.Axf7+.',
        visualArrows: [
          { from: 'g5', to: 'f7', brush: 'red' },
          { from: 'c4', to: 'f7', brush: 'red' },
        ],
        visualSquares: [{ square: 'f7', brush: 'red' }],
      },
      7: {
        narracion:
          '4...d5 es la única defensa clásica sana: corta la diagonal del alfil de c4 y sacrifica un peón para tomar la iniciativa.',
        visualArrows: [{ from: 'd5', to: 'c4', brush: 'yellow' }],
        visualSquares: [{ square: 'd5', brush: 'yellow' }],
        sidelines: [
          {
            id: 'it-polerio-traxler-bxf7',
            kind: 'trap_punish',
            title: 'Desactivar el Contragambito Traxler (4...Ac5?!) con 5.Axf7+!',
            deviator: 'b',
            triggerSan: 'Bc5',
            replacesMainPly: true,
            verdict: 'trampa',
            whyTempting:
              'Las Negras ignoran la amenaza en f7 para lanzarte 5.Cxf7?? Axf2+! y un ataque feroz sobre tu rey. ¡No caigas en su terreno: toma con ALFIL!',
            steps: [
              {
                san: 'Bxf7+',
                explanation:
                  '¡La refutación práctica del Traxler! Quitas el enroque negro CON JAQUE sin darles tiempo jamás de sacrificar en f2.',
                arrows: [{ from: 'c4', to: 'f7', brush: 'green' }],
                highlightSquares: [
                  { square: 'f7', brush: 'green' },
                  { square: 'e8', brush: 'red' },
                ],
              },
              {
                san: 'Ke7',
                explanation:
                  'El rey debe salir a e7 (si 5...Rf8, 6.Ab3 deja al rey encerrado con peón limpio de más).',
                arrows: [{ from: 'e8', to: 'e7', brush: 'yellow' }],
                highlightSquares: [{ square: 'e7', brush: 'red' }],
              },
              {
                san: 'Bd5',
                explanation:
                  'Retiras el alfil al centro bloqueando d5 y manteniendo un peón limpio de ventaja y al rey negro expuesto tras 7.O-O.',
                arrows: [{ from: 'f7', to: 'd5', brush: 'green' }],
                highlightSquares: [{ square: 'd5', brush: 'green' }],
              },
            ],
            memoryRule: 'Contra el Traxler (4...Ac5), nunca tomes con 5.Cxf7 permitiendo ...Axf2+: juega 5.Axf7+! Re7 6.Ad5! con peón de más y rey seguro.',
          },
        ],
      },
      8: {
        narracion:
          '5.exd5 acepta el peón y pone a las Negras ante la gran encrucijada: 5...Ca5 (sano) o el fatídico 5...Cxd5? (Hígado Frito).',
        visualArrows: [{ from: 'd5', to: 'c6', brush: 'red' }],
        visualSquares: [{ square: 'c6', brush: 'red' }],
      },
      9: {
        narracion:
          '5...Ca5! es la defensa Polerio correcta: en vez de recapturar en d5, ataca a tu alfil de c4 para ganar tiempos y compensación dinámica.',
        realThreat: 'Ataca al alfil blanco de c4.',
        visualArrows: [{ from: 'a5', to: 'c4', brush: 'red' }],
        visualSquares: [{ square: 'c4', brush: 'red' }],
        sidelines: [
          {
            id: 'it-polerio-nxd5-friedliver',
            kind: 'trap_punish',
            title: 'Castigar 5...Cxd5? con el Ataque Hígado Frito (6.Cxf7!)',
            deviator: 'b',
            triggerSan: 'Nxd5',
            replacesMainPly: true,
            verdict: 'trampa',
            whyTempting:
              'Recapturar el peón central con el caballo parece lo más natural del mundo, pero deja el punto f7 a merced del sacrificio más famoso de la Italiana.',
            steps: [
              {
                san: 'Nxf7',
                explanation:
                  '¡Sacrificio Fegatello! Haces horquilla a dama y torre obligando al rey negro a salir al centro.',
                arrows: [
                  { from: 'f7', to: 'd8', brush: 'red' },
                  { from: 'f7', to: 'h8', brush: 'red' },
                ],
                highlightSquares: [{ square: 'f7', brush: 'green' }],
              },
              {
                san: 'Kxf7',
                explanation:
                  'Captura forzada que arrastra al rey al fuego cruzado de tus piezas.',
                arrows: [{ from: 'e8', to: 'f7', brush: 'yellow' }],
                highlightSquares: [{ square: 'f7', brush: 'red' }],
              },
              {
                san: 'Qf3+',
                explanation:
                  'Jaque doble de ataque sobre el rey y el caballo clavado de d5: tras 7...Re6 8.Cc3 el ataque blanco es devastador.',
                arrows: [
                  { from: 'f3', to: 'f7', brush: 'red' },
                  { from: 'f3', to: 'd5', brush: 'red' },
                ],
                highlightSquares: [{ square: 'd5', brush: 'red' }],
              },
            ],
            memoryRule: 'En cuanto veas 5...Cxd5? tras 4.Cg5 d5 5.exd5, sacrifica sin dudar con 6.Cxf7! Rxf7 7.Df3+.',
            transposesToLineId: 'it-fried-liver',
          },
        ],
      },
      10: {
        narracion:
          '6.Ab5+! es la línea principal de Polerio: salva el alfil con jaque para forzar ...c6 y debilitar la estructura negra del flanco de dama.',
        realThreat: 'Jaque al rey negro en e8.',
        visualArrows: [{ from: 'b5', to: 'e8', brush: 'red' }],
        visualSquares: [{ square: 'e8', brush: 'red' }],
      },
      11: {
        narracion:
          '6...c6 bloquea el jaque entregando el peón a cambio de abrir líneas y echar al alfil blanco.',
        visualArrows: [{ from: 'c6', to: 'b5', brush: 'yellow' }],
        visualSquares: [{ square: 'c6', brush: 'yellow' }],
      },
      12: {
        narracion:
          '7.dxc6 cobra el peón limpio y deja a las Negras con el flanco de dama fragmentado.',
        visualArrows: [{ from: 'd5', to: 'c6', brush: 'green' }],
        visualSquares: [{ square: 'c6', brush: 'green' }],
      },
      13: {
        narracion:
          '7...bxc6 recaptura ganando un tiempo sobre tu alfil de b5 y abriendo la columna b y la diagonal a6-f1.',
        realThreat: 'Ataca al alfil blanco de b5.',
        visualArrows: [{ from: 'c6', to: 'b5', brush: 'red' }],
        visualSquares: [{ square: 'b5', brush: 'red' }],
      },
      14: {
        narracion:
          '8.Ae2 es la retirada más sólida y recomendada: el alfil vuelve a defender el flanco de rey (g4/f3) y no queda cortado como en a4.',
        visualArrows: [{ from: 'e2', to: 'g4', brush: 'green' }],
        visualSquares: [{ square: 'e2', brush: 'green' }],
      },
      15: {
        narracion:
          '8...h6 expulsa al caballo de g5 para ganar espacio con ...e4 e iniciar el acoso negro.',
        realThreat: 'Ataca al caballo blanco de g5.',
        visualArrows: [
          { from: 'h6', to: 'g5', brush: 'red' },
          { from: 'e5', to: 'e4', brush: 'yellow' },
        ],
        visualSquares: [{ square: 'g5', brush: 'red' }],
      },
      16: {
        narracion:
          '9.Cf3! es la retirada correcta (aunque permita ...e4) porque el caballo saltará enseguida a la casilla centralizada e5.',
        visualArrows: [{ from: 'f3', to: 'e5', brush: 'blue' }],
        visualSquares: [{ square: 'e5', brush: 'blue' }],
        sidelines: [
          {
            id: 'it-polerio-nh3-blunder',
            kind: 'trap_avoid',
            title: 'Evitar 9.Ch3? porque ...Axh3 destroza tu enroque',
            deviator: 'w',
            triggerSan: 'Nh3',
            replacesMainPly: true,
            verdict: 'mala',
            whyTempting:
              'Retirar a h3 parece evitar que el peón negro avance a e4 atacando tu caballo, pero deja tu estructura de rey a merced del alfil de c8.',
            steps: [
              {
                san: 'Bxh3',
                explanation:
                  'Las Negras cambian de inmediato destruyendo tu escudo de peones del flanco de rey.',
                arrows: [{ from: 'c8', to: 'h3', brush: 'red' }],
                highlightSquares: [{ square: 'h3', brush: 'red' }],
              },
              {
                san: 'gxh3',
                explanation:
                  'Quedas con peones doblados y el rey expuesto sin refugio seguro en el flanco de rey.',
                arrows: [{ from: 'g2', to: 'h3', brush: 'yellow' }],
                highlightSquares: [{ square: 'h1', brush: 'red' }],
              },
              {
                san: 'Qd5',
                explanation:
                  'La dama entra tocando la torre de h1 y dominando el centro; la iniciativa negra se vuelve imparable.',
                arrows: [{ from: 'd5', to: 'h1', brush: 'red' }],
                highlightSquares: [{ square: 'h1', brush: 'red' }],
              },
            ],
            memoryRule: 'En la Polerio tras 8...h6, retira siempre 9.Cf3! camino de e5 y jamás 9.Ch3?.',
          },
        ],
      },
      17: {
        narracion:
          '9...e4 gana espacio central atacando el caballo de f3 y abriendo diagonales para los alfiles negros.',
        realThreat: 'Ataca al caballo blanco de f3.',
        visualArrows: [{ from: 'e4', to: 'f3', brush: 'red' }],
        visualSquares: [{ square: 'f3', brush: 'red' }],
      },
      18: {
        narracion:
          '10.Ce5 coloca el caballo en un puesto central activo desde donde vigila c6, d3 y g4.',
        visualArrows: [
          { from: 'e5', to: 'c6', brush: 'green' },
          { from: 'e5', to: 'd3', brush: 'blue' },
        ],
        visualSquares: [{ square: 'e5', brush: 'green' }],
      },
      19: {
        narracion:
          '10...Ac5 apunta a f2 buscando acelerar el ataque antes de que completes el enroque.',
        visualArrows: [{ from: 'c5', to: 'f2', brush: 'red' }],
        visualSquares: [{ square: 'f2', brush: 'red' }],
      },
      20: {
        narracion:
          '11.c3 prepara d4 para liquidar el molesto peón de e4 y abrir paso a tu desarrollo con el peón de ventaja.',
        visualArrows: [{ from: 'd2', to: 'd4', brush: 'blue' }],
        visualSquares: [{ square: 'd4', brush: 'blue' }],
      },
      21: {
        narracion:
          '11...Ad6 ataca al caballo centralizado de e5 intentando ganar tiempos sobre tus piezas.',
        realThreat: 'Ataca al caballo blanco de e5.',
        visualArrows: [{ from: 'd6', to: 'e5', brush: 'red' }],
        visualSquares: [{ square: 'e5', brush: 'red' }],
      },
      22: {
        narracion:
          '12.d4! contraataca el centro a tiempo: fuerza el cambio al paso y desactiva la cuña negra de e4.',
        visualArrows: [{ from: 'd4', to: 'e5', brush: 'green' }],
        visualSquares: [{ square: 'd4', brush: 'green' }],
      },
      23: {
        narracion:
          '12...exd3 captura al paso para no dejar que tu centro se consolide por completo.',
        visualArrows: [{ from: 'e4', to: 'd3', brush: 'yellow' }],
        visualSquares: [{ square: 'd3', brush: 'yellow' }],
      },
      24: {
        narracion:
          '13.Cxd3 salva el caballo en una casilla sólida, cierra el ataque sobre f2 y deja listo O-O con tu peón limpio de más.',
        visualArrows: [
          { from: 'd3', to: 'c5', brush: 'green' },
          { from: 'e1', to: 'g1', brush: 'blue' },
        ],
        visualSquares: [{ square: 'd3', brush: 'green' }],
      },
      25: {
        narracion:
          '13...O-O completa el desarrollo negro; tras 14.O-O las Blancas consolidan su peón sano de ventaja en el flanco de rey.',
        visualArrows: [{ from: 'e1', to: 'g1', brush: 'green' }],
        visualSquares: [{ square: 'g1', brush: 'green' }],
      },
    },
    planVisuals: {
      structureHighlights: [
        { square: 'c6', brush: 'red' },
        { square: 'a7', brush: 'red' },
        { square: 'f2', brush: 'green' },
        { square: 'g2', brush: 'green' },
      ],
      structureZones: [
        { square: 'c6', tone: 'red' },
        { square: 'f2', tone: 'green' },
        { square: 'g2', tone: 'green' },
      ],
      structureArrows: [{ from: 'e1', to: 'g1', brush: 'green' }],
      whiteArrows: [
        { from: 'e1', to: 'g1', brush: 'green' },
        { from: 'c1', to: 'f4', brush: 'green' },
        { from: 'b1', to: 'd2', brush: 'blue' },
      ],
      whiteHighlights: [
        { square: 'f4', brush: 'green' },
        { square: 'c6', brush: 'red' },
      ],
      whiteZones: [
        { square: 'g1', tone: 'green' },
        { square: 'c6', tone: 'red' },
      ],
      blackArrows: [
        { from: 'd8', to: 'c7', brush: 'yellow' },
        { from: 'f8', to: 'e8', brush: 'yellow' },
      ],
      blackHighlights: [{ square: 'h2', brush: 'red' }],
      blackZones: [{ square: 'h2', tone: 'red' }],
      linkedPawnStructureLabel: 'Peón sano de ventaja blanco (mayoría en el flanco de rey) vs islas negras a7/c6',
      rememberSummary:
        'Contra el Polerio retira 8.Ae2 y 9.Cf3-e5 (¡nunca Ch3!), responde al Traxler con 5.Axf7+! y castiga 5...Cxd5? con 6.Cxf7!.',
    },
  },

  'it-fried-liver': {
    plies: {
      3: {
        narracion:
          '2...Cc6 defiende e5 de forma clásica.',
        visualArrows: [{ from: 'c6', to: 'e5', brush: 'green' }],
        visualSquares: [{ square: 'e5', brush: 'green' }],
      },
      4: {
        narracion:
          '3.Ac4 apunta a f7, preparando la combinación más célebre del ajedrez de club.',
        visualArrows: [{ from: 'c4', to: 'f7', brush: 'red' }],
        visualSquares: [{ square: 'f7', brush: 'red' }],
      },
      5: {
        narracion:
          '3...Cf6 ataca e4 invitando a 4.Cg5.',
        visualArrows: [{ from: 'f6', to: 'e4', brush: 'red' }],
        visualSquares: [{ square: 'e4', brush: 'red' }],
      },
      6: {
        narracion:
          '4.Cg5 ataca f7 con caballo y alfil a la vez.',
        realThreat: 'Amenaza 5.Cxf7 ganando dama o torre.',
        visualArrows: [
          { from: 'g5', to: 'f7', brush: 'red' },
          { from: 'c4', to: 'f7', brush: 'red' },
        ],
        visualSquares: [{ square: 'f7', brush: 'red' }],
      },
      7: {
        narracion:
          '4...d5 corta la diagonal del alfil de c4.',
        visualArrows: [{ from: 'd5', to: 'c4', brush: 'yellow' }],
        visualSquares: [{ square: 'd5', brush: 'yellow' }],
      },
      8: {
        narracion:
          '5.exd5 captura y tiende la trampa a cualquier rival que recapture automáticamente con el caballo.',
        visualArrows: [{ from: 'd5', to: 'c6', brush: 'red' }],
        visualSquares: [{ square: 'd5', brush: 'green' }],
      },
      9: {
        narracion:
          '5...Cxd5? es el error práctico que da nombre al Hígado Frito: deja f7 defendido únicamente por el rey y sin la protección del caballo de f6.',
        visualArrows: [{ from: 'g5', to: 'f7', brush: 'red' }],
        visualSquares: [{ square: 'f7', brush: 'red' }],
      },
      10: {
        narracion:
          '6.Cxf7!! ¡El Ataque Fegatello / Hígado Frito! Sacrificas el caballo haciendo horquilla a dama y torre para arrastrar al rey negro al centro del tablero.',
        realThreat: 'Horquilla sobre la dama de d8 y la torre de h8: obliga a 6...Rxf7.',
        visualArrows: [
          { from: 'f7', to: 'd8', brush: 'red' },
          { from: 'f7', to: 'h8', brush: 'red' },
        ],
        visualSquares: [{ square: 'f7', brush: 'green' }],
        zoneSquares: [
          { square: 'f7', tone: 'red' },
          { square: 'e6', tone: 'red' },
        ],
      },
      11: {
        narracion:
          '6...Rxf7 es forzada: el rey abandona su refugio y queda expuesto a la entrada inmediata de tu dama.',
        visualArrows: [{ from: 'd1', to: 'f3', brush: 'blue' }],
        visualSquares: [{ square: 'f7', brush: 'red' }],
      },
      12: {
        narracion:
          '7.Df3+! jaque y ataque doble al caballo clavado de d5: las Negras no pueden salvar el caballo sin sacar todavía más al rey.',
        realThreat: 'Jaque al rey en f7 y ataque simultáneo al caballo clavado de d5.',
        visualArrows: [
          { from: 'f3', to: 'f7', brush: 'red' },
          { from: 'f3', to: 'd5', brush: 'red' },
          { from: 'c4', to: 'd5', brush: 'red' },
        ],
        visualSquares: [
          { square: 'f7', brush: 'red' },
          { square: 'd5', brush: 'red' },
        ],
      },
      13: {
        narracion:
          '7...Re6 es la única defensa para sostener el caballo de d5 con el propio rey, pero el monarca queda rodeado en el corazón del tablero.',
        visualArrows: [{ from: 'e6', to: 'd5', brush: 'yellow' }],
        visualSquares: [
          { square: 'e6', brush: 'red' },
          { square: 'd5', brush: 'red' },
        ],
        sidelines: [
          {
            id: 'it-fl-kg8-mate',
            kind: 'trap_punish',
            title: 'Castigar 7...Rg8?? con mate forzado en tres jugadas',
            deviator: 'b',
            triggerSan: 'Kg8',
            replacesMainPly: true,
            verdict: 'trampa',
            whyTempting:
              'A casi todos los aficionados les da pánico llevar el rey a e6, así que retroceden a g8... ¡y pierden en el acto!',
            steps: [
              {
                san: 'Bxd5+',
                explanation:
                  '¡Jaque mortal capturando el caballo clavado! La única forma de retrasar el mate es entregar la dama.',
                arrows: [{ from: 'c4', to: 'd5', brush: 'red' }],
                highlightSquares: [
                  { square: 'd5', brush: 'green' },
                  { square: 'g8', brush: 'red' },
                ],
              },
              {
                san: 'Qxd5',
                explanation:
                  'Las Negras entregan su dama desesperadas para evitar el mate inmediato.',
                arrows: [{ from: 'd8', to: 'd5', brush: 'yellow' }],
                highlightSquares: [{ square: 'd5', brush: 'red' }],
              },
              {
                san: 'Qxd5+',
                explanation:
                  'Capturas la dama con jaque; tras la única jugada 9...Ae6, 10.Dxe6# es jaque mate.',
                arrows: [{ from: 'd5', to: 'g8', brush: 'red' }],
                highlightSquares: [{ square: 'e6', brush: 'red' }],
              },
            ],
            memoryRule: 'Si contra 7.Df3+ el negro esconde el rey en g8 o e8, 8.Axd5+ gana la dama y da mate inmediato.',
          },
        ],
      },
      14: {
        narracion:
          '8.Cc3! añade el tercer atacante sobre el caballo clavado de d5 con ganancia de tiempo: cada jugada blanca desarrolla atacando.',
        realThreat: 'Amenaza 9.Cxd5 o 9.Axd5+ ganando material decisivo.',
        visualArrows: [
          { from: 'c3', to: 'd5', brush: 'red' },
          { from: 'c4', to: 'd5', brush: 'red' },
          { from: 'f3', to: 'd5', brush: 'red' },
        ],
        visualSquares: [{ square: 'd5', brush: 'red' }],
      },
      15: {
        narracion:
          '8...Cb4 es la única defensa seria del negro: defiende d5 y amenaza la horquilla ...Cxc2+ para intentar ganar respiro.',
        realThreat: 'Amenaza 9...Cxc2+ haciendo horquilla al rey blanco y la torre de a1.',
        visualArrows: [
          { from: 'b4', to: 'd5', brush: 'yellow' },
          { from: 'b4', to: 'c2', brush: 'red' },
        ],
        visualSquares: [{ square: 'c2', brush: 'red' }],
        sidelines: [
          {
            id: 'it-fl-ne7-passive',
            kind: 'trap_punish',
            title: 'Castigar la defensa pasiva 8...Ce7? abriendo el centro con 9.d4!',
            deviator: 'b',
            triggerSan: 'Ne7',
            replacesMainPly: true,
            verdict: 'mala',
            whyTempting:
              'Sobreproteger d5 con ...Ce7 parece sólido y seguro, pero encierra al alfil de f8 y te regala el golpe central d4.',
            steps: [
              {
                san: 'd4',
                explanation:
                  '¡Regla de oro contra un rey en el centro: abre líneas! Amenazas dxe5 y Ag5 clavando al nuevo defensor.',
                arrows: [
                  { from: 'd4', to: 'e5', brush: 'red' },
                  { from: 'c1', to: 'g5', brush: 'blue' },
                ],
                highlightSquares: [{ square: 'e6', brush: 'red' }],
              },
              {
                san: 'c6',
                explanation:
                  'Las Negras intentan apuntalar d5 a toda costa mientras su rey sigue atrapado en e6.',
                arrows: [{ from: 'c6', to: 'd5', brush: 'yellow' }],
                highlightSquares: [{ square: 'd5', brush: 'yellow' }],
              },
              {
                san: 'Bg5',
                explanation:
                  'Clavas al defensor de d5 y preparas O-O-O y The1: el rey negro en e6 no sobrevive a todas tus piezas entrando.',
                arrows: [{ from: 'g5', to: 'e7', brush: 'red' }],
                highlightSquares: [
                  { square: 'e7', brush: 'red' },
                  { square: 'e6', brush: 'red' },
                ],
              },
            ],
            memoryRule: 'Contra 8...Ce7? en el Hígado Frito, abre enseguida el centro con 9.d4! y clava con 10.Ag5!.',
          },
        ],
      },
      16: {
        narracion:
          '9.Ab3! resuelve el contrajuego negro de un plumazo: el alfil cubre directamente c2 mientras sigue apuntando como un láser hacia d5 y el rey en e6.',
        visualArrows: [
          { from: 'b3', to: 'c2', brush: 'green' },
          { from: 'b3', to: 'd5', brush: 'red' },
        ],
        visualSquares: [
          { square: 'c2', brush: 'green' },
          { square: 'd5', brush: 'red' },
        ],
        sidelines: [
          {
            id: 'it-fl-oo-blunder',
            kind: 'trap_avoid',
            title: 'Evitar 9.O-O? dejando caer el peón de c2 con 9...Cxc2!',
            deviator: 'w',
            triggerSan: 'O-O',
            replacesMainPly: true,
            verdict: 'mala',
            whyTempting:
              'Enrocar rápido para jugar Te1 parece imparable, pero olvida la amenaza directa del caballo negro sobre c2 y a1.',
            steps: [
              {
                san: 'Nxc2',
                explanation:
                  'El caballo entra atacando tu torre de a1 y amenazando saltar a d4 contra tu dama.',
                arrows: [
                  { from: 'c2', to: 'a1', brush: 'red' },
                  { from: 'c2', to: 'd4', brush: 'red' },
                ],
                highlightSquares: [{ square: 'c2', brush: 'red' }],
              },
              {
                san: 'Rb1',
                explanation:
                  'Salvas la torre perdiendo un tiempo vital en el ataque.',
                arrows: [{ from: 'a1', to: 'b1', brush: 'yellow' }],
                highlightSquares: [{ square: 'd4', brush: 'red' }],
              },
              {
                san: 'Nd4',
                explanation:
                  '¡Contraataque demoledor! El caballo ataca tu dama de f3 y apaga por completo el fuego blanco conservando la pieza extra.',
                arrows: [{ from: 'd4', to: 'f3', brush: 'red' }],
                highlightSquares: [{ square: 'f3', brush: 'red' }],
              },
            ],
            memoryRule: 'En el Hígado Frito, tras 8...Cb4 defiende SIEMPRE c2 primero con 9.Ab3! (o 9.De4) antes de enrocar.',
          },
        ],
      },
      17: {
        narracion:
          '9...c6 refuerza d5 con peón y evita cualquier sacrificio inmediato en esa casilla.',
        visualArrows: [{ from: 'c6', to: 'd5', brush: 'yellow' }],
        visualSquares: [{ square: 'd5', brush: 'yellow' }],
      },
      18: {
        narracion:
          '10.a3! expulsa al caballo negro de b4 —el otro defensor de d5— preparando ganar material o forzar el cambio de damas favorable.',
        realThreat: 'Ataca al caballo de b4.',
        visualArrows: [{ from: 'a3', to: 'b4', brush: 'red' }],
        visualSquares: [{ square: 'b4', brush: 'red' }],
      },
      19: {
        narracion:
          '10...Df6 es el recurso defensivo más tenaz de la teoría moderna: ofrece devolver la pieza extra para cambiar damas y sacar al rey del peligro.',
        visualArrows: [{ from: 'f6', to: 'f3', brush: 'yellow' }],
        visualSquares: [{ square: 'f6', brush: 'yellow' }],
      },
      20: {
        narracion:
          '11.Dxf6+ acepta el cambio de damas porque te permite cobrar de inmediato el caballo de b4 y pasar a un final con enorme ventaja estructural y de desarrollo.',
        realThreat: 'Jaque al rey negro en e6.',
        visualArrows: [{ from: 'f6', to: 'e6', brush: 'red' }],
        visualSquares: [{ square: 'f6', brush: 'green' }],
      },
      21: {
        narracion:
          '11...gxf6 recaptura obligadamente con peón (para no soltar el caballo de d5), arruinando por completo la estructura negra del flanco de rey.',
        visualArrows: [{ from: 'g7', to: 'f6', brush: 'yellow' }],
        visualSquares: [
          { square: 'f6', brush: 'red' },
          { square: 'f7', brush: 'red' },
        ],
      },
      22: {
        narracion:
          '12.axb4 recupera la pieza sacrificada en la jugada 6 con la columna a abierta para tu torre y el rey negro todavía expuesto en e6.',
        visualArrows: [
          { from: 'a3', to: 'b4', brush: 'green' },
          { from: 'a1', to: 'a8', brush: 'blue' },
        ],
        visualSquares: [{ square: 'b4', brush: 'green' }],
      },
      23: {
        narracion:
          '12...Axb4 desarrolla recuperando el peón y clavando el caballo de c3, intentando aguantar en el final.',
        visualArrows: [{ from: 'b4', to: 'e1', brush: 'yellow' }],
        visualSquares: [{ square: 'c3', brush: 'yellow' }],
      },
      24: {
        narracion:
          '13.f4! golpea inmediatamente la base del centro negro e5 para abrir más líneas contra el rey en e6 y desactivar la mayoría negra.',
        realThreat: 'Amenaza 14.fxe5 o 14.f5+ abriendo la posición sobre el rey negro.',
        visualArrows: [
          { from: 'f4', to: 'e5', brush: 'red' },
          { from: 'f4', to: 'f5', brush: 'blue' },
        ],
        visualSquares: [{ square: 'e5', brush: 'red' }],
      },
      25: {
        narracion:
          '13...a5 busca contrajuego en el ala de dama; las Blancas enrocan y mantienen una ventaja muy cómoda (+0.78) gracias a su estructura sana y el rey negro varado.',
        visualArrows: [{ from: 'e1', to: 'g1', brush: 'green' }],
        visualSquares: [{ square: 'e6', brush: 'red' }],
      },
    },
    planVisuals: {
      structureHighlights: [
        { square: 'e6', brush: 'red' },
        { square: 'f6', brush: 'red' },
        { square: 'f4', brush: 'green' },
      ],
      structureZones: [
        { square: 'e6', tone: 'red' },
        { square: 'f6', tone: 'red' },
        { square: 'e5', tone: 'red' },
      ],
      structureArrows: [
        { from: 'f4', to: 'e5', brush: 'red' },
        { from: 'e1', to: 'g1', brush: 'green' },
      ],
      whiteArrows: [
        { from: 'e1', to: 'g1', brush: 'green' },
        { from: 'f4', to: 'e5', brush: 'red' },
        { from: 'c1', to: 'd2', brush: 'blue' },
      ],
      whiteHighlights: [
        { square: 'e6', brush: 'red' },
        { square: 'e5', brush: 'red' },
      ],
      whiteZones: [
        { square: 'e6', tone: 'red' },
        { square: 'f5', tone: 'green' },
      ],
      blackArrows: [
        { from: 'b4', to: 'c3', brush: 'yellow' },
        { from: 'h8', to: 'd8', brush: 'yellow' },
      ],
      blackHighlights: [{ square: 'd5', brush: 'yellow' }],
      blackZones: [{ square: 'd5', tone: 'yellow' }],
      linkedPawnStructureLabel: 'Final técnico del Fegatello: rey negro varado en e6 y peones doblados f6/f7',
      rememberSummary:
        'En el Hígado Frito: 6.Cxf7! Rxf7 7.Df3+ Re6 8.Cc3 Cb4, protege c2 con 9.Ab3!, echa el caballo con 10.a3! y abre el centro con f4/d4.',
    },
  },
};
