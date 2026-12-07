import { IRequestList } from "api/common";
import { Imaster } from "./QuerySection/init";
import { Idetail } from "./ResultSection/init";
import { Icheckbox } from "components/Checkbox";
import { Holidays } from "./TabsSection/components/MaintainPage/init";

export interface CalendarsForm {
  master: Imaster;
  detail: Idetail[];
  rowDetail: Idetail;
  dayTypeOptions: Icheckbox[];
  tablePage: IRequestList;
  showResult: boolean;
  pageType: string;
  pageTitle: string;
  reloadCount: number;
  holidays: Holidays[];
}

export const initTitle = "假日檔查詢";
