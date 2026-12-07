import BtnGroup from "components/BtnGroup";
import Button from "components/Button";
import { ButtonVariant } from "components/Button/init";
import GridForm from "components/GridForm";
import Input from "components/Input";
import Select from "components/Select";
import { Emaster, options1, SettingPageProps } from "./init";
import { roleSettingApi } from "api/account/roleSetting";
import { useEffect } from "react";
import { nameMaster, RoleSettingForm } from "../../init";
import { setRtnMsg } from "store/features/rtnMsgSlice";
import { useAppDispatch } from "store/hooks";

const SettingPage = (props: SettingPageProps) => {
  const { formReturn } = props;
  const {
    control,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = formReturn;
  const errorsRoot = errors.master;
  const dispatch = useAppDispatch();
  const reloadCount = watch("reloadCount");

  const handleSave = async (input: RoleSettingForm) => {
    // console.log(input);
    const { master } = input;
    const params = {
      ...master,
      accountLockThreshold: Number(master.accountLockThreshold),
      secretMinChangeDays: Number(master.secretMinChangeDays),
      secretMinLength: Number(master.secretMinLength),
      secretReuseLimit: Number(master.secretReuseLimit),
      secretValidDays: Number(master.secretValidDays),
    };
    const response = await roleSettingApi.policies(params);
    const { msg, code } = response.data;
    if (msg) {
      dispatch(setRtnMsg({ show: true, msg, isError: code !== "200" }));
    }
    if (code === "200") {
      setValue("reloadCount", reloadCount + 1);
    }
  };

  const getApi = async () => {
    const response = await roleSettingApi.preload();
    const { payload } = response.data;
    const mapMaster = {
      ...payload,
      accountLockThreshold: payload.accountLockThreshold.toString(),
      secretMinChangeDays: payload.secretMinChangeDays.toString(),
      secretMinLength: payload.secretMinLength.toString(),
      secretReuseLimit: payload.secretReuseLimit.toString(),
      secretValidDays: payload.secretValidDays.toString(),
    };
    setValue("master", mapMaster);
  };

  useEffect(() => {
    getApi();
  }, []);

  const rows = [
    {
      fields: [
        {
          title: "密碼最短字元長度限制(含以上)",
          required: true,
          child: (
            <Input
              control={control}
              name={nameMaster(Emaster.secretMinLength)}
              required
              placeholder="請輸入密碼最短字元長度"
              error={errorsRoot?.secretMinLength}
            />
          ),
        },
        {
          title: "密碼使用期限(天)",
          required: true,
          child: (
            <Input
              control={control}
              name={nameMaster(Emaster.secretValidDays)}
              required
              placeholder="請輸入密碼使用期限"
              error={errorsRoot?.secretValidDays}
            />
          ),
        },
      ],
    },
    {
      fields: [
        {
          title: "密碼啟用輸入英數字混合",
          required: true,
          child: (
            <Select
              control={control}
              name={nameMaster(Emaster.enableAlphanumeric)}
              required
              options={options1}
            />
          ),
        },
        {
          title: "密碼啟用輸入英文大小寫",
          required: true,
          child: (
            <Select
              control={control}
              name={nameMaster(Emaster.enableCaseSensitive)}
              required
              options={options1}
            />
          ),
        },
      ],
    },
    {
      fields: [
        {
          title: "密碼變更最短天數限制",
          required: true,
          child: (
            <Input
              control={control}
              name={nameMaster(Emaster.secretMinChangeDays)}
              required
              placeholder="請輸入密碼變更最短天數"
              error={errorsRoot?.secretMinChangeDays}
            />
          ),
        },
        {
          title: "密碼啟用輸入特殊字元條件",
          required: true,
          child: (
            <Select
              control={control}
              name={nameMaster(Emaster.enableSpecialChar)}
              required
              options={options1}
            />
          ),
        },
      ],
    },
    {
      fields: [
        {
          title: "帳號鎖定閥值(不得超過(含)",
          required: true,
          child: (
            <Input
              control={control}
              name={nameMaster(Emaster.accountLockThreshold)}
              required
              placeholder="請輸入帳號鎖定閥值"
              error={errorsRoot?.accountLockThreshold}
            />
          ),
        },
        {
          title: "重複密碼限制",
          required: true,
          child: (
            <Input
              control={control}
              name={nameMaster(Emaster.secretReuseLimit)}
              required
              placeholder="請輸入重複密碼限制"
              error={errorsRoot?.secretReuseLimit}
            />
          ),
        },
      ],
    },
    {
      fields: [
        {
          title: "最後異動人員",
          child: (
            <Input
              control={control}
              name={nameMaster(Emaster.lastModifiedUser)}
              placeholder="TEST_A"
              readOnly
            />
          ),
        },
        {
          title: "最後異動時間",
          child: (
            <Input
              control={control}
              name={nameMaster(Emaster.lastModifiedAt)}
              placeholder="2025/01/30"
              readOnly
            />
          ),
        },
      ],
    },
  ];

  return (
    <form onSubmit={handleSubmit(handleSave)}>
      <GridForm rows={rows} />
      <BtnGroup>
        <Button
          text="存檔"
          icon="icon-floppy-disk1 me-1"
          variant={ButtonVariant.primary}
          type="submit"
        />
      </BtnGroup>
    </form>
  );
};

export default SettingPage;
