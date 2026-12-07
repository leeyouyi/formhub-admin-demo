import { HTMLAttributes } from "react";
import Header from "./Header";
import Footer from "./Footer";
import SideMenu from "./SideMenu";
import { useAppDispatch, useAppSelector } from "store/hooks";
import { selectMenuClose } from "store/features/menuCloseSlice";
import { Navigate, Route, Routes } from "react-router-dom";
import layoutRouter from "router/layoutRouter";
import { HOME_PATH } from "config";
import { selectRtnMsg, setRtnMsg } from "store/features/rtnMsgSlice";
import MsgDialog from "components/Dialog/MsgDialog";
import { initMsgObj } from "consts";
import { selectClientWidth } from "store/features/clientWidthSlice";
import { doContentClick } from "store/features/contentClickSlice";

const Layout = (props: HTMLAttributes<HTMLDivElement>) => {
  const menuClose = useAppSelector(selectMenuClose);
  const msgObj = useAppSelector(selectRtnMsg);
  const clientWidth = useAppSelector(selectClientWidth);
  const dispatch = useAppDispatch();
  const handleClose = () => {
    dispatch(setRtnMsg(initMsgObj));
  };

  return (
    <>
      <MsgDialog {...msgObj} onClose={handleClose} />
      <div
        {...(clientWidth > 767 &&
          menuClose && {
            "data-sidebar-size": "condensed",
            className: "sidebar-enable",
          })}
        {...(clientWidth < 767 &&
          menuClose && {
            className: "sidebar-enable",
          })}
        onClick={(e) => {
          e.stopPropagation();
          dispatch(doContentClick());
        }}
      >
        <div id="wrapper" {...props}>
          <Header />
          <SideMenu />
          <div className="content-page">
            <div className="content">
              <Routes>
                {layoutRouter.map((v) => {
                  return (
                    <Route key={v.path} path={v.path} element={v.element} />
                  );
                })}
                {/* APP_PATH 之後，未有相符位址時導址 */}
                <Route path="*" element={<Navigate to={HOME_PATH} />} />
              </Routes>

              <Footer />
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Layout;
