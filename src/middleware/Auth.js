const jwt = require("jsonwebtoken");

const AuthCheck = (req, res, next) => {
    const token = req.cookies.token;

    if (!token) {
        return next();
    }

    jwt.verify(token, process.env.JWT_SECRET_KEY, (err, data) => {
        if (err) {
            return next();
        }

        req.user = data;
        next();
    });
};

module.exports = AuthCheck;