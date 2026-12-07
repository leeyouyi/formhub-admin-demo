import apiAxios from "api/apiAxios";
import { AxiosResponse } from "axios";
import { IpayloadList, IRequestList, IResponse } from "api/common";
import {
  HomeAnnouncementsReq,
  HomeAnnouncementsRes,
  HomeBankReportBankReq,
  HomeBankReportBankRes,
  HomeBankReportRes,
  HomeDashboardRes,
  HomePendingReviewRes,
  HomeReportBankReq,
  HomeReportBankRes,
  HomeReportReq,
  HomeReportRes,
  SubmissionReportBankReq,
  SubmissionReportBankRes,
  SubmissionReportRes,
} from "./type";

const baseService = "/statistic";

/** 提交狀態儀錶板 */
const dashboard = (): Promise<AxiosResponse<IResponse<HomeDashboardRes>>> =>
  apiAxios.get<IResponse<HomeDashboardRes>>(`/common/dashboard`);

/** 本⽉表單提交情形清單 */
const report = (
  req: HomeReportReq
): Promise<AxiosResponse<IResponse<IpayloadList<HomeReportRes>>>> =>
  apiAxios.get<IResponse<IpayloadList<HomeReportRes>>>(
    `${baseService}/report/decl-status`,
    {
      params: req,
    }
  );

/** 本⽉表單提交情形清單-部門提交情形 */
const reportBank = (
  req: HomeReportBankReq
): Promise<AxiosResponse<IResponse<IpayloadList<HomeReportBankRes>>>> =>
  apiAxios.get<IResponse<IpayloadList<HomeReportBankRes>>>(
    `${baseService}/report/decl-status/${req.reportYear}/${req.reportMonth}`,
    { params: req }
  );

/** 本⽉部門提交情形清單 */
const bankReport = (
  req?: IRequestList
): Promise<AxiosResponse<IResponse<HomeBankReportRes>>> =>
  apiAxios.get<IResponse<HomeBankReportRes>>(
    `${baseService}/bank/decl-status`,
    {
      params: req,
    }
  );

/** 本⽉部門提交情形清單-表單提交狀態*/
const bankReportBank = (
  req: HomeBankReportBankReq
): Promise<AxiosResponse<IResponse<IpayloadList<HomeBankReportBankRes>>>> =>
  apiAxios.get<IResponse<IpayloadList<HomeBankReportBankRes>>>(
    `${baseService}/bank/decl-status/${req.bankCode}`,
    {
      params: req,
    }
  );

/** 本⽉表單提交次數統計清單-各部門提交情形*/
const submissionReport = (
  req?: IRequestList
): Promise<AxiosResponse<IResponse<SubmissionReportRes>>> =>
  apiAxios.get<IResponse<SubmissionReportRes>>(
    `${baseService}/bank/submission-count`,
    {
      params: req,
    }
  );

/** 本⽉表單提交次數統計清單-單一部門提交情形*/
const submissionReportBank = (
  req: SubmissionReportBankReq
): Promise<AxiosResponse<IResponse<IpayloadList<SubmissionReportBankRes>>>> =>
  apiAxios.get<IResponse<IpayloadList<SubmissionReportBankRes>>>(
    `${baseService}/bank/submission-count/${req.bankCode}`,
    {
      params: req,
    }
  );

/** 表單退回待覆核清單(表單管理平台儀表板專⽤)*/
const pendingReview = (
  req?: IRequestList
): Promise<AxiosResponse<IResponse<IpayloadList<HomePendingReviewRes>>>> =>
  apiAxios.get<IResponse<IpayloadList<HomePendingReviewRes>>>(
    `/common/dashboard/rejection/pending-reviews`,
    {
      params: req,
    }
  );

/** 公布欄清單(表單管理平台儀表板專⽤)*/
const announcements = (
  req: HomeAnnouncementsReq
): Promise<AxiosResponse<IResponse<IpayloadList<HomeAnnouncementsRes>>>> =>
  apiAxios.get<IResponse<IpayloadList<HomeAnnouncementsRes>>>(
    `/common/dashboard/announcements`,
    {
      params: req,
    }
  );

export const homeApi = {
  dashboard,
  report,
  reportBank,
  bankReport,
  bankReportBank,
  submissionReport,
  submissionReportBank,
  pendingReview,
  announcements,
};
