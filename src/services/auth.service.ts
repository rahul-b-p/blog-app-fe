import type { ApiResponse } from "@/interfaces/apiResponse";
import type { LoginPayload, LoginResponse } from "@/interfaces/login";
import api from "@/lib/axios";

export const login = async (
  payload: LoginPayload
): Promise<ApiResponse<LoginResponse>> => {
  const { data } = await api.post<ApiResponse<LoginResponse>>(
    "/auth/sign-in",
    payload
  );
  return data;
};
