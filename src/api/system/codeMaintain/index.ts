import apiAxios from "api/apiAxios";
import { AxiosResponse } from "axios";
import { IpayloadList, IResponse } from "api/common";
import {
  CodeMaintainOneCodeReq,
  CodeMaintainOneCodeRes,
  CodeMaintainCodesReq,
  CodeMaintainCodesRes,
  CodeMaintainModifyCodesReq,
  CodeMaintainPayload,
  CodeMaintainModifyCodesReqId,
} from "./type";

const baseService = "/common";

/** 代碼檔網⾴預載資料 */
const preload = (): Promise<AxiosResponse<IResponse<CodeMaintainPayload>>> =>
  apiAxios.get<IResponse<CodeMaintainPayload>>(`${baseService}/codes/preload`);

/** 查詢代碼檔清單 */
const getCodes = (
  req: CodeMaintainCodesReq
): Promise<AxiosResponse<IResponse<IpayloadList<CodeMaintainCodesRes>>>> =>
  apiAxios.get<IResponse<IpayloadList<CodeMaintainCodesRes>>>(
    `${baseService}/codes`,
    {
      params: req,
    }
  );

/** 查詢代碼檔資料明細(單筆) */
const getOneCode = (
  req: CodeMaintainOneCodeReq
): Promise<AxiosResponse<IResponse<CodeMaintainOneCodeRes>>> =>
  apiAxios.get<IResponse<CodeMaintainOneCodeRes>>(
    `${baseService}/codes/${req.codeType}/${req.code}`,
    { params: req }
  );
/** 異動代碼檔資料 */
const modifyCodes = (
  path: CodeMaintainModifyCodesReqId,
  req: CodeMaintainModifyCodesReq
): Promise<AxiosResponse<IResponse<null>>> =>
  apiAxios.post<IResponse<null>>(
    `${baseService}/codes/${path.codeType}/${path.code}`,
    req
  );

export const codeMaintainApi = {
  preload,
  getCodes,
  getOneCode,
  modifyCodes,
};
