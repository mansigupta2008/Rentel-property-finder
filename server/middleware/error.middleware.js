const sendResponse = require("../utils/sendResponse");

const errorHandler = (err, req, res, next) => {
  console.error(err);

  const statusCode = res.statusCode === 200 ? 500 : res.statusCode;

  sendResponse(
    res,
    statusCode,
    false,
    err.message || "Internal Server Error"
  );
};

module.exports = errorHandler;