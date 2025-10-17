'use client';

import { CREATE_POST, DELETE_POST, GET_POSTS, UPDATE_POST } from "@/lib/queries";
import { GetPostsData, Post } from "@/types/post.types";
import { useMutation, useQuery } from "@apollo/client";
import { useState } from 'react';

export default function ClientExample() {
  const { data, loading, error, refetch } = useQuery<GetPostsData>(GET_POSTS);
  const [createPost] = useMutation(CREATE_POST);
  const [updatePost] = useMutation(UPDATE_POST);
  const [deletePost] = useMutation(DELETE_POST);

  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [editingPost, setEditingPost] = useState<Post | null>(null);

  // Create a new post
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await createPost({
        variables: { title, content, authorId: '1' },
      });
      setTitle('');
      setContent('');
      refetch();
    } catch (err) {
      console.error('Error creating post:', err);
    }
  };

  // Update an existing post
  const handleUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingPost) return;
    try {
      await updatePost({
        variables: { id: editingPost.id, title: editingPost.title, content: editingPost.content },
      });
      setEditingPost(null);
      refetch();
    } catch (err) {
      console.error('Error updating post:', err);
    }
  };

  // Delete a post
  const handleDelete = async (id: string) => {
    try {
      await deletePost({ variables: { id } });
      refetch();
    } catch (err) {
      console.error('Error deleting post:', err);
    }
  };

  if (loading) return <div className="p-8">Loading...</div>;
  if (error) return <div className="p-8">Error: {error.message}</div>;
  if (!data?.posts) return <div className="p-8">No posts found</div>;

  return (
    <div className="max-w-3xl mx-auto p-8">
      <h1 className="text-4xl font-extrabold mb-8 text-center text-blue-600">
        📚 GraphQL Blog
      </h1>

      {/* --- Create Post Form --- */}
      <form
        onSubmit={handleSubmit}
        className="mb-10 bg-white p-6 rounded-2xl shadow-md border space-y-4"
      >
        <h2 className="text-2xl font-semibold text-gray-800">Create a New Post</h2>

        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Post title"
          className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
        />
        <textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="Write your content here..."
          rows={4}
          className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
        />
        <button
          type="submit"
          className="w-full py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition duration-200"
        >
          🚀 Publish Post
        </button>
      </form>

      {/* --- Posts List --- */}
      <div className="space-y-6">
        {data.posts.map((post) => (
          <div
            key={post.id}
            className="p-6 bg-white rounded-2xl shadow hover:shadow-lg transition duration-200 border"
          >
            {editingPost?.id === post.id ? (
              // --- Edit Mode ---
              <form onSubmit={handleUpdate} className="space-y-3">
                <input
                  type="text"
                  value={editingPost.title}
                  onChange={(e) => setEditingPost({ ...editingPost, title: e.target.value })}
                  className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                />
                <textarea
                  value={editingPost.content}
                  onChange={(e) => setEditingPost({ ...editingPost, content: e.target.value })}
                  rows={3}
                  className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                />
                <div className="flex gap-3">
                  <button
                    type="submit"
                    className="flex-1 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg"
                  >
                    ✅ Save
                  </button>
                  <button
                    type="button"
                    onClick={() => setEditingPost(null)}
                    className="flex-1 py-2 bg-gray-400 hover:bg-gray-500 text-white rounded-lg"
                  >
                    ❌ Cancel
                  </button>
                </div>
              </form>
            ) : (
              // --- View Mode ---
              <>
                <h2 className="text-2xl font-bold text-gray-900 mb-2">{post.title}</h2>
                <p className="text-gray-500 mb-3 text-sm">
                  by <span className="font-semibold text-blue-600">{post.author.name}</span>
                </p>
                <p className="text-gray-700 leading-relaxed mb-4">{post.content}</p>

                <div className="flex gap-3">
                  <button
                    onClick={() => setEditingPost(post)}
                    className="flex-1 py-2 bg-yellow-500 hover:bg-yellow-600 text-white rounded-lg"
                  >
                    ✏️ Edit
                  </button>
                  <button
                    onClick={() => handleDelete(post.id)}
                    className="flex-1 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg"
                  >
                    🗑️ Delete
                  </button>
                </div>
              </>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
