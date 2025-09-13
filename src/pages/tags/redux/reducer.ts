import type { TagsActions } from "./actions";
import { SET_TAGS, SET_TAGS_ERROR, SET_TAGS_LOADING } from "./constants";
import type { TagsState } from "./types";

const initialState: TagsState = {
  loading: false,
  error: false,
  tags: [],
};

export default function tagsReducer(
  state: TagsState = initialState,
  action: TagsActions
) {
  switch (action.type) {
    case SET_TAGS:
      return { ...state, tags: action.payload };

    case SET_TAGS_LOADING:
      return { ...state, loading: action.payload };

    case SET_TAGS_ERROR:
      return { ...state, error: action.payload };

    default:
      return state;
  }
}
