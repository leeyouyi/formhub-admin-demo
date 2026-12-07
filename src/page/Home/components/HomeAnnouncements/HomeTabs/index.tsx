import Tabs from "components/Tabs";
import Tab from "components/Tabs/Tab";
import { EnumTabValue, HomeTabsProps, useTabsData } from "./init";
import NewsMsg from "./components/NewsMsg";
import HistoryMsg from "./components/HistoryMsg";

const HomeTabs = (props: HomeTabsProps) => {
  const { formReturn, hasTablePage = false } = props;
  const tabsData = useTabsData();
  const { defaultActiveKey, id, tab } = tabsData;

  return (
    <Tabs defaultActiveKey={defaultActiveKey} id={id}>
      {tab.map((item) => {
        return (
          <Tab key={item.eventKey} eventKey={item.eventKey} title={item.title}>
            {item.id === EnumTabValue.newsMsg && (
              <NewsMsg formReturn={formReturn} hasTablePage={hasTablePage} />
            )}
            {item.id === EnumTabValue.historyMsg && (
              <HistoryMsg formReturn={formReturn} hasTablePage={hasTablePage} />
            )}
          </Tab>
        );
      })}
    </Tabs>
  );
};

export default HomeTabs;
