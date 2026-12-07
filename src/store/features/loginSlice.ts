import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { type RootState } from "store";

// Define a type for the slice state
type Ilogin = boolean;

const initialState: Ilogin = false;
const loginSlice = createSlice({
  name: "login",
  initialState,
  reducers: {
    doLogin: (_, action: PayloadAction<Ilogin>) => {
      return action.payload;
    },
  },
});

export const { doLogin } = loginSlice.actions;
export const selectLogin = (state: RootState): Ilogin => state.login;

const loginReducer = loginSlice.reducer;
export default loginReducer;
