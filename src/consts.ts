import { AxiosResponse } from "axios";

export const emptyOptions = [{ value: "", label: "" }];

export const initMsgObj = {
  show: false,
  msg: "",
  isError: false,
};

export const FormVerify = {
  required: { required: true },
  email: {
    required: true,
    pattern: {
      value: /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Z|a-z]{2,4}$/,
      message: "請輸入正確的Email格式",
    },
  },
  phone: {
    pattern: {
      value:
        /(\d{2,3}-?|\(\d{2,3}\))\d{3,4}-?\d{4}|09\d{2}(\d{6}|-\d{3}-\d{3})/,
      message: "請輸入正確的電話號碼格式",
    },
  },
  time: {
    pattern: {
      value: /([01]?[0-9]|2[0-3]):[0-5][0-9]/,
      message: "請輸入正確的時間格式",
    },
  },
  day: {
    pattern: {
      value: /^(0[1-9]|[1-2][0-9]|3[0-1])$/,
      message: "請輸入正確的日期格式",
    },
  },
  // quarter: {
  //   pattern: {
  //     value: /^(0[1-9]|1[0-2])\/(0[1-9]|[1-2][0-9]|3[0-1])$/,
  //     message: "請輸入正確的每季日期格式",
  //   },
  // },
  month_day: {
    pattern: {
      value: /^(0[1-9]|1[0-2])\/(0[1-9]|[1-2][0-9]|3[0-1])$/,
      message: "請輸入正確的日期格式",
    },
  },
};

/** 日期轉換 */
export const formatDate = (date: Date | null) => {
  if (!date) return "";
  const year = date.getFullYear();
  const month = date.getMonth() + 1;
  let monthStr = month.toString();
  if (month < 10) {
    monthStr = `0${month}`;
  }
  const day = date.getDate();
  let dayStr = day.toString();
  if (day < 10) {
    dayStr = `0${day}`;
  }
  return `${year}-${monthStr}-${dayStr}`;
};

/** 日期轉換 年 */
export const formatDateToYear = (date: Date | null) => {
  const dateStr = formatDate(date);
  return dateStr.split("-")[0];
};

/** 日期轉換 月 */
export const formatDateToMonth = (date: Date | null) => {
  const dateStr = formatDate(date);
  return dateStr.split("-")[1];
};

/** 日期轉換 年月 */
export const formatDateToYearMonth = (date: Date | null) => {
  if (date === null) return "";
  const dateStr = formatDate(date);
  return `${dateStr.split("-")[0]}-${dateStr.split("-")[1]}`;
};

/** 時間轉換 */
export const formatDateTime = (str: string) => {
  return str.replace(/:/g, "");
};

/** 時間轉換Add點 */
export const DateTimeAddDot = (str: string) => {
  return str.slice(0, 2) + ":" + str.slice(2);
};

/** 前三個月日期 */
export const getDateThreeMonthAgo = (date: Date) => {
  let year = date.getFullYear();
  let month = date.getMonth();
  const day = date.getDate();
  if (month < 3) {
    year = year - 1;
    month = month + 12 - 3;
  } else {
    month = month - 3;
  }
  return new Date(year, month, day);
};

export interface IblobDownload {
  (response: AxiosResponse<Blob>, fileName?: string): void;
}

export const checkInvalidDate = (date: string) => {
  return isNaN(new Date(date).valueOf());
};
export const checkIsDate = (date: string) => {
  return !isNaN(Date.parse(date));
};

export const checkDate = (date: string) => {
  return /\d{3}\/(0[1-9]|1[0-2])\/(0[1-9]|[12][0-9]|3[01])/.test(date);
};

export const dateToAD = (date: string, type?: string) => {
  let dateString = "";
  if (type === "year") {
    const increase = Number(date) < 1911 ? 1911 : 0;
    return (dateString = `${Number(date) + increase}/01/01`);
  }
  if (type === "yearMonth") {
    const dateArr = date.replace(/_/g, "").split("/");
    const increase = Number(dateArr[0]) < 1911 ? 1911 : 0;
    return (dateString = `${Number(dateArr[0]) + increase}/${dateArr[1]}/01`);
  }
  const arr = date.replace(/_/g, "").split("/");
  if (arr[0]) {
    const increase = Number(arr[0]) < 1911 ? 1911 : 0;
    dateString = `${Number(arr[0]) + increase}/${arr[1]}/${arr[2]}`;
  }
  return dateString;
};

export const nullToEmpty = (value: string | null | number) => {
  return value === null
    ? ""
    : typeof value === "number"
    ? String(value)
    : value;
};
