/** 本地时区 getter，禁止用 toISOString（UTC+8 下会跨日） */
export const formatDate = (date: Date) =>
  `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(
    date.getDate(),
  ).padStart(2, "0")}`;
