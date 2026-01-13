import * as userController from './user.controllers.js';
import express from 'express';

const router = express.Router();

router.post('/', userController.sigUp);

router.post('/login', userController.signIn);

export default router;
