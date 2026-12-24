// Makes an error that carries an HTTP status code, e.g. throw httpError(404, "Not found")
const httpError = (statusCode, message) => Object.assign(new Error(message), { statusCode });

module.exports = httpError;
