import { OperatorLogForm } from "page/System/OperatorLog/init";
import { UseFormReturn } from "react-hook-form";

export enum EnumDetail {
  id = "id",
  agencyName = "agencyName",
  unitName = "unitName",
  loginId = "loginId",
  loginUserName = "loginUserName",
  functionName = "functionName",
  authorizationName = "authorizationName",
  sourceIp = "sourceIp",
  happenAt = "happenAt",
  response = "response",
  fnc = "fnc",
}
export interface Idetail {
  [EnumDetail.id]: string;
  [EnumDetail.agencyName]: string;
  [EnumDetail.unitName]: string;
  [EnumDetail.loginId]: string;
  [EnumDetail.loginUserName]: string;
  [EnumDetail.functionName]: string;
  [EnumDetail.authorizationName]: string;
  [EnumDetail.sourceIp]: string;
  [EnumDetail.happenAt]: string;
  [EnumDetail.response]: string;
}

export const columns = [
  {
    title: "公司別",
    field: EnumDetail.agencyName,
  },
  {
    title: "部門別",
    field: EnumDetail.unitName,
  },
  {
    title: "使用者帳號/使用者名稱",
    field: EnumDetail.loginId,
  },
  {
    title: "功能名稱",
    field: EnumDetail.functionName,
  },
  {
    title: "操作項目",
    field: EnumDetail.authorizationName,
  },
  {
    title: "作業時間",
    field: EnumDetail.happenAt,
  },
  {
    title: "來源IP",
    field: EnumDetail.sourceIp,
  },
  {
    title: "畫面輸出/入資訊",
    field: EnumDetail.fnc,
  },
];

export const useInitViewDetail = (): Idetail[] => [];

export interface ViewSectionProps {
  formReturn: UseFormReturn<OperatorLogForm>;
}
