import { IRequestList } from "api/common";
import { Imaster } from "./QuerySection/init";
import { Idetail } from "./ResultSection/init";
import { OperationOneRes, OperationPayload } from "api/system/operatorLog/type";

export interface OperatorLogForm {
  master: Imaster;
  detail: Idetail[];
  rowDetail: Idetail;
  payload: OperationPayload;
  tablePage: IRequestList;
  showResult: boolean;
  pageType: string;
  viewDetail: OperationOneRes[];
  pageTitle: string;
  reloadCount: number;
}

export const initTitle = "系統使用者使用記錄查詢";
