import RadioGroup from "components/RadioGroup";
import {
  Emaster,
  MaintainPageProps,
  nameMaster,
  MaintainPageForm,
  useInitMaster,
  Holidays,
} from "./init";
import ReactDatePicker from "components/DataPicker";
import GridForm from "components/GridForm";
import Input from "components/Input";
import BtnGroup from "components/BtnGroup";
import Button from "components/Button";
import { ButtonVariant } from "components/Button/init";
import { useForm } from "react-hook-form";
import { formatDate } from "consts";
import { calendarsApi } from "api/system/calendarsMaintain";
import { CalendarsListReq } from "api/system/calendarsMaintain/type";
import { useAppDispatch } from "store/hooks";
import { setRtnMsg } from "store/features/rtnMsgSlice";
import { useEffect, useState } from "react";

const MaintainPage = (props: MaintainPageProps) => {
  const { formReturn } = props;
  const { watch, setValue: setValueMain } = formReturn;
  const dayTypeOptions = watch("dayTypeOptions");
  const rowDetail = watch("rowDetail");
  const pageType = watch("pageType");
  const holidays = watch("holidays");
  const dispatch = useAppDispatch();

  const initMaster = useInitMaster();
  const editFormReturn = useForm<MaintainPageForm>({
    defaultValues: {
      master: initMaster,
      options: [],
    },
  });
  const {
    setValue,
    control,
    handleSubmit,
    watch: editWatch,
    formState: { errors },
  } = editFormReturn;
  const errorsRoot = errors.master;
  const options = editWatch("options");

  const [list, setList] = useState<Holidays[]>([]);

  const handleDateMonthChange = (date: Date | null) => {
    getCalendarList({ date: formatDate(date) });
  };

  const handleDateChange = async (date: Date | null) => {
    const dateStr = formatDate(date);
    const req = {
      date: dateStr,
    };
    const response = await calendarsApi.getOneCalendar(req);
    const { payload } = response.data;
    if (payload) {
      const mapMaster = {
        ...rowDetail,
        ...payload,
      };
      setValueMain("rowDetail", mapMaster);
    }
  };

  const handleSave = async (input: MaintainPageForm) => {
    const { master } = input;
    const req = {
      ...master,
      date: formatDate(master.date),
    };
    const response = await calendarsApi.saveCalendar(req);
    const { msg, code } = response.data;
    if (msg) {
      dispatch(setRtnMsg({ show: true, msg, isError: code !== "200" }));
    }
    if (code === "200") {
      getCalendarList({ date: formatDate(master.date) });
    }
  };

  const getCalendarList = async (req: CalendarsListReq) => {
    const response = await calendarsApi.getCalendarList(req);
    const { payload } = response.data;
    if (payload) {
      const data = payload.map((item) => {
        return {
          date: item.date,
          holidayName: item.memo,
        };
      });
      setList(data);
    }
  };

  useEffect(() => {
    if (pageType === "add") {
      const mapMaster = {
        ...initMaster,
        [Emaster.date]: new Date(),
      };
      setValue("master", mapMaster);
    }
  }, []);

  useEffect(() => {
    if (rowDetail && rowDetail.date) {
      const mapMaster = {
        [Emaster.date]: new Date(rowDetail.date),
        [Emaster.memo]: rowDetail.memo,
        [Emaster.dayType]: rowDetail.dayTypeName,
      };
      setValue("master", mapMaster);
    }
  }, [rowDetail]);

  useEffect(() => {
    if (dayTypeOptions) {
      const options = dayTypeOptions.map((item) => {
        const checked = item.value === rowDetail.dayTypeName;
        return {
          ...item,
          checked: pageType === "edit" ? checked : false,
        };
      });
      setValue("options", options);
    }
  }, [dayTypeOptions, rowDetail]);

  useEffect(() => {
    if (holidays.length > 0) {
      setList(holidays);
    }
  }, [holidays]);

  const rows = [
    {
      fields: [
        {
          title: "日期",
          required: pageType === "add",
          child: (
            <ReactDatePicker
              control={control}
              name={nameMaster(Emaster.date)}
              error={errorsRoot?.date}
              required={pageType === "add"}
              className="popperPlacementTop"
              onDateChange={handleDateChange}
              onDateMonthChange={handleDateChange}
            />
          ),
        },
        {
          title: "說明",
          child: <Input control={control} name={nameMaster(Emaster.memo)} />,
        },
      ],
    },
    {
      fields: [
        {
          title: "類別",
          child: (
            <RadioGroup
              control={control}
              name={nameMaster(Emaster.dayType)}
              options={options}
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
    <form onSubmit={handleSubmit(handleSave)}>
      <div className="rim my-2">
        <div className="d-flex justify-content-center">
          {list.length > 0 && (
            <ReactDatePicker
              control={control}
              name={nameMaster(Emaster.date)}
              show
              className="big-react-datepicker"
              holidays={list}
              disabledKeyboardNavigation
              onDateChange={handleDateChange}
              onDateMonthChange={handleDateMonthChange}
            />
          )}
        </div>
      </div>
      <GridForm rows={rows} />
      <BtnGroup>
        <Button
          text={"存檔"}
          variant={ButtonVariant.primary}
          size="btn"
          className="waves-light"
          type="submit"
          icon="icon-floppy-disk1 me-1"
        />
      </BtnGroup>
    </form>
  );
};

export default MaintainPage;
