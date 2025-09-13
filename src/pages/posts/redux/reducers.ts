import {
  SET_POSTS,
  SET_POSTS_CURRENT_PAGE,
  SET_POSTS_ERROR,
  SET_POSTS_LOADING,
  SET_POSTS_PER_PAGE,
  SET_POSTS_TOTAL_COUNT,
  SET_POSTS_TOTAL_PAGES,
} from "./constants";
import type { PostsState } from "./types";

const initialState: PostsState = {
  posts: [],
  loading: false,
  error: false,
  currentPage: 1,
  totalPages: 1,
  perPage: 10,
  totalCount: 0,
};

export default function postsReducer(
  state: PostsState = initialState,
  action: any
) {
  switch (action.type) {
    case SET_POSTS_LOADING:
      return { ...state, loading: action.payload };

    case SET_POSTS_ERROR:
      return { ...state, error: action.payload };

    case SET_POSTS:
      return { ...state, posts: action.payload };

    case SET_POSTS_CURRENT_PAGE:
      return { ...state, currentPage: action.payload };

    case SET_POSTS_TOTAL_PAGES:
      return { ...state, totalPages: action.payload };

    case SET_POSTS_PER_PAGE:
      return { ...state, perPage: action.payload };

    case SET_POSTS_TOTAL_COUNT:
      return { ...state, totalCount: action.payload };

    default:
      return state;
  }
}
