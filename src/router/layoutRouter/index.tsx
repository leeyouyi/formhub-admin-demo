import { RouteProps } from "react-router-dom";
import accountRoute from "./accountRoute";
import { lazy } from "react";
import { HOME_PATH } from "config";
import systemRoute from "./systemRoute";
import showcaseRoute from "./showcaseRoute";

const Home = lazy(async () => await import("page/Home"));
const Version = lazy(async () => await import("page/Version"));

/** 登入後的 router */
const layoutRouter: RouteProps[] = [
  /** 首頁 */
  { path: HOME_PATH, element: <Home /> },
  { path: "/version", element: <Version /> },
  ...accountRoute,
  ...systemRoute,
  ...showcaseRoute,
];

export default layoutRouter;
