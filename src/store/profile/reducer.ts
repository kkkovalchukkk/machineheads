import {
  SET_PROFILE,
  SET_PROFILE_ERROR,
  SET_PROFILE_LOADING,
} from "./constants";
import type { ProfileState } from "./types";

const initialState: ProfileState = {
  loading: false,
  error: false,
  profile: null,
};

export default function profileReducer(
  state: ProfileState = initialState,
  action: any
) {
  switch (action.type) {
    case SET_PROFILE:
      return { ...state, profile: action.payload };

    case SET_PROFILE_LOADING:
      return { ...state, loading: action.payload };

    case SET_PROFILE_ERROR:
      return { ...state, error: action.payload };
    default:
      return state;
  }
}
