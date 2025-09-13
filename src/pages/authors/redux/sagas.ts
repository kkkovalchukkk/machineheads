import { call, put, all, takeEvery } from "redux-saga/effects";
import { setAuthors, setAuthorsError, setAuthorsLoading } from "./actions";
import authorsApi from "../../../api/authorsApi";
import { GET_AUTHORS } from "./constants";

function* getAuthorsHandler(): Generator {
  yield put(setAuthorsLoading(true));

  try {
    const response = yield call(authorsApi.getAuthors);
    yield put(setAuthors(response.data));
  } catch (error) {
    yield put(setAuthorsError(true));
  } finally {
    yield put(setAuthorsLoading(false));
  }
}

export function* authorsSaga() {
  yield all([takeEvery(GET_AUTHORS, getAuthorsHandler)]);
}
