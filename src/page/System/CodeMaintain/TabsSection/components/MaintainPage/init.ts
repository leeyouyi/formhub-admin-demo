import { CodeMaintainForm } from "page/System/CodeMaintain/init";
import { FieldPath, Path, UseFormReturn } from "react-hook-form";

export enum ErowMaster {
  codeType = "codeType",
  codeTypeName = "codeTypeName",
  codeDesc = "codeDesc",
  seqno = "seqno",
}

export interface IrowMaster {
  [ErowMaster.codeType]: string;
  [ErowMaster.codeTypeName]: string;
  [ErowMaster.codeDesc]: string;
  [ErowMaster.seqno]: string;
}

export const useInitRowMaster = () => ({
  [ErowMaster.codeType]: "",
  [ErowMaster.codeTypeName]: "",
  [ErowMaster.codeDesc]: "",
  [ErowMaster.seqno]: "",
});

export const nameMaster = (
  field: Path<typeof ErowMaster>
): FieldPath<CodeMaintainForm> => `rowMaster.${field}`;

export enum ErowDetail {
  codeType = "codeType",
  codeDesc = "codeDesc",
  codeSubType = "codeSubType",
  codeTypeName = "codeTypeName",
  seqno = "seqno",
  cancelMk = "cancelMk",
  remark = "remark",
  createdAt = "createdAt",
  createdUser = "createdUser",
  lastModifiedAt = "lastModifiedAt",
  lastModifiedUser = "lastModifiedUser",
}

export interface IrowDetail {
  [ErowDetail.codeType]: string;
  [ErowDetail.codeDesc]: string;
  [ErowDetail.codeSubType]: string;
  [ErowDetail.codeTypeName]: string;
  [ErowDetail.seqno]: string;
  [ErowDetail.cancelMk]: string;
  [ErowDetail.remark]: string;
  [ErowDetail.createdAt]: string;
  [ErowDetail.createdUser]: string;
  [ErowDetail.lastModifiedAt]: string;
  [ErowDetail.lastModifiedUser]: string;
}

export const useInitRowDetail = () => ({
  [ErowDetail.codeType]: "",
  [ErowDetail.codeDesc]: "",
  [ErowDetail.codeSubType]: "",
  [ErowDetail.codeTypeName]: "",
  [ErowDetail.seqno]: "",
  [ErowDetail.cancelMk]: "",
  [ErowDetail.remark]: "",
  [ErowDetail.createdAt]: "",
  [ErowDetail.createdUser]: "",
  [ErowDetail.lastModifiedAt]: "",
  [ErowDetail.lastModifiedUser]: "",
});
export interface MaintainPageProps {
  formReturn: UseFormReturn<CodeMaintainForm>;
}
