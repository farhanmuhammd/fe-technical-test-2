import axiosInstance from "./axiosInstance";

// Fetch semua posts
export const getPosts = async () => {
  const response = await axiosInstance.get("/posts");
  return response.data;
};

// Fetch post by ID
export const getPostById = async (id) => {
  const response = await axiosInstance.get(`/posts/${id}`);
  return response.data;
};

// Create post baru
export const createPost = async (data) => {
  const response = await axiosInstance.post("/posts", data);
  return response.data;
};

// Update post
export const updatePost = async (id, data) => {
  const response = await axiosInstance.put(`/posts/${id}`, data);
  return response.data;
};

// Delete post
export const deletePost = async (id) => {
  const response = await axiosInstance.delete(`/posts/${id}`);
  return response.data;
};
