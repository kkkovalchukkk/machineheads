import { createSelector } from "reselect";
import type { SignInState } from "./types";
import type { RootState } from "../../../store";

export const selectSignInStore = (state: RootState): SignInState =>
  state.signIn;

export const selectSignInLoading = createSelector(
  [selectSignInStore],
  (state) => state.loading
);

export const selectSignInError = createSelector(
  [selectSignInStore],
  (state) => state.error
);

export const selectSignInAuthenticated = createSelector(
  [selectSignInStore],
  (state) => state.isAuthenticated
);
