import BtnGroup from "components/BtnGroup";
import Button from "components/Button";
import { ButtonVariant } from "components/Button/init";
import GridForm from "components/GridForm";
import Title from "components/Title";
import { Emaster, nameMaster, QuerySectionProps, useInitMaster } from "./init";
import Select from "components/Select";
import { CodeMaintainForm } from "../init";
import { useEffect } from "react";
import { codeMaintainApi } from "api/system/codeMaintain";
import Input from "components/Input";
import { emptyOptions } from "consts";
import { initQueryPage, initTablePage } from "api/common";

function QuerySection(props: QuerySectionProps) {
  const { formReturn } = props;
  const { control, handleSubmit, setValue, getValues } = formReturn;
  const { watch } = formReturn;
  const master = watch("master");
  const codeTypeOptions = watch("codeTypeOptions");
  const reloadCount = watch("reloadCount");
  const initMaster = useInitMaster();

  const initQuery = () => {
    setValue("tablePage", initTablePage);
    setValue("master", { ...master, ...initQueryPage });
  };

  const handleSearch = async (input: CodeMaintainForm) => {
    const { master } = input;
    const response = await codeMaintainApi.getCodes(master);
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
      const data = content?.map((item, i) => ({
        ...item,
        id: String(i + 1),
      }));
      setValue("detail", data);
      setValue("showResult", true);
    }
  };

  const getApi = async () => {
    const response = await codeMaintainApi.preload();
    const { payload } = response.data;
    const { codeTypeOptions } = payload;
    if (payload && codeTypeOptions) {
      setValue("codeTypeOptions", codeTypeOptions);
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
          title: "代碼種類",
          child: codeTypeOptions && (
            <Select
              control={control}
              name={nameMaster(Emaster.codeType)}
              options={[...emptyOptions, ...codeTypeOptions]}
            />
          ),
        },
        {
          title: "代碼名稱",
          child: (
            <Input control={control} name={nameMaster(Emaster.codeTypeName)} />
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
