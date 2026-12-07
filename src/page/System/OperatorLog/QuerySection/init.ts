import { FieldPath, Path, UseFormReturn } from "react-hook-form";
import { OperatorLogForm } from "../init";
import { IRequestList } from "api/common";

export enum Emaster {
  agencyCode = "agencyCode",
  unitCode = "unitCode",
  functionCode = "functionCode",
  startDate = "startDate",
  endDate = "endDate",
  loginId = "loginId",
}

export interface Imaster extends IRequestList {
  [Emaster.agencyCode]: string;
  [Emaster.unitCode]: string;
  [Emaster.functionCode]: string;
  [Emaster.startDate]: Date | null;
  [Emaster.endDate]: Date | null;
  [Emaster.loginId]: string;
}

export const useInitMaster = () => ({
  [Emaster.agencyCode]: "",
  [Emaster.unitCode]: "",
  [Emaster.functionCode]: "",
  [Emaster.startDate]: null,
  [Emaster.endDate]: null,
  [Emaster.loginId]: "",
});

export const nameMaster = (
  field: Path<typeof Emaster>
): FieldPath<OperatorLogForm> => `master.${field}`;

export interface QuerySectionProps {
  formReturn: UseFormReturn<OperatorLogForm>;
}
