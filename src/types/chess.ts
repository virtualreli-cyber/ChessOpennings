export type PieceColor = 'w' | 'b';

export type MoveClassification =
  | 'book'
  | 'brilliant'
  | 'only_move'
  | 'best'
  | 'interesting'
  | 'good'
  | 'inaccuracy'
  | 'mistake'
  | 'blunder';

export interface CoachArrow {
  from: string;
  to: string;
  brush: 'green' | 'red' | 'blue' | 'yellow';
}

export interface ZoneSquare {
  square: string;
  tone: 'green' | 'red' | 'blue' | 'yellow' | 'purple';
}

export interface PlySidelineStep {
  /** Exact legal SAN move from previous position in this sideline */
  san: string;
  /** Clear, concrete Spanish explanation of WHY this move punishes, threatens, or defends */
  explanation: string;
  arrows?: CoachArrow[];
  highlightSquares?: Array<{ square: string; brush: 'green' | 'yellow' | 'red' | 'blue' }>;
  zoneSquares?: ZoneSquare[];
}

export interface PlySideline {
  id: string;
  /** trap_avoid = trampa en la que NO caer; trap_punish = celada para castigar al rival; rival_alt = desvío típico rival; own_alt = alternativa propia */
  kind: 'trap_avoid' | 'trap_punish' | 'rival_alt' | 'own_alt';
  title: string;
  deviator: PieceColor;
  /** Exact move SAN played from the position BEFORE this ply (replacing the main ply) or AT this ply */
  triggerSan: string;
  /** If true, triggerSan replaces the move AT `plyIndex` (starting from fenBefore); if false, plays AFTER the move at `plyIndex` (starting from fenAfter) */
  replacesMainPly?: boolean;
  verdict: 'buena' | 'imprecisa' | 'mala' | 'trampa';
  whyTempting: string;
  steps: PlySidelineStep[];
  memoryRule: string;
  transposesToLineId?: string;
}

export interface OpeningPlanVisuals {
  structureHighlights?: Array<{ square: string; brush: 'green' | 'yellow' | 'red' | 'blue' }>;
  structureZones?: ZoneSquare[];
  structureArrows?: CoachArrow[];
  whiteArrows?: CoachArrow[];
  whiteHighlights?: Array<{ square: string; brush: 'green' | 'yellow' | 'red' | 'blue' }>;
  whiteZones?: ZoneSquare[];
  blackArrows?: CoachArrow[];
  blackHighlights?: Array<{ square: string; brush: 'green' | 'yellow' | 'red' | 'blue' }>;
  blackZones?: ZoneSquare[];
  linkedPawnStructureLabel?: string;
  rememberSummary?: string;
}

export interface MultiPvLine {
  multipv: number;
  depth: number;
  scoreCp: number; // Always normalized to White's perspective
  mate: number | null; // Positive = White mates, negative = Black mates
  pv: string[]; // UCI moves
}

export interface PositionAnalysis {
  fen: string;
  depth: number;
  scoreCp: number;
  mate: number | null;
  bestMove: string;
  lines: MultiPvLine[];
}

export interface AnnotatedPly {
  san: string;
  evalCp: number;
  narracion: string;
  sentido: string;
  amenaza: string;
  intencion: string;
  /** Optional concrete tactical threat ONLY when the move genuinely attacks/checks/pins something */
  realThreat?: string;
  keySquares?: string[];
  /** Curated arrows & colored marks synchronized 1:1 with `narracion` (shown ONLY in Explanations mode) */
  visualArrows?: CoachArrow[];
  visualSquares?: Array<{ square: string; brush: 'green' | 'yellow' | 'red' | 'blue' }>;
  zoneSquares?: ZoneSquare[];
  /** Inline traps & typical club alternatives anchored to this exact move */
  sidelines?: PlySideline[];
}

export interface StrategicPlans {
  resumenPosicion: string;
  estructuraPeones: string;
  planesBlancas: string[];
  planesNegras: string[];
  transicionMedioJuego: string;
}

export interface TheoryChunk {
  id: string;
  index: number;
  title: string;
  subtitle: string;
  startPly: number;
  endPly: number;
  isFullLine?: boolean;
}

