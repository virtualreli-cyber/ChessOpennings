import type { AppSettings, PieceColor } from '../types/chess';

/**
 * Opening/Line Request Service — Dual-layer guaranteed email delivery:
 * 1. Primary: Silent 1-tap AJAX submission via FormSubmit.co directly to the owner's mailbox
 *    (fixed subject + standardized structured body).
 * 2. Automatic Fallback: Opens the device's native mail client (`mailto:`) pre-filled with the
 *    exact recipient, subject, and body if FormSubmit is not activated yet or the device is offline.
 */

export const OPENING_REQUEST_RECIPIENT = 'virtual.reli@gmail.com';
export const OPENING_REQUEST_SUBJECT = '[ChessOpennings] Petición de apertura o línea';
const FORMSUBMIT_AJAX_ENDPOINT = `https://formsubmit.co/ajax/${OPENING_REQUEST_RECIPIENT}`;

const STORAGE_KEY_SENT = 'chessopennings_sent_requests_v1';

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

export interface StandardizedOpeningRequest {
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
}

export function buildStandardRequestPayload(
  input: OpeningRequestPayload,
): StandardizedOpeningRequest {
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

export function buildOpeningRequestMailtoUrl(payload: StandardizedOpeningRequest): string {
  const query = `subject=${encodeURIComponent(payload.subject)}&body=${encodeURIComponent(payload.body)}`;
  return `mailto:${OPENING_REQUEST_RECIPIENT}?${query}`;
}

function triggerMailtoComposer(mailtoUrl: string): void {
  if (typeof document === 'undefined') return;
  const link = document.createElement('a');
  link.href = mailtoUrl;
  link.style.display = 'none';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

/**
 * Dispatches the standardized opening/line request via FormSubmit AJAX first;
 * if FormSubmit is not activated yet or unreachable, automatically falls back to
 * opening the native mail client (`mailto:`) pre-filled so the request ALWAYS works.
 */
export async function submitOpeningRequest(
  input: OpeningRequestPayload,
): Promise<{ ok: boolean; status: 'sent' | 'mailto' | 'error'; message: string; mailtoUrl?: string }> {
  const payload = buildStandardRequestPayload(input);
  const mailtoUrl = buildOpeningRequestMailtoUrl(payload);

  // 1. Try silent background delivery via FormSubmit.co AJAX
  if (typeof navigator === 'undefined' || navigator.onLine !== false) {
    try {
      const res = await fetch(FORMSUBMIT_AJAX_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          _subject: payload.subject,
          _captcha: 'false',
          _template: 'table',
          Solicitante: payload.requester,
          Tipo: payload.requestType === 'apertura' ? 'Apertura' : 'Línea / Variante',
          Solicitado: payload.item,
          Color: payload.color,
          ECO: payload.eco,
          Estadistica: payload.stats,
          Fecha: payload.sentAt,
          Mensaje: payload.body,
        }),
      });

      if (res.ok) {
        const data = (await res.json()) as { success?: boolean | string; message?: string };
        if (data.success === true || data.success === 'true') {
          markRequestSent(input.requestKey);
          return {
            ok: true,
            status: 'sent',
            message: '¡Petición enviada automáticamente por correo! Gracias por proponerla.',
          };
        }
      }
    } catch {
      // Fall through cleanly to native mail composer below
    }
  }

  // 2. Guaranteed native fallback: opens Gmail / Mail app pre-filled with exact recipient, subject & body
  triggerMailtoComposer(mailtoUrl);
  markRequestSent(input.requestKey);
  return {
    ok: true,
    status: 'mailto',
    mailtoUrl,
    message: 'Se ha abierto tu app de correo con la petición lista. Solo pulsa Enviar.',
  };
}
