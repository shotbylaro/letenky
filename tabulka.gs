/** @OnlyCurrentDoc */
// Přijme přání z webu a přidá řádek do první záložky tabulky.
const SLOUPCE = ['Odkud', 'Kam', 'Kdy', 'Rozpočet v Kč', 'Co', 'Jak', 'Jméno', 'Kontakt'];

function doPost(e) {
  const p = (e && e.parameter) || {};
  const odpoved = ok => ContentService.createTextOutput(JSON.stringify({ ok })).setMimeType(ContentService.MimeType.JSON);
  if (p.web) return odpoved(true); // skryté pole vyplní jen robot
  if (!p.Kam || !p.Kontakt) return odpoved(false);
  // text začínající =, +, - nebo @ by se v tabulce spustil jako vzorec
  const text = v => String(v || '').slice(0, 200).replace(/^[=+\-@\t\r]/, "'$&");
  const list = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
  if (list.getLastRow() === 0) list.appendRow(['Přišlo'].concat(SLOUPCE));
  list.appendRow([new Date()].concat(SLOUPCE.map(k => text(p[k]))));
  return odpoved(true);
}