export interface OpeningLine {
  id: string;
  repertoireId: string;
  name: string;
  shortName: string;
  eco: string;
  character: string;
  difficulty: 'Base' | 'Intermedio' | 'Avanzado' | 'Élite';
  difficultyOrder?: number;
  previewPly?: number;
  color: PieceColor;
  tagline: string;
  theoryEndLabel: string;
  plans: StrategicPlans;
  planVisuals?: OpeningPlanVisuals;
  /** Lightweight raw SAN + evalCp list used for indexing/previews without eagerly generating narration */
  rawMoves?: Array<{ san: string; evalCp: number }>;
  plies: AnnotatedPly[];
  chunks: TheoryChunk[];
}

export interface OpeningRepertoire {
  id: string;
  name: string;
  ecoRange: string;
  color: PieceColor;
  sectionLabel: string;
  tagline: string;
  overview: string;
  lines: OpeningLine[];
}

export interface EndgameLesson {
  id: string;
  title: string;
  category: string;
  originTag: string;
  difficulty: 'Esencial' | 'Intermedio' | 'Técnico';
  fen: string;
  playerColor: PieceColor;
  goal: 'win' | 'draw';
  verifiedEvalLabel: string;
  narratedIntro: string;
  keyPrinciples: string[];
  whitePlan: string;
  blackPlan: string;
  firstMoveHintSan: string;
  firstMoveExplanation: string;
  botElo: number;
}

export interface LichessPuzzle {
  id: string;
  gameId: string;
  rating: number;
  /** FEN immediately BEFORE opponent's setup move (animated smoothly on load like Lichess.org) */
  preSetupFen: string;
  /** Opponent's setup move in UCI */
  setupUci: string;
  /** FEN after opponent's setup move — player to move! */
  fen: string;
  /** Exact alternating solution UCI moves starting with player's move */
  solution: string[];
  /** Authentic Lichess themes (NEVER shown during puzzle solving!) */
  themes: string[];
  whiteName: string;
  blackName: string;
}

export type GamePlatform = 'lichess' | 'chesscom';

export interface LichessProfile {
  username: string;
  primaryElo: number;
  rapidElo?: number;
  blitzElo?: number;
  bulletElo?: number;
  classicalElo?: number;
  puzzleElo?: number;
  totalGames?: number;
  linkedAt: number;
}

export interface ChessComProfile {
  username: string;
  avatar?: string;
  primaryElo: number;
  rapidElo?: number;
  blitzElo?: number;
  bulletElo?: number;
  dailyElo?: number;
  puzzleElo?: number;
  totalGames?: number;
  linkedAt: number;
}

export interface ImportedGameRecord {
  /** Namespaced unique ID: 'lichess:<id>' or 'chesscom:<id>' */
  id: string;
  source: GamePlatform;
  username: string;
  url: string;
  speed: string;
  rated: boolean;
  createdAt: number;
  whiteName: string;
  whiteRating?: number;
  blackName: string;
  blackRating?: number;
  userColor: PieceColor;
  result: 'win' | 'loss' | 'draw';
  openingName: string;
  openingEco: string;
  pgn: string;
  /** First ~24 half-moves in SAN (space-separated) for fast opening analytics */
  openingMovesSan?: string;
  movesCount: number;
}

export interface GameSyncState {
  /** Key: 'lichess:<lowerUser>' or 'chesscom:<lowerUser>' */
  key: string;
  source: GamePlatform;
  username: string;
  lastSyncedAt: number;
  newestGameAt: number;
  syncedArchives: string[];
  totalStored: number;
}

export interface SavedQuizSession {
  scopeKey: string;
  kind: 'mastery' | 'rank_test';
  openingName: string;
  title: string;
  subtitle: string;
  involvedChunkIds: string[];
  remainingRefs: Array<{ lineId: string; plyIndex: number }>;
  errorIds: string[];
  doubtIds: string[];
  correctCount: number;
  totalAttempts: number;
  totalMistakes: number;
  initialCount: number;
  updatedAt: number;
}

