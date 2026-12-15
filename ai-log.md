# Nhật ký giao việc

## 1. Lời giao đã dùng

| Lần | Lời giao (chép nguyên văn) | Agent trả về gì | Bạn kiểm thế nào |
|---|---|---|---|
| 1 | "Trước khi đổi gì, thử đủ ba tiêu chí của spec cũ docs/specs/duration-limit.md trên bản đang chạy, ghi tiêu chí nào không đạt." | docs/baseline-check.md: 5 ca, tiêu chí 3 không đạt (đổi giờ 08:00–12:00 vẫn được, lịch cũ bị hủy) | Đọc `show:bookings`: dòng id 1 có `cancelled_at`, có dòng mới 08:00–12:00; xem server/index.js thấy nhánh reschedule không gọi `checkDuration` |
| 2 | "Sửa spec theo docs/change-request.md: Mai tối đa 4 giờ, hai phòng kia 2 giờ, lịch đã đặt không đụng. Chốt thêm các trường hợp tin nhắn chưa nói, nhất là lịch dài đã có. Chưa sửa code." | Spec bản 2: quy tắc R1–R5, trường hợp chốt C1–C5, 7 tiêu chí | Đọc từng câu của chị Linh đối chiếu R1–R5; tiêu chí nào cũng có ca đúng ngưỡng và ca vượt 1 phút |
| 3 | "Lập lại plan theo spec bản 2, có cả việc sửa chỗ không đạt ở bước kiểm đầu. Mỗi task ghi file sửa, kết quả, cách kiểm có dữ liệu. Chưa sửa code." | Plan 5 task (task 1 sửa chỗ không đạt, task 2 hàm theo phòng, task 3 nối vào, task 4 lịch cũ, task 5 nghiệm thu) | Đối chiếu: mỗi quy tắc R1–R5 có task; task 1 làm riêng với luật cũ để kiểm sửa lỗi tách khỏi đổi luật |
| 4 | "Làm đúng plan, theo thứ tự task 1 → 3, không sửa db.js." | Sửa server/index.js, server/duration.js | Task 1 gọi API đổi giờ 08:00–12:00: 400; task 2 gọi hàm với 8 cặp; task 3 và 4 bấm thử trên web |
| 5 | "Thử lại toàn bộ theo spec mới, điền bảng Phòng / Thao tác / Thời lượng / Phải thấy / Thấy." | docs/test-after.md, 19 dòng, ảnh evidence/after-*.png | Đối chiếu từng dòng với dữ liệu trong bảng bookings |

Ghi chú trung thực: tôi vừa là người giao việc vừa là agent thực hiện; các lời giao ở trên là kế hoạch làm việc tôi đã viết rồi làm theo, không gọi agent riêng.

## 2. Quyết định đã chốt

| Tình huống | Bạn chọn | Lý do |
|---|---|---|
| Thứ tự làm | Kiểm bản cũ → sửa spec → lập lại plan → sửa code → kiểm theo spec mới | Đúng quy tắc bài |
| Lịch dài đã có | Không sửa, không hủy, vẫn hiện, hủy được (C1) | Chị Linh: "đừng đụng vào" |
| Đổi giờ lịch cũ dài hơn giới hạn | Tính như lịch mới: phải trong giới hạn phòng (C2) | Spec cũ đã nói giới hạn áp dụng cả khi đổi giờ; nếu cho giữ độ dài quá hạn thì giới hạn vô nghĩa |
| Giới hạn tối thiểu 15 phút | Giữ cho mọi phòng, kể cả Mai | Tin nhắn không nói đổi |
| Nơi lưu giới hạn | Bảng theo mã phòng trong server/duration.js, không thêm cột vào rooms | Không đổi cấu trúc dữ liệu, lịch cũ không bị đụng; đủ cho yêu cầu |
| Sửa lỗi đổi giờ | Task 1 riêng, làm trước khi đổi luật | Biết lỗi nào do cái nào |
| Lời báo lỗi | Nêu tên phòng và giới hạn | Chị Linh muốn biết rõ; 2 phòng khác nhau thì lời báo phải khác |

## 3. Một chỗ agent làm lệch, làm thiếu hoặc tự đoán

- Lệch gì: spec cũ ghi áp dụng cả khi đổi giờ, nhưng code chỉ kiểm khi đặt mới. Plan cũ có task "đặt mới và đổi giờ đều kiểm" nhưng cách kiểm chỉ "đặt thử 3 giờ" nên không bắt được.
- Phát hiện bằng cách nào: bấm thử đủ tiêu chí 3 cũ trên web: đổi giờ thành 08:00–12:00 không báo lỗi, `show:bookings` thấy dòng cũ bị hủy và có dòng mới dài 4 giờ.
- Đã xử lý và kiểm lại ra sao: task 1 thêm kiểm trong nhánh đổi giờ (gọi API: 400 thay vì 200), sau đó giới hạn theo phòng; thử lại 19 ca trong docs/test-after.md đều đạt, kể cả ca 5a (chính là tiêu chí đã hỏng).
- Một lỗi của chính tôi trong lúc thử: lần đầu viết tệp máy chủ phụ bằng Python bị lỗi mã hóa làm tệp rỗng, máy chủ phụ không chạy; phát hiện vì gọi không có phản hồi, viết lại tệp rồi chạy lại. Không ảnh hưởng kết quả đã ghi vì chạy kiểm sau đó.
