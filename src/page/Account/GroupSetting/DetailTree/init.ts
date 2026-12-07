import { UseFormReturn } from "react-hook-form";
import { GroupSettingForm, IGroupData } from "../init";

export enum ErowDetail {
  id = "id",
  name = "name",
  manageType = "manageType",
  groupTrees = "groupTrees",
  editable = "editable",
  authorizationIds = "authorizationIds",
}

export interface IrowDetail {
  [ErowDetail.id]: string;
  [ErowDetail.name]: string;
  [ErowDetail.manageType]: string;
  [ErowDetail.groupTrees]: IGroupData[];
  [ErowDetail.editable]: boolean;
  [ErowDetail.authorizationIds]: string[];
}

export const useInitRowDetail = () => ({
  [ErowDetail.id]: "",
  [ErowDetail.name]: "",
  [ErowDetail.manageType]: "",
  [ErowDetail.groupTrees]: [],
  [ErowDetail.editable]: false,
  [ErowDetail.authorizationIds]: [],
});

export interface DetailTreeProps {
  formReturn: UseFormReturn<GroupSettingForm>;
  onChecked: (data: IGroupData[]) => void;
}
