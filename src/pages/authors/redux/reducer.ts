import {
  SET_AUTHORS,
  SET_AUTHORS_ERROR,
  SET_AUTHORS_LOADING,
} from "./constants";
import type { AuthorsState } from "./types";

const initialState: AuthorsState = {
  loading: false,
  authors: [],
  error: false,
};

export default function authorsReducer(
  state: AuthorsState = initialState,
  action: any
) {
  switch (action.type) {
    case SET_AUTHORS:
      return { ...state, authors: action.payload };

    case SET_AUTHORS_ERROR:
      return { ...state, error: action.payload };

    case SET_AUTHORS_LOADING:
      return { ...state, loading: action.payload };

    default:
      return state;
  }
}
