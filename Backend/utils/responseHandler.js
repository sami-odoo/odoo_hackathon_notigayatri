// middleware/utils/responseHandler.js
export const sendSuccess = (res, data, message = 'Success', statusCode = 200) => {
  res.status(statusCode).json({
    status: 'success',
    message,
    data
  });
};

export const sendError = (res, message = 'Something went wrong', statusCode = 500, errors = null) => {
  res.status(statusCode).json({
    status: 'error',
    message,
    errors
  });
};
