const jwt = require("jsonwebtoken");

const CheckLogin = (req, res, next) => {
  res.locals.isLoggedIn = false;
  try {
    const token = req.cookies.token;
    if (token) {
      const user = jwt.verify(token, process.env.JWT_SECRET_KEY);
      req.user = user;
      res.locals.user = user;
      res.locals.isLoggedIn = true;
    }
  } catch (error) {
    res.locals.isLoggedIn = false;
  }

  next();
};

module.exports = CheckLogin;
