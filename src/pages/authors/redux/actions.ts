import {
  GET_AUTHORS,
  SET_AUTHORS,
  SET_AUTHORS_ERROR,
  SET_AUTHORS_LOADING,
} from "./constants";
import type { Author } from "./types";

export function getAuthors() {
  return {
    type: GET_AUTHORS,
  };
}

export function setAuthors(payload: Author[]) {
  return {
    type: SET_AUTHORS,
    payload,
  };
}

export function setAuthorsLoading(payload: boolean) {
  return {
    type: SET_AUTHORS_LOADING,
    payload,
  };
}

export function setAuthorsError(payload: boolean) {
  return {
    type: SET_AUTHORS_ERROR,
    payload,
  };
}
