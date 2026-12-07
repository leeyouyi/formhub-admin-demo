import { UseFormReturn } from "react-hook-form";
import { RoleSettingForm } from "../../init";

export const options1 = [
  {
    value: "Y",
    label: "啟用",
  },
  {
    value: "N",
    label: "關閉",
  },
];

export enum Emaster {
  secretMinLength = "secretMinLength",
  secretValidDays = "secretValidDays",
  enableAlphanumeric = "enableAlphanumeric",
  enableCaseSensitive = "enableCaseSensitive",
  enableSpecialChar = "enableSpecialChar",
  secretMinChangeDays = "secretMinChangeDays",
  secretReuseLimit = "secretReuseLimit",
  accountLockThreshold = "accountLockThreshold",
  lastModifiedUser = "lastModifiedUser",
  lastModifiedAt = "lastModifiedAt",
}

export interface Imaster {
  [Emaster.secretMinLength]: string;
  [Emaster.secretValidDays]: string;
  [Emaster.enableAlphanumeric]: string;
  [Emaster.enableCaseSensitive]: string;
  [Emaster.enableSpecialChar]: string;
  [Emaster.secretMinChangeDays]: string;
  [Emaster.secretReuseLimit]: string;
  [Emaster.accountLockThreshold]: string;
  [Emaster.lastModifiedUser]: string;
  [Emaster.lastModifiedAt]: string;
}

export const useInitMaster = (): Imaster => ({
  [Emaster.secretMinLength]: "",
  [Emaster.secretValidDays]: "",
  [Emaster.enableAlphanumeric]: "1",
  [Emaster.enableCaseSensitive]: "1",
  [Emaster.enableSpecialChar]: "1",
  [Emaster.secretMinChangeDays]: "",
  [Emaster.secretReuseLimit]: "",
  [Emaster.accountLockThreshold]: "",
  [Emaster.lastModifiedUser]: "",
  [Emaster.lastModifiedAt]: "",
});

export interface SettingPageProps {
  formReturn: UseFormReturn<RoleSettingForm>;
}
