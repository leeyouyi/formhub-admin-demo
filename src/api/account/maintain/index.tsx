import apiAxios from "api/apiAxios";
import { AxiosResponse } from "axios";
import { IpayloadList, IResponse } from "api/common";
import {
  AccountsIdReq,
  AccountsIdRes,
  AccountsPayload,
  AccountsReq,
  AccountsRes,
  AddAccountsReq,
  AddAccountsRes,
  changeSecretReq,
  changeSecretReqId,
  DefaultSecretRes,
  LogOneReqId,
  LogOneRes,
  LogReqId,
  LogRes,
  ModifyAccountsReq,
  NotificationsReq,
  NotificationsReqId,
  selfChangeSecretReq,
  UnlockIdReq,
  UnlockIdRes,
} from "./type";

const baseService = "/auth/accounts";

/** 帳號網⾴預載資料 */
const preload = (): Promise<AxiosResponse<IResponse<AccountsPayload>>> =>
  apiAxios.get<IResponse<AccountsPayload>>(`${baseService}/preload`);

/** 查詢帳號清單 */
const accounts = (
  params: AccountsReq
): Promise<AxiosResponse<IResponse<IpayloadList<AccountsRes>>>> =>
  apiAxios.get<IResponse<IpayloadList<AccountsRes>>>(`${baseService}`, {
    params,
  });

/** 新增帳號基本資料 */
const addAccounts = (
  data: AddAccountsReq
): Promise<AxiosResponse<IResponse<AddAccountsRes>>> =>
  apiAxios.put<IResponse<AddAccountsRes>>(`${baseService}`, data);

/** 查詢帳號明細(單筆) */
const detail = (
  req: AccountsIdReq
): Promise<AxiosResponse<IResponse<AccountsIdRes>>> =>
  apiAxios.get<IResponse<AccountsIdRes>>(`${baseService}/${req.id}`);

/** 異動帳號資料 */
const modifyAccounts = (
  req: ModifyAccountsReq
): Promise<AxiosResponse<IResponse<null>>> =>
  apiAxios.post<IResponse<null>>(`${baseService}`, req);

/** 產⽣預設密碼 */
const defaultSecret = (): Promise<AxiosResponse<IResponse<DefaultSecretRes>>> =>
  apiAxios.get<IResponse<DefaultSecretRes>>(`${baseService}/default-password`);

/** 解除鎖定 */
const unlock = (
  req: UnlockIdReq
): Promise<AxiosResponse<IResponse<UnlockIdRes>>> =>
  apiAxios.post<IResponse<UnlockIdRes>>(`${baseService}/${req.id}/unlock`);

/** 帳號通知設定 */
const notifications = (
  path: NotificationsReqId,
  data: NotificationsReq
): Promise<AxiosResponse<IResponse<null>>> =>
  apiAxios.post<IResponse<null>>(
    `${baseService}/${path.id}/notifications`,
    data
  );

/** 帳號歷程記錄 */
const getLogs = (path: LogReqId): Promise<AxiosResponse<IResponse<LogRes[]>>> =>
  apiAxios.get<IResponse<LogRes[]>>(`${baseService}/${path.id}/logs`);

/** 調閱帳號歷程記錄明細(單筆) */
const getOneLog = (
  path: LogOneReqId
): Promise<AxiosResponse<IResponse<LogOneRes>>> =>
  apiAxios.get<IResponse<LogOneRes>>(
    `/auth/statistic/${path.id}/logs/${path["log-id"]}`
  );

/** 變更密碼*/
const changeSecret = (
  path: changeSecretReqId,
  data: changeSecretReq
): Promise<AxiosResponse<IResponse<null>>> =>
  apiAxios.post<IResponse<null>>(
    `${baseService}/${path.id}/change-password`,
    data
  );

/** 變更密碼*/
const selfChangeSecret = (
  path: changeSecretReqId,
  data: selfChangeSecretReq
): Promise<AxiosResponse<IResponse<null>>> =>
  apiAxios.post<IResponse<null>>(
    `${baseService}/${path.id}/self/change-password`,
    data
  );

export const maintainApi = {
  preload,
  accounts,
  addAccounts,
  detail,
  modifyAccounts,
  defaultSecret,
  unlock,
  notifications,
  getLogs,
  getOneLog,
  changeSecret,
  selfChangeSecret,
};
