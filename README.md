# 🚀 LeetCode Clone

A full-stack LeetCode-style coding platform built with **Next.js 15**, **Clerk**, **Prisma**, and **Judge0**.

It enables users to solve coding problems in a real-time environment with a professional code editor, execution engine, and structured UI — closely replicating platforms like LeetCode.

---

## 🔗 Documentation

- 🐳 Judge0 setup instructions → [View Guide](./judge0.md)

---

## ✨ Features

### 🔐 Authentication

* Secure login/signup using Clerk
* Protected routes & session handling
* User-specific data (submissions, progress)

### 🧠 Problem System

* Problem descriptions with constraints & examples
* Difficulty levels (Easy / Medium / Hard)
* Clean and intuitive UI

### 💻 Code Editor

* Monaco Editor (VS Code-like experience)
* Syntax highlighting
* Multi-language support via Judge0

### ⚡ Code Execution

* Run code with custom input
* Submit solutions for evaluation
* Detailed execution results:

  * Output
  * Errors
  * Status (Accepted / WA / TLE, etc.)
* 🌐 Supports both self-hosted Judge0 and RapidAPI execution  

### 📊 Submissions & Tracking

* Submission history
* Per-problem result tracking
* Performance insights

### 🎨 UI/UX

* Built with **shadcn/ui + Radix UI**
* Fully responsive design
* Dark / Light mode support
* Toast notifications (Sonner)

---


## 🏗️ Tech Stack

**Frontend**

* Next.js 15 (App Router + Turbopack)
* React 19 + TypeScript
* Tailwind CSS v4
* shadcn/ui + Radix UI

**Backend**

* Next.js Server Actions / API Routes
* Prisma ORM

**Authentication**

* Clerk

**Code Execution**

* Judge0 (Docker-based)

**Forms & Validation**

* React Hook Form + Zod

**Other Tools**

* Monaco Editor
* Axios
* Recharts
* Resizable Panels


---

## 📸 Screenshots

### 🧠 Problem Page
![Problem Page](./screenshots/problem.png)

### 💻 Code Editor
![Code Editor](./screenshots/editor.png)

### 📊 Dashboard
![Dashboard](./screenshots/dashboard.png)

## ⚙️ Environment Variables

Create a `.env` file and copy values from `sample.env`:

```env
# Database (Docker Postgres)
DATABASE_URL="postgresql://postgres:postgres123@localhost:6001/leetcode?schema=public"

# Clerk
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY="your_clerk_publishable_key"
CLERK_SECRET_KEY="your_clerk_secret_key"

# Auth Routes (do not change)
NEXT_PUBLIC_CLERK_SIGN_IN_URL="/sign-in"
NEXT_PUBLIC_CLERK_SIGN_UP_URL="/sign-up"
NEXT_PUBLIC_CLERK_SIGN_IN_FALLBACK_REDIRECT_URL="/"
NEXT_PUBLIC_CLERK_SIGN_UP_FALLBACK_REDIRECT_URL="/"

# Judge0 (Local setup)
JUDGE0_API_URL="http://<YOUR_SERVER_IP>:2358"

# Optional (use only if using RapidAPI instead of self-hosted Judge0)
# RAPIDAPI_KEY=""
# RAPIDAPI_HOST="judge0-ce.p.rapidapi.com"

```

---

## 🧰 Prerequisites

Make sure you have the following installed on your system:

* **Node.js** (v18 or higher)
* **npm / yarn / pnpm**
* **Docker & Docker Compose** (required for PostgreSQL)

### Verify installation:

```bash
node -v
npm -v
docker --version
docker compose version
```

> ⚠️ Docker is required to run:
>
> * PostgreSQL database (via `docker-start`)


---


## 🚀 Getting Started

### 1️⃣ Clone Repository

```bash
git clone https://github.com/anuj2731997/leetcode-clone.git
cd leetcode-clone
```

### 2️⃣ Install Dependencies

```bash
npm install
```

### 3️⃣ Setup Database

```bash
# Start PostgreSQL container
npm run docker-start

# Run migrations
npm run prisma
```

### 4️⃣ Setup Judge0

This project uses Judge0 for code execution.

> ⚠️ **Important:** Judge0 requires a Linux environment (Ubuntu recommended).
> If you are using Windows, run it inside a **Virtual Machine (VirtualBox / VMware)** or use a native Linux setup.
> Native Windows execution is not supported by Judge0.

---

### 🐳 Option 1: Self-hosted Judge0 (Recommended)

Run Judge0 locally using Docker for full control and better performance.

👉 Follow the complete setup guide:
[Judge0 Setup Guide](./judge0.md)

---

### 🌐 Option 2: Use RapidAPI (No local setup)

If you don’t want to set up Judge0 locally, you can use **Judge0 via RapidAPI**.

#### Steps:

1. Create an account on RapidAPI
2. Subscribe to the Judge0 API
3. Get your API credentials

#### Add to `.env`:

```env
RAPIDAPI_KEY="your_rapidapi_key"
RAPIDAPI_HOST="judge0-ce.p.rapidapi.com"
```

#### API Differences:

* **POST (submit code):**

  ```
  /submissions/batch
  ```

* **GET (fetch result):**

  ```
  /submissions/batch?token=YOUR_TOKEN
  ```

#### Notes:

* No Docker or VM required
* Easier setup for beginners
* May have **rate limits** and **higher latency** compared to self-hosted

🔗 More details:
https://rapidapi.com/judge0-official/api/judge0-ce/playground/apiendpoint_2553301e-31a9-47e9-b8e9-82148465c885

---

### 5️⃣ Run Development Server

```bash
npm run dev
```

Visit:
👉 http://localhost:3000

---

## 🧪 Scripts

| Command                | Description                  |
| ---------------------- | ---------------------------- |
| `npm run dev`          | Start dev server (Turbopack) |
| `npm run build`        | Build application            |
| `npm run start`        | Start production server      |
| `npm run prisma`       | Run migrations + push schema |
| `npm run docker-start` | Start PostgreSQL container   |
| `npm run docker-stop`  | Stop PostgreSQL container    |

---

## 🔥 Key Highlights

* ⚡ Real-time code execution (Judge0)
* 🧩 Modular architecture (App Router + actions)
* 🖥️ Professional editor experience (Monaco)
* 🔐 Production-ready authentication (Clerk)
* 📈 Scalable and clean codebase

---

## 📌 Roadmap

* 🏆 Contest system
* 📈 Leaderboard
* 🤖 AI-based hints & explanations
* 💬 Discussion forum
* 📤 Code sharing

---

**Anuj**  
B.Tech CSE — IIIT Sonipat
---

## ⭐ Support

If you find this project useful, consider giving it a ⭐ on GitHub!
