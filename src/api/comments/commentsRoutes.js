import * as commentController from './comments.controllers.js';
import express from 'express';

const router = express.Router();

router.post('/', commentController.createBlogController);

router.get('/getBlogComments/:id', commentController.getBlogsAllComments);

router.get('/getAuthorComments/:id', commentController.getAuthorAllId);

export default router;
