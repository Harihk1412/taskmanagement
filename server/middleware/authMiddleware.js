const jwt = require('jsonwebtoken');

exports.protect = async (req, res, next) => {
  let token;

  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith('Bearer')
  ) {
    try {
      // Header se token nikaalein
      token = req.headers.authorization.split(' ')[1];
      
      // Token verify karein
      const decoded = jwt.verify(token, process.env.JWT_SECRET);

      req.user = decoded; // Isme user ka id aur role aa jayega
      next();
    } catch (error) {
      return res.status(401).json({ msg: 'Not authorized, token failed' });
    }
  }

  if (!token) {
    return res.status(401).json({ msg: 'Not authorized, no token' });
  }
};