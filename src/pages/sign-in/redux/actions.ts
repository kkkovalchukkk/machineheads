import {
  CHECK_AUTH,
  LOGOUT,
  SIGN_IN_AUTHENTICATED,
  SIGN_IN_ERROR,
  SIGN_IN_LOADING,
  SIGN_IN_REQUEST,
} from "./constants";
import type { UserCredentials } from "./types";

export function setSignInLoading(payload: boolean) {
  return {
    type: SIGN_IN_LOADING,
    payload,
  };
}

export function setSignInError(payload: boolean) {
  return {
    type: SIGN_IN_ERROR,
    payload,
  };
}

export function setSignInAuthenticated(payload: boolean) {
  return {
    type: SIGN_IN_AUTHENTICATED,
    payload,
  };
}

export function signInRequest(payload: UserCredentials) {
  return {
    type: SIGN_IN_REQUEST,
    payload,
  };
}

export function checkAuth() {
  return {
    type: CHECK_AUTH,
  };
}

export function logout() {
  return {
    type: LOGOUT,
  };
}
