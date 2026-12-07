import { configureStore } from "@reduxjs/toolkit";

import loadingCountReducer from "./features/loadingCountSlice";
import loginReducer from "./features/loginSlice";
import menuCloseReducer from "./features/menuCloseSlice";
import userInfoReducer from "./features/userInfoSlice";
import userMenuReducer from "./features/userMenuSlice";
import breadcrumbListReducer from "./features/breadcrumbListSlice";
import currentMenuReducer from "./features/currentMenuSlice";
import rtnMsgReducer from "./features/rtnMsgSlice";
import clientWidthReducer from "./features/clientWidthSlice";
import contentClickReducer from "./features/contentClickSlice";

const store = configureStore({
  reducer: {
    loadingCount: loadingCountReducer,
    login: loginReducer,
    userInfo: userInfoReducer,
    userMenu: userMenuReducer,
    menuClose: menuCloseReducer,
    breadcrumbList: breadcrumbListReducer,
    currentMenu: currentMenuReducer,
    rtnMsg: rtnMsgReducer,
    clientWidth: clientWidthReducer,
    contentClick: contentClickReducer,
  },
});

export default store;

// Infer the `RootState` and `AppDispatch` types from the store itself
export type RootState = ReturnType<typeof store.getState>;
// Inferred type: {posts: PostsState, comments: CommentsState, users: UsersState}
export type AppDispatch = typeof store.dispatch;
