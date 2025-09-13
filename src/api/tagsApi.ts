import instance from "./axiosInstance";
import type { Tag } from "../pages/tags/redux/types";

export default {
  getTags: () => instance.get<Tag[]>("/manage/tags"),
};
