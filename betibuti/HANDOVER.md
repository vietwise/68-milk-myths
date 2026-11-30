# Bàn giao Betibuti

## Địa chỉ

- Repo: `vietwise/68-milk-myths`, thư mục `betibuti/`.
- App: https://vietwise.github.io/68-milk-myths/betibuti/ (GitHub Pages là nơi chính, Edubit chỉ nhúng khung).
- File dán Edubit: `edubit-betibuti/betibuti-edubit-28-11-khung-github.html` (dựng bằng `khung_edubit.py`).
- Nguồn dựng lại: `me-sua-len-trinh-app/sach-68-3-muc/` (`va-index.py`, `va-pro.py`, `dung.py`).
- Exe bán mã Pro: artifact `U8i5rMSTzkijcmEZE3oCcG`.
- Bản đồ NCSM + duyệt TVVSM: artifact `KtMwPrGd7TKoXHMC5AnW9L` (tab duyệt chỉ chạy trong artifact).
- Kho chung cho bản đồ NCSM trên trang live: `betibuti/apps-script/ncsm-ban-do.gs` (Google Sheet + Apps Script). Khi có URL /exec, dán vào `APPS_SCRIPT_URL` trong `ncsm.html`; chưa dán thì bản live chỉ lưu trên từng máy. Duyệt TVVSM: gõ ok ở cột Duyệt; ẩn người: gõ x ở cột Khóa.

## Hai bản

Chọn lần đầu mở app, lưu ở localStorage `bbt-vai`:

- **Mẹ Sữa**: chỉ Sách sữa (đọc thử trọn cuốn 72 giờ, sau đó mua một lần, xem mục Sách 68).
- **Pro Sữa Mẹ**: đủ 4 mục.

Không dùng chữ "Lite" hay "người đồng hành".

## Trang chủ

Thứ tự: Sách 68, NCSM, Huy chương, Quạt Thần, Bài giảng Chuyên gia (6 playlist YouTube).

- Miễn phí cả hai bản: Bài giảng, Huy chương (8 mốc), 72 giờ đọc thử Sách.
- Cần Pro: NCSM và Quạt Thần đầy đủ. Pro (có mã hoặc đang 72 giờ thử) mở luôn cả cuốn Sách.

## Báo cáo vi phạm Luật QC

- Trang `bao-cao-qc.html`, ô trang chủ `#bao-cao-qc`, có ở cả hai bản, miễn phí. Chuyển từ tab Báo vi phạm The Code của NCSM, căn cứ: Bộ luật Quốc tế (The Code) và Nghị định 100/2014/NĐ-CP (Điều 6.1).
- Báo cáo lưu trên máy (`bbt-baocao-qc`, +5 Châu Lộc mỗi báo cáo, nguồn `baocaoqc`), gửi đi bằng Chia sẻ, Chép hoặc Zalo EASY 0931 041 091.
- Báo cáo về Google Sheet qua Apps Script `apps-script/bao-cao-qc.gs` (ảnh lưu Drive). Dán URL /exec vào `APPS_SCRIPT_URL` trong `bao-cao-qc.html`; chưa dán thì chỉ lưu trên máy.

## Khoe huy chương sữa mẹ

- `huy-chuong.html` chia 3 khối bước xếp dọc, khối chưa đến lượt gập lại chỉ còn tiêu đề và dòng tóm tắt (chị góp ý 30/11): (1) Tính giá trị sữa (tên bé, ngày sinh, số tháng bú, quốc gia, tỉnh, kết quả lít/USD/đồng, cách tính gập lại), (2) Tạo huy chương (mặc định in giá trị Tiền Việt), (3) Khoe, chia sẻ (tên mẹ, ảnh khoe ngay trên trang, không còn hộp nổi). Kệ huy chương và các mốc ở dưới cùng; nút Khoe trên kệ mở Bước 3.
- Mẹ nuôi bú nhiều bé (chị chốt 30/11): nút "➕ Thêm bé" ở Bước 1 (tối đa 6 bé, lưu `S.beKhac`), mỗi bé tính riêng rồi cộng thành "Tổng của mẹ". Bước 2: chọn bé để làm huy chương riêng, hoặc loại "👩 Của mẹ" (MẸ ĐÃ NUÔI N BÉ BẰNG SỮA MẸ, ghi tổng lít và tiền).
- Góp số liệu ẩn danh: ô "Góp số liệu cho cộng đồng sữa mẹ" ở Bước 1 (mặc định bật, đổi `GOP_MAC_DINH`). Gửi khi bấm "Tiếp: Tạo huy chương" và khi khoe. Không gửi tên, ngày sinh; mỗi máy một dòng (mã ngẫu nhiên `bbt-hc-id`).
- Sheet "Betibuti - Thống kê sữa mẹ" id `1uEhF8R47oioys_dtcAI38dkBx-O86Jk1gSQR3emMuUE`, mã `apps-script/huy-chuong.gs` (tự tạo tab Số liệu và Tổng hợp theo tỉnh). Khi triển khai xong, dán URL /exec vào `APPS_SCRIPT_URL` trong `huy-chuong.html`; chưa dán thì không gửi gì.

