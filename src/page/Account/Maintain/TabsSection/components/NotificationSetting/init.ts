import { MaintainForm } from "page/Account/Maintain/init";
import { UseFormReturn } from "react-hook-form";

export interface NotificationSettingForm {
  notificationTypes: string[];
  bankCodes: string[];
}

export interface NotificationSettingProps {
  formReturn: UseFormReturn<MaintainForm>;
}
