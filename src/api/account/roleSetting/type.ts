/** 使用者密碼原則設定預載 */
export interface PasswordPoliciesPayload {
  accountLockThreshold: number;
  enableAlphanumeric: string;
  enableCaseSensitive: string;
  enableSpecialChar: string;
  lastModifiedAt: string;
  lastModifiedUser: string;
  secretMinChangeDays: number;
  secretMinLength: number;
  secretReuseLimit: number;
  secretValidDays: number;
}

/** 使用者密碼原則設定儲存 */
export interface PasswordPoliciesReq {
  accountLockThreshold: number;
  enableAlphanumeric: string;
  enableCaseSensitive: string;
  enableSpecialChar: string;
  secretMinChangeDays: number;
  secretMinLength: number;
  secretReuseLimit: number;
  secretValidDays: number;
}

/** 使用者密碼原則設定歷程記錄 */
export interface PasswordPoliciesLogs {
  id: string;
  no: number;
  agencyCode: string;
  agencyName: string;
  unitCode: string;
  unitName: string;
  lastModifiedUserLoginId: string;
  lastModifiedUser: string;
  lastModifiedAt: string;
}

/** 使用者密碼原則設定歷程記錄單筆 */
export interface PasswordPoliciesIdReq {
  id: string;
}

/** 使用者密碼原則設定歷程記錄單筆 */
export interface PasswordPoliciesIdRes {
  secretMinLength: number;
  secretValidDays: number;
  enableAlphanumeric: string;
  enableCaseSensitive: string;
  enableSpecialChar: string;
  secretMinChangeDays: number;
  secretReuseLimit: number;
  accountLockThreshold: number;
  agencyCode: string;
  agencyName: string;
  unitCode: string;
  unitName: string;
  lastModifiedUserLoginId: string;
  lastModifiedUser: string;
  lastModifiedAt: string;
}
