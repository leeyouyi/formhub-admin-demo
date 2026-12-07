import { maintainApi } from "api/account/maintain";
import { loginApi } from "api/login";
import classNames from "classnames";
import Dialog from "components/Dialog";
import { DialogSize } from "components/Dialog/init";
import MsgDialog from "components/Dialog/MsgDialog";
import { APP_NAME, APP_PATH, IS_TEST_MODE } from "config";
import { initMsgObj } from "consts";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { Link, useLocation } from "react-router-dom";
import { setClientWidth } from "store/features/clientWidthSlice";
import { doLogin } from "store/features/loginSlice";
import { doMenuClose, selectMenuClose } from "store/features/menuCloseSlice";
import { selectUserInfo } from "store/features/userInfoSlice";
import { useAppDispatch, useAppSelector } from "store/hooks";
import SelfChangeSecret from "./SelfChangeSecret";
import { SelfChangeSecretForm, useInitMaster } from "./SelfChangeSecret/init";

const Header = () => {
  const userInfo = useAppSelector(selectUserInfo);
  const location = useLocation();
  const { pathname } = location;
  const menuClose = useAppSelector(selectMenuClose);
  const dispatch = useAppDispatch();

  const [msgObj, setMsgObj] = useState(initMsgObj);
  const [show, setShow] = useState(false);

  const initMaster = useInitMaster();
  const formReturn = useForm<SelfChangeSecretForm>({
    defaultValues: {
      master: initMaster,
    },
  });
  const { handleSubmit } = formReturn;
  const [secretShow, setSecretShow] = useState(false);

  const handleSave = async (input: SelfChangeSecretForm) => {
    const { master } = input;
    const path = { id: userInfo.id };
    const response = await maintainApi.selfChangeSecret(path, master);
    const { msg, code } = response.data;
    if (msg) {
      setMsgObj({
        show: true,
        msg,
        isError: code !== "200",
      });
    }
    if (code === "200") {
      setMsgObj({
        show: true,
        msg: "變更密碼成功",
        isError: false,
      });
      setSecretShow(false);
    }
  };

  const handleLogut = async () => {
    await loginApi.logout();
    dispatch(doLogin(false));
    localStorage.removeItem("isLogin");
    window.location.hash = "#/login";
  };

  const handleClose = () => {
    setMsgObj(initMsgObj);
  };

  const handleBtnClick = (): void => {
    dispatch(doMenuClose());
  };

  const handleClick = (e: React.MouseEvent<HTMLLIElement, MouseEvent>) => {
    e.stopPropagation();
    setShow(!show);
  };

  const handleRWD = () => {
    const width = document.body.clientWidth;
    dispatch(setClientWidth(width));
  };

  useEffect(() => {
    window.addEventListener("resize", handleRWD);
    handleRWD();
    return () => {
      window.removeEventListener("resize", handleRWD);
    };
  }, []);

  return (
    <>
      <form onSubmit={handleSubmit(handleSave)}>
        <Dialog
          show={secretShow}
          onClose={() => setSecretShow(false)}
          onSubmit={() => console.log("")}
          size={DialogSize.lg}
          onlyConfirm
          confirmBtn="變更"
          title="變更密碼"
          confirmBtnType="submit"
          backgroundClick={false}
        >
          {secretShow && <SelfChangeSecret formReturn={formReturn} />}
        </Dialog>
      </form>
      <MsgDialog {...msgObj} onClose={handleClose} />

      <div className="navbar-custom" style={{ left: menuClose ? "70px" : 0 }}>
        <div className="container-fluid">
          <ul className="list-unstyled topnav-menu float-end mb-0">
            {!pathname.includes("/about") && (
              <li className="dropdown notification-list">
                <Link
                  to={APP_PATH + "/showcase/about"}
                  className="nav-link right-bar-toggle waves-effect waves-light"
                >
                  <i className="icon-sitemap1"></i>
                  <span className="pro-user-name ps-1">關於這個專案</span>
                </Link>
              </li>
            )}

            <li
              className={classNames(
                "dropdown notification-list d-none d-md-block topbar-dropdown"
              )}
              onClick={handleClick}
            >
              <a
                className={classNames(
                  "nav-link dropdown-toggle nav-user me-0 waves-effect waves-light"
                )}
                data-bs-toggle="dropdown"
                role="button"
                aria-haspopup="false"
                aria-expanded="false"
              >
                <i className="icon-circle-user1"></i>
                <span className="pro-user-name ps-1">{userInfo?.name} </span>
                <i
                  className="icon-angle-down"
                  style={{
                    position: "relative",
                    left: "2px",
                    bottom: "-2px",
                  }}
                ></i>
              </a>

              <div
                className={classNames(
                  "dropdown-menu dropdown-menu-end profile-dropdown",
                  show ? "show" : ""
                )}
                style={{
                  position: "absolute",
                  inset: "0px 0px auto auto",
                  margin: "0px",
                  transform: "translate(0px, 52px)",
                }}
              >
                <a
                  className="dropdown-item notify-item mock-a"
                  onClick={() => setSecretShow(true)}
                >
                  <span>修改密碼</span>
                </a>
              </div>
            </li>

            <li className="dropdown notification-list">
              <a
                className="nav-link right-bar-toggle waves-effect waves-light"
                onClick={handleLogut}
              >
                <i className="icon-right-from-bracket"></i>
                <span className="pro-user-name">登出</span>
              </a>
            </li>
          </ul>

          <ul className="list-unstyled topnav-menu topnav-menu-left m-0">
            <li>
              <Link to={APP_PATH} className="logo">
                <span className="logo-lg">
                  <img src="images/logo.svg" alt="" height="36" />
                  <p>{`${APP_NAME}${IS_TEST_MODE ? "(測試)" : ""}`}</p>
                </span>
              </Link>
            </li>
            <li>
              <button
                className="button-menu-mobile waves-effect waves-light"
                onClick={handleBtnClick}
              >
                <i className="icon-bars"></i>
              </button>
            </li>

            <li>
              <a
                className="navbar-toggle nav-link"
                data-bs-toggle="collapse"
                data-bs-target="#topnav-menu-content"
              >
                <div className="lines">
                  <span></span>
                  <span></span>
                  <span></span>
                </div>
              </a>
            </li>
          </ul>
          <div className="clearfix"></div>
        </div>
      </div>
    </>
  );
};

export default Header;
