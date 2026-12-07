import { UseFormReturn } from "react-hook-form";
import { HistoryRecordForm } from "../init";
import { MaintainForm } from "page/Account/Maintain/init";

export interface HistoryDetailProps {
  formReturn: UseFormReturn<MaintainForm>;
  addFormReturn: UseFormReturn<HistoryRecordForm>;
}
