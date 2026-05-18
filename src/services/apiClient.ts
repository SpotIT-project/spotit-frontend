const API_URL = import.meta.env.VITE_API_URL;

export function getApiAssetUrl(url?: string | null): string | undefined {
  if (!url) {
    return undefined;
  }

  if (/^(https?:|data:|blob:)/i.test(url)) {
    return url;
  }

  if (!API_URL) {
    return url;
  }

  return `${API_URL.replace(/\/$/, "")}/${url.replace(/^\//, "")}`;
}

export class ApiError extends Error {
  status: number;
  errors?: Record<string, string[]>;

  constructor(status: number, message: string, errors?: Record<string, string[]>) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.errors = errors;
  }
}

async function parseError(res: Response): Promise<ApiError> {
  let message = res.statusText;
  let errors: Record<string, string[]> | undefined;
  try {
    const body = await res.json();
    if (Array.isArray(body)) {
      // ASP.NET Identity returns [{code, description}] on validation failure
      message = body
        .map((e: { description?: string }) => e.description)
        .filter(Boolean)
        .join(". ");
    } else {
      message = body.message ?? body.title ?? message;
      errors = body.errors;
    }
  } catch {
    // response had no JSON body
  }
  return new ApiError(res.status, message, errors);
}

function rawRequest(path: string, options: RequestInit): Promise<Response> {
  const isFormData = options.body instanceof FormData;
  return fetch(`${API_URL}${path}`, {
    ...options,
    credentials: "include",
    headers: {
      ...(isFormData ? {} : { "Content-Type": "application/json" }),
      ...options.headers,
    },
  });
}

export async function apiRequest<T>(path: string, options: RequestInit = {}): Promise<T> {
  let res = await rawRequest(path, options);

  // Access token expired: try one silent refresh, then retry the original request.
  if (res.status === 401 && path !== "/api/auth/refresh") {
    const refreshed = await rawRequest("/api/auth/refresh", { method: "POST" });
    if (refreshed.ok) {
      res = await rawRequest(path, options);
    }
  }

  if (!res.ok) {
    throw await parseError(res);
  }

  if (res.status === 204) {
    return undefined as T;
  }
  const text = await res.text();
  return (text ? JSON.parse(text) : undefined) as T;
}

export function getErrorMessage(err: unknown): string {
  if (err instanceof ApiError) {
    if (err.errors) {
      const first = Object.values(err.errors)[0];
      if (first?.length) return first[0];
    }
    return err.message;
  }
  return "A apărut o eroare. Încearcă din nou.";
}
