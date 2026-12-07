import Table from "components/Table";
import Title from "components/Title";
import { columns, EnumDetail, Idetail, ResultSectionProps } from "./init";
import Button from "components/Button";
import { TableRendeCell } from "components/Table/init";
import { ButtonVariant } from "components/Button/init";
import { PageEnent } from "components/Table/Paginator";
import { codeMaintainApi } from "api/system/codeMaintain";
import { CodeMaintainOneCodeReq } from "api/system/codeMaintain/type";

function ResultSection(props: ResultSectionProps) {
  const { formReturn } = props;
  const { watch, setValue } = formReturn;
  const master = watch("master");
  const detail = watch("detail");
  const showResult = watch("showResult");
  const tablePage = watch("tablePage");
  const reloadCount = watch("reloadCount");

  const getOneCode = async (req: CodeMaintainOneCodeReq) => {
    const response = await codeMaintainApi.getOneCode(req);
    const { payload } = response.data;
    if (payload) {
      setValue("rowDetail", payload);
    }
  };

  const handleClick = (row: Idetail) => () => {
    const { codeType, code } = row;
    getOneCode({ codeType, code });
    setValue("pageType", "edit");
  };

  const renderCell = ({ row, field }: TableRendeCell<Idetail>) => {
    type k = keyof typeof row;
    const col = field as k;
    switch (field) {
      case EnumDetail.fnc:
        return (
          <Button
            text="編輯"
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

  return (
    <>
      {showResult && (
        <>
          <Title icon="icon-file-lines titicon" text="查詢清單" />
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
