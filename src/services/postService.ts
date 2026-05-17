import { apiRequest } from "./apiClient";
import type { CreatePostRequest, PagedResult, Post, StatusHistoryEntry } from "../types/api";

export interface GetPostsParams {
  page?: number;
  pageSize?: number;
  categoryId?: number;
  sortByPopularity?: boolean;
  search?: string;
}

export function getPosts(params: GetPostsParams = {}): Promise<PagedResult<Post>> {
  const query = new URLSearchParams();
  if (params.page) query.set("Page", String(params.page));
  if (params.pageSize) query.set("PageSize", String(params.pageSize));
  if (params.categoryId) query.set("CategoryId", String(params.categoryId));
  if (params.sortByPopularity) query.set("SortByPopularity", "true");
  if (params.search) query.set("Search", params.search);

  const qs = query.toString();
  return apiRequest<PagedResult<Post>>(`/api/posts${qs ? `?${qs}` : ""}`, { method: "GET" });
}

export async function getPostsByAuthor(authorId: string): Promise<Post[]> {
  const firstPage = await getPosts({ page: 1, pageSize: 20 });
  const remainingPages = Array.from(
    { length: Math.max(0, firstPage.totalPages - 1) },
    (_, index) => index + 2,
  );

  const remainingResults = await Promise.all(
    remainingPages.map((page) => getPosts({ page, pageSize: 20 })),
  );

  return [firstPage, ...remainingResults]
    .flatMap((result) => result.items)
    .filter((post) => post.authorId === authorId);
}

export function getPostById(id: string): Promise<Post> {
  return apiRequest<Post>(`/api/posts/${id}`, { method: "GET" });
}

export function createPost(data: CreatePostRequest): Promise<{ id: string }> {
  return apiRequest<{ id: string }>("/api/posts", {
    method: "POST",
    body: JSON.stringify(data),
  });
}

export function updatePostStatus(
  id: string,
  newStatus: number,
  note?: string,
): Promise<void> {
  return apiRequest<void>(`/api/posts/${id}/status`, {
    method: "PATCH",
    body: JSON.stringify({ newStatus, note: note || null }),
  });
}

export function getStatusHistory(id: string): Promise<StatusHistoryEntry[]> {
  return apiRequest<StatusHistoryEntry[]>(`/api/posts/${id}/history`, { method: "GET" });
}

export function likePost(id: string): Promise<void> {
  return apiRequest<void>(`/api/posts/${id}/likes`, { method: "POST" });
}

export function unlikePost(id: string): Promise<void> {
  return apiRequest<void>(`/api/posts/${id}/likes`, { method: "DELETE" });
}

export function deletePost(id: string): Promise<void> {
  return apiRequest<void>(`/api/posts/${id}`, { method: "DELETE" });
}

export function uploadPhoto(postId: string, file: File): Promise<{ url: string }> {
  const form = new FormData();
  form.append("Photo", file);
  return apiRequest<{ url: string }>(`/api/posts/${postId}/photo`, {
    method: "POST",
    body: form,
  });
}
