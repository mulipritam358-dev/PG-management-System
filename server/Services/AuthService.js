const axios = require("axios");

const authClient = axios.create({
  baseURL: process.env.AUTH_SERVICE_URL,
  timeout: 5000,
});

const signupUser = async (email, password) => {
  const responce = await authClient.post(
    "/api/auth-services/user",
    {
      applicationId: process.env.APPLICATION_ID,
      email,
      password,
    },
  );

  return responce.data;
};

const loginUser = async (email, password) => {
  const responce = await authClient.post(
    "http://localhost:8080/api/auth-services/user-login",
    {
      applicationId: process.env.APPLICATION_ID,
      email,
      password,
    },
  );

  return responce.data;
};

module.exports = { signupUser, loginUser };
