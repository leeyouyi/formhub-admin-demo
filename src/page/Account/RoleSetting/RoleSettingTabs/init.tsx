import { EnumTab, EnumTabs } from "components/Tabs/init";
import { Emaster, Imaster } from "./Components/SettingPage/init";
import { FieldPath, Path } from "react-hook-form";
import { Idetail } from "./Components/HistoryRecord/init";
import { IrowDetail } from "./Components/HistoryRecord/RowDetail/init";

export enum EnumTabValue {
  settingPage = "settingPage",
  historyRecord = "historyRecord",
}

export const useTabsData = () => ({
  [EnumTabs.defaultActiveKey]: "settingPage",
  [EnumTabs.id]: "tab-id",
  [EnumTabs.tab]: [
    {
      [EnumTab.eventKey]: EnumTabValue.settingPage,
      [EnumTab.title]: "設定頁",
      [EnumTab.id]: EnumTabValue.settingPage,
    },
    {
      [EnumTab.eventKey]: EnumTabValue.historyRecord,
      [EnumTab.title]: "歷程記錄",
      [EnumTab.id]: EnumTabValue.historyRecord,
    },
  ],
});

export interface RoleSettingForm {
  master: Imaster;
  detail: Idetail[];
  rowDetail: IrowDetail;
  reloadCount: number;
}

export const nameMaster = (
  field: Path<typeof Emaster>
): FieldPath<RoleSettingForm> => `master.${field}`;
