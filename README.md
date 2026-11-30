# Store Rating Platform

A full-stack web app where users rate stores from 1 to 5. A single login serves three roles, and each role sees different features.

## Tech Stack
- **Backend:** Express.js, Prisma ORM, JWT, bcrypt, Zod
- **Database:** PostgreSQL
- **Frontend:** React (Vite), React Router, Axios

## Features by Role

**System Administrator**
- Dashboard with total users, stores and ratings
- Add users (normal, admin, owner) and stores
- List users and stores with filters (name, email, address, role) and sortable columns
- View user details (owners also show their store's rating)

**Normal User**
- Sign up and log in; change password
- View all stores, search by name or address
- Submit and modify a 1–5 rating per store
- See overall rating and own rating on each store

**Store Owner**
- Log in; change password
- Dashboard with the store's average rating and the list of users who rated it

## Validation Rules
| Field | Rule |
|---|---|
| Name | 20–60 characters |
| Address | Max 400 characters |
| Password | 8–16 characters, at least 1 uppercase and 1 special character |
| Email | Standard email format |
| Rating | Integer from 1 to 5 (also enforced by a DB CHECK constraint) |

Validation runs on both the frontend and the backend (Zod).

## Database Schema
- **User** (id, name, email *unique*, password *hashed*, address, role, createdAt)
- **Store** (id, name, email *unique*, address, ownerId *unique, FK → User*, createdAt)
- **Rating** (id, rating, userId *FK*, storeId *FK*, createdAt, updatedAt)
  - `UNIQUE(userId, storeId)`: one rating per user per store
  - `CHECK (rating BETWEEN 1 AND 5)`
  - Cascade delete on user and store

```
User 1 ──── 0..1 Store        (owner)
User 1 ──── * Rating * ──── 1 Store
```

## API Overview
| Method | Route | Role | Purpose |
|---|---|---|---|
| POST | /auth/signup | Public | Register a normal user |
| POST | /auth/login | Public | Log in, returns JWT |
| PUT | /auth/password | Any logged-in | Change password |
| GET | /admin/stats | Admin | Dashboard counts |
| GET/POST | /admin/users | Admin | List (filter and sort) / create user |
| GET | /admin/users/:id | Admin | User details |
| GET/POST | /admin/stores | Admin | List / create store |
| GET | /stores | User | List stores with search, overall and own rating |
| POST | /stores/:id/rating | User | Submit or update rating |
| GET | /owner/dashboard | Owner | Average rating and raters |

## Security
- Passwords hashed with bcrypt
- JWT authentication and role-based authorization middleware
- Prisma parameterised queries (no SQL injection)
- CORS restricted to the frontend origin
- Secrets kept in `.env` (not committed)

## Setup

### Prerequisites
Node.js 18+ and PostgreSQL.

### 1. Clone
```bash
git clone https://github.com/<your-username>/rating-app.git
cd rating-app
```

### 2. Backend
```bash
cd backend
npm install
copy .env.example .env      # on Mac/Linux: cp .env.example .env
```
Edit `.env` with your PostgreSQL password and a JWT secret, then:
```bash
npx prisma migrate deploy
npm run seed
npm run dev
```
API runs at http://localhost:5000

### 3. Frontend
```bash
cd frontend
npm install
npm run dev
```
App runs at http://localhost:5173

## Demo Accounts (created by the seed script)
| Role | Email | Password |
|---|---|---|
| Admin | admin@example.com | Admin@123 |
| Normal User | user@example.com | Admin@123 |
| Store Owner | owner@example.com | Admin@123 |