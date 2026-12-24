const notFound = (req, res) => {
  res.status(404).json({ success: false, message: `Route not found: ${req.method} ${req.originalUrl}` });
};

// One place that turns every error into a clean JSON answer
const errorHandler = (err, req, res, next) => {
  let status = err.statusCode || err.status || 500;
  let message = err.message || "Something went wrong";

  if (err.name === "ValidationError") {
    status = 400;
    message = Object.values(err.errors).map((e) => e.message).join(". ");
  } else if (err.name === "CastError") {
    status = 400;
    message = "That id is not valid";
  } else if (err.code === 11000) {
    status = 409;
    const field = Object.keys(err.keyPattern || {})[0];
    message = field === "email" ? "That email is already in use" : "That value already exists";
  } else if (err.name === "TokenExpiredError") {
    status = 401;
    message = "Your session has expired. Please log in again";
  } else if (err.name === "JsonWebTokenError") {
    status = 401;
    message = "Please log in to continue";
  } else if (err.type === "entity.parse.failed") {
    status = 400;
    message = "The request body is not valid JSON";
  }

  if (status >= 500) {
    console.error(err);
    if (process.env.NODE_ENV === "production") message = "Something went wrong on the server";
  }

  res.status(status).json({ success: false, message });
};

module.exports = { notFound, errorHandler };
