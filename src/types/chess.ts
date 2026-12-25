export type PieceColor = 'w' | 'b';

export type MoveClassification =
  | 'book'
  | 'only_move'
  | 'best'
  | 'good'
  | 'inaccuracy'
  | 'mistake'
  | 'blunder';

export interface CoachArrow {
  from: string;
  to: string;
  brush: 'green' | 'red' | 'blue' | 'yellow';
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

/**
 * Rich pedagogical explanation for a single ply (White OR Black).
 * Every move in every opening line MUST provide all four coaching fields.
 */
export interface AnnotatedPly {
  /** Standard Algebraic Notation validated strictly by chess.js (English piece letters e.g. Nf3, Bf5) */
  san: string;
  /** Stockfish 19 verified evaluation after this move (centipawns from White's perspective) */
  evalCp: number;
  /** Conversational narrated explanation (also read aloud by Spanish TTS coach) */
  narracion: string;
  /** What concrete positional or tactical purpose this move accomplishes */
  sentido: string;
  /** What immediate or latent threat it creates (or which opponent threat it neutralizes) */
  amenaza: string;
  /** What medium-term plan or follow-up idea it prepares */
  intencion: string;
  /** Optional key highlight squares (e.g. target weakness or outpost) */
  keySquares?: string[];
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
  index: number; // 0, 1, 2 (and optional full-line challenge)
  title: string;
  subtitle: string;
  startPly: number; // 0-based inclusive ply index where training focuses
  endPly: number; // exclusive ply index (up to line.plies.length)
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
  color: PieceColor;
  tagline: string;
  theoryEndLabel: string;
  plans: StrategicPlans;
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

export interface ChunkProgress {
  chunkId: string; // Primary key
  lineId: string;
  repertoireId: string;
  repetitions: number;
  easeFactor: number;
  intervalDays: number;
  mastery: number; // 0..100
  mistakesTotal: number;
  lastPracticedAt: number;
  nextReviewAt: number;
}

export interface MistakeRecord {
  id: string; // `${lineId}:${plyIndex}`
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

export interface AppSettings {
  id: 'singleton';
  theme: 'light' | 'dark';
  soundEnabled: boolean;
  voiceNarrationEnabled: boolean;
  voiceAutoPlay: boolean;
  voiceRate: number; // 0.85 .. 1.25
  analysisDepth: number; // 14 .. 20
  sparringElo: number; // 1000 .. 2400
  dailyStreak: number;
  lastPracticeDay: string | null; // YYYY-MM-DD
  totalDrillsCompleted: number;
}

export const DEFAULT_SETTINGS: AppSettings = {
  id: 'singleton',
  theme: 'light',
  soundEnabled: true,
  voiceNarrationEnabled: true,
  voiceAutoPlay: false,
  voiceRate: 1.0,
  analysisDepth: 16,
  sparringElo: 1600,
  dailyStreak: 0,
  lastPracticeDay: null,
  totalDrillsCompleted: 0,
};
