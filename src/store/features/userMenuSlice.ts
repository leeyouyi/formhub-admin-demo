import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import { type RootState } from "store";

/** 使用者選單 */
export interface IuserMenu {
  /** 功能路徑 */
  pathUrl: string;
  /** 功能名稱 */
  name: string;
  /** 子選單功能 */
  menus: IuserMenu[];
  /** iconName */
  icon?: string;
}

export const initUserMenu: IuserMenu = {
  pathUrl: "",
  name: "",
  menus: [],
  icon: "",
};

const initialState: IuserMenu[] = [];

const userMenuSlice = createSlice({
  name: "userMenu",
  initialState,
  reducers: {
    setUserMenu: (_, action: PayloadAction<IuserMenu[]>) => action.payload,
  },
});

export const { setUserMenu } = userMenuSlice.actions;
export const selectUserMenu = (state: RootState): IuserMenu[] => state.userMenu;

/** 使用者選單 */
const userMenuReducer = userMenuSlice.reducer;
export default userMenuReducer;
