import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { type RootState } from "store";

// Define a type for the slice state
type IclientWidth = number;

const initialState: IclientWidth = document.body.clientWidth;
const clientWidthSlice = createSlice({
  name: "clientWidth",
  initialState,
  reducers: {
    setClientWidth: (_, action: PayloadAction<IclientWidth>) => {
      return action.payload;
    },
  },
});

export const { setClientWidth } = clientWidthSlice.actions;
export const selectClientWidth = (state: RootState): IclientWidth =>
  state.clientWidth;

const clientWidthReducer = clientWidthSlice.reducer;
export default clientWidthReducer;
