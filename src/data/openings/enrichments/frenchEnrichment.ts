import type { RepertoireEnrichmentMap } from '../enrichmentLoader';

/**
 * Curated, non-generic explanations, 1:1 synchronized legal visuals,
 * authentic traps/sidelines, and strategic planVisuals for ALL 10 lines
 * of Defensa Francesa (french).
 */
export const FRENCH_ENRICHMENT: RepertoireEnrichmentMap = {
  // =========================================================================
  // 1. VARIANTE DEL CAMBIO (fr-exchange)
  // 1.e4 e6 2.d4 d5 3.exd5 exd5 4.Nf3 Bd6 5.Bd3 Ne7 6.O-O O-O 7.Re1 Bf5 8.Bxf5 Nxf5 9.Qd3 Nh4 10.Nbd2 Nd7 11.a4 Nxf3+ 12.Nxf3 c6 13.Bg5 Qc7
  // =========================================================================
  'fr-exchange': {
    plies: {
      0: {
        narracion:
          '1.e4 toma el centro. Con la Defensa Francesa vas a levantar una muralla irrompible en d5-e6 para luego demoler la base central blanca con ...c5 y ...f6.',
        visualArrows: [{ from: 'e4', to: 'd5', brush: 'yellow' }],
        visualSquares: [{ square: 'e4', brush: 'yellow' }],
      },
      1: {
        narracion:
          '1...e6 prepara el golpe apoyado ...d5. Aceptas encerrar temporalmente a tu alfil de c8 a cambio de que tu peón de c7 quede libre para golpear d4 en un solo tiempo.',
        visualArrows: [{ from: 'd7', to: 'd5', brush: 'blue' }],
        visualSquares: [{ square: 'e6', brush: 'green' }],
      },
      2: {
        narracion:
          '2.d4 construye el centro clásico blanco de dos peones.',
        visualArrows: [{ from: 'd4', to: 'e5', brush: 'yellow' }],
        visualSquares: [{ square: 'd4', brush: 'yellow' }],
      },
      3: {
        narracion:
          '2...d5! plantea la gran pregunta de la Francesa atacando e4 con respaldo de peón.',
        realThreat: 'Ataca el peón blanco de e4.',
        visualArrows: [{ from: 'd5', to: 'e4', brush: 'red' }],
        visualSquares: [
          { square: 'd5', brush: 'green' },
          { square: 'e4', brush: 'red' },
        ],
      },
      4: {
        narracion:
          '3.exd5 (Variante del Cambio) renuncia a la ventaja de espacio para buscar juego simétrico. Como regalo involuntario, te libera de inmediato tu alfil de c8.',
        visualArrows: [{ from: 'e6', to: 'd5', brush: 'blue' }],
        visualSquares: [{ square: 'd5', brush: 'yellow' }],
      },
      5: {
        narracion:
          '3...exd5 abre la diagonal del alfil de c8 y la columna e: el famoso «alfil malo» de la Francesa acaba de desaparecer en la jugada 3.',
        visualArrows: [{ from: 'c8', to: 'f5', brush: 'blue' }],
        visualSquares: [{ square: 'd5', brush: 'green' }],
      },
      6: {
        narracion:
          '4.Cf3 desarrolla controlando e5 y preparando el enroque rápido.',
        visualArrows: [{ from: 'f3', to: 'e5', brush: 'yellow' }],
        visualSquares: [{ square: 'f3', brush: 'yellow' }],
      },
      7: {
        narracion:
          '4...Ad6 coloca el alfil en la diagonal activa b8-h2 antes de desarrollar el caballo de g8 por e7 para evitar clavadas molestas.',
        visualArrows: [{ from: 'd6', to: 'h2', brush: 'green' }],
        visualSquares: [{ square: 'd6', brush: 'green' }],
      },
      8: {
        narracion:
          '5.Ad3 desarrolla en espejo mirando a h7.',
        visualArrows: [{ from: 'd3', to: 'h7', brush: 'yellow' }],
        visualSquares: [{ square: 'd3', brush: 'yellow' }],
      },
      9: {
        narracion:
          '5...Ce7! Jugada fina que rompe la simetría de forma inteligente: esquiva cualquier clavada Ag5 y prepara el cambio de alfiles de casillas claras con ...Af5.',
        visualArrows: [
          { from: 'e7', to: 'f5', brush: 'blue' },
          { from: 'c8', to: 'f5', brush: 'blue' },
        ],
        visualSquares: [{ square: 'e7', brush: 'green' }],
        sidelines: [
          {
            id: 'fr-exchange-avoid-nf6',
            kind: 'trap_avoid',
            title: 'Por qué 5...Ce7 supera a copiar 5...Cf6: evitas la molesta clavada Ag5',
            deviator: 'b',
            triggerSan: 'Nf6',
            replacesMainPly: true,
            verdict: 'imprecisa',
            whyTempting:
              'Copiar en espejo con 5...Cf6 parece natural, pero al ir un tiempo atrás sufres la clavada Ag5 sin poder cambiar el alfil de d3 tan limpiamente.',
            steps: [
              {
                san: 'Bg5',
                explanation:
                  '6.Ag5! clava tu caballo contra la dama y te incomoda justo cuando vas a enrocar.',
                arrows: [{ from: 'g5', to: 'f6', brush: 'red' }],
                highlightSquares: [{ square: 'g5', brush: 'red' }],
              },
              {
                san: 'O-O',
                explanation:
                  'Aunque enroques, el blanco conserva una molesta presión en la columna e y la clavada.',
                arrows: [{ from: 'e1', to: 'g1', brush: 'yellow' }],
                highlightSquares: [{ square: 'g8', brush: 'yellow' }],
              },
              {
                san: 'O-O',
                explanation:
                  'Con 5...Ce7 evitabas esta clavada y podías jugar ...Af5 limpiamente igualando sin esfuerzo.',
                arrows: [{ from: 'f1', to: 'e1', brush: 'red' }],
                highlightSquares: [{ square: 'f6', brush: 'red' }],
              },
            ],
            memoryRule:
              'En la Variante del Cambio de la Francesa, desarrolla ...Ad6 y ...Ce7 (en vez de ...Cf6) para anular Ag5 y jugar ...Af5.',
          },
        ],
      },
      10: {
        narracion:
          '6.O-O pone a salvo al rey blanco y prepara Te1 en la columna abierta.',
        visualArrows: [{ from: 'f1', to: 'e1', brush: 'yellow' }],
        visualSquares: [{ square: 'g1', brush: 'yellow' }],
      },
      11: {
        narracion:
          '6...O-O asegura tu rey con la casilla f5 lista para tu alfil de c8.',
        visualArrows: [{ from: 'c8', to: 'f5', brush: 'blue' }],
        visualSquares: [{ square: 'g8', brush: 'green' }],
      },
      12: {
        narracion:
          '7.Te1 ocupa la columna e abierta buscando alguna iniciativa.',
        visualArrows: [{ from: 'e1', to: 'e7', brush: 'yellow' }],
        visualSquares: [{ square: 'e1', brush: 'yellow' }],
        sidelines: [
          {
            id: 'fr-exchange-trap-greek-gift',
            kind: 'trap_punish',
            title: 'El Regalo Griego falso (7.Axh7+?): refutación limpia con 8...Rg8',
            deviator: 'w',
            triggerSan: 'Bxh7+',
            replacesMainPly: true,
            verdict: 'mala',
            whyTempting:
              'Muchos jugadores de club lanzan Axh7+ viendo que no hay caballo en f6, pero olvidan que tu caballo en e7 y tu alfil de c8 defienden el flanco de rey.',
            steps: [
              {
                san: 'Kxh7',
                explanation:
                  '7...Rxh7! aceptas la pieza sin miedo porque el sacrificio no tiene piezas de apoyo suficientes.',
                arrows: [{ from: 'c8', to: 'f5', brush: 'blue' }],
                highlightSquares: [{ square: 'h7', brush: 'green' }],
              },
              {
                san: 'Ng5+',
                explanation:
                  'El blanco da jaque esperando seguir con Dh5, pero ahora tu retirada tranquila lo frena todo.',
                arrows: [{ from: 'd1', to: 'h5', brush: 'yellow' }],
                highlightSquares: [{ square: 'g5', brush: 'yellow' }],
              },
              {
                san: 'Kg8',
                explanation:
                  '8...Rg8! y ante 9.Dh5 juegas 9...Af5! cubriendo h7 y quedándote con una pieza entera de ventaja.',
                arrows: [{ from: 'c8', to: 'f5', brush: 'green' }],
                highlightSquares: [{ square: 'f5', brush: 'green' }],
              },
            ],
            memoryRule:
              'Si el blanco intenta un Regalo Griego prematuro (7.Axh7+?) con tu alfil aún en c8, come y responde ...Rg8 + ...Af5! ganando pieza.',
          },
        ],
      },
      13: {
        narracion:
          '7...Af5! cambia el alfil bueno blanco de d3 y elimina cualquier idea de ataque sobre h7.',
        visualArrows: [{ from: 'f5', to: 'd3', brush: 'green' }],
        visualSquares: [{ square: 'f5', brush: 'green' }],
      },
      14: {
        narracion:
          '8.Axf5 acepta el cambio para no quedar pasivo.',
        visualArrows: [{ from: 'e7', to: 'f5', brush: 'blue' }],
        visualSquares: [{ square: 'f5', brush: 'yellow' }],
      },
      15: {
        narracion:
          '8...Cxf5 centraliza el caballo vigilando d4 y amenazando molestar en h4.',
        visualArrows: [
          { from: 'f5', to: 'd4', brush: 'green' },
          { from: 'f5', to: 'h4', brush: 'blue' },
        ],
        visualSquares: [{ square: 'f5', brush: 'green' }],
      },
      16: {
        narracion:
          '9.Dd3 ataca tu caballo de f5 intentando ganar un tiempo de desarrollo.',
        realThreat: 'Ataca al caballo negro en f5.',
        visualArrows: [{ from: 'd3', to: 'f5', brush: 'red' }],
        visualSquares: [{ square: 'd3', brush: 'yellow' }],
      },
      17: {
        narracion:
          '9...Ch4! En vez de retroceder pasivamente, saltas al ataque buscando cambiar el defensor del enroque blanco en f3.',
        visualArrows: [{ from: 'h4', to: 'f3', brush: 'green' }],
        visualSquares: [{ square: 'h4', brush: 'green' }],
      },
      18: {
        narracion:
          '10.Cbd2 sostiene f3 para no perder tiempos ante ...Dxh4.',
        visualArrows: [{ from: 'd2', to: 'f3', brush: 'yellow' }],
        visualSquares: [{ square: 'd2', brush: 'yellow' }],
        sidelines: [
          {
            id: 'fr-exchange-trap-nxh4',
            kind: 'trap_punish',
            title: 'Descuido blanco 10.Cxh4?: cede la iniciativa con 10...Dxh4',
            deviator: 'w',
            triggerSan: 'Nxh4',
            replacesMainPly: true,
            verdict: 'imprecisa',
            whyTempting:
              'Eliminar el caballo invasor parece automático, pero activa tu dama atacando h2 y d4 de golpe.',
            steps: [
              {
                san: 'Qxh4',
                explanation:
                  '10...Dxh4! amenaza mate en h2 y presiona el peón de d4 al mismo tiempo.',
                arrows: [
                  { from: 'h4', to: 'h2', brush: 'red' },
                  { from: 'h4', to: 'd4', brush: 'red' },
                ],
                highlightSquares: [{ square: 'h4', brush: 'green' }],
              },
              {
                san: 'g3',
                explanation:
                  'El blanco tiene que debilitar las casillas claras de su propio enroque para defender h2.',
                arrows: [{ from: 'g3', to: 'h4', brush: 'yellow' }],
                highlightSquares: [{ square: 'f3', brush: 'red' }],
              },
              {
                san: 'Qh3',
                explanation:
                  '11...Dh3 domina las casillas claras debilitadas y te da un juego muy activo sin riesgo alguno.',
                arrows: [{ from: 'h3', to: 'g2', brush: 'green' }],
                highlightSquares: [{ square: 'h3', brush: 'green' }],
              },
            ],
            memoryRule:
              'Si el blanco cambia en h4, retoma con 10...Dxh4! atacando h2 y obligándole a debilitar su enroque con g3.',
          },
        ],
      },
      19: {
        narracion:
          '10...Cd7 desarrolla el último caballo controlando f6 y e5.',
        visualArrows: [{ from: 'd7', to: 'f6', brush: 'green' }],
        visualSquares: [{ square: 'd7', brush: 'green' }],
      },
      20: {
        narracion:
          '11.a4 busca algo de espacio en el flanco de dama.',
        visualArrows: [{ from: 'a4', to: 'a5', brush: 'yellow' }],
        visualSquares: [{ square: 'a4', brush: 'yellow' }],
      },
      21: {
        narracion:
          '11...Cxf3+ simplifica un par de caballos con jaque para despejar el tablero y preparar ...c6 y ...Dc7.',
        visualArrows: [{ from: 'f3', to: 'g1', brush: 'green' }],
        visualSquares: [{ square: 'f3', brush: 'green' }],
      },
      22: {
        narracion:
          '12.Cxf3 recaptura manteniendo el control de e5.',
        visualArrows: [{ from: 'f3', to: 'e5', brush: 'yellow' }],
        visualSquares: [{ square: 'f3', brush: 'yellow' }],
      },
      23: {
        narracion:
          '12...c6 blinda d5 definitivamente y da acceso a tu dama por c7.',
        visualArrows: [{ from: 'c6', to: 'd5', brush: 'green' }],
        visualSquares: [{ square: 'c6', brush: 'green' }],
      },
      24: {
        narracion:
          '13.Ag5 desarrolla el último alfil blanco mirando d8.',
        visualArrows: [{ from: 'g5', to: 'd8', brush: 'yellow' }],
        visualSquares: [{ square: 'g5', brush: 'yellow' }],
      },
      25: {
        narracion:
          '13...Dc7 conecta tus torres, mira de reojo a h2 y prepara ...Tfe8 disputando la columna e con igualdad absoluta y juego fresco.',
        visualArrows: [
          { from: 'c7', to: 'h2', brush: 'green' },
          { from: 'f8', to: 'e8', brush: 'blue' },
        ],
        visualSquares: [{ square: 'c7', brush: 'green' }],
      },
    },
    planVisuals: {
      structureZones: [
        { square: 'e4', tone: 'blue' },
        { square: 'e5', tone: 'blue' },
        { square: 'd5', tone: 'green' },
        { square: 'd4', tone: 'yellow' },
      ],
      structureHighlights: [
        { square: 'd5', brush: 'green' },
        { square: 'd6', brush: 'green' },
      ],
      structureArrows: [
        { from: 'f8', to: 'e8', brush: 'green' },
        { from: 'c7', to: 'h2', brush: 'blue' },
      ],
      whiteArrows: [
        { from: 'e1', to: 'e8', brush: 'yellow' },
        { from: 'c2', to: 'c4', brush: 'yellow' },
      ],
      whiteHighlights: [{ square: 'e5', brush: 'yellow' }],
      whiteZones: [{ square: 'e5', tone: 'yellow' }],
      blackArrows: [
        { from: 'f8', to: 'e8', brush: 'green' },
        { from: 'd7', to: 'f8', brush: 'blue' },
        { from: 'c7', to: 'h2', brush: 'green' },
      ],
      blackHighlights: [
        { square: 'e4', brush: 'green' },
        { square: 'h2', brush: 'red' },
      ],
      blackZones: [
        { square: 'e4', tone: 'green' },
        { square: 'e5', tone: 'green' },
      ],
      linkedPawnStructureLabel: 'Estructura simétrica del Cambio (columna e abierta)',
      rememberSummary:
        'Contra la Variante del Cambio desarrolla ...Ad6, ...Ce7 (no ...Cf6) y cambia el alfil bueno blanco con ...Af5 para igualar con total comodidad.',
    },
  },

  // =========================================================================
  // 2. CONTRA ATAQUE INDIO DE REY (fr-kia)
  // 1.e4 e6 2.d3 d5 3.Nd2 Nf6 4.Ngf3 c5 5.g3 Nc6 6.Bg2 Be7 7.O-O O-O 8.Re1 h6 9.c3 b5 10.d4 Qc7 11.dxc5 Bxc5 12.exd5 exd5 13.Nb3 Bd6
  // =========================================================================
  'fr-kia': {
    plies: {
      0: {
        narracion:
          '1.e4 abre la partida. Cuando el blanco evita d4 en la jugada 2, tu plan será adueñarte de todo el centro y atacar el ala de dama.',
        visualArrows: [{ from: 'e4', to: 'd5', brush: 'yellow' }],
        visualSquares: [{ square: 'e4', brush: 'yellow' }],
      },
      1: {
        narracion:
          '1...e6 prepara el golpe central ...d5.',
        visualArrows: [{ from: 'd7', to: 'd5', brush: 'blue' }],
        visualSquares: [{ square: 'e6', brush: 'green' }],
      },
      2: {
        narracion:
          '2.d3 anuncia el Ataque Indio de Rey: el blanco cede espacio central para montar g3, Ag2, O-O, Te1 y e5 atacando tu flanco de rey.',
        visualArrows: [{ from: 'g2', to: 'g3', brush: 'yellow' }],
        visualSquares: [{ square: 'd3', brush: 'yellow' }],
      },
      3: {
        narracion:
          '2...d5 ocupa de inmediato el espacio que el blanco te ha cedido en el centro.',
        visualArrows: [{ from: 'd5', to: 'e4', brush: 'green' }],
        visualSquares: [{ square: 'd5', brush: 'green' }],
      },
      4: {
        narracion:
          '3.Cd2 defiende e4 de forma flexible para preparar Cf3, g3 y e5.',
        visualArrows: [{ from: 'd2', to: 'e4', brush: 'yellow' }],
        visualSquares: [{ square: 'd2', brush: 'yellow' }],
      },
      5: {
        narracion:
          '3...Cf6 desarrolla controlando e4 y d5.',
        visualArrows: [{ from: 'f6', to: 'e4', brush: 'green' }],
        visualSquares: [{ square: 'f6', brush: 'green' }],
      },
      6: {
        narracion:
          '4.Cgf3 completa el esquema típico de los dos caballos del Indio de Rey.',
        visualArrows: [{ from: 'f3', to: 'e5', brush: 'yellow' }],
        visualSquares: [{ square: 'f3', brush: 'yellow' }],
      },
      7: {
        narracion:
          '4...c5! reclama espacio adicional en el centro y el ala de dama antes de desarrollar Cc6. Nunca dejes que el blanco dicte el centro sin oposición.',
        visualArrows: [{ from: 'c5', to: 'd4', brush: 'green' }],
        visualSquares: [{ square: 'c5', brush: 'green' }],
      },
      8: {
        narracion:
          '5.g3 prepara el fianchetto del alfil en g2.',
        visualArrows: [{ from: 'f1', to: 'g2', brush: 'yellow' }],
        visualSquares: [{ square: 'g3', brush: 'yellow' }],
        sidelines: [
          {
            id: 'fr-kia-trap-e5',
            kind: 'trap_punish',
            title: 'Empuje prematuro 5.e5?: el peón avanzado queda bajo fuego inmediato',
            deviator: 'w',
            triggerSan: 'e5',
            replacesMainPly: true,
            verdict: 'imprecisa',
            whyTempting:
              'Avanzar e5 ya parece ganar espacio, pero sin Te1 ni g3-Ag2 el peón de e5 queda aislado y vulnerable.',
            steps: [
              {
                san: 'Nfd7',
                explanation:
                  '5...Cfd7 apunta de inmediato a e5 y prepara ...Cc6 y ...Dc7 sumando tres atacantes sobre e5.',
                arrows: [{ from: 'd7', to: 'e5', brush: 'green' }],
                highlightSquares: [{ square: 'd7', brush: 'green' }],
              },
              {
                san: 'g3',
                explanation:
                  'El blanco intenta terminar su esquema, pero tu presión sobre e5 ya es molestísima.',
                arrows: [{ from: 'f1', to: 'g2', brush: 'yellow' }],
                highlightSquares: [{ square: 'g3', brush: 'yellow' }],
              },
              {
                san: 'Nc6',
                explanation:
                  '6...Cc6 ataca e5 por segunda vez; tras ...Dc7 o ...f6 el centro blanco se desmorona.',
                arrows: [{ from: 'c6', to: 'e5', brush: 'red' }],
                highlightSquares: [{ square: 'e5', brush: 'red' }],
              },
            ],
            memoryRule:
              'Si el blanco empuja 5.e5? antes de completar su desarrollo, rodea e5 con ...Cfd7, ...Cc6 y ...Dc7.',
          },
        ],
      },
      9: {
        narracion:
          '5...Cc6 controla d4 y e5 y prepara ...Ae7, ...O-O y la avalancha ...b5.',
        visualArrows: [
          { from: 'c6', to: 'd4', brush: 'green' },
          { from: 'c6', to: 'e5', brush: 'green' },
        ],
        visualSquares: [{ square: 'c6', brush: 'green' }],
      },
      10: {
        narracion:
          '6.Ag2 completa el fianchetto apuntando a d5 y preparando O-O.',
        visualArrows: [{ from: 'g2', to: 'd5', brush: 'yellow' }],
        visualSquares: [{ square: 'g2', brush: 'yellow' }],
      },
      11: {
        narracion:
          '6...Ae7 desarrolla de forma sólida preparando el enroque corto.',
        visualArrows: [{ from: 'e8', to: 'g8', brush: 'blue' }],
        visualSquares: [{ square: 'e7', brush: 'green' }],
      },
      12: {
        narracion:
          '7.O-O pone al rey blanco a salvo para preparar Te1 y e5.',
        visualArrows: [{ from: 'f1', to: 'e1', brush: 'yellow' }],
        visualSquares: [{ square: 'g1', brush: 'yellow' }],
      },
      13: {
        narracion:
          '7...O-O asegura tu rey antes de lanzar la expansión en el ala de dama.',
        visualArrows: [{ from: 'b7', to: 'b5', brush: 'blue' }],
        visualSquares: [{ square: 'g8', brush: 'green' }],
      },
      14: {
        narracion:
          '8.Te1 sostiene el centro y amenaza lanzar el plan típico e5, Cf1-h2-g4.',
        visualArrows: [{ from: 'e4', to: 'e5', brush: 'yellow' }],
        visualSquares: [{ square: 'e1', brush: 'yellow' }],
      },
      15: {
        narracion:
          '8...h6 es profilaxis inteligente contra Ag5/Cg5 y evita sustos en la octava fila antes de empezar tu ofensiva ...b5.',
        visualArrows: [{ from: 'h6', to: 'g5', brush: 'green' }],
        visualSquares: [{ square: 'h6', brush: 'green' }],
        sidelines: [
          {
            id: 'fr-kia-avoid-dxe4',
            kind: 'trap_avoid',
            title: 'Evita ceder el centro con 8...dxe4?: regalas la casilla c4 y la columna d',
            deviator: 'b',
            triggerSan: 'dxe4',
            replacesMainPly: true,
            verdict: 'imprecisa',
            whyTempting:
              'Abrir el tablero parece natural, pero en realidad ayudas al caballo blanco de d2 a activarse por c4 o e4 sin esfuerzo.',
            steps: [
              {
                san: 'dxe4',
                explanation:
                  '9.dxe4! le da al blanco una posición súper libre con control de d5 y casillas cómodas para sus caballos.',
                arrows: [{ from: 'e4', to: 'd5', brush: 'red' }],
                highlightSquares: [{ square: 'e4', brush: 'red' }],
              },
              {
                san: 'e5',
                explanation:
                  'Si intentas frenar e5 avanzando ...e5, entregas un agujero enorme en d5 y f5.',
                arrows: [{ from: 'd2', to: 'c4', brush: 'red' }],
                highlightSquares: [{ square: 'd5', brush: 'red' }],
              },
              {
                san: 'c3',
                explanation:
                  'El blanco prepara Cc4-e3-d5 dominando el tablero entero.',
                arrows: [{ from: 'd2', to: 'c4', brush: 'red' }],
                highlightSquares: [{ square: 'c4', brush: 'red' }],
              },
            ],
            memoryRule:
              'Contra el Indio de Rey, mantén la tensión central (no juegues ...dxe4? sin necesidad) y ataca el ala de dama con ...b5.',
          },
        ],
      },
      16: {
        narracion:
          '9.c3 prepara un cambio de plan con d4 para luchar por el centro en vez de atacar en el flanco.',
        visualArrows: [{ from: 'd3', to: 'd4', brush: 'yellow' }],
        visualSquares: [{ square: 'c3', brush: 'yellow' }],
      },
      17: {
        narracion:
          '9...b5! gana espacio en el ala de dama preparando ...Ab7, ...a5 y ...b4.',
        visualArrows: [
          { from: 'b5', to: 'b4', brush: 'blue' },
          { from: 'c8', to: 'b7', brush: 'blue' },
        ],
        visualSquares: [{ square: 'b5', brush: 'green' }],
      },
      18: {
        narracion:
          '10.d4 golpea tu centro intentando abrir líneas antes de que tu ala de dama te dé ventaja.',
        visualArrows: [{ from: 'd4', to: 'c5', brush: 'yellow' }],
        visualSquares: [{ square: 'd4', brush: 'yellow' }],
        sidelines: [
          {
            id: 'fr-kia-trap-10e5',
            kind: 'trap_punish',
            title: 'Plan clásico 10.e5: gana la carrera con ...a5 y ...b4',
            deviator: 'w',
            triggerSan: 'e5',
            replacesMainPly: true,
            verdict: 'buena',
            whyTempting:
              'El blanco cierra el centro para lanzar su ataque tradicional Cf1-h2-g4 contra tu rey.',
            steps: [
              {
                san: 'Nd7',
                explanation:
                  '10...Cd7 recoloca el caballo hacia b6 o c5 apoyando tu avalancha del ala de dama.',
                arrows: [{ from: 'd7', to: 'b6', brush: 'blue' }],
                highlightSquares: [{ square: 'd7', brush: 'green' }],
              },
              {
                san: 'Nf1',
                explanation:
                  'El blanco maniobra despacio buscando h4 y Cf1-h2-g4.',
                arrows: [{ from: 'f1', to: 'h2', brush: 'yellow' }],
                highlightSquares: [{ square: 'f1', brush: 'yellow' }],
              },
              {
                san: 'a5',
                explanation:
                  '11...a5! prepara ...b4 abriendo columnas en el flanco de dama antes de que el ataque blanco llegue a tu rey.',
                arrows: [{ from: 'b5', to: 'b4', brush: 'green' }],
                highlightSquares: [{ square: 'a5', brush: 'green' }],
              },
            ],
            memoryRule:
              'Si el Indio de Rey cierra con e5, empuja rápido ...b5, ...a5 y ...b4 abriendo el ala de dama.',
          },
        ],
      },
      19: {
        narracion:
          '10...Dc7 defiende c5 y e5 indirectamente y prepara activar la torre de f8 por d8 o e8.',
        visualArrows: [{ from: 'c7', to: 'e5', brush: 'green' }],
        visualSquares: [{ square: 'c7', brush: 'green' }],
      },
      20: {
        narracion:
          '11.dxc5 simplifica el centro buscando crear un peón aislado negro en d5.',
        visualArrows: [{ from: 'c5', to: 'd6', brush: 'yellow' }],
        visualSquares: [{ square: 'c5', brush: 'yellow' }],
      },
      21: {
        narracion:
          '11...Axc5 recaptura desarrollando activamente el alfil sobre la diagonal a7-g1 apuntando a f2.',
        visualArrows: [{ from: 'c5', to: 'f2', brush: 'green' }],
        visualSquares: [{ square: 'c5', brush: 'green' }],
      },
      22: {
        narracion:
          '12.exd5 intenta fijar el peón de d5 y liberar la casilla d4.',
        visualArrows: [{ from: 'f3', to: 'd4', brush: 'yellow' }],
        visualSquares: [{ square: 'd5', brush: 'yellow' }],
      },
      23: {
        narracion:
          '12...exd5 abre la columna e y deja paso libre a tu alfil de c8 hacia g4, f5 o e6.',
        visualArrows: [{ from: 'c8', to: 'f5', brush: 'blue' }],
        visualSquares: [{ square: 'd5', brush: 'green' }],
      },
      24: {
        narracion:
          '13.Cb3 busca controlar d4 con el caballo y expulsar tu alfil de c5.',
        realThreat: 'Ataca al alfil negro en c5.',
        visualArrows: [
          { from: 'b3', to: 'c5', brush: 'red' },
          { from: 'b3', to: 'd4', brush: 'yellow' },
        ],
        visualSquares: [{ square: 'b3', brush: 'yellow' }],
      },
      25: {
        narracion:
          '13...Ad6! retira el alfil apuntando a h2 y vigilando e5. Tu peón de d5 te da espacio y piezas súper activas (...Te8, ...Ag4) con excelente juego.',
        visualArrows: [
          { from: 'd6', to: 'h2', brush: 'green' },
          { from: 'c8', to: 'g4', brush: 'blue' },
        ],
        visualSquares: [{ square: 'd6', brush: 'green' }],
      },
    },
    planVisuals: {
      structureZones: [
        { square: 'd5', tone: 'green' },
        { square: 'd4', tone: 'yellow' },
        { square: 'b5', tone: 'green' },
      ],
      structureHighlights: [
        { square: 'd5', brush: 'green' },
        { square: 'd4', brush: 'yellow' },
      ],
      structureArrows: [
        { from: 'd6', to: 'h2', brush: 'green' },
        { from: 'b3', to: 'd4', brush: 'yellow' },
      ],
      whiteArrows: [
        { from: 'b3', to: 'd4', brush: 'yellow' },
        { from: 'c1', to: 'e3', brush: 'yellow' },
      ],
      whiteHighlights: [{ square: 'd4', brush: 'yellow' }],
      whiteZones: [{ square: 'd4', tone: 'yellow' }],
      blackArrows: [
        { from: 'f8', to: 'e8', brush: 'green' },
        { from: 'c8', to: 'g4', brush: 'blue' },
        { from: 'a7', to: 'a5', brush: 'blue' },
      ],
      blackHighlights: [
        { square: 'd6', brush: 'green' },
        { square: 'b5', brush: 'green' },
      ],
      blackZones: [
        { square: 'e4', tone: 'green' },
        { square: 'b4', tone: 'blue' },
      ],
      linkedPawnStructureLabel: 'Peón de dama aislado activo (d5) con iniciativa negra',
      rememberSummary:
        'Contra 2.d3 ocupa el centro con ...d5 y ...c5, expande rápido con ...b5 y no cedas la tensión con ...dxe4? sin necesidad.',
    },
  },

  // =========================================================================
  // 3. VARIANTE RUBINSTEIN (fr-rubinstein)
  // 1.e4 e6 2.d4 d5 3.Nc3 dxe4 4.Nxe4 Nd7 5.Nf3 Ngf6 6.Nxf6+ Nxf6 7.Bd3 c5 8.Be3 Qc7 9.Qe2 a6 10.O-O-O b5 11.dxc5 Bxc5 12.Bxc5 Qxc5 13.Ne5 Bb7
  // =========================================================================
  'fr-rubinstein': {
    plies: {
      0: {
        narracion:
          '1.e4 abre el centro. La Variante Rubinstein es tu arma sólida y práctica contra 3.Cc3 (o 3.Cd2) cuando quieres cero riesgos y estructura impecable.',
        visualArrows: [{ from: 'e4', to: 'd5', brush: 'yellow' }],
        visualSquares: [{ square: 'e4', brush: 'yellow' }],
      },
      1: {
        narracion:
          '1...e6 anuncia la Defensa Francesa.',
        visualArrows: [{ from: 'd7', to: 'd5', brush: 'blue' }],
        visualSquares: [{ square: 'e6', brush: 'green' }],
      },
      2: {
        narracion:
          '2.d4 forma el centro ideal blanco.',
        visualArrows: [{ from: 'd4', to: 'e5', brush: 'yellow' }],
        visualSquares: [{ square: 'd4', brush: 'yellow' }],
      },
      3: {
        narracion:
          '2...d5 ataca e4 obligando al blanco a elegir sistema.',
        realThreat: 'Ataca el peón de e4.',
        visualArrows: [{ from: 'd5', to: 'e4', brush: 'red' }],
        visualSquares: [{ square: 'd5', brush: 'green' }],
      },
      4: {
        narracion:
          '3.Cc3 defiende e4 manteniendo la tensión central.',
        visualArrows: [{ from: 'c3', to: 'e4', brush: 'yellow' }],
        visualSquares: [{ square: 'c3', brush: 'yellow' }],
      },
      5: {
        narracion:
          '3...dxe4 (Variante Rubinstein) elimina la tensión de inmediato para evitar la teoría salvaje de la Winawer y la Steinitz, buscando una posición rocosa con la ruptura ...c5.',
        visualArrows: [{ from: 'c7', to: 'c5', brush: 'blue' }],
        visualSquares: [{ square: 'e4', brush: 'green' }],
      },
      6: {
        narracion:
          '4.Cxe4 centraliza el caballo blanco con ligera ventaja de espacio.',
        visualArrows: [{ from: 'e4', to: 'f6', brush: 'yellow' }],
        visualSquares: [{ square: 'e4', brush: 'yellow' }],
      },
      7: {
        narracion:
          '4...Cd7! Orden imprescindible en la Rubinstein: preparas ...Cgf6 para que, cuando el blanco cambie Cxf6+, puedas retomar limpiamente con el caballo de d7 sin dañar tu estructura.',
        visualArrows: [
          { from: 'd7', to: 'f6', brush: 'blue' },
          { from: 'g8', to: 'f6', brush: 'blue' },
        ],
        visualSquares: [{ square: 'd7', brush: 'green' }],
        sidelines: [
          {
            id: 'fr-rubinstein-avoid-nf6',
            kind: 'trap_avoid',
            title: 'Error de orden 4...Cf6?: te obligan a doblar peones en f6 o exponer la dama',
            deviator: 'b',
            triggerSan: 'Nf6',
            replacesMainPly: true,
            verdict: 'imprecisa',
            whyTempting:
              'Sacar el caballo de rey primero parece ahorrar un tiempo, pero permite 5.Cxf6+ sin tener el respaldo del otro caballo en d7.',
            steps: [
              {
                san: 'Nxf6+',
                explanation:
                  '5.Cxf6+! te obliga a elegir entre estropear el flanco de rey con ...gxf6 o sacar la dama demasiado pronto.',
                arrows: [{ from: 'f6', to: 'e8', brush: 'red' }],
                highlightSquares: [{ square: 'f6', brush: 'red' }],
              },
              {
                san: 'gxf6',
                explanation:
                  'Si capturas de peón, tu enroque corto queda roto y el peón de f6 es vulnerable.',
                arrows: [{ from: 'g1', to: 'f3', brush: 'red' }],
                highlightSquares: [{ square: 'f6', brush: 'red' }],
              },
              {
                san: 'Nf3',
                explanation:
                  'El blanco desarrolla con ventaja estructural limpia, algo que 4...Cd7 evitaba por completo.',
                arrows: [{ from: 'f1', to: 'd3', brush: 'red' }],
                highlightSquares: [{ square: 'f3', brush: 'yellow' }],
              },
            ],
            memoryRule:
              'En la Rubinstein juega SIEMPRE 4...Cd7 antes de 5...Cgf6 para recapturar en f6 con el caballo.',
          },
        ],
      },
      8: {
        narracion:
          '5.Cf3 desarrolla controlando e5 y d4.',
        visualArrows: [{ from: 'f3', to: 'e5', brush: 'yellow' }],
        visualSquares: [{ square: 'f3', brush: 'yellow' }],
      },
      9: {
        narracion:
          '5...Cgf6 desafía al caballo blanco centralizado ahora que d7 lo respalda.',
        visualArrows: [{ from: 'f6', to: 'e4', brush: 'green' }],
        visualSquares: [{ square: 'f6', brush: 'green' }],
      },
      10: {
        narracion:
          '6.Cxf6+ simplifica un par de caballos para evitar quedar con menos espacio.',
        visualArrows: [{ from: 'f6', to: 'e8', brush: 'yellow' }],
        visualSquares: [{ square: 'f6', brush: 'yellow' }],
      },
      11: {
        narracion:
          '6...Cxf6 recaptura con total armonía: tu estructura está intacta y tu caballo domina d5 y e4.',
        visualArrows: [{ from: 'f6', to: 'd5', brush: 'green' }],
        visualSquares: [{ square: 'f6', brush: 'green' }],
      },
      12: {
        narracion:
          '7.Ad3 coloca el alfil mirando a h7 y prepara De2 y enroque.',
        visualArrows: [{ from: 'd3', to: 'h7', brush: 'yellow' }],
        visualSquares: [{ square: 'd3', brush: 'yellow' }],
      },
      13: {
        narracion:
          '7...c5! La ruptura liberadora obligatoria de la Rubinstein: atacas el único peón central blanco y abres la diagonal de tu alfil de c8.',
        realThreat: 'Presiona el peón central de d4.',
        visualArrows: [{ from: 'c5', to: 'd4', brush: 'red' }],
        visualSquares: [{ square: 'c5', brush: 'green' }],
      },
      14: {
        narracion:
          '8.Ae3 defiende d4 y prepara De2 y O-O-O para buscar ataque en enroques opuestos.',
        visualArrows: [{ from: 'e3', to: 'd4', brush: 'yellow' }],
        visualSquares: [{ square: 'e3', brush: 'yellow' }],
        sidelines: [
          {
            id: 'fr-rubinstein-trap-dxc5',
            kind: 'trap_punish',
            title: 'Captura apresurada 8.dxc5: te regala desarrollo gratis con 8...Axc5',
            deviator: 'w',
            triggerSan: 'dxc5',
            replacesMainPly: true,
            verdict: 'buena',
            whyTempting:
              'Cambiar en c5 parece aliviar la tensión, pero permite que tu alfil de f8 salga en un solo tiempo.',
            steps: [
              {
                san: 'Bxc5',
                explanation:
                  '8...Axc5! desarrolla el alfil con actividad mirando f2 y dejando listo ...O-O.',
                arrows: [{ from: 'c5', to: 'f2', brush: 'green' }],
                highlightSquares: [{ square: 'c5', brush: 'green' }],
              },
              {
                san: 'O-O',
                explanation:
                  'El blanco enroca, pero ya no tiene ventaja de espacio ni peón en d4.',
                arrows: [{ from: 'f1', to: 'e1', brush: 'yellow' }],
                highlightSquares: [{ square: 'g1', brush: 'yellow' }],
              },
              {
                san: 'O-O',
                explanation:
                  'Igualdad completa y limpia: sigues con ...b6 y ...Ab7 dominando la gran diagonal.',
                arrows: [{ from: 'c8', to: 'b7', brush: 'blue' }],
                highlightSquares: [{ square: 'g8', brush: 'green' }],
              },
            ],
            memoryRule:
              'Si el blanco cambia dxc5 en la Rubinstein, retoma ...Axc5 ganando un tiempo de desarrollo e igualando fácil.',
          },
        ],
      },
      15: {
        narracion:
          '8...Dc7 apoya c5, vigila e5 y despeja la octava fila para tu contraataque en el ala de dama.',
        visualArrows: [{ from: 'c7', to: 'c5', brush: 'green' }],
        visualSquares: [{ square: 'c7', brush: 'green' }],
      },
      16: {
        narracion:
          '9.De2 conecta torres y deja lista la opción de enroque largo.',
        visualArrows: [{ from: 'e1', to: 'c1', brush: 'yellow' }],
        visualSquares: [{ square: 'e2', brush: 'yellow' }],
      },
      17: {
        narracion:
          '9...a6 controla b5 (evitando Ab5+) y prepara tu expansión ...b5 contra el futuro enroque largo blanco.',
        visualArrows: [
          { from: 'a6', to: 'b5', brush: 'green' },
          { from: 'b7', to: 'b5', brush: 'blue' },
        ],
        visualSquares: [{ square: 'a6', brush: 'green' }],
      },
      18: {
        narracion:
          '10.O-O-O mete al rey blanco en el flanco de dama buscando una partida aguda.',
        visualArrows: [{ from: 'd1', to: 'd4', brush: 'yellow' }],
        visualSquares: [{ square: 'c1', brush: 'yellow' }],
        sidelines: [
          {
            id: 'fr-rubinstein-trap-oo',
            kind: 'trap_punish',
            title: 'Enroque corto tranquilo 10.O-O: gana espacio con 10...c4!',
            deviator: 'w',
            triggerSan: 'O-O',
            replacesMainPly: true,
            verdict: 'buena',
            whyTempting:
              'Si el blanco enroca corto descuidando c5, puedes ganar espacio y cazar la pareja de alfiles.',
            steps: [
              {
                san: 'c4',
                explanation:
                  '10...c4! ataca el alfil blanco de d3 ganando espacio inmediato en el flanco de dama.',
                arrows: [{ from: 'c4', to: 'd3', brush: 'red' }],
                highlightSquares: [{ square: 'c4', brush: 'green' }],
              },
              {
                san: 'Be4',
                explanation:
                  'El alfil intenta mantenerse activo en el centro, pero se topa con tu caballo de f6.',
                arrows: [{ from: 'e4', to: 'b7', brush: 'yellow' }],
                highlightSquares: [{ square: 'e4', brush: 'yellow' }],
              },
              {
                san: 'Nxe4',
                explanation:
                  '11...Cxe4! eliminas el buen alfil blanco quedándote con pareja de alfiles y ventaja cómoda tras ...Ab7.',
                arrows: [{ from: 'c8', to: 'b7', brush: 'blue' }],
                highlightSquares: [{ square: 'e4', brush: 'green' }],
              },
            ],
            memoryRule:
              'Si el blanco no frena ...c4, empuja ...c4 ganando espacio y eliminando el alfil blanco de casillas claras.',
          },
        ],
      },
      19: {
        narracion:
          '10...b5! arranca el contrajuego en el ala de dama y prepara el fianchetto del alfil de c8 en b7 apuntando al rey blanco.',
        visualArrows: [{ from: 'c8', to: 'b7', brush: 'blue' }],
        visualSquares: [{ square: 'b5', brush: 'green' }],
      },
      20: {
        narracion:
          '11.dxc5 intenta abrir la columna d antes de que completes el desarrollo.',
        visualArrows: [{ from: 'd1', to: 'd8', brush: 'yellow' }],
        visualSquares: [{ square: 'c5', brush: 'yellow' }],
      },
      21: {
        narracion:
          '11...Axc5 desarrolla el alfil de f8 en un solo tiempo presionando el alfil de e3.',
        visualArrows: [{ from: 'c5', to: 'e3', brush: 'green' }],
        visualSquares: [{ square: 'c5', brush: 'green' }],
      },
      22: {
        narracion:
          '12.Axc5 simplifica alfiles para colocar un caballo en e5.',
        visualArrows: [{ from: 'f3', to: 'e5', brush: 'yellow' }],
        visualSquares: [{ square: 'c5', brush: 'yellow' }],
      },
      23: {
        narracion:
          '12...Dxc5 mantiene la dama activa controlando el centro y apuntando al ala de dama blanco.',
        visualArrows: [{ from: 'c5', to: 'c1', brush: 'blue' }],
        visualSquares: [{ square: 'c5', brush: 'green' }],
      },
      24: {
        narracion:
          '13.Ce5 ocupa la casilla avanzada central buscando actividad antes de tu fianchetto.',
        visualArrows: [{ from: 'e5', to: 'f7', brush: 'yellow' }],
        visualSquares: [{ square: 'e5', brush: 'yellow' }],
      },
      25: {
        narracion:
          '13...Ab7! ¡El alfil malo de la Francesa resucita convertido en un cañón en b7! Controla e4, apunta a g2 y prepara ...O-O o ...Tc8 con excelente posición.',
        visualArrows: [{ from: 'b7', to: 'g2', brush: 'green' }],
        visualSquares: [{ square: 'b7', brush: 'green' }],
      },
    },
    planVisuals: {
      structureZones: [
        { square: 'b7', tone: 'green' },
        { square: 'c1', tone: 'red' },
        { square: 'e5', tone: 'yellow' },
      ],
      structureHighlights: [
        { square: 'b7', brush: 'green' },
        { square: 'c5', brush: 'green' },
      ],
      structureArrows: [
        { from: 'b7', to: 'g2', brush: 'green' },
        { from: 'e5', to: 'f7', brush: 'yellow' },
      ],
      whiteArrows: [
        { from: 'h1', to: 'e1', brush: 'yellow' },
        { from: 'f2', to: 'f4', brush: 'yellow' },
      ],
      whiteHighlights: [{ square: 'e5', brush: 'yellow' }],
      whiteZones: [{ square: 'e5', tone: 'yellow' }],
      blackArrows: [
        { from: 'e8', to: 'g8', brush: 'green' },
        { from: 'a8', to: 'c8', brush: 'green' },
        { from: 'b7', to: 'g2', brush: 'blue' },
      ],
      blackHighlights: [
        { square: 'b7', brush: 'green' },
        { square: 'c2', brush: 'red' },
      ],
      blackZones: [
        { square: 'c1', tone: 'red' },
        { square: 'c2', tone: 'red' },
      ],
      linkedPawnStructureLabel: 'Estructura limpia Rubinstein + alfil liberado en b7',
      rememberSummary:
        'En la Rubinstein juega siempre 4...Cd7 antes de 5...Cgf6, rompe el centro con ...c5 y libera tu alfil de c8 por la gran diagonal en b7.',
    },
  },

  // =========================================================================
  // 4. VARIANTE DEL AVANCE (fr-advance)
  // 1.e4 e6 2.d4 d5 3.e5 c5 4.c3 Nc6 5.Nf3 Qb6 6.a3 Nh6 7.b4 cxd4 8.cxd4 Nf5 9.Bb2 Be7 10.Bd3 a5 11.b5 Ncxd4 12.Nxd4 Nxd4 13.Nc3 a4
  // =========================================================================
  'fr-advance': {
    plies: {
      0: {
        narracion:
          '1.e4 abre la batalla más clásica de la Francesa: la demolición metódica de la cadena blanca c3-d4-e5.',
        visualArrows: [{ from: 'e4', to: 'd5', brush: 'yellow' }],
        visualSquares: [{ square: 'e4', brush: 'yellow' }],
      },
      1: {
        narracion:
          '1...e6 prepara el golpe ...d5.',
        visualArrows: [{ from: 'd7', to: 'd5', brush: 'blue' }],
        visualSquares: [{ square: 'e6', brush: 'green' }],
      },
      2: {
        narracion:
          '2.d4 establece el centro blanco.',
        visualArrows: [{ from: 'd4', to: 'e5', brush: 'yellow' }],
        visualSquares: [{ square: 'd4', brush: 'yellow' }],
      },
      3: {
        narracion:
          '2...d5 ataca e4 invitando al blanco a cerrar con 3.e5.',
        realThreat: 'Ataca el peón blanco de e4.',
        visualArrows: [{ from: 'd5', to: 'e4', brush: 'red' }],
        visualSquares: [{ square: 'd5', brush: 'green' }],
      },
      4: {
        narracion:
          '3.e5 (Variante del Avance) cierra el centro ganando espacio en el ala de rey, pero convierte el peón de d4 en la base vulnerable que vas a demoler.',
        visualArrows: [{ from: 'e5', to: 'f6', brush: 'yellow' }],
        visualSquares: [
          { square: 'e5', brush: 'yellow' },
          { square: 'd4', brush: 'red' },
        ],
      },
      5: {
        narracion:
          '3...c5! Golpe obligatorio al instante: atacas la base d4 de la cadena blanca. Si d4 cae o se debilita, el orgulloso peón de e5 se queda sin sostén.',
        realThreat: 'Ataca la base de la cadena blanca en d4.',
        visualArrows: [{ from: 'c5', to: 'd4', brush: 'red' }],
        visualSquares: [
          { square: 'c5', brush: 'green' },
          { square: 'd4', brush: 'red' },
        ],
      },
      6: {
        narracion:
          '4.c3 apunta d4 para reconstruir la cadena si capturas en d4.',
        visualArrows: [{ from: 'c3', to: 'd4', brush: 'yellow' }],
        visualSquares: [{ square: 'c3', brush: 'yellow' }],
      },
      7: {
        narracion:
          '4...Cc6 suma el segundo atacante directo sobre d4 y vigila e5.',
        visualArrows: [{ from: 'c6', to: 'd4', brush: 'red' }],
        visualSquares: [
          { square: 'c6', brush: 'green' },
          { square: 'd4', brush: 'red' },
        ],
      },
      8: {
        narracion:
          '5.Cf3 defiende d4 por segunda vez y prepara Ae2 o a3.',
        visualArrows: [{ from: 'f3', to: 'd4', brush: 'yellow' }],
        visualSquares: [{ square: 'f3', brush: 'yellow' }],
      },
      9: {
        narracion:
          '5...Db6! Tercer atacante sobre d4 y presión inmediata sobre b2 (impidiendo que el alfil de c1 salga libremente). Cuenta siempre atacantes y defensores de d4.',
        realThreat: 'Presiona d4 (tercer atacante) y b2 a la vez.',
        visualArrows: [
          { from: 'b6', to: 'd4', brush: 'red' },
          { from: 'b6', to: 'b2', brush: 'red' },
        ],
        visualSquares: [
          { square: 'b6', brush: 'green' },
          { square: 'd4', brush: 'red' },
        ],
      },
      10: {
        narracion:
          '6.a3 prepara ganar espacio con b4 para expulsar la tensión del ala de dama y sostener indirectamente d4.',
        visualArrows: [{ from: 'b2', to: 'b4', brush: 'yellow' }],
        visualSquares: [{ square: 'a3', brush: 'yellow' }],
        sidelines: [
          {
            id: 'fr-advance-trap-milner-barry',
            kind: 'trap_punish',
            title: 'Trampa 2: Gambito Milner-Barry (6.Ad3?) y cómo evitar perder la dama o d5',
            deviator: 'w',
            triggerSan: 'Bd3',
            replacesMainPly: true,
            verdict: 'imprecisa',
            whyTempting:
              '6.Ad3 parece colgar d4 gratis, pero esconde dos celadas: 6...cxd4 7.cxd4 Cxd4?? 8.Cxd4 Dxd4 9.Ab5+! (pierde la dama), y si comes b2/c3 sin desarrollar te cazan la dama en b6 con Ae3.',
            steps: [
              {
                san: 'cxd4',
                explanation:
                  '6...cxd4! abre el centro correctamente; ahora viene la jugada profiláctica clave.',
                arrows: [{ from: 'd4', to: 'c3', brush: 'green' }],
                highlightSquares: [{ square: 'd4', brush: 'green' }],
              },
              {
                san: 'cxd4',
                explanation:
                  '¡OJO! Aquí JAMÁS juegues 7...Cxd4?? porque tras 8.Cxd4 Dxd4 9.Ab5+! pierdes la dama por jaque descubierto.',
                arrows: [{ from: 'd3', to: 'b5', brush: 'red' }],
                highlightSquares: [{ square: 'b5', brush: 'red' }],
              },
              {
                san: 'Bd7',
                explanation:
                  '7...Ad7! cubre b5 de golpe: ahora SÍ amenazas de verdad 8...Cxd4 ganando el peón limpiamente sin sufrir Ab5+.',
                arrows: [
                  { from: 'd7', to: 'b5', brush: 'green' },
                  { from: 'c6', to: 'd4', brush: 'red' },
                ],
                highlightSquares: [{ square: 'd7', brush: 'green' }],
              },
            ],
            memoryRule:
              'Contra 6.Ad3 (Milner-Barry), juega 6...cxd4 7.cxd4 Ad7! (nunca 7...Cxd4?? por 9.Ab5+!) y vigila siempre la casilla de escape de tu dama en b6.',
          },
          {
            id: 'fr-advance-trap-bb5',
            kind: 'trap_punish',
            title: 'Descuido típico 6.Ab5+??: cuelga el alfil a la dama de b6',
            deviator: 'w',
            triggerSan: 'Bb5+',
            replacesMainPly: true,
            verdict: 'mala',
            whyTempting:
              'Un jaque reflejo en partidas rápidas olvidando que la dama recién salida a b6 controla la casilla b5.',
            steps: [
              {
                san: 'Qxb5',
                explanation:
                  '6...Dxb5! capturas un alfil limpio gratis en la jugada 6.',
                arrows: [{ from: 'b5', to: 'e2', brush: 'green' }],
                highlightSquares: [{ square: 'b5', brush: 'green' }],
              },
              {
                san: 'Na3',
                explanation:
                  'Aunque el blanco ataque tu dama, estás una pieza menor entera arriba.',
                arrows: [{ from: 'a3', to: 'b5', brush: 'yellow' }],
                highlightSquares: [{ square: 'a3', brush: 'yellow' }],
              },
              {
                san: 'Qa6',
                explanation:
                  'Tu dama impide el enroque corto blanco y conviertes la pieza de más sin esfuerzo.',
                arrows: [{ from: 'a6', to: 'f1', brush: 'green' }],
                highlightSquares: [{ square: 'a6', brush: 'green' }],
              },
            ],
            memoryRule:
              'Tras 5...Db6, vigila siempre el descuido rival 6.Ab5+?? que regala el alfil entero.',
          },
        ],
      },
      11: {
        narracion:
          '6...Ch6! maniobra estrella de la Francesa del Avance: el caballo viaja por h6 hacia f5 para añadir un CUARTO atacante sobre el peón de d4.',
        visualArrows: [
          { from: 'h6', to: 'f5', brush: 'blue' },
          { from: 'f5', to: 'd4', brush: 'blue' },
        ],
        visualSquares: [{ square: 'h6', brush: 'green' }],
      },
      12: {
        narracion:
          '7.b4 intenta desviar tu peón de c5 y expandir el flanco de dama blanco.',
        visualArrows: [{ from: 'b4', to: 'c5', brush: 'yellow' }],
        visualSquares: [{ square: 'b4', brush: 'yellow' }],
      },
      13: {
        narracion:
          '7...cxd4 liquida la tensión justo a tiempo para dejar aislado el control sobre d4 frente a tu caballo de f5.',
        visualArrows: [{ from: 'd4', to: 'c3', brush: 'green' }],
        visualSquares: [{ square: 'd4', brush: 'green' }],
      },
      14: {
        narracion:
          '8.cxd4 retoma el peón, pero ahora el peón de d4 queda bajo una lluvia de atacantes.',
        visualArrows: [{ from: 'd4', to: 'e5', brush: 'yellow' }],
        visualSquares: [{ square: 'd4', brush: 'red' }],
      },
      15: {
        narracion:
          '8...Cf5! El caballo llega a su puesto ideal: ataca d4 por tercera vez (junto con Cc6 y Db6) y obliga al blanco a defenderlo con el alfil en b2.',
        realThreat: 'Amenaza 9...Cfxd4 ganando el peón central.',
        visualArrows: [
          { from: 'f5', to: 'd4', brush: 'red' },
          { from: 'c6', to: 'd4', brush: 'red' },
          { from: 'b6', to: 'd4', brush: 'red' },
        ],
        visualSquares: [
          { square: 'f5', brush: 'green' },
          { square: 'd4', brush: 'red' },
        ],
      },
      16: {
        narracion:
          '9.Ab2 defiende d4 y b4, pero deja al alfil blanco convertido en un peón grande tapado por su propia cadena.',
        visualArrows: [{ from: 'b2', to: 'd4', brush: 'yellow' }],
        visualSquares: [{ square: 'b2', brush: 'yellow' }],
      },
      17: {
        narracion:
          '9...Ae7 prepara el enroque corto y evita cualquier jaque molesto en la columna e.',
        visualArrows: [{ from: 'e8', to: 'g8', brush: 'blue' }],
        visualSquares: [{ square: 'e7', brush: 'green' }],
      },
      18: {
        narracion:
          '10.Ad3 presiona tu caballo de f5 para aliviar la tensión sobre d4.',
        visualArrows: [{ from: 'd3', to: 'f5', brush: 'yellow' }],
        visualSquares: [{ square: 'd3', brush: 'yellow' }],
      },
      19: {
        narracion:
          '10...a5! Golpe lateral incisivo que desarma el flanco de dama blanco: ataca b4 y prepara demoler d4 en cuanto el blanco avance b5.',
        realThreat: 'Ataca el peón de b4 y mina la estructura del ala de dama.',
        visualArrows: [{ from: 'a5', to: 'b4', brush: 'red' }],
        visualSquares: [{ square: 'a5', brush: 'green' }],
      },
      20: {
        narracion:
          '11.b5 ataca tu caballo de c6 esperando expulsarlo, pero abandona la vigilancia táctica de d4.',
        realThreat: 'Ataca al caballo negro en c6.',
        visualArrows: [{ from: 'b5', to: 'c6', brush: 'red' }],
        visualSquares: [{ square: 'b5', brush: 'yellow' }],
      },
      21: {
        narracion:
          '11...Ccxd4! ¡Sacrificio táctico brillante que derriba la fortaleza de d4! No huyes con el caballo: cobras el peón central d4 porque tu caballo de f5 y tu dama respaldan la casilla.',
        visualArrows: [
          { from: 'd4', to: 'f3', brush: 'green' },
          { from: 'f5', to: 'd4', brush: 'green' },
        ],
        visualSquares: [{ square: 'd4', brush: 'green' }],
        sidelines: [
          {
            id: 'fr-advance-avoid-nb8',
            kind: 'trap_avoid',
            title: 'Evita retirarte pasivamente con 11...Cb8?: el centro blanco sobrevive',
            deviator: 'b',
            triggerSan: 'Nb8',
            replacesMainPly: true,
            verdict: 'imprecisa',
            whyTempting:
              'Retirar el caballo atacado parece prudente, pero renuncias a cobrar el fruto de toda tu presión sobre d4.',
            steps: [
              {
                san: 'O-O',
                explanation:
                  '12.O-O consolida el enroque blanco con el peón de d4 totalmente intacto.',
                arrows: [{ from: 'f1', to: 'e1', brush: 'red' }],
                highlightSquares: [{ square: 'g1', brush: 'red' }],
              },
              {
                san: 'O-O',
                explanation:
                  'Tus piezas del flanco de dama quedaron sin coordinación y el alfil de c8 sigue encerrado.',
                arrows: [{ from: 'b1', to: 'c3', brush: 'red' }],
                highlightSquares: [{ square: 'b8', brush: 'red' }],
              },
              {
                san: 'Nc3',
                explanation:
                  'El blanco tiene ventaja de espacio en ambos flancos y tu contrajuego desapareció.',
                arrows: [{ from: 'c3', to: 'a4', brush: 'red' }],
                highlightSquares: [{ square: 'd4', brush: 'yellow' }],
              },
            ],
            memoryRule:
              'En el Avance tras 10...a5 11.b5, NO retires el caballo: golpea el centro con 11...Ccxd4!.',
          },
        ],
      },
      22: {
        narracion:
          '12.Cxd4 acepta el cambio para no quedar con peón de menos.',
        visualArrows: [{ from: 'f5', to: 'd4', brush: 'blue' }],
        visualSquares: [{ square: 'd4', brush: 'yellow' }],
      },
      23: {
        narracion:
          '12...Cxd4 instala un caballo monstruoso en el corazón del tablero y mantiene un peón limpio de ventaja en el centro.',
        visualArrows: [
          { from: 'd4', to: 'b5', brush: 'green' },
          { from: 'd4', to: 'c2', brush: 'green' },
        ],
        visualSquares: [{ square: 'd4', brush: 'green' }],
      },
      24: {
        narracion:
          '13.Cc3 desarrolla buscando recuperar en a4 o cazar compensación por el peón.',
        visualArrows: [{ from: 'c3', to: 'a4', brush: 'yellow' }],
        visualSquares: [{ square: 'c3', brush: 'yellow' }],
      },
      25: {
        narracion:
          '13...a4! fija el peón blanco de a3, impide Ca4 expulsando tu dama y corona una jugada ejemplar de la Francesa del Avance: centro blanco demolido y gran iniciativa negra.',
        visualArrows: [
          { from: 'a4', to: 'b3', brush: 'green' },
          { from: 'd4', to: 'b3', brush: 'blue' },
        ],
        visualSquares: [
          { square: 'a4', brush: 'green' },
          { square: 'd4', brush: 'green' },
        ],
      },
    },
    planVisuals: {
      structureZones: [
        { square: 'd4', tone: 'green' },
        { square: 'a4', tone: 'green' },
        { square: 'e5', tone: 'yellow' },
        { square: 'b5', tone: 'red' },
      ],
      structureHighlights: [
        { square: 'd4', brush: 'green' },
        { square: 'a4', brush: 'green' },
      ],
      structureArrows: [
        { from: 'd4', to: 'b3', brush: 'green' },
        { from: 'b6', to: 'a5', brush: 'blue' },
      ],
      whiteArrows: [
        { from: 'e1', to: 'g1', brush: 'yellow' },
        { from: 'c3', to: 'a4', brush: 'yellow' },
      ],
      whiteHighlights: [{ square: 'e5', brush: 'yellow' }],
      whiteZones: [{ square: 'e5', tone: 'yellow' }],
      blackArrows: [
        { from: 'e8', to: 'g8', brush: 'green' },
        { from: 'c8', to: 'd7', brush: 'blue' },
        { from: 'd4', to: 'b3', brush: 'green' },
      ],
      blackHighlights: [
        { square: 'd4', brush: 'green' },
        { square: 'b5', brush: 'red' },
      ],
      blackZones: [
        { square: 'd4', tone: 'green' },
        { square: 'b3', tone: 'green' },
      ],
      linkedPawnStructureLabel: 'Cadena del Avance demolida (caballo dominante en d4)',
      rememberSummary:
        'Contra 3.e5 ataca d4 con ...c5, ...Cc6, ...Db6 y ...Ch6-f5; ante 6.Ad3 recuerda 7...Ad7! (evita 9.Ab5+!) y golpea el flanco con ...a5.',
    },
  },

  // =========================================================================
  // 5. VARIANTE TARRASCH ABIERTA (fr-tarrasch-c5)
  // 1.e4 e6 2.d4 d5 3.Nd2 c5 4.exd5 Qxd5 5.Ngf3 cxd4 6.Bc4 Qd6 7.O-O Nf6 8.Nb3 Nc6 9.Nbxd4 Nxd4 10.Nxd4 Be7 11.Re1 O-O 12.Bb3 Bd7 13.c3 a5
  // =========================================================================
  'fr-tarrasch-c5': {
    plies: {
      0: {
        narracion:
          '1.e4 inicia la partida. Contra 3.Cd2 (Tarrasch), golpearás el centro de inmediato con 3...c5! para liberar todas tus piezas desde la jugada 3.',
        visualArrows: [{ from: 'e4', to: 'd5', brush: 'yellow' }],
        visualSquares: [{ square: 'e4', brush: 'yellow' }],
      },
      1: {
        narracion:
          '1...e6 sostiene el futuro golpe central ...d5 y define el carácter sólido de la Francesa.',
        visualArrows: [{ from: 'd7', to: 'd5', brush: 'blue' }],
        visualSquares: [{ square: 'e6', brush: 'green' }],
      },
      2: {
        narracion:
          '2.d4 construye el centro clásico blanco de dos peones antes de responder a tu golpe ...d5.',
        visualArrows: [{ from: 'd4', to: 'e5', brush: 'yellow' }],
        visualSquares: [{ square: 'd4', brush: 'yellow' }],
      },
      3: {
        narracion:
          '2...d5 ataca el peón de e4 con respaldo de peón, obligando al blanco a definir el centro.',
        realThreat: 'Ataca el peón de e4.',
        visualArrows: [{ from: 'd5', to: 'e4', brush: 'red' }],
        visualSquares: [{ square: 'd5', brush: 'green' }],
      },
      4: {
        narracion:
          '3.Cd2 (Variante Tarrasch) defiende e4 evitando la clavada ...Ab4 de la Winawer y dejando libre el peón c2 para apoyar d4.',
        visualArrows: [{ from: 'd2', to: 'e4', brush: 'yellow' }],
        visualSquares: [{ square: 'd2', brush: 'yellow' }],
      },
      5: {
        narracion:
          '3...c5! Aprovecha al instante que el caballo de d2 bloquea a la dama blanca y no presiona d5: rompes el centro de golpe sin sufrir nunca con tu alfil de c8.',
        realThreat: 'Presiona el centro blanco d4.',
        visualArrows: [{ from: 'c5', to: 'd4', brush: 'red' }],
        visualSquares: [{ square: 'c5', brush: 'green' }],
      },
      6: {
        narracion:
          '4.exd5 abre la columna e buscando ganar tiempos sobre tu dama o aislar tu peón de d5.',
        visualArrows: [{ from: 'd8', to: 'd5', brush: 'blue' }],
        visualSquares: [{ square: 'd5', brush: 'yellow' }],
      },
      7: {
        narracion:
          '4...Dxd5! Línea moderna y limpia: recapturas de dama para evitar un peón de dama aislado (como en 4...exd5), sabiendo que Cc3 no existe porque el caballo blanco ya está en d2.',
        visualArrows: [
          { from: 'd5', to: 'd4', brush: 'green' },
          { from: 'd5', to: 'g2', brush: 'blue' },
        ],
        visualSquares: [{ square: 'd5', brush: 'green' }],
      },
      8: {
        narracion:
          '5.Cgf3 desarrolla defendiendo d4 y preparando Ac4 ganando tiempo sobre la dama.',
        visualArrows: [{ from: 'f1', to: 'c4', brush: 'yellow' }],
        visualSquares: [{ square: 'f3', brush: 'yellow' }],
        sidelines: [
          {
            id: 'fr-tarrasch-c5-trap-c4',
            kind: 'trap_punish',
            title: 'Trampa 4: 5.c4?! prematuro debilita d4 y regala el centro',
            deviator: 'w',
            triggerSan: 'c4',
            replacesMainPly: true,
            verdict: 'imprecisa',
            whyTempting:
              'Expulsar a la dama negra enseguida parece ganar espacio gratis, pero el blanco debilita d4 sin desarrollar una sola pieza del ala de rey.',
            steps: [
              {
                san: 'Qd6',
                explanation:
                  '5...Dd6! mantiene la presión sobre d4 mientras el peón de c4 ahora obstruye el futuro alfil blanco de f1.',
                arrows: [{ from: 'd6', to: 'd4', brush: 'green' }],
                highlightSquares: [{ square: 'd6', brush: 'green' }],
              },
              {
                san: 'dxc5',
                explanation:
                  'El blanco intenta despejar el centro, pero tu dama recaptura súper activa.',
                arrows: [{ from: 'd6', to: 'c5', brush: 'blue' }],
                highlightSquares: [{ square: 'c5', brush: 'yellow' }],
              },
              {
                san: 'Qxc5',
                explanation:
                  '6...Dxc5 te deja con gran desarrollo (...Cf6, ...Cc6, ...Ad6) y el peón blanco de c4 convertido en una debilidad fija.',
                arrows: [{ from: 'c5', to: 'f2', brush: 'green' }],
                highlightSquares: [{ square: 'c4', brush: 'red' }],
              },
            ],
            memoryRule:
              'Si en la Tarrasch el rival empuja 5.c4?! sin desarrollar, retira 5...Dd6! y explota sus peones débiles.',
          },
        ],
      },
      9: {
        narracion:
          '5...cxd4 cambia en d4 antes de retirar la dama, ganando un peón temporal y abriendo líneas en el centro.',
        visualArrows: [{ from: 'd4', to: 'c3', brush: 'green' }],
        visualSquares: [{ square: 'd4', brush: 'green' }],
      },
      10: {
        narracion:
          '6.Ac4 desarrolla el alfil atacando tu dama y preparando el enroque corto.',
        realThreat: 'Ataca a la dama negra en d5.',
        visualArrows: [{ from: 'c4', to: 'd5', brush: 'red' }],
        visualSquares: [{ square: 'c4', brush: 'yellow' }],
        sidelines: [
          {
            id: 'fr-tarrasch-c5-trap-bb5',
            kind: 'trap_punish',
            title: 'El jaque 6.Ab5+? buscando ataque descubierto sobre tu dama',
            deviator: 'w',
            triggerSan: 'Bb5+',
            replacesMainPly: true,
            verdict: 'imprecisa',
            whyTempting:
              'El rival da jaque esperando que te equivoques o perder tiempos con la dama en el centro.',
            steps: [
              {
                san: 'Bd7',
                explanation:
                  '6...Ad7! bloquea el jaque desarrollando tu alfil malo de c8 y desafiando de inmediato al alfil blanco.',
                arrows: [{ from: 'd7', to: 'b5', brush: 'green' }],
                highlightSquares: [{ square: 'd7', brush: 'green' }],
              },
              {
                san: 'Bxd7+',
                explanation:
                  'El blanco cambia para no perder un tiempo, eliminando su propio alfil activo.',
                arrows: [{ from: 'b8', to: 'd7', brush: 'blue' }],
                highlightSquares: [{ square: 'd7', brush: 'yellow' }],
              },
              {
                san: 'Nxd7',
                explanation:
                  '7...Cxd7 desarrolla otra pieza manteniendo tu peón extra de d4 y una posición súper cómoda.',
                arrows: [{ from: 'd7', to: 'c5', brush: 'green' }],
                highlightSquares: [{ square: 'd7', brush: 'green' }],
              },
            ],
            memoryRule:
              'Ante 6.Ab5+? en la Tarrasch abierta, tapa siempre con 6...Ad7! liberando tu alfil de c8 con comodidad.',
          },
        ],
      },
      11: {
        narracion:
          '6...Dd6 es la casilla precisa de la dama: evita molestias en e7, controla e5 y vigila el peón extra de d4.',
        visualArrows: [{ from: 'd6', to: 'e5', brush: 'green' }],
        visualSquares: [{ square: 'd6', brush: 'green' }],
      },
      12: {
        narracion:
          '7.O-O pone al rey blanco a salvo y prepara Cb3 para recuperar d4.',
        visualArrows: [{ from: 'd2', to: 'b3', brush: 'yellow' }],
        visualSquares: [{ square: 'g1', brush: 'yellow' }],
      },
      13: {
        narracion:
          '7...Cf6 desarrolla el caballo controlando d5 y preparando ...Ae7 y ...O-O.',
        visualArrows: [{ from: 'f6', to: 'd5', brush: 'green' }],
        visualSquares: [{ square: 'f6', brush: 'green' }],
      },
      14: {
        narracion:
          '8.Cb3 ataca el peón de d4 con ambos caballos para recuperarlo limpiamente.',
        realThreat: 'Ataca el peón negro de d4 con ambos caballos.',
        visualArrows: [
          { from: 'b3', to: 'd4', brush: 'red' },
          { from: 'f3', to: 'd4', brush: 'red' },
        ],
        visualSquares: [{ square: 'b3', brush: 'yellow' }],
      },
      15: {
        narracion:
          '8...Cc6 desarrolla activamente: dejas que el blanco recupere d4 a cambio de cambiar un par de caballos y completar tu desarrollo sin una sola debilidad.',
        visualArrows: [{ from: 'c6', to: 'd4', brush: 'green' }],
        visualSquares: [{ square: 'c6', brush: 'green' }],
        sidelines: [
          {
            id: 'fr-tarrasch-c5-avoid-e5',
            kind: 'trap_avoid',
            title: 'Evita aferrarte al peón con 8...e5?: abres la columna e con tu rey en e8',
            deviator: 'b',
            triggerSan: 'e5',
            replacesMainPly: true,
            verdict: 'mala',
            whyTempting:
              'Defender el peón extra de d4 con ...e5 parece ganar material, pero tu rey sigue sin enrocar justo en la columna e.',
            steps: [
              {
                san: 'Re1',
                explanation:
                  '9.Te1! ataca el peón de e5 clavado en potencia contra tu rey en e8.',
                arrows: [{ from: 'e1', to: 'e8', brush: 'red' }],
                highlightSquares: [{ square: 'e5', brush: 'red' }],
              },
              {
                san: 'Nc6',
                explanation:
                  'Intentas defender e5, pero tus piezas quedan totalmente atadas.',
                arrows: [{ from: 'c6', to: 'e5', brush: 'yellow' }],
                highlightSquares: [{ square: 'c6', brush: 'yellow' }],
              },
              {
                san: 'Bb5',
                explanation:
                  '10.Ab5! clava al único defensor de e5 y gana material con ataque directo al rey.',
                arrows: [{ from: 'b5', to: 'c6', brush: 'red' }],
                highlightSquares: [{ square: 'e5', brush: 'red' }],
              },
            ],
            memoryRule:
              'En la Tarrasch 4...Dxd5, devuelve el peón de d4 con 8...Cc6: nunca juegues 8...e5? con el rey sin enrocar.',
          },
        ],
      },
      16: {
        narracion:
          '9.Cbxd4 recupera el peón centralizado.',
        visualArrows: [{ from: 'd4', to: 'c6', brush: 'yellow' }],
        visualSquares: [{ square: 'd4', brush: 'yellow' }],
      },
      17: {
        narracion:
          '9...Cxd4 simplifica piezas menores para aliviar cualquier iniciativa blanca.',
        visualArrows: [{ from: 'f3', to: 'd4', brush: 'yellow' }],
        visualSquares: [{ square: 'd4', brush: 'green' }],
      },
      18: {
        narracion:
          '10.Cxd4 mantiene un caballo activo en d4, pero tu desarrollo está casi completo.',
        visualArrows: [{ from: 'd4', to: 'b5', brush: 'yellow' }],
        visualSquares: [{ square: 'd4', brush: 'yellow' }],
      },
      19: {
        narracion:
          '10...Ae7 despeja el enroque corto y cubre la casilla g5.',
        visualArrows: [{ from: 'e8', to: 'g8', brush: 'blue' }],
        visualSquares: [{ square: 'e7', brush: 'green' }],
      },
      20: {
        narracion:
          '11.Te1 activa la torre en la columna e semiabierta.',
        visualArrows: [{ from: 'e1', to: 'e6', brush: 'yellow' }],
        visualSquares: [{ square: 'e1', brush: 'yellow' }],
      },
      21: {
        narracion:
          '11...O-O asegura tu rey y prepara ...Ad7 y ...Tfd8 con total armonía.',
        visualArrows: [{ from: 'c8', to: 'd7', brush: 'blue' }],
        visualSquares: [{ square: 'g8', brush: 'green' }],
      },
      22: {
        narracion:
          '12.Ab3 retira el alfil para evitar ...Dc7 o ...a6-...b5 con tempo.',
        visualArrows: [{ from: 'b3', to: 'e6', brush: 'yellow' }],
        visualSquares: [{ square: 'b3', brush: 'yellow' }],
      },
      23: {
        narracion:
          '12...Ad7 conecta tus torres y prepara ...Tfd8 y ...Ac6 o ...a5.',
        visualArrows: [{ from: 'a8', to: 'd8', brush: 'blue' }],
        visualSquares: [{ square: 'd7', brush: 'green' }],
      },
      24: {
        narracion:
          '13.c3 construye una barrera sólida para el alfil y el caballo central.',
        visualArrows: [{ from: 'c3', to: 'd4', brush: 'yellow' }],
        visualSquares: [{ square: 'c3', brush: 'yellow' }],
      },
      25: {
        narracion:
          '13...a5! gana espacio en el ala de dama amenazando ...a4 contra el alfil de b3. Tienes igualdad total y piezas sin ninguna restricción.',
        visualArrows: [{ from: 'a5', to: 'a4', brush: 'blue' }],
        visualSquares: [{ square: 'a5', brush: 'green' }],
      },
    },
    planVisuals: {
      structureZones: [
        { square: 'd4', tone: 'yellow' },
        { square: 'a4', tone: 'green' },
        { square: 'c6', tone: 'green' },
      ],
      structureHighlights: [
        { square: 'd4', brush: 'yellow' },
        { square: 'a5', brush: 'green' },
      ],
      structureArrows: [
        { from: 'a5', to: 'a4', brush: 'green' },
        { from: 'd7', to: 'c6', brush: 'blue' },
      ],
      whiteArrows: [
        { from: 'd1', to: 'f3', brush: 'yellow' },
        { from: 'c1', to: 'g5', brush: 'yellow' },
      ],
      whiteHighlights: [{ square: 'd4', brush: 'yellow' }],
      whiteZones: [{ square: 'd4', tone: 'yellow' }],
      blackArrows: [
        { from: 'a5', to: 'a4', brush: 'green' },
        { from: 'f8', to: 'd8', brush: 'green' },
        { from: 'd7', to: 'c6', brush: 'blue' },
      ],
      blackHighlights: [
        { square: 'a4', brush: 'green' },
        { square: 'c6', brush: 'blue' },
      ],
      blackZones: [
        { square: 'a4', tone: 'green' },
        { square: 'c6', tone: 'blue' },
      ],
      linkedPawnStructureLabel: 'Centro despejado Tarrasch: todas las piezas negras libres',
      rememberSummary:
        'Contra 3.Cd2 golpea con 3...c5! 4.exd5 Dxd5!; devuelve d4 con 8...Cc6 (nunca 8...e5?) y disfruta de desarrollo libre y ...a5-a4.',
    },
  },

  // =========================================================================
  // 6. VARIANTE TARRASCH CERRADA (fr-tarrasch-nf6)
  // 1.e4 e6 2.d4 d5 3.Nd2 Nf6 4.e5 Nfd7 5.Bd3 c5 6.c3 Nc6 7.Ne2 cxd4 8.cxd4 f6 9.exf6 Nxf6 10.Nf3 Bd6 11.O-O O-O 12.Bf4 Bxf4 13.Nxf4 Ne4
  // =========================================================================
  'fr-tarrasch-nf6': {
    plies: {
      0: {
        narracion:
          '1.e4 inicia la batalla clásica de doble ruptura contra la Tarrasch: primero ...c5 en la base y luego ...f6 en la punta.',
        visualArrows: [{ from: 'e4', to: 'd5', brush: 'yellow' }],
        visualSquares: [{ square: 'e4', brush: 'yellow' }],
      },
      1: {
        narracion:
          '1...e6 anuncia la Defensa Francesa.',
        visualArrows: [{ from: 'd7', to: 'd5', brush: 'blue' }],
        visualSquares: [{ square: 'e6', brush: 'green' }],
      },
      2: {
        narracion:
          '2.d4 construye el centro clásico blanco de dos peones antes de responder a tu golpe ...d5.',
        visualArrows: [{ from: 'd4', to: 'e5', brush: 'yellow' }],
        visualSquares: [{ square: 'd4', brush: 'yellow' }],
      },
      3: {
        narracion:
          '2...d5 golpea e4 desde la segunda jugada, obligando al blanco a decidir cómo sostener el centro.',
        realThreat: 'Ataca el peón blanco de e4.',
        visualArrows: [{ from: 'd5', to: 'e4', brush: 'red' }],
        visualSquares: [{ square: 'd5', brush: 'green' }],
      },
      4: {
        narracion:
          '3.Cd2 defiende e4 evitando ...Ab4.',
        visualArrows: [{ from: 'd2', to: 'e4', brush: 'yellow' }],
        visualSquares: [{ square: 'd2', brush: 'yellow' }],
      },
      5: {
        narracion:
          '3...Cf6 ataca e4 obligando al blanco a cerrar el centro con 4.e5 para poder demoler su cadena con ...c5 y ...f6.',
        realThreat: 'Ataca el peón de e4.',
        visualArrows: [{ from: 'f6', to: 'e4', brush: 'red' }],
        visualSquares: [{ square: 'f6', brush: 'green' }],
      },
      6: {
        narracion:
          '4.e5 gana espacio y echa al caballo, formando la cadena clásica blanca.',
        realThreat: 'Ataca al caballo negro en f6.',
        visualArrows: [{ from: 'e5', to: 'f6', brush: 'red' }],
        visualSquares: [{ square: 'e5', brush: 'yellow' }],
      },
      7: {
        narracion:
          '4...Cfd7 retira el caballo apoyando las dos futuras rupturas ...c5 y ...f6.',
        visualArrows: [
          { from: 'c7', to: 'c5', brush: 'blue' },
          { from: 'f7', to: 'f6', brush: 'blue' },
        ],
        visualSquares: [{ square: 'd7', brush: 'green' }],
      },
      8: {
        narracion:
          '5.Ad3 desarrolla mirando h7 antes de apuntalar d4 con c3.',
        visualArrows: [{ from: 'd3', to: 'h7', brush: 'yellow' }],
        visualSquares: [{ square: 'd3', brush: 'yellow' }],
      },
      9: {
        narracion:
          '5...c5! Primera ruptura obligatoria contra la base d4.',
        realThreat: 'Ataca el peón base de la cadena en d4.',
        visualArrows: [{ from: 'c5', to: 'd4', brush: 'red' }],
        visualSquares: [{ square: 'c5', brush: 'green' }],
      },
      10: {
        narracion:
          '6.c3 blinda d4. Sin esta jugada, el centro blanco se cae ante ...cxd4 y ...Cc6.',
        visualArrows: [{ from: 'c3', to: 'd4', brush: 'yellow' }],
        visualSquares: [{ square: 'c3', brush: 'yellow' }],
        sidelines: [
          {
            id: 'fr-tarrasch-nf6-trap-ngf3',
            kind: 'trap_punish',
            title: 'Descuido 6.Cgf3?: deja d4 sin sostén de peón tras 6...cxd4',
            deviator: 'w',
            triggerSan: 'Ngf3',
            replacesMainPly: true,
            verdict: 'imprecisa',
            whyTempting:
              'Desarrollar el caballo rápido parece sano, pero olvida que 5.Ad3 ya tapó la defensa de la dama sobre d4.',
            steps: [
              {
                san: 'cxd4',
                explanation:
                  '6...cxd4! gana un peón limpio en el centro porque el alfil de d3 bloquea a la dama blanca.',
                arrows: [{ from: 'd4', to: 'c3', brush: 'green' }],
                highlightSquares: [{ square: 'd4', brush: 'green' }],
              },
              {
                san: 'O-O',
                explanation:
                  'El blanco intenta buscar compensación rápida por el peón entregado.',
                arrows: [{ from: 'f1', to: 'e1', brush: 'yellow' }],
                highlightSquares: [{ square: 'g1', brush: 'yellow' }],
              },
              {
                san: 'Nc6',
                explanation:
                  '7...Cc6 ataca e5 y defiende d4, dejándote con un peón limpio de más y excelente desarrollo.',
                arrows: [{ from: 'c6', to: 'e5', brush: 'red' }],
                highlightSquares: [{ square: 'c6', brush: 'green' }],
              },
            ],
            memoryRule:
              'Si el blanco juega 6.Cgf3? antes de 6.c3, cómete el peón de d4 al instante con 6...cxd4!.',
          },
        ],
      },
      11: {
        narracion:
          '6...Cc6 aumenta la presión sobre d4 y e5.',
        visualArrows: [
          { from: 'c6', to: 'd4', brush: 'green' },
          { from: 'c6', to: 'e5', brush: 'green' },
        ],
        visualSquares: [{ square: 'c6', brush: 'green' }],
      },
      12: {
        narracion:
          '7.Ce2 prepara Cf3 (con el otro caballo) para sostener d4 sin perder el control de f4.',
        visualArrows: [{ from: 'd2', to: 'f3', brush: 'yellow' }],
        visualSquares: [{ square: 'e2', brush: 'yellow' }],
      },
      13: {
        narracion:
          '7...cxd4 despeja el centro justo antes de lanzar la segunda ruptura ...f6.',
        visualArrows: [{ from: 'f7', to: 'f6', brush: 'blue' }],
        visualSquares: [{ square: 'd4', brush: 'green' }],
      },
      14: {
        narracion:
          '8.cxd4 recompone el peón de d4, listo para soportar el golpe ...f6.',
        visualArrows: [{ from: 'd4', to: 'e5', brush: 'yellow' }],
        visualSquares: [{ square: 'd4', brush: 'yellow' }],
      },
      15: {
        narracion:
          '8...f6! Segunda ruptura temática de la Francesa: golpeas la punta de la cadena blanca para abrir la columna f y activar todas tus piezas.',
        realThreat: 'Ataca el peón blanco de e5.',
        visualArrows: [{ from: 'f6', to: 'e5', brush: 'red' }],
        visualSquares: [
          { square: 'f6', brush: 'green' },
          { square: 'e5', brush: 'red' },
        ],
      },
      16: {
        narracion:
          '9.exf6 es la respuesta más sólida: acepta abrir la columna f a cambio de dejar ligeramente aislado tu peón de e6.',
        visualArrows: [{ from: 'd7', to: 'f6', brush: 'blue' }],
        visualSquares: [{ square: 'f6', brush: 'yellow' }],
        sidelines: [
          {
            id: 'fr-tarrasch-nf6-trap-nf4',
            kind: 'trap_punish',
            title: 'Celada famosa 9.Cf4?: NO comas 9...Cxd4?? (10.Dh5+!) — juega 9...De7!',
            deviator: 'w',
            triggerSan: 'Nf4',
            replacesMainPly: true,
            verdict: 'trampa',
            whyTempting:
              'El blanco parece dejarse el peón de d4 y e5, pero tiende la trampa más famosa de la Tarrasch: si 9...Cxd4?? 10.Dh5+ g6 11.Cxg6! ganas en el acto.',
            steps: [
              {
                san: 'Qe7',
                explanation:
                  '9...De7! defiende e6, esquiva 10.Dh5+ y mantiene la doble amenaza sobre d4 y e5.',
                arrows: [{ from: 'e7', to: 'e6', brush: 'green' }],
                highlightSquares: [{ square: 'e7', brush: 'green' }],
              },
              {
                san: 'Nf3',
                explanation:
                  'El blanco defiende d4 y e5, pero ahora capturas en e5 con iniciativa.',
                arrows: [{ from: 'f3', to: 'd4', brush: 'yellow' }],
                highlightSquares: [{ square: 'f3', brush: 'yellow' }],
              },
              {
                san: 'fxe5',
                explanation:
                  '10...fxe5! te da un centro potente y excelente desarrollo sin caer en ningún truco táctico sobre h5/g6.',
                arrows: [{ from: 'e5', to: 'd4', brush: 'green' }],
                highlightSquares: [{ square: 'e5', brush: 'green' }],
              },
            ],
            memoryRule:
              'Contra la celada 9.Cf4 en la Tarrasch, JAMÁS juegues 9...Cxd4?? (por 10.Dh5+!): calma y juega 9...De7!.',
          },
        ],
      },
      17: {
        narracion:
          '9...Cxf6 devuelve el caballo a su casilla ideal controlando e4 y despejando el alfil de f8.',
        visualArrows: [{ from: 'f6', to: 'e4', brush: 'green' }],
        visualSquares: [{ square: 'f6', brush: 'green' }],
      },
      18: {
        narracion:
          '10.Cf3 completa la reorganización de los caballos blancos vigilando e5.',
        visualArrows: [{ from: 'f3', to: 'e5', brush: 'yellow' }],
        visualSquares: [{ square: 'f3', brush: 'yellow' }],
      },
      19: {
        narracion:
          '10...Ad6 desarrolla activamente apuntando a h2 y preparando el enroque corto.',
        visualArrows: [{ from: 'd6', to: 'h2', brush: 'green' }],
        visualSquares: [{ square: 'd6', brush: 'green' }],
      },
      20: {
        narracion:
          '11.O-O pone a salvo al rey blanco antes de buscar el cambio de alfiles de casillas claras.',
        visualArrows: [{ from: 'c1', to: 'f4', brush: 'yellow' }],
        visualSquares: [{ square: 'g1', brush: 'yellow' }],
      },
      21: {
        narracion:
          '11...O-O asegura tu rey y activa tu torre en la columna f semiabierta.',
        visualArrows: [{ from: 'f8', to: 'f3', brush: 'blue' }],
        visualSquares: [{ square: 'g8', brush: 'green' }],
      },
      22: {
        narracion:
          '12.Af4 propone cambiar tu activo alfil de d6 para presionar las casillas claras.',
        visualArrows: [{ from: 'f4', to: 'd6', brush: 'yellow' }],
        visualSquares: [{ square: 'f4', brush: 'yellow' }],
        sidelines: [
          {
            id: 'fr-tarrasch-nf6-trap-ng5',
            kind: 'trap_punish',
            title: 'Intento táctico 12.Cg5?: frena h7 con 12...h6 y domina e4',
            deviator: 'w',
            triggerSan: 'Ng5',
            replacesMainPly: true,
            verdict: 'imprecisa',
            whyTempting:
              'El blanco busca un ataque rápido contra h7 o e6 con Cg5, pero sin apoyo suficiente.',
            steps: [
              {
                san: 'h6',
                explanation:
                  '12...h6! expulsa de inmediato al caballo invasor sin debilitar nada serio.',
                arrows: [{ from: 'h6', to: 'g5', brush: 'red' }],
                highlightSquares: [{ square: 'h6', brush: 'green' }],
              },
              {
                san: 'Nf3',
                explanation:
                  'El caballo tiene que volver avergonzado a f3 habiendo perdido dos tiempos.',
                arrows: [{ from: 'f6', to: 'e4', brush: 'blue' }],
                highlightSquares: [{ square: 'f3', brush: 'yellow' }],
              },
              {
                san: 'Ne4',
                explanation:
                  '13...Ce4! planta un puesto avanzado magnífico y amenaza ...Txf3 o ...e5 con iniciativa negra.',
                arrows: [{ from: 'e4', to: 'f2', brush: 'green' }],
                highlightSquares: [{ square: 'e4', brush: 'green' }],
              },
            ],
            memoryRule:
              'Ante 12.Cg5? en la Tarrasch cerrada, expúlsalo con 12...h6! y salta luego a e4.',
          },
        ],
      },
      23: {
        narracion:
          '12...Axf4 acepta el cambio dejando lista la invasión de tu caballo en e4.',
        visualArrows: [{ from: 'f6', to: 'e4', brush: 'blue' }],
        visualSquares: [{ square: 'f4', brush: 'green' }],
      },
      24: {
        narracion:
          '13.Cxf4 recaptura mirando e6, pero deja sin control la casilla central e4.',
        visualArrows: [{ from: 'f4', to: 'e6', brush: 'yellow' }],
        visualSquares: [{ square: 'f4', brush: 'yellow' }],
      },
      25: {
        narracion:
          '13...Ce4! Ocupas la casilla estrella de la Tarrasch cerrada: atacas el caballo de f4 indirectamente, bloqueas el centro y preparas ...Df6 o ...Ad7-e8 con gran dinamismo.',
        visualArrows: [
          { from: 'e4', to: 'f2', brush: 'green' },
          { from: 'd8', to: 'f6', brush: 'blue' },
        ],
        visualSquares: [{ square: 'e4', brush: 'green' }],
      },
    },
    planVisuals: {
      structureZones: [
        { square: 'e4', tone: 'green' },
        { square: 'f3', tone: 'red' },
        { square: 'e6', tone: 'yellow' },
        { square: 'd4', tone: 'yellow' },
      ],
      structureHighlights: [
        { square: 'e4', brush: 'green' },
        { square: 'e6', brush: 'yellow' },
      ],
      structureArrows: [
        { from: 'f8', to: 'f4', brush: 'green' },
        { from: 'f4', to: 'e6', brush: 'yellow' },
      ],
      whiteArrows: [
        { from: 'd3', to: 'e4', brush: 'yellow' },
        { from: 'f1', to: 'e1', brush: 'yellow' },
      ],
      whiteHighlights: [{ square: 'e6', brush: 'yellow' }],
      whiteZones: [{ square: 'e5', tone: 'yellow' }],
      blackArrows: [
        { from: 'd8', to: 'f6', brush: 'green' },
        { from: 'f8', to: 'f4', brush: 'green' },
        { from: 'c8', to: 'd7', brush: 'blue' },
      ],
      blackHighlights: [
        { square: 'e4', brush: 'green' },
        { square: 'f4', brush: 'red' },
      ],
      blackZones: [
        { square: 'e4', tone: 'green' },
        { square: 'f4', tone: 'red' },
      ],
      linkedPawnStructureLabel: 'Columna f abierta + puesto avanzado negro en e4',
      rememberSummary:
        'Contra la Tarrasch cerrada ejecuta las dos rupturas en orden (...c5 y luego ...f6), evita 9...Cxd4?? ante 9.Cf4 (juega 9...De7!) e instala tu caballo en e4.',
    },
  },

  // =========================================================================
  // 7. VARIANTE BURN (fr-burn)
  // 1.e4 e6 2.d4 d5 3.Nc3 Nf6 4.Bg5 dxe4 5.Nxe4 Be7 6.Bxf6 Bxf6 7.Nf3 O-O 8.Qd2 Nd7 9.O-O-O b6 10.Bc4 Bb7 11.d5 b5 12.Bb3 Nb6 13.Nxf6+ Qxf6
  // =========================================================================
  'fr-burn': {
    plies: {
      0: {
        narracion:
          '1.e4 inicia la partida. La Variante Burn es el antídoto pragmático de Grandes Maestros contra 4.Ag5.',
        visualArrows: [{ from: 'e4', to: 'd5', brush: 'yellow' }],
        visualSquares: [{ square: 'e4', brush: 'yellow' }],
      },
      1: {
        narracion:
          '1...e6 anuncia la Defensa Francesa.',
        visualArrows: [{ from: 'd7', to: 'd5', brush: 'blue' }],
        visualSquares: [{ square: 'e6', brush: 'green' }],
      },
      2: {
        narracion:
          '2.d4 construye el centro de dos peones.',
        visualArrows: [{ from: 'd4', to: 'e5', brush: 'yellow' }],
        visualSquares: [{ square: 'd4', brush: 'yellow' }],
      },
      3: {
        narracion:
          '2...d5 ataca el peón de e4 con respaldo de peón, obligando al blanco a definir el centro.',
        realThreat: 'Ataca el peón de e4.',
        visualArrows: [{ from: 'd5', to: 'e4', brush: 'red' }],
        visualSquares: [{ square: 'd5', brush: 'green' }],
      },
      4: {
        narracion:
          '3.Cc3 defiende el peón de e4 desarrollando una pieza y manteniendo viva la tensión central.',
        visualArrows: [{ from: 'c3', to: 'e4', brush: 'yellow' }],
        visualSquares: [{ square: 'c3', brush: 'yellow' }],
      },
      5: {
        narracion:
          '3...Cf6 ataca e4 entrando en la Variante Clásica.',
        realThreat: 'Ataca el peón blanco de e4.',
        visualArrows: [{ from: 'f6', to: 'e4', brush: 'red' }],
        visualSquares: [{ square: 'f6', brush: 'green' }],
      },
      6: {
        narracion:
          '4.Ag5 clava el caballo de f6 amenazando 5.e5 ganando pieza o espacio.',
        realThreat: 'Amenaza 5.e5 explotando la clavada sobre f6.',
        visualArrows: [{ from: 'g5', to: 'f6', brush: 'red' }],
        visualSquares: [{ square: 'g5', brush: 'yellow' }],
      },
      7: {
        narracion:
          '4...dxe4! (Variante Burn) elimina la amenaza 5.e5 de raíz, simplifica la tensión y te deja una estructura súper limpia para fianchettar en b7 o romper con ...c5.',
        visualArrows: [{ from: 'f8', to: 'e7', brush: 'blue' }],
        visualSquares: [{ square: 'e4', brush: 'green' }],
      },
      8: {
        narracion:
          '5.Cxe4 recaptura manteniendo la presión sobre f6.',
        visualArrows: [{ from: 'e4', to: 'f6', brush: 'red' }],
        visualSquares: [{ square: 'e4', brush: 'yellow' }],
      },
      9: {
        narracion:
          '5...Ae7 rompe la clavada al instante y obliga al alfil blanco a definirse.',
        visualArrows: [{ from: 'e7', to: 'f6', brush: 'green' }],
        visualSquares: [{ square: 'e7', brush: 'green' }],
      },
      10: {
        narracion:
          '6.Axf6 evita perder tiempos y busca ventaja de espacio con Cf3, Dd2 y O-O-O.',
        visualArrows: [{ from: 'e7', to: 'f6', brush: 'blue' }],
        visualSquares: [{ square: 'f6', brush: 'yellow' }],
      },
      11: {
        narracion:
          '6...Axf6! coloca un alfil súper activo en la gran diagonal mirando d4 y b2, con tu enroque corto sano.',
        visualArrows: [{ from: 'f6', to: 'd4', brush: 'green' }],
        visualSquares: [{ square: 'f6', brush: 'green' }],
      },
      12: {
        narracion:
          '7.Cf3 desarrolla defendiendo d4 y preparando Dd2.',
        visualArrows: [{ from: 'f3', to: 'd4', brush: 'yellow' }],
        visualSquares: [{ square: 'f3', brush: 'yellow' }],
      },
      13: {
        narracion:
          '7...O-O asegura tu rey antes de activar tu flanco de dama con ...Cd7, ...b6 y ...Ab7.',
        visualArrows: [{ from: 'b8', to: 'd7', brush: 'blue' }],
        visualSquares: [{ square: 'g8', brush: 'green' }],
      },
      14: {
        narracion:
          '8.Dd2 despeja la primera fila para enrocar largo y buscar ataque.',
        visualArrows: [{ from: 'e1', to: 'c1', brush: 'yellow' }],
        visualSquares: [{ square: 'd2', brush: 'yellow' }],
      },
      15: {
        narracion:
          '8...Cd7 desarrolla flexiblemente apoyando tanto ...c5 como ...b6/...Ab7.',
        visualArrows: [{ from: 'b7', to: 'b6', brush: 'blue' }],
        visualSquares: [{ square: 'd7', brush: 'green' }],
      },
      16: {
        narracion:
          '9.O-O-O mete al rey blanco en c1 buscando abrir el centro con d5 o atacar tu rey.',
        visualArrows: [{ from: 'd4', to: 'd5', brush: 'yellow' }],
        visualSquares: [{ square: 'c1', brush: 'yellow' }],
        sidelines: [
          {
            id: 'fr-burn-trap-bd3',
            kind: 'trap_punish',
            title: 'Juego tranquilo 9.Ad3?: golpe liberador inmediato 9...c5!',
            deviator: 'w',
            triggerSan: 'Bd3',
            replacesMainPly: true,
            verdict: 'buena',
            whyTempting:
              'Si el blanco renuncia a enrocar largo de inmediato, puedes golpear d4 con ...c5 al instante.',
            steps: [
              {
                san: 'c5',
                explanation:
                  '9...c5! ataca d4 y despeja la gran diagonal para tu alfil de f6.',
                arrows: [{ from: 'c5', to: 'd4', brush: 'red' }],
                highlightSquares: [{ square: 'c5', brush: 'green' }],
              },
              {
                san: 'Nxf6+',
                explanation:
                  'El blanco cambia tu alfil bueno para no sufrir en la diagonal larga.',
                arrows: [{ from: 'd8', to: 'f6', brush: 'blue' }],
                highlightSquares: [{ square: 'f6', brush: 'yellow' }],
              },
              {
                san: 'Qxf6',
                explanation:
                  '10...Dxf6 activa tu dama presionando d4 y f3; tras ...b6 y ...Ab7 igualas con total comodidad.',
                arrows: [{ from: 'f6', to: 'd4', brush: 'green' }],
                highlightSquares: [{ square: 'f6', brush: 'green' }],
              },
            ],
            memoryRule:
              'Si el blanco juega lento con 9.Ad3 en la Burn, rompe de inmediato con 9...c5!.',
          },
        ],
      },
      17: {
        narracion:
          '9...b6 prepara activar tu alfil de c8 en la gran diagonal b7 apuntando de lleno al rey blanco en c1.',
        visualArrows: [{ from: 'c8', to: 'b7', brush: 'blue' }],
        visualSquares: [{ square: 'b6', brush: 'green' }],
      },
      18: {
        narracion:
          '10.Ac4 presiona e6 y prepara el empuje central d5.',
        visualArrows: [{ from: 'c4', to: 'e6', brush: 'yellow' }],
        visualSquares: [{ square: 'c4', brush: 'yellow' }],
      },
      19: {
        narracion:
          '10...Ab7! coloca tu alfil en su casilla soñada atacando el caballo central de e4 y mirando hacia el flanco de rey blanco.',
        realThreat: 'Presiona el caballo blanco de e4.',
        visualArrows: [{ from: 'b7', to: 'e4', brush: 'red' }],
        visualSquares: [{ square: 'b7', brush: 'green' }],
      },
      20: {
        narracion:
          '11.d5 intenta abrir la columna d y explotar la clavada sobre tu caballo de d7.',
        visualArrows: [{ from: 'd5', to: 'e6', brush: 'red' }],
        visualSquares: [{ square: 'd5', brush: 'yellow' }],
        sidelines: [
          {
            id: 'fr-burn-trap-nxf6',
            kind: 'trap_punish',
            title: 'Cambio flojo 11.Cxf6+?: cede todo el protagonismo a tu alfil de b7',
            deviator: 'w',
            triggerSan: 'Nxf6+',
            replacesMainPly: true,
            verdict: 'imprecisa',
            whyTempting:
              'Cambiar antes de romper parece seguro, pero activa tu dama y deja tu alfil de b7 sin rival.',
            steps: [
              {
                san: 'Qxf6',
                explanation:
                  '11...Dxf6! activa la dama presionando f3 y despejando la octava fila para las torres.',
                arrows: [{ from: 'f6', to: 'f3', brush: 'green' }],
                highlightSquares: [{ square: 'f6', brush: 'green' }],
              },
              {
                san: 'Qe3',
                explanation:
                  'El blanco intenta sostener el centro, pero tu ruptura ...c5 llega con fuerza.',
                arrows: [{ from: 'c7', to: 'c5', brush: 'blue' }],
                highlightSquares: [{ square: 'e3', brush: 'yellow' }],
              },
              {
                san: 'c5',
                explanation:
                  '12...c5! abre el ala de dama directo sobre el rey blanco en c1 con enorme iniciativa negra.',
                arrows: [{ from: 'c5', to: 'd4', brush: 'red' }],
                highlightSquares: [{ square: 'c5', brush: 'green' }],
              },
            ],
            memoryRule:
              'Si el blanco cambia 11.Cxf6+? sin romper, retoma ...Dxf6 y golpea enseguida con ...c5!.',
          },
        ],
      },
      21: {
        narracion:
          '11...b5! Contragolpe táctico brillante: en vez de capturar 11...exd5? (que activa las piezas blancas), atacas el alfil de c4 ganando espacio y tiempos sobre el rey de c1.',
        realThreat: 'Ataca al alfil blanco en c4.',
        visualArrows: [{ from: 'b5', to: 'c4', brush: 'red' }],
        visualSquares: [{ square: 'b5', brush: 'green' }],
        sidelines: [
          {
            id: 'fr-burn-avoid-exd5',
            kind: 'trap_avoid',
            title: 'Evita 11...exd5?: pierdes el control de la columna d',
            deviator: 'b',
            triggerSan: 'exd5',
            replacesMainPly: true,
            verdict: 'imprecisa',
            whyTempting:
              'Capturar el peón central parece natural, pero abre la columna d justo frente a tu caballo de d7.',
            steps: [
              {
                san: 'Bxd5',
                explanation:
                  '12.Axd5! ataca tu alfil de b7 y domina el centro.',
                arrows: [{ from: 'd5', to: 'b7', brush: 'red' }],
                highlightSquares: [{ square: 'd5', brush: 'red' }],
              },
              {
                san: 'Bxd5',
                explanation:
                  'Tienes que cambiar tu mejor pieza atacante.',
                arrows: [{ from: 'd2', to: 'd5', brush: 'red' }],
                highlightSquares: [{ square: 'd5', brush: 'yellow' }],
              },
              {
                san: 'Qxd5',
                explanation:
                  '13.Dxd5 ataca el caballo de d7 y deja al blanco dominando por completo la columna d.',
                arrows: [{ from: 'd5', to: 'd7', brush: 'red' }],
                highlightSquares: [{ square: 'd5', brush: 'red' }],
              },
            ],
            memoryRule:
              'Ante 11.d5 en la Burn, NO captures 11...exd5?: contraataca con 11...b5! y 12...Cb6.',
          },
        ],
      },
      22: {
        narracion:
          '12.Ab3 retira el alfil manteniendo la presión sobre d5 y e6.',
        visualArrows: [{ from: 'b3', to: 'e6', brush: 'yellow' }],
        visualSquares: [{ square: 'b3', brush: 'yellow' }],
      },
      23: {
        narracion:
          '12...Cb6 sale de la clavada de la columna d y ataca directamente el peón avanzado de d5.',
        realThreat: 'Ataca el peón blanco de d5.',
        visualArrows: [{ from: 'b6', to: 'd5', brush: 'red' }],
        visualSquares: [{ square: 'b6', brush: 'green' }],
      },
      24: {
        narracion:
          '13.Cxf6+ cambia el activo alfil negro antes de definir el centro.',
        visualArrows: [{ from: 'd8', to: 'f6', brush: 'blue' }],
        visualSquares: [{ square: 'f6', brush: 'yellow' }],
      },
      25: {
        narracion:
          '13...Dxf6! La dama se activa presionando b2 y d5 junto con el alfil de b7 y el caballo de b6: excelente contrajuego negro contra el enroque largo.',
        realThreat: 'Presiona el punto b2 (amenazando ...Dxb2#) y el peón de d5.',
        visualArrows: [
          { from: 'f6', to: 'b2', brush: 'red' },
          { from: 'b7', to: 'd5', brush: 'green' },
        ],
        visualSquares: [
          { square: 'f6', brush: 'green' },
          { square: 'b2', brush: 'red' },
        ],
      },
    },
    planVisuals: {
      structureZones: [
        { square: 'd5', tone: 'red' },
        { square: 'c1', tone: 'red' },
        { square: 'b2', tone: 'red' },
        { square: 'b7', tone: 'green' },
      ],
      structureHighlights: [
        { square: 'f6', brush: 'green' },
        { square: 'd5', brush: 'red' },
      ],
      structureArrows: [
        { from: 'b7', to: 'd5', brush: 'green' },
        { from: 'f6', to: 'b2', brush: 'red' },
      ],
      whiteArrows: [
        { from: 'd2', to: 'd4', brush: 'yellow' },
        { from: 'd5', to: 'e6', brush: 'yellow' },
      ],
      whiteHighlights: [{ square: 'd5', brush: 'yellow' }],
      whiteZones: [{ square: 'e6', tone: 'yellow' }],
      blackArrows: [
        { from: 'b7', to: 'd5', brush: 'green' },
        { from: 'b6', to: 'd5', brush: 'green' },
        { from: 'f8', to: 'd8', brush: 'blue' },
      ],
      blackHighlights: [
        { square: 'd5', brush: 'red' },
        { square: 'b2', brush: 'red' },
      ],
      blackZones: [
        { square: 'd5', tone: 'red' },
        { square: 'c1', tone: 'red' },
      ],
      linkedPawnStructureLabel: 'Ataque cruzado en la Burn: batería Ab7+Df6 contra d5 y b2',
      rememberSummary:
        'En la Burn (4...dxe4 5.Cxe4 Ae7 6.Axf6 Axf6), fianchetta en b7 y ante 11.d5 contraataca con 11...b5! y 12...Cb6 en vez de 11...exd5?.',
    },
  },

  // =========================================================================
  // 8. VARIANTE CLÁSICA — STEINITZ (fr-classical-steinitz)
  // 1.e4 e6 2.d4 d5 3.Nc3 Nf6 4.e5 Nfd7 5.f4 c5 6.Nf3 Nc6 7.Be3 Be7 8.Qd2 O-O 9.h4 a6 10.h5 b5 11.h6 g6 12.dxc5 Rb8 13.a3 Nxc5
  // =========================================================================
  'fr-classical-steinitz': {
    plies: {
      0: {
        narracion:
          '1.e4 abre la guerra de trincheras clásica de la Francesa: la Variante Steinitz.',
        visualArrows: [{ from: 'e4', to: 'd5', brush: 'yellow' }],
        visualSquares: [{ square: 'e4', brush: 'yellow' }],
      },
      1: {
        narracion:
          '1...e6 anuncia la Defensa Francesa.',
        visualArrows: [{ from: 'd7', to: 'd5', brush: 'blue' }],
        visualSquares: [{ square: 'e6', brush: 'green' }],
      },
      2: {
        narracion:
          '2.d4 construye el centro clásico blanco de dos peones antes de responder a tu golpe ...d5.',
        visualArrows: [{ from: 'd4', to: 'e5', brush: 'yellow' }],
        visualSquares: [{ square: 'd4', brush: 'yellow' }],
      },
      3: {
        narracion:
          '2...d5 ataca el peón de e4 con respaldo de peón, obligando al blanco a definir el centro.',
        realThreat: 'Ataca el peón de e4.',
        visualArrows: [{ from: 'd5', to: 'e4', brush: 'red' }],
        visualSquares: [{ square: 'd5', brush: 'green' }],
      },
      4: {
        narracion:
          '3.Cc3 defiende e4 manteniendo la tensión.',
        visualArrows: [{ from: 'c3', to: 'e4', brush: 'yellow' }],
        visualSquares: [{ square: 'c3', brush: 'yellow' }],
      },
      5: {
        narracion:
          '3...Cf6 ataca e4 entrando en la Variante Clásica.',
        realThreat: 'Ataca e4 por segunda vez.',
        visualArrows: [{ from: 'f6', to: 'e4', brush: 'red' }],
        visualSquares: [{ square: 'f6', brush: 'green' }],
      },
      6: {
        narracion:
          '4.e5 (Steinitz) cierra el centro y echa tu caballo para lanzar el rodillo f4-f5 o h4-h5.',
        realThreat: 'Ataca al caballo negro en f6.',
        visualArrows: [{ from: 'e5', to: 'f6', brush: 'red' }],
        visualSquares: [{ square: 'e5', brush: 'yellow' }],
      },
      7: {
        narracion:
          '4...Cfd7 retira el caballo apoyando las rupturas obligatorias ...c5 y ...f6.',
        visualArrows: [
          { from: 'c7', to: 'c5', brush: 'blue' },
          { from: 'f7', to: 'f6', brush: 'blue' },
        ],
        visualSquares: [{ square: 'd7', brush: 'green' }],
      },
      8: {
        narracion:
          '5.f4 apunta la punta de la cadena (e5) para resistir ...f6 y ganar espacio de ataque.',
        visualArrows: [{ from: 'f4', to: 'e5', brush: 'yellow' }],
        visualSquares: [{ square: 'f4', brush: 'yellow' }],
      },
      9: {
        narracion:
          '5...c5! Golpe inmediato contra la base d4 antes de que el espacio blanco te ahogue.',
        realThreat: 'Ataca el peón base blanco en d4.',
        visualArrows: [{ from: 'c5', to: 'd4', brush: 'red' }],
        visualSquares: [{ square: 'c5', brush: 'green' }],
      },
      10: {
        narracion:
          '6.Cf3 defiende d4 desarrollando.',
        visualArrows: [{ from: 'f3', to: 'd4', brush: 'yellow' }],
        visualSquares: [{ square: 'f3', brush: 'yellow' }],
      },
      11: {
        narracion:
          '6...Cc6 suma el segundo atacante sobre d4 y vigila e5.',
        visualArrows: [{ from: 'c6', to: 'd4', brush: 'red' }],
        visualSquares: [{ square: 'c6', brush: 'green' }],
      },
      12: {
        narracion:
          '7.Ae3 sobreprotege d4 y despeja la primera fila para Dd2.',
        visualArrows: [{ from: 'e3', to: 'd4', brush: 'yellow' }],
        visualSquares: [{ square: 'e3', brush: 'yellow' }],
      },
      13: {
        narracion:
          '7...Ae7 prepara el enroque corto y evita la salida prematura de la dama a b6 (donde 8.Ca4 puede incomodarte si no conoces los detalles tácticos).',
        visualArrows: [{ from: 'e8', to: 'g8', brush: 'blue' }],
        visualSquares: [{ square: 'e7', brush: 'green' }],
        sidelines: [
          {
            id: 'fr-steinitz-alt-qb6-b4',
            kind: 'own_alt',
            title: 'Trampa 3: 7...Db6 y el peligro de la codicia en b4',
            deviator: 'b',
            triggerSan: 'Qb6',
            replacesMainPly: true,
            verdict: 'buena',
            whyTempting:
              '7...Db6 es jugable y presiona d4 y b2, pero tras 8.Ca4 Da5+ 9.c3 cxd4 10.b4 JAMÁS muerdas el peón envenenado de b4.',
            steps: [
              {
                san: 'Na4',
                explanation:
                  '8.Ca4 expulsa a tu dama ganando un tiempo en el ala de dama.',
                arrows: [{ from: 'a4', to: 'b6', brush: 'red' }],
                highlightSquares: [{ square: 'a4', brush: 'yellow' }],
              },
              {
                san: 'Qa5+',
                explanation:
                  'La retirada correcta con jaque para no ceder la iniciativa.',
                arrows: [{ from: 'a5', to: 'e1', brush: 'green' }],
                highlightSquares: [{ square: 'a5', brush: 'green' }],
              },
              {
                san: 'c3',
                explanation:
                  'El blanco tapa el jaque preparando 10.b4: recuerda retirar tu dama a c7 en vez de comer en b4 (...Cxb4? cxb4 Dxb4+ Ad2 pierde tiempos y desarrollo).',
                arrows: [{ from: 'b2', to: 'b4', brush: 'red' }],
                highlightSquares: [{ square: 'b4', brush: 'red' }],
              },
            ],
            memoryRule:
              'Si juegas 7...Db6 en la Steinitz, nunca muerdas el peón envenenado b4 tras 8.Ca4 Da5+ 9.c3.',
          },
        ],
      },
      14: {
        narracion:
          '8.Dd2 conecta torres y prepara tanto el ataque h4-h5 como O-O-O.',
        visualArrows: [{ from: 'e1', to: 'c1', brush: 'yellow' }],
        visualSquares: [{ square: 'd2', brush: 'yellow' }],
      },
      15: {
        narracion:
          '8...O-O completa el desarrollo del flanco de rey antes de lanzar tu avalancha en el ala de dama (...a6, ...b5).',
        visualArrows: [{ from: 'a7', to: 'a6', brush: 'blue' }],
        visualSquares: [{ square: 'g8', brush: 'green' }],
      },
      16: {
        narracion:
          '9.h4 inicia un ataque directo por el flanco de rey intentando abrir tu enroque.',
        visualArrows: [{ from: 'h4', to: 'h5', brush: 'red' }],
        visualSquares: [{ square: 'h4', brush: 'yellow' }],
        sidelines: [
          {
            id: 'fr-steinitz-trap-bd3-greek',
            kind: 'trap_punish',
            title: 'Antídoto contra el Regalo Griego (9.Ad3): cambia en d4 y caza el alfil con ...Cc5!',
            deviator: 'w',
            triggerSan: 'Bd3',
            replacesMainPly: true,
            verdict: 'buena',
            whyTempting:
              '9.Ad3 apunta directo a h7 preparando el clásico sacrificio del Regalo Griego (Axh7+ Rxh7 Cg5+).',
            steps: [
              {
                san: 'cxd4',
                explanation:
                  '9...cxd4! despeja la casilla c5 para tu caballo de d7 antes de que llegue Axh7+.',
                arrows: [{ from: 'd7', to: 'c5', brush: 'blue' }],
                highlightSquares: [{ square: 'd4', brush: 'green' }],
              },
              {
                san: 'Nxd4',
                explanation:
                  'El blanco recaptura manteniendo el alfil de d3 en la diagonal peligrosa.',
                arrows: [{ from: 'd3', to: 'h7', brush: 'red' }],
                highlightSquares: [{ square: 'd4', brush: 'yellow' }],
              },
              {
                san: 'Nc5',
                explanation:
                  '10...Cc5! ataca al alfil peligroso de d3 para cambiarlo y apagar de raíz cualquier Regalo Griego en h7.',
                arrows: [{ from: 'c5', to: 'd3', brush: 'red' }],
                highlightSquares: [
                  { square: 'c5', brush: 'green' },
                  { square: 'd3', brush: 'red' },
                ],
              },
            ],
            memoryRule:
              'Si el blanco apunta a h7 con Ad3 en la Steinitz, juega ...cxd4 y ...Cc5! para eliminar su alfil atacante.',
          },
        ],
      },
      17: {
        narracion:
          '9...a6 prepara el contragolpe rápido ...b5 en el flanco de dama para castigar el rey blanco que aún sigue en e1.',
        visualArrows: [{ from: 'b7', to: 'b5', brush: 'blue' }],
        visualSquares: [{ square: 'a6', brush: 'green' }],
      },
      18: {
        narracion:
          '10.h5 sigue avanzando para provocar debilidades en tu enroque.',
        visualArrows: [{ from: 'h5', to: 'h6', brush: 'red' }],
        visualSquares: [{ square: 'h5', brush: 'yellow' }],
      },
      19: {
        narracion:
          '10...b5! gana espacio en el ala de dama preparando ...b4 y ...Tb8.',
        visualArrows: [{ from: 'b5', to: 'b4', brush: 'blue' }],
        visualSquares: [{ square: 'b5', brush: 'green' }],
      },
      20: {
        narracion:
          '11.h6 golpea g7 buscando abrir la columna h o debilitar las casillas negras de tu rey.',
        realThreat: 'Amenaza 12.hxg7 rompiendo el enroque negro.',
        visualArrows: [{ from: 'h6', to: 'g7', brush: 'red' }],
        visualSquares: [{ square: 'h6', brush: 'yellow' }],
      },
      21: {
        narracion:
          '11...g6! Mantiene CERRADO el flanco de rey: sin columnas abiertas el ataque blanco pierde toda su velocidad mientras tu contrajuego en el ala de dama vuela.',
        visualArrows: [{ from: 'g6', to: 'f5', brush: 'green' }],
        visualSquares: [{ square: 'g6', brush: 'green' }],
        sidelines: [
          {
            id: 'fr-steinitz-avoid-gxh6',
            kind: 'trap_avoid',
            title: 'Nunca captures 11...gxh6?: abres las columnas g y h hacia tu propio rey',
            deviator: 'b',
            triggerSan: 'gxh6',
            replacesMainPly: true,
            verdict: 'mala',
            whyTempting:
              'Ganar el peón invasor de h6 parece natural, pero destroza el escudo de tu rey.',
            steps: [
              {
                san: 'O-O-O',
                explanation:
                  '12.O-O-O pone al rey blanco a salvo y deja las dos torres y la dama listas para invadir por g y h.',
                arrows: [{ from: 'h1', to: 'h6', brush: 'red' }],
                highlightSquares: [{ square: 'h6', brush: 'red' }],
              },
              {
                san: 'b4',
                explanation:
                  'Tu ataque llega tarde frente a un rey totalmente desnudo.',
                arrows: [{ from: 'b4', to: 'c3', brush: 'yellow' }],
                highlightSquares: [{ square: 'b4', brush: 'yellow' }],
              },
              {
                san: 'Na4',
                explanation:
                  'El blanco cierra el ala de dama y remata por la columna h abierta.',
                arrows: [{ from: 'h1', to: 'h6', brush: 'red' }],
                highlightSquares: [{ square: 'g7', brush: 'red' }],
              },
            ],
            memoryRule:
              'Ante h5-h6 contra tu enroque en la Francesa, cierra SIEMPRE con ...g6! y jamás captures ...gxh6?.',
          },
        ],
      },
      22: {
        narracion:
          '12.dxc5 intenta aliviar la presión central y despejar d4.',
        visualArrows: [{ from: 'e3', to: 'd4', brush: 'yellow' }],
        visualSquares: [{ square: 'c5', brush: 'yellow' }],
      },
      23: {
        narracion:
          '12...Tb8! Jugada fina de espera activa: activa tu torre en la columna b antes de recapturar en c5.',
        visualArrows: [{ from: 'b8', to: 'b2', brush: 'blue' }],
        visualSquares: [{ square: 'b8', brush: 'green' }],
      },
      24: {
        narracion:
          '13.a3 frena ...b4 momentáneamente.',
        visualArrows: [{ from: 'a3', to: 'b4', brush: 'yellow' }],
        visualSquares: [{ square: 'a3', brush: 'yellow' }],
      },
      25: {
        narracion:
          '13...Cxc5 recupera el peón con un caballo súper activo en c5 mirando a3, b3 y e4, listo para lanzar ...b4 y ...f6 en el medio juego.',
        visualArrows: [
          { from: 'c5', to: 'b3', brush: 'green' },
          { from: 'b5', to: 'b4', brush: 'blue' },
        ],
        visualSquares: [{ square: 'c5', brush: 'green' }],
      },
    },
    planVisuals: {
      structureZones: [
        { square: 'g6', tone: 'green' },
        { square: 'h6', tone: 'yellow' },
        { square: 'b4', tone: 'green' },
        { square: 'c5', tone: 'green' },
      ],
      structureHighlights: [
        { square: 'c5', brush: 'green' },
        { square: 'e5', brush: 'yellow' },
      ],
      structureArrows: [
        { from: 'b5', to: 'b4', brush: 'green' },
        { from: 'f7', to: 'f6', brush: 'blue' },
      ],
      whiteArrows: [
        { from: 'e1', to: 'c1', brush: 'yellow' },
        { from: 'f1', to: 'd3', brush: 'yellow' },
      ],
      whiteHighlights: [{ square: 'h6', brush: 'yellow' }],
      whiteZones: [{ square: 'g7', tone: 'yellow' }],
      blackArrows: [
        { from: 'b5', to: 'b4', brush: 'green' },
        { from: 'f7', to: 'f6', brush: 'blue' },
        { from: 'c5', to: 'e4', brush: 'green' },
      ],
      blackHighlights: [
        { square: 'c5', brush: 'green' },
        { square: 'b4', brush: 'green' },
      ],
      blackZones: [
        { square: 'b4', tone: 'green' },
        { square: 'c5', tone: 'green' },
      ],
      linkedPawnStructureLabel: 'Steinitz cerrada: flanco de rey sellado (...g6) y contragolpe ...b4',
      rememberSummary:
        'Contra la Steinitz golpea rápido con ...c5 y ...b5, cierra h6 siempre con ...g6! (nunca ...gxh6?) y apaga Ad3 con ...Cc5.',
    },
  },

  // =========================================================================
  // 9. VARIANTE MACCUTCHEON (fr-maccutcheon)
  // 1.e4 e6 2.d4 d5 3.Nc3 Nf6 4.Bg5 Bb4 5.e5 h6 6.Bd2 Bxc3 7.bxc3 Ne4 8.Qg4 g6 9.Be3 c5 10.Bd3 h5 11.Qf3 Nxc3 12.dxc5 Nc6 13.Qf4 d4
  // =========================================================================
  'fr-maccutcheon': {
    plies: {
      0: {
        narracion:
          '1.e4 abre la partida. En la MacCutcheon rehúyes defenderte pasivamente contra 4.Ag5 y contraatacas de inmediato con 4...Ab4!.',
        visualArrows: [{ from: 'e4', to: 'd5', brush: 'yellow' }],
        visualSquares: [{ square: 'e4', brush: 'yellow' }],
      },
      1: {
        narracion:
          '1...e6 anuncia la Defensa Francesa.',
        visualArrows: [{ from: 'd7', to: 'd5', brush: 'blue' }],
        visualSquares: [{ square: 'e6', brush: 'green' }],
      },
      2: {
        narracion:
          '2.d4 construye el centro clásico blanco de dos peones antes de responder a tu golpe ...d5.',
        visualArrows: [{ from: 'd4', to: 'e5', brush: 'yellow' }],
        visualSquares: [{ square: 'd4', brush: 'yellow' }],
      },
      3: {
        narracion:
          '2...d5 ataca el peón de e4 con respaldo de peón, obligando al blanco a definir el centro.',
        realThreat: 'Ataca el peón de e4.',
        visualArrows: [{ from: 'd5', to: 'e4', brush: 'red' }],
        visualSquares: [{ square: 'd5', brush: 'green' }],
      },
      4: {
        narracion:
          '3.Cc3 defiende el peón de e4 desarrollando una pieza y manteniendo viva la tensión central.',
        visualArrows: [{ from: 'c3', to: 'e4', brush: 'yellow' }],
        visualSquares: [{ square: 'c3', brush: 'yellow' }],
      },
      5: {
        narracion:
          '3...Cf6 ataca e4 entrando en la Clásica.',
        realThreat: 'Ataca e4.',
        visualArrows: [{ from: 'f6', to: 'e4', brush: 'red' }],
        visualSquares: [{ square: 'f6', brush: 'green' }],
      },
      6: {
        narracion:
          '4.Ag5 clava f6 buscando ganar espacio con e5.',
        visualArrows: [{ from: 'g5', to: 'f6', brush: 'red' }],
        visualSquares: [{ square: 'g5', brush: 'yellow' }],
      },
      7: {
        narracion:
          '4...Ab4! (Variante MacCutcheon) responde a la clavada con otra clavada: atacas c3, renuevas la presión sobre e4 y fuerzas un combate agudísimo.',
        realThreat: 'Clava c3 y renueva la amenaza 5...dxe4.',
        visualArrows: [{ from: 'b4', to: 'c3', brush: 'red' }],
        visualSquares: [{ square: 'b4', brush: 'green' }],
      },
      8: {
        narracion:
          '5.e5 ataca tu caballo clavado de f6 esperando ganar pieza.',
        realThreat: 'Ataca al caballo negro clavado en f6.',
        visualArrows: [{ from: 'e5', to: 'f6', brush: 'red' }],
        visualSquares: [{ square: 'e5', brush: 'yellow' }],
      },
      9: {
        narracion:
          '5...h6! Contragolpe táctico clave de la MacCutcheon: atacas al alfil clavador para obligarlo a decidir antes de mover tu caballo.',
        realThreat: 'Ataca al alfil blanco en g5.',
        visualArrows: [{ from: 'h6', to: 'g5', brush: 'red' }],
        visualSquares: [{ square: 'h6', brush: 'green' }],
      },
      10: {
        narracion:
          '6.Ad2 es la respuesta principal (desclava c3 y acepta doblar peones en c a cambio de actividad y pareja de alfiles).',
        visualArrows: [{ from: 'd2', to: 'c3', brush: 'yellow' }],
        visualSquares: [{ square: 'd2', brush: 'yellow' }],
        sidelines: [
          {
            id: 'fr-maccutcheon-trap-exf6',
            kind: 'trap_punish',
            title: 'Captura codiciosa 6.exf6?: 6...hxg5 deja atrapado al peón blanco',
            deviator: 'w',
            triggerSan: 'exf6',
            replacesMainPly: true,
            verdict: 'imprecisa',
            whyTempting:
              'Comer el caballo en f6 y luego g7 parece destruir el flanco de rey negro, pero en realidad abre la columna h y te da el centro.',
            steps: [
              {
                san: 'hxg5',
                explanation:
                  '6...hxg5! cobras el alfil y abres tu torre de h8 sobre el enroque enemigo.',
                arrows: [{ from: 'h8', to: 'h2', brush: 'green' }],
                highlightSquares: [{ square: 'g5', brush: 'green' }],
              },
              {
                san: 'fxg7',
                explanation:
                  'El blanco corona la ilusión capturando g7, pero ese peón está condenado a caer.',
                arrows: [{ from: 'h8', to: 'g8', brush: 'blue' }],
                highlightSquares: [{ square: 'g7', brush: 'yellow' }],
              },
              {
                san: 'Rg8',
                explanation:
                  '7...Tg8! rodea el peón de g7 para capturarlo gratis, conservando una excelente estructura central y la pareja de alfiles.',
                arrows: [{ from: 'g8', to: 'g7', brush: 'red' }],
                highlightSquares: [{ square: 'g7', brush: 'red' }],
              },
            ],
            memoryRule:
              'Si el blanco captura 6.exf6? en la MacCutcheon, responde 6...hxg5 y 7...Tg8! recogiendo el peón de g7 con ventaja.',
          },
        ],
      },
      11: {
        narracion:
          '6...Axc3 dobla los peones blancos en la columna c antes de saltar con tu caballo al centro.',
        visualArrows: [{ from: 'f6', to: 'e4', brush: 'blue' }],
        visualSquares: [{ square: 'c3', brush: 'green' }],
      },
      12: {
        narracion:
          '7.bxc3 recaptura dejando peones doblados blancos en c2/c3, que serán tu gran objetivo estructural.',
        visualArrows: [{ from: 'c3', to: 'd4', brush: 'yellow' }],
        visualSquares: [
          { square: 'c3', brush: 'yellow' },
          { square: 'c2', brush: 'red' },
        ],
      },
      13: {
        narracion:
          '7...Ce4! El caballo salta triunfante al corazón del tablero atacando el alfil de d2 y presionando c3.',
        realThreat: 'Ataca al alfil blanco en d2 y presiona c3.',
        visualArrows: [
          { from: 'e4', to: 'd2', brush: 'red' },
          { from: 'e4', to: 'c3', brush: 'red' },
        ],
        visualSquares: [{ square: 'e4', brush: 'green' }],
      },
      14: {
        narracion:
          '8.Dg4! es el golpe más peligroso: ataca el peón indefenso de g7 obligándote a debilitar el flanco de rey.',
        realThreat: 'Ataca g7 y amenaza entrar con 9.Dxg7.',
        visualArrows: [{ from: 'g4', to: 'g7', brush: 'red' }],
        visualSquares: [
          { square: 'g4', brush: 'yellow' },
          { square: 'g7', brush: 'red' },
        ],
        sidelines: [
          {
            id: 'fr-maccutcheon-trap-bd3',
            kind: 'trap_punish',
            title: 'Juego pasivo 8.Ad3?: elimina la pareja de alfiles y ataca con 9...c5',
            deviator: 'w',
            triggerSan: 'Bd3',
            replacesMainPly: true,
            verdict: 'imprecisa',
            whyTempting:
              'Desarrollar tranquilo permite que elimines al instante la única compensación blanca (la pareja de alfiles).',
            steps: [
              {
                san: 'Nxd2',
                explanation:
                  '8...Cxd2! elimina el alfil de casillas negras blanco sin haber debilitado nada en tu flanco de rey.',
                arrows: [{ from: 'd1', to: 'd2', brush: 'yellow' }],
                highlightSquares: [{ square: 'd2', brush: 'green' }],
              },
              {
                san: 'Qxd2',
                explanation:
                  'La dama retoma, pero ahora sus peones doblados en c2 y c3 carecen de compensación.',
                arrows: [{ from: 'c7', to: 'c5', brush: 'blue' }],
                highlightSquares: [{ square: 'c3', brush: 'red' }],
              },
              {
                san: 'c5',
                explanation:
                  '9...c5! golpea d4 y prepara ...Da5 y ...Cc6 con una posición comodísima y superior en el final.',
                arrows: [{ from: 'c5', to: 'd4', brush: 'red' }],
                highlightSquares: [{ square: 'c5', brush: 'green' }],
              },
            ],
            memoryRule:
              'Si el rival no juega 8.Dg4 y desarrolla tranquilo 8.Ad3?, come en d2 (...Cxd2!) y ataca su centro con ...c5.',
          },
        ],
      },
      15: {
        narracion:
          '8...g6! defiende g7 con sangre fría (nunca ...O-O? por Axh6!) y quita f5 a las piezas blancas.',
        visualArrows: [{ from: 'g6', to: 'f5', brush: 'green' }],
        visualSquares: [{ square: 'g6', brush: 'green' }],
        sidelines: [
          {
            id: 'fr-maccutcheon-avoid-oo',
            kind: 'trap_avoid',
            title: 'Trampa letal 8...O-O?: 9.Axh6! amenaza mate en g7',
            deviator: 'b',
            triggerSan: 'O-O',
            replacesMainPly: true,
            verdict: 'mala',
            whyTempting:
              'Defender g7 enrocando parece el sueño de cualquier jugador, pero el peón de h6 queda colgado y clavado.',
            steps: [
              {
                san: 'Bxh6',
                explanation:
                  '9.Axh6! captura h6 y amenaza 10.Dxg7# (mate) porque g7 está atacado dos veces.',
                arrows: [
                  { from: 'h6', to: 'g7', brush: 'red' },
                  { from: 'g4', to: 'g7', brush: 'red' },
                ],
                highlightSquares: [{ square: 'h6', brush: 'red' }],
              },
              {
                san: 'g6',
                explanation:
                  'Te ves obligado a jugar ...g6 de todas formas, pero ya con un peón menos y la torre de f8 atacada.',
                arrows: [{ from: 'h6', to: 'f8', brush: 'red' }],
                highlightSquares: [{ square: 'f8', brush: 'red' }],
              },
              {
                san: 'Bd3',
                explanation:
                  'El blanco tiene peón de más y un ataque aplastante sobre tu enroque destrozado.',
                arrows: [{ from: 'd3', to: 'e4', brush: 'red' }],
                highlightSquares: [{ square: 'g6', brush: 'red' }],
              },
            ],
            memoryRule:
              'Ante 8.Dg4 en la MacCutcheon, JAMÁS enroques (8...O-O?? permite 9.Axh6!): juega 8...g6!.',
          },
        ],
      },
      16: {
        narracion:
          '9.Ae3 retira el alfil defendiendo d4 y vigilando c5.',
        visualArrows: [{ from: 'e3', to: 'd4', brush: 'yellow' }],
        visualSquares: [{ square: 'e3', brush: 'yellow' }],
      },
      17: {
        narracion:
          '9...c5! Golpe clásico francés sobre la base d4 mientras tu caballo de e4 paraliza el centro blanco.',
        realThreat: 'Ataca el peón base blanco en d4.',
        visualArrows: [{ from: 'c5', to: 'd4', brush: 'red' }],
        visualSquares: [{ square: 'c5', brush: 'green' }],
      },
      18: {
        narracion:
          '10.Ad3 desarrolla atacando tu caballo avanzado de e4.',
        realThreat: 'Ataca al caballo negro en e4.',
        visualArrows: [{ from: 'd3', to: 'e4', brush: 'red' }],
        visualSquares: [{ square: 'd3', brush: 'yellow' }],
      },
      19: {
        narracion:
          '10...h5! brillante recurso intermedio: echas a la dama blanca antes de capturar en c3 para ganar un tiempo vital.',
        realThreat: 'Ataca a la dama blanca en g4.',
        visualArrows: [{ from: 'h5', to: 'g4', brush: 'red' }],
        visualSquares: [{ square: 'h5', brush: 'green' }],
      },
      20: {
        narracion:
          '11.Df3 aparta la dama atacando nuevamente el caballo de e4.',
        realThreat: 'Ataca al caballo negro en e4.',
        visualArrows: [{ from: 'f3', to: 'e4', brush: 'red' }],
        visualSquares: [{ square: 'f3', brush: 'yellow' }],
      },
      21: {
        narracion:
          '11...Cxc3! cobras el peón doblado de c3 aprovechando que tu caballo salta hacia el corazón del ala de dama rival.',
        visualArrows: [{ from: 'c3', to: 'e2', brush: 'green' }],
        visualSquares: [{ square: 'c3', brush: 'green' }],
      },
      22: {
        narracion:
          '12.dxc5 intenta abrir líneas y despejar d4 para el alfil de e3.',
        visualArrows: [{ from: 'e3', to: 'd4', brush: 'yellow' }],
        visualSquares: [{ square: 'c5', brush: 'yellow' }],
      },
      23: {
        narracion:
          '12...Cc6 desarrolla atacando e5 y preparando la ruptura demoledora ...d4.',
        visualArrows: [
          { from: 'c6', to: 'e5', brush: 'green' },
          { from: 'd5', to: 'd4', brush: 'blue' },
        ],
        visualSquares: [{ square: 'c6', brush: 'green' }],
      },
      24: {
        narracion:
          '13.Df4 intenta mantener el control de e5 y vigilar el flanco de rey.',
        visualArrows: [{ from: 'f4', to: 'd4', brush: 'yellow' }],
        visualSquares: [{ square: 'f4', brush: 'yellow' }],
      },
      25: {
        narracion:
          '13...d4! Empuje central brillante: ataca el alfil de e3, despeja la casilla d5 para tu dama o caballo y desata un caos táctico con excelentes opciones negras.',
        realThreat: 'Ataca al alfil blanco en e3.',
        visualArrows: [{ from: 'd4', to: 'e3', brush: 'red' }],
        visualSquares: [
          { square: 'd4', brush: 'green' },
          { square: 'e3', brush: 'red' },
        ],
      },
    },
    planVisuals: {
      structureZones: [
        { square: 'd4', tone: 'green' },
        { square: 'c3', tone: 'green' },
        { square: 'c5', tone: 'red' },
        { square: 'e5', tone: 'yellow' },
      ],
      structureHighlights: [
        { square: 'd4', brush: 'green' },
        { square: 'c3', brush: 'green' },
      ],
      structureArrows: [
        { from: 'd4', to: 'e3', brush: 'green' },
        { from: 'd8', to: 'd5', brush: 'blue' },
      ],
      whiteArrows: [
        { from: 'e3', to: 'd2', brush: 'yellow' },
        { from: 'g1', to: 'f3', brush: 'yellow' },
      ],
      whiteHighlights: [{ square: 'e5', brush: 'yellow' }],
      whiteZones: [{ square: 'f6', tone: 'yellow' }],
      blackArrows: [
        { from: 'd8', to: 'd5', brush: 'green' },
        { from: 'c6', to: 'e5', brush: 'blue' },
        { from: 'd4', to: 'e3', brush: 'red' },
      ],
      blackHighlights: [
        { square: 'd4', brush: 'green' },
        { square: 'e5', brush: 'red' },
      ],
      blackZones: [
        { square: 'd5', tone: 'green' },
        { square: 'e5', tone: 'red' },
      ],
      linkedPawnStructureLabel: 'MacCutcheon aguda: cuña ...d4 y caballo en c3 contra pareja de alfiles',
      rememberSummary:
        'En la MacCutcheon (4.Ag5 Ab4 5.e5 h6 6.Ad2 Axc3 7.bxc3 Ce4), ante 8.Dg4 responde 8...g6! (jamás ...O-O?? por Axh6!) y rompe con ...c5 y ...d4.',
    },
  },

  // =========================================================================
  // 10. VARIANTE WINAWER — LÍNEA PRINCIPAL (fr-winawer-main)
  // 1.e4 e6 2.d4 d5 3.Nc3 Bb4 4.e5 c5 5.a3 Bxc3+ 6.bxc3 Ne7 7.Qg4 O-O 8.Bd3 Nbc6 9.Qh5 Ng6 10.Nh3 Qc7 11.O-O c4 12.Bxg6 fxg6 13.Qg4 Qa5
  // =========================================================================
  'fr-winawer-main': {
    plies: {
      0: {
        narracion:
          '1.e4 abre el duelo más célebre de la Defensa Francesa: la Variante Winawer (estructura permanente contra pareja de alfiles y ataque).',
        visualArrows: [{ from: 'e4', to: 'd5', brush: 'yellow' }],
        visualSquares: [{ square: 'e4', brush: 'yellow' }],
      },
      1: {
        narracion:
          '1...e6 anuncia la Defensa Francesa.',
        visualArrows: [{ from: 'd7', to: 'd5', brush: 'blue' }],
        visualSquares: [{ square: 'e6', brush: 'green' }],
      },
      2: {
        narracion:
          '2.d4 construye el centro clásico blanco de dos peones antes de responder a tu golpe ...d5.',
        visualArrows: [{ from: 'd4', to: 'e5', brush: 'yellow' }],
        visualSquares: [{ square: 'd4', brush: 'yellow' }],
      },
      3: {
        narracion:
          '2...d5 ataca el peón de e4 con respaldo de peón, obligando al blanco a definir el centro.',
        realThreat: 'Ataca el peón de e4.',
        visualArrows: [{ from: 'd5', to: 'e4', brush: 'red' }],
        visualSquares: [{ square: 'd5', brush: 'green' }],
      },
      4: {
        narracion:
          '3.Cc3 defiende e4, invitando a la clavada Winawer.',
        visualArrows: [{ from: 'c3', to: 'e4', brush: 'yellow' }],
        visualSquares: [{ square: 'c3', brush: 'yellow' }],
      },
      5: {
        narracion:
          '3...Ab4! (Variante Winawer): clavas c3 contra el rey renovando la amenaza sobre e4 y te preparas para estropear los peones blancos de la columna c.',
        realThreat: 'Clava c3 y amenaza 4...dxe4 ganando el peón central.',
        visualArrows: [{ from: 'b4', to: 'c3', brush: 'red' }],
        visualSquares: [{ square: 'b4', brush: 'green' }],
      },
      6: {
        narracion:
          '4.e5 gana espacio cerrando el centro antes de preguntar al alfil.',
        visualArrows: [{ from: 'e5', to: 'f6', brush: 'yellow' }],
        visualSquares: [{ square: 'e5', brush: 'yellow' }],
      },
      7: {
        narracion:
          '4...c5! Golpe obligatorio inmediato a la base d4 de la cadena blanca.',
        realThreat: 'Ataca el peón base de d4.',
        visualArrows: [{ from: 'c5', to: 'd4', brush: 'red' }],
        visualSquares: [{ square: 'c5', brush: 'green' }],
      },
      8: {
        narracion:
          '5.a3 fuerza la gran decisión estructural de la Winawer.',
        realThreat: 'Ataca al alfil negro en b4.',
        visualArrows: [{ from: 'a3', to: 'b4', brush: 'red' }],
        visualSquares: [{ square: 'a3', brush: 'yellow' }],
      },
      9: {
        narracion:
          '5...Axc3+! Entregas tu alfil de casillas negras a cambio de dañar para siempre la estructura blanca del flanco de dama.',
        visualArrows: [{ from: 'c3', to: 'e1', brush: 'green' }],
        visualSquares: [{ square: 'c3', brush: 'green' }],
      },
      10: {
        narracion:
          '6.bxc3 deja al blanco con peones doblados en c2 y c3 (tus futuros objetivos), pero con pareja de alfiles y casillas oscuras débiles en tu campo.',
        visualArrows: [{ from: 'c3', to: 'd4', brush: 'yellow' }],
        visualSquares: [
          { square: 'c3', brush: 'red' },
          { square: 'c2', brush: 'red' },
        ],
      },
      11: {
        narracion:
          '6...Ce7 desarrolla el caballo hacia g6 o f5 (f6 está controlada por e5) para defender el flanco de rey o atacar d4.',
        visualArrows: [
          { from: 'e7', to: 'g6', brush: 'blue' },
          { from: 'e7', to: 'f5', brush: 'blue' },
        ],
        visualSquares: [{ square: 'e7', brush: 'green' }],
      },
      12: {
        narracion:
          '7.Dg4! El golpe estrella de la Winawer: la dama ataca de inmediato el peón de g7, huérfano desde que cambiaste tu alfil de casillas negras.',
        realThreat: 'Ataca el peón de g7.',
        visualArrows: [{ from: 'g4', to: 'g7', brush: 'red' }],
        visualSquares: [
          { square: 'g4', brush: 'yellow' },
          { square: 'g7', brush: 'red' },
        ],
      },
      13: {
        narracion:
          '7...O-O (Winawer posicional): defiendes g7 sin entrar en el caos de memoria del Peón Envenenado, confiando en tu escudo ...Cg6 y tu contrajuego sobre c3.',
        visualArrows: [{ from: 'e7', to: 'g6', brush: 'blue' }],
        visualSquares: [{ square: 'g8', brush: 'green' }],
        sidelines: [
          {
            id: 'fr-winawer-alt-poisoned-g7',
            kind: 'own_alt',
            title: 'Trampa 1: El Peón Envenenado (7...Dc7) y la celada 10.cxd4?? Dc3+!',
            deviator: 'b',
            triggerSan: 'Qc7',
            replacesMainPly: true,
            verdict: 'buena',
            whyTempting:
              'La línea clásica entrega g7 y h7 para demoler el centro con ...cxd4: si el blanco recaptura 10.cxd4?? en vez de 10.Ce2, pierde la torre de a1 tras 10...Dc3+!.',
            steps: [
              {
                san: 'Qxg7',
                explanation:
                  '8.Dxg7 acepta el primer peón y ataca tu torre de h8.',
                arrows: [{ from: 'g7', to: 'h8', brush: 'red' }],
                highlightSquares: [{ square: 'g7', brush: 'yellow' }],
              },
              {
                san: 'Rg8',
                explanation:
                  '8...Tg8 salva la torre ocupando la columna g y echando a la dama.',
                arrows: [{ from: 'g8', to: 'g7', brush: 'green' }],
                highlightSquares: [{ square: 'g8', brush: 'green' }],
              },
              {
                san: 'Qxh7',
                explanation:
                  '9.Dxh7 come el segundo peón, pero la dama blanca queda atrapada en una esquina.',
                arrows: [{ from: 'c5', to: 'd4', brush: 'blue' }],
                highlightSquares: [{ square: 'h7', brush: 'yellow' }],
              },
              {
                san: 'cxd4',
                explanation:
                  '9...cxd4! El golpe clave: si el blanco cae en 10.cxd4??, 10...Dc3+! 11.Ad2 Dxa1 gana la torre limpia (el blanco está obligado a jugar 10.Ce2).',
                arrows: [{ from: 'c7', to: 'c3', brush: 'red' }],
                highlightSquares: [{ square: 'a1', brush: 'red' }],
              },
            ],
            memoryRule:
              'En la Winawer del peón envenenado (7...Dc7 8.Dxg7 Tg8 9.Dxh7 cxd4), vigila siempre el error rival 10.cxd4?? que pierde la torre ante 10...Dc3+!.',
          },
        ],
      },
      14: {
        narracion:
          '8.Ad3 apunta directamente a h7 preparando 9.Dh5 con amenazas de mate.',
        realThreat: 'Prepara la batería Ad3 + Dh5 sobre h7.',
        visualArrows: [
          { from: 'd3', to: 'h7', brush: 'red' },
          { from: 'g4', to: 'h5', brush: 'red' },
        ],
        visualSquares: [{ square: 'd3', brush: 'yellow' }],
        sidelines: [
          {
            id: 'fr-winawer-trap-nf3',
            kind: 'trap_punish',
            title: 'Orden 8.Cf3: cierra el ataque con ...f5! y activa la torre por f6',
            deviator: 'w',
            triggerSan: 'Nf3',
            replacesMainPly: true,
            verdict: 'buena',
            whyTempting:
              'Sacar el caballo a f3 antes de Ad3 busca Cg5 y Dh5, pero te da tiempo para frenar todo con ...f5.',
            steps: [
              {
                san: 'Nbc6',
                explanation:
                  '8...Cbc6 presiona d4 y prepara ...f5 o ...Da5.',
                arrows: [{ from: 'c6', to: 'd4', brush: 'green' }],
                highlightSquares: [{ square: 'c6', brush: 'green' }],
              },
              {
                san: 'Bd3',
                explanation:
                  'Ahora el blanco amenaza Axh7+ y Cg5, así que llega el recurso defensivo estrella.',
                arrows: [{ from: 'd3', to: 'h7', brush: 'red' }],
                highlightSquares: [{ square: 'd3', brush: 'yellow' }],
              },
              {
                san: 'f5',
                explanation:
                  '9...f5! bloquea de golpe la diagonal b1-h7 y si 10.exf6 Txf6 tu torre entra a defender g6 y atacar f3.',
                arrows: [{ from: 'f5', to: 'g4', brush: 'red' }],
                highlightSquares: [{ square: 'f5', brush: 'green' }],
              },
            ],
            memoryRule:
              'Cuando el blanco monta Cf3 + Ad3 contra tu enroque en la Winawer, frena la diagonal con ...f5!.',
          },
        ],
      },
      15: {
        narracion:
          '8...Cbc6 desarrolla atacando d4 y vigilando e5 mientras dejas listo el escudo ...Cg6.',
        visualArrows: [{ from: 'c6', to: 'd4', brush: 'green' }],
        visualSquares: [{ square: 'c6', brush: 'green' }],
      },
      16: {
        narracion:
          '9.Dh5 amenaza mate en una jugada en h7 (Dxh7#).',
        realThreat: 'Amenaza mate inmediato 10.Dxh7#.',
        visualArrows: [
          { from: 'h5', to: 'h7', brush: 'red' },
          { from: 'd3', to: 'h7', brush: 'red' },
        ],
        visualSquares: [
          { square: 'h5', brush: 'yellow' },
          { square: 'h7', brush: 'red' },
        ],
      },
      17: {
        narracion:
          '9...Cg6! La defensa exacta: bloquea la diagonal del alfil de d3 hacia h7, presiona e5 y evita crear debilidades de peones en tu enroque.',
        visualArrows: [
          { from: 'g6', to: 'e5', brush: 'green' },
          { from: 'g6', to: 'f4', brush: 'blue' },
        ],
        visualSquares: [{ square: 'g6', brush: 'green' }],
        sidelines: [
          {
            id: 'fr-winawer-avoid-h6',
            kind: 'trap_avoid',
            title: 'Trampa mortal 9...h6?: invita al sacrificio demoledor 10.Axh6!',
            deviator: 'b',
            triggerSan: 'h6',
            replacesMainPly: true,
            verdict: 'mala',
            whyTempting:
              'Empujar ...h6 parece parar el mate de golpe, pero con el alfil de c1 mirando directo a h6 le regalas el sacrificio ganador.',
            steps: [
              {
                san: 'Bxh6',
                explanation:
                  '10.Axh6! destruye el escudo de tu rey porque tras ...gxh6 Dxh6 el mate en h7 es casi imparable.',
                arrows: [{ from: 'h6', to: 'g7', brush: 'red' }],
                highlightSquares: [{ square: 'h6', brush: 'red' }],
              },
              {
                san: 'gxh6',
                explanation:
                  'No hay buena opción: aceptar el alfil deja entrar a la dama blanca con furia.',
                arrows: [{ from: 'h5', to: 'h6', brush: 'red' }],
                highlightSquares: [{ square: 'h6', brush: 'red' }],
              },
              {
                san: 'Qxh6',
                explanation:
                  '11.Dxh6 amenaza Dh7# y Cg5/Cf3: el enroque negro está completamente destrozado.',
                arrows: [{ from: 'h6', to: 'h7', brush: 'red' }],
                highlightSquares: [{ square: 'h6', brush: 'red' }],
              },
            ],
            memoryRule:
              'Ante 9.Dh5 en la Winawer, defiende h7 SIEMPRE con 9...Cg6! (nunca con 9...h6? por 10.Axh6!).',
          },
        ],
      },
      18: {
        narracion:
          '10.Ch3 desarrolla evitando bloquear el peón f y preparando Cg5 atacando h7 otra vez.',
        visualArrows: [{ from: 'h3', to: 'g5', brush: 'red' }],
        visualSquares: [{ square: 'h3', brush: 'yellow' }],
      },
      19: {
        narracion:
          '10...Dc7 prepara contrajuego inmediato en el ala de dama (...c4, ...Da5) y defiende e5/h7 indirectamente.',
        visualArrows: [{ from: 'c5', to: 'c4', brush: 'blue' }],
        visualSquares: [{ square: 'c7', brush: 'green' }],
      },
      20: {
        narracion:
          '11.O-O pone a salvo al rey blanco y prepara f4-f5.',
        visualArrows: [{ from: 'f2', to: 'f4', brush: 'yellow' }],
        visualSquares: [{ square: 'g1', brush: 'yellow' }],
      },
      21: {
        narracion:
          '11...c4! Fija para siempre los peones doblados blancos en c2 y c3, echa al peligroso alfil de d3 y despeja la casilla a5 para tu dama.',
        realThreat: 'Ataca al alfil blanco en d3 y congela el ala de dama.',
        visualArrows: [
          { from: 'c4', to: 'd3', brush: 'red' },
          { from: 'c7', to: 'a5', brush: 'blue' },
        ],
        visualSquares: [{ square: 'c4', brush: 'green' }],
      },
      22: {
        narracion:
          '12.Axg6 elimina tu caballo defensor antes de retirarse.',
        visualArrows: [{ from: 'f7', to: 'g6', brush: 'blue' }],
        visualSquares: [{ square: 'g6', brush: 'yellow' }],
      },
      23: {
        narracion:
          '12...fxg6! Recaptura hacia el centro abriendo la columna f para tu torre y eliminando al peligroso alfil blanco de casillas claras.',
        visualArrows: [{ from: 'f8', to: 'f5', brush: 'blue' }],
        visualSquares: [{ square: 'g6', brush: 'green' }],
      },
      24: {
        narracion:
          '13.Dg4 retira la dama defendiendo f3 y mirando e6.',
        visualArrows: [{ from: 'g4', to: 'e6', brush: 'yellow' }],
        visualSquares: [{ square: 'g4', brush: 'yellow' }],
      },
      25: {
        narracion:
          '13...Da5! Ataca de inmediato el peón doblado de c3 y amenaza ...Dxc3. Has sobrevivido al ataque blanco en el ala de rey y ahora tu superioridad estructural manda.',
        realThreat: 'Ataca el peón débil de c3.',
        visualArrows: [{ from: 'a5', to: 'c3', brush: 'red' }],
        visualSquares: [
          { square: 'a5', brush: 'green' },
          { square: 'c3', brush: 'red' },
        ],
      },
    },
    planVisuals: {
      structureZones: [
        { square: 'c3', tone: 'red' },
        { square: 'c2', tone: 'red' },
        { square: 'c4', tone: 'green' },
        { square: 'f5', tone: 'blue' },
      ],
      structureHighlights: [
        { square: 'a5', brush: 'green' },
        { square: 'c3', brush: 'red' },
      ],
      structureArrows: [
        { from: 'a5', to: 'c3', brush: 'green' },
        { from: 'f8', to: 'f5', brush: 'blue' },
      ],
      whiteArrows: [
        { from: 'c1', to: 'd2', brush: 'yellow' },
        { from: 'h3', to: 'g5', brush: 'yellow' },
      ],
      whiteHighlights: [{ square: 'e6', brush: 'yellow' }],
      whiteZones: [{ square: 'g5', tone: 'yellow' }],
      blackArrows: [
        { from: 'a5', to: 'c3', brush: 'green' },
        { from: 'c8', to: 'd7', brush: 'blue' },
        { from: 'f8', to: 'f5', brush: 'green' },
      ],
      blackHighlights: [
        { square: 'c3', brush: 'red' },
        { square: 'c4', brush: 'green' },
      ],
      blackZones: [
        { square: 'c3', tone: 'red' },
        { square: 'c2', tone: 'red' },
      ],
      linkedPawnStructureLabel: 'Winawer consolidada: presión sobre c3/c2 y columna f abierta',
      rememberSummary:
        'En la Winawer dobla sus peones con ...Axc3+, defiende 9.Dh5 con 9...Cg6! (jamás ...h6? por Axh6!), fija c3 con ...c4 y ataca con ...Da5.',
    },
  },
};
