
import { useAuth } from "@clerk/react";
import { useEffect } from "react";
import axiosInstance from "../lib/axios";

const AxiosAuthInterceptor = () => {
  const { getToken, isLoaded, isSignedIn } = useAuth();

  useEffect(() => {
    const interceptorId =
      axiosInstance.interceptors.request.use(async (config) => {
        if (isLoaded && isSignedIn) {
          const token = await getToken();

          if (token) {
            config.headers.Authorization = `Bearer ${token}`;
          }
        }

        return config;
      });

    return () => {
      axiosInstance.interceptors.request.eject(interceptorId);
    };
  }, [getToken, isLoaded, isSignedIn]);

  return null;
};

export default AxiosAuthInterceptor;
