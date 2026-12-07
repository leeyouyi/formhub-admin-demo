import GridForm from "components/GridForm";
import { HistoryDetailProps } from "./init";
import Title from "components/Title";
import CheckboxGroup from "components/CheckboxGroup";
import { useEffect, useMemo, useRef, useState } from "react";
import { Icheckbox } from "components/Checkbox";
import {
  BankDetail,
  EnumBankDetail,
  refMapfn,
} from "components/Dialog/BankDialog/init";
import BankDialog from "components/Dialog/BankDialog";
import { DialogSize } from "components/Dialog/init";

const HistoryDetail = (props: HistoryDetailProps) => {
  const { formReturn, addFormReturn } = props;
  const { watch } = formReturn;
  const payload = watch("payload");

  const { watch: watchAdd } = addFormReturn;
  const info = watchAdd("info");
  const notification = watchAdd("notification");

  const rows = [
    {
      fields: [
        {
          title: "使用者公司",
          child: info?.unitName,
        },
        {
          title: "使用者部門",
          child: info?.agencyCode,
        },
      ],
    },
    {
      fields: [
        {
          title: "使用者帳號",
          child: info?.loginId,
        },
        {
          title: "使用者姓名",
          child: info?.name,
        },
      ],
    },
    {
      fields: [
        {
          title: "使用者Email",
          child: info?.email,
        },
        {
          title: "使用者連絡電話",
          child: info?.phone,
        },
      ],
    },
    {
      fields: [
        {
          title: "是否發送密碼通知信件",
          child: !info?.notify ? "" : info?.notify === "Y" ? "是" : "否",
        },
        {
          title: "使用者職稱",
          child: info?.jobTitle,
        },
      ],
    },
    {
      fields: [
        {
          title: "帳號狀態",
          child: info?.statusCode,
        },
        {
          title: "系統功能群組",
          child: info?.groupCode,
        },
      ],
    },
  ];

  const memoCheckBoxList = useMemo(() => {
    const { notificationTypes } = notification;
    if (!notificationTypes) return [];
    return payload?.notificationTypeOptions?.map((item) => {
      return {
        ...item,
        checked: notificationTypes.includes(item.value),
      };
    });
  }, [payload?.notificationTypeOptions, notification]);

  const [show, setShow] = useState(false);
  const [checkBoxList, setCheckBoxList] = useState<Icheckbox[]>([]);
  const [bankDetail, setBankDetail] = useState<BankDetail[]>([]);

  const localBanksRef = useRef<BankDetail[]>([]);
  const foreignBanksRef = useRef<BankDetail[]>([]);
  const chinaBanksRef = useRef<BankDetail[]>([]);

  const handleOpenModel = (type: string) => () => {
    let list: BankDetail[] = [];
    if (type === "local") {
      list = localBanksRef.current.filter(
        (item) => item[EnumBankDetail.selected]
      );
    } else if (type === "foreign") {
      list = foreignBanksRef.current.filter(
        (item) => item[EnumBankDetail.selected]
      );
    } else if (type === "china") {
      list = chinaBanksRef.current.filter(
        (item) => item[EnumBankDetail.selected]
      );
    }
    setBankDetail(list);
    setShow(true);
  };

  const initCheckBoxList = [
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

  useEffect(() => {
    const { localBankOptions, foreignBankOptions, chinaBankOptions } = payload;
    const { localBanks, foreignBanks, chinaBanks } = notification;

    if (!localBankOptions) return;
    if (!foreignBankOptions) return;
    if (!chinaBankOptions) return;
    if (!localBanks) return;
    if (!foreignBanks) return;
    if (!chinaBanks) return;

    localBanksRef.current = refMapfn(localBankOptions, localBanks, "local");
    foreignBanksRef.current = refMapfn(
      foreignBankOptions,
      foreignBanks,
      "foreign"
    );
    chinaBanksRef.current = refMapfn(chinaBankOptions, chinaBanks, "china");

    const list = initCheckBoxList.map((item) => {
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

    setCheckBoxList(list);
  }, [notification, payload]);

  const rows2 = [
    {
      fields: [
        {
          title: "通知類別",
          child: (
            <CheckboxGroup
              name="通知類別"
              data={memoCheckBoxList}
              hasIndeterminate
              readOnly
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
              data={checkBoxList}
              hasIndeterminate
              readOnly
            />
          ),
        },
      ],
    },
  ];

  return (
    <>
      <BankDialog
        show={show}
        onClose={() => setShow(false)}
        onSubmit={() => setShow(false)}
        onBankSubmit={() => setShow(false)}
        title="部門"
        size={DialogSize.md}
        data={bankDetail}
        onlyConfirm
        readOnly
      />

      <Title icon="icon-grid-round-2-plus titicon" text="基本資料" />
      <GridForm rows={rows} />

      <Title icon="icon-bell-ring titicon" text="通知設定" />
      <GridForm rows={rows2} />
    </>
  );
};

export default HistoryDetail;
