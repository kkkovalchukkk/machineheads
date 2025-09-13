import {
  GET_POSTS,
  SET_POSTS,
  SET_POSTS_CURRENT_PAGE,
  SET_POSTS_ERROR,
  SET_POSTS_LOADING,
  SET_POSTS_PER_PAGE,
  SET_POSTS_TOTAL_COUNT,
  SET_POSTS_TOTAL_PAGES,
} from "./constants";
import type { Post } from "./types";

export function getPosts(payload: number) {
  return {
    type: GET_POSTS,
    payload,
  };
}

export function setPostsLoading(payload: boolean) {
  return {
    type: SET_POSTS_LOADING,
    payload,
  };
}

export function setPostsError(payload: boolean) {
  return {
    type: SET_POSTS_ERROR,
    payload,
  };
}

export function setPosts(payload: Post[]) {
  return {
    type: SET_POSTS,
    payload,
  };
}

export function setPostsCurrentPage(payload: number) {
  return {
    type: SET_POSTS_CURRENT_PAGE,
    payload,
  };
}

export function setPostsTotalPages(payload: number) {
  return {
    type: SET_POSTS_TOTAL_PAGES,
    payload,
  };
}

export function setPostsPerPage(payload: number) {
  return {
    type: SET_POSTS_PER_PAGE,
    payload,
  };
}

export function setPostsTotalCount(payload: number) {
  return {
    type: SET_POSTS_TOTAL_COUNT,
    payload,
  };
}
