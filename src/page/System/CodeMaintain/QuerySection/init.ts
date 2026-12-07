import { FieldPath, Path, UseFormReturn } from "react-hook-form";
import { CodeMaintainForm } from "../init";
import { IRequestList } from "api/common";

export enum Emaster {
  codeType = "codeType",
  codeTypeName = "codeTypeName",
}

export interface Imaster extends IRequestList {
  [Emaster.codeType]: string;
  [Emaster.codeTypeName]: string;
}

export const useInitMaster = () => ({
  [Emaster.codeType]: "",
  [Emaster.codeTypeName]: "",
});

export const nameMaster = (
  field: Path<typeof Emaster>
): FieldPath<CodeMaintainForm> => `master.${field}`;

export interface QuerySectionProps {
  formReturn: UseFormReturn<CodeMaintainForm>;
}
