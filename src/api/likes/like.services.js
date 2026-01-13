import BlogLikes from './like.models.js';
import mongoose from 'mongoose';
import Blog from '../blogs/blogs.model.js';

export const likeBlog = async (blogId, userId) => {
  if (!mongoose.Types.ObjectId.isValid(blogId)) {
    const error = new Error('Invalid blog Id');
    error.statusCode = 400;
    throw error;
  }

  try {
    await BlogLikes.create({ blogId, userId });

    await Blog.findByIdAndUpdate(blogId, { $inc: { likesCount: 1 } });

    return { liked: true };
  } catch (err) {
    if (err.code === 11000) {
      const error = new Error('Blog already liked');
      error.statusCode = 409;
      throw error;
    }
  }
};

export const unLikeBlog = async (blogId, userId) => {
  if (!mongoose.Types.ObjectId.isValid(blogId)) {
    const error = new Error('Invalid blog Id');
    error.statusCode = 400;
    throw error;
  }

  const deleted = await BlogLikes.findByIdAndUpdate({ blogId, userId });

  if (!deleted) {
    const error = new Error('Like not found');
    error.statusCode = 404;
    throw error;
  }

  await Blog.findByIdAndDelete(blogId, { $inc: { likesCount: 1 } });

  return { unLiked: true };
};

export const isLikedBlog = async (blogId, userId) => {
  return await BlogLikes.exists({ blogId, userId });
};
