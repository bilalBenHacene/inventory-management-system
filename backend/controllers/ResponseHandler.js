export function sendResponse(res, message, success, statusCode, data = {}) {
  return res.status(statusCode).json({
    "status-code": statusCode,
    success,
    message,
    data,
  });
}
