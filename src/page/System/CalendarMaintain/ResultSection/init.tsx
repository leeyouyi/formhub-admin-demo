import { UseFormReturn } from "react-hook-form";
import { CalendarsForm } from "../init";

export enum EnumDetail {
  id = "id",
  date = "date",
  dayTypeName = "dayTypeName",
  memo = "memo",
  lastModifiedUser = "lastModifiedUser",
  lastModifiedAt = "lastModifiedAt",
  fnc = "fnc",
}

export interface Idetail {
  [EnumDetail.id]: string;
  [EnumDetail.date]: string;
  [EnumDetail.dayTypeName]: string;
  [EnumDetail.memo]: string;
  [EnumDetail.lastModifiedUser]: string;
  [EnumDetail.lastModifiedAt]: string;
}

export const useInitRowDetail = () => ({
  [EnumDetail.id]: "",
  [EnumDetail.date]: "",
  [EnumDetail.dayTypeName]: "",
  [EnumDetail.memo]: "",
  [EnumDetail.lastModifiedUser]: "",
  [EnumDetail.lastModifiedAt]: "",
});

export const columns = [
  {
    title: "日期",
    field: EnumDetail.date,
  },
  {
    title: "類別",
    field: EnumDetail.dayTypeName,
  },
  {
    title: "說明",
    field: EnumDetail.memo,
  },
  {
    title: "異動時間",
    field: EnumDetail.lastModifiedAt,
  },
  {
    title: "異動人員",
    field: EnumDetail.lastModifiedUser,
  },
  {
    title: "功能",
    field: EnumDetail.fnc,
  },
];

export const useInitDetail = (): Idetail[] => [];

export interface ResultSectionProps {
  formReturn: UseFormReturn<CalendarsForm>;
}
