import { createSlice } from '@reduxjs/toolkit';
import { type RootState } from 'store';

// Define a type for the slice state
type ImenuClose = boolean;

const initialState: ImenuClose = false;
const menuCloseSlice = createSlice({
  name: 'menuClose',
  initialState,
  reducers: {
    // 開關切換
    doMenuClose: (state) => !state,
  },
});

export const { doMenuClose } = menuCloseSlice.actions;
export const selectMenuClose = (state: RootState): ImenuClose =>
  state.menuClose;

const menuCloseReducer = menuCloseSlice.reducer;
export default menuCloseReducer;
