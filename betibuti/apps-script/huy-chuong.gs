/**
 * Betibuti · KHO SỐ LIỆU CHUNG cho cả hai app:
 *   - Bản đầy đủ: betibuti/huy-chuong.html (Khoe huy chương sữa mẹ)
 *   - Bản Lite:   milk-medal/ (Wise-GDP-Calculator: thống kê toàn cầu + bản đồ)
 * Tất cả về một Google Sheet trong Drive chị Hồng: "Betibuti - Thống kê sữa mẹ".
 *
 * Các tab (script tự tạo):
 *   - "Số liệu bản đầy đủ": mỗi máy một dòng, mẹ tính lại thì dòng đó được cập nhật.
 *   - "Số liệu Lite":       mỗi máy một dòng (quốc gia, số bé, tháng, lít, USD, Vô cực).
 *   - "Bản đồ Lite":        người đồng ý hiện trên bản đồ toàn cầu (vị trí đã làm tròn ~2 km).
 *   - "Tổng hợp":           kết quả thống kê tập thể (cả hai bản), tự cập nhật mỗi khi có số mới.
 *   - "Lịch sử thống kê":   mỗi ngày một dòng chụp lại tổng số, để xem về sau.
 * Gõ x ở cột "Khóa" để bỏ một dòng khỏi thống kê / bản đồ chung.
 * Không lưu tên bé, ngày sinh. Mã máy bản Lite chỉ lưu dạng băm.
 *
 * Cài một lần (hoặc sau khi dán bản mới):
 * 1. Mở Sheet > Tiện ích mở rộng > Apps Script. Xóa mã cũ, dán toàn bộ tệp này, bấm Lưu.
 * 2. Chọn hàm caiDat ở thanh trên, bấm Chạy, cấp quyền (tạo các tab + hẹn giờ chụp số mỗi ngày).
 * 3. Triển khai > Tùy chọn triển khai mới > Ứng dụng web. Thực thi với tư cách: Tôi.
 *    Người có quyền truy cập: Bất kỳ ai. Bấm Triển khai, chép URL kết thúc bằng /exec.
 *    (Lần sau sửa mã: Triển khai > Quản lý triển khai > bút chì > Phiên bản mới, URL giữ nguyên.)
 * 4. Một URL đó dán vào APPS_SCRIPT_URL (betibuti/huy-chuong.html) và SHARED_MAP_URL (milk-medal/app.js).
 */
var SHEET_ID = '1uEhF8R47oioys_dtcAI38dkBx-O86Jk1gSQR3emMuUE';
var TAB_FULL = 'Số liệu bản đầy đủ', TAB_LITE = 'Số liệu Lite', TAB_MAP = 'Bản đồ Lite';
var TAB_TONG = 'Tổng hợp', TAB_LS = 'Lịch sử thống kê';
var COT_FULL = ['Mã máy', 'Lần đầu', 'Cập nhật', 'Số tháng bú mẹ', 'Tháng tuổi của bé', 'Quốc gia', 'Tỉnh, thành',
  'Số lít', 'USD', 'Đồng', 'Tỷ giá', 'Loại huy chương', 'Số mốc đã đạt', 'Đã khoe',
  'Số bé mẹ nuôi bú', 'Tổng lít của mẹ', 'Tổng USD của mẹ', 'Tổng đồng của mẹ', 'Khóa'];
var COT_LITE = ['Mã băm', 'Quốc gia', 'Số bé', 'Tháng', 'Lít', 'USD', 'Vô cực', 'Cập nhật', 'Khóa'];
var COT_MAP = ['Khóa công khai', 'Mã băm', 'Tên', 'Vai', 'Lời nhắn', 'Vĩ độ', 'Kinh độ', 'Lít', 'Số bé', 'Vô cực', 'Cập nhật', 'Khóa'];
var COT_LS = ['Ngày', 'Số mẹ', 'Số bé', 'Tổng lít', 'Tổng USD', 'Số mẹ bản đầy đủ', 'Số mẹ Lite', 'Số quốc gia', 'Số bé trên 120 tháng (Vô cực)'];

/* ---------- Cài đặt ---------- */
function caiDat() {
  [TAB_FULL, TAB_LITE, TAB_MAP, TAB_TONG, TAB_LS].forEach(tab_);
  var ss = ss_(), s1 = ss.getSheetByName('Sheet1');
  if (s1 && s1.getLastRow() === 0 && ss.getSheets().length > 1) ss.deleteSheet(s1);
  ScriptApp.getProjectTriggers().forEach(function (t) { if (t.getHandlerFunction() === 'chupHangNgay') ScriptApp.deleteTrigger(t); });
  ScriptApp.newTrigger('chupHangNgay').timeBased().everyDays(1).atHour(23).create();
  capNhatTongHop();
}

/* ---------- Nhận số liệu ---------- */
function doPost(e) {
  var lock = LockService.getScriptLock(); lock.waitLock(20000);
  var kq;
  try {
    var q = JSON.parse(e.postData.contents || '{}');
    if (q.a === 'huychuong') kq = nhanFull_(q);
    else kq = nhanLite_(q);
    if (kq && kq.ok && kq.doi) { try { capNhatTongHop(); } catch (er) {} }
  } catch (err) {
    kq = { ok: false, loi: String(err && err.message || err).slice(0, 200) };
  } finally { lock.releaseLock(); }
  if (kq) delete kq.doi;
  return json_(kq || { ok: false });
}

function nhanFull_(body) {
  var d = body.d, ma = cat_(body.id, 40);
  if (!d || !/^hc-[a-z0-9-]+$/.test(ma)) return { ok: false, loi: 'sai-ma' };
  var tab = tab_(TAB_FULL), now = new Date(), dong = 0, dau = now, khoa = '';
  if (tab.getLastRow() > 1) {
    var cu = tab.getRange(2, 1, tab.getLastRow() - 1, COT_FULL.length).getValues();
    for (var i = 0; i < cu.length; i++) if (cu[i][0] === ma) { dong = i + 2; dau = cu[i][1] || now; khoa = cu[i][18]; break; }
  }
  var qg = cat_(d.qg, 20);
  if (qg === 'VN') qg = 'Việt Nam';
  var hang = [ma, dau, now, so_(d.thang, 1, 240), so_(d.tuoi, 0, 120), qg, cat_(d.tinh, 30),
    so_(d.lit, 0, 2000), so_(d.usd, 0, 200000), so_(d.vnd, 0, 1e11), so_(d.tg, 0, 100000),
    ({ thang: 'Số tháng', '72h': '72 giờ', vc: 'Dài lâu', me: 'Của mẹ' })[d.loai] || '', so_(d.moc, 0, 8), d.khoe ? 'Có' : 'Chưa',
    so_(d.soBe, 1, 10) || 1, so_(d.litMe, 0, 20000), so_(d.usdMe, 0, 2000000), so_(d.vndMe, 0, 1e12), khoa].map(chongCongThuc_);
  if (dong) tab.getRange(dong, 1, 1, hang.length).setValues([hang]); else tab.appendRow(hang);
  return { ok: true, doi: true };
}

function nhanLite_(q) {
  var id = cat_(q.id, 80);
  if (!id || id.length < 10) return { ok: false };
  var h = bam_(id), kc = h.slice(0, 16), mb = bam_(h);
  if (q.a === 'tkxoa') {
    var sx = tab_(TAB_LITE), xv = sx.getDataRange().getValues();
    for (var z = xv.length - 1; z >= 1; z--) if (xv[z][0] === mb) sx.deleteRow(z + 1);
    return { ok: true, doi: true };
  }
  if (q.a === 'tk') {
    var d0 = q.d || {}, qg = String(d0.qg || '').toUpperCase();
    if (!/^[A-Z]{2}$/.test(qg)) return { ok: false };
    var st = tab_(TAB_LITE), tv = st.getDataRange().getValues(), dt = -1;
    for (var k = 1; k < tv.length; k++) if (tv[k][0] === mb) { dt = k + 1; break; }
    var hk = [mb, qg, so_(d0.be, 0, 10) || 0, so_(d0.th, 0, 3600) || 0, so_(d0.lit, 0, 100000) || 0, so_(d0.usd, 0, 10000000) || 0, !!d0.vc, new Date(), dt > 0 ? tv[dt - 1][8] : ''];
    if (dt > 0) st.getRange(dt, 1, 1, hk.length).setValues([hk]); else st.appendRow(hk);
    return { ok: true, doi: true };
  }
  var sh = tab_(TAB_MAP), v = sh.getDataRange().getValues(), dong = -1;
  for (var i = 1; i < v.length; i++) if (v[i][1] === mb) { dong = i + 1; break; }
  if (q.a === 'xoa') { if (dong > 0) sh.deleteRow(dong); return { ok: true }; }
  if (q.a !== 'luu' || !q.d) return { ok: false };
  var d = q.d, lat = so_(d.lat, -90, 90, true), lng = so_(d.lng, -180, 180, true);
  if (lat === '' || lng === '') return { ok: false };
  var vai = ['need', 'help', 'pro'].indexOf(d.vai) >= 0 ? d.vai : 'need';
  var hang = [kc, mb, sach_(d.ten, 24), vai, sach_(d.nx, 80), Math.round(lat * 50) / 50, Math.round(lng * 50) / 50,
    so_(d.l, 0, 100000), so_(d.n, 0, 10), !!d.vc, new Date(), dong > 0 ? v[dong - 1][11] : ''].map(chongCongThuc_);
  if (dong > 0) sh.getRange(dong, 1, 1, hang.length).setValues([hang]); else sh.appendRow(hang);
  return { ok: true };
}

