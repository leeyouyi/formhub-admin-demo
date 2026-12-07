import Tabs from "components/Tabs";
import { EnumTabValue, TabsSectionProps, useTabsData } from "./init";
import Tab from "components/Tabs/Tab";
import MaintainPage from "./components/MaintainPage";
import { useInitRowDetail } from "./components/MaintainPage/init";

const TabsSection = (props: TabsSectionProps) => {
  const { formReturn } = props;
  const { setValue, watch } = formReturn;
  const initRowDetail = useInitRowDetail();
  const tabsData = useTabsData();
  const { defaultActiveKey, id, tab } = tabsData;
  const reloadCount = watch("reloadCount");

  const handleSelect = (e: string | null) => {
    if (e === EnumTabValue.queryPage) {
      setValue("pageType", "main");
      setValue("rowDetail", initRowDetail);
      setValue("reloadCount", reloadCount + 1);
    }
  };

  return (
    <Tabs
      NoBg
      defaultActiveKey={defaultActiveKey}
      id={id}
      onSelect={handleSelect}
    >
      {tab.map((item) => {
        return (
          <Tab
            key={item.eventKey}
            eventKey={item.eventKey}
            title={item.title}
            tabClassName={!item.show ? "d-none" : ""}
          >
            {item.show && item.id === EnumTabValue.maintainPage && (
              <MaintainPage formReturn={formReturn} />
            )}
          </Tab>
        );
      })}
    </Tabs>
  );
};

export default TabsSection;
