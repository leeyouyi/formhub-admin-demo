import apiAxios from "api/apiAxios";
import { AxiosResponse } from "axios";
import {
  PasswordPoliciesLogs,
  PasswordPoliciesReq,
  PasswordPoliciesPayload,
  PasswordPoliciesIdReq,
  PasswordPoliciesIdRes,
} from "./type";
import { IResponse } from "api/common";

const baseService = "/auth/password-policies";

/** 密碼原則載入資料 */
const preload = (): Promise<
  AxiosResponse<IResponse<PasswordPoliciesPayload>>
> => apiAxios.get<IResponse<PasswordPoliciesPayload>>(`${baseService}/preload`);

/** 密碼原則儲存 */
const policies = (
  data: PasswordPoliciesReq
): Promise<AxiosResponse<IResponse<null>>> =>
  apiAxios.post<IResponse<null>>(`${baseService}`, data);

/** 密碼原則歷程記錄 */
const logs = (): Promise<AxiosResponse<IResponse<PasswordPoliciesLogs[]>>> =>
  apiAxios.get<IResponse<PasswordPoliciesLogs[]>>(`${baseService}/logs`);

/** 密碼原則歷程單筆 */
const detail = (
  req: PasswordPoliciesIdReq
): Promise<AxiosResponse<IResponse<PasswordPoliciesIdRes>>> =>
  apiAxios.get<IResponse<PasswordPoliciesIdRes>>(`${baseService}/${req.id}`);

export const roleSettingApi = {
  preload,
  policies,
  logs,
  detail,
};
