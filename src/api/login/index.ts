import apiAxios from "api/apiAxios";
import { AxiosResponse } from "axios";
import { IResponse } from "api/common";
import {
  AppsRes,
  LoginCaptchaCode,
  LoginCaptchaReq,
  LoginInfoReq,
  LoginInfoRes,
  LoginIsAlive,
  LoginPayload,
  LoginReq,
} from "./type";

const baseService = "/auth";

/** 登入⾴網⾴預載資料 */
const preload = (): Promise<AxiosResponse<IResponse<LoginPayload>>> =>
  apiAxios.get<IResponse<LoginPayload>>(`${baseService}/login/preload`);

/** 登入狀態預檢 */
const isAlive = (): Promise<AxiosResponse<IResponse<LoginIsAlive>>> =>
  apiAxios.get<IResponse<LoginIsAlive>>(`${baseService}/is-alive`);

/** 取得驗證碼代碼 */
const captchaCode = (): Promise<AxiosResponse<IResponse<LoginCaptchaCode>>> =>
  apiAxios.get<IResponse<LoginCaptchaCode>>(`${baseService}/captcha/code`);

/** 取得驗證碼圖⽰ */ //todo
const captcha = (req: LoginCaptchaReq): Promise<AxiosResponse<Blob>> =>
  apiAxios.get<Blob>(`${baseService}/captcha`, {
    params: req,
    responseType: "blob",
  });

/** 登入 */
const login = (req: LoginReq): Promise<AxiosResponse<IResponse<null>>> =>
  apiAxios.post<IResponse<null>>(`${baseService}/login`, req);

/** 登入資訊 */
const loginInfo = (
  req: LoginInfoReq
): Promise<AxiosResponse<IResponse<LoginInfoRes>>> =>
  apiAxios.get<IResponse<LoginInfoRes>>(`${baseService}/login-info`, {
    params: req,
  });

/** 取得系統清單 */
const getApps = (): Promise<AxiosResponse<IResponse<AppsRes>>> =>
  apiAxios.get<IResponse<AppsRes>>(`${baseService}/apps`);

/** 登出 */
const logout = (): Promise<AxiosResponse<IResponse<null>>> =>
  apiAxios.get<IResponse<null>>(`${baseService}/logout`);

export const loginApi = {
  preload,
  isAlive,
  captchaCode,
  captcha,
  login,
  loginInfo,
  getApps,
  logout,
};
