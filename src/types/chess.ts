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

export interface AnnotatedPly {
  /** Standard Algebraic Notation validated strictly by chess.js */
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
  /** Optional key highlight squares */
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
  /** 1 (easiest) to 7 (most complex) */
  difficultyOrder?: number;
  /** Characteristic ply count for the Variantes mini-board thumbnail */
  previewPly?: number;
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

/**
 * Lotus-style mastery record (0/10 to 10/10 growing across distinct days + time decay).
 */
export interface ChunkProgress {
  chunkId: string;
  lineId: string;
  repertoireId: string;
  repetitions: number;
  easeFactor: number;
  intervalDays: number;
  /** Stored mastery steps (0..10) achieved across distinct review days */
  baseMasterySteps?: number;
  /** Distinct days on which this chunk was mastered */
  consecutiveDays?: number;
  /** YYYY-MM-DD of last day mastery stepped up (prevents same-day farming to 10/10) */
  lastMasteryDay?: string | null;
  /** 0..100 derived percentage for quick summaries */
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
  analysisDepth: number;
  sparringElo: number;
  dailyStreak: number;
  lastPracticeDay: string | null;
  totalDrillsCompleted: number;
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
  analysisDepth: 16,
  sparringElo: 1600,
  dailyStreak: 0,
  lastPracticeDay: null,
  totalDrillsCompleted: 0,
};
