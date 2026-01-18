export interface UseLoginArgs {
  username: string;
  password: string;
}

// eslint-disable-next-line @typescript-eslint/no-empty-object-type
export interface LoginPayload extends UseLoginArgs {}

export interface LoginResponse {
  accessToken: string;
  refreshToken: string;
}
