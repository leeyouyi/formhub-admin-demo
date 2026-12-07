import { Attachments, reports } from "api/system/announcement/type";
import { AnnouncementForm } from "page/System/Announcement/init";
import { FieldPath, Path, UseFormReturn } from "react-hook-form";

export enum Emaster {
  id = "id",
  title = "title",
  content = "content",
  target = "target",
  status = "status",
  type = "type",
  startDate = "startDate",
  endDate = "endDate",
  attachmentIds = "attachmentIds",
  reportIds = "reportIds",
}

export interface Imaster {
  [Emaster.id]: string;
  [Emaster.title]: string;
  [Emaster.content]: string;
  [Emaster.target]: string;
  [Emaster.status]: string;
  [Emaster.type]: string;
  [Emaster.startDate]: Date | null;
  [Emaster.endDate]: Date | null;
  [Emaster.attachmentIds]: string[];
  [Emaster.reportIds]: string[];
}

export const useInitMaster = () => ({
  [Emaster.id]: "",
  [Emaster.title]: "",
  [Emaster.content]: "",
  [Emaster.target]: "",
  [Emaster.status]: "",
  [Emaster.type]: "",
  [Emaster.startDate]: null,
  [Emaster.endDate]: null,
  [Emaster.attachmentIds]: [],
  [Emaster.reportIds]: [],
});

export const nameMaster = (
  field: Path<typeof Emaster>
): FieldPath<MaintainPageForm> => `master.${field}`;

export interface MaintainPageForm {
  master: Imaster;
}

export interface MaintainPageProps {
  formReturn: UseFormReturn<AnnouncementForm>;
}

export enum ErowDetail {
  id = "id",
  title = "title",
  content = "content",
  target = "target",
  status = "status",
  type = "type",
  startDate = "startDate",
  endDate = "endDate",
  attachment = "attachment",
  reports = "reports",
}

export interface IrowDetail {
  [ErowDetail.id]: string;
  [ErowDetail.title]: string;
  [ErowDetail.content]: string;
  [ErowDetail.target]: string;
  [ErowDetail.status]: string;
  [ErowDetail.type]: string;
  [ErowDetail.startDate]: string;
  [ErowDetail.endDate]: string;
  [ErowDetail.attachment]: Attachments[];
  [ErowDetail.reports]: reports[];
}

export const useInitRowDetail = (): IrowDetail => ({
  [ErowDetail.id]: "",
  [ErowDetail.title]: "",
  [ErowDetail.content]: "",
  [ErowDetail.target]: "",
  [ErowDetail.status]: "",
  [ErowDetail.type]: "",
  [ErowDetail.startDate]: "",
  [ErowDetail.endDate]: "",
  [ErowDetail.attachment]: [],
  [ErowDetail.reports]: [],
});

export const reportOptions = [
  { value: "A111", label: "A表單" },
  { value: "B222", label: "B表單" },
  { value: "C333", label: "C表單" },
];
