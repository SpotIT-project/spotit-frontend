import { apiRequest } from "./apiClient";
import type { Category } from "../types/api";

export function getCategories(): Promise<Category[]> {
  return apiRequest<Category[]>("/api/categories", { method: "GET" });
}
