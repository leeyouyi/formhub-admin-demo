import Tabs from "components/Tabs";
import { EnumTabValue, TabsSectionProps, useTabsData } from "./init";
import Tab from "components/Tabs/Tab";
import MaintainPage from "./components/MaintainPage";

const TabsSection = (props: TabsSectionProps) => {
  const { formReturn } = props;
  const { setValue, watch } = formReturn;
  const reloadCount = watch("reloadCount");

  const tabsData = useTabsData();
  const { defaultActiveKey, id, tab } = tabsData;

  const handleSelect = (e: string | null) => {
    if (e === EnumTabValue.queryPage) {
      setValue("pageType", "main");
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
          <Tab key={item.eventKey} eventKey={item.eventKey} title={item.title}>
            {item.id === EnumTabValue.maintainPage && (
              <MaintainPage formReturn={formReturn} />
            )}
          </Tab>
        );
      })}
    </Tabs>
  );
};

export default TabsSection;
