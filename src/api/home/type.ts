import { IpayloadList, IRequestList } from "api/common";

export interface ReportStatistic {
  passCount: number;
  notFinishCount: number;
  passPercentage: number;
  notFinishPercentage: number;
}

export interface BankStatistic {
  passCount: number;
  notFinishCount: number;
  passPercentage: number;
  notFinishPercentage: number;
}

export interface RejectStatistic {
  rejectCount: number;
  submissionCount: number;
  rejectPercentage: number;
  submissionPercentage: number;
}

export interface Percentage {
  title: string;
  percentage: number;
}
export interface HomeDashboardRes {
  reportStatistic: ReportStatistic;
  bankStatistic: BankStatistic;
  submissionPercentages: Percentage[];
}

export interface HomeReportReq extends IRequestList {
  type: string;
}

export interface HomeReportRes {
  reportId: string;
  reportName: string;
  passCount: string;
  allCount: string;
  declEndDate: string;
  reportYear: number;
  reportMonth: number;
  noSubmitCount: string;
  selfCheckSuccessCount: string;
  selfCheckFailCount: string;
  crossCheckFailCount: string;
}

export interface HomeReportBankReq extends IRequestList {
  reportYear: number;
  reportMonth: number;
  reportId: string;
}

export interface HomeReportBankRes {
  bankCode: string;
  bankName: string;
  declStatusName: string;
}

export interface HomeBankReportRes {
  title: string;
  page: IpayloadList<row>;
}

export interface row {
  bankCode: string;
  bankName: string;
  passCount: string;
  allCount: string;
}

export interface HomeBankReportBankReq extends IRequestList {
  bankCode: string;
}

export interface HomeBankReportBankRes {
  reportId: string;
  reportName: string;
  bankCode: string;
  bankName: string;
  declStatusName: string;
}

export interface SubmissionReportRes {
  title: string;
  page: IpayloadList<SubmissionReportRow>;
}

export interface SubmissionReportRow {
  bankCode: string;
  bankName: string;
  selfCheckFailCount: string;
  crossCheckFailCount: string;
  submissionCount: string;
}

export interface SubmissionReportBankReq extends IRequestList {
  bankCode: string;
}

export interface SubmissionReportBankRes {
  reportId: string;
  reportName: string;
  selfCheckFailCount: string;
  crossCheckFailCount: string;
  submissionCount: string;
}

export interface HomePendingReviewRes {
  id: string;
  bankTypeName: string;
  bankCode: string;
  bankName: string;
  reportId: string;
  reportYear: number;
  reportMonth: number;
  declDate: string;
  applyDate: string;
  user: string;
  reasons: string[];
  memo: string;
  points: number;
}

export interface HomeAnnouncementsReq extends IRequestList {
  type: string;
}

export interface Attachment {
  url: string;
  name: string;
  type: string;
  size: string;
}

export interface HomeAnnouncementsRes {
  title: string;
  type: string;
  content: string;
  startDate: string;
  endDate: string;
  attachments: Attachment[];
}
