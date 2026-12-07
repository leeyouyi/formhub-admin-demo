import apiAxios from "api/apiAxios";
import { AxiosResponse } from "axios";
import { IpayloadList, IResponse } from "api/common";
import {
  OperationPayload,
  OperationReq,
  OperationRes,
  OperationOneReq,
  OperationOneRes,
  OperationExportReq,
} from "./type";

const baseService = "/common";

/** 系統使⽤者使⽤記錄網⾴預載資料 */
const preload = (): Promise<AxiosResponse<IResponse<OperationPayload>>> =>
  apiAxios.get<IResponse<OperationPayload>>(
    `${baseService}/operation-logs/preload`
  );

/** 查詢系統使⽤者使⽤記錄 */
const getOperation = (
  req: OperationReq
): Promise<AxiosResponse<IResponse<IpayloadList<OperationRes>>>> =>
  apiAxios.get<IResponse<IpayloadList<OperationRes>>>(
    `${baseService}/operation-logs`,
    {
      params: req,
    }
  );

/** 檢視系統使⽤者使⽤記錄請求/回覆(單筆) */
const getOneOperation = (
  req: OperationOneReq
): Promise<AxiosResponse<IResponse<OperationOneRes>>> =>
  apiAxios.get<IResponse<OperationOneRes>>(
    `${baseService}/operation-logs/${req.id}`
  );

/** 匯出系統使⽤者使⽤記錄 */
const exportOperation = (
  req: OperationExportReq
): Promise<AxiosResponse<IResponse<null>>> =>
  apiAxios.get<IResponse<null>>(`${baseService}/operation-logs/export`, {
    params: req,
  });

export const operationApi = {
  preload,
  getOperation,
  getOneOperation,
  exportOperation,
};
