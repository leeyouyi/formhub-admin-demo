import Tabs from "components/Tabs";
import { EnumTabValue, TabsSectionProps, useTabsData } from "./init";
import Tab from "components/Tabs/Tab";
import ViewPage from "./components/ViewPage";

const TabsSection = (props: TabsSectionProps) => {
  const { formReturn } = props;
  const { setValue } = formReturn;

  const tabsData = useTabsData();
  const { defaultActiveKey, id, tab } = tabsData;

  const handleSelect = (e: string | null) => {
    if (e === EnumTabValue.queryPage) {
      setValue("pageType", "main");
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
            {item.show && item.id === EnumTabValue.viewPage && (
              <ViewPage formReturn={formReturn} />
            )}
          </Tab>
        );
      })}
    </Tabs>
  );
};

export default TabsSection;
