import classNames from "classnames";
import { APP_PATH } from "config";
import { useEffect, useRef, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Imenu } from "./init";
import { useAppDispatch, useAppSelector } from "store/hooks";
import { selectMenuClose } from "store/features/menuCloseSlice";
import { selectUserMenu, setUserMenu } from "store/features/userMenuSlice";
import { LoginInfoReq } from "api/login/type";
import { loginApi } from "api/login";
import { setUserInfo } from "store/features/userInfoSlice";
import { setRtnMsg } from "store/features/rtnMsgSlice";
import { selectClientWidth } from "store/features/clientWidthSlice";
import {
  selectBreadcrumbList,
  setBreadcrumbList,
} from "store/features/breadcrumbListSlice";

const SideMenu = () => {
  const dispatch = useAppDispatch();
  const menuClose = useAppSelector(selectMenuClose);
  const userMenu = useAppSelector(selectUserMenu);
  const clientWidth = useAppSelector(selectClientWidth);
  const breadcrumbList = useAppSelector(selectBreadcrumbList);

  const navigate = useNavigate();
  const location = useLocation();
  const { pathname } = location;
  const [menus, setMenus] = useState<Imenu[]>([]);
  const [boxHeight, setBoxHeight] = useState<number[]>([]);
  const ulRef = useRef<HTMLUListElement[]>([]);

  const loginInfo = async (req: LoginInfoReq) => {
    const response = await loginApi.loginInfo(req);
    const { payload, msg, code } = response.data;
    if (msg) {
      dispatch(setRtnMsg({ show: true, msg, isError: code !== "200" }));
    }
    if (payload) {
      const { menus, ...other } = payload;
      dispatch(setUserInfo(other));
      dispatch(setUserMenu(menus));
    }
  };

  /** mainMenu */
  const handleToggle = (obj: Imenu) => () => {
    const data = menus.map((item) => {
      if (item.pathUrl === obj.pathUrl) {
        return {
          ...item,
          toggle: !item.toggle,
          active: !item.active,
        };
      } else {
        return {
          ...item,
          active: false,
          toggle: false,
        };
      }
    });
    setMenus(data);

    if (obj.menus?.length === 0) {
      navigate(`${APP_PATH}${obj.pathUrl}`);
    }
  };

  /** 子選單 */
  const handleClick = (obj: Imenu, subObj: Imenu) => () => {
    const data = menus.map((item) => {
      const menus = item.menus?.map((el) => {
        if (el.pathUrl === subObj.pathUrl) {
          return {
            ...el,
            active: true,
            subActive: true,
          };
        } else {
          return {
            ...el,
            active: false,
            subActive: true,
          };
        }
      });
      if (item.pathUrl === obj.pathUrl) {
        return {
          ...item,
          menus: menus,
          subActive: true,
          toggle: true,
        };
      } else {
        return {
          ...item,
          menus: menus,
          subActive: false,
          toggle: false,
        };
      }
    });
    setMenus(data);
    if (breadcrumbList.length !== 0) {
      dispatch(setBreadcrumbList([]));
    }
  };

  useEffect(() => {
    if (userMenu.length !== 0) {
      const data = userMenu.map((item) => {
        return {
          ...item,
          active: false,
          toggle: false,
          subActive: false,
        };
      });
      setMenus(data);
    } else {
      loginInfo({ appCode: "DEMO" });
    }
  }, [userMenu]);

  useEffect(() => {
    if (menus.length !== 0 && ulRef.current.length !== 0) {
      const heightArr = ulRef.current.map((item) => {
        const offsetHeight = item !== null ? item.offsetHeight : 0;
        // 如果高度高於250 就設定為250
        // return offsetHeight > 250 ? 250 : offsetHeight;
        return offsetHeight;
      });
      setBoxHeight(heightArr);
    }
  }, [menus.length]);

  useEffect(() => {
    const path = pathname.replace(APP_PATH, "");
    const findMenu = menus.find((item) => path.includes(item.pathUrl));
    if (findMenu && menus.length !== 0 && boxHeight.length !== 0) {
      const findSubMenu = findMenu?.menus?.find(
        (item) => item.pathUrl === path
      );
      if (findSubMenu) {
        handleClick(findMenu, findSubMenu)();
      }
    }
  }, [pathname, menus.length, boxHeight.length]);

  return (
    <div
      className="left-side-menu"
      {...(clientWidth < 767 && {
        style: {
          opacity: !menuClose ? 0 : 1,
          transition: "opacity .35s ease",
          zIndex: !menuClose ? -1 : 100,
        },
      })}
    >
      <div className="logo-box">
        <a className="logo logo-light text-center">
          <span className="logo-sm">
            <img src="images/logo.svg" alt="" height="36" />
          </span>
        </a>
      </div>

      <div className="h-100" data-simplebar>
        <div id="sidebar-menu">
          <ul id="side-menu">
            {menus.map((item, idx) => {
              return (
                <li
                  key={item.name}
                  style={{
                    backgroundColor: item.subActive
                      ? "var(--fh-menu-active)"
                      : item.active
                      ? "var(--fh-menu-active)"
                      : "",
                  }}
                >
                  <a
                    className={classNames(
                      "collapsed",
                      item.active ? "active" : "",
                      item.menus?.length === 0 ? "noChildren" : ""
                    )}
                    onClick={handleToggle(item)}
                  >
                    <i className={item.icon ?? "icon-list-ul"}></i>
                    <span> {item.name} </span>
                    <span
                      className="menu-arrow"
                      style={{
                        transform: item.active
                          ? "rotate(90deg)"
                          : "rotate(0deg)",
                      }}
                    ></span>
                  </a>

                  {item.menus?.length !== 0 && (
                    <div
                      className={classNames("collapse show")}
                      style={{
                        transition:
                          clientWidth < 767
                            ? "height .2s ease"
                            : "height .35s ease",
                        overflow:
                          clientWidth < 767 && !item.toggle
                            ? "hidden"
                            : clientWidth < 767 && item.toggle
                            ? "unset"
                            : !menuClose
                            ? "hidden"
                            : "unset",
                        height:
                          clientWidth < 767 && !item.toggle
                            ? 0
                            : clientWidth < 767 && item.toggle
                            ? boxHeight[idx] + "px"
                            : item.toggle
                            ? boxHeight[idx] + "px"
                            : 0,
                      }}
                    >
                      <ul
                        className="nav-second-level"
                        ref={(ul) =>
                          (ulRef.current[idx] = ul as HTMLUListElement)
                        }
                      >
                        {item.menus?.map((el) => {
                          const to = `${APP_PATH}${el.pathUrl}`;
                          return (
                            <li
                              key={el.name}
                              className={el.active ? "menuitem-active" : ""}
                              onClick={handleClick(item, el)}
                            >
                              <Link
                                to={to}
                                className={el.active ? "active" : ""}
                              >
                                {el.name}
                              </Link>
                            </li>
                          );
                        })}
                      </ul>
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
        </div>

        <div className="clearfix"></div>
      </div>
    </div>
  );
};

export default SideMenu;
