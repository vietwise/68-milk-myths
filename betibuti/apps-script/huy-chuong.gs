/**
 * Betibuti · Nhận số liệu ẩn danh từ mục "Khoe huy chương sữa mẹ" (huy-chuong.html) vào Google Sheet.
 *
 * Cài một lần:
 * 1. Mở Google Sheet "Betibuti - Thống kê sữa mẹ" (hoặc tạo Sheet mới rồi dán mã vào SHEET_ID).
 * 2. Vào script.google.com > Dự án mới. Xóa mã mẫu, dán toàn bộ tệp này, bấm Lưu.
 * 3. Bấm Triển khai > Tùy chọn triển khai mới > Loại: Ứng dụng web.
 *    Thực thi với tư cách: Tôi. Người có quyền truy cập: Bất kỳ ai. Bấm Triển khai, cấp quyền.
 * 4. Chép URL kết thúc bằng /exec, dán vào APPS_SCRIPT_URL trong huy-chuong.html.
 *
 * Mỗi máy một dòng (theo mã ngẫu nhiên của máy), mẹ tính lại thì dòng đó được cập nhật.
 * Không có tên bé, tên mẹ, ngày sinh. Tab "Tổng hợp" tự tính số mẹ, tổng lít, tổng tiền, theo tỉnh.
 */
var SHEET_ID = '1uEhF8R47oioys_dtcAI38dkBx-O86Jk1gSQR3emMuUE';
var TEN_TAB = 'Số liệu';
var TEN_TONG = 'Tổng hợp';
var COT = ['Mã máy', 'Lần đầu', 'Cập nhật', 'Số tháng bú mẹ', 'Tháng tuổi của bé', 'Quốc gia', 'Tỉnh, thành',
  'Số lít', 'USD', 'Đồng', 'Tỷ giá', 'Loại huy chương', 'Số mốc đã đạt', 'Đã khoe',
  'Số bé mẹ nuôi bú', 'Tổng lít của mẹ', 'Tổng USD của mẹ', 'Tổng đồng của mẹ'];

function doPost(e) {
  try {
    var body = JSON.parse(e.postData.contents);
    if (!body || body.a !== 'huychuong' || !body.d) return traVe({ ok: false, loi: 'sai-dang' });
    var d = body.d, ma = cat(body.id, 40);
    if (!/^hc-[a-z0-9-]+$/.test(ma)) return traVe({ ok: false, loi: 'sai-ma' });
    var lock = LockService.getScriptLock();
    lock.waitLock(20000);
    try {
      var tab = layTab(), now = new Date(), dong = 0, dau = now;
      if (tab.getLastRow() > 1) {
        var cu = tab.getRange(2, 1, tab.getLastRow() - 1, 2).getValues();
        for (var i = 0; i < cu.length; i++) if (cu[i][0] === ma) { dong = i + 2; dau = cu[i][1] || now; break; }
      }
      var hang = [ma, dau, now, so(d.thang, 1, 120), so(d.tuoi, 0, 120), cat(d.qg, 20), cat(d.tinh, 30),
        so(d.lit, 0, 2000), so(d.usd, 0, 200000), so(d.vnd, 0, 1e11), so(d.tg, 0, 100000),
        ({ thang: 'Số tháng', '72h': '72 giờ', vc: 'Dài lâu', me: 'Của mẹ' })[d.loai] || '', so(d.moc, 0, 8), d.khoe ? 'Có' : 'Chưa',
        so(d.soBe, 1, 10) || 1, so(d.litMe, 0, 20000), so(d.usdMe, 0, 2000000), so(d.vndMe, 0, 1e12)].map(chongCongThuc);
      if (dong) tab.getRange(dong, 1, 1, hang.length).setValues([hang]); else tab.appendRow(hang);
    } finally { lock.releaseLock(); }
    return traVe({ ok: true });
  } catch (err) {
    return traVe({ ok: false, loi: String(err && err.message || err).slice(0, 200) });
  }
}

function doGet() { return traVe({ ok: true, app: 'betibuti-huy-chuong' }); }

function layTab() {
  var ss = SHEET_ID ? SpreadsheetApp.openById(SHEET_ID) : SpreadsheetApp.getActiveSpreadsheet();
  var tab = ss.getSheetByName(TEN_TAB) || ss.insertSheet(TEN_TAB);
  if (tab.getLastRow() === 0) { tab.appendRow(COT); tab.setFrozenRows(1); tab.getRange(1, 1, 1, COT.length).setFontWeight('bold'); }
  if (!ss.getSheetByName(TEN_TONG)) {
    var t = ss.insertSheet(TEN_TONG), S = "'" + TEN_TAB + "'!";
    t.getRange('A1:B7').setValues([
      ['Số mẹ đã tính', '=COUNTA(' + S + 'A2:A)'],
      ['Số bé được nuôi bằng sữa mẹ', '=SUM(' + S + 'O2:O)'],
      ['Tổng số lít sữa mẹ', '=SUM(' + S + 'P2:P)'],
      ['Tổng giá trị (USD)', '=SUM(' + S + 'Q2:Q)'],
      ['Tổng giá trị (đồng)', '=SUM(' + S + 'R2:R)'],
      ['Số tháng bú mẹ trung bình (bé đầu)', '=IFERROR(AVERAGE(' + S + 'D2:D),0)'],
      ['Số mẹ đã khoe', '=COUNTIF(' + S + 'N2:N,"Có")']]);
    t.getRange('A9').setValue('Theo tỉnh, thành');
    t.getRange('A10').setFormula('=IFERROR(QUERY(' + S + 'A2:R,"select G, count(A), sum(O), sum(P), avg(D) where G <> \'\' group by G order by count(A) desc label count(A) \'Số mẹ\', sum(O) \'Số bé\', sum(P) \'Tổng lít\', avg(D) \'Tháng bú TB\'",0),"Chưa có")');
    t.getRange('A1:A9').setFontWeight('bold');
  }
  return tab;
}

function so(v, mn, mx) { var n = Number(v); if (v === '' || v == null || !isFinite(n)) return ''; return Math.max(mn, Math.min(mx, Math.round(n))); }
function cat(v, n) { return String(v == null ? '' : v).replace(/[\u0000-\u001f\u007f]/g, ' ').trim().slice(0, n); }
function chongCongThuc(v) { return typeof v === 'string' && /^[=+\-@]/.test(v) ? "'" + v : v; }
function traVe(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }
