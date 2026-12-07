import { createSlice } from "@reduxjs/toolkit";
import { type RootState } from "store";

// Define a type for the slice state
type IcontentClick = number;

const initialState: IcontentClick = 0;
const contentClickSlice = createSlice({
  name: "contentClick",
  initialState,
  reducers: {
    // 開關切換
    doContentClick: (state) => (state += 1),
  },
});

export const { doContentClick } = contentClickSlice.actions;
export const selectContentClick = (state: RootState): IcontentClick =>
  state.contentClick;

const contentClickReducer = contentClickSlice.reducer;
export default contentClickReducer;
