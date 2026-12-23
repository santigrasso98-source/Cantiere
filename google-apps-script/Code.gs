/**
 * Cantiere, Arquitectura & Construcción
 * Google Apps Script para guardar consultas en Google Sheets
 * y enviar aviso por mail a cantiere.obra@gmail.com.
 */

const EMAIL_DESTINO = 'cantiere.obra@gmail.com';
const NOMBRE_HOJA = 'Consultas';

function doPost(e) {
  try {
    const raw = (e && e.postData && e.postData.contents) ? e.postData.contents : '{}';
    const data = JSON.parse(raw);

    const ss = SpreadsheetApp.getActiveSpreadsheet();
    let sheet = ss.getSheetByName(NOMBRE_HOJA);
    if (!sheet) {
      sheet = ss.insertSheet(NOMBRE_HOJA);
    }

    if (sheet.getLastRow() === 0) {
      sheet.appendRow([
        'Fecha (AR)',
        'Página',
        'Nombre completo',
        'Teléfono',
        'Correo electrónico',
        '¿Dónde sería la obra?',
        '¿Qué querés hacer?',
        'Detalle pregunta',
        'Detalle respuesta',
        '¿Cuándo empezar?',
        'Mensaje'
      ]);
      sheet.getRange(1, 1, 1, 11).setFontWeight('bold');
      sheet.setFrozenRows(1);
    }

    const fechaAr = Utilities.formatDate(
      new Date(),
      'America/Argentina/Buenos_Aires',
      'dd/MM/yyyy HH:mm'
    );

    sheet.appendRow([
      fechaAr,
      data.pagina || '',
      data.nombre || '',
      data.telefono || '',
      data.email || '',
      data.ubicacion || '',
      data.servicio || '',
      data.detallePregunta || '',
      data.detalle || '',
      data.cuando || '',
      data.mensaje || ''
    ]);

    const telLimpio = String(data.telefono || '').replace(/\D/g, '');
    const waLink = telLimpio ? 'https://wa.me/' + telLimpio : '';

    const asunto = 'Nueva consulta web · ' + (data.servicio || 'Cantiere') + ' — ' + (data.nombre || 'Sin nombre');
    const cuerpo = [
      'Recibiste una nueva consulta desde cantiere.com.ar',
      '',
      'Fecha: ' + fechaAr,
      'Página: ' + (data.pagina || '/'),
      '',
      'Nombre: ' + (data.nombre || '-'),
      'Teléfono: ' + (data.telefono || '-') + (waLink ? ' (' + waLink + ')' : ''),
      'Correo: ' + (data.email || '-'),
      'Ubicación de la obra: ' + (data.ubicacion || '-'),
      '',
      'Servicio: ' + (data.servicio || '-'),
      (data.detallePregunta || 'Detalle') + ': ' + (data.detalle || '-'),
      '¿Cuándo le gustaría empezar?: ' + (data.cuando || '-'),
      '',
      'Mensaje:',
      data.mensaje || '(sin mensaje)'
    ].join('\n');

    const opcionesMail = { name: 'Web Cantiere' };
    if (data.email) {
      opcionesMail.replyTo = data.email;
    }

    MailApp.sendEmail(EMAIL_DESTINO, asunto, cuerpo, opcionesMail);

    return ContentService
      .createTextOutput(JSON.stringify({ ok: true }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ ok: false, error: String(err) }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

function doGet() {
  return ContentService
    .createTextOutput(JSON.stringify({ status: 'ok', service: 'Cantiere Consultas' }))
    .setMimeType(ContentService.MimeType.JSON);
}
