import PageTitle from "components/PageTitle";
import Title from "components/Title";
import MainTree from "./MainTree";
import QuerySection from "./QuerySection";
import { useForm } from "react-hook-form";
import { GroupSettingForm } from "./init";
import { useInitMaster } from "./QuerySection/init";
import { useInitRowDetail } from "./DetailTree/init";

const GroupSetting = () => {
  const initMaster = useInitMaster();
  const initRowDetail = useInitRowDetail();
  const formReturn = useForm<GroupSettingForm>({
    defaultValues: {
      master: initMaster,
      rowDetail: initRowDetail,
      payload: {},
      showRight: false,
    },
  });

  return (
    <>
      <div className="container-fluid">
        <PageTitle title="權限功能群組設定" />
        <Title icon="icon-grid-round-2-plus titicon" text="帳號群組管理" />
        <div className="d-xl-flex">
          <MainTree formReturn={formReturn} />
          <QuerySection formReturn={formReturn} />
        </div>
      </div>
    </>
  );
};

export default GroupSetting;
