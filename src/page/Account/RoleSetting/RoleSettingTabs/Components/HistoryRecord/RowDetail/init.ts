import { PasswordPoliciesIdRes } from "api/account/roleSetting/type";

export interface IrowDetail
  extends Omit<
    PasswordPoliciesIdRes,
    | "secretMinLength"
    | "secretValidDays"
    | "secretMinChangeDays"
    | "secretReuseLimit"
    | "accountLockThreshold"
  > {
  secretMinLength: string;
  secretValidDays: string;
  secretMinChangeDays: string;
  secretReuseLimit: string;
  accountLockThreshold: string;
}

export const useInitRowDetail = (): IrowDetail => ({
  secretMinLength: "",
  secretValidDays: "",
  enableAlphanumeric: "",
  enableCaseSensitive: "",
  enableSpecialChar: "",
  secretMinChangeDays: "",
  secretReuseLimit: "",
  accountLockThreshold: "",
  agencyCode: "",
  agencyName: "",
  unitCode: "",
  unitName: "",
  lastModifiedUserLoginId: "",
  lastModifiedUser: "",
  lastModifiedAt: "",
});

export interface RowDetailProps {
  rowData: IrowDetail;
}
