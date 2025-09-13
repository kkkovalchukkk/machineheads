import instance from "./axiosInstance";
import type { Tag } from "../pages/tags/redux/types";

export default {
  getAuthors: () => instance.get<Tag[]>("/manage/authors"),
};
