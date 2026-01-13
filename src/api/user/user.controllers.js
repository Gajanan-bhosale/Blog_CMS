import asyncHandler from '../../utils/asyncHandler.js';
import * as userService from './user.services.js';

export const sigUp = asyncHandler(async (req, res) => {
  const { name, email, password, role } = req.body;

  if (!name || !email || !password) {
    return res.status(400).json({
      status: 'Failed',
      message: 'All fields are required',
    });
  }

  const newUser = await userService.createUser({
    name,
    email,
    password,
    role,
  });

  return res.status(201).json({
    status: 'Success',
    message: 'User created successfully',
    data: newUser,
  });
});

export const signIn = asyncHandler(async (req, res) => {
  const { name, email, password } = req.body;

  if (!name && !email) {
    return res.status(400).json({
      status: 'Failed',
      message: 'name or password is required',
    });
  }

  if (!password) {
    return res.status(400).json({
      status: 'Failed',
      message: 'Invalid credentials',
    });
  }

  const cookieOptions = {
    httpOnly: true,
    secure: false,
  };

  const { user, accessToken, refreshToken } = await userService.loginUser({
    name,
    email,
    password,
  });

  return res
    .status(200)
    .cookie('accessToken', accessToken, cookieOptions)
    .cookie('refreshToken', refreshToken, cookieOptions)
    .json({
      status: 'Success',
      message: 'User logged In successfully',
      data: user,
    });
});
