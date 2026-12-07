import axios from "axios";
import { HOST_API, USE_MOCK } from "config";
import { mockAdapter } from "mock/adapter";
import store from "store";
import { closeLoading, showLoading } from "store/features/loadingCountSlice";

const apiAxios = axios.create({
  withCredentials: true,
  baseURL: HOST_API,
  headers: { "Content-Type": "application/json" },
  timeout: 60000,
  // Demo 站：請求交給瀏覽器內的 mock 後端處理；接真實後端時把 VITE_USE_MOCK 設為 false
  ...(USE_MOCK && { adapter: mockAdapter }),
});

apiAxios.interceptors.request.use(
  (request) => {
    store.dispatch(showLoading());
    return request;
  },
  (error) => {
    store.dispatch(closeLoading());
    return Promise.reject(error);
  }
);

apiAxios.interceptors.response.use(
  (response) => {
    const { data } = response;
    if (data.code === "500" && data.msg === "登入逾時，請重新登入") {
      window.location.hash = "#/login";
    }

    store.dispatch(closeLoading());
    return response;
  },
  (error) => {
    store.dispatch(closeLoading());
    if (error.status === 401) {
      window.location.hash = "#/login";
    }

    return Promise.reject(error);
  }
);

export default apiAxios;
