import {
  GroupSettingOneRes,
  GroupSettingPayload,
  GroupTree,
} from "api/account/groupSetting/type";
import { Imaster } from "./QuerySection/init";

/** 權限樹的系統根節點 id */
export const APP_ROOT_ID = "DEMO";

export interface GroupSettingForm {
  master: Imaster;
  rowDetail: GroupSettingOneRes;
  payload: GroupSettingPayload;
  showRight: boolean;
}

export interface IGroupData extends GroupTree {
  id: string;
  name: string;
  toggle: boolean;
  click: boolean;
  children: IGroupData[];
}

export const findItemToggle = (item: IGroupData, id: string) => {
  if (item.id === id) {
    return { ...item, toggle: !item.toggle };
  } else {
    const children: IGroupData[] = item.children.map((child: IGroupData) => {
      return findItemToggle(child, id);
    });
    return {
      ...item,
      children: children,
    };
  }
};

export const clickToFlase = (item: IGroupData) => {
  const children: IGroupData[] = item.children.map((child: IGroupData) => {
    return clickToFlase(child);
  });
  return { ...item, click: false, children };
};

export const findItemClick = (item: IGroupData, id: string) => {
  const children: IGroupData[] = item.children.map((child: IGroupData) => {
    return findItemClick(child, id);
  });
  if (item.id !== id) {
    return { ...item, click: false, children: children };
  }
  return { ...item, click: true };
};

const parentMap = (item: IGroupData, children: IGroupData[]): IGroupData => {
  const YArray = children.filter((child: IGroupData) => {
    return child.status === "Y";
  });
  const MArray = children.filter((child: IGroupData) => {
    return child.status === "M";
  });
  const NArray = children.filter((child: IGroupData) => {
    return child.status === "N";
  });
  const childrenAllCheck = YArray.length === item.children.length;
  const childrenAllUnCheck = NArray.length === item.children.length;
  const isClick = YArray.length !== 0 || MArray.length !== 0;
  return {
    ...item,
    click: isClick,
    children: children,
    status: childrenAllCheck ? "Y" : childrenAllUnCheck ? "N" : "M",
  };
};

export const findItemCheck = (
  item: IGroupData,
  id: string,
  click: boolean, //false = check, true = uncheck
  parent?: string
) => {
  const children: IGroupData[] = item.children.map((child: IGroupData) => {
    return findItemCheck(child, id, click, parent);
  });
  // check self
  if (item.id === id) {
    return {
      ...item,
      click: !item.click,
      children: children,
      status: !click ? "Y" : "N",
    };
  }

  if (id[0] === item.id) {
    return parentMap(item, children);
  }

  // parent check
  if (item.id.slice(0, id.length) === id) {
    return { ...item, click: !click, children };
  }

  // 祖先節點：功能 id 以路徑表示層級（/menu/page:action），子節點變動時重算勾選狀態
  if (item.id === APP_ROOT_ID ? id.startsWith("/") : id.startsWith(item.id)) {
    return parentMap(item, children);
  }

  // children check
  if (item.id === parent) {
    return parentMap(item, children);
  }
  // 點選系統根節點：全選／全不選
  if (id === APP_ROOT_ID && item.id.startsWith("/")) {
    return { ...item, click: !click, children, status: !click ? "Y" : "N" };
  }

  return { ...item, children };
};

export const mapChildren = (
  children: GroupTree[],
  id?: string
): IGroupData[] => {
  return children.map((child) => {
    const subChildren = mapChildren(child.children);
    return {
      ...child,
      toggle: true,
      click: child.status === "Y" || child.status === "M",
      children: subChildren,
      parentId: child.parentId ?? id,
    };
  });
};
