import express from 'express';
import * as blogLikeController from './like.controllers.js';
import authMiddleware from '../../middlewares/authMiddleware.js';

const router = express.Router();

router.post(
  '/:blogId/like',
  authMiddleware,
  blogLikeController.likeBlogController
);
router.post(
  '/:blogId/unlike',
  authMiddleware,
  blogLikeController.unLikeBlogController
);

export default router;
