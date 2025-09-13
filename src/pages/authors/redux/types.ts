interface AuthorAvatar {
  id: number;
  name: string;
  url: string;
}

export interface Author {
  id: number;
  name: string;
  lastName: string;
  secondName: string;
  avatar: AuthorAvatar;
  updatedAt: string;
  createdAt: string;
}

export interface AuthorsState {
  loading: boolean;
  error: boolean;
  authors: Author[];
}
