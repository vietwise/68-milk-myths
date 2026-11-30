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

- **Mẹ Sữa**: chỉ Sách sữa.
- **Pro Sữa Mẹ**: đủ 4 mục.

Không dùng chữ "Lite" hay "người đồng hành".

## Trang chủ

Thứ tự: Sách 68, NCSM, Huy chương, Quạt Thần, Bài giảng Chuyên gia (6 playlist YouTube).

- Miễn phí cả hai bản: Sách, Bài giảng, Huy chương (8 mốc).
- Cần Pro: NCSM và Quạt Thần đầy đủ.

## Báo cáo vi phạm Luật QC

- Trang `bao-cao-qc.html`, ô trang chủ `#bao-cao-qc`, có ở cả hai bản, miễn phí. Chuyển từ tab Báo vi phạm The Code của NCSM, căn cứ: Bộ luật Quốc tế (The Code) và Nghị định 100/2014/NĐ-CP (Điều 6.1).
- Báo cáo lưu trên máy (`bbt-baocao-qc`, +5 Châu Lộc mỗi báo cáo, nguồn `baocaoqc`), gửi đi bằng Chia sẻ, Chép hoặc Zalo EASY 0931 041 091.
- Báo cáo về Google Sheet qua Apps Script `apps-script/bao-cao-qc.gs` (ảnh lưu Drive). Dán URL /exec vào `APPS_SCRIPT_URL` trong `bao-cao-qc.html`; chưa dán thì chỉ lưu trên máy.

## Giá

- Dùng thử 72 giờ mỗi thiết bị (localStorage `bbt-thu`).
- Sau đó: 6 tháng 660.000đ hoặc 12 tháng 990.000đ.
- Hết hạn thì hiện bảng gói, không khoá cứng.

## Icon

Giọt sữa viền vàng của chị Hồng; ghim tim vàng cho NCSM. Trang chủ: NCSM (định vị) dùng giọt vàng, Báo cáo vi phạm Luật QC dùng giọt đỏ, hai dòng liền nhau; tab báo vi phạm trong NCSM mở thẳng module Báo cáo.

## Sách 68

- 3 mục: Sách đọc, Sách nghe, Mini game, kèm nút đổi ngôn ngữ (26 ngôn ngữ qua Google Translate).
- Sách nói giọng Thùy Khánh: 67/70 file từ archive.org (sachnoiapp). Thiếu `nn-35`, `nn-52`, `nn-58`; trình phát tự bỏ qua.

## Việc còn dở

1. Số tài khoản để thêm QR chuyển khoản.
2. Kiểm Google Apps Script có trả về tên gói 6/12 tháng; nếu không, mọi mã tính 12 tháng.
3. Chọn giọt cho Mẹ Sữa (xanh dương hay xanh lá) và 3 ô Sách đọc/nghe/Mini game (hồng chung hay hình riêng).
4. NCSM và Huy chương có cần mã Pro hay không (hiện NCSM cần, Huy chương miễn phí).
5. Bổ sung 3 file audio thiếu.

## Lưu ý

- Phiên Remote Control trên laptop cũng sửa repo này: luôn `git pull` trước khi sửa.
- Mỗi lần deploy tăng số `C` của `sw.js` (hiện v4, stale-while-revalidate). Người dùng đóng hẳn app rồi mở lại hai lần mới thấy bản mới.
- Commit mốc: `d912da3`, `06f1004`, `2d710a8`, `f9f9efa`, `83136a4`, `e314ec2`, `532e07f`.

## Voucher hub

- Chỉ ở bản Pro Sữa Mẹ, dòng ngay dưới Quạt Thần, route `#voucher-hub`, trang `voucher-hub.html`, icon `bt/voucher-hong.png` (huy hiệu hồng, vé voucher trắng).
- Voucher do Betibuti phát hành; Pro Sữa Mẹ được tặng sỉ voucher khi đăng ký gói Pro (chị Hồng, 30/11).
- Mục đích: quản lý việc phân phối voucher qua affiliate. Hiện là khung "Sắp có" với 3 góc (Voucher của tôi, Mã giới thiệu của tôi, Theo dõi lượt dùng); chưa có voucher, đối tác hay mã thật nào.
