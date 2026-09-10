const roleMiddleware = (...allowedRoles) => {
  return (req, res, next) => {
    console.log("========== ROLE MIDDLEWARE ==========");
    console.log("req.user:", req.user);
    console.log("req.user.role:", req.user?.role);
    console.log("allowedRoles:", allowedRoles);
    console.log("role type:", typeof req.user?.role);
    console.log("=====================================");

    if (!req.user) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized",
      });
    }

    if (!allowedRoles.includes(req.user.role)) {
      return res.status(403).json({
        success: false,
        message: "Access denied",
        userRole: req.user.role,
        allowedRoles,
      });
    }

    next();
  };
};

module.exports = roleMiddleware;