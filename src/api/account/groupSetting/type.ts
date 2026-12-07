import { Ioption } from "api/common";

export interface GroupTree {
  id: string;
  name: string;
  parentId: string;
  depth: number;
  sortSeq: number;
  status: string;
  children: GroupTree[];
  click: boolean;
  toggle: boolean;
}

export interface GroupSettingPayload {
  manageTypeOptions: Ioption[];
  groupTree: GroupTree;
}

export interface GroupSettingAddReq {
  parentId: string;
  depth: number;
  sortSeq: number;
}

export interface GroupSettingAddRes {
  id: string;
}

export interface GroupSettingDeleteReq {
  id: string;
}

export interface GroupSettingOneReq {
  id: string;
}

export interface GroupSettingOneRes {
  id: string;
  name: string;
  manageType: string;
  groupTrees: GroupTree[];
  editable: boolean;
  authorizationIds: string[];
}

export interface GroupSettingSaveReq {
  id: string;
  name: string;
  manageType: string;
  authorizationIds: string[];
}
