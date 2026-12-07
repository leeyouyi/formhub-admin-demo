import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import { ImsgDialog } from "components/Dialog/MsgDialog";
import { initMsgObj } from "consts";
import { type RootState } from "store";

/** 使用者資訊 */
// export interface IrtnMsg {
//   message: string;
//   apiSuccess: boolean;
//   id: string;
//   status: string;
//   title: string;
// }

export const initrRtnMsg: ImsgDialog = initMsgObj;

const rtnMsgSlice = createSlice({
  name: "userInfo",
  initialState: initrRtnMsg,
  reducers: {
    setRtnMsg: (_state, action: PayloadAction<ImsgDialog>) => {
      return action.payload;
    },
    // updateRtnMsg: (state, action: PayloadAction<ImsgDialog>) => ({
    //   ...state,
    //   value: action.payload,
    // }),
  },
});

export const { setRtnMsg } = rtnMsgSlice.actions;
export const selectRtnMsg = (state: RootState): ImsgDialog => state.rtnMsg;

/** 使用者資訊 */
const rtnMsgReducer = rtnMsgSlice.reducer;
export default rtnMsgReducer;
