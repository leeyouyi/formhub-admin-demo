// 加上這一行才會吃到 import.meta.env.BASE_URL

/// <reference types="vite/client" />

export const APP_PATH = "/app";
export const HOME_PATH = "";
/** 測試環境(test) */
export const IS_TEST_MODE = import.meta.env.MODE === "test";
/** 開發環境 */
// export const IS_DEV_MODE = import.meta.env.MODE === 'development';
/** 正式環境 */
export const IS_PROD_MODE = import.meta.env.MODE === "production";
/** 驗證(R_UAT) */
export const IS_UAT_MODE = import.meta.env.MODE === "uat";

export const MODE_NAME = import.meta.env.MODE;

export const HOST_API = import.meta.env.VITE_API_URL;

/** 是否使用瀏覽器內 mock 後端（預設開啟，Demo 站不需要任何伺服器） */
export const USE_MOCK = import.meta.env.VITE_USE_MOCK !== "false";

export const APP_VERSION = import.meta.env.VITE_APP_VERSION ?? "demo";

/** Demo 站名稱 */
export const APP_NAME = "FormHub 表單管理平台";
/** Demo 帳號 */
export const DEMO_ACCOUNT = { loginId: "demo", secret: "Demo@1234" };
