import { EnumTab, EnumTabs } from "components/Tabs/init";
import { UseFormReturn } from "react-hook-form";
import { OperatorLogForm } from "../init";

export enum EnumTabValue {
  queryPage = "queryPage",
  viewPage = "viewPage",
}

export const useTabsData = () => ({
  [EnumTabs.defaultActiveKey]: "viewPage",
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
      [EnumTab.show]: true,
    },
    {
      [EnumTab.eventKey]: EnumTabValue.viewPage,
      [EnumTab.title]: "檢視",
      [EnumTab.id]: EnumTabValue.viewPage,
      [EnumTab.show]: true,
    },
  ],
});

export interface TabsSectionProps {
  formReturn: UseFormReturn<OperatorLogForm>;
}
