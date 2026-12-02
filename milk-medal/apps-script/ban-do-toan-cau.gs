/**
 * Kho chung cho "Bản đồ sữa mẹ toàn cầu" của mini app Huy chương sữa mẹ (milk-medal/).
 *
 * Cách dùng:
 * 1. Tạo một Google Sheet mới, vào Tiện ích mở rộng > Apps Script, dán toàn bộ file này.
 * 2. Triển khai > Tùy chọn triển khai mới > Ứng dụng web: Thực thi với tư cách "Tôi", Ai có quyền truy cập "Bất kỳ ai".
 * 3. Chép URL kết thúc bằng /exec, dán vào SHARED_MAP_URL trong milk-medal/app.js.
 *
 * Mỗi máy một dòng. Vị trí đã được app làm tròn ~2 km trước khi gửi.
 * Cột "Khóa": gõ x để ẩn một người khỏi bản đồ chung.
 * Mã máy (bí mật) chỉ lưu dạng băm; danh sách công khai chỉ trả khóa băm 16 ký tự.
 */
var TEN_TAB = 'Bản đồ';
var COT = ['Khóa công khai', 'Mã băm', 'Tên', 'Vai', 'Lời nhắn', 'Vĩ độ', 'Kinh độ', 'Lít', 'Số bé', 'Vô cực', 'Cập nhật', 'Khóa'];

function tab_() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sh = ss.getSheetByName(TEN_TAB) || ss.insertSheet(TEN_TAB);
  if (sh.getLastRow() === 0) sh.appendRow(COT);
  return sh;
}
function bam_(s) {
  var b = Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, String(s), Utilities.Charset.UTF_8);
  return b.map(function (x) { return ('0' + ((x + 256) % 256).toString(16)).slice(-2); }).join('');
}
function json_(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }
function sach_(s, n) { return String(s || '').replace(/[<>{}`\\]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, n); }
function so_(v, a, b) { v = Number(v); return isFinite(v) && v >= a && v <= b ? v : null; }

function doGet(e) {
  if (!e || !e.parameter || e.parameter.a !== 'ds') return json_({ ok: false });
  var sh = tab_(), v = sh.getDataRange().getValues(), ds = {};
  for (var i = 1; i < v.length; i++) {
    var r = v[i];
    if (!r[0] || String(r[11]).toLowerCase() === 'x') continue;
    ds[r[0]] = { ten: r[2], vai: r[3], nx: r[4], lat: Number(r[5]), lng: Number(r[6]), l: Number(r[7]) || 0, n: Number(r[8]) || 0, vc: r[9] === true || r[9] === 'TRUE', t: r[10] ? new Date(r[10]).getTime() : 0 };
  }
  return json_({ ok: true, ds: ds });
}

function doPost(e) {
  var lock = LockService.getScriptLock(); lock.waitLock(10000);
  try {
    var q = JSON.parse(e.postData.contents || '{}'), id = sach_(q.id, 80);
    if (!id || id.length < 10) return json_({ ok: false });
    var h = bam_(id), kc = h.slice(0, 16), mb = bam_(h);
    var sh = tab_(), v = sh.getDataRange().getValues(), dong = -1;
    for (var i = 1; i < v.length; i++) if (v[i][1] === mb) { dong = i + 1; break; }
    if (q.a === 'xoa') { if (dong > 0) sh.deleteRow(dong); return json_({ ok: true }); }
    if (q.a !== 'luu' || !q.d) return json_({ ok: false });
    var d = q.d, lat = so_(d.lat, -90, 90), lng = so_(d.lng, -180, 180);
    if (lat === null || lng === null) return json_({ ok: false });
    var vai = ['need', 'help', 'pro'].indexOf(d.vai) >= 0 ? d.vai : 'need';
    var hang = [kc, mb, sach_(d.ten, 24), vai, sach_(d.nx, 80), Math.round(lat * 50) / 50, Math.round(lng * 50) / 50, so_(d.l, 0, 100000) || '', so_(d.n, 0, 10) || '', !!d.vc, new Date(), dong > 0 ? v[dong - 1][11] : ''];
    if (dong > 0) sh.getRange(dong, 1, 1, hang.length).setValues([hang]); else sh.appendRow(hang);
    return json_({ ok: true });
  } finally { lock.releaseLock(); }
}
