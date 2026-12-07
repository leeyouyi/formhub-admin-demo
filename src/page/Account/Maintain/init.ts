import { IRequestList } from "api/common";
import { Imaster } from "./QuerySection/init";
import { Idetail } from "./ResultSection/init";
import {
  AccountsPayload,
  BasicInfo,
  Notification,
} from "api/account/maintain/type";

export interface MaintainForm {
  master: Imaster;
  detail: Idetail[];
  rowDetail: Idetail;
  payload: AccountsPayload;
  info: BasicInfo;
  notification: Notification;
  showResult: boolean;
  pageType: string;
  pageTitle: string;
  tablePage: IRequestList;
  reloadCount: number;
  step: number;
}

export const initTitle = "使用者帳號維護";

export const initInfo: BasicInfo = {
  id: "",
  agencyName: "",
  agencyCode: "",
  unitName: "",
  unitCode: "",
  loginId: "",
  name: "",
  email: "",
  phone: "",
  jobTitle: "",
  statusCode: "",
  groupCode: "",
  notify: "",
};

export const initNotification: Notification = {
  notificationTypes: [],
  localBanks: [],
  foreignBanks: [],
  chinaBanks: [],
};
