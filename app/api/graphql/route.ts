/* eslint-disable @typescript-eslint/no-explicit-any */
import { NextRequest } from 'next/server';
import { ApolloServer } from '@apollo/server';
import { startServerAndCreateNextHandler } from '@as-integrations/next';
import { gql } from 'graphql-tag';

// Sample data
const users = [
  { id: '1', name: 'Alice Johnson', email: 'alice@example.com' },
  { id: '2', name: 'Bob Smith', email: 'bob@example.com' },
];

const posts = [
  { id: '1', title: 'First Post', content: 'Hello GraphQL!', authorId: '1' },
  { id: '2', title: 'Second Post', content: 'Next.js is awesome', authorId: '2' },
];

// GraphQL Schema
const typeDefs = gql`
  type User {
    id: ID!
    name: String!
    email: String!
    posts: [Post!]!
  }

  type Post {
    id: ID!
    title: String!
    content: String!
    author: User!
  }

  type Query {
    users: [User!]!
    user(id: ID!): User
    posts: [Post!]!
    post(id: ID!): Post
  }

  type Mutation {
    createUser(name: String!, email: String!): User!
    createPost(title: String!, content: String!, authorId: ID!): Post!
    updatePost(id: ID!, title: String, content: String): Post!
    deletePost(id: ID!): Boolean!
  }
`;

// Resolvers
const resolvers = {
  Query: {
    users: () => users,
    user: (_: any, { id }: { id: string }) => users.find(u => u.id === id),
    posts: () => posts,
    post: (_: any, { id }: { id: string }) => posts.find(p => p.id === id),
  },
  Mutation: {
    createUser: (_: any, { name, email }: { name: string; email: string }) => {
      const newUser = { id: String(users.length + 1), name, email };
      users.push(newUser);
      return newUser;
    },
    createPost: (_: any, { title, content, authorId }: { title: string; content: string; authorId: string }) => {
      const newPost = { id: String(posts.length + 1), title, content, authorId };
      posts.push(newPost);
      return newPost;
    },
    updatePost: (_: any, { id, title, content }: { id: string; title?: string; content?: string }) => {
      const post = posts.find(p => p.id === id);
      if (!post) throw new Error('Post not found');

      if (title !== undefined) post.title = title;
      if (content !== undefined) post.content = content;

      return post;
    },

    deletePost: (_: any, { id }: { id: string }) => {
      const index = posts.findIndex(p => p.id === id);
      if (index === -1) throw new Error('Post not found');
      posts.splice(index, 1);
      return true;
    },
  },
  User: {
    posts: (user: any) => posts.filter(p => p.authorId === user.id),
  },
  Post: {
    author: (post: any) => users.find(u => u.id === post.authorId),
  },
};

const server = new ApolloServer({
  typeDefs,
  resolvers,
});

const handler = startServerAndCreateNextHandler<NextRequest>(server);

export { handler as GET, handler as POST };