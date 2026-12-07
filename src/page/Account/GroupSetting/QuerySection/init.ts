import { FieldPath, Path, UseFormReturn } from "react-hook-form";
import { GroupSettingForm } from "../init";

export enum Emaster {
  name = "name",
  manageType = "manageType",
  authorizationIds = "authorizationIds",
}

export interface Imaster {
  [Emaster.name]: string;
  [Emaster.manageType]: string;
  [Emaster.authorizationIds]: string[];
}

export const useInitMaster = () => ({
  [Emaster.name]: "",
  [Emaster.manageType]: "",
  [Emaster.authorizationIds]: [],
});

export const nameMaster = (
  field: Path<typeof Emaster>
): FieldPath<GroupSettingForm> => `master.${field}`;

export interface QuerySectionProps {
  formReturn: UseFormReturn<GroupSettingForm>;
}
