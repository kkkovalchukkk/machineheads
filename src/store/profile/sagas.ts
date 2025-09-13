import { all, put, call, takeEvery } from "redux-saga/effects";
import { setProfile, setProfileError, setProfileLoading } from "./actions";
import profileApi from "../../api/profileApi";
import { GET_PROFILE } from "./constants";

function* getProfileHandler(): Generator {
  yield put(setProfileLoading(true));

  try {
    const response = yield call(profileApi.getProfile);

    yield put(setProfile(response.data));
  } catch (error) {
    yield put(setProfileError(true));
  } finally {
    yield put(setProfileLoading(false));
  }
}

export function* profileSaga() {
  yield all([takeEvery(GET_PROFILE, getProfileHandler)]);
}
