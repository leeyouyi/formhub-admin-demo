import BtnGroup from "components/BtnGroup";
import Button from "components/Button";
import { ButtonVariant } from "components/Button/init";
import GridForm from "components/GridForm";
import Title from "components/Title";
import { Emaster, nameMaster, QuerySectionProps, useInitMaster } from "./init";
import { useEffect } from "react";
import ReactDatePicker from "components/DataPicker";
import { formatDateToMonth, formatDateToYear } from "consts";
import { CalendarsForm } from "../init";
import CheckboxGroup from "components/CheckboxGroup";
import { calendarsApi } from "api/system/calendarsMaintain";
import { Icheckbox } from "components/Checkbox";
import { initQueryPage, initTablePage } from "api/common";

function QuerySection(props: QuerySectionProps) {
  const { formReturn } = props;
  const {
    control,
    handleSubmit,
    setValue,
    watch,
    getValues,
    formState: { errors },
  } = formReturn;
  const initMaster = useInitMaster();
  const dayTypeOptions = watch("dayTypeOptions");
  const master = watch("master");
  const reloadCount = watch("reloadCount");
  const errorsRoot = errors.master;

  const handleChange = (e: Icheckbox[]) => {
    const data = e.filter((item) => item.checked).map((item) => item.value);
    const mapMaster = {
      ...master,
      [Emaster.dayTypes]: data,
    };
    setValue("master", mapMaster);
    const newDayTypeOptions = dayTypeOptions.map((item) => {
      const checked = data.find((d) => d === item.value) ? true : false;
      return {
        ...item,
        checked,
      };
    });
    setValue("dayTypeOptions", newDayTypeOptions);
  };

  const initQuery = () => {
    setValue("tablePage", initTablePage);
    setValue("master", { ...master, ...initQueryPage });
  };

  const handleSearch = async (input: CalendarsForm) => {
    const { master } = input;
    const { year, month } = master;
    const mapMaster = {
      ...master,
      [Emaster.year]: formatDateToYear(year),
      [Emaster.month]: formatDateToMonth(month),
      [Emaster.dayTypes]: master[Emaster.dayTypes].join(","),
    };
    const response = await calendarsApi.getCalendars(mapMaster);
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
      const data = content.map((item, i) => ({
        ...item,
        id: String(i),
      }));
      setValue("detail", data);
      setValue("showResult", true);
    }
  };

  const getApi = async () => {
    const response = await calendarsApi.preload();
    const { payload } = response.data;
    if (payload) {
      const { dayTypeOptions } = payload;
      const data = dayTypeOptions.map((item) => ({
        ...item,
        checked: false,
      }));
      setValue("dayTypeOptions", data);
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
          title: "年度",
          required: true,
          child: (
            <ReactDatePicker
              control={control}
              name={nameMaster(Emaster.year)}
              showYearPicker
              required
              error={errorsRoot?.year}
            />
          ),
        },
        {
          title: "月份",
          child: (
            <ReactDatePicker
              control={control}
              name={nameMaster(Emaster.month)}
              showMonthYearPicker
              onlyMonth
            />
          ),
        },
      ],
    },
    {
      fields: [
        {
          title: "類別",
          child: (
            <CheckboxGroup
              name={nameMaster(Emaster.dayTypes)}
              data={dayTypeOptions}
              onChange={handleChange}
            />
          ),
        },
        {
          title: "",
          child: "",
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
          onClick={() => {
            const options = dayTypeOptions.map((item) => ({
              ...item,
              checked: false,
            }));
            setValue("dayTypeOptions", options);
            setValue("master", initMaster);
          }}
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
