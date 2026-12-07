import PageTitle from "components/PageTitle";
import { useInitMaster } from "./QuerySection/init";
import { useForm } from "react-hook-form";
import { CodeMaintainForm } from "./init";
import ResultSection from "./ResultSection";
import QuerySection from "./QuerySection";
import { useInitDetail } from "./ResultSection/init";
import { initTablePage } from "api/common";
import TabsSection from "./TabsSection";
import { useInitRowMaster } from "./TabsSection/components/MaintainPage/init";

const CodeMaintain = () => {
  const initMaster = useInitMaster();
  const initDetail = useInitDetail();
  const initRowMaster = useInitRowMaster();
  const formReturn = useForm<CodeMaintainForm>({
    defaultValues: {
      codeTypeOptions: [],
      master: initMaster,
      detail: initDetail,
      rowDetail: {},
      rowMaster: initRowMaster,
      tablePage: initTablePage,
      showResult: false,
      pageType: "main",
      reloadCount: 0,
    },
  });
  const { watch } = formReturn;
  const pageType = watch("pageType");

  return (
    <div className="container-fluid">
      <PageTitle title="代碼檔維護作業" />

      {pageType === "main" && (
        <>
          <QuerySection formReturn={formReturn} />
          <ResultSection formReturn={formReturn} />
        </>
      )}
      {pageType === "edit" && <TabsSection formReturn={formReturn} />}
    </div>
  );
};
export default CodeMaintain;
