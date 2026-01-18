import type { LoginPayload } from "@/interfaces/login";
import { login } from "@/services/auth.service";
import { useMutation } from "@tanstack/react-query";

export function useLogin() {
  return useMutation({
    mutationFn: (payload: LoginPayload) => login(payload),
  });
}
