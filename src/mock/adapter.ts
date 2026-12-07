/**
 * Axios mock adapter：攔截 apiAxios 的請求，改由瀏覽器內的 mock 後端回應。
 * 前端各頁面、API 模組、攔截器（loading、逾時導頁）都維持原本寫法。
 */
import { AxiosError, AxiosResponse, InternalAxiosRequestConfig } from "axios";
import { handle } from "./handlers";

const LATENCY = 250;

const parseBody = (data: unknown): Record<string, unknown> => {
  if (data == null) return {};
  if (data instanceof FormData) {
    const out: Record<string, unknown> = {};
    data.forEach((v, k) => (out[k] = v));
    return out;
  }
  if (typeof data === "string") {
    try {
      return JSON.parse(data);
    } catch {
      return {};
    }
  }
  return data as Record<string, unknown>;
};

const toQuery = (params: unknown): Record<string, unknown> => {
  const out: Record<string, unknown> = {};
  if (params && typeof params === "object") {
    Object.entries(params as Record<string, unknown>).forEach(([k, v]) => {
      out[k] = Array.isArray(v) ? v.join(",") : v;
    });
  }
  return out;
};

export const mockAdapter = (
  config: InternalAxiosRequestConfig
): Promise<AxiosResponse> =>
  new Promise((resolve, reject) => {
    const url = new URL(config.url ?? "", "http://mock.local");
    const query = toQuery(config.params);
    url.searchParams.forEach((v, k) => (query[k] = v));
    const method = (config.method ?? "get").toUpperCase();

    const result = handle(method, url.pathname, {
      query,
      body: parseBody(config.data),
    });

    window.setTimeout(() => {
      const response: AxiosResponse = {
        data: result.data,
        status: result.status,
        statusText: result.status === 200 ? "OK" : "Unauthorized",
        headers: {},
        config,
        request: {},
      };
      if (result.status >= 400) {
        const err = new AxiosError(
          "Unauthorized",
          String(result.status),
          config,
          {},
          response
        );
        err.status = result.status;
        reject(err);
      } else {
        resolve(response);
      }
    }, LATENCY);
  });
