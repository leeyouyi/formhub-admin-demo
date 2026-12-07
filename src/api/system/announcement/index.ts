import apiAxios from "api/apiAxios";
import { AxiosResponse } from "axios";
import { formDataHeader, IpayloadList, IResponse } from "api/common";
import {
  AnnouncementReq,
  AnnouncementRes,
  AnnouncementPayload,
  AnnouncementAddReq,
  AnnouncementAddRes,
  AnnouncementModifyReq,
  AnnouncementOneReq,
  AnnouncementOneRes,
  Attachments,
  AnnouncementDownload,
  AnnouncementDelete,
} from "./type";

const baseService = "/common";

/** 公布欄網⾴預載資料 */
const preload = (): Promise<AxiosResponse<IResponse<AnnouncementPayload>>> =>
  apiAxios.get<IResponse<AnnouncementPayload>>(
    `${baseService}/announcements/preload`
  );

/** 查詢公布欄清單(管理⾴) */
const getAnnouncements = (
  req: AnnouncementReq
): Promise<AxiosResponse<IResponse<IpayloadList<AnnouncementRes>>>> =>
  apiAxios.get<IResponse<IpayloadList<AnnouncementRes>>>(
    `${baseService}/announcements`,
    {
      params: req,
    }
  );

/** 新增公告資料 */
const addAnnouncements = (
  req: AnnouncementAddReq
): Promise<AxiosResponse<IResponse<AnnouncementAddRes>>> =>
  apiAxios.put<IResponse<AnnouncementAddRes>>(
    `${baseService}/announcements`,
    req
  );

/** 上傳公告附件 */
const attachments = (
  req: FormData
): Promise<AxiosResponse<IResponse<Attachments>>> =>
  apiAxios.post<IResponse<Attachments>>(
    `${baseService}/announcements/attachments`,
    req,
    formDataHeader
  );

/** 下載公告附件 */
const downloadAttachments = (
  req: AnnouncementDownload
): Promise<AxiosResponse> =>
  apiAxios.get(
    `${baseService}/announcements/attachments/${req["attachment-id"]}`
    // {
    //   responseType: "blob",
    // }
  );

/** 異動公告資料 */
const modifyAttachments = (
  req: AnnouncementModifyReq
): Promise<AxiosResponse<IResponse<null>>> => {
  const { id, ...other } = req;
  return apiAxios.post<IResponse<null>>(
    `${baseService}/announcements/${id}`,
    other
  );
};

/** 查詢公布欄清單(管理⾴) */
const getOneAnnouncements = (
  req: AnnouncementOneReq
): Promise<AxiosResponse<IResponse<AnnouncementOneRes>>> =>
  apiAxios.get<IResponse<AnnouncementOneRes>>(
    `${baseService}/announcements/${req.id}`,
    {
      params: req,
    }
  );

const deleteAnnouncements = (
  data: AnnouncementDelete
): Promise<AxiosResponse<IResponse<null>>> =>
  apiAxios.delete<IResponse<null>>(`${baseService}/announcements`, { data });

export const announcementApi = {
  preload,
  getAnnouncements,
  addAnnouncements,
  attachments,
  modifyAttachments,
  getOneAnnouncements,
  downloadAttachments,
  deleteAnnouncements,
};
