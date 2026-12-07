import Title from "components/Title";
import { ErowMaster, MaintainPageProps, nameMaster } from "./init";
import Select from "components/Select";
import GridForm from "components/GridForm";
import Input from "components/Input";
import BtnGroup from "components/BtnGroup";
import Button from "components/Button";
import { ButtonVariant } from "components/Button/init";
import { CodeMaintainForm } from "page/System/CodeMaintain/init";
import { codeMaintainApi } from "api/system/codeMaintain";
import { useAppDispatch } from "store/hooks";
import { setRtnMsg } from "store/features/rtnMsgSlice";
import { CodeMaintainOneCodeReq } from "api/system/codeMaintain/type";
import { useEffect } from "react";

const MaintainPage = (props: MaintainPageProps) => {
  const { formReturn } = props;
  const { control, watch, setValue, handleSubmit } = formReturn;
  const rowDetail = watch("rowDetail");
  const rowMaster = watch("rowMaster");
  const codeTypeOptions = watch("codeTypeOptions");
  const dispatch = useAppDispatch();

  const handleChange = (value: string) => {
    const label = codeTypeOptions.find((item) => item.value === value)?.label;
    const mapRowMaster = {
      ...rowMaster,
      codeType: value,
      codeTypeName: label ?? "",
    };
    setValue("rowMaster", mapRowMaster);
  };

  const handleSave = async (input: CodeMaintainForm) => {
    const { rowMaster, rowDetail } = input;
    const path = {
      codeType: rowDetail.codeType,
      code: rowDetail.code,
    };
    const req = {
      newCodeType: rowMaster.codeType,
      codeDesc: rowMaster.codeDesc,
      seqno: rowMaster.seqno,
    };
    const response = await codeMaintainApi.modifyCodes(path, req);
    const { msg, code } = response.data;
    if (msg) {
      dispatch(setRtnMsg({ show: true, msg, isError: code !== "200" }));
    }
    if (code === "200") {
      getOneCode({ codeType: rowMaster.codeType, code: rowDetail.code });
    }
  };

  const getOneCode = async (req: CodeMaintainOneCodeReq) => {
    const response = await codeMaintainApi.getOneCode(req);
    const { payload, msg, code } = response.data;

    if (msg) {
      dispatch(setRtnMsg({ show: true, msg, isError: code !== "200" }));
    }
    if (payload) {
      setValue("rowDetail", payload);
    }
  };

  useEffect(() => {
    if (rowDetail.codeType && rowDetail.code) {
      const mapRowMaster = {
        codeType: rowDetail.codeType,
        codeTypeName: rowDetail.codeTypeName,
        codeDesc: rowDetail.codeDesc,
        seqno: rowDetail.seqno,
      };
      setValue("rowMaster", mapRowMaster);
    }
  }, [rowDetail]);

  const rows1 = [
    {
      fields: [
        {
          title: "代碼種類(CODE_TYPE)",
          hdStyle: { width: "25%" },
          tdStyle: { width: "25%" },
          child: rowMaster?.codeType,
        },
        {
          title: "",
          hdStyle: { width: "10%" },
          child: (
            <Select
              control={control}
              name={nameMaster(ErowMaster.codeType)}
              options={codeTypeOptions}
              style={{ width: "90%" }}
              onChange={handleChange}
            />
          ),
        },
      ],
    },
    {
      fields: [
        {
          title: "代碼種類名稱(CODE_TYPE_NAME)",
          hdStyle: { width: "25%" },
          child: rowMaster?.codeTypeName,
        },
      ],
    },
  ];

  const rows2 = [
    {
      fields: [
        {
          title: "代碼值(CODE)",
          hdStyle: { width: "25%" },
          child: rowDetail?.code,
        },
        {
          title: "代碼名稱(CODE_DESC)",
          hdStyle: { width: "25%" },
          child: (
            <Input control={control} name={nameMaster(ErowMaster.codeDesc)} />
          ),
        },
      ],
    },
    {
      fields: [
        {
          title: "子代碼(CODE_SUB_TYPE)",
          hdStyle: { width: "25%" },
          child: rowDetail?.codeSubType,
        },
        {
          title: "序號(SEQNO)",
          hdStyle: { width: "25%" },
          child: (
            <Input control={control} name={nameMaster(ErowMaster.seqno)} />
          ),
        },
      ],
    },
    {
      fields: [
        {
          title: "是否已註銷(CANCEL_MK)",
          hdStyle: { width: "25%" },
          tdStyle: { width: "25%" },
          child: `${rowDetail?.cancelMk}:${
            rowDetail?.cancelMk === "N" ? "未註銷" : "已註銷"
          }`,
        },
        {
          title: "",
          child: "",
        },
      ],
    },
  ];

  const rows3 = [
    {
      fields: [
        {
          title: "建檔人員",
          hdStyle: { width: "25%" },
          child: rowDetail?.createdUser,
        },
        {
          title: "建檔時間",
          hdStyle: { width: "25%" },
          child: rowDetail?.createdAt,
        },
      ],
    },
    {
      fields: [
        {
          title: "最後異動人員",
          hdStyle: { width: "25%" },
          child: rowDetail?.lastModifiedUser,
        },
        {
          title: "最後異動時間",
          hdStyle: { width: "25%" },
          child: rowDetail?.lastModifiedAt,
        },
      ],
    },
  ];

  return (
    <>
      <form onSubmit={handleSubmit(handleSave)}>
        <Title icon="icon-grid-round-2-plus titicon" text="代碼種類" />
        <GridForm rows={rows1} />

        <Title icon="icon-grid-round-2-plus titicon" text="代碼資料" />
        <GridForm rows={rows2} />

        <BtnGroup>
          <Button
            text="修改"
            variant={ButtonVariant.primary}
            className="waves-light"
            icon="icon-floppy-disk1 me-1"
            type="submit"
          />
        </BtnGroup>

        <GridForm rows={rows3} />
      </form>
    </>
  );
};

export default MaintainPage;
