import { Options } from "api/login/type";
import { FieldPath, Path, UseFormReturn } from "react-hook-form";

export enum Emaster {
  agencyCode = "agencyCode",
  loginId = "loginId",
  secret = "secret",
  captchaCode = "captchaCode",
  encryptedCaptchaCode = "encryptedCaptchaCode",
}

export interface Imaster {
  [Emaster.agencyCode]: string;
  [Emaster.loginId]: string;
  [Emaster.secret]: string;
  [Emaster.captchaCode]: string;
  [Emaster.encryptedCaptchaCode]: string;
}

export const useInitMaster = (): Imaster => ({
  [Emaster.agencyCode]: "",
  [Emaster.loginId]: "",
  [Emaster.secret]: "",
  [Emaster.captchaCode]: "",
  [Emaster.encryptedCaptchaCode]: "",
});

export const nameMaster = (field: Path<typeof Emaster>): FieldPath<LoginForm> =>
  `master.${field}`;

export interface QuerySectionProps {
  formReturn: UseFormReturn<LoginForm>;
}

export interface LoginForm {
  master: Imaster;
  agencyOptions: Options[];
  encryptedCaptchaCode: string;
}
