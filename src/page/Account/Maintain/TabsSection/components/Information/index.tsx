import GridForm from "components/GridForm";
import Title from "components/Title";
import Select from "components/Select";
import Input from "components/Input";
import Button from "components/Button";
import BtnGroup from "components/BtnGroup";
import { ButtonVariant } from "components/Button/init";
import { useForm } from "react-hook-form";
import { useEffect, useState } from "react";
import {
  Emaster,
  InformationForm,
  InformationProps,
  nameMaster,
  notifyOptions,
  useInitMaster,
} from "./init";
import { emptyOptions, FormVerify } from "consts";
import { maintainApi } from "api/account/maintain";
import { AccountsIdReq, UnlockIdReq } from "api/account/maintain/type";
import { EnumDetail } from "page/Account/Maintain/ResultSection/init";
import { setRtnMsg } from "store/features/rtnMsgSlice";
import { useAppDispatch } from "store/hooks";
import { initTitle } from "page/Account/Maintain/init";
import classNames from "classnames";

const Information = (props: InformationProps) => {
  const { formReturn: mainFormReturn } = props;
  const { watch, setValue: setMainVlaue } = mainFormReturn;
  const reloadCount = watch("reloadCount");
  const pageType = watch("pageType");
  const isAdd = pageType === "add";
  const rowDetail = watch("rowDetail");
  const payload = watch("payload");
  const step = watch("step");

  const {
    agencyOptions,
    unitOptions,
    statusOptions,
    groupOptions,
    isAdmin = true,
  } = payload;

  const dispatch = useAppDispatch();
  const initMaster = useInitMaster();
  const formReturn = useForm<InformationForm>({
    defaultValues: { master: initMaster },
  });
  const {
    control,
    handleSubmit,
    setValue,
    formState: { errors },
    watch: watchForm,
  } = formReturn;
  const errorsRoot = errors.master;
  const master = watchForm("master");
  const [unit, setUnit] = useState(unitOptions);
  const [show, setShow] = useState(false);
  const [show2, setShow2] = useState(false);

  const handleEyeClick = (num: number) => () => {
    if (num === 1) {
      setShow(!show);
    }
    if (num === 2) {
      setShow2(!show2);
    }
  };

  /** 使用者公司改變 */
  const handleChangeAgency = (value: string) => {
    let options = unitOptions.filter((item) => {
      return item.value.slice(0, value.length) === value;
    });
    if (options.length === 0 || value === "") {
      options = emptyOptions;
    }
    setUnit(options);
    const mapMaster = {
      ...master,
      [Emaster.unitCode]: value === "" ? "" : options[0].value || "",
    };
    setValue("master", mapMaster);
  };

  /** 新增或修改 */
  const handleSave = async (input: InformationForm) => {
    const { master } = input;
    if (master.secret !== master.newSecret) {
      dispatch(
        setRtnMsg({ show: true, msg: "密碼與再次輸入密碼不同", isError: true })
      );
      return;
    }
    if (isAdd) {
      const response = await maintainApi.addAccounts(master);
      const { msg, code, payload } = response.data;
      if (msg) {
        dispatch(setRtnMsg({ show: true, msg, isError: code !== "200" }));
      }
      if (code === "200") {
        setMainVlaue("rowDetail", { ...rowDetail, id: payload.id });
        setMainVlaue("pageType", "edit");
        setMainVlaue("pageTitle", `${initTitle}-維護`);
        setMainVlaue("reloadCount", reloadCount + 1);
        setMainVlaue("step", step + 1);
      }
    } else {
      const req = {
        ...master,
        id: rowDetail[EnumDetail.id],
      };
      const response = await maintainApi.modifyAccounts(req);
      const { msg, code } = response.data;
      if (msg) {
        dispatch(setRtnMsg({ show: true, msg, isError: code !== "200" }));
      }
      if (code === "200") {
        getDetail({ id: rowDetail[EnumDetail.id] });
        setMainVlaue("reloadCount", reloadCount + 1);
      }
    }
  };

  /** 取得明細 */
  const getDetail = async (req: AccountsIdReq) => {
    const response = await maintainApi.detail(req);
    const { payload } = response.data;
    const { info, notification } = payload;
    const mapMaster = {
      [Emaster.agencyCode]: info.agencyCode,
      [Emaster.unitCode]: info.unitCode,
      [Emaster.loginId]: info.loginId,
      [Emaster.name]: info.name,
      [Emaster.email]: info.email,
      [Emaster.phone]: info.phone,
      [Emaster.jobTitle]: info.jobTitle,
      [Emaster.statusCode]: info.statusCode,
      [Emaster.groupCode]: info.groupCode,
      [Emaster.secret]: "",
      [Emaster.newSecret]: "",
      [Emaster.notify]: info.notify ?? notifyOptions[0].value,
    };
    setValue("master", mapMaster);
    setMainVlaue("info", info);
    setMainVlaue("notification", notification);
    let options = unitOptions.filter((item) => {
      return item.value.slice(0, info.agencyCode.length) === info.agencyCode;
    });
    if (options.length === 0) {
      options = emptyOptions;
    }
    setUnit(options);
  };

  /** 取得預設密碼 */
  const getDefaultSecret = async () => {
    const response = await maintainApi.defaultSecret();
    const { payload, msg, code } = response.data;
    if (msg) {
      dispatch(setRtnMsg({ show: true, msg, isError: code !== "200" }));
    }
    const mapMaster = {
      ...master,
      [Emaster.secret]: payload.secret,
      [Emaster.newSecret]: payload.secret,
    };
    setValue("master", mapMaster);
  };

  const doUnlock = async () => {
    const req: UnlockIdReq = {
      id: rowDetail[EnumDetail.id],
    };
    const response = await maintainApi.unlock(req);
    const { msg, payload, code } = response.data;
    if (msg) {
      dispatch(setRtnMsg({ show: true, msg, isError: code !== "200" }));
    }
    if (code === "200") {
      setMainVlaue("reloadCount", reloadCount + 1);
    }
    if (payload) {
      const mapMaster = {
        ...master,
        [Emaster.statusCode]: payload?.statusCode ?? "Y",
      };
      setValue("master", mapMaster);
    }
  };

  const rows = [
    {
      fields: [
        {
          title: "使用者公司",
          required: true,
          child: (
            <Select
              control={control}
              name={nameMaster(Emaster.agencyCode)}
              options={agencyOptions}
              disabled={!isAdd}
              onChange={handleChangeAgency}
            />
          ),
        },
        {
          title: "使用者部門",
          required: true,
          child: (
            <Select
              control={control}
              name={nameMaster(Emaster.unitCode)}
              options={unit}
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
          required: true,
          child: (
            <Input
              control={control}
              name={nameMaster(Emaster.loginId)}
              placeholder="請輸入使用者帳號"
              error={errorsRoot?.loginId}
              required
            />
          ),
        },
        {
          title: "使用者姓名",
          required: true,
          child: (
            <Input
              control={control}
              name={nameMaster(Emaster.name)}
              placeholder="請輸入使用者姓名"
              error={errorsRoot?.name}
              required
            />
          ),
        },
      ],
    },
    {
      fields: [
        {
          title: "使用者Email",
          required: true,
          child: (
            <Input
              control={control}
              name={nameMaster(Emaster.email)}
              placeholder="請輸入使用者Email"
              error={errorsRoot?.email}
              rules={FormVerify.email}
            />
          ),
        },
        {
          title: "使用者連絡電話",
          child: (
            <Input
              control={control}
              name={nameMaster(Emaster.phone)}
              placeholder="請輸入使用者連絡電話"
              error={errorsRoot?.phone}
              rules={FormVerify.phone}
            />
          ),
        },
      ],
    },
    {
      fields: [
        {
          title: "是否發送密碼通知信件",
          required: true,
          child: (
            <Select
              control={control}
              name={nameMaster(Emaster.notify)}
              options={notifyOptions}
            />
          ),
        },
        {
          title: "使用者職稱",
          child: (
            <Input
              control={control}
              name={nameMaster(Emaster.jobTitle)}
              placeholder="請輸入使用者職稱"
            />
          ),
        },
      ],
    },
    {
      fields: [
        {
          title: "帳號狀態",
          required: true,
          child: (
            <Select
              control={control}
              name={nameMaster(Emaster.statusCode)}
              options={statusOptions}
            />
          ),
        },
        {
          title: "系統功能群組",
          child: (
            <Select
              control={control}
              name={nameMaster(Emaster.groupCode)}
              options={groupOptions}
            />
          ),
        },
      ],
    },
    {
      fields: [
        {
          title: "密碼",
          required: isAdd,
          child: (
            <ul className="inline-table" style={{ marginBottom: 0 }}>
              <li>
                <div style={{ position: "relative" }}>
                  <Input
                    type={!show ? "password" : "text"}
                    control={control}
                    name={nameMaster(Emaster.secret)}
                    onChange={(e) => {
                      if (e.target.value === "") {
                        const mapMaster = {
                          ...master,
                          [Emaster.newSecret]: "",
                        };
                        setValue("master", mapMaster);
                      }
                    }}
                    error={errorsRoot?.secret}
                    required={isAdd}
                  />
                  <div
                    className={classNames(
                      "d-flex align-items-center input-group-iconbtn p-1",
                      !show ? "show-password" : ""
                    )}
                  >
                    <i
                      className="password-eye"
                      style={{
                        position: "absolute",
                        right: "7px",
                        top: "10px",
                      }}
                      onClick={handleEyeClick(1)}
                    ></i>
                  </div>
                </div>
              </li>
            </ul>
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
          title: "再次輸入密碼",
          required: isAdd,
          tdStyle: { width: "70%" },
          child: (
            <ul className="inline-table" style={{ marginBottom: 0 }}>
              <li>
                <div style={{ position: "relative" }}>
                  <Input
                    type={!show2 ? "password" : "text"}
                    control={control}
                    name={nameMaster(Emaster.newSecret)}
                    className="flex-1"
                    error={errorsRoot?.newSecret}
                    required={isAdd}
                  />
                  <div
                    className={classNames(
                      "d-flex align-items-center input-group-iconbtn p-1",
                      !show2 ? "show-password" : ""
                    )}
                  >
                    <i
                      className="password-eye"
                      style={{
                        position: "absolute",
                        right: "10px",
                        top: "10px",
                      }}
                      onClick={handleEyeClick(2)}
                    ></i>
                  </div>
                </div>
              </li>
              <li>
                <Button
                  text={"產生預設密碼"}
                  className="ms-1"
                  onClick={getDefaultSecret}
                  type="button"
                />
              </li>
            </ul>
          ),
        },
        {
          title: "",
          child: "",
        },
      ],
    },
  ];

  useEffect(() => {
    if (payload) {
      const { agencyOptions, unitOptions, statusOptions, groupOptions } =
        payload;

      const mapMaster = {
        ...initMaster,
        [Emaster.agencyCode]: agencyOptions?.[0].value || "",
        [Emaster.unitCode]: unitOptions?.[0].value || "",
        [Emaster.statusCode]: statusOptions?.[0].value || "",
        [Emaster.groupCode]: groupOptions?.[0].value || "",
        [Emaster.secret]: "",
        [Emaster.newSecret]: "",
      };
      setValue("master", mapMaster);
      const value = agencyOptions?.[0].value || "";
      const options = unitOptions.filter((item) => {
        return item.value.slice(0, value.length) === value;
      });
      setUnit(options);
    }
  }, [payload]);

  useEffect(() => {
    if (!isAdd) {
      getDetail({ id: rowDetail[EnumDetail.id] });
    }
  }, [isAdd, rowDetail[EnumDetail.id]]);

  return (
    <>
      <form onSubmit={handleSubmit(handleSave)}>
        <Title icon="icon-grid-round-2-plus titicon" text="基本資料" />
        <GridForm rows={rows} />
        <BtnGroup>
          {isAdd && (
            <Button
              text="儲存"
              icon="icon-floppy-disk1 me-1"
              variant={ButtonVariant.primary}
              type="submit"
            />
          )}
          {!isAdd && (
            <>
              {isAdmin && (
                <Button
                  text="解除鎖定"
                  variant={ButtonVariant.outlinePrimary}
                  type="button"
                  onClick={doUnlock}
                />
              )}
              <Button
                text="修改"
                icon="icon-floppy-disk1 me-1"
                variant={ButtonVariant.primary}
                type="submit"
              />
            </>
          )}
        </BtnGroup>
      </form>
    </>
  );
};

export default Information;
