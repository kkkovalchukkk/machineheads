import { createSelector } from "reselect";
import type { RootState } from "../../../store";
import type { AuthorsState } from "./types";

export const selectAuthorsStore = (store: RootState): AuthorsState =>
  store.authors;

export const selectAuthorsData = createSelector(
  [selectAuthorsStore],
  (authorsStore) => authorsStore.authors
);
