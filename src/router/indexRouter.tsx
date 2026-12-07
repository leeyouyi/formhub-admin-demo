import { RouteProps } from "react-router-dom";
import Layout from "Layout";
import Login from "page/Login";
import { Erouter } from "./init";

/** 登入前的 router */
export const indexRouter: RouteProps[] = [
  { path: Erouter.登入, element: <Login /> },
  { path: Erouter.layout, element: <Layout /> },
];
