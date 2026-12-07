import apiAxios from "api/apiAxios";
import { AxiosResponse } from "axios";
import { IResponse } from "api/common";
import {
  GroupSettingAddReq,
  GroupSettingAddRes,
  GroupSettingDeleteReq,
  GroupSettingOneReq,
  GroupSettingOneRes,
  GroupSettingPayload,
  GroupSettingSaveReq,
} from "./type";

const baseService = "/auth/groups";

/** 權限群組網⾴預載資料 */
const preload = (): Promise<AxiosResponse<IResponse<GroupSettingPayload>>> =>
  apiAxios.get<IResponse<GroupSettingPayload>>(`${baseService}/preload`);

/** 新增權限群組 */
const addGroup = (
  data: GroupSettingAddReq
): Promise<AxiosResponse<IResponse<GroupSettingAddRes>>> =>
  apiAxios.put<IResponse<GroupSettingAddRes>>(`${baseService}`, data);

/** 刪除權限群組 */
const deleteGroup = (
  data: GroupSettingDeleteReq
): Promise<AxiosResponse<IResponse<null>>> =>
  apiAxios.delete<IResponse<null>>(`${baseService}/${data.id}`);

/** 取得權限群組明細資料(單筆) */
const getOneGroup = (
  req: GroupSettingOneReq
): Promise<AxiosResponse<IResponse<GroupSettingOneRes>>> =>
  apiAxios.get<IResponse<GroupSettingOneRes>>(`${baseService}/${req.id}`);

/** 儲存權限群組 */
const saveGroup = (
  data: GroupSettingSaveReq
): Promise<AxiosResponse<IResponse<null>>> => {
  const { id, ...other } = data;
  return apiAxios.post<IResponse<null>>(`${baseService}/${id}`, other);
};

export const groupSettingApi = {
  preload,
  addGroup,
  deleteGroup,
  getOneGroup,
  saveGroup,
};
