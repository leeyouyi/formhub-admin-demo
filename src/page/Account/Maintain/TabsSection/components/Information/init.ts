import { MaintainForm } from "page/Account/Maintain/init";
import { FieldPath, Path, UseFormReturn } from "react-hook-form";

export enum Emaster {
  agencyCode = "agencyCode",
  unitCode = "unitCode",
  loginId = "loginId",
  name = "name",
  email = "email",
  phone = "phone",
  jobTitle = "jobTitle",
  statusCode = "statusCode",
  groupCode = "groupCode",
  secret = "secret",
  newSecret = "newSecret",
  notify = "notify",
}

export interface Imaster {
  [Emaster.agencyCode]: string;
  [Emaster.unitCode]: string;
  [Emaster.loginId]: string;
  [Emaster.name]: string;
  [Emaster.email]: string;
  [Emaster.phone]: string;
  [Emaster.jobTitle]: string;
  [Emaster.statusCode]: string;
  [Emaster.groupCode]: string;
  [Emaster.secret]: string;
  [Emaster.newSecret]: string;
  [Emaster.notify]: string;
}

export const useInitMaster = (): Imaster => ({
  [Emaster.agencyCode]: "",
  [Emaster.unitCode]: "",
  [Emaster.loginId]: "",
  [Emaster.name]: "",
  [Emaster.email]: "",
  [Emaster.phone]: "",
  [Emaster.jobTitle]: "",
  [Emaster.statusCode]: "",
  [Emaster.groupCode]: "",
  [Emaster.secret]: "",
  [Emaster.newSecret]: "",
  [Emaster.notify]: "Y",
});

export const nameMaster = (
  field: Path<typeof Emaster>
): FieldPath<InformationForm> => `master.${field}`;

export interface InformationForm {
  master: Imaster;
}

export interface InformationProps {
  formReturn: UseFormReturn<MaintainForm>;
}

export const notifyOptions = [
  { label: "是", value: "Y" },
  { label: "否", value: "N" },
];
