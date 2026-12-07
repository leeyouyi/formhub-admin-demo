import { Ioption, IRequestList } from "api/common";

export interface CalendarsPayload {
  dayTypeOptions: Ioption[];
}
export interface CalendarsReq extends IRequestList {
  year: string;
  month: string;
  dayTypes: string;
}

export interface CalendarsRes {
  date: string;
  dayTypeName: string;
  memo: string;
  lastModifiedUser: string;
  lastModifiedAt: string;
}

export interface CalendarsOneReq {
  date: string;
}

export interface CalendarsOneRes {
  date: string;
  dayType: string;
  memo: string;
}
export interface CalendarsListReq {
  date: string;
}
export interface CalendarsListRes {
  date: string;
  dayType: string;
  dayTypeName: string;
  memo: string;
}

export interface CalendarsSaveReq {
  date: string;
  dayType: string;
  memo: string;
}

export interface CalendarsDeleteReq {
  date: string;
}
