import * as blogControllers from './blogs.controllers.js';
import { createBlogSchema } from './blog.validation.js';
import authMiddleware from '../../middlewares/authMiddleware.js';
import validateBody from '../../middlewares/validateBody.js';
import validateRole from '../../middlewares/validateBody.js';
import express from 'express';
const router = express.Router();

router.post(
  '/createBlog',
  //   authMiddleware,
  //   validateRole('admin', 'author'),
  validateBody(createBlogSchema),
  blogControllers.createBlogController
);

router.get('/listBlog', blogControllers.listBlogs);

router.get('/:id', blogControllers.listBlogsById);

router.delete('/:id', blogControllers.deleteBlogController);

export default router;
