import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import { type RootState } from "store";

const initialState: string[] = [];

const breadcrumbListSlice = createSlice({
  name: "breadcrumbList",
  initialState,
  reducers: {
    setBreadcrumbList: (_, action: PayloadAction<string[]>) => action.payload,
  },
});

export const { setBreadcrumbList } = breadcrumbListSlice.actions;
export const selectBreadcrumbList = (state: RootState): string[] =>
  state.breadcrumbList;

/** 麵包屑清單 */
const breadcrumbListReducer = breadcrumbListSlice.reducer;
export default breadcrumbListReducer;
