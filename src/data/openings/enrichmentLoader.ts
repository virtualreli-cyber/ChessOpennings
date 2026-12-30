import type {
  CoachArrow,
  OpeningPlanVisuals,
  PlySideline,
  ZoneSquare,
} from '../../types/chess';

export interface CuratedPlyEnrichment {
  narracion?: string;
  realThreat?: string;
  visualArrows?: CoachArrow[];
  visualSquares?: Array<{ square: string; brush: 'green' | 'yellow' | 'red' | 'blue' }>;
  zoneSquares?: ZoneSquare[];
  sidelines?: PlySideline[];
}

export interface CuratedLineEnrichment {
  /** Overrides keyed by 0-based ply index in the opening line */
  plies?: Record<number, CuratedPlyEnrichment>;
  /** Optional upgraded present-tense plans */
  plans?: {
    resumenPosicion?: string;
    estructuraPeones?: string;
    planesBlancas?: string[];
    planesNegras?: string[];
    transicionMedioJuego?: string;
  };
  planVisuals?: OpeningPlanVisuals;
}

export type RepertoireEnrichmentMap = Record<string, CuratedLineEnrichment>;

const cache = new Map<string, RepertoireEnrichmentMap>();

/**
 * Lazily loads curated human-written move explanations, synchronized visuals,
 * and inline traps/sidelines ONLY for the specific opening being opened.
 * Keeps initial app boot bundle 0 KB larger!
 */
export async function loadOpeningEnrichment(
  repertoireId: string,
): Promise<RepertoireEnrichmentMap> {
  const existing = cache.get(repertoireId);
  if (existing) return existing;

  let loaded: RepertoireEnrichmentMap = {};
  try {
    switch (repertoireId) {
      case 'italian': {
        const mod = await import('./enrichments/italianEnrichment');
        loaded = mod.ITALIAN_ENRICHMENT;
        break;
      }
      case 'london': {
        const mod = await import('./enrichments/londonEnrichment');
        loaded = mod.LONDON_ENRICHMENT;
        break;
      }
      case 'sicilian': {
        const mod = await import('./enrichments/sicilianEnrichment');
        loaded = mod.SICILIAN_ENRICHMENT;
        break;
      }
      case 'spanish': {
        const mod = await import('./enrichments/spanishEnrichment');
        loaded = mod.SPANISH_ENRICHMENT;
        break;
      }
      case 'queens-gambit': {
        const mod = await import('./enrichments/queensGambitEnrichment');
        loaded = mod.QUEENS_GAMBIT_ENRICHMENT;
        break;
      }
      case 'french': {
        const mod = await import('./enrichments/frenchEnrichment');
        loaded = mod.FRENCH_ENRICHMENT;
        break;
      }
      case 'vienna': {
        const mod = await import('./enrichments/viennaEnrichment');
        loaded = mod.VIENNA_ENRICHMENT;
        break;
      }
      case 'caro-kann': {
        const mod = await import('./enrichments/loteB1Enrichment');
        loaded = mod.CARO_KANN_ENRICHMENT;
        break;
      }
      case 'scotch': {
        const mod = await import('./enrichments/loteB1Enrichment');
        loaded = mod.SCOTCH_ENRICHMENT;
        break;
      }
      case 'scandinavian': {
        const mod = await import('./enrichments/loteB1Enrichment');
        loaded = mod.SCANDINAVIAN_ENRICHMENT;
        break;
      }
      case 'petrov': {
        const mod = await import('./enrichments/loteB1Enrichment');
        loaded = mod.PETROV_ENRICHMENT;
        break;
      }
      case 'kings-gambit': {
        const mod = await import('./enrichments/loteB1Enrichment');
        loaded = mod.KINGS_GAMBIT_ENRICHMENT;
        break;
      }
      case 'alekhine': {
        const mod = await import('./enrichments/loteB2Enrichment');
        loaded = mod.ALEKHINE_ENRICHMENT;
        break;
      }
      case 'pirc': {
        const mod = await import('./enrichments/loteB2Enrichment');
        loaded = mod.PIRC_ENRICHMENT;
        break;
      }
      case 'slav': {
        const mod = await import('./enrichments/loteB2Enrichment');
        loaded = mod.SLAV_ENRICHMENT;
        break;
      }
      case 'catalan': {
        const mod = await import('./enrichments/loteB2Enrichment');
        loaded = mod.CATALAN_ENRICHMENT;
        break;
      }
      case 'kings-indian': {
        const mod = await import('./enrichments/loteB2Enrichment');
        loaded = mod.KINGS_INDIAN_ENRICHMENT;
        break;
      }
      case 'nimzo-indian': {
        const mod = await import('./enrichments/loteB3Enrichment');
        loaded = mod.NIMZO_INDIAN_ENRICHMENT;
        break;
      }
      case 'grunfeld': {
        const mod = await import('./enrichments/loteB3Enrichment');
        loaded = mod.GRUNFELD_ENRICHMENT;
        break;
      }
      case 'benoni': {
        const mod = await import('./enrichments/loteB3Enrichment');
        loaded = mod.BENONI_ENRICHMENT;
        break;
      }
      case 'dutch': {
        const mod = await import('./enrichments/loteB3Enrichment');
        loaded = mod.DUTCH_ENRICHMENT;
        break;
      }
      case 'trompowsky': {
        const mod = await import('./enrichments/loteB3Enrichment');
        loaded = mod.TROMPOWSKY_ENRICHMENT;
        break;
      }
      case 'english': {
        const mod = await import('./enrichments/loteC1Enrichment');
        loaded = mod.ENGLISH_ENRICHMENT;
        break;
      }
      case 'reti': {
        const mod = await import('./enrichments/loteC1Enrichment');
        loaded = mod.RETI_ENRICHMENT;
        break;
      }
      case 'four-knights': {
        const mod = await import('./enrichments/loteC1Enrichment');
        loaded = mod.FOUR_KNIGHTS_ENRICHMENT;
        break;
      }
      case 'bishop-opening': {
        const mod = await import('./enrichments/loteC1Enrichment');
        loaded = mod.BISHOP_OPENING_ENRICHMENT;
        break;
      }
      case 'bird': {
        const mod = await import('./enrichments/loteC2Enrichment');
        loaded = mod.BIRD_ENRICHMENT;
        break;
      }
      case 'colle': {
        const mod = await import('./enrichments/loteC2Enrichment');
        loaded = mod.COLLE_ENRICHMENT;
        break;
      }
      case 'larsen': {
        const mod = await import('./enrichments/loteC2Enrichment');
        loaded = mod.LARSEN_ENRICHMENT;
        break;
      }
      case 'kings-indian-attack': {
        const mod = await import('./enrichments/loteC2Enrichment');
        loaded = mod.KINGS_INDIAN_ATTACK_ENRICHMENT;
        break;
      }
      case 'queens-indian': {
        const mod = await import('./enrichments/loteC2Enrichment');
        loaded = mod.QUEENS_INDIAN_ENRICHMENT;
        break;
      }
      case 'modern': {
        const mod = await import('./enrichments/loteC2Enrichment');
        loaded = mod.MODERN_ENRICHMENT;
        break;
      }
      default:
        loaded = {};
    }
  } catch {
    loaded = {};
  }

  cache.set(repertoireId, loaded);
  return loaded;
}
