import { IRequestList } from "api/common";
import { InewsDetail } from "./HomeTabs/components/NewsMsg/init";
import { IhistoryDetail } from "./HomeTabs/components/HistoryMsg/init";
import { Attachment } from "api/home/type";

export interface HomeAnnouncementsForm {
  newsDetail: InewsDetail[];
  newsTablePage: IRequestList;
  newsAttachments: { id: string; attachments: Attachment[] }[];
  historyDetail: IhistoryDetail[];
  historyTablePage: IRequestList;
  historyAttachments: { id: string; attachments: Attachment[] }[];
}

export enum EhomeAnnouncements {
  歷史訊息 = "HIS",
  最新消息 = "LATEST",
}
