import { apiRequest } from "./apiClient";
import type { Comment, PagedResult } from "../types/api";

export function getComments(
  postId: string,
  page = 1,
  pageSize = 20,
): Promise<PagedResult<Comment>> {
  return apiRequest<PagedResult<Comment>>(
    `/api/posts/${postId}/comments?page=${page}&pageSize=${pageSize}`,
    { method: "GET" },
  );
}

export function addComment(postId: string, content: string): Promise<void> {
  return apiRequest<void>(`/api/posts/${postId}/comments`, {
    method: "POST",
    body: JSON.stringify({ content }),
  });
}
