import More from "components/More";
import Title from "components/Title";
import HomeTabs from "./HomeTabs";
import { useForm } from "react-hook-form";
import { useInitNewsDetail } from "./HomeTabs/components/NewsMsg/init";
import { initTablePage } from "api/common";
import { EhomeAnnouncements, HomeAnnouncementsForm } from "./init";
import { useInitHistoryDetail } from "./HomeTabs/components/HistoryMsg/init";
import Dialog from "components/Dialog";
import { useEffect, useState } from "react";
import { DialogSize } from "components/Dialog/init";
import { HomeAnnouncementsReq } from "api/home/type";
import { homeApi } from "api/home";

const HomeAnnouncements = () => {
  const initNewsDetail = useInitNewsDetail();
  const initHistoryDetail = useInitHistoryDetail();
  const formReturn = useForm<HomeAnnouncementsForm>({
    defaultValues: {
      newsDetail: initNewsDetail,
      newsTablePage: initTablePage,
      newsAttachments: [],
      historyDetail: initHistoryDetail,
      historyTablePage: initTablePage,
      historyAttachments: [],
    },
  });

  const [show, setShow] = useState(false);

  const { watch, setValue } = formReturn;
  const newsDetail = watch("newsDetail");
  const historyDetail = watch("historyDetail");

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

  useEffect(() => {
    getApiNews({ type: EhomeAnnouncements.最新消息 });
    getApiHistory({ type: EhomeAnnouncements.歷史訊息 });
  }, []);

  return (
    <>
      <Dialog
        show={show}
        title="公告消息"
        onClose={() => setShow(false)}
        onSubmit={() => setShow(false)}
        size={DialogSize.full}
        isCancleBtn={false}
        confirmBtn="確認"
      >
        <HomeTabs formReturn={formReturn} hasTablePage />
      </Dialog>
      {(newsDetail.length > 0 || historyDetail.length > 0) && (
        <>
          <Title
            icon="icon-bullhorn1 titicon"
            text="公告消息"
            children={<More onClick={() => setShow(true)} />}
          />
          <HomeTabs formReturn={formReturn} />
        </>
      )}
    </>
  );
};

export default HomeAnnouncements;
