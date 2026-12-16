import axios from "axios";

const authApi = axios.create({
  baseURL: process.env.REACT_APP_AUTH_API_URL,
  withCredentials: true,
  timeout: 15000,
});

export const loginUser = async (data) => {
  const response = await axios.post("http://localhost:8081/api/userlogin", {
    ...data,
    applicationId: "PG001",
    withCredentials: true,
    timeout: 1500,
  });

  return response.data;
};

export const signupUser = async (data) => {
  const response = await axios.post("http://localhost:8081/api/users", {
    ...data,
    applicationId: "PG001",
    withCredentials: true,
    timeout: 1500,
  });

  return response.data;
};
