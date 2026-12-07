export interface Options {
  label: string;
  value: string;
}
export interface LoginPayload {
  agencyOptions: Options[];
}

export interface LoginIsAlive {
  alive: boolean;
}

export interface LoginCaptchaCode {
  encryptedCaptchaCode: string;
}
export interface LoginCaptchaReq {
  enc: string;
}

export interface LoginReq {
  agencyCode: string;
  loginId: string;
  secret: string;
  captchaCode: string;
  encryptedCaptchaCode: string;
}

export interface AppsRes {
  appCodes: string[];
  closeable: string;
  isChangeSecret: string;
  userId: string;
}
export interface LoginInfoReq {
  appCode: string;
}
export interface LoginInfoRes {
  id: string;
  loginId: string;
  name: string;
  menus: Menu[];
  loginAt: string;
}

export interface Menu {
  pathUrl: string;
  name: string;
  menus: Menu[];
}
