import {
  GET_TAGS,
  SET_TAGS,
  SET_TAGS_ERROR,
  SET_TAGS_LOADING,
} from "./constants";
import type { Tag } from "./types";

export function getTags() {
  return {
    type: GET_TAGS,
  };
}

export function setTags(payload: Tag[]) {
  return {
    type: SET_TAGS,
    payload,
  };
}

export function setTagsLoading(payload: boolean) {
  return {
    type: SET_TAGS_LOADING,
    payload,
  };
}

export function setTagsError(payload: boolean) {
  return {
    type: SET_TAGS_ERROR,
    payload,
  };
}

export type TagsActions =
  | ReturnType<typeof setTags>
  | ReturnType<typeof setTagsLoading>
  | ReturnType<typeof setTagsLoading>;
