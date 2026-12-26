import type { AppSettings, PieceColor } from '../types/chess';

/**
 * Privacy-preserving Opening/Line Request Service via Google Apps Script Web App.
 * IMPORTANT: The recipient email is NEVER stored anywhere in the web app, HTML, JS, or repository.
 * The Apps Script endpoint runs under the owner's Google account and sends directly to
 * `Session.getEffectiveUser().getEmail()` with a fixed subject and standardized body.
 */

export const OPENING_REQUEST_SUBJECT = '[ChessOpennings] Petición de apertura o línea';

const STORAGE_KEY_SENT = 'chessopennings_sent_requests_v1';
const STORAGE_KEY_WEBHOOK = 'chessopennings_apps_script_url_v1';

/**
 * Resolves the opaque Google Apps Script Web App URL from build env (`VITE_OPENING_REQUEST_WEBHOOK_URL`)
 * or optional local admin override in localStorage. Never contains any email address.
 */
export function getOpeningRequestWebhookUrl(): string {
  const fromEnv = (import.meta.env.VITE_OPENING_REQUEST_WEBHOOK_URL as string | undefined)?.trim();
  if (fromEnv) return fromEnv;
  try {
    return (localStorage.getItem(STORAGE_KEY_WEBHOOK) ?? '').trim();
  } catch {
    return '';
  }
}

export function setLocalOpeningRequestWebhookUrl(url: string): void {
  try {
    const clean = url.trim();
    if (!clean) localStorage.removeItem(STORAGE_KEY_WEBHOOK);
    else localStorage.setItem(STORAGE_KEY_WEBHOOK, clean);
  } catch {
    // ignore storage errors
  }
}

export function getSentRequestIds(): Set<string> {
  try {
    const raw = localStorage.getItem(STORAGE_KEY_SENT);
    if (!raw) return new Set();
    const arr = JSON.parse(raw) as string[];
    return new Set(Array.isArray(arr) ? arr : []);
  } catch {
    return new Set();
  }
}

function markRequestSent(requestKey: string): void {
  const current = getSentRequestIds();
  current.add(requestKey);
  try {
    localStorage.setItem(STORAGE_KEY_SENT, JSON.stringify(Array.from(current).slice(-200)));
  } catch {
    // ignore
  }
}

export interface OpeningRequestPayload {
  requestKey: string;
  requestType: 'apertura' | 'linea';
  openingOrLineName: string;
  userColor: PieceColor;
  eco?: string;
  gamesPlayed?: number;
  scorePct?: number | null;
  settings: AppSettings;
}

export function buildStandardRequestPayload(input: OpeningRequestPayload): {
  subject: string;
  requester: string;
  lichessUser: string;
  chessComUser: string;
  requestType: 'apertura' | 'linea';
  item: string;
  color: string;
  eco: string;
  stats: string;
  body: string;
  sentAt: string;
} {
  const lichessUser = input.settings.lichessProfile?.username ?? '';
  const chessComUser = input.settings.chessComProfile?.username ?? '';
  const parts: string[] = [];
  if (lichessUser) parts.push(`Lichess: ${lichessUser}`);
  if (chessComUser) parts.push(`Chess.com: ${chessComUser}`);
  const requester = parts.length > 0 ? parts.join(' | ') : 'Usuario sin cuenta vinculada';
  const color = input.userColor === 'w' ? 'Blancas' : 'Negras';
  const eco = input.eco || 'N/A';
  const stats =
    typeof input.gamesPlayed === 'number' && input.gamesPlayed > 0
      ? `${input.gamesPlayed} partidas (${input.scorePct ?? 0}% puntos)`
      : 'Sin partidas registradas';
  const sentAt = new Date().toISOString();

  const body = [
    'Nueva petición desde ChessOpennings',
    `Solicitante: ${requester}`,
    `Tipo: ${input.requestType === 'apertura' ? 'Apertura' : 'Línea / Variante'}`,
    `Solicitado: ${input.openingOrLineName}`,
    `Color: ${color}`,
    `ECO: ${eco}`,
    `Estadística: ${stats}`,
    `Fecha: ${sentAt}`,
  ].join('\n');

  return {
    subject: OPENING_REQUEST_SUBJECT,
    requester,
    lichessUser,
    chessComUser,
    requestType: input.requestType,
    item: input.openingOrLineName,
    color,
    eco,
    stats,
    body,
    sentAt,
  };
}

/**
 * Dispatches the standardized opening/line request to the opaque Google Apps Script Web App.
 * Sends `text/plain;charset=utf-8` (CORS-safelisted simple POST, no preflight) so Google Apps
 * Script's JSON response (`{ ok: true | false, error }`) can be verified cleanly.
 * Falls back to `mode: 'no-cors'` only if a network/browser blocks reading the redirected response.
 */
export async function submitOpeningRequest(
  input: OpeningRequestPayload,
): Promise<{ ok: boolean; status: 'sent' | 'not_configured' | 'error'; message: string }> {
  const webhookUrl = getOpeningRequestWebhookUrl();
  if (!webhookUrl) {
    return {
      ok: false,
      status: 'not_configured',
      message:
        'Aún falta pegar la URL del webhook de Google Apps Script en Ajustes (o en VITE_OPENING_REQUEST_WEBHOOK_URL).',
    };
  }

  const payload = buildStandardRequestPayload(input);
  const bodyStr = JSON.stringify(payload);

  try {
    const res = await fetch(webhookUrl, {
      method: 'POST',
      redirect: 'follow',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: bodyStr,
    });
    const text = await res.text();
    try {
      const parsed = JSON.parse(text) as { ok?: boolean; error?: string };
      if (parsed && parsed.ok === false) {
        return {
          ok: false,
          status: 'error',
          message: `El script devolvió un error: ${parsed.error ?? 'revisa los permisos de MailApp en Google Apps Script.'}`,
        };
      }
    } catch {
      // Non-JSON HTML response (e.g. login wall if "Anyone" access wasn't enabled)
      if (!res.ok) {
        return {
          ok: false,
          status: 'error',
          message: `El webhook respondió HTTP ${res.status}. Revisa que el script esté publicado con acceso "Cualquier persona".`,
        };
      }
    }
    markRequestSent(input.requestKey);
    return {
      ok: true,
      status: 'sent',
      message: '¡Petición enviada! La recibiremos para añadirla en próximas actualizaciones.',
    };
  } catch {
    // Fallback for strict browsers/extensions that block cross-origin redirect body reads
    try {
      await fetch(webhookUrl, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: bodyStr,
      });
      markRequestSent(input.requestKey);
      return {
        ok: true,
        status: 'sent',
        message: '¡Petición enviada! La recibiremos para añadirla en próximas actualizaciones.',
      };
    } catch {
      return {
        ok: false,
        status: 'error',
        message: 'No se pudo enviar la petición ahora (comprueba tu conexión a internet).',
      };
    }
  }
}
