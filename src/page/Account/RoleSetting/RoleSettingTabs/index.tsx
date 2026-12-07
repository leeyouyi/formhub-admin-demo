import Tabs from "components/Tabs";
import Tab from "components/Tabs/Tab";
import { EnumTabValue, RoleSettingForm, useTabsData } from "./init";
import SettingPage from "./Components/SettingPage";
import HistoryRecord from "./Components/HistoryRecord";
import { useForm } from "react-hook-form";
import { useInitMaster } from "./Components/SettingPage/init";
import { useInitDetail } from "./Components/HistoryRecord/init";
import { useInitRowDetail } from "./Components/HistoryRecord/RowDetail/init";

const RoleSettingTabs = () => {
  const tabsData = useTabsData();
  const { defaultActiveKey, id, tab } = tabsData;
  const initMaster = useInitMaster();
  const initDetail = useInitDetail();
  const initRowDetail = useInitRowDetail();
  const formReturn = useForm<RoleSettingForm>({
    defaultValues: {
      master: initMaster,
      detail: initDetail,
      rowDetail: initRowDetail,
      reloadCount: 0,
    },
  });

  return (
    <Tabs NoBg defaultActiveKey={defaultActiveKey} id={id}>
      {tab.map((item) => {
        return (
          <Tab key={item.eventKey} eventKey={item.eventKey} title={item.title}>
            {item.id === EnumTabValue.settingPage && (
              <SettingPage formReturn={formReturn} />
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

export default RoleSettingTabs;
