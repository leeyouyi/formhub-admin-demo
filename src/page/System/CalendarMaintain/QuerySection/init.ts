import { FieldPath, Path, UseFormReturn } from "react-hook-form";
import { CalendarsForm } from "../init";
import { IRequestList } from "api/common";

export enum Emaster {
  year = "year",
  month = "month",
  dayTypes = "dayTypes",
}

export interface Imaster extends IRequestList {
  [Emaster.year]: Date | null;
  [Emaster.month]: Date | null;
  [Emaster.dayTypes]: string[];
}

export const useInitMaster = () => ({
  [Emaster.year]: new Date(),
  [Emaster.month]: null,
  [Emaster.dayTypes]: [],
});

export const nameMaster = (
  field: Path<typeof Emaster>
): FieldPath<CalendarsForm> => `master.${field}`;

export interface QuerySectionProps {
  formReturn: UseFormReturn<CalendarsForm>;
}
