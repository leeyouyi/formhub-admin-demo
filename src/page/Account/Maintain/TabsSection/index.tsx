import { TabsSectionProps } from "./init";
import Tabs from "components/Tabs";
import Tab from "components/Tabs/Tab";
import { EnumTabValue, useTabsData } from "./init";
import Information from "./components/Information";
import HistoryRecord from "./components/HistoryRecord";
import NotificationSetting from "./components/NotificationSetting";
import { useAppDispatch } from "store/hooks";
import { setBreadcrumbList } from "store/features/breadcrumbListSlice";
import { initTitle } from "../init";
import { useEffect, useState } from "react";

const TabsSection = (props: TabsSectionProps) => {
  const { formReturn } = props;
  const { setValue, watch } = formReturn;
  const pageType = watch("pageType");
  const step = watch("step");

  const dispatch = useAppDispatch();
  const tabsData = useTabsData();
  const { defaultActiveKey, id, tab } = tabsData;
  const [tabData, setTabData] = useState(tab);

  const handleSelect = (e: string | null) => {
    if (e === EnumTabValue.maintain) {
      dispatch(setBreadcrumbList([]));
      setValue("pageType", "main");
      setValue("pageTitle", initTitle);
    }
  };
  useEffect(() => {
    if (pageType === "add") {
      const newTabData = tab.map((item) => {
        if (item.id === EnumTabValue.notificationSetting) {
          return { ...item, show: step > 1 };
        }
        if (item.id === EnumTabValue.historyRecord) {
          return { ...item, show: step > 1 };
        }
        return item;
      });
      setTabData(newTabData);
    }
  }, [pageType, step]);

  return (
    <Tabs
      NoBg
      defaultActiveKey={defaultActiveKey}
      id={id}
      onSelect={handleSelect}
    >
      {tabData.map((item) => {
        return (
          <Tab
            key={item.eventKey}
            eventKey={item.eventKey}
            title={item.title}
            tabClassName={!item.show ? "d-none" : ""}
          >
            {item.id === EnumTabValue.information && (
              <Information formReturn={formReturn} />
            )}
            {item.id === EnumTabValue.notificationSetting && (
              <NotificationSetting formReturn={formReturn} />
            )}
            {item.id === EnumTabValue.historyRecord && (
              <HistoryRecord formReturn={formReturn} />
            )}
          </Tab>
        );
      })}
    </Tabs>
  );
};

export default TabsSection;
