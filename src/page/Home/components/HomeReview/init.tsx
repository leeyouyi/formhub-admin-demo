import { IRequestList } from "api/common";

export enum EnumDetail {
  id = "id",
  bankTypeName = "bankTypeName",
  bankCode = "bankCode",
  bankName = "bankName",
  reportId = "reportId",
  reportYear = "reportYear",
  reportMonth = "reportMonth",
  declDate = "declDate",
  applyDate = "applyDate",
  user = "user",
  reasons = "reasons",
  memo = "memo",
  points = "points",
}
export interface Idetail {
  [EnumDetail.id]: string;
  [EnumDetail.bankTypeName]: string;
  [EnumDetail.bankCode]: string;
  [EnumDetail.bankName]: string;
  [EnumDetail.reportId]: string;
  [EnumDetail.reportYear]: string;
  [EnumDetail.reportMonth]: string;
  [EnumDetail.declDate]: string;
  [EnumDetail.applyDate]: string;
  [EnumDetail.user]: string;
  [EnumDetail.reasons]: string;
  [EnumDetail.memo]: string;
  [EnumDetail.points]: string;
}

export const columns = [
  {
    title: "部門類別",
    field: EnumDetail.bankTypeName,
  },
  {
    title: "部門代號",
    field: EnumDetail.bankCode,
  },
  {
    title: "部門名稱",
    field: EnumDetail.bankName,
  },
  {
    title: "表單代號",
    field: EnumDetail.reportId,
  },
  {
    title: "年度",
    field: EnumDetail.reportYear,
  },
  {
    title: "月份",
    field: EnumDetail.reportMonth,
  },
  {
    title: "提交日期",
    field: EnumDetail.declDate,
  },
  {
    title: "退回人員",
    field: EnumDetail.user,
  },
  {
    title: "退回原因",
    field: EnumDetail.reasons,
  },
  {
    title: "退回點數",
    field: EnumDetail.points,
  },
];

export const useInitDetail = (): Idetail[] => [];

export interface HomeReviewForm {
  detail: Idetail[];
  tablePage: IRequestList;
}
