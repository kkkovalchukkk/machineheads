import type { Profile } from "../store/profile/types";
import instance from "./axiosInstance";

export default {
  getProfile: () => instance.get<Profile>("/profile"),
};
