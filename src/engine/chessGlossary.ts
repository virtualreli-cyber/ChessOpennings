export interface GlossaryTerm {
  key: string;
  label: string;
  patterns: RegExp[];
  plainExplanation: string;
}

/**
 * Amateur-friendly Spanish chess glossary.
 * Automatically surfaces tappable "¿Qué significa...?" chips below any lesson or opening
 * explanation whenever technical chess concepts appear, ensuring NOTHING is taken for granted.
 */
export const CHESS_GLOSSARY: GlossaryTerm[] = [
  {
    key: 'clavada',
    label: 'Clavada',
    patterns: [/\bclavad[ao]s?\b/i, /\bclava(?:ndo|r)?\b/i],
    plainExplanation:
      'Una pieza queda "inmovilizada" porque si se aparta deja al descubierto detrás una pieza más valiosa (como tu dama o tu propio rey).',
  },
  {
    key: 'enfilada',
    label: 'Enfilada',
    patterns: [/\benfilad[ao]s?\b/i, /\benfila\b/i],
    plainExplanation:
      'Es lo opuesto a la clavada: atacas primero a una pieza muy valiosa (como el rey o la dama) y, cuando se aparta obligada, capturas la pieza que había detrás.',
  },
  {
    key: 'horquilla',
    label: 'Horquilla (ataque doble)',
    patterns: [/\bhorquillas?\b/i, /\bataque doble\b/i],
    plainExplanation:
      'Una sola pieza tuya ataca a dos piezas rivales al mismo tiempo. Como el rival solo puede salvar una por turno, ganas la otra.',
  },
  {
    key: 'descubierta',
    label: 'Ataque a la descubierta',
    patterns: [/\bdescubiert[ao]s?\b/i],
    plainExplanation:
      'Mueves una pieza que estaba tapando a otra tuya (torre, alfil o dama); al apartarse, destapa un ataque sorpresa de la pieza de atrás.',
  },
  {
    key: 'fianchetto',
    label: 'Fianchetto',
    patterns: [/\bfianchetto\b/i, /\bfianchetta\b/i],
    plainExplanation:
      'Colocar un alfil en una casilla lateral protegida (g2/b2 para Blancas, g7/b7 para Negras) para disparar a lo largo de toda la diagonal más larga del tablero.',
  },
  {
    key: 'gambito',
    label: 'Gambito',
    patterns: [/\bgambitos?\b/i, /\bcontragambito\b/i],
    plainExplanation:
      'Ofrecer voluntariamente un peón (o pieza) en la apertura a cambio de sacar tus piezas mucho más rápido, abrir líneas o atacar al rey rival.',
  },
  {
    key: 'profilaxis',
    label: 'Jugada preventiva (profilaxis)',
    patterns: [/\bprofilaxis\b/i, /\bprofil[áa]ctic[ao]s?\b/i],
    plainExplanation:
      'Una jugada tranquila que sirve para frenar el plan del rival antes de que lo ejecute (por ejemplo, evitar que su caballo o alfil entre en una casilla molesta).',
  },
  {
    key: 'columna-abierta',
    label: 'Columna abierta / semiabierta',
    patterns: [/\bcolumnas?\s+(?:semi)?abiertas?\b/i],
    plainExplanation:
      'Columna abierta: una fila vertical sin ningún peón, autopista perfecta para las torres. Semiabierta: no tiene peones tuyos, solo del rival (buena para atacarlo).',
  },
  {
    key: 'puesto-avanzado',
    label: 'Puesto avanzado',
    patterns: [/\bpuestos?\s+avanzados?\b/i],
    plainExplanation:
      'Una casilla segura dentro del campo enemigo (protegida por un peón tuyo) desde donde ningún peón rival puede expulsar a tu caballo.',
  },
  {
    key: 'peon-aislado',
    label: 'Peón aislado',
    patterns: [/\bpe[oó]n(?:es)?\s+(?:de\s+dama\s+)?aislados?\b/i, /\biqp\b/i],
    plainExplanation:
      'Un peón que no tiene peones amigos en las columnas de al lado que lo protejan. Da casillas activas en el medio juego, pero puede ser un blanco fácil en el final.',
  },
  {
    key: 'peon-doblado',
    label: 'Peones doblados',
    patterns: [/\bpeones?\s+doblados?\b/i],
    plainExplanation:
      'Dos peones del mismo color en la misma columna vertical. Como se estorban entre sí y no pueden defenderse mutuamente, suelen ser más difíciles de proteger.',
  },
  {
    key: 'peon-retrasado',
    label: 'Peón retrasado',
    patterns: [/\bpe[oó]n(?:es)?\s+retrasados?\b/i],
    plainExplanation:
      'Un peón que se ha quedado atrás respecto a sus compañeros y no puede avanzar sin ser capturado. La casilla justo delante de él suele ser un gran hueco para el rival.',
  },
  {
    key: 'peon-pasado',
    label: 'Peón pasado',
    patterns: [/\bpe[oó]n(?:es)?\s+pasados?\b/i],
    plainExplanation:
      'Un peón que ya no tiene ningún peón rival delante ni en las columnas vecinas que le impida correr hasta el final para convertirse en Dama.',
  },
  {
    key: 'pareja-alfiles',
    label: 'Pareja de alfiles',
    patterns: [/\bpareja\s+de\s+alfiles\b/i],
    plainExplanation:
      'Conservar tus dos alfiles (el de casillas blancas y el de negras). Juntos cubren todo el tablero y son muy fuertes en posiciones abiertas.',
  },
  {
    key: 'zugzwang',
    label: 'Zugzwang',
    patterns: [/\bzugzwang\b/i],
    plainExplanation:
      'Situación (muy típica en finales) en la que cualquier jugada legal que haga un jugador empeora su posición: preferiría "pasar turno", pero en ajedrez es obligatorio mover.',
  },
  {
    key: 'oposicion',
    label: 'Oposición',
    patterns: [/\boposici[oó]n\b/i],
    plainExplanation:
      'En finales de peones, colocar tu rey justo frente al rey rival (con 1 casilla en medio) para impedirle pasar y obligarlo a ceder el paso al tuyo.',
  },
  {
    key: 'triangulacion',
    label: 'Triangulación',
    patterns: [/\btriangulaci[oó]n\b/i, /\btriangular\b/i],
    plainExplanation:
      'Dar un pequeño rodeo en triángulo con tu rey para volver a la misma casilla habiendo perdido un turno a propósito, dejando así al rival obligado a mover.',
  },
  {
    key: 'jugada-intermedia',
    label: 'Jugada intermedia',
    patterns: [/\bjugada\s+intermedia\b/i, /\bzwischenzug\b/i],
    plainExplanation:
      'En lugar de hacer la recaptura obvia al instante, intercalas primero una jugada fuerte (normalmente un jaque o una amenaza grave) para ganar ventaja antes de recapturar.',
  },
  {
    key: 'ruptura',
    label: 'Ruptura de peones',
    patterns: [/\brupturas?\b/i],
    plainExplanation:
      'Avanzar un peón para chocar contra la cadena de peones del rival, abrir líneas cerradas y dar vida a tus torres y alfiles.',
  },
  {
    key: 'calidad',
    label: 'Ganar / sacrificar la calidad',
    patterns: [/\bla\s+calidad\b/i, /\bsacrificio\s+de\s+calidad\b/i],
    plainExplanation:
      'Intercambiar una torre (5 puntos) por un caballo o un alfil (3 puntos). Quien se queda con la torre "gana la calidad" (+2 puntos de ventaja material).',
  },
  {
    key: 'bateria',
    label: 'Batería',
    patterns: [/\bbater[ií]as?\b/i],
    plainExplanation:
      'Alinear dos piezas tuyas en la misma columna, fila o diagonal (por ejemplo Dama + Alfil o dos Torres) para multiplicar la fuerza del ataque sobre un mismo punto.',
  },
  {
    key: 'ahogado',
    label: 'Rey ahogado (tablas)',
    patterns: [/\bahogad[ao]\b/i],
    plainExplanation:
      'Cuando al jugador que le toca mover NO está en jaque pero no tiene ninguna jugada legal. ¡La partida acaba en empate inmediato aunque vayas ganando por mucho!',
  },
  {
    key: 'fortaleza',
    label: 'Fortaleza',
    patterns: [/\bfortalezas?\b/i],
    plainExplanation:
      'Una barrera defensiva impenetrable en el final: aunque tengas menos material, tus piezas bloquean todas las entradas y el rival no puede ganar.',
  },
  {
    key: 'minorias',
    label: 'Ataque de minorías',
    patterns: [/\bminor[ií]as\b/i],
    plainExplanation:
      'Avanzar tus pocos peones en un lado del tablero (por ejemplo 2 contra 3) para provocar cambios y dejar al rival con un peón débil fácil de atacar.',
  },
  {
    key: 'lucena',
    label: 'Posición de Lucena (el puente)',
    patterns: [/\blucena\b/i, /\bel\s+puente\b/i],
    plainExplanation:
      'El método ganador más importante de finales de torres: subes tu torre a la 4.ª fila para construir un "escudo" que corta los jaques enemigos y permite coronar el peón.',
  },
  {
    key: 'philidor',
    label: 'Defensa Philidor',
    patterns: [/\bphilidor\b/i],
    plainExplanation:
      'El método defensivo más importante de finales de torres: mantienes tu torre en la 3.ª fila frenando al rey rival y, en cuanto avance el peón, pasas a dar jaques por detrás para empatar.',
  },
  {
    key: 'islas-peones',
    label: 'Islas de peones',
    patterns: [/\bislas?\s+de\s+peones\b/i],
    plainExplanation:
      'Grupos de peones amigos separados por columnas vacías. Cuantas menos islas tengas (1 o 2), más fácil es defender tus peones; si tienes 3 o 4 islas, habrá muchos blancos sueltos.',
  },
  {
    key: 'peones-colgantes',
    label: 'Peones colgantes',
    patterns: [/\bpeones?\s+colgantes?\b/i],
    plainExplanation:
      'Dos peones juntos en columnas vecinas (normalmente c y d) sin peones amigos a los lados que los protejan. Son fuertes si avanzan juntos, pero frágiles si el rival los bloquea.',
  },
  {
    key: 'cadena-peones',
    label: 'Cadena de peones',
    patterns: [/\bcadenas?\s+de\s+peones\b/i, /\bbase\s+de\s+la\s+cadena\b/i],
    plainExplanation:
      'Fila diagonal de peones donde cada peón protege al de delante. El peón de más atrás se llama "la base": como nadie lo protege con otro peón, suele ser el objetivo principal.',
  },
  {
    key: 'maroczy',
    label: 'Anillo de Maróczy',
    patterns: [/\bmar[oó]czy\b/i],
    plainExplanation:
      'Colocar peones blancos en c4 y e4 para controlar como una tenaza la casilla d5, quitando espacio a las piezas negras en la Defensa Siciliana.',
  },
  {
    key: 'carlsbad',
    label: 'Estructura Carlsbad',
    patterns: [/\bcarlsbad\b/i],
    plainExplanation:
      'Estructura clásica con peones blancos en d4-e3 frente a negros en d5-c6-e6: las Blancas atacan en el flanco de dama con b4-b5 y las Negras buscan contrajuego en el flanco de rey.',
  },
  {
    key: 'mayoria-peones',
    label: 'Mayoría de peones',
    patterns: [/\bmayor[ií]a\s+de\s+peones\b/i, /\bmayor[ií]a\s+en\s+el\s+flanco\b/i],
    plainExplanation:
      'Tener más peones que el rival en un lado del tablero (por ejemplo 3 contra 2). Empujándolos bien puedes crear un peón pasado que decida el final.',
  },
];

/**
 * Extracts up to `maxTerms` glossary definitions for any chess jargon appearing in `text`.
 */
export function findGlossaryTermsInText(text: string, maxTerms = 4): GlossaryTerm[] {
  if (!text) return [];
  const matched: GlossaryTerm[] = [];
  for (const term of CHESS_GLOSSARY) {
    if (term.patterns.some((rx) => rx.test(text))) {
      matched.push(term);
      if (matched.length >= maxTerms) break;
    }
  }
  return matched;
}
