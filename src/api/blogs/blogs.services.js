import Blog from './blogs.model.js';
import User from '../user/user.model.js';
import slugify from 'slugify';
import mongoose from 'mongoose';

export const createBlog = async (payload) => {
  const { title, content, authorId, tags = [] } = payload;
  const user = await User.findById(authorId);

  if (!user) {
    const error = new Error('User not found');
    error.status = 404;
    throw error;
  }

  const baseSlug = slugify(title, {
    lower: true,
    strict: true,
  });

  let slug = baseSlug;

  let counter = 1;

  while (await Blog.findOne({ slug })) {
    slug = `${baseSlug}-${counter}`;
    counter++;
  }

  const blog = await Blog.create({
    title,
    content,
    authorId,
    slug,
    tags,
  });

  return blog;
};

export const getBlogs = async ({ page = 1, limit = 20 }) => {
  let filter = { isDeleted: false };
  page = Number(page);
  limit = Number(limit);

  const skip = (page - 1) * limit;

  const blogs = await Blog.find(filter)
    .skip(skip)
    .limit(limit)
    .sort({ createdAt: -1 })
    .populate('authorId', 'name email');

  if (blogs.length === 0) {
    const error = new Error('Blogs not found');
    error.statusCode = 404;
    throw error;
  }

  return blogs;
};

export const getBlogsById = async (blogId) => {
  if (!mongoose.Types.ObjectId.isValid(blogId)) {
    const error = new Error('Invalid blog Id');
    error.statusCode = 400;
    throw error;
  }

  const blog = await Blog.findById(blogId).populate('authorId', 'name email');

  if (!blog) {
    const error = new Error('Blog not found');
    error.statusCode = 404;
    throw error;
  }

  return blog;
};

export const deleteBlog = async (blogId) => {
  if (!mongoose.Types.ObjectId.isValid(blogId)) {
    const error = new Error('Invalid Blog Id');
    error.statusCode = 400;
    throw error;
  }

  const blog = await Blog.findById(blogId);

  if (!blog) {
    const error = new Error('Blog not found');
    error.statusCode = 404;
    throw error;
  }

  if (blog.isDeleted) {
    const error = new Error('Blog already deleted');
    error.statusCode = 409;
    throw error;
  }

  const softDeleteBlog = await Blog.findByIdAndUpdate(
    blogId,
    { isDeleted: true },
    { new: true }
  );

  return softDeleteBlog;
};
