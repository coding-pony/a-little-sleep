import { WEEK_LABELS } from "../data/seeds";

export function isSameDate(left, right) {
  return (
    left.getFullYear() === right.getFullYear() &&
    left.getMonth() === right.getMonth() &&
    left.getDate() === right.getDate()
  );
}

export function toDateKey(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function formatDate(date) {
  return `${date.getMonth() + 1} 月 ${date.getDate()} 日`;
}

export function timeHM(date) {
  return `${String(date.getHours()).padStart(2, "0")}:${String(date.getMinutes()).padStart(2, "0")}`;
}

export function toDatetimeLocal(value) {
  const date = new Date(value);
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  const hour = String(date.getHours()).padStart(2, "0");
  const minute = String(date.getMinutes()).padStart(2, "0");
  return `${year}-${month}-${day}T${hour}:${minute}`;
}

export function getLastNDays(dayCount) {
  const days = [];
  const today = new Date();

  for (let index = dayCount - 1; index >= 0; index -= 1) {
    const day = new Date(today);
    day.setDate(today.getDate() - index);
    day.setHours(0, 0, 0, 0);
    days.push(day);
  }

  return days;
}

export function sortRecords(records) {
  return records.slice().sort((left, right) => new Date(right.startTime) - new Date(left.startTime));
}

export function getTodayHeading(date = new Date()) {
  return `${date.getMonth() + 1} 月 ${date.getDate()} 日 · 星期${WEEK_LABELS[date.getDay()]} · 阴 18°C`;
}
