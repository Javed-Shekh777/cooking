import axios from "axios";
import { BACKEND_URL } from "../constans/index";
import {
  clearAccessToken,
  getAccessToken,
  setAccessToken,
} from "../services/tokenService";

const AUTH_EXCLUDED_ROUTES = [
  "/auth/locallogin",
  "/auth/localregister",
  "/auth/verify-mail",
  "/auth/refresh",
  "/auth/logout",
];

const api = axios.create({
  baseURL: BACKEND_URL,
  withCredentials: true,
  headers: {
    "Content-Type": "application/json",
  },
});

api.interceptors.request.use(
  (config) => {
    const token = getAccessToken();
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;
    const status = error.response?.status;

    if (!error.response) {
      return Promise.reject({
        message: "Server not reachable. Please ensure the backend is running on port 8080.",
      });
    }

    const requestUrl = originalRequest?.url || "";
    const isAuthRoute = AUTH_EXCLUDED_ROUTES.some((route) =>
      requestUrl.includes(route)
    );
    if (isAuthRoute) return Promise.reject(error);

    if (status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;
      try {
        const res = await axios.post(
          `${BACKEND_URL}/auth/refresh`,
          {},
          { withCredentials: true }
        );

        const newAccessToken = res.data?.data?.accessToken;
        if (!newAccessToken) throw new Error("No access token returned");

        setAccessToken(newAccessToken);
        originalRequest.headers.Authorization = `Bearer ${newAccessToken}`;
        return api(originalRequest);
      } catch (refreshError) {
        clearAccessToken();
        return Promise.reject(refreshError);
      }
    }

    return Promise.reject(error);
  }
);

export default api;
