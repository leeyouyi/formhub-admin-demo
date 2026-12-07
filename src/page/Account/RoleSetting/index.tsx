import PageTitle from "components/PageTitle";
import RoleSettingTabs from "./RoleSettingTabs";

const RoleSetting = () => {
  return (
    <div className="container-fluid">
      <PageTitle title="使用者帳號密碼原則設定" />
      <RoleSettingTabs />
    </div>
  );
};

export default RoleSetting;
