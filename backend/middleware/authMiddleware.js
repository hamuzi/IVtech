const jwt = require("jsonwebtoken");

/* Validate the JWT from the request and expose the authenticated user id. */
function authenticateToken(req, res, next) {
  const authorizationHeader = req.headers.authorization || "";
  const token = authorizationHeader.startsWith("Bearer ")
    ? authorizationHeader.slice(7)
    : null;

  if (!token) {
    return res.status(401).json({
      status: 401,
      message: "Authorization token is required.",
      data: null,
    });
  }

  return jwt.verify(
    token,
    process.env.JWT_SECRET || "ivoverflow-secret",
    (error, decodedToken) => {
      if (error) {
        return res.status(401).json({
          status: 401,
          message: "Invalid or expired token.",
          data: null,
        });
      }

      req.user = {
        userId: decodedToken.userId,
      };

      return next();
    }
  );
}

module.exports = {
  authenticateToken,
};
