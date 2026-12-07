import { EnumTab, EnumTabs } from "components/Tabs/init";
import { UseFormReturn } from "react-hook-form";
import { CodeMaintainForm } from "../init";

export enum EnumTabValue {
  queryPage = "queryPage",
  maintainPage = "maintainPage",
}

export const useTabsData = () => ({
  [EnumTabs.defaultActiveKey]: "maintainPage",
  [EnumTabs.id]: "tab-id",
  [EnumTabs.tab]: [
    {
      [EnumTab.eventKey]: EnumTabValue.queryPage,
      [EnumTab.title]: (
        <div className="inline-flex-gap4">
          <i className="icon-arrow-left-long"></i>
          <span className="d-sm-inline-block">返回查詢頁</span>
        </div>
      ),
      [EnumTab.id]: EnumTabValue.queryPage,
    },
    {
      [EnumTab.eventKey]: EnumTabValue.maintainPage,
      [EnumTab.title]: "維護頁",
      [EnumTab.id]: EnumTabValue.maintainPage,
    },
  ],
});

export interface TabsSectionProps {
  formReturn: UseFormReturn<CodeMaintainForm>;
}
