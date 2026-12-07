import classNames from "classnames";
import { APP_PATH } from "config";
import { Imenu } from "Layout/SideMenu/init";
import { useEffect, useMemo, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { selectBreadcrumbList } from "store/features/breadcrumbListSlice";
import { selectUserMenu } from "store/features/userMenuSlice";
import { useAppSelector } from "store/hooks";

const Breadcrumb = () => {
  const location = useLocation();
  const { pathname: pathString } = location;
  const pathname = pathString.replace(APP_PATH, "");
  const userMenu = useAppSelector(selectUserMenu);
  const breadcrumbList = useAppSelector(selectBreadcrumbList);

  const [currentMenu, setCurrentMenu] = useState<Imenu[]>([]);

  useEffect(() => {
    const pathArr = pathname.split("/");
    const menu = userMenu.find(
      (item) => item.pathUrl.replace("/", "") === pathArr[1]
    );
    if (menu) {
      setCurrentMenu([menu]);
    }
  }, [pathname, userMenu]);

  const menuMemo = useMemo(() => {
    const arr = ["首頁"];
    if (currentMenu.length !== 0) {
      arr.push(currentMenu[0].name);
      const sub = currentMenu[0].menus?.find(
        (item) => item.pathUrl !== "" && pathname === item.pathUrl
      );
      if (sub) {
        arr.push(sub.name);
        if (sub.menus?.length !== 0) {
          const subMenu = sub.menus?.find((item) => item.pathUrl === pathname);
          if (subMenu) {
            arr.push(subMenu.name);
          }
        }
      }
    }
    return [...arr, ...breadcrumbList];
  }, [currentMenu, pathname, breadcrumbList]);

  return (
    <div className="page-title-right">
      <ol className="breadcrumb m-0">
        {menuMemo.map((item, index) => {
          return (
            <li
              key={item}
              className={classNames(
                "breadcrumb-item",
                index === menuMemo.length - 1 ? "active" : ""
              )}
            >
              {index === 0 && (
                <Link to="/home">
                  <i className={"icon-house me-1"}></i>
                  {item}
                </Link>
              )}
              {index !== 0 && item}
            </li>
          );
        })}
      </ol>
    </div>
  );
};
export default Breadcrumb;
