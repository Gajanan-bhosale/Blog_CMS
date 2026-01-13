import mongoose from 'mongoose';
import Comment from './comments.model.js';
import Blog from '../blogs/blogs.model.js';
import User from '../user/user.model.js';

export const createComment = async (payload) => {
  const { blogId, authorId, content } = payload;

  if (!mongoose.Types.ObjectId.isValid(blogId)) {
    const error = new Error('Invalid Blog Id');
    error.statusCode = 400;
    throw error;
  }

  const checkAuthor = await User.findById(authorId);

  if (!checkAuthor) {
    const error = new Error('Please register to post comment');
    error.statusCode = 404;
    throw error;
  }

  const blog = await Blog.findById(blogId);

  if (!blog) {
    const error = new Error('Blog not found');
    error.statusCode = 404;
    throw error;
  }

  const comment = await Comment.create({
    blogId,
    authorId,
    content,
    isEdited: false,
  });

  return comment;
};

export const getBlogComment = async (blogId) => {
  if (!mongoose.Types.ObjectId.isValid(blogId)) {
    const error = new Error('Invalid Blog Id');
    error.statusCode = 400;
    throw error;
  }

  const checkBlog = await Blog.findById(blogId);

  if (!checkBlog) {
    const error = new Error('Blog not found');
    error.statusCode = 404;
    throw error;
  }

  const comments = await Comment.find({ blogId });

  if (comments.length === 0) {
    const error = new Error('No comments yet');
    error.statusCode = 404;
    throw error;
  }

  return comments;
};

export const getAuthorsComment = async (authorId) => {
  if (!mongoose.Types.ObjectId.isValid(authorId)) {
    const error = new Error('Invalid author Id');
    error.statusCode = 400;
    throw error;
  }

  const checkAuthor = await User.findById(authorId);

  if (!checkAuthor) {
    const error = new Error('Author not found');
    error.statusCode = 404;
    throw error;
  }

  const getComments = await Comment.find({ authorId });

  if (!getComments) {
    const error = new Error('Not comments found');
    error.statusCode = 404;
    throw error;
  }

  return getComments;
};
