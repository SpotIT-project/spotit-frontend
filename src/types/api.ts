export interface RegisterRequest {
  fullName: string;
  email: string;
  password: string;
  city: string;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface AuthResponse {
  userId: string;
  email: string;
  fullName: string;
  role: string;
}

export interface UserProfile {
  id: string;
  email: string;
  fullName: string;
  city: string;
  role: string;
}

export interface Category {
  id: number;
  name: string;
  description: string;
  iconUrl?: string;
}

// Matches backend PostStatus enum (numeric values).
export const PostStatus = {
  Pending: 0,
  UnderReview: 1,
  InProgress: 2,
  Resolved: 3,
  Rejected: 4,
} as const;

export interface Post {
  id: string;
  title: string;
  description: string;
  categoryId: number;
  status: number;
  isAnonymous: boolean;
  createdAt: string;
  categoryName: string;
  likesCount: number;
  authorId?: string;
  authorName?: string;
  photoUrl?: string;
}

export interface CreatePostRequest {
  title: string;
  description: string;
  categoryId: number;
  isAnonymous: boolean;
}

export interface PagedResult<T> {
  items: T[];
  totalCount: number;
  page: number;
  pageSize: number;
  totalPages: number;
}

export interface Comment {
  id: string;
  content: string;
  authorName: string;
  isOfficialResponse: boolean;
  createdAt: string;
}

export interface StatusHistoryEntry {
  id: number;
  newStatus: string;
  note?: string;
  changedByUserId: string;
  changedAt: string;
}

export interface PostsByStatus {
  status: number;
  count: number;
}

export interface TopCategory {
  categoryName: string;
  postCount: number;
}

export interface UserSummary {
  id: string;
  email: string;
  fullName: string;
  city: string;
  role: string;
}

export interface Role {
  name: string;
  claims: string[];
}
