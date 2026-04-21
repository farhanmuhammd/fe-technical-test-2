import axiosInstance from "./axiosInstance";

// TODO: Implementasi fungsi-fungsi berikut

export const getPosts = async () => {
  // TODO: Fetch semua posts dari endpoint /posts
  // Kembalikan response.data
  const res = await axiosInstance.get("/posts");
  return res.data;
};

export const getPostById = async (id) => {
  // TODO: Fetch single post berdasarkan id dari endpoint /posts/:id
  // Kembalikan response.data
  const res = await axiosInstance.get(`/posts/${id}`);
  return res.data;
};

export const createPost = async (data) => {
  // TODO: Buat post baru dengan method POST ke endpoint /posts
  // Kembalikan response.data
  const res = await axiosInstance.post("/posts", data);
  return res.data;
};

export const updatePost = async (id, data) => {
  // TODO: Update post berdasarkan id dengan method PUT ke endpoint /posts/:id
  // Kembalikan response.data
  const res = await axiosInstance.put(`/posts/${id}`, data);
  return res.data;
};

export const deletePost = async (id) => {
  // TODO: Hapus post berdasarkan id dengan method DELETE ke endpoint /posts/:id
  // Kembalikan response.data
  const res = await axiosInstance.delete(`/posts/${id}`);
  return res.data;
};
