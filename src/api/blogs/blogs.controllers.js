import {
  createBlog,
  getBlogs,
  getBlogsById,
  deleteBlog,
} from './blogs.services.js';
import asyncHandler from '../../utils/asyncHandler.js';

export const createBlogController = asyncHandler(async (req, res) => {
  const payload = req.body;

  if (Object.keys(req.body).length === 0) {
    return res.status(400).json({
      status: 'failed',
      message: 'No fields are provided to create blog',
    });
  }
  const blog = await createBlog(payload);

  return res.status(201).json({
    status: 'success',
    message: 'Blog created successfully',
    blog,
  });
});

export const listBlogs = asyncHandler(async (req, res) => {
  const blogs = await getBlogs(req.query);

  return res.status(200).json({
    status: 'Success',
    message: 'List of blogs retrieved',
    blogs,
  });
});

export const listBlogsById = asyncHandler(async (req, res) => {
  // const blogId = req.params;

  // if (!blogId) {
  //   return res.status(400).json({
  //     status: 'failed',
  //     message: 'Blog id not provided',
  //   });
  // }

  const blog = await getBlogsById(req.params.id);

  return res.status(200).json({
    status: 'Success',
    message: 'Blog retrieved successfully',
    blog,
  });
});

export const deleteBlogController = asyncHandler(async (req, res) => {
  const blog = await deleteBlog(req.params.id);

  return res.status(200).json({
    status: 'success',
    message: 'Blog deleted successfully',
    blog,
  });
});
