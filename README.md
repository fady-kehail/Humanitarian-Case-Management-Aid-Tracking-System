<div align="center">

# 🌍 Humanitarian Case Management & Aid Tracking System

**A production-ready, full-stack platform empowering humanitarian organizations to manage cases, track beneficiaries, and distribute aid with precision and accountability.**

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![Node](https://img.shields.io/badge/node-%3E%3D18.0.0-brightgreen.svg)
![TypeScript](https://img.shields.io/badge/TypeScript-5.4-3178C6?logo=typescript&logoColor=white)
![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-16-4169E1?logo=postgresql&logoColor=white)
![Prisma](https://img.shields.io/badge/Prisma-5-2D3748?logo=prisma&logoColor=white)

</div>

---

## 📋 Table of Contents

- [Overview](#-overview)
- [Features](#-features)
- [Tech Stack](#-tech-stack)
- [Architecture](#-architecture)
- [Project Structure](#-project-structure)
- [Getting Started](#-getting-started)
  - [Prerequisites](#prerequisites)
  - [Installation](#installation)
  - [Environment Variables](#environment-variables)
  - [Database Setup](#database-setup)
  - [Running the Application](#running-the-application)
- [API Reference](#-api-reference)
- [Demo Account](#-demo-account)
- [Scripts Reference](#-scripts-reference)
- [Security](#-security)
- [Contributing](#-contributing)
- [License](#-license)

---

## 🌐 Overview

The **Humanitarian Case Management & Aid Tracking System** is an enterprise-grade platform built for NGOs, relief agencies, and humanitarian operations. It provides a centralized hub for managing beneficiary profiles, coordinating aid distribution, monitoring case progress, and maintaining audit trails — all through a modern, intuitive interface.

### Why This System?

- **Accountability**: Every action is logged, giving organizations complete traceability of aid distribution.
- **Scalability**: Built on a battle-tested stack (Node.js, PostgreSQL, Prisma) designed to handle thousands of records.
- **Security**: JWT-based authentication with role-based access control (RBAC) and bcrypt password hashing.
- **Usability**: A polished React + Tailwind UI that field workers and administrators can navigate with ease.

---

## ✨ Features

| Feature | Description |
|---|---|
| 📊 **Dynamic Dashboard** | Real-time statistics on active cases, aid distributed, and beneficiary counts |
| 👥 **Beneficiary Management** | Full CRUD for individual and family beneficiary profiles |
| 📦 **Aid Tracking** | Record and categorize food, medical, financial, and shelter aid distributions |
| 📄 **Case Management** | End-to-end lifecycle tracking from opening through resolution |
| 🛡️ **Role-Based Access Control** | Granular permissions for Admins, Managers, and Field Workers |
| 👤 **User Administration** | Admin panel for managing system users and roles |
| 📝 **Audit Logging** | Tamper-evident logs for all create, update, and delete operations |
| 🔒 **Secure Authentication** | JWT access + refresh token flow with bcrypt password hashing |
| 🚫 **Demo Mode** | Read-only demo account for stakeholder demonstrations |

---

## 🛠️ Tech Stack

### Frontend

| Technology | Version | Purpose |
|---|---|---|
| [React](https://reactjs.org/) | 18 | UI framework |
| [TypeScript](https://www.typescriptlang.org/) | 5.4 | Type safety |
| [Vite](https://vitejs.dev/) | 5 | Build tool & dev server |
| [Tailwind CSS](https://tailwindcss.com/) | 3.4 | Utility-first styling |
| [Zustand](https://github.com/pmndrs/zustand) | 4.5 | Global state management |
| [TanStack Query](https://tanstack.com/query/latest) | 5 | Server state & caching |
| [React Router](https://reactrouter.com/) | 6 | Client-side routing |
| [React Hook Form](https://react-hook-form.com/) | 7 | Form management |
| [Recharts](https://recharts.org/) | 2 | Data visualization |
| [Axios](https://axios-http.com/) | 1.6 | HTTP client |
| [Lucide React](https://lucide.dev/) | 0.37 | Icon library |

### Backend

| Technology | Version | Purpose |
|---|---|---|
| [Node.js](https://nodejs.org/) | ≥18 | Runtime environment |
| [Express](https://expressjs.com/) | 4.19 | HTTP server framework |
| [TypeScript](https://www.typescriptlang.org/) | 5.4 | Type safety |
| [PostgreSQL](https://www.postgresql.org/) | 16 | Primary database |
| [Prisma](https://www.prisma.io/) | 5.22 | ORM & migrations |
| [Zod](https://zod.dev/) | 3.23 | Request validation |
| [JWT](https://jwt.io/) | jsonwebtoken 9 | Authentication |
| [bcryptjs](https://github.com/dcodeIO/bcrypt.js) | 2.4 | Password hashing |
| [Helmet](https://helmetjs.github.io/) | 7 | HTTP security headers |
| [Winston](https://github.com/winstonjs/winston) | 3.13 | Structured logging |
| [Jest](https://jestjs.io/) | 29 | Testing framework |

---

## 🏗️ Architecture

```
┌─────────────────────────────────────────────────────┐
│                    CLIENT BROWSER                    │
│              React + Vite (Port 5173)                │
└──────────────────────┬──────────────────────────────┘
                       │  REST API (JSON)
                       ▼
┌─────────────────────────────────────────────────────┐
│                  EXPRESS API SERVER                  │
│                    (Port 5000)                       │
│  ┌───────────┐  ┌──────────┐  ┌───────────────────┐ │
│  │  Routes   │→ │Middleware│→ │   Controllers      │ │
│  └───────────┘  └──────────┘  └────────┬──────────┘ │
│                                        │             │
│  ┌─────────────────────────────────────▼──────────┐ │
│  │                   Services Layer                │ │
│  │  Auth │ Beneficiary │ Case │ Aid │ Admin │ Audit│ │
│  └────────────────────────┬───────────────────────┘ │
│                           │ Prisma ORM              │
└───────────────────────────┼─────────────────────────┘
                            ▼
┌─────────────────────────────────────────────────────┐
│                   PostgreSQL Database                │
│   Users │ Beneficiaries │ Cases │ Aid │ AuditLogs   │
└─────────────────────────────────────────────────────┘
```

**Request Lifecycle:**
1. The React frontend makes authenticated HTTP requests via Axios.
2. Express routes pass requests through authentication and validation middleware.
3. Controllers delegate business logic to the service layer.
4. Services interact with PostgreSQL through the Prisma ORM.
5. Responses are serialized and returned; all mutating actions are audit-logged.

---

## 📁 Project Structure

```text
Humanitarian Case Management & Aid Tracking System/
│
├── backend/                          # Node.js + Express API
│   ├── prisma/
│   │   ├── schema.prisma             # Database schema & model definitions
│   │   └── seed.ts                   # Database seeding script
│   ├── src/
│   │   ├── app.ts                    # Express application entry point
│   │   ├── config/                   # Environment & app configuration
│   │   ├── controllers/              # HTTP request handlers
│   │   │   ├── auth.controller.ts
│   │   │   ├── beneficiary.controller.ts
│   │   │   ├── case.controller.ts
│   │   │   ├── aid.controller.ts
│   │   │   ├── dashboard.controller.ts
│   │   │   └── admin.controller.ts
│   │   ├── middleware/               # Express middleware
│   │   │   ├── auth.middleware.ts    # JWT verification
│   │   │   ├── role.middleware.ts    # RBAC enforcement
│   │   │   ├── validate.middleware.ts# Zod schema validation
│   │   │   └── error.middleware.ts  # Global error handler
│   │   ├── routes/                   # API route definitions
│   │   │   ├── auth.routes.ts
│   │   │   ├── beneficiary.routes.ts
│   │   │   ├── case.routes.ts
│   │   │   ├── aid.routes.ts
│   │   │   ├── dashboard.routes.ts
│   │   │   └── admin.routes.ts
│   │   ├── services/                 # Business logic layer
│   │   ├── validators/               # Zod validation schemas
│   │   └── utils/                   # Shared utilities (logger, JWT, etc.)
│   ├── logs/                         # Runtime log files (gitignored)
│   ├── .env.example                  # Environment variable template
│   ├── nodemon.json                  # Nodemon watch configuration
│   ├── tsconfig.json                 # TypeScript configuration
│   └── package.json
│
├── frontend/                         # React + Vite SPA
│   ├── src/
│   │   ├── App.tsx                   # Root component & routing
│   │   ├── main.tsx                  # Application entry point
│   │   ├── api/                      # Axios API client modules
│   │   │   ├── auth.ts
│   │   │   ├── beneficiaries.ts
│   │   │   ├── cases.ts
│   │   │   ├── aid.ts
│   │   │   └── dashboard.ts
│   │   ├── components/               # Reusable UI components
│   │   ├── pages/                    # Page-level route components
│   │   │   ├── LoginPage.tsx
│   │   │   ├── DashboardPage.tsx
│   │   │   ├── BeneficiariesPage.tsx
│   │   │   ├── CasesPage.tsx
│   │   │   ├── AidPage.tsx
│   │   │   └── AdminPage.tsx
│   │   ├── store/                    # Zustand global state
│   │   └── types/                    # TypeScript interfaces & types
│   ├── index.html
│   ├── vite.config.ts
│   ├── tailwind.config.js
│   └── package.json
│
├── .gitignore
└── README.md
```

---

## 🚀 Getting Started

### Prerequisites

Ensure the following are installed on your machine:

- **[Node.js](https://nodejs.org/)** v18.0.0 or higher
- **[npm](https://www.npmjs.com/)** v9+ (bundled with Node.js)
- **[PostgreSQL](https://www.postgresql.org/download/)** v14 or higher (running locally or via a cloud provider)
- **[Git](https://git-scm.com/)** for cloning the repository

Verify your setup:
```bash
node --version   # should output v18.x.x or higher
npm --version    # should output 9.x.x or higher
psql --version   # should output 14.x or higher
```

---

### Installation

**1. Clone the repository**
```bash
git clone <repository-url>
cd "Humanitarian Case Management and Aid Tracking System"
```

**2. Install backend dependencies**
```bash
cd backend
npm install
```

**3. Install frontend dependencies**
```bash
cd ../frontend
npm install
```

---

### Environment Variables

**Backend** — Copy the example file and fill in your values:
```bash
cd backend
cp .env.example .env
```

Open `backend/.env` and configure:

```env
# Server
PORT=5000
NODE_ENV=development

# Database — replace with your actual PostgreSQL credentials
DATABASE_URL="postgresql://postgres:yourpassword@localhost:5432/humanitarian_db?schema=public"

# Authentication — use long, random secrets (minimum 32 characters)
JWT_ACCESS_SECRET="generated-secure-random-string-min-32-chars"
JWT_REFRESH_SECRET="another-generated-secure-random-string-min-32-chars"
JWT_ACCESS_EXPIRY="15m"
JWT_REFRESH_EXPIRY="7d"

# Logging
LOG_LEVEL="info"
```

> **Security tip:** Generate secrets with `node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"` — never commit `.env` to version control.

**Frontend** — Create a `.env` file in the `frontend/` directory:
```env
VITE_API_URL=http://localhost:5000/api
```

---

### Database Setup

**1. Create the PostgreSQL database**
```bash
psql -U postgres -c "CREATE DATABASE humanitarian_db;"
```

**2. Push the Prisma schema to the database**
```bash
cd backend
npm run db:push
```

**3. Seed the database with initial data**
```bash
npm run db:seed
```

**4. (Optional) Open Prisma Studio for a visual database browser**
```bash
npm run db:studio
```

---

### Running the Application

Open **two terminal windows**:

**Terminal 1 — Start the backend API server:**
```bash
cd backend
npm run dev
```
The API will be available at: `http://localhost:5000`

**Terminal 2 — Start the frontend development server:**
```bash
cd frontend
npm run dev
```
The application will be available at: `http://localhost:5173`

---

## 📡 API Reference

All API endpoints are prefixed with `/api`. Protected routes require a valid `Authorization: Bearer <token>` header.

### Authentication

| Method | Endpoint | Description | Auth Required |
|---|---|---|---|
| `POST` | `/api/auth/login` | Login and receive access + refresh tokens | No |
| `POST` | `/api/auth/refresh` | Refresh an expired access token | No |
| `POST` | `/api/auth/logout` | Invalidate refresh token | Yes |
| `GET` | `/api/auth/me` | Get current authenticated user | Yes |

### Beneficiaries

| Method | Endpoint | Description | Auth Required |
|---|---|---|---|
| `GET` | `/api/beneficiaries` | List all beneficiaries (paginated) | Yes |
| `POST` | `/api/beneficiaries` | Register a new beneficiary | Yes |
| `GET` | `/api/beneficiaries/:id` | Get a single beneficiary by ID | Yes |
| `PUT` | `/api/beneficiaries/:id` | Update beneficiary details | Yes |
| `DELETE` | `/api/beneficiaries/:id` | Delete a beneficiary record | Admin |

### Cases

| Method | Endpoint | Description | Auth Required |
|---|---|---|---|
| `GET` | `/api/cases` | List all cases | Yes |
| `POST` | `/api/cases` | Open a new case | Yes |
| `GET` | `/api/cases/:id` | Get case details | Yes |
| `PUT` | `/api/cases/:id` | Update case status/information | Yes |
| `DELETE` | `/api/cases/:id` | Archive a case | Admin |

### Aid Distribution

| Method | Endpoint | Description | Auth Required |
|---|---|---|---|
| `GET` | `/api/aid` | List all aid records | Yes |
| `POST` | `/api/aid` | Record a new aid distribution | Yes |
| `GET` | `/api/aid/:id` | Get aid record details | Yes |
| `PUT` | `/api/aid/:id` | Update an aid record | Yes |

### Dashboard

| Method | Endpoint | Description | Auth Required |
|---|---|---|---|
| `GET` | `/api/dashboard/stats` | Aggregate statistics for the dashboard | Yes |

### Administration

| Method | Endpoint | Description | Auth Required |
|---|---|---|---|
| `GET` | `/api/admin/users` | List all system users | Admin |
| `POST` | `/api/admin/users` | Create a new user | Admin |
| `PUT` | `/api/admin/users/:id` | Update user roles or details | Admin |
| `DELETE` | `/api/admin/users/:id` | Deactivate a user | Admin |
| `GET` | `/api/admin/audit-logs` | View system audit logs | Admin |

---

## 🎭 Demo Account

A read-only demo account is available for evaluation purposes. Demo accounts can explore the full interface but **cannot create, update, or delete any records**.

| Field | Value |
|---|---|
| **Email** | `demo@system.org` |
| **Password** | `Demo@1234` |
| **Role** | Viewer (read-only) |

> Use the **"Demo Login"** button on the login page for instant one-click access.

---

## 📜 Scripts Reference

### Backend (`cd backend`)

| Command | Description |
|---|---|
| `npm run dev` | Start development server with hot-reload (nodemon) |
| `npm run build` | Compile TypeScript to JavaScript in `dist/` |
| `npm start` | Start the compiled production server |
| `npm run db:push` | Sync Prisma schema to the database (no migration history) |
| `npm run db:seed` | Populate the database with seed data |
| `npm run db:studio` | Open Prisma Studio (visual DB browser) |
| `npm test` | Run the Jest test suite |

### Frontend (`cd frontend`)

| Command | Description |
|---|---|
| `npm run dev` | Start Vite development server with HMR |
| `npm run build` | Build optimized production bundle to `dist/` |
| `npm run preview` | Preview the production build locally |

---

## 🔒 Security

This system follows security best practices:

- **Authentication**: Stateless JWT with short-lived access tokens (15 min) and longer refresh tokens (7 days).
- **Password Security**: Passwords hashed with bcryptjs using adaptive cost factor.
- **HTTP Headers**: Helmet.js sets secure HTTP headers (CSP, HSTS, X-Frame-Options, etc.).
- **Input Validation**: All incoming request bodies are validated using Zod schemas before reaching business logic.
- **RBAC**: Role-based middleware restricts sensitive endpoints to authorized roles only.
- **Audit Logging**: All state-mutating actions are recorded with timestamp, actor, and operation details.
- **CORS**: Configured to allow only trusted origins.
- **Secrets Management**: Secrets are loaded from environment variables — never hardcoded.

### Production Hardening Checklist

- [ ] Set `NODE_ENV=production` in your production environment
- [ ] Use strong, randomly generated JWT secrets (≥64 bytes)
- [ ] Configure PostgreSQL with a dedicated user with least-privilege access
- [ ] Enable SSL/TLS for the database connection (`?sslmode=require`)
- [ ] Place the API behind a reverse proxy (e.g., Nginx) with rate limiting
- [ ] Enable HTTPS with a valid TLS certificate (e.g., via Let's Encrypt)
- [ ] Restrict CORS to your production frontend domain
- [ ] Set up log rotation for the `logs/` directory
- [ ] Monitor with an APM or error tracking service (e.g., Sentry)

---

## 🤝 Contributing

Contributions are welcome and appreciated! Please follow these steps:

1. **Fork** the repository and create a feature branch:
   ```bash
   git checkout -b feature/your-feature-name
   ```
2. **Commit** your changes with a clear, descriptive message:
   ```bash
   git commit -m "feat: add bulk aid import functionality"
   ```
3. **Push** to your fork and open a **Pull Request** against `main`.
4. Ensure your PR includes:
   - A clear description of what was changed and why
   - Any relevant tests
   - Updated documentation if applicable

Please follow the [Conventional Commits](https://www.conventionalcommits.org/en/v1.0.0/) specification for commit messages.

---

## 📄 License

This project is licensed under the **MIT License** — see the [LICENSE](./LICENSE) file for details.

---

<div align="center">
  <sub>Built with ❤️ to support humanitarian operations worldwide.</sub>
</div>
