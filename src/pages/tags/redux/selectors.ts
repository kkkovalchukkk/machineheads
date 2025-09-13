import { createSelector } from "reselect";
import type { RootState } from "../../../store";
import type { TagsState } from "./types";

export const selectTagsStore = (store: RootState): TagsState => store.tags;
export const selectTagsData = createSelector(
  [selectTagsStore],
  (tagsStore) => tagsStore.tags
);
