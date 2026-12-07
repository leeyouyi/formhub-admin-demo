import Table from "components/Table";
import Title from "components/Title";
import { columns, EnumDetail, Idetail, ResultSectionProps } from "./init";
import Button from "components/Button";
import { TableRendeCell } from "components/Table/init";
import { ButtonVariant } from "components/Button/init";
import { PageEnent } from "components/Table/Paginator";
import { Emaster } from "../QuerySection/init";
import { formatDate } from "consts";
import { HOST_API } from "config";

function ResultSection(props: ResultSectionProps) {
  const { formReturn } = props;
  const { watch, setValue } = formReturn;
  const master = watch("master");
  const detail = watch("detail");
  const showResult = watch("showResult");
  const tablePage = watch("tablePage");
  const reloadCount = watch("reloadCount");

  const handleClick = (row: Idetail) => () => {
    setValue("pageType", "view");
    setValue("pageTitle", "系統使用者使用記錄查詢-畫面輸出入資訊檢視");
    setValue("rowDetail", row);
  };

  const renderCell = ({ row, field }: TableRendeCell<Idetail>) => {
    type k = keyof typeof row;
    const col = field as k;
    switch (field) {
      case EnumDetail.loginId:
        return (
          <div>
            {row[EnumDetail.loginId]}/{row[EnumDetail.loginUserName]}
          </div>
        );
      case EnumDetail.fnc:
        return (
          <Button
            text="檢視"
            variant={ButtonVariant.primary}
            size="btn-sm"
            className="waves-light"
            onClick={handleClick(row)}
          />
        );
      default:
        return row[col];
    }
  };

  const handleExport = async () => {
    const { startDate, endDate } = master;
    const mapMaster = {
      ...master,
      [Emaster.startDate]: formatDate(startDate),
      [Emaster.endDate]: formatDate(endDate),
    };
    window.open(
      `${HOST_API}/common/operation-logs/export?agencyCode=${mapMaster.agencyCode}&unitCode=${mapMaster.unitCode}&functionCode=${mapMaster.functionCode}&startDate=${mapMaster.startDate}&endDate=${mapMaster.endDate}`,
      "_blank"
    );
  };

  return (
    <>
      {showResult && (
        <>
          <Title icon="icon-file-lines titicon" text="查詢清單">
            <div className="btn-item float-lg-end mb-1">
              <Button
                text="匯出Excel"
                variant={ButtonVariant.outlinePrimary}
                onClick={handleExport}
              />
            </div>
          </Title>
          <Table
            columns={columns}
            data={detail}
            renderCell={renderCell}
            paginator
            {...tablePage}
            onPageChange={(enent: PageEnent) => {
              setValue("master", { ...master, ...enent });
              setValue("tablePage", {
                ...tablePage,
                ...enent,
              });
              setValue("reloadCount", reloadCount + 1);
            }}
          />
        </>
      )}
    </>
  );
}

export default ResultSection;
