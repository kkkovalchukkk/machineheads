type UserEmail = string;
type UserPassword = string;

export interface SignInState {
  loading: boolean;
  error: boolean;
  isAuthenticated: boolean;
}

export interface UserCredentials {
  email: UserEmail;
  password: UserPassword;
}
