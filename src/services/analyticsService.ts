import { apiRequest } from "./apiClient";
import type { PostsByStatus, TopCategory } from "../types/api";

export function getPostsByStatus(): Promise<PostsByStatus[]> {
  return apiRequest<PostsByStatus[]>("/api/analytics/by-status", { method: "GET" });
}

export function getTopCategories(): Promise<TopCategory[]> {
  return apiRequest<TopCategory[]>("/api/analytics/top-categories", { method: "GET" });
}
