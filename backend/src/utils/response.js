const createResponse = (success, message, data = null) => {
  const response = {
    success,
    message,
  };

  if (data) {
    response.data = data;
  }

  return response;
};

module.exports = { createResponse };
