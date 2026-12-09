function errorHandler(error, req, res, next) {
  if (res.headersSent) return next(error);

  if (error instanceof SyntaxError && error.status === 400 && error.body) {
    return res
      .status(400)
      .json({ success: false, message: "Request body must be valid JSON." });
  }

  console.error("Unhandled API error:", error.message);
  return res.status(500).json({
    success: false,
    message: "Internal server error.",
  });
}

module.exports = errorHandler;
