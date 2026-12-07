import { UseFormReturn } from "react-hook-form";
import { HomeAnnouncementsForm } from "../../../init";

export enum EnumDetail {
  id = "id",
  title = "title",
  type = "type",
  content = "content",
  startDate = "startDate",
  endDate = "endDate",
  attachments = "attachments",
}
export interface IhistoryDetail {
  [EnumDetail.id]: string;
  [EnumDetail.title]: string;
  [EnumDetail.type]: string;
  [EnumDetail.content]: string;
  [EnumDetail.startDate]: string;
  [EnumDetail.endDate]: string;
  [EnumDetail.attachments]: string;
}

export const columns = [
  {
    title: "發布日期",
    field: EnumDetail.startDate,
    headerClassName: "text-left px-2",
    className: "text-left px-2",
  },
  {
    title: "標題",
    field: EnumDetail.title,
    headerClassName: "text-left px-2",
    className: "text-left px-2",
  },
  {
    title: "公告內容",
    field: EnumDetail.content,
    headerClassName: "text-left px-2",
    className: "text-left px-2",
  },
  {
    title: "附件",
    field: EnumDetail.attachments,
    width: "300px",
    headerClassName: "text-left px-2",
    className: "text-left px-2",
  },
];

export const useInitHistoryDetail = (): IhistoryDetail[] => [];

export interface HistoryMsgProps {
  formReturn: UseFormReturn<HomeAnnouncementsForm>;
  hasTablePage?: boolean;
}
