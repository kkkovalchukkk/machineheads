interface PostPreview {
  id: number;
  name: string;
  url: string;
}

export interface Post {
  id: number;
  title: string;
  code: string;
  authorName: string;
  previewPicture: PostPreview;
  tagNames: string[];
  updatedAt: string;
  createdAt: string;
}

export interface PostsState {
  posts: [];
  loading: false;
  error: false;
  currentPage: number;
  totalPages: number;
  perPage: number;
  totalCount: number;
}

export interface CreatePostPayload {
  code: string;
  title: string;
  authorId: number;
  tagIds: number[];
  text: string;
  previewPicture?: File;
}
