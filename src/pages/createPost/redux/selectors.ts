import type { RootState } from "./../../../store/index";
import { createSelector } from "reselect";
import type { CreatePostState } from "./types";

export const selectCreatePostStore = (store: RootState): CreatePostState =>
  store.createPost;

export const selectCreatePostLoading = createSelector(
  [selectCreatePostStore],
  (createPostStore) => createPostStore.loading
);

export const selectCreatePostError = createSelector(
  [selectCreatePostStore],
  (createPostStore) => createPostStore.error
);
