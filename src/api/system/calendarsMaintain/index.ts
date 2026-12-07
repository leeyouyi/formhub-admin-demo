import apiAxios from "api/apiAxios";
import { AxiosResponse } from "axios";
import { IpayloadList, IResponse } from "api/common";
import {
  CalendarsOneReq,
  CalendarsOneRes,
  CalendarsPayload,
  CalendarsReq,
  CalendarsRes,
  CalendarsSaveReq,
  CalendarsDeleteReq,
  CalendarsListReq,
  CalendarsListRes,
} from "./type";

const baseService = "/common";

/** 假⽇檔網⾴預載資料 */
const preload = (): Promise<AxiosResponse<IResponse<CalendarsPayload>>> =>
  apiAxios.get<IResponse<CalendarsPayload>>(`${baseService}/calendars/preload`);

/** 查詢假⽇檔清單 */
const getCalendars = (
  req: CalendarsReq
): Promise<AxiosResponse<IResponse<IpayloadList<CalendarsRes>>>> =>
  apiAxios.get<IResponse<IpayloadList<CalendarsRes>>>(
    `${baseService}/calendars`,
    {
      params: req,
    }
  );

/** 查詢假⽇檔資料明細(單筆) */
const getOneCalendar = (
  req: CalendarsOneReq
): Promise<AxiosResponse<IResponse<CalendarsOneRes>>> =>
  apiAxios.get<IResponse<CalendarsOneRes>>(
    `${baseService}/calendars/${req.date}`
  );

/** 查詢假⽇檔資料維護清單 */
const getCalendarList = (
  req?: CalendarsListReq
): Promise<AxiosResponse<IResponse<CalendarsListRes[]>>> =>
  apiAxios.get<IResponse<CalendarsListRes[]>>(`${baseService}/calendars/list`, {
    params: req,
  });

/** 儲存假⽇檔資料 */
const saveCalendar = (
  req: CalendarsSaveReq
): Promise<AxiosResponse<IResponse<null>>> =>
  apiAxios.post<IResponse<null>>(`${baseService}/calendars`, req);

/** 刪除假⽇檔(單筆) */
const deleteCalendar = (
  req: CalendarsDeleteReq
): Promise<AxiosResponse<IResponse<null>>> =>
  apiAxios.delete<IResponse<null>>(`${baseService}/calendars/${req.date}`);

export const calendarsApi = {
  preload,
  getCalendars,
  getOneCalendar,
  saveCalendar,
  deleteCalendar,
  getCalendarList,
};
