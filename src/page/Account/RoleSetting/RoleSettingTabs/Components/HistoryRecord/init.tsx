import { UseFormReturn } from "react-hook-form";
import { RoleSettingForm } from "../../init";

export enum EnumDetail {
  id = "id",
  no = "no",
  agencyCode = "agencyCode",
  agencyName = "agencyName",
  unitCode = "unitCode",
  unitName = "unitName",
  lastModifiedUserLoginId = "lastModifiedUserLoginId",
  lastModifiedUser = "lastModifiedUser",
  lastModifiedAt = "lastModifiedAt",
  fnc = "fnc",
}
export interface Idetail {
  [EnumDetail.id]: string;
  [EnumDetail.no]: string;
  [EnumDetail.agencyCode]: string;
  [EnumDetail.agencyName]: string;
  [EnumDetail.unitCode]: string;
  [EnumDetail.unitName]: string;
  [EnumDetail.lastModifiedUserLoginId]: string;
  [EnumDetail.lastModifiedUser]: string;
  [EnumDetail.lastModifiedAt]: string;
}

export const columns = [
  {
    title: "序號",
    field: EnumDetail.no,
  },
  {
    title: "使用者公司",
    field: EnumDetail.agencyName,
  },
  {
    title: "使用者單位",
    field: EnumDetail.unitName,
  },
  {
    title: "使用者代號",
    field: EnumDetail.lastModifiedUserLoginId,
  },
  {
    title: "使用者名稱",
    field: EnumDetail.lastModifiedUser,
  },
  {
    title: "異動時間",
    field: EnumDetail.lastModifiedAt,
  },
  {
    title: "選項",
    field: EnumDetail.fnc,
  },
];

export const useInitDetail = (): Idetail[] => [];

export interface HistoryRecordProps {
  formReturn: UseFormReturn<RoleSettingForm>;
}
