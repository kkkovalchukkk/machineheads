import { call, put, all, takeEvery } from "redux-saga/effects";
import { setTags, setTagsError, setTagsLoading } from "./actions";
import tagsApi from "../../../api/tagsApi";
import { GET_TAGS } from "./constants";

function* getTagsHandler(): Generator {
  yield put(setTagsLoading(true));

  try {
    const response = yield call(tagsApi.getTags);

    yield put(setTags(response.data));
  } catch (error) {
    yield put(setTagsError(true));
  } finally {
    yield put(setTagsLoading(false));
  }
}

export function* tagsSaga() {
  yield all([takeEvery(GET_TAGS, getTagsHandler)]);
}

