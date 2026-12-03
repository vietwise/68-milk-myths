# Wise-GDP-Calculator · Huy chương sữa mẹ (mini app quốc tế, trước tên Betibuti Lite)

Mini app độc lập tách từ `betibuti/huy-chuong.html`, chia sẻ bằng link riêng:
https://vietwise.github.io/68-milk-myths/milk-medal/ (thêm `?lang=xx` để mở sẵn một ngôn ngữ, ví dụ `?lang=vi`).

## Có gì
- **Bước 1 – Tính giá trị sữa mẹ:** số tháng bú, nhiều bé, số lít, USD và tiền tệ đã chọn. Công thức giữ nguyên bản Betibuti (bảng Mothers' Milk Tool tháng 1–36, từ tháng 37 nối nhịp năm thứ ba). Tính tới 120 tháng; nhập quá 120 tháng thì số giữ ở mức 120 tháng và thành **Huy chương Vô cực** (chị Hồng 02/12).
- **Bước 2 – Tạo huy chương:** loại (tháng, 72 giờ, Vô cực, của mẹ), màu, nền, châu ngọc, in giá trị theo tiền địa phương hoặc USD.
- **Bước 3 – Khoe:** ảnh 1080×1080, chia sẻ, Facebook, WhatsApp (tiếng Việt: Zalo), tải ảnh, chép chữ.
- **Kệ huy chương:** mốc 72 giờ, 1, 6, 12, 24, 36, 48, 60, 120 tháng và Vô cực.
- **Thống kê toàn cầu (cuối trang):** tổng số mẹ, bé, lít sữa và giá trị, lọc theo châu lục và quốc gia, kèm bảng 10 quốc gia dẫn đầu. Người dùng chọn quốc gia ở Bước 1; ô "Góp số liệu" bật sẵn, chỉ gửi quốc gia, số bé, tháng, lít, giá trị (không tên, không ngày sinh, không vị trí); bỏ tick là rút số liệu.
- **Bản đồ sữa mẹ toàn cầu:** Leaflet + OpenStreetMap, vị trí làm tròn ~2 km, chỉ lưu khi người dùng đồng ý, ẩn được.
- Chân trang: "Design by Hong Le" dẫn về app sách 68 Milk Myths.

## Ngôn ngữ
22 ngôn ngữ dịch sẵn (`i18n.js`: en, vi; `i18n-more.js`: es, fr, pt, de, it, ru, tr, ar, hi, bn; `i18n-asia.js`: id, ms, th, km, zh-CN, zh-TW, ja, ko, fil, sw) và mục "Ngôn ngữ khác" dùng Google Dịch. Chữ thiếu ở ngôn ngữ nào sẽ hiện tiếng Anh. Khẩu hiệu `slogan` ("Little babies breastfed – a valuable and sustainable GDP contributor") có bản dịch riêng cho từng ngôn ngữ.

## Tiền tệ
Ô chọn tiền tệ (45 loại). Mặc định theo vùng của máy, nếu không có thì theo ngôn ngữ. Tỷ giá trong `TIEN` (app.js) là số tham khảo, người dùng sửa được; VND giữ 25.500 như bản Betibuti.

## Kho chung cho bản đồ
Chưa dán `SHARED_MAP_URL` trong `app.js` thì mỗi máy chỉ thấy chấm và số liệu của mình (bản đồ và thống kê dùng chung một URL; số liệu thống kê nằm ở tab "Thống kê" của Google Sheet). Mã Google Apps Script: `apps-script/ban-do-toan-cau.gs` (hướng dẫn ở đầu file).

## Tệp
`index.html` (giao diện), `app.js` (logic), `i18n*.js` (chữ), `img/` (ảnh huy chương, logo), `vendor/leaflet/` (Leaflet 1.9.4, BSD-2).
