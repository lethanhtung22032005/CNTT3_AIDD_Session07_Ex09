# Thử sau khi sửa, theo spec mới (bản 2)

Bấm thử trên web (đặt mới ở màn Đặt phòng, đổi giờ ở Lịch của tôi) và đọc dữ liệu từ bảng bookings. Mỗi ca bắt đầu từ dữ liệu ban đầu. Ảnh: evidence/after-<mã>.png.

| Mã | Phòng | Thao tác | Thời lượng | Phải thấy | Thấy | Kết quả |
|---|---|---|---|---|---|---|
| 1a | Phòng Sen | đặt mới 09:00–11:00 | 2 giờ | thành công | "Đã đặt phòng", có dòng mới | ĐẠT |
| 1b | Phòng Sen | đặt mới 09:00–11:01 | 2 giờ 1 phút | từ chối, nêu 2 giờ | "Phòng Sen cho đặt tối đa 2 giờ", không dòng mới | ĐẠT |
| 2a | Phòng Trúc | đặt mới 09:00–11:00 | 2 giờ | thành công | "Đã đặt phòng" | ĐẠT |
| 2b | Phòng Trúc | đặt mới 09:00–11:01 | 2 giờ 1 phút | từ chối | "Phòng Trúc cho đặt tối đa 2 giờ" | ĐẠT |
| 3a | Phòng Mai | đặt mới 09:00–13:00 | 4 giờ | thành công | "Đã đặt phòng", có dòng mới | ĐẠT |
| 3b | Phòng Mai | đặt mới 09:00–13:01 | 4 giờ 1 phút | từ chối, nêu 4 giờ | "Phòng Mai cho đặt tối đa 4 giờ", không dòng mới | ĐẠT |
| 4a | Phòng Sen | đặt mới 09:00–09:15 | 15 phút | thành công | "Đã đặt phòng" | ĐẠT |
| 4b | Phòng Sen | đặt mới 09:00–09:14 | 14 phút | từ chối | "Mỗi lịch cần dài ít nhất 15 phút" | ĐẠT |
| 4c | Phòng Mai | đặt mới 09:00–09:15 | 15 phút | thành công | "Đã đặt phòng" | ĐẠT |
| 4d | Phòng Mai | đặt mới 09:00–09:14 | 14 phút | từ chối | "Mỗi lịch cần dài ít nhất 15 phút" | ĐẠT |
| 5a | Phòng Sen | đổi giờ "Họp nhóm tuần" thành 08:00–12:00 | 4 giờ | từ chối, lịch cũ còn | báo "Phòng Sen cho đặt tối đa 2 giờ"; thẻ vẫn 09:00–10:00; dòng id 1 không bị hủy, không dòng mới (sửa chỗ không đạt ở bước kiểm đầu) | ĐẠT |
| 5b | Phòng Sen | đổi giờ thành 09:00–11:01 | 2 giờ 1 phút | từ chối, lịch cũ còn | báo "Phòng Sen cho đặt tối đa 2 giờ"; thẻ vẫn 09:00–10:00; dòng id 1 còn | ĐẠT |
| 5c | Phòng Sen | đổi giờ thành 09:00–11:00 | 2 giờ | thành công | thẻ thành 09:00–11:00; dòng cũ hủy, dòng mới 09:00–11:00 | ĐẠT |
| 6a | Phòng Mai | đổi giờ "Demo cho khách" thành 14:00–18:00 | 4 giờ | thành công | thẻ thành 14:00–18:00; dòng mới 14:00–18:00 | ĐẠT |
| 6b | Phòng Mai | đổi giờ thành 14:00–18:01 | 4 giờ 1 phút | từ chối, lịch cũ còn | báo "Phòng Mai cho đặt tối đa 4 giờ"; thẻ vẫn 14:00–15:30; dòng cũ còn | ĐẠT |
| 7a | Phòng Sen, lịch cũ 3 giờ có sẵn | đổi giờ "Đào tạo cũ" thành 08:00–11:00 | 3 giờ | từ chối (C2) | báo "Phòng Sen cho đặt tối đa 2 giờ"; dòng cũ nguyên | ĐẠT |
| 7b | Phòng Sen, lịch cũ 3 giờ có sẵn | đổi giờ thành 08:00–10:00 | 2 giờ | thành công | thẻ thành 08:00–10:00 | ĐẠT |
| 7c | Phòng Sen, lịch cũ 3 giờ có sẵn | khởi động lại máy chủ rồi xem `show:bookings` | 3 giờ | không đổi (R5) | trước và sau khi chạy lại: hai bảng giống hệt, lịch 08:00–11:00 vẫn nguyên | ĐẠT |
| 7d | Phòng Sen, lịch cũ 3 giờ có sẵn | hủy lịch (PATCH cancel) | 3 giờ | hủy được | trả 200 | ĐẠT |

Kiểm riêng task 2 (hàm, không qua web): (Sen 14 phút) báo ngắn; (Sen 15, 120) null; (Sen 121) "Phòng Sen cho đặt tối đa 2 giờ"; (Trúc 121) từ chối; (Mai 240) null; (Mai 241) "Phòng Mai cho đặt tối đa 4 giờ"; (Mai 14) báo ngắn. `npm run build` chạy được (chỉ là bước phụ).

Lưu ý cách thử: dữ liệu được đặt lại giữa các ca bằng một máy chủ phụ chỉ dùng khi thử (không nằm trong sản phẩm); lịch "Đào tạo cũ" của 7a–7d được thêm bằng lệnh INSERT thẳng vào bảng, không qua web, vì đặt qua web sẽ bị từ chối. Ca 7d gọi API trực tiếp, không bấm nút trên web.
