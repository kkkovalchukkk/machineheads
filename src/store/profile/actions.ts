import { GET_PROFILE, SET_PROFILE, SET_PROFILE_LOADING } from "./constants";
import type { Profile } from "./types";

export function setProfile(payload: Profile) {
  return {
    type: SET_PROFILE,
    payload,
  };
}

export function setProfileLoading(payload: boolean) {
  return {
    type: SET_PROFILE_LOADING,
    payload,
  };
}

export function setProfileError(payload: boolean) {
  return {
    type: SET_PROFILE_LOADING,
    payload,
  };
}

export function getProfile() {
  return {
    type: GET_PROFILE,
  };
}
