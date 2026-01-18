export const authEvent = new EventTarget();

export const setToken = (token: string) => {
  localStorage.setItem("accessToken", token);
  authEvent.dispatchEvent(new Event("auth-change"));
};

export const clearToken = () => {
  localStorage.removeItem("accessToken");
  authEvent.dispatchEvent(new Event("auth-change"));
};

export const isAuthenticated = () =>
  Boolean(localStorage.getItem("accessToken"));
