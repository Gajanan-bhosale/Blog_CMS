const validateBody = (schema, property = 'body') => {
  return (req, res, next) => {
    const data = req[property];

    const { error, value } = schema.validate(data, {
      // <-- error here
      abortEarly: false,
      stripUnknown: true,
    });

    if (error) {
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: error.details.map((err) => err.message),
      });
    }

    req[property] = value;
    next();
  };
};

export default validateBody;
