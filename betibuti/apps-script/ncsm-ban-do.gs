/**
 * Betibuti · Kho chung cho "Bản đồ Mẹ sữa" (ncsm.html) trên Google Sheet.
 *
 * Cài một lần:
 * 1. Tạo một Google Sheet mới, đặt tên ví dụ "Betibuti - Bản đồ Mẹ sữa".
 * 2. Trong Sheet: Tiện ích mở rộng > Apps Script. Xóa mã mẫu, dán toàn bộ tệp này, bấm Lưu.
 * 3. Bấm Triển khai > Tùy chọn triển khai mới > Loại: Ứng dụng web.
 *    Thực thi với tư cách: Tôi. Người có quyền truy cập: Bất kỳ ai. Bấm Triển khai, cấp quyền.
 * 4. Chép URL kết thúc bằng /exec, gửi cho Claude để dán vào APPS_SCRIPT_URL trong ncsm.html.
 *
 * Ban điều hành làm việc ngay trên Sheet:
 * - Tab "Bản đồ": mỗi người một dòng. Duyệt TVVSM: gõ ok vào cột "Duyệt".
 *   Ẩn một người khỏi bản đồ: gõ x vào cột "Khóa" (người đó không tự hiện lại được).
 * - Tab "Đôi bạn": mẹ nào đã chọn TVVSM nào.
 * Vị trí chỉ là tọa độ làm tròn khoảng 1 km do app gửi lên, không có số nhà.
 * Mã bí mật của từng máy không lưu, chỉ lưu dấu băm để nhận ra dòng của chính máy đó.
 */
var TAB_DIEM = 'Bản đồ';
var TAB_KET = 'Đôi bạn';
var COT_DIEM = ['Id', 'Dấu máy', 'Tên gọi', 'Vai', 'Nơi làm TVVSM', 'Lời nhắn', 'Liên hệ', 'Vĩ độ', 'Kinh độ',
  'Tỉnh', 'Cập nhật', 'Duyệt', 'Khóa', 'Ghi chú'];
var COT_KET = ['Id mẹ', 'Dấu máy', 'Tên mẹ', 'Id TVVSM', 'Tên TVVSM', 'Tỉnh', 'Cách (km)', 'Cập nhật'];
var VAI = { can: 'can', giup: 'me', me: 'me', tvv: 'tvv' };

/* ---- Đọc: danh sách công khai trên bản đồ ---- */
function doGet(e) {
  var a = e && e.parameter && e.parameter.a;
  if (a !== 'ds') return traVe({ ok: true, app: 'betibuti-ncsm-ban-do' });
  var cache = CacheService.getScriptCache();
  var c = cache.get('ds');
  if (c) return ContentService.createTextOutput(c).setMimeType(ContentService.MimeType.JSON);
  var tab = layTab(TAB_DIEM, COT_DIEM), ds = [];
  if (tab.getLastRow() > 1) {
    tab.getRange(2, 1, tab.getLastRow() - 1, COT_DIEM.length).getValues().forEach(function (r) {
      if (!r[0] || String(r[12]).trim()) return; // cột Khóa có chữ thì ẩn
      var lat = +r[7], lng = +r[8];
      if (!isFinite(lat) || !isFinite(lng)) return;
      ds.push({
        id: String(r[0]), ten: String(r[2]), vai: VAI[r[3]] || 'me', noiTV: String(r[4]), loi: String(r[5]),
        lienhe: String(r[6]), lat: lat, lng: lng, tinh: String(r[9]),
        t: r[10] instanceof Date ? r[10].getTime() : +r[10] || 0,
        duyet: String(r[11]).trim().toLowerCase() === 'ok' ? 'ok' : ''
      });
    });
  }
  var s = JSON.stringify({ ok: true, ds: ds });
  if (s.length < 90000) cache.put('ds', s, 30);
  return ContentService.createTextOutput(s).setMimeType(ContentService.MimeType.JSON);
}

