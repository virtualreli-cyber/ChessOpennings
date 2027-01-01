import { ALL_OPENING_LINES, ALL_REPERTOIRES } from '../data/openings/repertoires';
import { computeEffectiveMastery } from './srsEngine';
import type {
  AnalyzedGameRecord,
  ChunkProgress,
  GamePlatform,
  ImportedGameRecord,
  OpeningLine,
  OpeningRepertoire,
  PieceColor,
} from '../types/chess';

export type DiagnosticScope = 'combined' | GamePlatform;

export interface OpeningLineStat {
  key: string;
  familyKey: string;
  familyLabel: string;
  lineLabel: string;
  eco: string;
  userColor: PieceColor;
  games: number;
  wins: number;
  draws: number;
  losses: number;
  scorePct: number; // (wins + 0.5*draws) / games * 100
  winPct: number;
  avgAccuracy: number | null;
  matchedRepertoireId: string | null;
  matchedLineId: string | null;
  isOpponentDriven: boolean;
  appMasteryOutOf10: number | null;
  /** Sample move sequence (space-separated SAN) from real games for saving as a custom line */
  sampleOpeningMovesSan?: string;
}

export interface OpeningFamilyStat {
  key: string;
  label: string;
  ecoSample: string;
  userColor: PieceColor;
  games: number;
  wins: number;
  draws: number;
  losses: number;
  scorePct: number;
  winPct: number;
  avgAccuracy: number | null;
  matchedRepertoireId: string | null;
  isOpponentDriven: boolean;
  appMasteryOutOf10: number | null;
  /** Higher = more urgent (least known / most lost -> best known / most won) */
  priorityScore: number;
  priorityTier: 'urgent' | 'improve' | 'solid';
  subLines: OpeningLineStat[];
}

export type RecommendationKind = 'fix_hole' | 'reinforce' | 'learn_from_zero';

export interface OpeningRecommendation {
  id: string;
  kind: RecommendationKind;
  priorityScore: number;
  title: string;
  subtitle: string;
  reason: string;
  userColor: PieceColor;
  eco: string;
  gamesPlayed: number;
  scorePct: number | null;
  matchedRepertoireId: string | null;
  matchedLineId: string | null;
  requestLabel: string;
  requestType: 'apertura' | 'linea';
}

export interface MyGameReport {
  scope: DiagnosticScope;
  colorFilter: 'all' | PieceColor;
  totalGames: number;
  wins: number;
  draws: number;
  losses: number;
  scorePct: number;
  winPct: number;
  drawPct: number;
  lossPct: number;
  avgAccuracy: number | null;
  analyzedGamesCount: number;
  distinctOpeningsCount: number;
  families: OpeningFamilyStat[];
  allLines: OpeningLineStat[];
  /** All opening families ordered from least known / most lost -> most known / most won */
  prioritizedOpenings: OpeningFamilyStat[];
  bestOpenings: OpeningFamilyStat[];
  worstOpenings: OpeningFamilyStat[];
  mostPlayed: OpeningFamilyStat[];
  leastPlayed: OpeningFamilyStat[];
  opponentChallenges: OpeningFamilyStat[];
  bestLines: OpeningLineStat[];
  worstLines: OpeningLineStat[];
  recommendations: OpeningRecommendation[];
}

interface CanonicalOpeningRule {
  key: string;
  label: string;
  repertoireId?: string;
  /** Who typically chooses this opening ('w' = White picks it, 'b' = Black picks it) */
  chosenBy: PieceColor;
  matchPatterns: RegExp[];
  ecoPrefixes?: string[];
}

const CANONICAL_OPENINGS: CanonicalOpeningRule[] = [
  {
    key: 'italian',
    label: 'Apertura Italiana',
    repertoireId: 'italian',
    chosenBy: 'w',
    matchPatterns: [/italian/i, /giuoco/i, /evans gambit/i, /two knights/i, /hungarian defense/i, /fried liver/i, /italiana/i],
    ecoPrefixes: ['C50', 'C51', 'C52', 'C53', 'C54', 'C55', 'C56', 'C57', 'C58', 'C59'],
  },
  {
    key: 'spanish',
    label: 'Apertura Española (Ruy López)',
    repertoireId: 'spanish',
    chosenBy: 'w',
    matchPatterns: [/ruy lopez/i, /spanish/i, /española/i, /berlin defense/i, /marshall attack/i, /morphy defense/i],
    ecoPrefixes: ['C6', 'C7', 'C8', 'C9'],
  },
  {
    key: 'london',
    label: 'Sistema Londres',
    repertoireId: 'london',
    chosenBy: 'w',
    matchPatterns: [/london/i, /londres/i, /jobava/i],
  },
  {
    key: 'caro-kann',
    label: 'Defensa Caro-Kann',
    repertoireId: 'caro-kann',
    chosenBy: 'b',
    matchPatterns: [/caro[\s-]?kann/i],
    ecoPrefixes: ['B10', 'B11', 'B12', 'B13', 'B14', 'B15', 'B16', 'B17', 'B18', 'B19'],
  },
  {
    key: 'sicilian',
    label: 'Defensa Siciliana',
    repertoireId: 'sicilian',
    chosenBy: 'b',
    matchPatterns: [/sicilian/i, /siciliana/i, /najdorf/i, /alapin/i, /rossolimo/i, /sveshnikov/i, /taimanov/i],
    ecoPrefixes: ['B2', 'B3', 'B4', 'B5', 'B6', 'B7', 'B8', 'B9'],
  },
  {
    key: 'french',
    label: 'Defensa Francesa',
    repertoireId: 'french',
    chosenBy: 'b',
    matchPatterns: [/french/i, /francesa/i, /winawer/i, /tarrasch.*french/i],
    ecoPrefixes: ['C0', 'C1'],
  },
  {
    key: 'queens-gambit',
    label: 'Gambito de Dama',
    repertoireId: 'queens-gambit',
    chosenBy: 'w',
    matchPatterns: [/queen'?s gambit/i, /gambito de dama/i],
    ecoPrefixes: ['D06', 'D2', 'D3', 'D4', 'D5', 'D6'],
  },
  {
    key: 'slav',
    label: 'Defensa Eslava',
    repertoireId: 'slav',
    chosenBy: 'b',
    matchPatterns: [/slav/i, /eslava/i],
    ecoPrefixes: ['D1'],
  },
  {
    key: 'scandinavian',
    label: 'Defensa Escandinava',
    repertoireId: 'scandinavian',
    chosenBy: 'b',
    matchPatterns: [/scandinavian/i, /escandinava/i, /center counter/i],
    ecoPrefixes: ['B01'],
  },
  {
    key: 'scotch',
    label: 'Apertura Escocesa',
    repertoireId: 'scotch',
    chosenBy: 'w',
    matchPatterns: [/scotch/i, /escocesa/i],
    ecoPrefixes: ['C44', 'C45'],
  },
  {
    key: 'kings-indian',
    label: 'Defensa India de Rey',
    repertoireId: 'kings-indian',
    chosenBy: 'b',
    matchPatterns: [/king'?s indian defense/i, /india de rey/i],
    ecoPrefixes: ['E6', 'E7', 'E8', 'E9'],
  },
  {
    key: 'nimzo-indian',
    label: 'Defensa Nimzoindia',
    repertoireId: 'nimzo-indian',
    chosenBy: 'b',
    matchPatterns: [/nimzo[\s-]?indian/i, /nimzoindia/i],
    ecoPrefixes: ['E2', 'E3', 'E4', 'E5'],
  },
  {
    key: 'english',
    label: 'Apertura Inglesa',
    repertoireId: 'english',
    chosenBy: 'w',
    matchPatterns: [/english opening/i, /inglesa/i],
    ecoPrefixes: ['A1', 'A2', 'A3'],
  },
  {
    key: 'petrov',
    label: 'Defensa Petrov (Rusa)',
    repertoireId: 'petrov',
    chosenBy: 'b',
    matchPatterns: [/petrov/i, /petroff/i, /russian game/i],
    ecoPrefixes: ['C42', 'C43'],
  },
  {
    key: 'vienna',
    label: 'Apertura Vienesa',
    repertoireId: 'vienna',
    chosenBy: 'w',
    matchPatterns: [/vienna/i, /vienesa/i],
    ecoPrefixes: ['C25', 'C26', 'C27', 'C28', 'C29'],
  },
  {
    key: 'pirc',
    label: 'Defensa Pirc',
    repertoireId: 'pirc',
    chosenBy: 'b',
    matchPatterns: [/pirc/i],
    ecoPrefixes: ['B07', 'B08', 'B09'],
  },
  {
    key: 'modern',
    label: 'Defensa Moderna',
    chosenBy: 'b',
    matchPatterns: [/modern defense/i, /robatsch/i, /defensa moderna/i],
    ecoPrefixes: ['B06'],
  },
  {
    key: 'philidor',
    label: 'Defensa Philidor',
    chosenBy: 'b',
    matchPatterns: [/philidor/i],
    ecoPrefixes: ['C41'],
  },
  {
    key: 'four-knights',
    label: 'Apertura de los Cuatro Caballos',
    repertoireId: 'four-knights',
    chosenBy: 'w',
    matchPatterns: [/four knights/i, /cuatro caballos/i],
    ecoPrefixes: ['C46', 'C47', 'C48', 'C49'],
  },
  {
    key: 'kings-gambit',
    label: 'Gambito de Rey',
    repertoireId: 'kings-gambit',
    chosenBy: 'w',
    matchPatterns: [/king'?s gambit/i, /gambito de rey/i],
    ecoPrefixes: ['C3'],
  },
  {
    key: 'catalan',
    label: 'Apertura Catalana',
    repertoireId: 'catalan',
    chosenBy: 'w',
    matchPatterns: [/catalan/i, /catalana/i],
    ecoPrefixes: ['E01', 'E02', 'E03', 'E04', 'E05', 'E06', 'E07', 'E08', 'E09'],
  },
  {
    key: 'alekhine',
    label: 'Defensa Alekhine',
    repertoireId: 'alekhine',
    chosenBy: 'b',
    matchPatterns: [/alekhine/i],
    ecoPrefixes: ['B02', 'B03', 'B04', 'B05'],
  },
  {
    key: 'dutch',
    label: 'Defensa Holandesa',
    repertoireId: 'dutch',
    chosenBy: 'b',
    matchPatterns: [/dutch/i, /holandesa/i],
    ecoPrefixes: ['A8', 'A9'],
  },
  {
    key: 'grunfeld',
    label: 'Defensa Grünfeld',
    repertoireId: 'grunfeld',
    chosenBy: 'b',
    matchPatterns: [/gr[uü]nfeld/i],
    ecoPrefixes: ['D7', 'D8', 'D9'],
  },
  {
    key: 'reti',
    label: 'Apertura Reti',
    repertoireId: 'reti',
    chosenBy: 'w',
    matchPatterns: [/r[eé]ti/i, /zukertort/i],
    ecoPrefixes: ['A04', 'A05', 'A06', 'A07', 'A08', 'A09'],
  },
  {
    key: 'trompowsky',
    label: 'Ataque Trompowsky',
    repertoireId: 'trompowsky',
    chosenBy: 'w',
    matchPatterns: [/trompowsky/i],
    ecoPrefixes: ['A45'],
  },
  {
    key: 'bishop-opening',
    label: 'Apertura del Alfil',
    repertoireId: 'bishop-opening',
    chosenBy: 'w',
    matchPatterns: [/bishop'?s opening/i, /apertura del alfil/i],
    ecoPrefixes: ['C23', 'C24'],
  },
  {
    key: 'bird',
    label: 'Apertura Bird',
    repertoireId: 'bird',
    chosenBy: 'w',
    matchPatterns: [/bird/i, /from'?s gambit/i, /gambito from/i],
    ecoPrefixes: ['A02', 'A03'],
  },
  {
    key: 'colle',
    label: 'Sistema Colle',
    repertoireId: 'colle',
    chosenBy: 'w',
    matchPatterns: [/colle/i],
    ecoPrefixes: ['D04', 'D05'],
  },
  {
    key: 'larsen',
    label: 'Apertura Larsen (Nimzo-Larsen)',
    repertoireId: 'larsen',
    chosenBy: 'w',
    matchPatterns: [/larsen/i, /nimzowitsch[\s-]?larsen/i],
    ecoPrefixes: ['A01'],
  },
  {
    key: 'kings-indian-attack',
    label: 'Ataque de Rey Indio',
    repertoireId: 'kings-indian-attack',
    chosenBy: 'w',
    matchPatterns: [/king'?s indian attack/i, /ataque de rey indio/i],
    ecoPrefixes: ['A07', 'A08'],
  },
  {
    key: 'queens-indian',
    label: 'Defensa India de Dama',
    repertoireId: 'queens-indian',
    chosenBy: 'b',
    matchPatterns: [/queen'?s indian/i, /india de dama/i],
    ecoPrefixes: ['E12', 'E13', 'E14', 'E15', 'E16', 'E17', 'E18', 'E19'],
  },
  {
    key: 'modern',
    label: 'Defensa Moderna',
    repertoireId: 'modern',
    chosenBy: 'b',
    matchPatterns: [/modern defense/i, /defensa moderna/i, /robatsch/i],
    ecoPrefixes: ['B06'],
  },
  {
    key: 'queens-pawn',
    label: 'Peón de Dama (1.d4)',
    chosenBy: 'w',
    matchPatterns: [/queen'?s pawn/i, /peón de dama/i, /torre attack/i],
    ecoPrefixes: ['D00', 'D02', 'D03', 'A46'],
  },
  {
    key: 'benoni',
    label: 'Defensa Benoni Moderna',
    repertoireId: 'benoni',
    chosenBy: 'b',
    matchPatterns: [/benoni/i, /benko/i],
    ecoPrefixes: ['A43', 'A44', 'A56', 'A57', 'A58', 'A59', 'A6', 'A7'],
  },
];

function stripMoveAnnotations(san: string): string {
  return san.replace(/[+#!?]+$/g, '');
}

/**
 * Matches a game's SAN opening sequence against our 60 implemented lines to find
 * the exact deepest theory match (minimum 4 matching plies, same player color).
 */
export function matchGameToAppLine(
  openingMovesSan: string | undefined,
  userColor: PieceColor,
): { line: OpeningLine; matchedPlies: number } | null {
  if (!openingMovesSan) return null;
  const tokens = openingMovesSan
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .map(stripMoveAnnotations);
  if (tokens.length < 4) return null;

  let best: { line: OpeningLine; matchedPlies: number } | null = null;

  for (const line of ALL_OPENING_LINES) {
    if (line.color !== userColor) continue;
    const maxLen = Math.min(tokens.length, line.plies.length);
    let matched = 0;
    for (let i = 0; i < maxLen; i++) {
      if (tokens[i] === stripMoveAnnotations(line.plies[i].san)) {
        matched += 1;
      } else {
        break;
      }
    }
    if (matched >= 4 && (!best || matched > best.matchedPlies)) {
      best = { line, matchedPlies: matched };
    }
  }

  return best;
}

/**
 * Classifies any game from Lichess or Chess.com into a canonical Spanish Opening Family
 * AND specific sub-line, plus detects whether it maps directly to our app's implemented repertoire.
 */
export function classifyGameOpening(game: ImportedGameRecord): {
  familyKey: string;
  familyLabel: string;
  lineKey: string;
  lineLabel: string;
  matchedRepertoireId: string | null;
  matchedLineId: string | null;
  isOpponentDriven: boolean;
} {
  // 1. Try exact move-sequence match against our implemented 60 lines first!
  const exactLine = matchGameToAppLine(game.openingMovesSan, game.userColor);
  if (exactLine) {
    const rep = ALL_REPERTOIRES.find((r) => r.id === exactLine.line.repertoireId);
    const familyKey = exactLine.line.repertoireId;
    const familyLabel = rep?.name ?? exactLine.line.repertoireId;
    return {
      familyKey,
      familyLabel,
      lineKey: `app:${exactLine.line.id}`,
      lineLabel: exactLine.line.shortName,
      matchedRepertoireId: exactLine.line.repertoireId,
      matchedLineId: exactLine.line.id,
      isOpponentDriven: false,
    };
  }

  // 2. Match canonical family by name patterns first, then ECO prefix
  const rawName = (game.openingName || '').trim();
  const eco = (game.openingEco || '').trim().toUpperCase();

  let matchedRule: CanonicalOpeningRule | null = null;
  for (const rule of CANONICAL_OPENINGS) {
    if (rule.matchPatterns.some((rx) => rx.test(rawName))) {
      matchedRule = rule;
      break;
    }
  }
  if (!matchedRule && eco) {
    for (const rule of CANONICAL_OPENINGS) {
      if (rule.ecoPrefixes?.some((pref) => eco.startsWith(pref))) {
        matchedRule = rule;
        break;
      }
    }
  }

  const familyKey = matchedRule
    ? matchedRule.key
    : `other:${(rawName.split(':')[0] || eco || 'sin-clasificar').toLowerCase().slice(0, 36)}`;
  const familyLabel = matchedRule
    ? matchedRule.label
    : rawName.split(':')[0]?.trim() || (eco ? `Apertura ${eco}` : 'Otras aperturas');

  // Check if this family corresponds to one of our implemented repertoires FOR THIS PLAYER COLOR
  const repForColor =
    matchedRule?.repertoireId
      ? ALL_REPERTOIRES.find(
          (r) => r.id === matchedRule!.repertoireId && r.color === game.userColor,
        )
      : undefined;

  // Determine whether the opponent chose this opening against the user
  const isOpponentDriven = matchedRule ? matchedRule.chosenBy !== game.userColor : false;

  // Extract clean variation label
  let lineLabel = 'Línea principal / general';
  if (rawName.includes(':')) {
    const afterColon = rawName.split(':').slice(1).join(':').trim();
    if (afterColon.length >= 2) lineLabel = afterColon.slice(0, 48);
  } else if (matchedRule && rawName.length > 3) {
    // Chess.com style without colon: strip prefix if it repeats the family name
    const trimmed = rawName
      .replace(/^(Italian Game|Ruy Lopez|Spanish Game|Caro[\s-]?Kann Defense|Sicilian Defense|French Defense|London System|Queen'?s Gambit|Scandinavian Defense)\s*/i, '')
      .trim();
    if (trimmed.length >= 3 && trimmed.toLowerCase() !== rawName.toLowerCase()) {
      lineLabel = trimmed.slice(0, 48);
    }
  }

  const lineKey = `${familyKey}::${lineLabel.toLowerCase()}`;

  return {
    familyKey,
    familyLabel,
    lineKey,
    lineLabel,
    matchedRepertoireId: repForColor?.id ?? null,
    matchedLineId: null,
    isOpponentDriven,
  };
}

function computeAppMasteryForRepertoire(
  rep: OpeningRepertoire,
  progressMap: Map<string, ChunkProgress>,
  nowMs: number,
): number {
  let sum = 0;
  let total = 0;
  for (const line of rep.lines) {
    for (const c of line.chunks) {
      total += 1;
      sum += computeEffectiveMastery(progressMap.get(c.id), nowMs).steps;
    }
  }
  return total > 0 ? Math.round(sum / total) : 0;
}

function computeAppMasteryForLine(
  line: OpeningLine,
  progressMap: Map<string, ChunkProgress>,
  nowMs: number,
): number {
  let sum = 0;
  for (const c of line.chunks) {
    sum += computeEffectiveMastery(progressMap.get(c.id), nowMs).steps;
  }
  return line.chunks.length > 0 ? Math.round(sum / line.chunks.length) : 0;
}

/**
 * Builds the complete deterministic "Mi juego" Opening Diagnostic & Personalized Training Proposal
 * across all locally persisted games (separable by Combined / Lichess / Chess.com and White / Black).
 */
export function buildMyGameReport(params: {
  games: ImportedGameRecord[];
  analyzedMap: Map<string, AnalyzedGameRecord>;
  progressMap: Map<string, ChunkProgress>;
  scope: DiagnosticScope;
  colorFilter: 'all' | PieceColor;
  nowMs?: number;
}): MyGameReport {
  const { games, analyzedMap, progressMap, scope, colorFilter } = params;
  const nowMs = params.nowMs ?? Date.now();

  const filtered = games.filter((g) => {
    if (scope !== 'combined' && g.source !== scope) return false;
    if (colorFilter !== 'all' && g.userColor !== colorFilter) return false;
    return true;
  });

  let wins = 0;
  let draws = 0;
  let losses = 0;
  let accSum = 0;
  let accCount = 0;

  interface AccBucket {
    familyKey: string;
    familyLabel: string;
    ecoSample: string;
    userColor: PieceColor;
    games: number;
    wins: number;
    draws: number;
    losses: number;
    accSum: number;
    accCount: number;
    matchedRepertoireId: string | null;
    isOpponentDriven: boolean;
    lines: Map<
      string,
      {
        key: string;
        lineLabel: string;
        eco: string;
        games: number;
        wins: number;
        draws: number;
        losses: number;
        accSum: number;
        accCount: number;
        matchedRepertoireId: string | null;
        matchedLineId: string | null;
        isOpponentDriven: boolean;
        sampleOpeningMovesSan?: string;
      }
    >;
  }

  const familyBuckets = new Map<string, AccBucket>();

  for (const g of filtered) {
    if (g.result === 'win') wins += 1;
    else if (g.result === 'draw') draws += 1;
    else losses += 1;

    const analyzed = analyzedMap.get(g.id);
    const userAcc = analyzed
      ? g.userColor === 'w'
        ? analyzed.whiteAccuracy
        : analyzed.blackAccuracy
      : null;
    if (userAcc !== null) {
      accSum += userAcc;
      accCount += 1;
    }

    const cls = classifyGameOpening(g);
    const famMapKey = `${cls.familyKey}|${g.userColor}`;

    let fam = familyBuckets.get(famMapKey);
    if (!fam) {
      fam = {
        familyKey: cls.familyKey,
        familyLabel: cls.familyLabel,
        ecoSample: g.openingEco,
        userColor: g.userColor,
        games: 0,
        wins: 0,
        draws: 0,
        losses: 0,
        accSum: 0,
        accCount: 0,
        matchedRepertoireId: cls.matchedRepertoireId,
        isOpponentDriven: cls.isOpponentDriven,
        lines: new Map(),
      };
      familyBuckets.set(famMapKey, fam);
    }

    fam.games += 1;
    if (g.result === 'win') fam.wins += 1;
    else if (g.result === 'draw') fam.draws += 1;
    else fam.losses += 1;
    if (!fam.ecoSample && g.openingEco) fam.ecoSample = g.openingEco;
    if (!fam.matchedRepertoireId && cls.matchedRepertoireId) {
      fam.matchedRepertoireId = cls.matchedRepertoireId;
    }
    if (userAcc !== null) {
      fam.accSum += userAcc;
      fam.accCount += 1;
    }

    const lMapKey = `${cls.lineKey}|${g.userColor}`;
    let lb = fam.lines.get(lMapKey);
    if (!lb) {
      lb = {
        key: lMapKey,
        lineLabel: cls.lineLabel,
        eco: g.openingEco,
        games: 0,
        wins: 0,
        draws: 0,
        losses: 0,
        accSum: 0,
        accCount: 0,
        matchedRepertoireId: cls.matchedRepertoireId,
        matchedLineId: cls.matchedLineId,
        isOpponentDriven: cls.isOpponentDriven,
        sampleOpeningMovesSan: g.openingMovesSan,
      };
      fam.lines.set(lMapKey, lb);
    }
    if (!lb.sampleOpeningMovesSan && g.openingMovesSan) {
      lb.sampleOpeningMovesSan = g.openingMovesSan;
    }

    lb.games += 1;
    if (g.result === 'win') lb.wins += 1;
    else if (g.result === 'draw') lb.draws += 1;
    else lb.losses += 1;
    if (!lb.eco && g.openingEco) lb.eco = g.openingEco;
    if (userAcc !== null) {
      lb.accSum += userAcc;
      lb.accCount += 1;
    }
  }

  const families: OpeningFamilyStat[] = [];
  const allLines: OpeningLineStat[] = [];

  for (const fam of familyBuckets.values()) {
    const rep = fam.matchedRepertoireId
      ? ALL_REPERTOIRES.find((r) => r.id === fam.matchedRepertoireId)
      : undefined;
    const famMastery = rep ? computeAppMasteryForRepertoire(rep, progressMap, nowMs) : null;

    const subLines: OpeningLineStat[] = [];
    for (const lb of fam.lines.values()) {
      const appLine = lb.matchedLineId
        ? ALL_OPENING_LINES.find((l) => l.id === lb.matchedLineId)
        : undefined;
      const lineMastery = appLine ? computeAppMasteryForLine(appLine, progressMap, nowMs) : null;
      const scorePct = Math.round(((lb.wins + lb.draws * 0.5) / Math.max(1, lb.games)) * 100);
      const winPct = Math.round((lb.wins / Math.max(1, lb.games)) * 100);

      const lineStat: OpeningLineStat = {
        key: lb.key,
        familyKey: fam.familyKey,
        familyLabel: fam.familyLabel,
        lineLabel: lb.lineLabel,
        eco: lb.eco || fam.ecoSample,
        userColor: fam.userColor,
        games: lb.games,
        wins: lb.wins,
        draws: lb.draws,
        losses: lb.losses,
        scorePct,
        winPct,
        avgAccuracy: lb.accCount > 0 ? Math.round((lb.accSum / lb.accCount) * 10) / 10 : null,
        matchedRepertoireId: lb.matchedRepertoireId,
        matchedLineId: lb.matchedLineId,
        isOpponentDriven: lb.isOpponentDriven,
        appMasteryOutOf10: lineMastery,
        ...(lb.sampleOpeningMovesSan ? { sampleOpeningMovesSan: lb.sampleOpeningMovesSan } : {}),
      };
      subLines.push(lineStat);
      allLines.push(lineStat);
    }

    subLines.sort((a, b) => b.games - a.games || a.scorePct - b.scorePct);

    const scorePct = Math.round(((fam.wins + fam.draws * 0.5) / Math.max(1, fam.games)) * 100);
    const winPct = Math.round((fam.wins / Math.max(1, fam.games)) * 100);

    // Deterministic priority score: least known / most lost -> best known / most won
    // Uses Laplace-smoothed score (prior = 50% over 2 games) + unknown/mastery penalty + volume pressure
    const smoothedScore = ((fam.wins + fam.draws * 0.5 + 1) / (fam.games + 2)) * 100;
    const unknownPenalty = famMastery === null ? 18 : (10 - famMastery) * 2.2;
    const volumeAdjust =
      smoothedScore < 50
        ? Math.min(24, Math.log2(fam.games + 1) * 6)
        : -Math.min(12, Math.log2(fam.games + 1) * 3);
    const priorityScore = Math.round((100 - smoothedScore) + unknownPenalty + volumeAdjust);
    const priorityTier: 'urgent' | 'improve' | 'solid' =
      priorityScore >= 72 ? 'urgent' : priorityScore >= 48 ? 'improve' : 'solid';

    families.push({
      key: `${fam.familyKey}|${fam.userColor}`,
      label: fam.familyLabel,
      ecoSample: fam.ecoSample,
      userColor: fam.userColor,
      games: fam.games,
      wins: fam.wins,
      draws: fam.draws,
      losses: fam.losses,
      scorePct,
      winPct,
      avgAccuracy: fam.accCount > 0 ? Math.round((fam.accSum / fam.accCount) * 10) / 10 : null,
      matchedRepertoireId: fam.matchedRepertoireId,
      isOpponentDriven: fam.isOpponentDriven,
      appMasteryOutOf10: famMastery,
      priorityScore,
      priorityTier,
      subLines,
    });
  }

  // Adaptive minimum sample size so users with 10 games OR 2,000 games both get meaningful insights
  const minSample = filtered.length >= 40 ? 3 : filtered.length >= 12 ? 2 : 1;
  const reliableFamilies = families.filter((f) => f.games >= minSample);
  const reliableLines = allLines.filter((l) => l.games >= minSample);

  const prioritizedOpenings = [...families].sort(
    (a, b) =>
      b.priorityScore - a.priorityScore ||
      a.scorePct - b.scorePct ||
      (a.appMasteryOutOf10 ?? -1) - (b.appMasteryOutOf10 ?? -1) ||
      b.games - a.games,
  );

  const bestOpenings = [...(reliableFamilies.length > 0 ? reliableFamilies : families)]
    .sort((a, b) => b.scorePct - a.scorePct || b.games - a.games);

  const worstOpenings = [...(reliableFamilies.length > 0 ? reliableFamilies : families)]
    .sort((a, b) => {
      // Weight poor score by game frequency so real leaks bubble up first
      const painA = (55 - a.scorePct) * Math.log2(a.games + 1);
      const painB = (55 - b.scorePct) * Math.log2(b.games + 1);
      return painB - painA;
    });

  const mostPlayed = [...families]
    .sort((a, b) => b.games - a.games || b.scorePct - a.scorePct);

  const leastPlayed = [...families]
    .sort((a, b) => a.games - b.games || a.scorePct - b.scorePct);

  const opponentChallenges = families
    .filter((f) => f.isOpponentDriven)
    .sort((a, b) => b.priorityScore - a.priorityScore || a.scorePct - b.scorePct);

  const bestLines = [...(reliableLines.length > 0 ? reliableLines : allLines)]
    .sort((a, b) => b.scorePct - a.scorePct || b.games - a.games)
    .slice(0, 10);

  const worstLines = [...(reliableLines.length > 0 ? reliableLines : allLines)]
    .sort((a, b) => {
      const painA = (55 - a.scorePct) * Math.log2(a.games + 1);
      const painB = (55 - b.scorePct) * Math.log2(b.games + 1);
      return painB - painA;
    })
    .slice(0, 10);

  // =========================================================================
  // PERSONALIZED INITIAL STUDY PROPOSAL (Actionable buttons!)
  // =========================================================================
  const recommendations: OpeningRecommendation[] = [];
  const usedRecKeys = new Set<string>();

  // 1) Top weak lines / opponent leaks ("Corregir agujero prioritario")
  for (const wl of worstLines) {
    if (wl.scorePct >= 52) continue;
    const dedupKey = wl.matchedLineId ?? wl.key;
    if (usedRecKeys.has(dedupKey)) continue;
    usedRecKeys.add(dedupKey);

    const colorStr = wl.userColor === 'w' ? 'Blancas' : 'Negras';
    recommendations.push({
      id: `hole:${wl.key}`,
      kind: 'fix_hole',
      priorityScore: (60 - wl.scorePct) * Math.log2(wl.games + 1.5),
      title: `${wl.familyLabel} · ${wl.lineLabel}`,
      subtitle: `${colorStr} · ${wl.games} partidas · ${wl.scorePct}% puntos`,
      reason: wl.isOpponentDriven
        ? `Tus rivales te plantean esta línea con frecuencia y solo sumas un ${wl.scorePct}%. Conviene preparar una respuesta sólida.`
        : `Es una de tus líneas con mayor pérdida de puntos (${wl.losses} derrotas en ${wl.games} partidas).`,
      userColor: wl.userColor,
      eco: wl.eco,
      gamesPlayed: wl.games,
      scorePct: wl.scorePct,
      matchedRepertoireId: wl.matchedRepertoireId,
      matchedLineId: wl.matchedLineId,
      requestLabel: `${wl.familyLabel} — ${wl.lineLabel} (${colorStr})`,
      requestType: 'linea',
    });
    if (recommendations.length >= 3) break;
  }

  // 2) Top opponent-driven opening hole not yet covered
  for (const opp of opponentChallenges) {
    if (opp.scorePct >= 52) continue;
    const dedupKey = `fam:${opp.key}`;
    if (usedRecKeys.has(dedupKey) || recommendations.some((r) => r.title.startsWith(opp.label) && r.userColor === opp.userColor)) {
      continue;
    }
    usedRecKeys.add(dedupKey);
    const colorStr = opp.userColor === 'w' ? 'Blancas' : 'Negras';
    recommendations.push({
      id: `opp:${opp.key}`,
      kind: 'fix_hole',
      priorityScore: (58 - opp.scorePct) * Math.log2(opp.games + 1.5),
      title: `Respuesta contra ${opp.label}`,
      subtitle: `Jugando con ${colorStr} · ${opp.games} partidas · ${opp.scorePct}% puntos`,
      reason: `Te la juegan mucho (${opp.games} veces) y todavía no tienes una respuesta consistente.`,
      userColor: opp.userColor,
      eco: opp.ecoSample,
      gamesPlayed: opp.games,
      scorePct: opp.scorePct,
      matchedRepertoireId: opp.matchedRepertoireId,
      matchedLineId: null,
      requestLabel: `Respuesta contra ${opp.label} jugando con ${colorStr}`,
      requestType: 'apertura',
    });
    if (recommendations.length >= 4) break;
  }

  // 3) Most played repertoire openings that still need reinforcement
  for (const fam of mostPlayed) {
    if (fam.isOpponentDriven) continue;
    if (recommendations.some((r) => r.matchedRepertoireId === fam.matchedRepertoireId && fam.matchedRepertoireId)) {
      continue;
    }
    if (fam.appMasteryOutOf10 !== null && fam.appMasteryOutOf10 >= 8 && fam.scorePct >= 60) {
      continue;
    }
    const colorStr = fam.userColor === 'w' ? 'Blancas' : 'Negras';
    recommendations.push({
      id: `reinforce:${fam.key}`,
      kind: 'reinforce',
      priorityScore: Math.log2(fam.games + 2) * 18,
      title: fam.label,
      subtitle: `${colorStr} · ${fam.games} partidas · ${fam.scorePct}% puntos`,
      reason:
        fam.matchedRepertoireId
          ? `Es una de tus armas principales (${fam.games} partidas)${fam.appMasteryOutOf10 !== null ? ` y tu dominio actual es ${fam.appMasteryOutOf10}/10` : ''}. Consolidar sus variantes te dará puntos directos.`
          : `La juegas habitualmente (${fam.games} partidas), pero aún no está en el catálogo de cursos.`,
      userColor: fam.userColor,
      eco: fam.ecoSample,
      gamesPlayed: fam.games,
      scorePct: fam.scorePct,
      matchedRepertoireId: fam.matchedRepertoireId,
      matchedLineId: null,
      requestLabel: `${fam.label} (${colorStr})`,
      requestType: 'apertura',
    });
    if (recommendations.length >= 6) break;
  }

  // 4) Learn from 0: implemented repertoires matching color filter with 0 mastery and few/no games
  for (const rep of ALL_REPERTOIRES) {
    if (colorFilter !== 'all' && rep.color !== colorFilter) continue;
    const mastery = computeAppMasteryForRepertoire(rep, progressMap, nowMs);
    if (mastery > 0) continue;
    if (recommendations.some((r) => r.matchedRepertoireId === rep.id)) continue;

    const playedEntry = families.find((f) => f.matchedRepertoireId === rep.id);
    const colorStr = rep.color === 'w' ? 'Blancas' : 'Negras';
    recommendations.push({
      id: `zero:${rep.id}`,
      kind: 'learn_from_zero',
      priorityScore: 10,
      title: rep.name,
      subtitle: `${colorStr} · Curso completo disponible (0/10)`,
      reason: playedEntry
        ? `La has jugado ${playedEntry.games} ${playedEntry.games === 1 ? 'vez' : 'veces'} y aún no has iniciado su curso guiado.`
        : `Aún no la juegas en tus partidas. Ideal para aprender un arma sólida desde cero con ${colorStr}.`,
      userColor: rep.color,
      eco: rep.ecoRange,
      gamesPlayed: playedEntry?.games ?? 0,
      scorePct: playedEntry?.scorePct ?? null,
      matchedRepertoireId: rep.id,
      matchedLineId: null,
      requestLabel: `${rep.name} (${colorStr})`,
      requestType: 'apertura',
    });
    if (recommendations.length >= 8) break;
  }

  const totalGames = filtered.length;
  return {
    scope,
    colorFilter,
    totalGames,
    wins,
    draws,
    losses,
    scorePct: totalGames > 0 ? Math.round(((wins + draws * 0.5) / totalGames) * 100) : 0,
    winPct: totalGames > 0 ? Math.round((wins / totalGames) * 100) : 0,
    drawPct: totalGames > 0 ? Math.round((draws / totalGames) * 100) : 0,
    lossPct: totalGames > 0 ? Math.round((losses / totalGames) * 100) : 0,
    avgAccuracy: accCount > 0 ? Math.round((accSum / accCount) * 10) / 10 : null,
    analyzedGamesCount: accCount,
    distinctOpeningsCount: families.length,
    families,
    allLines,
    prioritizedOpenings,
    bestOpenings,
    worstOpenings,
    mostPlayed,
    leastPlayed,
    opponentChallenges,
    bestLines,
    worstLines,
    recommendations,
  };
}
