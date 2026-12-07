import { CodeMaintainOneCodeRes, Options } from "api/system/codeMaintain/type";
import { Imaster } from "./QuerySection/init";
import { Idetail } from "./ResultSection/init";
import { IRequestList } from "api/common";
import { IrowMaster } from "./TabsSection/components/MaintainPage/init";

export interface CodeMaintainForm {
  master: Imaster;
  detail: Idetail[];
  rowDetail: CodeMaintainOneCodeRes;
  rowMaster: IrowMaster;
  codeTypeOptions: Options[];
  tablePage: IRequestList;
  showResult: boolean;
  pageType: string;
  reloadCount: number;
}
