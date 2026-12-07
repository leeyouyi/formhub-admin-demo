import { lazy } from "react";
import { RouteProps } from "react-router-dom";

const Maintain = lazy(async () => await import("page/Account/Maintain"));
const RoleSetting = lazy(async () => await import("page/Account/RoleSetting"));
const GroupSetting = lazy(
  async () => await import("page/Account/GroupSetting")
);

const path = "/account";
export enum EaccountRoute {
  使用者帳號維護 = `${path}/maintain`,
  使用者帳號密碼原則設定 = `${path}/roleSetting`,
  權限功能群組設定 = `${path}/groupSetting`,
}

/** 帳號權限 router */
const accountRoute: RouteProps[] = [
  { path: EaccountRoute.使用者帳號維護, element: <Maintain /> },
  { path: EaccountRoute.使用者帳號密碼原則設定, element: <RoleSetting /> },
  { path: EaccountRoute.權限功能群組設定, element: <GroupSetting /> },
];
export default accountRoute;
