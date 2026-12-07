import PageTitle from "components/PageTitle";
import QuerySection from "./QuerySection";
import ResultSection from "./ResultSection";
import { initInfo, initNotification, initTitle, MaintainForm } from "./init";
import { useForm } from "react-hook-form";
import { useInitMaster } from "./QuerySection/init";
import { useInitDetail, useInitRowDetail } from "./ResultSection/init";
import TabsSection from "./TabsSection";
import { initTablePage } from "api/common";

const Maintain = () => {
  const initMaster = useInitMaster();
  const initDetail = useInitDetail();
  const initRowDetail = useInitRowDetail();
  const formReturn = useForm<MaintainForm>({
    defaultValues: {
      master: initMaster,
      detail: initDetail,
      rowDetail: initRowDetail,
      payload: {},
      info: initInfo,
      notification: initNotification,
      showResult: false,
      tablePage: initTablePage,
      pageType: "main",
      pageTitle: initTitle,
      reloadCount: 0,
      step: 1,
    },
  });
  const { watch } = formReturn;
  const title = watch("pageTitle");
  const pageType = watch("pageType");

  return (
    <div className="container-fluid">
      <PageTitle title={title} />
      {pageType === "main" && (
        <>
          <QuerySection formReturn={formReturn} />
          <ResultSection formReturn={formReturn} />
        </>
      )}
      {pageType === "add" && <TabsSection formReturn={formReturn} />}
      {pageType === "edit" && <TabsSection formReturn={formReturn} />}
    </div>
  );
};

export default Maintain;
