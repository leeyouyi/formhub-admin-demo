import { FieldPath, Path, UseFormReturn } from "react-hook-form";
import { MaintainForm } from "../init";
import { IRequestList } from "api/common";

export enum Emaster {
  agencyCode = "agencyCode",
  unitCode = "unitCode",
  loginId = "loginId",
  name = "name",
  statusCode = "statusCode",
}

export interface Imaster extends IRequestList {
  [Emaster.agencyCode]: string;
  [Emaster.unitCode]: string;
  [Emaster.loginId]: string;
  [Emaster.name]: string;
  [Emaster.statusCode]: string;
}

export const useInitMaster = (): Imaster => ({
  [Emaster.agencyCode]: "",
  [Emaster.unitCode]: "",
  [Emaster.loginId]: "",
  [Emaster.name]: "",
  [Emaster.statusCode]: "",
});

export const nameMaster = (
  field: Path<typeof Emaster>
): FieldPath<MaintainForm> => `master.${field}`;

export interface QuerySectionProps {
  formReturn: UseFormReturn<MaintainForm>;
}
