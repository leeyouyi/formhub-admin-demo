import PageTitle from "components/PageTitle";
import QuerySection from "./QuerySection";
import ResultSection from "./ResultSection";
import { useForm } from "react-hook-form";
import { useInitMaster } from "./QuerySection/init";
import { useInitDetail, useInitRowDetail } from "./ResultSection/init";
import { initTablePage } from "api/common";
import { initTitle, CalendarsForm } from "./init";
import TabsSection from "./TabsSection";

const CalendarMaintain = () => {
  const initMaster = useInitMaster();
  const initDetail = useInitDetail();
  const initRowDetail = useInitRowDetail();

  const formReturn = useForm<CalendarsForm>({
    defaultValues: {
      dayTypeOptions: [],
      master: initMaster,
      detail: initDetail,
      rowDetail: initRowDetail,
      tablePage: initTablePage,
      showResult: false,
      pageType: "main",
      pageTitle: initTitle,
      reloadCount: 0,
      holidays: [],
    },
  });
  const { watch } = formReturn;
  const pageType = watch("pageType");
  const pageTitle = watch("pageTitle");

  return (
    <>
      <div className="container-fluid">
        <PageTitle title={pageTitle} />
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
    </>
  );
};

export default CalendarMaintain;
