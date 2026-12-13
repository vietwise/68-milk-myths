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

## Khoe huy chương sữa mẹ

- `huy-chuong.html` chia 3 khối bước xếp dọc, khối chưa đến lượt gập lại chỉ còn tiêu đề và dòng tóm tắt (chị góp ý 30/11): (1) Tính giá trị sữa (tên bé, ngày sinh, số tháng bú, quốc gia, tỉnh, kết quả lít/USD/đồng, cách tính gập lại), (2) Tạo huy chương (mặc định in giá trị Tiền Việt), (3) Khoe, chia sẻ (tên mẹ, ảnh khoe ngay trên trang, không còn hộp nổi). Kệ huy chương và các mốc ở dưới cùng; nút Khoe trên kệ mở Bước 3.
- Mẹ nuôi bú nhiều bé (chị chốt 30/11): nút "➕ Thêm bé" ở Bước 1 (tối đa 6 bé, lưu `S.beKhac`), mỗi bé tính riêng rồi cộng thành "Tổng của mẹ". Bước 2: chọn bé để làm huy chương riêng, hoặc loại "👩 Của mẹ" (MẸ ĐÃ NUÔI N BÉ BẰNG SỮA MẸ, ghi tổng lít và tiền).
- Số tháng tính tới 120 tháng (`MAX_THANG`, chị Hồng 01/12): tháng 1–36 theo bảng Mothers' Milk Tool, từ tháng 37 trở đi app nối tiếp nhịp năm thứ ba (≈ 7,2 lít, 720 USD mỗi tháng).
- Góp số liệu ẩn danh: ô "Góp số liệu cho cộng đồng sữa mẹ" ở Bước 1 (mặc định bật, đổi `GOP_MAC_DINH`). Gửi khi bấm "Tiếp: Tạo huy chương" và khi khoe. Không gửi tên, ngày sinh; mỗi máy một dòng (mã ngẫu nhiên `bbt-hc-id`).
- KHO SỐ LIỆU CHUNG (04/12): Sheet "Betibuti - Thống kê sữa mẹ" id `1uEhF8R47oioys_dtcAI38dkBx-O86Jk1gSQR3emMuUE` nhận số của CẢ bản đầy đủ (huy-chuong.html) VÀ Wise-GDP-Calculator (milk-medal/: thống kê toàn cầu + bản đồ). Mã duy nhất: `apps-script/huy-chuong.gs` (chạy `caiDat` một lần: tạo tab Số liệu bản đầy đủ, Số liệu Lite, Bản đồ Lite, Tổng hợp, Lịch sử thống kê + hẹn giờ chụp số mỗi ngày 23h). Một URL /exec dán vào `APPS_SCRIPT_URL` (huy-chuong.html) và `SHARED_MAP_URL` (milk-medal/app.js); chưa dán thì chỉ hiện số của máy.
- Mục "📊 Thống kê tập thể sữa mẹ" cuối huy-chuong.html: đọc `?a=tk` (cả hai bản), lọc Toàn bộ / Việt Nam (theo tỉnh).

## Giá

- Dùng thử 72 giờ mỗi thiết bị (localStorage `bbt-thu`).
- Sau đó: 6 tháng 660.000đ hoặc 12 tháng 990.000đ.
- Hết hạn thì hiện bảng gói, không khoá cứng.

## Icon

Giọt sữa viền vàng của chị Hồng; ghim tim vàng cho NCSM. Trang chủ: NCSM (định vị) dùng giọt vàng, Báo cáo vi phạm Luật QC dùng giọt đỏ, hai dòng liền nhau; tab báo vi phạm trong NCSM mở thẳng module Báo cáo.

## Sách 68

- 3 mục: Sách đọc, Sách nghe, Mini game, kèm nút đổi ngôn ngữ (26 ngôn ngữ qua Google Translate).
- Sách nói: 70/70 file. 67 file giọng Thùy Khánh từ archive.org (sachnoiapp); 3 bài `nn-35`, `nn-52`, `nn-58` là giọng máy HoaiMy (edge-tts, vi-VN-HoaiMyNeural).

## Việc còn dở

1. Số tài khoản để thêm QR chuyển khoản.
2. Kiểm Google Apps Script có trả về tên gói 6/12 tháng; nếu không, mọi mã tính 12 tháng.
3. Chọn giọt cho Mẹ Sữa (xanh dương hay xanh lá). Ô Mini game đã dùng `bt/giot-nhieu-mau.png` (5 giọt nhiều màu, chị chốt 03/12).
4. Chị chốt 03/12: bản Lite toàn cầu (`milk-medal/`) miễn phí hoàn toàn. Trong app chính, NCSM và Quạt Thần vẫn cần Pro.
5. ~~Bổ sung 3 file audio thiếu.~~ Đã xong (03/12/2026): `nn-35`, `nn-52`, `nn-58` tạo bằng giọng máy HoaiMy (edge-tts), không phải giọng Thùy Khánh.

## Lưu ý

- Phiên Remote Control trên laptop cũng sửa repo này: luôn `git pull` trước khi sửa.
- Mỗi lần deploy tăng số `C` của `sw.js` (hiện v4, stale-while-revalidate). Người dùng đóng hẳn app rồi mở lại hai lần mới thấy bản mới.
- Commit mốc: `d912da3`, `06f1004`, `2d710a8`, `f9f9efa`, `83136a4`, `e314ec2`, `532e07f`.

## Mini app quốc tế Huy chương sữa mẹ (02/12)

- Thư mục `milk-medal/` ở gốc repo, link riêng `vietwise.github.io/68-milk-myths/milk-medal/`. Xem `milk-medal/README.md`.
- Bản Betibuti chính vẫn giữ nguyên `huy-chuong.html`; sửa công thức thì sửa ở cả hai nơi (`MMT`/`mmtUsd` trong huy-chuong.html, `MMT_USD`/`mmtUsd` trong milk-medal/app.js).
