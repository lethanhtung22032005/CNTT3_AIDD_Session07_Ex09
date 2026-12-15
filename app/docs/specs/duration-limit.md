# Spec: Giới hạn thời lượng một lịch (bản 2, theo tin nhắn mới của chị Linh)

Bản cũ: docs/specs/duration-limit-v1.md. Tin nhắn: docs/change-request.md.

## Vấn đề
Có người giữ phòng cả ngày rồi chỉ dùng một tiếng. Phòng Mai hay dùng cho đào tạo nên cần được đặt dài hơn.

## Phạm vi
- Làm: giới hạn thời lượng một lịch theo phòng, áp dụng khi **đặt mới** và khi **đổi giờ**.
  - Phòng Mai: từ 15 phút đến 4 giờ.
  - Phòng Sen, Phòng Trúc: từ 15 phút đến 2 giờ (như cũ).
- Không làm: hạn mức theo người; sửa, hủy hay chuyển các lịch đã đặt trước đây; thêm hay đổi phòng; đổi phòng của một lịch.

## Quy tắc
| Mã | Quy tắc |
|---|---|
| R1 | Giới hạn tối đa theo phòng: Mai 4 giờ (240 phút); Sen, Trúc 2 giờ (120 phút). Đúng bằng giới hạn thì được, hơn 1 phút thì bị từ chối. |
| R2 | Giới hạn tối thiểu 15 phút cho mọi phòng (tin nhắn không nói đổi nên giữ nguyên). |
| R3 | Đặt mới và đổi giờ dùng cùng một luật; đổi giờ tính theo phòng của lịch đó (đổi giờ không đổi phòng). |
| R4 | Lịch bị từ chối thì không lưu; đổi giờ bị từ chối thì lịch cũ còn nguyên (không hủy, không đổi giờ). |
| R5 | "Mấy lịch đã đặt rồi thì thôi, đừng đụng vào": hệ thống không tự sửa, hủy, cắt ngắn hay đánh dấu lịch đã có, kể cả lịch dài hơn giới hạn của phòng. |

## Trường hợp tin nhắn chưa nói, đã chốt
- C1. Lịch đã có dài hơn giới hạn phòng (ví dụ lịch Phòng Sen 3 giờ đặt từ trước): vẫn hiện trong "Lịch của tôi", vẫn hủy được, không bị sửa (R5).
- C2. Muốn **đổi giờ** lịch đã có dài hơn giới hạn: tính như lịch mới, giờ mới phải trong giới hạn phòng. Muốn giữ nguyên độ dài quá hạn thì không được; muốn rút xuống trong giới hạn thì được.
- C3. Phòng Mai trước đây có giới hạn 2 giờ: lịch 2 đến 4 giờ ở Mai nay hợp lệ, lịch Mai cũ ngắn hơn không đổi.
- C4. Lời báo lỗi nêu tên phòng và giới hạn đúng của phòng đó.
- C5. Giới hạn nằm trong code theo mã phòng; thêm phòng mới thì mặc định 2 giờ.

## Lời báo lỗi
- Quá dài: `Phòng Mai cho đặt tối đa 4 giờ` hoặc `Phòng Sen cho đặt tối đa 2 giờ` (tên và giờ theo phòng).
- Quá ngắn: `Mỗi lịch cần dài ít nhất 15 phút`.

## Tiêu chí nghiệm thu
Dữ liệu ban đầu: Sen có "Họp nhóm tuần" 14/12 09:00–10:00; Mai có "Demo cho khách" 15/12 14:00–15:30; Trúc có "Phỏng vấn" 14/12 13:30–14:30. Với C1, thêm sẵn một lịch của Nam: Phòng Sen, 17/12/2026, 08:00–11:00, "Đào tạo cũ" (3 giờ).
1. Phòng Sen, đặt mới 09:00–11:00 thì thành công; 09:00–11:01 bị từ chối, lời báo nêu 2 giờ.
2. Phòng Trúc, đặt mới 2 giờ thì thành công; 2 giờ 1 phút bị từ chối.
3. Phòng Mai, đặt mới 09:00–13:00 (4 giờ) thì thành công; 09:00–13:01 bị từ chối, lời báo nêu 4 giờ.
4. Mọi phòng: dài 15 phút thì thành công; 14 phút bị từ chối (thử Sen và Mai).
5. Đổi giờ lịch Sen "Họp nhóm tuần" thành 08:00–12:00 hoặc 2 giờ 1 phút thì bị từ chối, lịch cũ còn nguyên.
6. Đổi giờ lịch Mai "Demo cho khách" thành 14:00–18:00 thì thành công (chuyển sang lịch mới theo quy ước hủy dòng cũ, thêm dòng mới); 14:00–18:01 bị từ chối, lịch cũ còn.
7. Lịch Sen 3 giờ có sẵn: vẫn hiện, bấm hủy được; thử lại: đổi giờ thành 08:00–11:00 bị từ chối, đổi thành 08:00–10:00 thì thành công. Sau khi khởi động lại máy chủ, dòng đó không đổi (R5).
