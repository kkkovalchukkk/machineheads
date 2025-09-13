import {
  CREATE_POST,
  CREATE_POST_ERROR,
  CREATE_POST_LOADING,
} from "./constants";

export function createPost(payload: any) {
  return {
    type: CREATE_POST,
    payload,
  };
}

export function setCreatePostLoading(payload: boolean) {
  return {
    type: CREATE_POST_LOADING,
    payload,
  };
}
export function setCreatePostError(payload: boolean) {
  return {
    type: CREATE_POST_ERROR,
    payload,
  };
}
