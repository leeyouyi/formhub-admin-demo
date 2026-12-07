import Table from "components/Table";
import Title from "components/Title";
import { columns, HomeReviewForm, useInitDetail } from "./init";
import { useForm } from "react-hook-form";
import { useEffect } from "react";
import { homeApi } from "api/home";
import { initTablePage } from "api/common";

const HomeReview = () => {
  const initDetail = useInitDetail();
  const formReturn = useForm<HomeReviewForm>({
    defaultValues: {
      detail: initDetail,
      tablePage: initTablePage,
    },
  });
  const { watch, setValue } = formReturn;
  const detail = watch("detail");

  const getApi = async () => {
    const response = await homeApi.pendingReview();
    const { payload } = response.data;
    if (payload) {
      const { content, ...other } = payload;
      const tablePage = {
        pageNumber: other.number,
        pageSize: other.size,
        totalPages: other.totalPages,
        totalElements: other.totalElements,
      };
      setValue("tablePage", tablePage);
      const data = content.map((item) => ({
        ...item,
        reportYear: String(item.reportYear),
        reportMonth: String(item.reportMonth).padStart(2, "0"),
        points: String(item.points),
        reasons: item.reasons.length > 0 ? item.reasons.join("、") : "",
      }));
      setValue("detail", data);
    }
  };

  useEffect(() => {
    getApi();
  }, []);

  return (
    <>
      {detail.length > 0 && (
        <>
          <Title
            icon="icon-file-circle-exclamation1 titicon"
            text="退回待覆核申請單"
          />
          <Table columns={columns} data={detail} />
        </>
      )}
    </>
  );
};

export default HomeReview;