## Giá

- Dùng thử 72 giờ mỗi thiết bị (localStorage `bbt-thu`).
- Sau đó: 6 tháng 660.000đ hoặc 12 tháng 990.000đ.
- Hết hạn thì hiện bảng gói, không khoá cứng.

## Icon

Giọt sữa viền vàng của chị Hồng; ghim tim vàng cho NCSM. Trang chủ: NCSM (định vị) dùng giọt vàng, Báo cáo vi phạm Luật QC dùng giọt đỏ, hai dòng liền nhau; tab báo vi phạm trong NCSM mở thẳng module Báo cáo.

## Sách 68

- 3 mục: Sách đọc, Sách nghe, Mini game, kèm nút đổi ngôn ngữ (26 ngôn ngữ qua Google Translate).
- Đọc thử (chị chốt 1/12/2026, sách in bán 386.000đ): bản Mẹ Sữa được đọc, nghe, chơi trọn cuốn 72 giờ, tính từ lần đầu mở một trang Sách trên máy đó (localStorage `bbt-thu-sach`). Hết giờ thì khoá hết 🔒, kể cả Lời nói đầu; chỗ đọc dở vẫn giữ. Không tính theo chương.
- Cấu hình một chỗ: khối `CAU` trong `sach-mo.js` (`gioThu`, `mienPhi` = số ngộ nhận vẫn mở sau khi hết giờ, đang 0; `gia`, `giaIn`). Dòng báo "còn khoảng X giờ / đã hết giờ thử" dùng chung hàm `Sach68.dong()`.
- Cả cuốn mở khi: còn giờ thử Sách, có mã sách (localStorage `bbt-sach`, mua một lần dùng mãi), hoặc mã Pro còn hạn (`bbt-pro`), hoặc đang trong 72 giờ thử (`bbt-thu`).
- Trang mua `#mua-sach` (trong `goi-pro.js`, hàm `trangSach`): nhập mã 8 ký tự, kiểm qua cùng sổ mã với Pro. Mã sách = cột Gói trong tab Ma có chữ "sach"/"sách" (ví dụ `sach 68`). Mã nhập ở trang Sách mà sổ không trả tên gói thì chỉ mở Sách, không mở Pro. Mã sách nhập nhầm ở trang Pro cũng chỉ mở Sách.
- Giá (chị chốt 30/11): mẹ mua lẻ cả cuốn 190.000đ/mã. Thành viên Pro mua gói 10 voucher giá 100.000đ/mã (1.000.000đ/gói), bán lại cho mẹ giá niêm yết 190.000đ.
- Exe bán mã (artifact `U8i5rMSTzkijcmEZE3oCcG`, bản 4): gói "Sách sữa 68 (mẹ mua lẻ)" (goi `sach 68`) và "Gói 10 voucher Sách 68" (goi `sach 68 voucher`), không cộng hạn Pro. Tab Tư vấn viên có cột "Voucher đã bán/nhận" (đếm mã voucher đã có mẹ kích hoạt), tab Tra mã có cột Gói.
- Khoá chỉ ở phía máy người dùng (giống Pro): người rành kỹ thuật vẫn xem được mã nguồn trang.
- Sách nói giọng Thùy Khánh: 67/70 file từ archive.org (sachnoiapp). Thiếu `nn-35`, `nn-52`, `nn-58`; trình phát tự bỏ qua.

## Việc còn dở

0. Voucher có kèm sẵn trong phí Pro không, hạn dùng voucher.
1. Số tài khoản để thêm QR chuyển khoản.
2. Kiểm Google Apps Script có trả về tên gói 6/12 tháng; nếu không, mọi mã tính 12 tháng.
3. Chọn giọt cho Mẹ Sữa (xanh dương hay xanh lá) và 3 ô Sách đọc/nghe/Mini game (hồng chung hay hình riêng).
4. NCSM và Huy chương có cần mã Pro hay không (hiện NCSM cần, Huy chương miễn phí).
5. Bổ sung 3 file audio thiếu.

## Lưu ý

- Phiên Remote Control trên laptop cũng sửa repo này: luôn `git pull` trước khi sửa.
- Mỗi lần deploy tăng số `C` của `sw.js` (hiện v4, stale-while-revalidate). Người dùng đóng hẳn app rồi mở lại hai lần mới thấy bản mới.
- Có thêm `sach-mo.js` trong danh sách cache của `sw.js` (v31).
- Commit mốc: `d912da3`, `06f1004`, `2d710a8`, `f9f9efa`, `83136a4`, `e314ec2`, `532e07f`.