/* ---------- Trả số liệu cho app ---------- */
function doGet(e) {
  var a = e && e.parameter && e.parameter.a;
  if (a === 'tk') return json_({ ok: true, rows: dongChung_() });
  if (a === 'ds') {
    var v = tab_(TAB_MAP).getDataRange().getValues(), ds = {};
    for (var i = 1; i < v.length; i++) {
      var r = v[i];
      if (!r[0] || String(r[11]).toLowerCase() === 'x') continue;
      ds[r[0]] = { ten: r[2], vai: r[3], nx: r[4], lat: Number(r[5]), lng: Number(r[6]), l: Number(r[7]) || 0, n: Number(r[8]) || 0, vc: r[9] === true || r[9] === 'TRUE', t: r[10] ? new Date(r[10]).getTime() : 0 };
    }
    return json_({ ok: true, ds: ds });
  }
  return json_({ ok: true, app: 'betibuti-kho-chung' });
}

/** Mọi dòng của cả hai bản, cùng một dạng: {ban, qg (mã 2 chữ hoặc ''), tinh, be, th, lit, usd, vc}. */
function dongChung_() {
  var rows = [], f = tab_(TAB_FULL).getDataRange().getValues(), l = tab_(TAB_LITE).getDataRange().getValues();
  for (var i = 1; i < f.length; i++) {
    var x = f[i];
    if (!x[0] || String(x[18]).toLowerCase() === 'x') continue;
    var vn = x[5] === 'Việt Nam';
    rows.push({ ban: 'full', qg: vn ? 'VN' : '', tinh: vn ? String(x[6] || '') : '', be: Number(x[14]) || 1, th: Number(x[3]) || 0,
      lit: Number(x[15]) || Number(x[7]) || 0, usd: Number(x[16]) || Number(x[8]) || 0, vc: Number(x[3]) > 120 });
  }
  for (var j = 1; j < l.length; j++) {
    var y = l[j];
    if (!y[0] || !y[1] || String(y[8]).toLowerCase() === 'x') continue;
    rows.push({ ban: 'lite', qg: String(y[1]), tinh: '', be: Number(y[2]) || 0, th: Number(y[3]) || 0, lit: Number(y[4]) || 0, usd: Number(y[5]) || 0, vc: y[6] === true || y[6] === 'TRUE' });
  }
  return rows;
}

function tinhTong_(rows) {
  var t = { me: rows.length, be: 0, lit: 0, usd: 0, full: 0, lite: 0, vc: 0, qg: {}, tinh: {} };
  rows.forEach(function (r) {
    t.be += r.be; t.lit += r.lit; t.usd += r.usd; t[r.ban]++; if (r.vc) t.vc++;
    var k = r.qg || '(chưa rõ)', g = t.qg[k] = t.qg[k] || { me: 0, be: 0, lit: 0, usd: 0 };
    g.me++; g.be += r.be; g.lit += r.lit; g.usd += r.usd;
    if (r.tinh) { var p = t.tinh[r.tinh] = t.tinh[r.tinh] || { me: 0, be: 0, lit: 0, usd: 0 }; p.me++; p.be += r.be; p.lit += r.lit; p.usd += r.usd; }
  });
  return t;
}

