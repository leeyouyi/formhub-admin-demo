import { FieldPath, Path, UseFormReturn } from "react-hook-form";
import { AnnouncementForm } from "../init";
import { IRequestList } from "api/common";

export enum Emaster {
  startDate = "startDate",
  endDate = "endDate",
  title = "title",
  target = "target",
}

export interface Imaster extends IRequestList {
  [Emaster.startDate]: Date | null;
  [Emaster.endDate]: Date | null;
  [Emaster.title]: string;
  [Emaster.target]: string;
}

export const useInitMaster = () => ({
  [Emaster.startDate]: null,
  [Emaster.endDate]: null,
  [Emaster.title]: "",
  [Emaster.target]: "",
});

export const nameMaster = (
  field: Path<typeof Emaster>
): FieldPath<AnnouncementForm> => `master.${field}`;

export interface QuerySectionProps {
  formReturn: UseFormReturn<AnnouncementForm>;
}
