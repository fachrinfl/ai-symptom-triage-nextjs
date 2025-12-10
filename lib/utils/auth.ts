import { login as apiLogin } from "@/lib/api/authApi";

const AUTH_KEY = "auth_token";

export const isAuthenticated = (): boolean => {
  if (typeof window === "undefined") return false;
  return !!localStorage.getItem(AUTH_KEY);
};

export const login = async (
  email: string,
  password: string
): Promise<boolean> => {
  try {
    const response = await apiLogin({ email, password });
    localStorage.setItem(AUTH_KEY, response.access_token);
    localStorage.setItem("isAuthenticated", "true");
    localStorage.setItem("userEmail", response.user.email);
    localStorage.setItem("userName", response.user.full_name);
    localStorage.setItem("userId", response.user.id);
    return true;
  } catch (error) {
    return false;
  }
};

export const logout = (): void => {
  localStorage.removeItem(AUTH_KEY);
  localStorage.removeItem("isAuthenticated");
  localStorage.removeItem("userEmail");
  localStorage.removeItem("userName");
  localStorage.removeItem("userId");
};

export const getAuthToken = (): string | null => {
  if (typeof window === "undefined") return null;
  return localStorage.getItem(AUTH_KEY);
};
