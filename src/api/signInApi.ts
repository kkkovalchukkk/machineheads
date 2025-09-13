import type { UserCredentials } from "../pages/sign-in/redux/types";
import instance from "./axiosInstance";

export default {
  login: (data: FormData) =>
    instance.post("/auth/token-generate", data, {
      headers: { "Content-Type": "multipart/form-data" },
    }),

  refreshToken: (refreshToken: FormData) =>
    instance.post("/auth/token-refresh", refreshToken, {
      headers: { "Content-Type": "multipart/form-data" },
    }),
};
