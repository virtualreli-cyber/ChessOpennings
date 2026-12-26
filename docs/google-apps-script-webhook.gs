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

function doPost(e) {
  try {
    var data = JSON.parse(e.postData.contents || '{}');
    var recipient = Session.getEffectiveUser().getEmail();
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
