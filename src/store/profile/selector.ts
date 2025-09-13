import type { RootState } from "./../index";
import { createSelector } from "reselect";
import type { ProfileState } from "./types";

export const selectProfileStore = (store: RootState): ProfileState =>
  store.profile;

export const selectProfileData = createSelector(
  [selectProfileStore],
  (profileStore) => profileStore.profile
);
