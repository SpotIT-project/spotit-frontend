import { apiRequest } from "./apiClient";
import type { Role, UserSummary } from "../types/api";

export function getUsers(): Promise<UserSummary[]> {
  return apiRequest<UserSummary[]>("/api/admin/users", { method: "GET" });
}

export function assignRole(userId: string, roleName: string): Promise<void> {
  return apiRequest<void>(`/api/admin/users/${userId}/role`, {
    method: "POST",
    body: JSON.stringify({ roleName }),
  });
}

export function getRoles(): Promise<Role[]> {
  return apiRequest<Role[]>("/api/admin/roles", { method: "GET" });
}

export function createRole(name: string): Promise<void> {
  return apiRequest<void>("/api/admin/roles", {
    method: "POST",
    body: JSON.stringify({ name }),
  });
}

export function deleteRole(roleName: string): Promise<void> {
  return apiRequest<void>(`/api/admin/roles/${encodeURIComponent(roleName)}`, {
    method: "DELETE",
  });
}

export function getPermissions(): Promise<string[]> {
  return apiRequest<string[]>("/api/admin/permissions", { method: "GET" });
}

export function addRoleClaim(roleName: string, permission: string): Promise<void> {
  return apiRequest<void>(`/api/admin/roles/${encodeURIComponent(roleName)}/claims`, {
    method: "POST",
    body: JSON.stringify({ permission }),
  });
}

export function removeRoleClaim(roleName: string, permission: string): Promise<void> {
  return apiRequest<void>(
    `/api/admin/roles/${encodeURIComponent(roleName)}/claims/${encodeURIComponent(permission)}`,
    { method: "DELETE" },
  );
}
