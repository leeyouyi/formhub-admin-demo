import { lazy } from "react";
import { RouteProps } from "react-router-dom";

const Announcement = lazy(async () => await import("page/System/Announcement"));
const CodeMaintain = lazy(async () => await import("page/System/CodeMaintain"));
const OperatorLog = lazy(async () => await import("page/System/OperatorLog"));
const CalendarMaintain = lazy(
  async () => await import("page/System/CalendarMaintain")
);

const path = "/system";

export enum EsystemRoute {
  公布欄 = `${path}/announcement`,
  系統使用者使用記錄查詢 = `${path}/operatorLog`,
  假日檔維護 = `${path}/calendarMaintain`,
  代碼檔維護作業 = `${path}/codeMaintain`,
}

/** 系統管理 router */
const route: RouteProps[] = [
  { path: EsystemRoute.公布欄, element: <Announcement /> },
  { path: EsystemRoute.系統使用者使用記錄查詢, element: <OperatorLog /> },
  { path: EsystemRoute.假日檔維護, element: <CalendarMaintain /> },
  { path: EsystemRoute.代碼檔維護作業, element: <CodeMaintain /> },
];
export default route;
