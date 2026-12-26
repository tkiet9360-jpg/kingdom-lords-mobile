# Kingdoms & Lords Mobile — mã nguồn tái xây dựng

Dự án này là bản tái xây dựng độc lập lấy cảm hứng từ lối chơi Kingdoms & Lords (2012), không phải mã nguồn gốc của Gameloft và không chứa tài nguyên độc quyền chưa được cấp phép.

## Chạy thử

Mở GitHub Pages: https://tkiet9360-jpg.github.io/kingdom-lords-mobile/

Dự án hiện có bản chơi thử Canvas trong `index.html`. Thư mục `src/` là nền tảng mã nguồn mô-đun đang được tách dần: kinh tế, chiến đấu, lưu game và lưới isometric. Các module dùng JavaScript ES Modules.

## Cấu trúc

- `src/engine/constants.js`: định nghĩa tài nguyên, công trình, đơn vị.
- `src/engine/economy.js`: chi phí, thu thập và sản lượng.
- `src/engine/battle.js`: sức mạnh đội hình và tương khắc.
- `src/engine/save.js`: tạo mới, lưu, tải và xuất/nhập tiến trình.
- `src/world/tiles.js`: chuyển tọa độ lưới isometric.
- `data/units.json`: dữ liệu quân đội.

## Nguyên tắc

Ưu tiên chơi offline, lưu trên thiết bị, tương thích trình duyệt di động. Không cần máy chủ để chạy bản chơi đơn. Tài nguyên đồ họa sẽ được tạo mới hoặc chỉ thêm khi có quyền sử dụng.
