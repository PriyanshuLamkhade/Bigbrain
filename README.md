# Second Brain 🧠

A full-stack personal knowledge repository to store, organize, and share digital content from across the web (YouTube videos, tweets/X posts, Reddit links, and custom documents).

---

## 🚀 Features

- **Authentication & Security:** User registration and login using JWT and `bcrypt` password hashing with schema validation via `zod`.
- **Content Management:** Save links with titles and categorization (`youtube`, `tweet`, `reddit`, `other`).
- **Content Filtering:** Filter saved items by category from the dashboard sidebar.
- **Embedded Previews:** Responsive cards with embedded YouTube players and Twitter/X embeds.
- **Public Share Links:** Generate a unique shareable hash link to allow others to view your curated brain, or revoke sharing at any time.
- **Theme Support:** Dark and Light mode toggles.

---

## 🛠️ Tech Stack

### Frontend (`second-brain-fe/brainly-Frontend`)
- **Framework:** React 18 + Vite (TypeScript)
- **Styling:** Tailwind CSS + Vanilla CSS
- **Routing:** React Router v6
- **HTTP Client:** Axios

### Backend (`second-brain-be`)
- **Runtime:** Node.js + Express (TypeScript)
- **Database:** MongoDB via Mongoose ODM
- **Validation:** Zod
- **Auth:** JSON Web Tokens (`jsonwebtoken`) & `bcrypt`

---

## 📁 Project Structure

```text
Bigbrain/
├── second-brain-be/               # Express + TypeScript backend API
│   ├── src/
│   │   ├── config.ts              # JWT secret configuration
│   │   ├── db.ts                  # Mongoose models & schemas (Users, Contents, Links, Tags)
│   │   ├── index.ts               # Express routes & server entrypoint (Port 3000)
│   │   ├── middleware.ts          # JWT authentication middleware
│   │   ├── utils.ts               # Utility functions (random hash generator)
│   │   └── zod.ts                 # Input validation schemas
│   ├── package.json
│   └── tsconfig.json
│
└── second-brain-fe/
    └── brainly-Frontend/          # React + Vite frontend SPA
        ├── src/
        │   ├── components/        # UI components (SideBar, Card, Body, CreateContentModal)
        │   ├── hooks/             # Custom hooks (useContent)
        │   ├── pages/             # Dashboard, HomePage, SigninPage, SignupPage
        │   ├── App.tsx            # Route definitions
        │   └── config.ts          # Backend API endpoint configuration
        ├── package.json
        └── vite.config.ts
```

---

## ⚙️ Getting Started

### Prerequisites
- [Node.js](https://nodejs.org/) (v18+ recommended)
- [MongoDB](https://www.mongodb.com/) (local instance or MongoDB Atlas)

---

### 1. Backend Setup

1. Navigate to the backend directory:
   ```bash
   cd second-brain-be
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Configure environment variables:
   Create a `.env` file in `second-brain-be/`:
   ```env
   MONGODB_URL=mongodb://localhost:27017/Second-Brain
   ```

4. Build and start the backend server:
   ```bash
   npm run dev
   ```
   *Server runs at `http://localhost:3000`.*

---

### 2. Frontend Setup

1. Navigate to the frontend directory:
   ```bash
   cd second-brain-fe/brainly-Frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the Vite development server:
   ```bash
   npm run dev
   ```
   *Frontend will launch at `http://localhost:5173`.*

---

## 📡 API Endpoints

| Method | Endpoint | Description | Auth Required |
|---|---|---|:---:|
| `POST` | `/api/v1/signup` | Register a new user | ❌ |
| `POST` | `/api/v1/signin` | Log in and receive JWT token | ❌ |
| `POST` | `/api/v1/content` | Add new content link | ✅ |
| `GET` | `/api/v1/content` | Retrieve all content for user | ✅ |
| `DELETE` | `/api/v1/content?contentId=...` | Delete content item by ID | ✅ |
| `GET` | `/api/v1/allyoutube` | Filter YouTube content | ✅ |
| `GET` | `/api/v1/allx` | Filter X (Twitter) content | ✅ |
| `GET` | `/api/v1/allreddit` | Filter Reddit content | ✅ |
| `GET` | `/api/v1/allother` | Filter other content | ✅ |
| `POST` | `/api/v1/brain/share` | Enable (`share: true`) or revoke public link | ✅ |
| `GET` | `/api/v1/brain/:shareLink` | Fetch public shared brain content | ❌ |