export interface LichessGameSummary {
  id: string;
  url: string;
  speed: string;
  rated: boolean;
  createdAt: number;
  whiteName: string;
  whiteRating?: number;
  blackName: string;
  blackRating?: number;
  userColor: PieceColor;
  result: 'win' | 'loss' | 'draw';
  openingName: string;
  openingEco: string;
  pgn: string;
  movesCount: number;
}

export interface AnalyzedMove {
  ply: number; // 1-based
  color: PieceColor;
  san: string;
  uci: string;
  fenBefore: string;
  fenAfter: string;
  evalBeforeCp: number;
  mateBefore: number | null;
  evalAfterCp: number;
  mateAfter: number | null;
  bestMoveUci: string;
  bestMoveSan: string;
  winPercentLoss: number;
  classification: MoveClassification;
  coachNote: string;
}

export interface AnalyzedGameRecord {
  id: string;
  source: 'lichess' | 'chesscom' | 'pgn';
  whiteName: string;
  whiteRating?: number;
  blackName: string;
  blackRating?: number;
  userColor: PieceColor;
  result: 'win' | 'loss' | 'draw';
  openingName: string;
  openingEco: string;
  pgn: string;
  whiteAccuracy: number;
  blackAccuracy: number;
  whiteCounts: Record<MoveClassification, number>;
  blackCounts: Record<MoveClassification, number>;
  moves: AnalyzedMove[];
  analyzedAt: number;
  depth: number;
}

export interface ChunkProgress {
  chunkId: string;
  lineId: string;
  repertoireId: string;
  repetitions: number;
  easeFactor: number;
  intervalDays: number;
  baseMasterySteps?: number;
  consecutiveDays?: number;
  lastMasteryDay?: string | null;
  mastery: number;
  mistakesTotal: number;
  lastPracticedAt: number;
  nextReviewAt: number;
}

export interface MistakeRecord {
  id: string;
  lineId: string;
  lineName: string;
  chunkId: string;
  plyIndex: number;
  fen: string;
  expectedSan: string;
  lastWrongSan: string;
  failCount: number;
  resolved: boolean;
  updatedAt: number;
}

export interface SolvedPuzzleRecord {
  puzzleId: string;
  solved: boolean;
  ratingDelta: number;
  solvedAt: number;
}

export interface AppSettings {
  id: 'singleton';
  theme: 'light' | 'dark';
  soundEnabled: boolean;
  voiceNarrationEnabled: boolean;
  voiceAutoPlay: boolean;
  voiceRate: number;
  voicePitch: number;
  voiceURI: string | null;
  pauseOnExplanationInDrill: boolean;
  autoSyncGames: boolean;
  showCoordinates: boolean;
  autoAdvancePuzzles: boolean;
  analysisDepth: number;
  sparringElo: number;
  dailyStreak: number;
  bestStreak: number;
  practiceDays: string[];
  lastPracticeDay: string | null;
  totalDrillsCompleted: number;
  puzzleRating: number;
  puzzlesSolvedCount: number;
  /** Repertoire IDs pinned in the user's active Blancas/Negras carousels (Lotus style) */
  activeRepertoireIds?: string[];
  /** Optional user-supplied Groq API key for narrative AI What-If explanations (never committed) */
  groqApiKey?: string;
  /** Preferred Groq model ID (with automatic fallback) */
  groqModel?: string;
  lichessProfile: LichessProfile | null;
  chessComProfile: ChessComProfile | null;
}

export const DEFAULT_SETTINGS: AppSettings = {
  id: 'singleton',
  theme: 'light',
  soundEnabled: true,
  voiceNarrationEnabled: true,
  voiceAutoPlay: false,
  voiceRate: 1.0,
  voicePitch: 1.0,
  voiceURI: null,
  pauseOnExplanationInDrill: false,
  autoSyncGames: true,
  showCoordinates: true,
  autoAdvancePuzzles: false,
  analysisDepth: 16,
  sparringElo: 1600,
  dailyStreak: 0,
  bestStreak: 0,
  practiceDays: [],
  lastPracticeDay: null,
  totalDrillsCompleted: 0,
  puzzleRating: 1500,
  puzzlesSolvedCount: 0,
  activeRepertoireIds: [],
  groqApiKey: '',
  groqModel: 'llama-3.3-70b-versatile',
  lichessProfile: null,
  chessComProfile: null,
};
