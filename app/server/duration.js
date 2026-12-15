export const MIN_MINUTES = 15;
export const DEFAULT_MAX_MINUTES = 120;
// Giới hạn riêng theo mã phòng; phòng không có trong danh sách dùng giới hạn mặc định.
export const MAX_MINUTES_BY_ROOM = {3: 240};

const toMinutes = (time) => {
  const [hours, minutes] = time.split(':').map(Number);
  return hours * 60 + minutes;
};

export function checkDuration(room, startTime, endTime) {
  const length = toMinutes(endTime) - toMinutes(startTime);
  const maxMinutes = MAX_MINUTES_BY_ROOM[room.id] ?? DEFAULT_MAX_MINUTES;
  if (length < MIN_MINUTES) return 'Mỗi lịch cần dài ít nhất 15 phút';
  if (length > maxMinutes) return `${room.name} cho đặt tối đa ${maxMinutes / 60} giờ`;
  return null;
}
