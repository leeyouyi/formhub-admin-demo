import { Ioption, IRequestList } from "api/common";

export interface AnnouncementPayload {
  publishTargetOptions: Ioption[];
  newsStatusOptions: Ioption[];
  newsTypeOptions: Ioption[];
  reportOptions: Ioption[];
}

export interface AnnouncementReq extends IRequestList {
  title: string;
  target: string;
  startDate: string;
  endDate: string;
}

export interface AnnouncementRes {
  id: string;
  title: string;
  targetName: string;
  typeName: string;
  statusName: string;
  startDate: string;
  endDate: string;
  lastModifiedUser: string;
  lastModifiedAt: string;
}

export interface AnnouncementAddReq {
  title: string;
  content: string;
  target: string;
  status: string;
  type: string;
  startDate: string;
  endDate: string;
  attachmentIds: string[];
  reportIds: string[];
}
export interface AnnouncementAddRes {
  id: string;
}

export interface AnnouncementModifyReq {
  id: string;
  title: string;
  content: string;
  target: string;
  status: string;
  type: string;
  startDate: string;
  endDate: string;
  attachmentIds: string[];
  reportIds: string[];
}

export interface AnnouncementOneReq {
  id: string;
}

export interface reports {
  id: string;
  name: string;
}

export interface AnnouncementOneRes {
  title: string;
  content: string;
  target: string;
  status: string;
  type: string;
  startDate: string;
  endDate: string;
  attachment: Attachments[];
  reports: reports[];
}

export interface Attachments {
  id: string;
  name: string;
  type: string;
  size: number;
}

export interface AnnouncementDownload {
  "attachment-id": string;
}

export interface AnnouncementDelete {
  ids: string[];
}
