import Table from "components/Table";
import { columns, EnumDetail, InewsDetail, NewsMsgProps } from "./init";
import { TableRendeCell } from "components/Table/init";
import { PageEnent } from "components/Table/Paginator";
import { HomeAnnouncementsReq } from "api/home/type";
import { homeApi } from "api/home";
import { EhomeAnnouncements } from "../../../init";

const NewsMsg = (props: NewsMsgProps) => {
  const { formReturn, hasTablePage = false } = props;
  const { watch, setValue } = formReturn;
  const newsDetail = watch("newsDetail");
  const newsAttachments = watch("newsAttachments");
  const newsTablePage = watch("newsTablePage");

  const getApiNews = async (req: HomeAnnouncementsReq) => {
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
      setValue("newsTablePage", tablePage);
      const data = content.map((item, i) => ({
        ...item,
        id: String(i + 1),
        attachments: "",
      }));
      setValue("newsDetail", data);
      const newsAttachments = content.map((item, i) => ({
        id: String(i + 1),
        attachments: item.attachments,
      }));
      setValue("newsAttachments", newsAttachments);
    }
  };

  const hadnelDownload = (url: string) => async () => {
    window.open(url, "_blank");
  };

  const renderCell = ({
    row,
    field,
    rowIndex,
  }: TableRendeCell<InewsDetail>) => {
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
            {newsAttachments[rowIndex]?.attachments.map((item) => {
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
      data={newsDetail}
      renderCell={renderCell}
      paginator={hasTablePage}
      {...newsTablePage}
      onPageChange={(enent: PageEnent) => {
        getApiNews({ type: EhomeAnnouncements.最新消息, ...enent });
      }}
    />
  );
};

export default NewsMsg;
