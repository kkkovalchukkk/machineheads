import { call, put, takeEvery, all } from "redux-saga/effects";

import {
  getPosts,
  setPosts,
  setPostsCurrentPage,
  setPostsError,
  setPostsLoading,
  setPostsPerPage,
  setPostsTotalCount,
  setPostsTotalPages,
} from "./actions";

import { GET_POSTS } from "./constants";

import postsApi from "../../../api/postsApi";

function* getPostsHandler(action: ReturnType<typeof getPosts>): Generator {
  yield setPostsLoading(true);
  const page = action.payload;

  try {
    const response = yield call(postsApi.getPosts, page);

    const currentPage = Number(response.headers["x-pagination-current-page"]);
    const totalPages = Number(response.headers["x-pagination-page-count"]);
    const perPage = Number(response.headers["x-pagination-per-page"]);
    const totalCount = Number(response.headers["x-pagination-total-count"]);

    yield put(setPosts(response.data));
    yield put(setPostsCurrentPage(currentPage));
    yield put(setPostsTotalPages(totalPages));
    yield put(setPostsPerPage(perPage));
    yield put(setPostsTotalCount(totalCount));
  } catch (error) {
    yield put(setPostsError(true));
  } finally {
    yield put(setPostsLoading(false));
  }
}

export function* postsSaga() {
  yield all([takeEvery(GET_POSTS, getPostsHandler)]);
}
