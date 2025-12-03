import type { CaseReducer, PayloadAction } from "@reduxjs/toolkit";
import { createSlice } from "@reduxjs/toolkit";
import type { IUser, UserState } from "./types";
import { AppDispatch } from "@/store";

const initialState: UserState = {
  isLoggedIn: false,
  user: null,
};

const setLoginCaseReducer: CaseReducer<UserState, PayloadAction<IUser>> = (
  state,
  action
) => {
  if (!action.payload) {
    return state;
  }
  const user = action.payload;
  return { user, isLoggedIn: true };
};

const setLogoutCaseReducer: CaseReducer<UserState> = () => {
  return { user: null, isLoggedIn: false };
};

const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    setLoginState: setLoginCaseReducer,
    setLogoutState: setLogoutCaseReducer,
  },
});

export const logoutThunk = () => (dispatch: AppDispatch) => {
  dispatch(setLogoutState());
};

export const { setLoginState, setLogoutState } = userSlice.actions;
export default userSlice.reducer;
