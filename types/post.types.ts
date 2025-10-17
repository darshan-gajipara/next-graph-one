// TypeScript interfaces
export interface Author {
  name: string;
}

export interface Post {
  id: string;
  title: string;
  content: string;
  author: Author;
}

export interface GetPostsData {
  posts: Post[];
}