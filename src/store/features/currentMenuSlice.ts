import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import { type RootState } from "store";

const initialState = "home";

const currentMenuSlice = createSlice({
  name: "currentMenu",
  initialState,
  reducers: {
    setCurrentMenu: (_, action: PayloadAction<string>) => action.payload,
  },
});

export const { setCurrentMenu } = currentMenuSlice.actions;
export const selectCurrentMenu = (state: RootState): string =>
  state.currentMenu;

/** 當前頁面之選單 */
const currentMenuReducer = currentMenuSlice.reducer;
export default currentMenuReducer;
