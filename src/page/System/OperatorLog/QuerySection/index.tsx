import BtnGroup from "components/BtnGroup";
import Button from "components/Button";
import { ButtonVariant } from "components/Button/init";
import GridForm from "components/GridForm";
import Title from "components/Title";
import { Emaster, nameMaster, QuerySectionProps, useInitMaster } from "./init";
import Select from "components/Select";
import { useEffect, useState } from "react";
import { OperatorLogForm } from "../init";
import ReactDatePicker from "components/DataPicker";
import { operationApi } from "api/system/operatorLog";
import { emptyOptions, formatDate } from "consts";
import Input from "components/Input";
import { initQueryPage, initTablePage } from "api/common";

function QuerySection(props: QuerySectionProps) {
  const { formReturn } = props;
  const { control, handleSubmit, setValue } = formReturn;
  const { watch, getValues } = formReturn;
  const master = watch("master");
  const payload = watch("payload");
  const reloadCount = watch("reloadCount");
  const initMaster = useInitMaster();

  const [unit, setUnit] = useState(emptyOptions);

  const handleChangeAgency = (value: string) => {
    let options = payload?.unitOptions.filter((item) => {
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

  const handleSearch = async (input: OperatorLogForm) => {
    const { master } = input;
    const { startDate, endDate } = master;
    const mapMaster = {
      ...master,
      [Emaster.startDate]: formatDate(startDate),
      [Emaster.endDate]: formatDate(endDate),
    };
    const response = await operationApi.getOperation(mapMaster);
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
      }));
      setValue("detail", data);
      setValue("showResult", true);
    }
  };

  const getApi = async () => {
    const response = await operationApi.preload();
    const { payload } = response.data;
    if (payload) {
      setValue("payload", payload);
      const { unitOptions } = payload;
      setUnit([...emptyOptions, ...unitOptions]);
    }
  };

  useEffect(() => {
    getApi();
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
          title: "日期起日",
          child: (
            <ReactDatePicker
              control={control}
              name={nameMaster(Emaster.startDate)}
            />
          ),
        },
        {
          title: "日期迄日",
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
          title: "使用者公司",
          child: payload?.agencyOptions && (
            <Select
              control={control}
              name={nameMaster(Emaster.agencyCode)}
              options={[...emptyOptions, ...payload.agencyOptions]}
              onChange={handleChangeAgency}
            />
          ),
        },
        {
          title: "使用者部門",
          child: payload?.unitOptions && (
            <Select
              control={control}
              name={nameMaster(Emaster.unitCode)}
              options={[...emptyOptions, ...unit]}
              disabled={master[Emaster.agencyCode] === ""}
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
          title: "功能選單",
          child: payload?.functionOptions && (
            <Select
              control={control}
              name={nameMaster(Emaster.functionCode)}
              options={[...emptyOptions, ...payload.functionOptions]}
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
          type="button"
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
