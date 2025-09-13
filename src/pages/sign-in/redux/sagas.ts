import { call, put, takeEvery, all } from "redux-saga/effects";
import { push } from "@lagunovsky/redux-react-router";
import Cookies from "js-cookie";

import {
  setSignInAuthenticated,
  setSignInError,
  setSignInLoading,
  signInRequest,
} from "./actions";
import { CHECK_AUTH, LOGOUT, SIGN_IN_REQUEST } from "./constants";
import signInApi from "../../../api/signInApi";
import { getProfile } from "../../../store/profile/actions";

function* signInRequestHandler(
  action: ReturnType<typeof signInRequest>
): Generator {
  const { email, password } = action.payload;

  const formData = new FormData();

  formData.set("email", email);
  formData.set("password", password);

  yield put(setSignInLoading(true));

  try {
    const response = yield call(signInApi.login, formData);

    Cookies.set("access_token", response.data.access_token, {
      expires: new Date(response.data.access_expired_at * 1000),
    });

    Cookies.set("refresh_token", response.data.refresh_token, {
      expires: new Date(response.data.refresh_expired_at * 1000),
    });

    yield put(setSignInAuthenticated(true));

    yield put(getProfile());
    yield put(push("/dashboard"));
  } catch (error) {
    yield put(setSignInError(true));
  } finally {
    yield put(setSignInLoading(false));
  }
}

function* checkAuthHandler(): Generator {
  try {
    const accessToken = Cookies.get("access_token");
    const refreshToken = Cookies.get("refresh_token");

    if (!accessToken || !refreshToken) {
      Cookies.remove("access_token");
      Cookies.remove("refresh_token");
      yield put(setSignInAuthenticated(false));
      return;
    } else {
      yield put(setSignInAuthenticated(true));
      yield put(getProfile());
    }
  } catch (error) {
    yield put(setSignInAuthenticated(false));
  }
}

function* logoutHandler(): Generator {
  Cookies.remove("access_token");
  Cookies.remove("refresh_token");
  yield put(setSignInAuthenticated(false));
  yield put(push("/sign-in"));
}

export function* signInSaga() {
  yield all([
    takeEvery(SIGN_IN_REQUEST, signInRequestHandler),
    takeEvery(CHECK_AUTH, checkAuthHandler),
    takeEvery(LOGOUT, logoutHandler),
  ]);
}
