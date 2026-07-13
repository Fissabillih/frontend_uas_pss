# TB Mulya Abadi — Frontend

Frontend web application for **TB Mulya Abadi** Material Store, built as a production-ready React + TypeScript SPA integrated with the existing backend REST API.

## Technology Stack

| Layer | Technology |
|---|---|
| Framework | React 18 |
| Build Tool | Vite 5 |
| Language | TypeScript (strict) |
| Routing | React Router DOM v6 |
| State / Server Cache | TanStack React Query v5 |
| HTTP Client | Axios |
| Forms | React Hook Form + Zod |
| Styling | TailwindCSS v3 |
| Animation | Framer Motion |
| Icons | Lucide React |
| Notifications | React Hot Toast |

---

## Project Structure

```
src/
├── api/              # Axios instance + API service modules
├── components/
│   ├── layout/       # Navbar, Footer
│   ├── products/     # ProductCard, ProductGrid
│   └── ui/           # Button, Input, Modal, Table, Badge, Pagination...
├── config/           # API base URL, endpoint map
├── constants/        # Store info, label maps, category icons
├── contexts/         # AuthContext (JWT + user state)
├── guards/           # AuthGuard, AdminGuard, GuestGuard
├── hooks/            # React Query hooks per domain
├── layouts/          # PublicLayout, AdminLayout
├── pages/
│   ├── admin/        # Dashboard, Products, Categories, Banners, Store, Users
│   ├── auth/         # Login, Register
│   ├── public/       # Home, Products, ProductDetail, Categories, About, Contact
│   └── user/         # Profile, Favorites
├── routes/           # Centralized router with lazy loading
├── styles/           # globals.css (Tailwind + custom)
├── types/            # Shared TypeScript interfaces
└── utils/            # cn, format, error helpers
```

---

## Installation

```bash
cd frontend
npm install
```

---

## Configuration

Copy the environment example file:

```bash
cp .env.example .env
```

Edit `.env`:

```env
VITE_API_URL=http://localhost:3000/api/v1
VITE_APP_NAME=TB Mulya Abadi
VITE_APP_VERSION=1.0.0
VITE_UPLOAD_PATH=http://localhost:3000/uploads
```

> Make sure the backend is running at `http://localhost:3000` before starting the frontend.

---

## Development

```bash
npm run dev
```

Opens at `http://localhost:5173`

---

## Production Build

```bash
npm run build
```

Output to `dist/`. Preview locally:

```bash
npm run preview
```

---

## Authentication

| Role | Credentials |
|---|---|
| Admin | `admin@tbmulyaabadi.com` / `Admin123!` |
| User | `user@tbmulyaabadi.com` / `User123!` |

### Token Flow
- Login → access token (15 min) + refresh token (7 days)
- Access token stored in `localStorage` as `tb_access_token`
- Axios interceptor automatically refreshes on 401
- Logout revokes refresh token on the backend

---

## Pages

### Public (no auth required)
| Route | Description |
|---|---|
| `/` | Home page with hero, categories, featured & newest products |
| `/products` | Full product catalog with search, filter, sort, pagination |
| `/products/:slug` | Product detail page |
| `/categories` | All categories grid |
| `/categories/:slug` | Category with its products |
| `/about` | Store profile, vision, mission |
| `/contact` | Contact form + map |

### Auth
| Route | Description |
|---|---|
| `/login` | Login (redirects if already logged in) |
| `/register` | Register |

### Protected (requires login)
| Route | Description |
|---|---|
| `/profile` | Edit profile + change password |
| `/favorites` | Saved favorite products |

### Admin (requires ADMIN role)
| Route | Description |
|---|---|
| `/admin` | Dashboard with statistics |
| `/admin/products` | Product CRUD |
| `/admin/categories` | Category CRUD |
| `/admin/banners` | Banner CRUD |
| `/admin/store` | Store profile editor |
| `/admin/users` | User management |
| `/admin/favorites` | Popular products overview |

---

## API Integration

All API calls go through `src/api/axios.ts` which handles:
- JWT injection on every request
- Automatic token refresh on 401
- Redirect to `/login` when refresh fails

Each domain has its own API module under `src/api/`:
- `auth.api.ts` — register, login, logout, refresh, me
- `product.api.ts` — CRUD, featured, newest, slug
- `category.api.ts` — CRUD, by-slug
- `banner.api.ts` — CRUD, active
- `store.api.ts` — get, update
- `user.api.ts` — profile, change-password, admin CRUD
- `favorite.api.ts` — toggle, check, list
- `dashboard.api.ts` — statistics

---

## Deployment (Vercel / Netlify)

1. Build the project: `npm run build`
2. Deploy the `dist/` folder
3. Set environment variables in the platform dashboard
4. Configure rewrite rule: all routes → `index.html`

**Vercel `vercel.json`:**
```json
{
  "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }]
}
```

---

## Browser Support

Chrome, Edge, Firefox, Brave (latest versions)

---

*Built for TB Mulya Abadi — Pusat Material Bangunan Terpercaya, Pemalang, Jawa Tengah*
