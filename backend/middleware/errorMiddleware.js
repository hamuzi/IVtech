/* Create a 404 error when no route matches the request. */
function notFoundHandler(req, res, next) {
  const error = new Error("Route not found");
  error.status = 404;
  error.data = {
    path: req.originalUrl,
  };
  next(error);
}

/* Send application errors back in one consistent JSON format. */
function globalErrorHandler(error, req, res, next) {
  void next;
  void req;

  const status = error.status || 500;
  const message = error.message || "Internal server error";
  const data = Object.prototype.hasOwnProperty.call(error, "data")
    ? error.data
    : null;

  res.status(status).json({
    status,
    message,
    data,
  });
}

module.exports = {
  globalErrorHandler,
  notFoundHandler,
};
