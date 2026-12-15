# Kiểm bản đang chạy theo spec cũ (docs/specs/duration-limit-v1.md)

Làm trước khi sửa bất cứ gì. Bấm thử trên web (Playwright), đọc dữ liệu từ bảng bookings; dữ liệu ban đầu, mỗi ca dùng ngày khác nhau để khỏi trùng giờ.

| Tiêu chí cũ | Thao tác | Phải thấy | Thấy | Kết quả |
|---|---|---|---|---|
| 1a | Phòng Sen, đặt mới 09:00–11:00 | thành công | "Đã đặt phòng"; có dòng mới | ĐẠT |
| 1b | Phòng Sen, đặt mới 09:00–11:01 | bị từ chối | "Mỗi lịch dài tối đa 2 giờ"; không có dòng mới | ĐẠT |
| 2a | Phòng Sen, đặt mới 09:00–09:15 | thành công | "Đã đặt phòng" | ĐẠT |
| 2b | Phòng Sen, đặt mới 09:00–09:14 | bị từ chối | "Mỗi lịch cần dài ít nhất 15 phút" | ĐẠT |
| 3 | Đổi giờ "Họp nhóm tuần" (Sen, 09:00–10:00) thành 08:00–12:00 | bị từ chối, lịch cũ giữ nguyên | không có lời báo lỗi; dòng id 1 bị hủy (`cancelled_at` có giờ), dòng mới id 6 là 08:00–12:00 (4 giờ) | **KHÔNG ĐẠT** |

Nguyên nhân (đọc code sau khi thử): nhánh `PATCH /api/bookings/:id/reschedule` trong server/index.js không gọi `checkDuration`; chỉ nhánh đặt mới có gọi. Plan cũ có task 2 "đặt mới và đổi giờ đều kiểm" nhưng cách kiểm chỉ là "đặt thử 3 giờ" (đặt mới), nên lỗi đổi giờ lọt qua. Plan mới có task 1 sửa việc này trước.
