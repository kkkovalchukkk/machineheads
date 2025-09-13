export interface Tag {
  id: number;
  name: string;
  code: string;
  sort: number;
  updatedAt: string;
  createdAt: string;
}

export interface TagsState {
  loading: boolean;
  error: boolean;
  tags: Tag[];
}
