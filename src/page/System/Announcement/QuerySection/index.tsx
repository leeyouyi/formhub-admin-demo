import BtnGroup from "components/BtnGroup";
import Button from "components/Button";
import { ButtonVariant } from "components/Button/init";
import GridForm from "components/GridForm";
import Title from "components/Title";
import { Emaster, nameMaster, QuerySectionProps, useInitMaster } from "./init";
import Select from "components/Select";
import { useEffect } from "react";
import Input from "components/Input";
import { AnnouncementForm } from "../init";
import ReactDatePicker from "components/DataPicker";
import { announcementApi } from "api/system/announcement";
import { emptyOptions, formatDate } from "consts";
import { initQueryPage, initTablePage } from "api/common";

function QuerySection(props: QuerySectionProps) {
  const { formReturn } = props;
  const { control, handleSubmit, setValue } = formReturn;
  const { watch, getValues } = formReturn;
  const initMaster = useInitMaster();
  const master = watch("master");
  const payload = watch("payload");
  const reloadCount = watch("reloadCount");

  const initQuery = () => {
    setValue("tablePage", initTablePage);
    setValue("master", { ...master, ...initQueryPage });
  };

  const handleSearch = async (input: AnnouncementForm) => {
    const { master } = input;
    const { startDate, endDate } = master;
    const mapMaster = {
      ...master,
      [Emaster.startDate]: formatDate(startDate),
      [Emaster.endDate]: formatDate(endDate),
    };
    const response = await announcementApi.getAnnouncements(mapMaster);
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
        selected: false,
      }));
      setValue("detail", data);
      setValue("showResult", true);
    }
  };

  const getApi = async () => {
    const response = await announcementApi.preload();
    const { payload } = response.data;
    if (payload) {
      setValue("payload", payload);
    }
  };

  useEffect(() => {
    getApi();
    handleSearch(getValues());
  }, []);

  useEffect(() => {
    if (reloadCount > 0) {
      handleSearch(getValues());
    }
  }, [reloadCount]);

  const rows = [
    {
      fields: [
        {
          title: "公告標題",
          child: <Input control={control} name={nameMaster(Emaster.title)} />,
        },
        {
          title: "發布對象",
          child: payload?.publishTargetOptions && (
            <Select
              control={control}
              name={nameMaster(Emaster.target)}
              options={[...emptyOptions, ...payload.publishTargetOptions]}
            />
          ),
        },
      ],
    },
    {
      fields: [
        {
          title: "上架日期",
          child: (
            <ReactDatePicker
              control={control}
              name={nameMaster(Emaster.startDate)}
            />
          ),
        },
        {
          title: "下架日期",
          child: (
            <ReactDatePicker
              control={control}
              name={nameMaster(Emaster.endDate)}
            />
          ),
        },
      ],
    },
  ];

  return (
    <form onSubmit={handleSubmit(handleSearch)}>
      <Title icon="icon-grid-round-2-plus titicon" text="查詢條件" />
      <GridForm rows={rows} />

      <BtnGroup>
        <Button
          text="清除"
          icon="icon-arrows-rotate-reverse me-1"
          variant={ButtonVariant.outlinePrimary}
          onClick={() => setValue("master", initMaster)}
        />
        <Button
          text="查詢"
          icon="icon-magnifying-glass me-1"
          variant={ButtonVariant.primary}
          onClick={initQuery}
          type="submit"
        />
      </BtnGroup>
    </form>
  );
}

export default QuerySection;