/* ---------- Lưu kết quả thống kê ---------- */
/** Ghi lại tab "Tổng hợp" bằng số (không công thức), chạy mỗi khi có số mới. */
function capNhatTongHop() {
  var t = tinhTong_(dongChung_()), sh = tab_(TAB_TONG);
  sh.clear();
  var out = [
    ['THỐNG KÊ TẬP THỂ SỮA MẸ (bản đầy đủ + Lite)', ''],
    ['Cập nhật lúc', new Date()],
    ['Số mẹ', t.me], ['Số bé được nuôi bằng sữa mẹ', t.be], ['Tổng số lít sữa mẹ', Math.round(t.lit)],
    ['Tổng giá trị (USD)', Math.round(t.usd)], ['Số mẹ dùng bản đầy đủ', t.full], ['Số mẹ dùng Lite', t.lite],
    ['Số mẹ có bé bú trên 120 tháng (Vô cực)', t.vc], ['', ''], ['THEO QUỐC GIA', '']];
  sh.getRange(1, 1, out.length, 2).setValues(out);
  var r = out.length + 1;
  sh.getRange(r, 1, 1, 5).setValues([['Quốc gia', 'Số mẹ', 'Số bé', 'Tổng lít', 'Tổng USD']]);
  var qg = Object.keys(t.qg).sort(function (a, b) { return t.qg[b].lit - t.qg[a].lit; }).map(function (k) { var g = t.qg[k]; return [k, g.me, g.be, Math.round(g.lit), Math.round(g.usd)]; });
  if (qg.length) sh.getRange(r + 1, 1, qg.length, 5).setValues(qg);
  r += qg.length + 3;
  sh.getRange(r - 1, 1).setValue('VIỆT NAM THEO TỈNH, THÀNH (bản đầy đủ)');
  sh.getRange(r, 1, 1, 5).setValues([['Tỉnh, thành', 'Số mẹ', 'Số bé', 'Tổng lít', 'Tổng USD']]);
  var tt = Object.keys(t.tinh).sort(function (a, b) { return t.tinh[b].lit - t.tinh[a].lit; }).map(function (k) { var g = t.tinh[k]; return [k, g.me, g.be, Math.round(g.lit), Math.round(g.usd)]; });
  if (tt.length) sh.getRange(r + 1, 1, tt.length, 5).setValues(tt);
  sh.getRange('A1:A' + (r + tt.length + 1)).setFontWeight('bold');
  return t;
}

/** Hẹn giờ mỗi ngày: cập nhật Tổng hợp và thêm một dòng vào "Lịch sử thống kê". */
function chupHangNgay() {
  var t = capNhatTongHop();
  tab_(TAB_LS).appendRow([new Date(), t.me, t.be, Math.round(t.lit), Math.round(t.usd), t.full, t.lite,
    Object.keys(t.qg).filter(function (k) { return k !== '(chưa rõ)'; }).length, t.vc]);
}

/* ---------- Tiện ích ---------- */
function ss_() { return SHEET_ID ? SpreadsheetApp.openById(SHEET_ID) : SpreadsheetApp.getActiveSpreadsheet(); }
function tab_(ten) {
  var ss = ss_(), sh = ss.getSheetByName(ten);
  if (!sh) {
    sh = ss.insertSheet(ten);
    var cot = { 'Số liệu bản đầy đủ': COT_FULL, 'Số liệu Lite': COT_LITE, 'Bản đồ Lite': COT_MAP, 'Lịch sử thống kê': COT_LS }[ten];
    if (cot) { sh.appendRow(cot); sh.setFrozenRows(1); sh.getRange(1, 1, 1, cot.length).setFontWeight('bold'); }
  }
  return sh;
}
function bam_(s) {
  var b = Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, String(s), Utilities.Charset.UTF_8);
  return b.map(function (x) { return ('0' + ((x + 256) % 256).toString(16)).slice(-2); }).join('');
}
function so_(v, mn, mx, le) { var n = Number(v); if (v === '' || v == null || !isFinite(n)) return ''; n = Math.max(mn, Math.min(mx, n)); return le ? n : Math.round(n); }
function cat_(v, n) { return String(v == null ? '' : v).replace(/[\u0000-\u001f\u007f]/g, ' ').trim().slice(0, n); }
function sach_(s, n) { return String(s || '').replace(/[<>{}`\\]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, n); }
function chongCongThuc_(v) { return typeof v === 'string' && /^[=+\-@]/.test(v) ? "'" + v : v; }
function json_(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }
