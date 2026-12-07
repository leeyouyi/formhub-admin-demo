import PageTitle from "components/PageTitle";
import QuerySection from "./QuerySection";
import ResultSection from "./ResultSection";
import { useForm } from "react-hook-form";
import { useInitMaster } from "./QuerySection/init";
import { useInitDetail } from "./ResultSection/init";
import { AnnouncementForm } from "./init";
import { initTablePage } from "api/common";
import TabsSection from "./TabsSection";
import { useInitRowDetail } from "./TabsSection/components/MaintainPage/init";

const Announcement = () => {
  const initMaster = useInitMaster();
  const initDetail = useInitDetail();
  const initRowDetail = useInitRowDetail();
  const formReturn = useForm<AnnouncementForm>({
    defaultValues: {
      master: initMaster,
      detail: initDetail,
      rowDetail: initRowDetail,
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
      <PageTitle title="公布欄管理作業" />
      {pageType === "main" && (
        <>
          <QuerySection formReturn={formReturn} />
          <ResultSection formReturn={formReturn} />
        </>
      )}

      {(pageType === "add" || pageType === "edit") && (
        <TabsSection formReturn={formReturn} />
      )}
    </div>
  );
};

export default Announcement;
