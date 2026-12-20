// Paste into Extensions > Apps Script in the "SDI Work-Style Snapshot Responses" sheet.
// Deploy > New deployment > Web app > Execute as: Me, Who has access: Anyone.
function doPost(e) {
  const d = JSON.parse(e.postData.contents);
  SpreadsheetApp.getActiveSpreadsheet().getSheets()[0].appendRow([
    new Date(), d.firstName, d.email, d.company, d.result, d.secondary || "",
    d.scores.blue, d.scores.red, d.scores.green, d.friction
  ]);
  return ContentService.createTextOutput("ok");
}
