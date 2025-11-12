import axios from "axios";

const api = axios.create({
  baseURL: `https://v6.exchangerate-api.com/v6/${process.env.EXPO_PUBLIC_API_KEY}`,
  timeout: 10000,
  headers: { "Content-Type": "application/json" },
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    const status = error?.response?.status;

    if (status === 401) {
      console.log("Unauthorized — maybe show a login modal");
    } else if (status === 404) {
      console.log("Resource not found");
    } else if (status >= 500) {
      console.log("Server error — try again later");
    } else if (error.message === "Network Error") {
      console.log("No internet connection");
    }

    return Promise.reject({
      message:
        error.response?.data?.message ||
        "Something went wrong. Please try again later.",
      status,
    });
  }
);

export default api;
