import Title from "components/Title";
import {
  Emaster,
  ErowDetail,
  MaintainPageForm,
  MaintainPageProps,
  nameMaster,
  useInitMaster,
} from "./init";
import Select from "components/Select";
import GridForm from "components/GridForm";
import Input from "components/Input";
import BtnGroup from "components/BtnGroup";
import Button from "components/Button";
import { ButtonVariant } from "components/Button/init";
import { useEffect } from "react";
import TextArea from "components/TextArea";
import ReactDatePicker from "components/DataPicker";
import { useForm } from "react-hook-form";
import { announcementApi } from "api/system/announcement";
import { formatDate } from "consts";
import UploadPage from "../UploadPage";
import { AnnouncementOneReq } from "api/system/announcement/type";
import { useAppDispatch } from "store/hooks";
import { setRtnMsg } from "store/features/rtnMsgSlice";
import ReactSelect from "components/ReactSelect";

const MaintainPage = (props: MaintainPageProps) => {
  const { formReturn } = props;
  const { watch, setValue: setMainValue } = formReturn;
  const payload = watch("payload");
  const { publishTargetOptions, newsStatusOptions, newsTypeOptions } = payload;
  const pageType = watch("pageType");
  const rowDetail = watch("rowDetail");
  const reloadCount = watch("reloadCount");
  const dispatch = useAppDispatch();

  const initMaster = useInitMaster();
  const editformReturn = useForm<MaintainPageForm>({
    defaultValues: {
      master: initMaster,
    },
  });
  const {
    control,
    handleSubmit,
    watch: editWatch,
    setValue,
    formState: { errors },
  } = editformReturn;
  const errorsRoot = errors.master;
  const master = editWatch("master");

  const handleSave = async (input: MaintainPageForm) => {
    const { master } = input;
    const { startDate, endDate } = master;
    const mapMaster = {
      ...master,
      [Emaster.startDate]: formatDate(startDate),
      [Emaster.endDate]: formatDate(endDate),
    };
    if (pageType === "add") {
      const response = await announcementApi.addAnnouncements(mapMaster);
      const { msg, code, payload } = response.data;
      if (msg) {
        dispatch(setRtnMsg({ show: true, msg, isError: code !== "200" }));
      }
      if (code === "200") {
        setMainValue("pageType", "edit");
        setMainValue("reloadCount", reloadCount + 1);
        getRowData({ id: payload.id });
      }
    } else if (pageType === "edit") {
      const response = await announcementApi.modifyAttachments(mapMaster);
      const { msg, code } = response.data;
      if (msg) {
        dispatch(setRtnMsg({ show: true, msg, isError: code !== "200" }));
      }
      if (code === "200") {
        setMainValue("reloadCount", reloadCount + 1);
        getRowData({ id: rowDetail.id });
      }
    }
  };

  const getRowData = async (req: AnnouncementOneReq) => {
    const response = await announcementApi.getOneAnnouncements(req);
    const { payload } = response.data;
    if (payload) {
      setMainValue("rowDetail", { ...payload, id: req.id });
    }
  };

  const handleUpload = (id: string, file: File) => {
    const attachment = {
      id,
      name: file.name,
      type: "",
      size: file.size,
    };
    const attachments = rowDetail[ErowDetail.attachment];
    attachments.push(attachment);
    const newRowDetail = {
      ...rowDetail,
      attachment: attachments,
    };
    setMainValue("rowDetail", newRowDetail);
    const attachmentIds = attachments.map((item) => item.id);
    const index = attachmentIds.findIndex((item) => item === id);
    if (index === -1) {
      attachmentIds.push(id);
    }
    const mapMaster = {
      ...master,
      [Emaster.attachmentIds]: attachmentIds,
    };
    setValue("master", mapMaster);
  };

  const handleRemoveFile = (id: string) => {
    const attachments = rowDetail[ErowDetail.attachment];
    const findIndex = attachments.findIndex((item) => item.id === id);
    if (findIndex !== -1) {
      attachments.splice(findIndex, 1);
      setMainValue("rowDetail", {
        ...rowDetail,
        [ErowDetail.attachment]: attachments,
      });
    }
    const attachmentIds = master[Emaster.attachmentIds];
    const index = attachmentIds.findIndex((item) => item === id);
    attachmentIds.splice(index, 1);
    const mapMaster = {
      ...master,
      [Emaster.attachmentIds]: attachmentIds,
    };
    setValue("master", mapMaster);
  };

  useEffect(() => {
    if (
      publishTargetOptions.length !== 0 &&
      newsStatusOptions.length !== 0 &&
      newsTypeOptions.length !== 0
    ) {
      const mapMaster = {
        ...master,
        [Emaster.target]: publishTargetOptions[0].value,
        [Emaster.status]: newsStatusOptions[0].value,
        [Emaster.type]: newsTypeOptions[0].value,
      };
      setValue("master", mapMaster);
    }
  }, [publishTargetOptions, newsTypeOptions, newsTypeOptions]);

  useEffect(() => {
    if (rowDetail.id !== "") {
      const { startDate, endDate, attachment, reports, ...other } = rowDetail;
      const mapMaster = {
        ...other,
        [Emaster.startDate]: new Date(startDate),
        [Emaster.endDate]: endDate ? new Date(endDate) : null,
        [Emaster.attachmentIds]: attachment?.map((item) => item.id),
        [Emaster.reportIds]: reports?.map((item) => item.id),
      };
      setValue("master", mapMaster);
    }
  }, [rowDetail.id]);

  const rows = [
    {
      fields: [
        {
          title: "公告標題",
          required: true,
          child: (
            <Input
              control={control}
              name={nameMaster(Emaster.title)}
              error={errorsRoot?.title}
              required
            />
          ),
        },
      ],
    },
    {
      fields: [
        {
          title: "公告內容",
          required: true,
          child: (
            <TextArea
              control={control}
              name={nameMaster(Emaster.content)}
              error={errorsRoot?.content}
              required
            />
          ),
        },
      ],
    },
    {
      fields: [
        {
          title: "發布對象",
          required: true,
          child: (
            <Select
              control={control}
              name={nameMaster(Emaster.target)}
              options={payload?.publishTargetOptions}
            />
          ),
        },
        {
          title: "狀態",
          required: true,
          child: (
            <Select
              control={control}
              name={nameMaster(Emaster.status)}
              options={payload?.newsStatusOptions}
            />
          ),
        },
      ],
    },
    {
      fields: [
        {
          title: "置頂",
          child: (
            <Select
              control={control}
              name={nameMaster(Emaster.type)}
              options={payload?.newsTypeOptions}
            />
          ),
        },
        {
          title: "",
          child: "",
        },
      ],
    },
    {
      fields: [
        {
          title: "上架日期",
          required: true,
          child: (
            <ReactDatePicker
              control={control}
              name={nameMaster(Emaster.startDate)}
              error={errorsRoot?.startDate}
              required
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
    {
      fields: [
        {
          title: "關聯表單",
          child: (
            <ReactSelect
              control={control}
              name={nameMaster(Emaster.reportIds)}
              options={payload?.reportOptions}
            />
          ),
        },
      ],
    },
  ];

  return (
    <>
      <form onSubmit={handleSubmit(handleSave)}>
        <Title text="" />
        <GridForm rows={rows} />
        <UploadPage
          onUpload={handleUpload}
          onRemove={handleRemoveFile}
          attachments={rowDetail[ErowDetail.attachment]}
        />
        <BtnGroup>
          <Button
            text={"儲存"}
            variant={ButtonVariant.primary}
            size="btn"
            className="rounded-pill waves-light"
            icon="icon-floppy-disk1 me-1"
            type="submit"
          />
        </BtnGroup>
      </form>
    </>
  );
};

export default MaintainPage;
