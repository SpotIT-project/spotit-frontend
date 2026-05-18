# SpotIt — Frontend

A civic issue reporting platform where citizens can report urban problems, track their status, and interact with city hall employees. Built with React 19 + TypeScript + Vite + MUI.

---

## Tech Stack

| Tool | Version | Purpose |
|------|---------|---------|
| React | 19 | UI framework |
| TypeScript | 6 | Type safety |
| Vite | 8 | Build tool / dev server |
| MUI (Material UI) | 9 | Admin & dashboard UI components |
| React Router | 7 | Client-side routing |

---

## Prerequisites

- **Node.js** 18+ and **npm**
- **SpotIt backend** running at `http://localhost:5246` (ASP.NET Core — start via Docker or `dotnet run`)

---

## Getting Started

### 1. Clone and install

```bash
git clone <repo-url>
cd spotit-frontend
npm install
```

### 2. Configure environment

Create a `.env` file at the project root (or it may already exist):

```env
VITE_API_URL=http://localhost:5246
```

### 3. Start the backend

In the `spotit-backend` project:

```bash
dotnet run
# or via Docker Compose
docker-compose up
```

### 4. Start the frontend

```bash
npm run dev
```

Open **http://localhost:5173** in your browser.

### Other scripts

| Command | Description |
|---------|-------------|
| `npm run build` | Type-check + production build (outputs to `dist/`) |
| `npm run preview` | Serve the production build locally |
| `npm run lint` | Run ESLint |

---

## Project Structure

```
src/
├── types/
│   └── api.ts              # All TypeScript interfaces (DTOs matching backend)
│
├── services/
│   ├── apiClient.ts        # Fetch wrapper: credentials, JSON headers, 401→refresh retry
│   ├── authService.ts      # register, login, logout, getMe
│   ├── postService.ts      # CRUD for posts, photo upload, likes, status updates
│   ├── commentService.ts   # getComments, addComment
│   ├── categoryService.ts  # getCategories
│   ├── analyticsService.ts # getPostsByStatus, getTopCategories
│   └── adminService.ts     # User role management, role/permission CRUD
│
├── context/
│   └── AuthContext.tsx     # Global auth state (user, login, logout, register)
│
├── components/
│   ├── Navbar.tsx          # Top nav — role-aware links (Admin, CityHall, Citizen)
│   ├── ProtectedRoute.tsx  # Redirects unauthenticated users to /login
│   ├── RoleRoute.tsx       # Redirects users without the required role to /
│   └── MuiThemeProvider.tsx# MUI dark/light theme following OS color scheme
│
├── pages/
│   ├── Home.tsx            # Issue feed with filter (latest / most popular)
│   ├── Login.tsx           # Login form
│   ├── Register.tsx        # Registration form (fullName, city, email, password)
│   ├── AddIssue.tsx        # Create a new issue report with photo upload
│   ├── IssueDetail.tsx     # Issue detail: photo, comments, likes, status history
│   ├── Profile.tsx         # Current user's profile info + logout
│   ├── Dashboard.tsx       # Analytics (Admin + CityHallEmployee only)
│   └── Admin.tsx           # User/role management (Admin only)
│
└── utils/
    └── postStatus.ts       # Status label/icon helpers (Romanian labels)
```

---

## Authentication

Authentication uses **JWT stored in HttpOnly cookies** — the browser handles the cookie automatically on every request. No tokens are stored in `localStorage`.

- On app load, `AuthContext` calls `GET /api/auth/me` to restore the session.
- On `401`, the API client automatically calls `POST /api/auth/refresh` and retries once.
- Protected pages use `<ProtectedRoute>` and `<RoleRoute>` wrappers.

---

## Roles

| Role | Access |
|------|--------|
| `Citizen` | Browse, create issues, comment, like |
| `CityHallEmployee` | + update issue status, view analytics dashboard |
| `Admin` | + full admin panel (manage users, roles, permissions) |

---

## Backend API

All API calls go to `VITE_API_URL` (default: `http://localhost:5246`). Key endpoints consumed:

| Feature | Endpoint |
|---------|----------|
| Auth | `/api/auth/register`, `/login`, `/logout`, `/me`, `/refresh` |
| Posts | `/api/posts` (GET, POST), `/api/posts/{id}` (GET, PATCH, DELETE) |
| Photo | `POST /api/posts/{id}/photo` |
| Comments | `/api/posts/{id}/comments` |
| Likes | `POST/DELETE /api/posts/{id}/like` |
| Status history | `GET /api/posts/{id}/status-history` |
| Categories | `GET /api/categories` |
| Analytics | `GET /api/analytics/posts-by-status`, `/top-categories` |
| Admin | `/api/admin/users`, `/api/admin/roles`, `/api/admin/permissions` |
