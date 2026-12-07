import CheckboxGroup from "components/CheckboxGroup";
import GridForm from "components/GridForm";
import Title from "components/Title";
import { NotificationSettingForm, NotificationSettingProps } from "./init";
import { DialogSize } from "components/Dialog/init";
import { useEffect, useRef, useState } from "react";
import BankDialog from "components/Dialog/BankDialog";
import { maintainApi } from "api/account/maintain";
import { useForm } from "react-hook-form";
import { setRtnMsg } from "store/features/rtnMsgSlice";
import { useAppDispatch } from "store/hooks";
import { EnumDetail } from "page/Account/Maintain/ResultSection/init";
import { Icheckbox } from "components/Checkbox";
import BtnGroup from "components/BtnGroup";
import Button from "components/Button";
import { ButtonVariant } from "components/Button/init";
import {
  BankDetail,
  EnumBankDetail,
  refMapfn,
  refMapSelected,
} from "components/Dialog/BankDialog/init";

const NotificationSetting = (props: NotificationSettingProps) => {
  const { formReturn } = props;
  const { watch, setValue: setMainVlaue } = formReturn;
  const rowDetail = watch("rowDetail");
  const info = watch("info");
  const notification = watch("notification");
  const payload = watch("payload");
  const reloadCount = watch("reloadCount");

  const addFormReturn = useForm<NotificationSettingForm>({
    defaultValues: {
      notificationTypes: [],
      bankCodes: [],
    },
  });

  const {
    handleSubmit,
    watch: watchAdd,
    setValue: setValueAdd,
  } = addFormReturn;

  const bankCodes = watchAdd("bankCodes");

  const dispatch = useAppDispatch();
  const [show, setShow] = useState(false);
  const [bankType, setBankType] = useState("");
  const [bankCodesList, setBankCodesList] = useState<Icheckbox[]>([]);
  const [notificationList, setNotificationList] = useState<Icheckbox[]>([]);
  const [bankDetail, setBankDetail] = useState<BankDetail[]>([]);

  const localBanksRef = useRef<BankDetail[]>([]);
  const foreignBanksRef = useRef<BankDetail[]>([]);
  const chinaBanksRef = useRef<BankDetail[]>([]);

  const handleSave = async (input: NotificationSettingForm) => {
    const { notificationTypes, bankCodes } = input;
    if (notificationTypes.length === 0) {
      dispatch(setRtnMsg({ show: true, msg: "請選擇通知類別", isError: true }));
      return;
    }
    if (bankCodes.length === 0) {
      dispatch(
        setRtnMsg({ show: true, msg: "請選擇通知部門", isError: true })
      );
      return;
    }
    const req = {
      notificationTypes,
      bankCodes,
    };
    const path = { id: rowDetail.id };
    const response = await maintainApi.notifications(path, req);
    const { msg, code } = response.data;
    if (msg) {
      dispatch(setRtnMsg({ show: true, msg, isError: code !== "200" }));
    }
    if (code === "200") {
      setMainVlaue("reloadCount", reloadCount + 1);
    }
  };

  const handleNotification = (data: Icheckbox[], obj?: Icheckbox) => {
    if (obj?.value === "all") {
      const newData = data.map((item) => ({
        ...item,
        checked: obj.checked,
        className: "",
      }));
      setNotificationList(newData);
      if (obj.checked) {
        const notificationTypes = newData
          .filter((item) => item.value !== "all")
          .map((item) => item.value);
        setValueAdd("notificationTypes", notificationTypes);
      } else {
        setValueAdd("notificationTypes", []);
      }
    } else {
      const notificationTypes = data
        .filter((item) => item.checked && item.value !== "all")
        .map((item) => item.value);
      setValueAdd("notificationTypes", notificationTypes);

      const isEqual =
        notificationTypes.length === payload?.notificationTypeOptions?.length;
      const isCheck = notificationTypes.length > 0;
      const newData = data.map((item) => {
        if (item.value === "all") {
          return {
            ...item,
            checked: isCheck,
            className: !isEqual && isCheck ? "indeterminate" : "",
          };
        }
        if (item.value === obj?.value) {
          return {
            ...item,
            checked: obj?.checked,
          };
        }
        return item;
      });
      setNotificationList(newData);
    }
  };

  const bankCodeFn = (obj: Icheckbox, list: string[]) => {
    const filterSelected = bankCodesList
      .filter((item) => item.value !== "all")
      .filter((item) => item.checked);
    const notIndeterminate = filterSelected.filter(
      (item) => item.className !== "indeterminate"
    );

    if (obj.checked) {
      const codes = [...bankCodes, ...list];
      setValueAdd("bankCodes", codes);
      const newData = bankCodesList.map((item) => {
        if (item.value === "all") {
          return {
            ...item,
            checked: true,
            className: notIndeterminate.length === 2 ? "" : "indeterminate",
          };
        }
        if (item.value === obj.value) {
          return {
            ...item,
            checked: true,
            className: "",
          };
        }
        return item;
      });
      setBankCodesList(newData);
    } else {
      const codes = bankCodes.filter((item) => !list.includes(item));
      setValueAdd("bankCodes", codes);
      const newData = bankCodesList.map((item) => {
        if (item.value === "all") {
          return {
            ...item,
            checked: notIndeterminate.length > 1,
            className: filterSelected.length > 0 ? "indeterminate" : "",
          };
        }
        if (item.value === obj.value) {
          return {
            ...item,
            checked: false,
            className: "",
          };
        }
        return item;
      });
      setBankCodesList(newData);
    }

    if (obj.value === "local") {
      localBanksRef.current = refMapSelected(
        localBanksRef.current,
        obj.checked
      );
    }
    if (obj.value === "foreign") {
      foreignBanksRef.current = refMapSelected(
        foreignBanksRef.current,
        obj.checked
      );
    }
    if (obj.value === "china") {
      chinaBanksRef.current = refMapSelected(
        chinaBanksRef.current,
        obj.checked
      );
    }
  };

  const handlebankCodes = (_: Icheckbox[], obj?: Icheckbox) => {
    const localBanks = localBanksRef.current.map(
      (item) => item[EnumBankDetail.code]
    );
    const foreignBanks = foreignBanksRef.current.map(
      (item) => item[EnumBankDetail.code]
    );
    const chinaBanks = chinaBanksRef.current.map(
      (item) => item[EnumBankDetail.code]
    );
    if (obj?.value === "all") {
      if (obj.checked) {
        const newData = bankCodesList.map((item) => ({
          ...item,
          checked: true,
          className: "",
        }));
        setBankCodesList(newData);
        const codes = [...localBanks, ...foreignBanks, ...chinaBanks];
        setValueAdd("bankCodes", codes);
        localBanksRef.current = refMapSelected(localBanksRef.current, true);
        foreignBanksRef.current = refMapSelected(foreignBanksRef.current, true);
        chinaBanksRef.current = refMapSelected(chinaBanksRef.current, true);
      } else {
        const newData = bankCodesList.map((item) => ({
          ...item,
          checked: false,
          className: "",
        }));
        setBankCodesList(newData);
        setValueAdd("bankCodes", []);
        localBanksRef.current = refMapSelected(localBanksRef.current, false);
        foreignBanksRef.current = refMapSelected(
          foreignBanksRef.current,
          false
        );
        chinaBanksRef.current = refMapSelected(chinaBanksRef.current, false);
      }
    }
    if (obj?.value === "local") {
      bankCodeFn(obj, localBanks);
    }
    if (obj?.value === "foreign") {
      bankCodeFn(obj, foreignBanks);
    }
    if (obj?.value === "china") {
      bankCodeFn(obj, chinaBanks);
    }
  };

  const handleOpenModel = (type: string) => () => {
    setBankType(type);
    let list: BankDetail[] = [];
    if (type === "local") {
      list = localBanksRef.current;
    } else if (type === "foreign") {
      list = foreignBanksRef.current;
    } else if (type === "china") {
      list = chinaBanksRef.current;
    }
    setBankDetail(list);
    setShow(true);
  };

  const hadnleBankSubmit = (type: string) => (listData: BankDetail[]) => {
    const data = listData.filter((item) => item.selected);
    const { localBankOptions, foreignBankOptions, chinaBankOptions } = payload;
    if (data.length === 0) {
      const list = bankCodesList.map((item) => {
        if (item.value === type) {
          return {
            ...item,
            checked: item.value === type ? false : item.checked,
          };
        }
        return item;
      });
      setBankCodesList(list);
      if (type === "local") {
        localBanksRef.current = refMapSelected(localBanksRef.current, false);
      }
      if (type === "foreign") {
        foreignBanksRef.current = refMapSelected(
          foreignBanksRef.current,
          false
        );
      }
      if (type === "china") {
        chinaBanksRef.current = refMapSelected(chinaBanksRef.current, false);
      }
    } else {
      const list = bankCodesList.map((item) => {
        const isLocalAll = data.length === localBankOptions.length;
        const isForeignAll = data.length === foreignBankOptions.length;
        const isChinaAll = data.length === chinaBankOptions.length;
        if (item.value === "all") {
          return {
            ...item,
            checked: true,
            className: "indeterminate",
          };
        }
        if (item.value === type) {
          return {
            ...item,
            checked: true,
            className:
              type === "local" && isLocalAll
                ? ""
                : type === "foreign" && isForeignAll
                ? ""
                : type === "china" && isChinaAll
                ? ""
                : "indeterminate",
          };
        }
        return item;
      });
      setBankCodesList(list);

      if (type === "local") {
        const options = localBanksRef.current.map((item) => ({
          value: item.code,
          label: item.name,
        }));
        const strArr = data.map((item) => item.code);
        localBanksRef.current = refMapfn(options, strArr, type);
      }
      if (type === "foreign") {
        const options = foreignBanksRef.current.map((item) => ({
          value: item.code,
          label: item.name,
        }));
        const strArr = data.map((item) => item.code);
        foreignBanksRef.current = refMapfn(options, strArr, type);
      }
      if (type === "china") {
        const options = chinaBanksRef.current.map((item) => ({
          value: item.code,
          label: item.name,
        }));
        const strArr = data.map((item) => item.code);
        chinaBanksRef.current = refMapfn(options, strArr, type);
      }
    }

    const codeArr = data.map((item) => item[EnumBankDetail.code]);
    const list = [...bankCodes, ...codeArr];
    const newList = list.filter(
      (item, index, arr) => arr.indexOf(item) === index
    );
    setValueAdd("bankCodes", newList);
  };

  const rows = [
    {
      fields: [
        {
          title: "使用者公司",
          child: info?.[EnumDetail.agencyName],
        },
        {
          title: "使用者部門",
          child: info?.[EnumDetail.unitName],
        },
      ],
    },
    {
      fields: [
        {
          title: "使用者帳號",
          child: info?.[EnumDetail.loginId],
        },
        {
          title: "使用者姓名",
          child: info?.[EnumDetail.name],
        },
      ],
    },
  ];

  const initBankCodesList = [
    {
      label: "全部",
      value: "all",
      checked: false,
      className: "",
    },
    {
      label: "總公司部門",
      value: "local",
      checked: false,
      className: "",
      children: (
        <span
          className="mock-a"
          style={{ fontSize: "18px" }}
          onClick={handleOpenModel("local")}
        >
          <i className="icon-buildings ms-1"></i>
        </span>
      ),
    },
    {
      label: "分公司部門",
      value: "foreign",
      checked: false,
      className: "",
      children: (
        <span
          className="mock-a"
          style={{ fontSize: "18px" }}
          onClick={handleOpenModel("foreign")}
        >
          <i className="icon-buildings ms-1"></i>
        </span>
      ),
    },
    {
      label: "海外子公司部門",
      value: "china",
      checked: false,
      className: "",
      children: (
        <span
          className="mock-a"
          style={{ fontSize: "18px" }}
          onClick={handleOpenModel("china")}
        >
          <i className="icon-buildings ms-1"></i>
        </span>
      ),
    },
  ];

  const rows2 = [
    {
      fields: [
        {
          title: "通知類別",
          child: (
            <CheckboxGroup
              name="通知類別"
              data={notificationList}
              onChange={handleNotification}
              hasIndeterminate
            />
          ),
        },
      ],
    },
    {
      fields: [
        {
          title: "通知部門別",
          child: (
            <CheckboxGroup
              name="通知部門別"
              data={bankCodesList}
              onChange={handlebankCodes}
              hasIndeterminate
            />
          ),
        },
      ],
    },
  ];

  useEffect(() => {
    const { notificationTypes } = notification;
    const data = payload?.notificationTypeOptions?.map((item) => {
      return {
        ...item,
        checked: notificationTypes.includes(item.value),
      };
    });
    const isEqual =
      notificationTypes.length === payload?.notificationTypeOptions?.length;
    const isCheck = notificationTypes.length > 0;
    const all = [
      {
        label: "全部",
        value: "all",
        checked:
          notificationTypes.length === payload?.notificationTypeOptions?.length,
        className: !isEqual && isCheck ? "indeterminate" : "",
      },
    ];
    setNotificationList([...all, ...data]);
  }, [payload?.notificationTypeOptions, notification]);

  useEffect(() => {
    const { localBankOptions, foreignBankOptions, chinaBankOptions } = payload;
    const { notificationTypes, localBanks, foreignBanks, chinaBanks } =
      notification;
    setValueAdd("notificationTypes", notificationTypes);
    setBankCodesList(initBankCodesList);

    if (!localBankOptions) return;
    if (!foreignBankOptions) return;
    if (!chinaBankOptions) return;
    if (!localBanks) return;
    if (!foreignBanks) return;
    if (!chinaBanks) return;
    const codes = [...localBanks, ...foreignBanks, ...chinaBanks];
    setValueAdd("bankCodes", codes);

    localBanksRef.current = refMapfn(localBankOptions, localBanks, "local");
    foreignBanksRef.current = refMapfn(
      foreignBankOptions,
      foreignBanks,
      "foreign"
    );
    chinaBanksRef.current = refMapfn(chinaBankOptions, chinaBanks, "china");

    const list = initBankCodesList.map((item) => {
      if (item.value === "all") {
        const isEqual =
          localBanks.length === localBankOptions.length &&
          foreignBanks.length === foreignBankOptions.length &&
          chinaBanks.length === chinaBankOptions.length;
        const isCheck =
          localBanks.length > 0 ||
          foreignBanks.length > 0 ||
          chinaBanks.length > 0;
        return {
          ...item,
          checked: isCheck,
          className: !isEqual && isCheck ? "indeterminate" : "",
        };
      }
      if (item.value === "local") {
        const isEqual = localBanks.length === localBankOptions.length;
        return {
          ...item,
          checked: localBanks.length > 0,
          className: !isEqual && localBanks.length > 0 ? "indeterminate" : "",
        };
      }
      if (item.value === "foreign") {
        const isEqual = foreignBanks.length === foreignBankOptions.length;
        return {
          ...item,
          checked: foreignBanks.length > 0,
          className: !isEqual && foreignBanks.length > 0 ? "indeterminate" : "",
        };
      }
      if (item.value === "china") {
        const isEqual = chinaBanks.length === chinaBankOptions.length;
        return {
          ...item,
          checked: chinaBanks.length > 0,
          className: !isEqual && chinaBanks.length > 0 ? "indeterminate" : "",
        };
      }
      return item;
    });

    setBankCodesList(list);
  }, [notification, payload]);

  return (
    <>
      <BankDialog
        show={show}
        onClose={() => setShow(false)}
        onSubmit={() => setShow(false)}
        onBankSubmit={hadnleBankSubmit(bankType)}
        title="部門"
        size={DialogSize.md}
        data={bankDetail}
      />
      <form onSubmit={handleSubmit(handleSave)}>
        <Title icon="icon-grid-round-2-plus titicon" text="基本資料" />
        <GridForm rows={rows} />

        <Title icon="icon-bell-ring titicon" text="通知設定" />

        <GridForm rows={rows2} />
        <BtnGroup>
          <Button
            text="儲存"
            icon="icon-floppy-disk1 me-1"
            variant={ButtonVariant.primary}
            type="submit"
          />
        </BtnGroup>
      </form>
    </>
  );
};

export default NotificationSetting;
