import { apiRequest } from "./apiClient";
import type { AuthResponse, LoginRequest, RegisterRequest, UserProfile } from "../types/api";

export function register(data: RegisterRequest): Promise<void> {
  return apiRequest<void>("/api/auth/register", {
    method: "POST",
    body: JSON.stringify(data),
  });
}

export function login(data: LoginRequest): Promise<AuthResponse> {
  return apiRequest<AuthResponse>("/api/auth/login", {
    method: "POST",
    body: JSON.stringify(data),
  });
}

export function logout(): Promise<void> {
  return apiRequest<void>("/api/auth/logout", { method: "POST" });
}

export function getMe(): Promise<UserProfile> {
  return apiRequest<UserProfile>("/api/auth/me", { method: "GET" });
}
