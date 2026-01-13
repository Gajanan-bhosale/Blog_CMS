import * as commentService from './comments.services.js';
import asyncHandler from '../../utils/asyncHandler.js';

export const createBlogController = asyncHandler(async (req, res) => {
  const comment = await commentService.createComment(req.body);

  return res.status(201).json({
    status: 'success',
    message: 'Comment posted successfully',
    comment,
  });
});

export const getBlogsAllComments = asyncHandler(async (req, res) => {
  const blogId = req.params.id;

  const comments = await commentService.getBlogComment(blogId);

  return res.status(200).json({
    status: 'success',
    message: 'Retrieved all the comments',
    comments,
  });
});

export const getAuthorAllId = asyncHandler(async (req, res) => {
  const authorId = req.params.id;

  const comments = await commentService.getAuthorsComment(authorId);

  return res.status(200).json({
    status: 'Success',
    message: 'Retrieved all the authors comments',
    comments,
  });
});
