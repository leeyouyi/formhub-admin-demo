import { EnumTab, EnumTabs } from "components/Tabs/init";
import { UseFormReturn } from "react-hook-form";
import { HomeAnnouncementsForm } from "../init";

export enum EnumTabValue {
  newsMsg = "newsMsg",
  historyMsg = "historyMsg",
}

export const useTabsData = () => ({
  [EnumTabs.defaultActiveKey]: "newsMsg",
  [EnumTabs.id]: "tab-id",
  [EnumTabs.tab]: [
    {
      [EnumTab.eventKey]: EnumTabValue.newsMsg,
      [EnumTab.title]: "最新消息",
      [EnumTab.id]: EnumTabValue.newsMsg,
    },
    {
      [EnumTab.eventKey]: EnumTabValue.historyMsg,
      [EnumTab.title]: "歷史消息",
      [EnumTab.id]: EnumTabValue.historyMsg,
    },
  ],
});

export interface HomeTabsProps {
  formReturn: UseFormReturn<HomeAnnouncementsForm>;
  hasTablePage?: boolean;
}
