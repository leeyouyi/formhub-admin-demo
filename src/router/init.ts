import { APP_PATH } from "config";

export interface Irouter {
  path: string;
  element: JSX.Element;
}

export const Erouter = {
  /** 登入頁 */
  登入: "/login",
  layout: `${APP_PATH}/*`,
} as const;
