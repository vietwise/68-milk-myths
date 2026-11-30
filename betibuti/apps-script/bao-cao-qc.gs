/**
 * Betibuti · Nhận "Báo cáo vi phạm" từ app (bao-cao-qc.html) vào Google Sheet.
 *
 * Cài một lần:
 * 1. Tạo một Google Sheet mới, đặt tên ví dụ "Betibuti - Báo cáo vi phạm".
 * 2. Trong Sheet: Tiện ích mở rộng > Apps Script. Xóa mã mẫu, dán toàn bộ tệp này, bấm Lưu.
 * 3. Bấm Triển khai > Tùy chọn triển khai mới > Loại: Ứng dụng web.
 *    Thực thi với tư cách: Tôi. Người có quyền truy cập: Bất kỳ ai. Bấm Triển khai, cấp quyền.
 * 4. Chép URL kết thúc bằng /exec, gửi cho Claude để dán vào APPS_SCRIPT_URL trong bao-cao-qc.html.
 *
 * Ảnh bằng chứng lưu vào thư mục Drive "Betibuti - Ảnh báo cáo vi phạm", cột Ảnh ghi link.
 */
var TEN_TAB = 'Báo cáo';
var TEN_THU_MUC = 'Betibuti - Ảnh báo cáo vi phạm';
var COT = ['Mã', 'Ngày gửi', 'Ngày thấy', 'Tỉnh', 'Nơi thấy', 'Nơi cụ thể', 'Loại sản phẩm', 'Hãng',
  'Tên sản phẩm', 'Hành vi', 'Mô tả', 'Link', 'Ảnh', 'Ẩn danh', 'Tên người báo', 'Liên hệ', 'Trạng thái', 'Ghi chú'];

function doPost(e) {
  try {
    var body = JSON.parse(e.postData.contents);
    if (!body || body.a !== 'baocao' || !body.d) return traVe({ ok: false, loi: 'sai-dang' });
    var d = body.d;
    var lock = LockService.getScriptLock();
    lock.waitLock(20000);
    try {
      var tab = layTab();
      // Trùng mã thì bỏ qua (mẹ bấm Gửi lại)
      var ma = cat(d.id, 20);
      if (ma && tab.getLastRow() > 1) {
        var cu = tab.getRange(2, 1, tab.getLastRow() - 1, 1).getValues();
        for (var i = 0; i < cu.length; i++) if (cu[i][0] === ma) return traVe({ ok: true, trung: true });
      }
      var anh = luuAnh(ma, d.anh);
      tab.appendRow([
        ma, new Date(), cat(d.ngay, 10), cat(d.tinh, 30), cat(d.kenh, 80), cat(d.noi, 120), cat(d.sp, 80),
        cat(d.hang, 60), cat(d.tenSP, 80), [].concat(d.hv || []).map(function (x) { return cat(x, 120); }).join('; '),
        cat(d.moTa, 800), cat(d.link, 300), anh.join('\n'), d.anDanh ? 'Có' : 'Không',
        d.anDanh ? '' : cat(d.ten, 40), d.anDanh ? '' : cat(d.lienHe, 60), 'Mới', ''
      ].map(chongCongThuc));
    } finally { lock.releaseLock(); }
    return traVe({ ok: true });
  } catch (err) {
    return traVe({ ok: false, loi: String(err && err.message || err).slice(0, 200) });
  }
}

function doGet() { return traVe({ ok: true, app: 'betibuti-bao-cao-qc' }); }

function layTab() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var tab = ss.getSheetByName(TEN_TAB) || ss.insertSheet(TEN_TAB);
  if (tab.getLastRow() === 0) { tab.appendRow(COT); tab.setFrozenRows(1); tab.getRange(1, 1, 1, COT.length).setFontWeight('bold'); }
  return tab;
}

function luuAnh(ma, ds) {
  var link = [];
  if (!ds || !ds.length) return link;
  var it = DriveApp.getFoldersByName(TEN_THU_MUC);
  var tm = it.hasNext() ? it.next() : DriveApp.createFolder(TEN_THU_MUC);
  ds.slice(0, 3).forEach(function (s, i) {
    var m = /^data:image\/jpeg;base64,([A-Za-z0-9+\/=]+)$/.exec(String(s || ''));
    if (!m || m[1].length > 1500000) return;
    var f = tm.createFile(Utilities.newBlob(Utilities.base64Decode(m[1]), 'image/jpeg', (ma || 'bao-cao') + '-' + (i + 1) + '.jpg'));
    link.push(f.getUrl());
  });
  return link;
}

function cat(v, n) { return String(v == null ? '' : v).replace(/[\u0000-\u001f\u007f]/g, ' ').trim().slice(0, n); }
function chongCongThuc(v) { return typeof v === 'string' && /^[=+\-@]/.test(v) ? "'" + v : v; }
function traVe(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }
