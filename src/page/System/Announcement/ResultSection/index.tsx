import Table from "components/Table";
import Title from "components/Title";
import { columns, EnumDetail, Idetail, ResultSectionProps } from "./init";
import Button from "components/Button";
import { TableRendeCell } from "components/Table/init";
import { ButtonVariant } from "components/Button/init";
import { PageEnent } from "components/Table/Paginator";
import { announcementApi } from "api/system/announcement";
import { AnnouncementOneReq } from "api/system/announcement/type";
import { setRtnMsg } from "store/features/rtnMsgSlice";
import { useAppDispatch } from "store/hooks";

function ResultSection(props: ResultSectionProps) {
  const { formReturn } = props;
  const { watch, setValue } = formReturn;
  const master = watch("master");
  const detail = watch("detail");
  const tablePage = watch("tablePage");
  const showResult = watch("showResult");
  const reloadCount = watch("reloadCount");
  const dispatch = useAppDispatch();

  const handleClick = (row: Idetail) => () => {
    setValue("pageType", "edit");
    getRowData({ id: row[EnumDetail.id] });
  };

  const getRowData = async (req: AnnouncementOneReq) => {
    const response = await announcementApi.getOneAnnouncements(req);
    const { payload } = response.data;
    if (payload) {
      setValue("rowDetail", { ...payload, id: req.id });
    }
  };

  const handleAdd = () => {
    setValue("pageType", "add");
  };

  const handleDelete = async () => {
    const selected = detail.filter((item) => item.selected);
    const ids = selected.map((item) => item[EnumDetail.id]);
    const req = {
      ids: ids,
    };
    const response = await announcementApi.deleteAnnouncements(req);
    const { msg, code } = response.data;
    if (msg) {
      dispatch(setRtnMsg({ show: true, msg, isError: code !== "200" }));
    }
    if (code === "200") {
      setValue("reloadCount", reloadCount + 1);
    }
  };

  const handleRowClick = (row: Idetail) => () => {
    const data = detail.map((item) => {
      if (item[EnumDetail.id] === row[EnumDetail.id]) {
        return {
          ...item,
          selected: !row.selected,
        };
      }
      return item;
    });
    setValue("detail", data);
  };

  const handleSelect = (row: Idetail, checked: boolean) => {
    const data = detail.map((item) => {
      if (item[EnumDetail.id] === row[EnumDetail.id]) {
        return {
          ...item,
          selected: checked,
        };
      }
      return item;
    });
    setValue("detail", data);
  };

  const renderCell = ({ row, field }: TableRendeCell<Idetail>) => {
    type k = keyof typeof row;
    const col = field as k;
    switch (field) {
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
            <div className="btn-item mx-1 mb-1">
              <Button
                text="刪除"
                variant={ButtonVariant.outlinePrimary}
                icon="icon-trash-can1 me-1"
                onClick={handleDelete}
              />
            </div>
            <div className="btn-item float-lg-end mb-1">
              <Button
                text="新增"
                variant={ButtonVariant.outlinePrimary}
                icon="icon-plus me-1"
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
            onSelected={handleSelect}
            onRowClick={handleRowClick}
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
