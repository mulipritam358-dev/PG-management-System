const axios = require("axios");

const authClient = axios.create({
  baseURL: process.env.AUTH_SERVICE_URL,
  timeout: 5000,
});

const signupUser = async (email, password) => {
  const responce = await authClient.post("/api/auth-services/user", {
    applicationId: process.env.APPLICATION_ID,
    email,
    password,
  });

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

const forgotPassword = async (applicationId, password) => {
  const responce = await axios.put(
    "http://localhost:8080/api/auth-services/forgot-password",
    {
      applicationId, //:process.env.APPLICATION_ID,
      password
    },
  );

  const obj = {
    status: responce.status, 
    data: responce.data
  }

  return obj;
};

module.exports = { signupUser, loginUser, forgotPassword };
