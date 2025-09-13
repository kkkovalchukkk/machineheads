import { createSelector } from "reselect";

import type { RootState } from "../../../store";
import type { PostsState } from "./types";

export const selectPostsStore = (state: RootState): PostsState => state.posts;

export const selectPostsData = createSelector(
  [selectPostsStore],
  (postsStore) => postsStore.posts
);
