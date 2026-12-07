import { UseFormReturn } from "react-hook-form";
import { CodeMaintainForm } from "../init";

export enum EnumDetail {
  id = "id",
  codeType = "codeType",
  code = "code",
  codeTypeName = "codeTypeName",
  codeDesc = "codeDesc",
  fnc = "fnc",
}
export interface Idetail {
  [EnumDetail.id]: string;
  [EnumDetail.codeType]: string;
  [EnumDetail.code]: string;
  [EnumDetail.codeTypeName]: string;
  [EnumDetail.codeDesc]: string;
}

export const columns = [
  {
    title: "代碼種類",
    field: EnumDetail.codeType,
  },
  {
    title: "代碼種類名稱",
    field: EnumDetail.codeTypeName,
  },
  {
    title: "代碼值",
    field: EnumDetail.code,
  },
  {
    title: "代碼名稱",
    field: EnumDetail.codeDesc,
  },
  {
    title: "功能",
    field: EnumDetail.fnc,
  },
];

export const useInitDetail = (): Idetail[] => [];

export interface ResultSectionProps {
  formReturn: UseFormReturn<CodeMaintainForm>;
}
