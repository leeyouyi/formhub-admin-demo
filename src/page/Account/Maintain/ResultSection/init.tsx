import { UseFormReturn } from "react-hook-form";
import { MaintainForm } from "../init";

export enum EnumDetail {
  id = "id",
  agencyName = "agencyName",
  unitName = "unitName",
  loginId = "loginId",
  name = "name",
  status = "status",
  statusName = "statusName",
  fnc = "fnc",
}
export interface Idetail {
  [EnumDetail.id]: string;
  [EnumDetail.agencyName]: string;
  [EnumDetail.unitName]: string;
  [EnumDetail.loginId]: string;
  [EnumDetail.name]: string;
  [EnumDetail.status]: string;
  [EnumDetail.statusName]: string;
}

export const columns = [
  {
    title: "使用者公司",
    field: EnumDetail.agencyName,
  },
  {
    title: "使用者部門",
    field: EnumDetail.unitName,
  },
  {
    title: "使用者帳號",
    field: EnumDetail.loginId,
  },
  {
    title: "使用者姓名",
    field: EnumDetail.name,
  },
  {
    title: "使用者狀態",
    field: EnumDetail.statusName,
  },
  {
    title: "選項",
    field: EnumDetail.fnc,
    width: "100px",
  },
];

export const useInitDetail = (): Idetail[] => [];
export const useInitRowDetail = (): Idetail => ({
  [EnumDetail.id]: "",
  [EnumDetail.agencyName]: "",
  [EnumDetail.unitName]: "",
  [EnumDetail.loginId]: "",
  [EnumDetail.name]: "",
  [EnumDetail.status]: "",
  [EnumDetail.statusName]: "",
});

export interface ResultSectionProps {
  formReturn: UseFormReturn<MaintainForm>;
}
