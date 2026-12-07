import BtnGroup from "components/BtnGroup";
import { ButtonVariant } from "components/Button/init";
import GridForm from "components/GridForm";
import Input from "components/Input";
import Title from "components/Title";
import { Emaster, nameMaster, QuerySectionProps, useInitMaster } from "./init";
import Select from "components/Select";
import Button from "components/Button";
import { useEffect, useState } from "react";
import { maintainApi } from "api/account/maintain";
import { MaintainForm } from "../init";
import { emptyOptions } from "consts";
import { initQueryPage, initTablePage } from "api/common";

const QuerySection = (props: QuerySectionProps) => {
  const { formReturn } = props;
  const { control, handleSubmit, setValue, watch, getValues } = formReturn;
  const master = watch("master");
  const payload = watch("payload");
  const reloadCount = watch("reloadCount");
  const { agencyOptions, unitOptions, statusOptions } = payload;
  const [unit, setUnit] = useState(emptyOptions);
  const initMaster = useInitMaster();

  const handleChangeAgency = (value: string) => {
    let options = unitOptions.filter((item) => {
      return item.value.slice(0, value.length) === value;
    });
    if (options.length === 0 || value === "") {
      options = emptyOptions;
      const mapMaster = {
        ...master,
        unitCode: "",
      };
      setValue("master", mapMaster);
    }
    setUnit(options);
  };

  const initQuery = () => {
    setValue("tablePage", initTablePage);
    setValue("master", { ...master, ...initQueryPage });
  };

  const handleSearch = async (input: MaintainForm) => {
    const { master } = input;
    const response = await maintainApi.accounts(master);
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
      setValue("detail", content);
      setValue("showResult", true);
    }
  };

  const getApi = async () => {
    const response = await maintainApi.preload();
    const { payload } = response.data;
    if (payload) {
      setValue("payload", payload);
      const { unitOptions } = payload;
      setUnit([...emptyOptions, ...unitOptions]);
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
          title: "使用者公司",
          child: agencyOptions && (
            <Select
              control={control}
              name={nameMaster(Emaster.agencyCode)}
              options={[...emptyOptions, ...agencyOptions]}
              onChange={handleChangeAgency}
              placeholder="請選擇..."
            />
          ),
        },
        {
          title: "使用者部門",
          child: unitOptions && (
            <Select
              control={control}
              name={nameMaster(Emaster.unitCode)}
              options={[...emptyOptions, ...unit]}
              disabled={master[Emaster.agencyCode] === ""}
              placeholder="請選擇..."
            />
          ),
        },
      ],
    },
    {
      fields: [
        {
          title: "使用者帳號",
          child: (
            <Input
              control={control}
              name={nameMaster(Emaster.loginId)}
              placeholder="請輸入使用者帳號"
            />
          ),
        },
        {
          title: "使用者姓名",
          child: (
            <Input
              control={control}
              name={nameMaster(Emaster.name)}
              placeholder="請輸入使用者姓名"
            />
          ),
        },
      ],
    },
    {
      fields: [
        {
          title: "帳號狀態",
          child: statusOptions && (
            <Select
              control={control}
              name={nameMaster(Emaster.statusCode)}
              options={[...emptyOptions, ...statusOptions]}
            />
          ),
        },
        {
          title: "",
          child: <></>,
        },
      ],
    },
  ];

  return (
    <>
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
    </>
  );
};

export default QuerySection;
