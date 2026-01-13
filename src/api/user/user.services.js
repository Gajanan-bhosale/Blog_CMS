import generateAccessAndRefreshToken from '../../utils/token.js';
import User from './user.model.js';

export const createUser = async ({ name, email, password, role }) => {
  if (!name || !email || !password) {
    const error = new Error('All fields are required to registered user');
    error.statusCode = 400;
    throw error;
  }

  const exist = await User.findOne({ email });

  if (exist) {
    const error = new Error('Email is already present');
    error.statusCode = 400;
    throw error;
  }

  const user = await User.create({
    name,
    email,
    password,
    role,
  });

  return user;
};

export const loginUser = async ({ name, email, password }) => {
  const user = await User.findOne({
    $or: [{ name }, { email }],
  });

  if (!user) {
    const error = new Error('User not found');
    error.statusCode = 401;
    throw error;
  }

  const validatePassword = await user.comparePassword(password);

  if (!validatePassword) {
    const error = new Error('Invalid credentials');
    error.statusCode = 400;
    throw error;
  }

  const { accessToken, refreshToken } = await generateAccessAndRefreshToken(
    user._id
  );

  return { user, accessToken, refreshToken };
};
