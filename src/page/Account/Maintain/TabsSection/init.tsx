import { UseFormReturn } from "react-hook-form";
import { MaintainForm } from "../init";
import { EnumTab, EnumTabs } from "components/Tabs/init";

export enum EnumTabValue {
  maintain = "maintain",
  information = "information",
  notificationSetting = "notificationSetting",
  historyRecord = "historyRecord",
}

export const useTabsData = () => ({
  [EnumTabs.defaultActiveKey]: "information",
  [EnumTabs.id]: "tab-id",
  [EnumTabs.tab]: [
    {
      [EnumTab.eventKey]: EnumTabValue.maintain,
      [EnumTab.title]: (
        <div className="inline-flex-gap4">
          <i className="icon-arrow-left-long"></i>
          <span className="d-sm-inline-block">返回查詢頁</span>
        </div>
      ),
      [EnumTab.id]: EnumTabValue.maintain,
      [EnumTab.show]: true,
    },
    {
      [EnumTab.eventKey]: EnumTabValue.information,
      [EnumTab.title]: "基本資料",
      [EnumTab.id]: EnumTabValue.information,
      [EnumTab.show]: true,
    },
    {
      [EnumTab.eventKey]: EnumTabValue.notificationSetting,
      [EnumTab.title]: "通知設定",
      [EnumTab.id]: EnumTabValue.notificationSetting,
      [EnumTab.show]: true,
    },
    {
      [EnumTab.eventKey]: EnumTabValue.historyRecord,
      [EnumTab.title]: "歷程記錄",
      [EnumTab.id]: EnumTabValue.historyRecord,
      [EnumTab.show]: true,
    },
  ],
});

export interface TabsSectionProps {
  formReturn: UseFormReturn<MaintainForm>;
}
