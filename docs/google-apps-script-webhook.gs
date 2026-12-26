/**
 * Google Apps Script — Webhook privado para recibir peticiones de nuevas aperturas/líneas
 * desde ChessOpennings SIN exponer nunca tu dirección de correo en la web ni en GitHub.
 *
 * Pasos (1 minuto):
 * 1. Entra en https://script.google.com iniciado con tu cuenta de Google.
 * 2. Crea un "Proyecto nuevo" y pega este código completo.
 * 3. Pulsa "Implementar" -> "Nueva implementación" -> tipo "Aplicación web":
 *    - Ejecutar como: "Yo"
 *    - Quién tiene acceso: "Cualquier persona"
 * 4. Copia la URL generada (https://script.google.com/macros/s/.../exec) y pégala:
 *    - En GitHub -> Settings -> Secrets and variables -> Actions -> Variables:
 *      VITE_OPENING_REQUEST_WEBHOOK_URL = <tu URL>
 *    - O directamente en la app en Ajustes -> Webhook de peticiones para probarla al instante.
 */

// Opcional: si tu cuenta de Google devuelve vacío Session.getEffectiveUser().getEmail(),
// escribe tu correo aquí DENTRO de tu Google Apps Script privado (nunca en la web ni en GitHub).
var FALLBACK_RECIPIENT = '';

function resolveRecipient_() {
  return (
    Session.getEffectiveUser().getEmail() ||
    Session.getActiveUser().getEmail() ||
    FALLBACK_RECIPIENT
  );
}

/**
 * EJECUTA ESTA FUNCIÓN UNA SOLA VEZ desde el editor de Apps Script (botón "Ejecutar")
 * para conceder permiso a MailApp.sendEmail (https://www.googleapis.com/auth/script.send_mail).
 * Después ve a Implementar -> Gestionar implementaciones -> Editar (lápiz) -> Nueva versión -> Implementar.
 */
function autorizarPermisos() {
  var recipient = resolveRecipient_();
  if (!recipient) {
    throw new Error('Rellena FALLBACK_RECIPIENT arriba con tu correo y vuelve a ejecutar autorizarPermisos.');
  }
  MailApp.sendEmail({
    to: recipient,
    subject: '[ChessOpennings] Permisos de correo activados correctamente',
    body: 'Tu webhook de Google Apps Script ya tiene permiso para enviar peticiones de nuevas aperturas y líneas.',
  });
  Logger.log('Correo de prueba enviado a: ' + recipient);
}

function doGet() {
  var recipient = resolveRecipient_();
  return ContentService.createTextOutput(
    JSON.stringify({
      ok: true,
      status: 'ready',
      hasRecipient: Boolean(recipient),
    }),
  ).setMimeType(ContentService.MimeType.JSON);
}

function doPost(e) {
  try {
    var raw = e && e.postData && e.postData.contents ? e.postData.contents : '{}';
    var data = JSON.parse(raw);
    var recipient = resolveRecipient_();
    if (!recipient) {
      throw new Error(
        'No se pudo detectar el correo destinatario. Rellena FALLBACK_RECIPIENT en el Apps Script y crea una Nueva implementación.',
      );
    }
    var subject = '[ChessOpennings] Petición de apertura o línea';
    var body =
      data.body ||
      [
        'Nueva petición desde ChessOpennings',
        'Solicitante: ' + (data.requester || 'Desconocido'),
        'Tipo: ' + (data.requestType || 'apertura'),
        'Solicitado: ' + (data.item || ''),
        'Color: ' + (data.color || ''),
        'ECO: ' + (data.eco || 'N/A'),
        'Estadística: ' + (data.stats || ''),
        'Fecha: ' + (data.sentAt || new Date().toISOString()),
      ].join('\n');

    MailApp.sendEmail({
      to: recipient,
      subject: subject,
      body: body,
    });

    return ContentService.createTextOutput(JSON.stringify({ ok: true })).setMimeType(
      ContentService.MimeType.JSON,
    );
  } catch (err) {
    return ContentService.createTextOutput(
      JSON.stringify({ ok: false, error: String(err) }),
    ).setMimeType(ContentService.MimeType.JSON);
  }
}
