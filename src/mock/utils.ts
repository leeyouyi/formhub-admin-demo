/** Mock 後端共用工具：回應格式與原後端 API 相同 { code, msg, payload } */

export class WarningError extends Error {}

export const ok = <T>(payload: T | null = null, msg: string | null = null) => ({
  code: "200",
  msg,
  payload,
});

export const fail = (code: string, msg: string | null) => ({
  code,
  msg,
  payload: null,
});

export const blank = (v: unknown) =>
  v === undefined || v === null || String(v).trim() === "";

export const str = (v: unknown) =>
  typeof v === "string" ? v : v == null ? "" : String(v);

/** 對應 Spring Data Page 的分頁格式 */
export const toPage = <T>(
  all: T[],
  q: Record<string, unknown> = {}
) => {
  const number = Number(q.pageNumber ?? 0) || 0;
  const size = Number(q.pageSize ?? 20) || 20;
  const totalElements = all.length;
  const totalPages = Math.ceil(totalElements / size);
  const content = all.slice(number * size, number * size + size);
  return {
    content,
    number,
    size,
    totalElements,
    totalPages,
    empty: content.length === 0,
    first: number === 0,
    last: number + 1 >= totalPages,
  };
};

const pad = (n: number) => String(n).padStart(2, "0");

/** yyyy-MM-dd */
export const ymd = (d: Date) =>
  `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;

/** yyyy/MM/dd HH:mm:ss（畫面顯示用） */
export const stamp = (d: Date) =>
  `${ymd(d).replace(/-/g, "/")} ${pad(d.getHours())}:${pad(
    d.getMinutes()
  )}:${pad(d.getSeconds())}`;

export const daysFromNow = (n: number, hour = 9) => {
  const d = new Date();
  d.setDate(d.getDate() + n);
  d.setHours(hour, (n * 7 + 13) % 60, (n * 11) % 60, 0);
  return d;
};

let seq = 1000;
export const nextId = (prefix = "ID") => `${prefix}${++seq}`;

export const like = (value: unknown, keyword: unknown) =>
  blank(keyword) || str(value).toLowerCase().includes(str(keyword).toLowerCase());
