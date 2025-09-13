import axios from "axios";
import type { InternalAxiosRequestConfig } from "axios";
import Cookies from "js-cookie";

const API_URL = "https://rest-test.machineheads.ru";

const instance = axios.create({
  baseURL: API_URL,
});

instance.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    const token = Cookies.get("access_token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

let isRefreshing = false;
let failedQueue: {
  resolve: (token: string | null) => void;
  reject: (error: any) => void;
}[] = [];

const processQueue = (error: any, token: string | null = null) => {
  failedQueue.forEach((prom) => {
    if (error) {
      prom.reject(error);
    } else {
      prom.resolve(token);
    }
  });
  failedQueue = [];
};

instance.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config as any;

    if (error.response?.status === 401 && !originalRequest._retry) {
      if (isRefreshing) {
        return new Promise((resolve, reject) => {
          failedQueue.push({ resolve, reject });
        })
          .then((token) => {
            if (token) {
              originalRequest.headers.Authorization = `Bearer ${token}`;
            }
            return instance(originalRequest);
          })
          .catch((err) => Promise.reject(err));
      }

      originalRequest._retry = true;
      isRefreshing = true;

      const refreshToken = Cookies.get("refresh_token");
      if (!refreshToken) {
        return Promise.reject(error);
      }

      try {
        const refreshTokenFormData = new FormData();
        refreshTokenFormData.set("refresh_token", refreshToken);

        const resp = await axios.post(
          `${API_URL}/auth/token-refresh`,
          refreshTokenFormData,
          {
            headers: {
              "Content-Type": "multipart/form-data",
            },
          }
        );

        const newAccess = resp.data.access_token;
        const newRefresh = resp.data.refresh_token;

        Cookies.set("access_token", newAccess);
        Cookies.set("refresh_token", newRefresh);

        instance.defaults.headers.common.Authorization = `Bearer ${newAccess}`;

        processQueue(null, newAccess);

        originalRequest.headers.Authorization = `Bearer ${newAccess}`;
        return instance(originalRequest);
      } catch (err) {
        processQueue(err, null);

        Cookies.remove("access_token");
        Cookies.remove("refresh_token");

        return Promise.reject(err);
      } finally {
        isRefreshing = false;
      }
    }

    return Promise.reject(error);
  }
);

export default instance;
