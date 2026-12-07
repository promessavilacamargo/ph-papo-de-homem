/**
 * PH - Papo de Homem (Culto de Gratidão, 05/12/2026) — backend de inscrições (Google Apps Script)
 * Recebe cada inscrição enviada pelo site e grava como uma linha nova
 * na aba "Inscrições" da planilha onde este script estiver vinculado.
 * Mesmo modelo do Workshop de Massas / Noite do Pijama.
 */

var SHEET_NAME = 'Inscrições';
var HEADERS = ['Data/Hora', 'Nome completo', 'WhatsApp', 'Igreja/Congregação', 'Quem convidou', 'Titular do Pix'];

function getSheet_() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAME);
    sheet.appendRow(HEADERS);
    sheet.setFrozenRows(1);
  }
  return sheet;
}

// Recebe a inscrição do site (POST) e grava na planilha.
function doPost(e) {
  try {
    var data = JSON.parse(e.postData.contents);
    getSheet_().appendRow([
      new Date(),
      data.nome || '',
      data.telefone || '',
      data.igreja || '',
      data.convidou || '',
      data.titular || ''
    ]);
    return ContentService.createTextOutput(JSON.stringify({ ok: true }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(JSON.stringify({ ok: false, error: String(err) }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

// Só pra testar no navegador se o app está no ar.
function doGet() {
  var total = Math.max(getSheet_().getLastRow() - 1, 0);
  return ContentService.createTextOutput('Backend do PH - Papo de Homem no ar. Inscrições registradas: ' + total)
    .setMimeType(ContentService.MimeType.TEXT);
}
