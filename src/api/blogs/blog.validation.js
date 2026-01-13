import Joi from 'joi';
import mongoose from 'mongoose';

const objectId = Joi.string()
  .custom((value, helper) => {
    if (!mongoose.Types.ObjectId.isValid(value)) {
      return helper.error('any.objectId');
    }
    return value;
  }, 'ObjectId validation')
  .messages({
    'any.objectId': 'Invalid author id',
  });

export const createBlogSchema = Joi.object({
  title: Joi.string().trim().min(5).max(50).required().messages({
    'string.base': 'Title must be a string',
    'string.empty': 'Title is required',
    'string.min': 'Title must be at least 5 characters long',
    'string.max': 'Title must not exceed 50 characters',
    'any.required': 'Title is required',
  }),

  content: Joi.string().trim().min(50).max(500).required().messages({
    'string.base': 'Content must be a string',
    'string.empty': 'Content is required',
    'string.min': 'Content must be at least 50 characters long',
    'string.max': 'Content must not exceed 500 characters',
    'any.required': 'Content is required',
  }),

  authorId: objectId.required(),

  status: Joi.string().valid('draft', 'published').optional(),
}).options({ allowUnknown: false });
