import { IRequestList } from "api/common";
import { Imaster } from "./QuerySection/init";
import { Idetail } from "./ResultSection/init";
import { AnnouncementPayload } from "api/system/announcement/type";
import { IrowDetail } from "./TabsSection/components/MaintainPage/init";

export interface AnnouncementForm {
  master: Imaster;
  detail: Idetail[];
  rowDetail: IrowDetail;
  payload: AnnouncementPayload;
  tablePage: IRequestList;
  showResult: boolean;
  pageType: string;
  reloadCount: number;
}
