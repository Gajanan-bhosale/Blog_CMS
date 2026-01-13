const validateRole = async (...roles) => {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(404).json({
        success: false,
        message: 'User not found',
      });
    }

    if (!roles.includes(req.user.role)) {
      return res.status(403).json({
        success: false,
        message: 'Unauthorized: You can access resources.',
      });
    }

    next();
  };
};

export default validateRole;
