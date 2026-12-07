import Table from "components/Table";
import Title from "components/Title";
import { columns, EnumDetail, Idetail, ResultSectionProps } from "./init";
import { TableRendeCell } from "components/Table/init";
import { ButtonVariant } from "components/Button/init";
import Button from "components/Button";
import { setBreadcrumbList } from "store/features/breadcrumbListSlice";
import { useAppDispatch } from "store/hooks";
import { initTitle } from "../init";
import { PageEnent } from "components/Table/Paginator";

const ResultSection = (props: ResultSectionProps) => {
  const { formReturn } = props;
  const { watch, setValue } = formReturn;
  const master = watch("master");
  const detail = watch("detail");
  const showResult = watch("showResult");
  const reloadCount = watch("reloadCount");
  const tablePage = watch("tablePage");

  const dispatch = useAppDispatch();

  const handleClick = (row: Idetail) => () => {
    const newBreadcrumbList = [`${initTitle}-維護`];
    dispatch(setBreadcrumbList(newBreadcrumbList));
    setValue("pageType", "edit");
    setValue("pageTitle", `${initTitle}-維護`);
    setValue("rowDetail", row);
  };

  // 跳轉到新增頁面
  const handleAdd = () => {
    const newBreadcrumbList = [`${initTitle}-新增`];
    dispatch(setBreadcrumbList(newBreadcrumbList));
    setValue("pageType", "add");
    setValue("pageTitle", `${initTitle}-新增`);
  };

  const renderCell = ({ row, field }: TableRendeCell<Idetail>) => {
    type k = keyof typeof row;
    const col = field as k;
    switch (field) {
      case EnumDetail.statusName: {
        //Y=有效, L=鎖定. N=無效
        const icon =
          row[EnumDetail.status] === "Y"
            ? "icon-circle-check text-success me-1"
            : row[col] === "L"
            ? "icon-circle-exclamation text-warning me-1 "
            : "icon-circle-xmark me-1";
        return (
          <span>
            <i className={icon}></i>
            {row[col]}
          </span>
        );
      }
      case EnumDetail.fnc:
        return (
          <Button
            text="維護"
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
          <Title icon="icon-file-lines titicon" text="查詢清單">
            <div className="btn-item float-lg-end mb-1">
              <Button
                text="新增"
                icon="icon-plus me-1"
                variant={ButtonVariant.outlinePrimary}
                onClick={handleAdd}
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
};

export default ResultSection;
