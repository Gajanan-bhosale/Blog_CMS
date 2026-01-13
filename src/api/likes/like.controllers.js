import * as blogLikeService from './like.services.js';
import asyncHandler from '../../utils/asyncHandler.js';

export const likeBlogController = asyncHandler(async (req, res) => {
  const { blogId } = req.params;
  const userId = req.user._id;

  const like = await blogLikeService.likeBlog(blogId, userId);

  return res.status(201).json({
    status: 'success',
    message: 'Blog liked successfully',
    like,
  });
});

export const unLikeBlogController = asyncHandler(async (req, res) => {
  const { blogId } = req.params;
  const userId = req.user._id;

  const like = await blogLikeService.unLikeBlog(blogId, userId);

  return res.status(200).json({
    status: 'success',
    message: 'Blog unLiked successfully',
    like,
  });
});
