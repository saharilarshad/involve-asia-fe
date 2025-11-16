import axios, { AxiosError, AxiosInstance, AxiosResponse } from "axios";

import {
  RESPONSE,
} from "../constant/Constant";
import { toast, Toaster } from "sonner";
import { IResponse } from "@/interface/IResponse";

const API_BASE_URL = process.env.NEXT_PUBLIC_BE_BASE_URL!;

function createAxios(): AxiosInstance {
  const instance = axios.create({
    baseURL: API_BASE_URL,
    withCredentials: true,
    timeout: 100000,
  });

  instance.interceptors.request.use(
    async (request) => {
      
      return request;
    },
    (error) => {
      return Promise.reject(error);
    }
  );

  instance.interceptors.response.use(
    (response: AxiosResponse<IResponse<any>>) => {
      return response;
    },
    async (error: AxiosError<IResponse<any>>) => {
      const status = error.response?.status;
      const message = error.response?.data?.responseMessage || RESPONSE.RESPONSE_UNEXPECTED_ERROR;

      switch (status) {
        case 400:
          toast.error(message || RESPONSE.RESPONSE_BAD_REQUEST);
          break;

        case 401:
          // toast.error(RESPONSE.RESPONSE_SESSION_EXPIRED);
          localStorage.clear();
          sessionStorage.clear();
          // if (window.location.pathname !== PAGE_NAVIGATION.LOGIN) {
          //   window.location.href = PAGE_NAVIGATION.LOGIN;
          // }
          break;

        case 403:
          toast.error(RESPONSE.RESPONSE_ACCESS_DENIED)
          localStorage.clear();
          sessionStorage.clear();
          // window.location.href = PAGE_NAVIGATION.HOME;
          break;

        case 404:
          toast.error(RESPONSE.RESPONSE_RESOURCE_NOT_FOUND)
          break;

        case 500:
          toast.error(RESPONSE.RESPONSE_SERVER_ERROR)
          break;

        default:
          toast.error(message || RESPONSE.RESPONSE_UNEXPECTED_ERROR)
      }

      return Promise.reject(error);
    }
  );

  return instance;
}
export const useAxios = createAxios();