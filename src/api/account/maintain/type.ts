import { Ioption } from "api/common";

export interface AccountsPayload {
  agencyOptions: Ioption[];
  unitOptions: Ioption[];
  statusOptions: Ioption[];
  groupOptions: Ioption[];
  notificationTypeOptions: Ioption[];
  localBankOptions: Ioption[];
  foreignBankOptions: Ioption[];
  chinaBankOptions: Ioption[];
  isAdmin: string;
}

export interface AccountsReq {
  agencyCode: string;
  unitCode: string;
  loginId: string;
  name: string;
  statusCode: string;
}
export interface AccountsRes {
  agencyName: string;
  id: string;
  loginId: string;
  name: string;
  status: string;
  statusName: string;
  unitName: string;
}

export interface AddAccountsReq {
  agencyCode: string;
  unitCode: string;
  loginId: string;
  name: string;
  email: string;
  phone: string;
  jobTitle: string;
  statusCode: string;
  groupCode: string;
  secret: string;
  notify: string;
}

export interface AddAccountsRes {
  id: string;
}

export interface AccountsIdReq {
  id: string;
}

export interface AccountsIdRes {
  info: BasicInfo;
  notification: Notification;
}

export interface BasicInfo {
  id: string;
  agencyName: string;
  agencyCode: string;
  unitName: string;
  unitCode: string;
  loginId: string;
  name: string;
  email: string;
  phone: string;
  jobTitle: string;
  statusCode: string;
  groupCode: string;
  notify: string;
}

export interface Notification {
  notificationTypes: string[];
  localBanks: string[];
  foreignBanks: string[];
  chinaBanks: string[];
}

export interface ModifyAccountsReq {
  id: string;
  agencyCode: string;
  unitCode: string;
  loginId: string;
  name: string;
  email: string;
  phone: string;
  jobTitle: string;
  statusCode: string;
  groupCode: string;
  secret: string;
  newSecret: string;
  notify: string;
}

export interface DefaultSecretRes {
  secret: string;
}
export interface UnlockIdReq {
  id: string;
}
export interface UnlockIdRes {
  statusCode: string;
}

export interface NotificationsReqId {
  id: string;
}
export interface NotificationsReq {
  notificationTypes: string[];
  bankCodes: string[];
}

export interface LogReqId {
  id: string;
}
export interface LogRes {
  id: string;
  logDate: string;
  modifyTypeName: string;
}

export interface LogOneReqId {
  id: string;
  "log-id": string;
}

export interface LogOneRes {
  info: BasicInfo;
  notification: Notification;
}

export interface changeSecretReqId {
  id: string;
}

export interface changeSecretReq {
  newSecret: string;
  confirmNewSecret: string;
}

export interface selfChangeSecretReq {
  currentSecret: string;
  newSecret: string;
  confirmNewSecret: string;
}
