import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import { type RootState } from "store";

/** 使用者資訊 */
export interface IuserInfo {
  /** UUID */
  id: string;
  /** 帳號 */
  loginId: string;
  /** 使用者姓名 */
  name: string;
  /** 最後登入時間 */
  loginAt: string;
}

export const initUserInfo: IuserInfo = {
  name: "",
  loginAt: "",
  id: "",
  loginId: "",
};

const userInfoSlice = createSlice({
  name: "userInfo",
  initialState: initUserInfo,
  reducers: {
    setUserInfo: (_, action: PayloadAction<IuserInfo>) => action.payload,
    updateUserInfo: (state, action: PayloadAction<IuserInfo>) => ({
      ...state,
      value: action.payload,
    }),
  },
});

export const { setUserInfo, updateUserInfo } = userInfoSlice.actions;
export const selectUserInfo = (state: RootState): IuserInfo => state.userInfo;

/** 使用者資訊 */
const userInfoReducer = userInfoSlice.reducer;
export default userInfoReducer;
