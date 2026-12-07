import { IRequestList } from "api/common";

export interface Options {
  label: string;
  value: string;
}

export interface CodeMaintainPayload {
  codeTypeOptions: Options[];
}

export interface CodeMaintainCodesReq extends IRequestList {
  codeType: string;
  codeTypeName: string;
}

export interface CodeMaintainCodesRes {
  codeType: string;
  code: string;
  codeTypeName: string;
  codeDesc: string;
}

export interface CodeMaintainOneCodeReq {
  codeType: string;
  code: string;
}
export interface CodeMaintainOneCodeRes {
  codeType: string;
  code: string;
  codeDesc: string;
  codeSubType: string;
  codeTypeName: string;
  seqno: string;
  cancelMk: string;
  remark: string;
  createdAt: string;
  createdUser: string;
  lastModifiedAt: string;
  lastModifiedUser: string;
}

export interface CodeMaintainModifyCodesReqId {
  codeType: string;
  code: string;
}

export interface CodeMaintainModifyCodesReq {
  newCodeType: string;
  codeDesc: string;
  seqno: string;
}
