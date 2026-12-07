import Table from "components/Table";
import { columns, EnumDetail, HistoryMsgProps, IhistoryDetail } from "./init";
import { TableRendeCell } from "components/Table/init";
import { EhomeAnnouncements } from "../../../init";
import { PageEnent } from "components/Table/Paginator";
import { HomeAnnouncementsReq } from "api/home/type";
import { homeApi } from "api/home";

const HistoryMsg = (props: HistoryMsgProps) => {
  const { formReturn, hasTablePage = false } = props;
  const { watch, setValue } = formReturn;
  const historyDetail = watch("historyDetail");
  const historyAttachments = watch("historyAttachments");
  const historyTablePage = watch("historyTablePage");

  const getApiHistory = async (req: HomeAnnouncementsReq) => {
    const response = await homeApi.announcements(req);
    const { payload } = response.data;
    if (payload) {
      const { content, ...other } = payload;
      const tablePage = {
        pageNumber: other.number,
        pageSize: other.size,
        totalPages: other.totalPages,
        totalElements: other.totalElements,
      };
      setValue("historyTablePage", tablePage);
      const data = content.map((item, i) => ({
        ...item,
        id: String(i + 1),
        attachments: "",
      }));
      setValue("historyDetail", data);
      const newsAttachments = content.map((item, i) => ({
        id: String(i + 1),
        attachments: item.attachments,
      }));
      setValue("historyAttachments", newsAttachments);
    }
  };

  const hadnelDownload = (url: string) => async () => {
    window.open(url, "_blank");
  };

  const renderCell = ({
    row,
    field,
    rowIndex,
  }: TableRendeCell<IhistoryDetail>) => {
    type k = keyof typeof row;
    const col = field as k;
    switch (field) {
      case EnumDetail.content: {
        const content = row[col] as string;
        const strArr = content.split(/\n/);
        return (
          <>
            {strArr.map((item, index) => {
              return (
                <span key={index} className="d-block">
                  {item}
                </span>
              );
            })}
          </>
        );
      }
      case EnumDetail.attachments:
        return (
          <div className="d-flex flex-wrap">
            {historyAttachments[rowIndex]?.attachments.map((item) => {
              return (
                <span
                  key={row.id}
                  className="mock-a mx-1"
                  onClick={hadnelDownload(item.url)}
                >
                  <i className="icon-paperclip"></i>
                  {item.name}
                </span>
              );
            })}
          </div>
        );
      default:
        return row[col];
    }
  };
  return (
    <Table
      Nobg
      columns={columns}
      data={historyDetail}
      renderCell={renderCell}
      paginator={hasTablePage}
      {...historyTablePage}
      onPageChange={(enent: PageEnent) => {
        getApiHistory({ type: EhomeAnnouncements.歷史訊息, ...enent });
      }}
    />
  );
};

export default HistoryMsg;
