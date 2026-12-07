import { Ioption, IRequestList } from "api/common";

export interface OperationPayload {
  agencyOptions: Ioption[];
  unitOptions: Ioption[];
  functionOptions: Ioption[];
}

export interface OperationReq extends IRequestList {
  agencyCode: string;
  unitCode: string;
  functionCode: string;
  startDate: string;
  endDate: string;
}

export interface OperationRes {
  id: string;
  agencyName: string;
  unitName: string;
  loginId: string;
  loginUserName: string;
  functionName: string;
  authorizationName: string;
  sourceIp: string;
  happenAt: string;
}

export interface OperationOneReq {
  id: string;
}
export interface OperationOneRes {
  id: string;
  agencyName: string;
  unitName: string;
  loginId: string;
  loginUserName: string;
  functionName: string;
  authorizationName: string;
  sourceIp: string;
  happenAt: string;
  response: string;
}

export interface OperationExportReq {
  agencyCode: string;
  unitCode: string;
  functionCode: string;
  startDate: string;
  endDate: string;
}
