import { useNavigate } from "react-router-dom";
import { useAppDispatch } from "store/hooks";
import { doLogin } from "store/features/loginSlice";
import { Emaster, LoginForm, nameMaster, useInitMaster } from "./init";
import IconInput from "page/Login/components/LoginContainer/components/IconInput";
import IconInputPassword from "page/Login/components/LoginContainer/components/IconInputPassword";
import IconInputCode from "./components/IconInputCode";
import IconSelect from "./components/IconSelect";
import Logo from "./components/Logo";
import { loginApi } from "api/login";
import { useEffect, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import Button from "components/Button";
import { FormVerify } from "consts";
import MsgDialog, { ImsgDialog } from "components/Dialog/MsgDialog";
import { APP_PATH, DEMO_ACCOUNT } from "config";
import { Base64 } from "js-base64";

const LoginContainer = () => {
  const initMaster = useInitMaster();
  const formReturn = useForm<LoginForm>({
    defaultValues: {
      master: initMaster,
      agencyOptions: [],
      encryptedCaptchaCode: "",
    },
  });
  const {
    formState: { errors },
  } = formReturn;

  const errorsRoot = errors.master;

  const { watch, setValue, handleSubmit, control } = formReturn;
  const master = watch("master");
  const agencyOptions = watch("agencyOptions");
  const encryptedCaptchaCode = watch("encryptedCaptchaCode");
  const [src, setSrc] = useState<string>("");

  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const [msgObj, setMsgObj] = useState<ImsgDialog>({
    show: false,
    msg: "",
    isError: false,
  });

  const handleLogin = async (input: LoginForm) => {
    const { master } = input;
    const req = {
      ...master,
      secret: Base64.encode(master.secret),
      encryptedCaptchaCode,
    };
    const response = await loginApi.login(req);
    const { msg, code } = response.data;
    if (code === "200") {
      dispatch(doLogin(true));
      localStorage.setItem("isLogin", "true");
      navigate(APP_PATH);
    } else {
      setMsgObj({
        show: true,
        msg: msg,
        isError: true,
      });
    }
  };

  const handleClose = () => {
    setMsgObj({
      show: false,
      msg: "",
      isError: false,
    });

    if (!msgObj?.isError) {
      navigate(APP_PATH);
    } else {
      captchaCode();
    }
  };

  const preload = async () => {
    const response = await loginApi.preload();
    const { payload } = response.data;
    if (payload) {
      const { agencyOptions } = payload;
      setValue("agencyOptions", agencyOptions);
      const mpaMaster = {
        ...master,
        agencyCode: agencyOptions[0].value,
        loginId: DEMO_ACCOUNT.loginId,
        secret: DEMO_ACCOUNT.secret,
      };
      setValue("master", mpaMaster);
    }
  };

  const captchaCode = async () => {
    const response = await loginApi.captchaCode();
    const { payload } = response.data;
    if (payload) {
      const { encryptedCaptchaCode } = payload;
      setValue("encryptedCaptchaCode", encryptedCaptchaCode);
      getCaptcha(encryptedCaptchaCode);
    }
  };

  const getCaptcha = async (req: string) => {
    const imgResponse = await loginApi.captcha({ enc: req });
    const enc = imgResponse.data;
    const reader = new FileReader();
    reader.readAsDataURL(enc);
    reader.onloadend = async function (event) {
      event.preventDefault();
      if (event.target != null) {
        const src = event.target.result as string;
        setSrc(src);
      }
    };
  };

  const isAlive = async () => {
    const response = await loginApi.isAlive();
    const { payload } = response.data;
    const { alive } = payload;
    if (alive) {
      navigate(APP_PATH);
    } else {
      preload();
      captchaCode();
    }
  };

  useEffect(() => {
    isAlive();
  }, []);

  return (
    <>
      <MsgDialog {...msgObj} onClose={handleClose} />

      <div className="login_page">
        <div className="account-pages">
          <div className="container">
            <div className="row d-flex justify-content-center">
              <div className="col-sm-10 col-lg-5">
                <div className="card">
                  <div className="card-body p-3">
                    <Logo />
                    <div className="demo-hint">
                      <i className="icon-circle-check me-1"></i>
                      Demo 帳號已預先填入（{DEMO_ACCOUNT.loginId} /{" "}
                      {DEMO_ACCOUNT.secret}），輸入圖片中的驗證碼即可登入。
                    </div>

                    <form onSubmit={handleSubmit(handleLogin)}>
                      <Controller
                        name={nameMaster(Emaster.agencyCode)}
                        control={control}
                        render={({ field }) => {
                          const { onChange, value } = field;
                          return (
                            <IconSelect
                              options={agencyOptions}
                              placeholder="請選擇所屬單位"
                              style={{ width: "93%" }}
                              value={value as string}
                              onChange={(e) => {
                                onChange(e);
                              }}
                            />
                          );
                        }}
                      />
                      <Controller
                        name={nameMaster(Emaster.loginId)}
                        control={control}
                        rules={FormVerify.required}
                        render={({ field }) => {
                          const { onChange, value } = field;
                          return (
                            <IconInput
                              icon="icon-user"
                              placeholder="使用者帳號​"
                              value={value as string}
                              error={errorsRoot?.loginId ? true : false}
                              onChange={(e) => {
                                onChange(e);
                              }}
                            />
                          );
                        }}
                      />
                      <Controller
                        name={nameMaster(Emaster.secret)}
                        control={control}
                        rules={FormVerify.required}
                        render={({ field }) => {
                          const { onChange, value } = field;
                          return (
                            <IconInputPassword
                              icon="icon-lock-keyhole"
                              placeholder="使用者密碼​"
                              value={value as string}
                              error={errorsRoot?.secret ? true : false}
                              onChange={(e) => {
                                onChange(e);
                              }}
                            />
                          );
                        }}
                      />
                      <Controller
                        name={nameMaster(Emaster.captchaCode)}
                        control={control}
                        rules={FormVerify.required}
                        render={({ field }) => {
                          const { onChange, value } = field;
                          return (
                            <IconInputCode
                              icon="icon-key"
                              placeholder="圖形驗證碼"
                              src={src}
                              value={value as string}
                              error={errorsRoot?.captchaCode ? true : false}
                              onCaptcha={() => captchaCode()}
                              onChange={(e) => {
                                onChange(e);
                              }}
                            />
                          );
                        }}
                      />

                      <div className="form-group">
                        <div className="text-center mt-2">
                          <div className="d-flex justify-content-evenly align-items-center">
                            <Button
                              className="btn btn-primary rounded-pill emptybtn btn-lg mx-2 justify-content-center"
                              text="登入"
                              type="submit"
                            />
                          </div>
                        </div>
                      </div>
                    </form>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default LoginContainer;