/* ---- Ghi: luu (hiện/cập nhật), xoa (ẩn mình), ket (chọn TVVSM) ---- */
function doPost(e) {
  try {
    var body = JSON.parse(e.postData.contents);
    if (!body || !/^[0-9a-f]{32}$/.test(String(body.ma || ''))) return traVe({ ok: false, loi: 'sai-ma' });
    var dau = bam(body.ma), id = dau.slice(0, 12);
    var cache = CacheService.getScriptCache();
    if (cache.get('nhip-' + id)) return traVe({ ok: false, loi: 'cham-lai' });
    cache.put('nhip-' + id, '1', 2);
    var lock = LockService.getScriptLock();
    lock.waitLock(20000);
    try {
      if (body.a === 'luu') return luu(id, dau, body.d || {});
      if (body.a === 'xoa') { xoaDong(TAB_DIEM, COT_DIEM, dau); xoaDong(TAB_KET, COT_KET, dau); return traVe({ ok: true }); }
      if (body.a === 'ket') return ket(id, dau, body.d);
      return traVe({ ok: false, loi: 'sai-dang' });
    } finally { lock.releaseLock(); cache.remove('ds'); }
  } catch (err) {
    return traVe({ ok: false, loi: String(err && err.message || err).slice(0, 200) });
  }
}

function luu(id, dau, d) {
  var lat = tron(d.lat), lng = tron(d.lng);
  if (!(lat > 8 && lat < 24 && lng > 102 && lng < 118)) return traVe({ ok: false, loi: 'ngoai-vn' });
  var vai = VAI[d.vai];
  if (!vai) return traVe({ ok: false, loi: 'sai-vai' });
  if (d.vai === 'can') vai = 'can';
  var tab = layTab(TAB_DIEM, COT_DIEM), dong = timDong(tab, dau);
  var cu = dong ? tab.getRange(dong, 1, 1, COT_DIEM.length).getValues()[0] : null;
  if (cu && String(cu[12]).trim()) return traVe({ ok: false, loi: 'khoa' });
  var r = [id, dau, cat(d.ten, 30) || 'Một mẹ', vai, vai === 'tvv' ? cat(d.noiTV, 60) : '', cat(d.loi, 120),
    cat(d.lienhe, 60), lat, lng, cat(d.tinh, 30), new Date(), cu ? cu[11] : '', '', cu ? cu[13] : ''].map(chongCongThuc);
  if (dong) tab.getRange(dong, 1, 1, r.length).setValues([r]); else tab.appendRow(r);
  return traVe({ ok: true, id: id });
}

function ket(id, dau, d) {
  var tab = layTab(TAB_KET, COT_KET), dong = timDong(tab, dau);
  if (!d) { if (dong) tab.deleteRow(dong); return traVe({ ok: true }); }
  var km = +d.km;
  var r = [id, dau, cat(d.tenMe, 30), cat(d.tvv, 40), cat(d.tenTvv, 30), cat(d.tinh, 30),
    isFinite(km) && km >= 0 ? Math.round(km) : '', new Date()].map(chongCongThuc);
  if (dong) tab.getRange(dong, 1, 1, r.length).setValues([r]); else tab.appendRow(r);
  return traVe({ ok: true });
}

/* ---- Tiện ích ---- */
function layTab(ten, cot) {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var tab = ss.getSheetByName(ten) || ss.insertSheet(ten);
  if (tab.getLastRow() === 0) { tab.appendRow(cot); tab.setFrozenRows(1); tab.getRange(1, 1, 1, cot.length).setFontWeight('bold'); tab.hideColumns(2); }
  return tab;
}
function timDong(tab, dau) {
  if (tab.getLastRow() < 2) return 0;
  var v = tab.getRange(2, 2, tab.getLastRow() - 1, 1).getValues();
  for (var i = 0; i < v.length; i++) if (v[i][0] === dau) return i + 2;
  return 0;
}
function xoaDong(ten, cot, dau) { var tab = layTab(ten, cot), d = timDong(tab, dau); if (d) tab.deleteRow(d); }
function bam(s) {
  return Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, 'betibuti-ncsm:' + s)
    .map(function (b) { return ((b + 256) % 256).toString(16).padStart(2, '0'); }).join('');
}
function tron(x) { x = +x; return isFinite(x) ? Math.round(x * 100) / 100 : NaN; }
function cat(v, n) { return String(v == null ? '' : v).replace(/[\u0000-\u001f\u007f<>]/g, ' ').trim().slice(0, n); }
function chongCongThuc(v) { return typeof v === 'string' && /^[=+\-@]/.test(v) ? "'" + v : v; }
function traVe(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }
