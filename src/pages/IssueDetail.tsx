import { useCallback, useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  deletePost,
  getPostById,
  getStatusHistory,
  likePost,
  unlikePost,
  updatePostStatus,
} from "../services/postService";
import { addComment, getComments } from "../services/commentService";
import { ApiError, getApiAssetUrl, getErrorMessage } from "../services/apiClient";
import { useAuth } from "../context/AuthContext";
import {
  STATUS_OPTIONS,
  statusIcon,
  statusLabel,
  statusNameLabel,
} from "../utils/postStatus";
import type { Comment, Post, StatusHistoryEntry } from "../types/api";
import "./IssueDetail.css";

const PLACEHOLDER_IMAGE = "https://placehold.jp/600x360.png?text=SpotIt";

function getLikedStorageKey(userId: string): string {
  return `spotit-liked-posts:${userId}`;
}

function getStoredLikedPosts(userId?: string): string[] {
  if (!userId) return [];

  try {
    return JSON.parse(localStorage.getItem(getLikedStorageKey(userId)) ?? "[]");
  } catch {
    return [];
  }
}

function isStoredLikedPost(userId: string | undefined, postId: string): boolean {
  return getStoredLikedPosts(userId).includes(postId);
}

function storeLikedPost(userId: string | undefined, postId: string) {
  if (!userId) return;
  const likedPosts = new Set(getStoredLikedPosts(userId));
  likedPosts.add(postId);
  localStorage.setItem(getLikedStorageKey(userId), JSON.stringify([...likedPosts]));
}

function removeStoredLikedPost(userId: string | undefined, postId: string) {
  if (!userId) return;
  const likedPosts = getStoredLikedPosts(userId).filter((id) => id !== postId);
  localStorage.setItem(getLikedStorageKey(userId), JSON.stringify(likedPosts));
}

function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString("ro-RO", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export default function IssueDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { user } = useAuth();
  const isStaff = user?.role === "Admin" || user?.role === "CityHallEmployee";

  const [post, setPost] = useState<Post | null>(null);
  const [comments, setComments] = useState<Comment[]>([]);
  const [history, setHistory] = useState<StatusHistoryEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [liked, setLiked] = useState(false);
  const [likes, setLikes] = useState(0);

  const [newComment, setNewComment] = useState("");
  const [commentLoading, setCommentLoading] = useState(false);
  const [commentError, setCommentError] = useState("");

  const [statusValue, setStatusValue] = useState(0);
  const [statusNote, setStatusNote] = useState("");
  const [statusLoading, setStatusLoading] = useState(false);
  const [statusError, setStatusError] = useState("");

  const [deleteError, setDeleteError] = useState("");

  const loadPost = useCallback(
    (postId: string) =>
      Promise.all([getPostById(postId), getStatusHistory(postId)]).then(
        ([postData, historyData]) => {
          setPost(postData);
          setLikes(postData.likesCount);
          setLiked(isStoredLikedPost(user?.id, postData.id));
          setStatusValue(postData.status);
          setHistory(historyData);
        },
      ),
    [user?.id],
  );

  useEffect(() => {
    if (!id) return;
    Promise.all([loadPost(id), getComments(id)])
      .then(([, commentData]) => {
        setError("");
        setComments(commentData.items);
      })
      .catch((err) => setError(getErrorMessage(err)))
      .finally(() => setLoading(false));
  }, [id, loadPost]);

  const handleToggleLike = async () => {
    if (!id) return;
    const wasLiked = liked;
    setLiked(!wasLiked);
    setLikes((n) => n + (wasLiked ? -1 : 1));
    try {
      await (wasLiked ? unlikePost(id) : likePost(id));
      if (wasLiked) {
        removeStoredLikedPost(user?.id, id);
      } else {
        storeLikedPost(user?.id, id);
      }
    } catch (err) {
      if (!wasLiked && err instanceof ApiError && [400, 409].includes(err.status)) {
        setLiked(true);
        setLikes((n) => n - 1);
        storeLikedPost(user?.id, id);
        return;
      }
      setLiked(wasLiked);
      setLikes((n) => n + (wasLiked ? 1 : -1));
    }
  };

  const handleAddComment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!id || !newComment.trim()) return;
    setCommentError("");
    setCommentLoading(true);
    try {
      await addComment(id, newComment.trim());
      setNewComment("");
      const refreshed = await getComments(id);
      setComments(refreshed.items);
    } catch (err) {
      setCommentError(getErrorMessage(err));
    } finally {
      setCommentLoading(false);
    }
  };

  const handleDelete = async () => {
    if (!id) return;
    if (!window.confirm("Sigur vrei să ștergi această problemă?")) return;
    setDeleteError("");
    try {
      await deletePost(id);
      navigate("/");
    } catch (err) {
      setDeleteError(getErrorMessage(err));
    }
  };

  const handleUpdateStatus = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!id) return;
    setStatusError("");
    setStatusLoading(true);
    try {
      await updatePostStatus(id, statusValue, statusNote.trim());
      setStatusNote("");
      await loadPost(id);
    } catch (err) {
      setStatusError(getErrorMessage(err));
    } finally {
      setStatusLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="issue-detail-container">
        <p>Se încarcă...</p>
      </div>
    );
  }

  if (error || !post) {
    return (
      <div className="issue-detail-container">
        <button className="back-link" onClick={() => navigate("/")}>
          ← Înapoi
        </button>
        <p style={{ color: "#e03131" }}>{error || "Problema nu a fost găsită."}</p>
      </div>
    );
  }

  const canDelete =
    user?.role === "Admin" || (!!post.authorId && post.authorId === user?.id);
  const photoUrl = getApiAssetUrl(post.photoUrl);

  return (
    <div className="issue-detail-container">
      <button className="back-link" onClick={() => navigate("/")}>
        ← Înapoi
      </button>

      {/* Post Card */}
      <div className="issue-detail-card">
        {photoUrl && (
          <div className="detail-image">
            <img
              src={photoUrl}
              alt={post.title}
              onError={(e) => {
                e.currentTarget.src = PLACEHOLDER_IMAGE;
              }}
            />
          </div>
        )}

        <div className="detail-category">{post.categoryName}</div>
        <h1 className="detail-title">{post.title}</h1>

        <div className="detail-status">
          <span>{statusIcon(post.status)}</span>
          <span>{statusLabel(post.status)}</span>
        </div>

        <div className="detail-meta">
          <span>{post.isAnonymous ? "Anonim" : post.authorName ?? "Anonim"}</span>
          <span>·</span>
          <span>{formatDate(post.createdAt)}</span>
        </div>

        <p className="detail-description">{post.description}</p>

        <div className="detail-actions">
          <button
            className={`like-button ${liked ? "liked" : ""}`}
            onClick={handleToggleLike}
          >
            <span>⭐</span>
            <span>{likes} susțineri</span>
          </button>
          {canDelete && (
            <button className="delete-button" onClick={handleDelete}>
              🗑 Șterge
            </button>
          )}
        </div>
        {deleteError && <p className="comment-error">{deleteError}</p>}
      </div>

      {/* Status Management — staff only */}
      {isStaff && (
        <div className="status-panel">
          <h2 className="status-panel-title">Actualizează statusul</h2>
          <form onSubmit={handleUpdateStatus} className="status-form">
            <select
              value={statusValue}
              onChange={(e) => setStatusValue(Number(e.target.value))}
            >
              {STATUS_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
            <input
              type="text"
              placeholder="Notă (opțional)"
              value={statusNote}
              onChange={(e) => setStatusNote(e.target.value)}
            />
            {statusError && <p className="comment-error">{statusError}</p>}
            <button type="submit" className="comment-submit" disabled={statusLoading}>
              {statusLoading ? "Se salvează..." : "Salvează statusul"}
            </button>
          </form>
        </div>
      )}

      {/* Status History */}
      <div className="status-history">
        <h2 className="status-panel-title">Istoric status</h2>
        {history.length === 0 && (
          <p className="comments-empty">Nicio modificare de status încă.</p>
        )}
        {history.map((entry) => (
          <div key={entry.id} className="history-item">
            <div className="history-status">{statusNameLabel(entry.newStatus)}</div>
            <div className="history-date">{formatDate(entry.changedAt)}</div>
            {entry.note && <div className="history-note">{entry.note}</div>}
          </div>
        ))}
      </div>

      {/* Comments */}
      <div className="comments-section">
        <h2 className="comments-title">Comentarii ({comments.length})</h2>

        <form onSubmit={handleAddComment} className="comment-form">
          <textarea
            placeholder="Scrie un comentariu..."
            value={newComment}
            onChange={(e) => setNewComment(e.target.value)}
            rows={3}
            required
          />
          {commentError && <p className="comment-error">{commentError}</p>}
          <button type="submit" className="comment-submit" disabled={commentLoading}>
            {commentLoading ? "Se trimite..." : "Trimite comentariu"}
          </button>
        </form>

        <div className="comments-list">
          {comments.length === 0 && (
            <p className="comments-empty">Niciun comentariu încă. Fii primul!</p>
          )}
          {comments.map((c) => (
            <div key={c.id} className="comment-item">
              <div className="comment-header">
                <span className="comment-author">{c.authorName}</span>
                {c.isOfficialResponse && (
                  <span className="comment-official">Răspuns oficial</span>
                )}
                <span className="comment-date">{formatDate(c.createdAt)}</span>
              </div>
              <p className="comment-content">{c.content}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
