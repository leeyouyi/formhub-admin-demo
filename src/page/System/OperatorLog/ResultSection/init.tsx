import { UseFormReturn } from "react-hook-form";
import { OperatorLogForm } from "../init";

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

export const useInitDetail = (): Idetail[] => [
  {
    [EnumDetail.id]: "xxx",
    [EnumDetail.agencyName]: "xxx",
    [EnumDetail.unitName]: "xxx",
    [EnumDetail.loginId]: "xxx",
    [EnumDetail.loginUserName]: "xxx",
    [EnumDetail.functionName]: "xxx",
    [EnumDetail.authorizationName]: "xxx",
    [EnumDetail.sourceIp]: "xxx",
    [EnumDetail.happenAt]: "xxx",
  },
];
export const useInitRowDetail = (): Idetail => ({
  [EnumDetail.id]: "xxx",
  [EnumDetail.agencyName]: "xxx",
  [EnumDetail.unitName]: "xxx",
  [EnumDetail.loginId]: "xxx",
  [EnumDetail.loginUserName]: "xxx",
  [EnumDetail.functionName]: "xxx",
  [EnumDetail.authorizationName]: "xxx",
  [EnumDetail.sourceIp]: "xxx",
  [EnumDetail.happenAt]: "xxx",
});

export interface ResultSectionProps {
  formReturn: UseFormReturn<OperatorLogForm>;
}
