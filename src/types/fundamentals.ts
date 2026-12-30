import type { CoachArrow, PieceColor, ZoneSquare } from './chess';

export interface BoardSquareHighlight {
  square: string;
  brush: 'green' | 'yellow' | 'red' | 'blue';
}

export interface TheoryDemoMove {
  /** Exact legal UCI move played sequentially from the previous position on the same board */
  uci: string;
  /** Step-by-step Spanish explanation for THIS move */
  caption: string;
  arrows?: CoachArrow[];
  highlightSquares?: BoardSquareHighlight[];
  zoneSquares?: ZoneSquare[];
}

export interface FundamentalTheoryStep {
  fen: string;
  orientation: PieceColor;
  headline: string;
  explanation: string;
  tip?: string;
  arrows?: CoachArrow[];
  highlightSquares?: BoardSquareHighlight[];
  zoneSquares?: ZoneSquare[];
  /** Marks a pure pawn-skeleton slide with an interactive White/Black orientation flip button */
  isSkeletonSlide?: boolean;
  lastMove?: [string, string];
  /** Optional multi-move animated sequence played step-by-step on the SAME chessboard! */
  demoMoves?: TheoryDemoMove[];
}

export interface FundamentalPracticeMoveStep {
  /** One or more exact legal UCI moves accepted as correct (e.g. ['e1g1'] or ['a1a8', 'a1h1']) */
  acceptedUcis: string[];
  /** Optional automatic opponent reply UCI if this is a multi-move guided exercise */
  opponentReplyUci?: string;
  /** Pedagogical explanation shown when the user finds a correct move */
  praise: string;
  /** Optional specific explanations keyed by wrong UCI move played by the user */
  commonMistakes?: Record<string, string>;
  /** Pedagogical explanation of WHY other moves miss the objective */
  whyNotHint: string;
  /** Visual hint arrow shown if the user taps "Pista" */
  hintArrow?: CoachArrow;
  /** Optional highlighted squares shown as visual clue */
  highlightSquares?: BoardSquareHighlight[];
}

export interface FundamentalPracticeExercise {
  id: string;
  fen: string;
  orientation: PieceColor;
  prompt: string;
  /** Optional opponent setup move animated on load (pre-FEN -> fen) */
  lastMove?: [string, string];
  steps: FundamentalPracticeMoveStep[];
}

export interface FundamentalLesson {
  id: string;
  sectionId: string;
  kind: 'theory' | 'practice' | 'challenge';
  title: string;
  subtitle: string;
  theorySteps?: FundamentalTheoryStep[];
  exercises?: FundamentalPracticeExercise[];
}

export interface FundamentalSection {
  id: string;
  number: number;
  chapterNumber: number;
  title: string;
  summary: string;
  lessons: FundamentalLesson[];
}

export interface FundamentalChapter {
  number: number;
  title: string;
  levelLabel: 'Básico' | 'Intermedio' | 'Avanzado' | 'Maestría';
  accentColor: string;
  bannerGradient: string;
  sections: FundamentalSection[];
}
