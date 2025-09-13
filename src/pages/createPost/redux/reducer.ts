import { CREATE_POST_ERROR, CREATE_POST_LOADING } from "./constants";
import type { CreatePostState } from "./types";

const initialState: CreatePostState = {
  loading: false,
  error: false,
};

export default function createPostReducer(
  state: CreatePostState = initialState,
  action: any
) {
  switch (action.type) {
    case CREATE_POST_LOADING:
      return { ...state, loading: action.payload };

    case CREATE_POST_ERROR:
      return { ...state, error: action.payload };

    default:
      return state;
  }
}
