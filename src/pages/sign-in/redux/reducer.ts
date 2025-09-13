import {
  SIGN_IN_AUTHENTICATED,
  SIGN_IN_ERROR,
  SIGN_IN_LOADING,
} from "./constants";
import type { SignInState } from "./types";

const initialState: SignInState = {
  loading: false,
  error: false,
  isAuthenticated: false,
};

export default function signInReducer(
  state: SignInState = initialState,
  action: any
) {
  switch (action.type) {
    case SIGN_IN_LOADING:
      return { ...state, loading: action.payload };

    case SIGN_IN_AUTHENTICATED:
      return { ...state, isAuthenticated: action.payload };

    case SIGN_IN_ERROR:
      return { ...state, error: action.payload };

    default:
      return state;
  }
}
