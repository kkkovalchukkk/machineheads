import instance from "./axiosInstance";
import type { Post } from "../pages/posts/redux/types";

export default {
  getPosts: (page: number) =>
    instance.get<Post[]>("/manage/posts", {
      params: { page },
    }),
  createPost: (formData: FormData) =>
    instance.post<Post>("/manage/posts/add", formData, {
      headers: { "Content-Type": "multipart/form-data" },
    }),
};
