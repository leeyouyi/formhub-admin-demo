import Table from "components/Table";
import Title from "components/Title";
import { columns, EnumDetail, Idetail, ResultSectionProps } from "./init";
import Button from "components/Button";
import { TableRendeCell } from "components/Table/init";
import { ButtonVariant } from "components/Button/init";
import { PageEnent } from "components/Table/Paginator";
import { calendarsApi } from "api/system/calendarsMaintain";
import { useAppDispatch } from "store/hooks";
import { setRtnMsg } from "store/features/rtnMsgSlice";
import { formatDate } from "consts";
import { CalendarsOneReq } from "api/system/calendarsMaintain/type";

function ResultSection(props: ResultSectionProps) {
  const { formReturn } = props;
  const { watch, setValue } = formReturn;
  const master = watch("master");
  const detail = watch("detail");
  const showResult = watch("showResult");
  const reloadCount = watch("reloadCount");
  const tablePage = watch("tablePage");
  const rowDetail = watch("rowDetail");
  const dispatch = useAppDispatch();

  const handleClick = (row: Idetail) => async () => {
    setValue("pageType", "edit");
    setValue("pageTitle", "假日檔維護作業");
    setValue("rowDetail", row);
    getCalendarList({ date: row.date });
    const req = {
      date: row.date,
    };
    const response = await calendarsApi.getOneCalendar(req);
    const { payload } = response.data;
    if (payload) {
      const mapMaster = {
        ...rowDetail,
        ...payload,
      };
      setValue("rowDetail", mapMaster);
    }
  };

  const getCalendarList = async (req: CalendarsOneReq) => {
    const response = await calendarsApi.getCalendarList(req);
    const { payload } = response.data;
    if (payload) {
      const data = payload.map((item) => {
        return {
          date: item.date,
          holidayName: item.memo,
        };
      });
      setValue("holidays", data);
    }
  };

  const handleDelete = (row: Idetail) => async () => {
    const req = {
      date: row.date,
    };
    const response = await calendarsApi.deleteCalendar(req);
    const { msg, code } = response.data;
    if (msg) {
      dispatch(setRtnMsg({ show: true, msg, isError: code !== "200" }));
    }
    if (code === "200") {
      setValue("reloadCount", reloadCount + 1);
    }
  };

  const renderCell = ({ row, field }: TableRendeCell<Idetail>) => {
    type k = keyof typeof row;
    const col = field as k;
    switch (field) {
      case EnumDetail.fnc:
        return (
          <>
            <Button
              text="編輯"
              variant={ButtonVariant.primary}
              size="btn-sm"
              className="waves-light"
              onClick={handleClick(row)}
            />
            <Button
              text="刪除"
              variant={ButtonVariant.primary}
              size="btn-sm"
              className="waves-light"
              onClick={handleDelete(row)}
            />
          </>
        );
      default:
        return row[col];
    }
  };

  const handleAdd = () => {
    setValue("pageType", "add");
    setValue("pageTitle", "假日檔新增作業");
    getCalendarList({ date: formatDate(new Date()) });
  };

  return (
    <>
      {showResult && (
        <>
          <Title icon="icon-file-lines titicon" text="查詢清單">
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
