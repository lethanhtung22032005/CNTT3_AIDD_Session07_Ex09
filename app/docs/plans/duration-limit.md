# Plan: Giới hạn thời lượng theo phòng (bản 2)

Theo docs/specs/duration-limit.md bản 2. Kết quả kiểm bản cũ (docs/baseline-check.md): tiêu chí 3 cũ không đạt vì đổi giờ chưa kiểm thời lượng, nên task 1 sửa việc này trước khi đổi luật.
Làm theo thứ tự 1 → 5; mỗi task kiểm đạt mới sang task sau. Chạy `npm run server` và `npm run dev`; xem dữ liệu bằng `npm run show:bookings`. Muốn dữ liệu ban đầu thì tắt server, xóa server/data.db, chạy lại.

## Task 1. Sửa chỗ không đạt: đổi giờ phải kiểm thời lượng (luật vẫn 2 giờ cho mọi phòng)
- File sửa: server/index.js (nhánh PATCH reschedule).
- Kết quả mong đợi: đổi giờ vượt giới hạn bị từ chối trước khi hủy dòng cũ; lịch cũ còn nguyên.
- Cách kiểm: Lịch của tôi → "Họp nhóm tuần" → Đổi giờ → 08:00–12:00 → Lưu giờ → thấy lời báo "Mỗi lịch dài tối đa 2 giờ", thẻ vẫn 09:00–10:00; `show:bookings`: dòng id 1 `cancelled_at` rỗng, không có dòng mới. Đổi thành 09:00–11:00 thì lưu được.

## Task 2. Hàm kiểm thời lượng theo phòng
- File sửa: server/duration.js (chưa nối vào server).
- Kết quả mong đợi: hàm nhận mã phòng, giờ bắt đầu, giờ kết thúc; Mai (mã 3) tối đa 240 phút, phòng khác 120; tối thiểu 15; lời báo nêu tên phòng và giờ.
- Cách kiểm: `node` gọi hàm với các cặp (mã phòng, phút): (1,14) từ chối ngắn; (1,15) ok; (1,120) ok; (1,121) từ chối "Phòng Sen cho đặt tối đa 2 giờ"; (2,121) từ chối; (3,240) ok; (3,241) từ chối "Phòng Mai cho đặt tối đa 4 giờ"; (3,14) từ chối ngắn.

## Task 3. Nối hàm vào đặt mới và đổi giờ
- File sửa: server/index.js.
- Kết quả mong đợi: cả hai thao tác dùng hàm của task 2 theo phòng của lịch; không đổi chỗ nào khác.
- Cách kiểm: làm các bước 1–6 của tiêu chí nghiệm thu trên web (đặt mới trong màn Đặt phòng, đổi giờ trong Lịch của tôi), ghi vào bảng ở docs/test-after.md.

## Task 4. Lịch đã có không bị đụng
- File sửa: không sửa db.js; không thêm lệnh nào chạy lúc khởi động máy chủ.
- Kết quả mong đợi: lịch cũ dài hơn giới hạn vẫn nguyên.
- Cách kiểm: thêm sẵn lịch Sen 17/12/2026 08:00–11:00 "Đào tạo cũ" của Nam; chụp `show:bookings`; tắt và chạy lại server; chụp lại, dòng đó không đổi. Lịch của tôi vẫn hiện thẻ đó, hủy được; đổi giờ 08:00–11:00 bị từ chối, 08:00–10:00 được (tiêu chí 7).

## Task 5. Nghiệm thu
- Không sửa code. Chạy lại cả 7 tiêu chí spec mới từ dữ liệu ban đầu, điền bảng Phòng / Thao tác / Thời lượng / Phải thấy / Thấy (docs/test-after.md), chụp ảnh vào evidence/. `npm run build` chạy được (bước phụ).
