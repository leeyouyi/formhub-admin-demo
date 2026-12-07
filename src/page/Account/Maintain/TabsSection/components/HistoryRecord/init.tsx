import { BasicInfo, Notification } from "api/account/maintain/type";
import { MaintainForm } from "page/Account/Maintain/init";
import { UseFormReturn } from "react-hook-form";

export enum EnumDetail {
  id = "id",
  logDate = "logDate",
  modifyTypeName = "modifyTypeName",
  fnc = "fnc",
}
export interface Idetail {
  [EnumDetail.id]: string;
  [EnumDetail.logDate]: string;
  [EnumDetail.modifyTypeName]: string;
}

export const columns = [
  {
    title: "異動日期",
    field: EnumDetail.logDate,
  },
  {
    title: "異動項目",
    field: EnumDetail.modifyTypeName,
  },
  {
    title: "選項",
    field: EnumDetail.fnc,
  },
];

export const useInitDetail = (): Idetail[] => [];

export interface HistoryRecordForm {
  detail: Idetail[];
  info: BasicInfo;
  notification: Notification;
}

export interface HistoryRecordProps {
  formReturn: UseFormReturn<MaintainForm>;
}
