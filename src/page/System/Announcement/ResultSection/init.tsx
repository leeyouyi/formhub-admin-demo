import { UseFormReturn } from "react-hook-form";
import { AnnouncementForm } from "../init";

export enum EnumDetail {
  id = "id",
  selected = "selected",
  title = "title",
  targetName = "targetName",
  typeName = "typeName",
  statusName = "statusName",
  startDate = "startDate",
  endDate = "endDate",
  lastModifiedUser = "lastModifiedUser",
  lastModifiedAt = "lastModifiedAt",
  fnc = "fnc",
}
export interface Idetail {
  [EnumDetail.id]: string;
  [EnumDetail.selected]: boolean;
  [EnumDetail.title]: string;
  [EnumDetail.targetName]: string;
  [EnumDetail.typeName]: string;
  [EnumDetail.statusName]: string;
  [EnumDetail.startDate]: string;
  [EnumDetail.endDate]: string;
  [EnumDetail.lastModifiedUser]: string;
  [EnumDetail.lastModifiedAt]: string;
}

export const columns = [
  {
    title: "",
    field: EnumDetail.selected,
  },
  {
    title: "公告標題",
    field: EnumDetail.title,
  },
  {
    title: "發布對象",
    field: EnumDetail.targetName,
  },
  {
    title: "置頂",
    field: EnumDetail.typeName,
  },
  {
    title: "狀態",
    field: EnumDetail.statusName,
  },
  {
    title: "上架日期",
    field: EnumDetail.startDate,
  },
  {
    title: "下架日期",
    field: EnumDetail.endDate,
  },
  {
    title: "異動日期",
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
  formReturn: UseFormReturn<AnnouncementForm>;
}
