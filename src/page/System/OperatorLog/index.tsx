import PageTitle from "components/PageTitle";
import QuerySection from "./QuerySection";
import ResultSection from "./ResultSection";
import { useForm } from "react-hook-form";
import { useInitMaster } from "./QuerySection/init";
import { useInitDetail, useInitRowDetail } from "./ResultSection/init";
import { initTablePage } from "api/common";
import { initTitle, OperatorLogForm } from "./init";
import { useInitViewDetail } from "./TabsSection/components/ViewPage/init";
import TabsSection from "./TabsSection";

const OperatorLog = () => {
  const initMaster = useInitMaster();
  const initDetail = useInitDetail();
  const initRowDetail = useInitRowDetail();
  const initViewDetail = useInitViewDetail();

  const formReturn = useForm<OperatorLogForm>({
    defaultValues: {
      master: initMaster,
      detail: initDetail,
      rowDetail: initRowDetail,
      tablePage: initTablePage,
      showResult: false,
      pageType: "main",
      viewDetail: initViewDetail,
      pageTitle: initTitle,
      reloadCount: 0,
    },
  });
  const { watch } = formReturn;
  const pageType = watch("pageType");
  const pageTitle = watch("pageTitle");

  return (
    <div className="container-fluid">
      <PageTitle title={pageTitle} />
      {pageType === "main" && (
        <>
          <QuerySection formReturn={formReturn} />
          <ResultSection formReturn={formReturn} />
        </>
      )}
      {pageType === "view" && <TabsSection formReturn={formReturn} />}
    </div>
  );
};

export default OperatorLog;
