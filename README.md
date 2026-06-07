# 🚀 Full-Stack Job Board Application: Developer Explainer & Interview Guide

This guide is designed to explain **everything** about this project. Whether you're setting it up, explaining it to an interviewer, or learning full-stack web development for the first time, this document has you covered.

---

## 📂 Project Architecture & Directory Structure

This project uses a monorepo-style structure, separating the **Frontend** (React + Vite client) and the **Backend** (Node.js + Express API server).

```text
job-board/
├── backend/                   # 🖥️ Node.js + Express + MongoDB Server
│   ├── src/
│   │   ├── config/            # Database configurations (Mongoose connection)
│   │   ├── controllers/       # Business logic (processes requests, query database, returns responses)
│   │   ├── middleware/        # Middlewares (authentication, validations, error handling)
│   │   ├── models/            # Database Models/Schemas (User, Job, Application)
│   │   ├── routes/            # Express endpoint route definitions
│   │   ├── utils/             # Helper functions (JWT token generation)
│   │   ├── validations/       # Schema validation using Zod
│   │   ├── app.js             # Express app setup and middleware configuration
│   │   └── server.js          # Entry point for starting the HTTP server
│   ├── .env                   # Environment variables (DB URI, Secrets) - git ignored
│   └── package.json           # Backend dependencies and run scripts
│
├── frontend/                  # 🎨 React 19 + Tailwind CSS v4 + Vite Client
│   ├── src/
│   │   ├── api/               # Axios client instance with headers interceptors
│   │   ├── components/        # Reusable UI components (Navbar, JobCard)
│   │   ├── context/           # React Context (AuthContext for user state)
│   │   ├── pages/             # Page components (Dashboards, Login, Register, Job details)
│   │   ├── routes/            # Client-side route protections (ProtectedRoute)
│   │   ├── App.jsx            # React router page mapping & layout skeleton
│   │   ├── main.jsx           # Mounts the React virtual DOM onto index.html
│   │   └── index.css          # Tailwind CSS global styles
│   └── package.json           # Frontend dependencies and run scripts
```

---

## 🛠️ Step-by-Step Installation & Local Run Setup

To run this application locally on your machine, follow these instructions step-by-step:

### 1️⃣ Run the Backend API Server
1. Open a terminal and navigate to the `backend` folder:
   ```bash
   cd backend
   ```
2. Install the node packages:
   ```bash
   npm install
   ```
3. Configure the `.env` file inside the `backend` folder:
   Create a `.env` file (if it doesn't already exist) with the following content:
   ```env
   PORT=5000
   MONGO_URI=your_mongodb_connection_string
   JWT_SECRET=supersecretkey
   NODE_ENV=development
   ```
   *(Note: The project comes pre-configured with a default working MongoDB URI, but you can change it to your own Local MongoDB or MongoDB Atlas instance).*
4. Start the server in development mode (it will auto-restart when files change using `nodemon`):
   ```bash
   npm run dev
   ```
   The backend will be running at: `http://localhost:5000`

---

### 2️⃣ Run the Frontend React Web Client
1. Open a **new, separate** terminal window and navigate to the `frontend` folder:
   ```bash
   cd frontend
   ```
2. Install the node packages:
   ```bash
   npm install
   ```
3. Start the Vite development server:
   ```bash
   npm run dev
   ```
4. Open the link displayed in the terminal (usually `http://localhost:5173`) in your browser.

---

## 🖥️ Backend Deep-Dive: How the Server Works

The backend follows an **MVC (Model-View-Controller)** pattern. Since the backend is a REST API, the "View" is replaced by JSON responses sent to the React frontend.

### 1. Database Layer: Models (`src/models/`)
We use **Mongoose** to define schemas for MongoDB:
*   **`User.js`**: Stores users. Contains `name`, `email` (unique & lowercase), `password` (hashed for security), and `role` (`"candidate"` or `"company"`).
*   **`Job.js`**: Stores job posts created by companies. Contains `title`, `description`, `location`, `salary`, `skills` (an array of tags), `status` (`"open"` or `"closed"`), and `companyId` (a link referencing the User model).
*   **`Application.js`**: Tracks which candidate applied to which job. Contains references to `candidateId` (User) and `jobId` (Job), a `status` (`"Applied"`, `"Under Review"`, `"Interview"`, `"Rejected"`, `"Accepted"`), and a **compound unique database index** (`candidateId: 1, jobId: 1`) to ensure a candidate cannot apply to the same job twice at the database level!

### 2. Validation Layer (`src/validations/` & `src/middleware/validate.middleware.js`)
Rather than verifying request parameters manually inside the controllers, we use **Zod** schema validation.
*   Zod checks that passwords are at least 6 characters, emails are formatted properly, names are provided, and inputs conform to standard schemas.
*   The `validate` middleware automatically runs incoming `req.body`, `req.params`, or `req.query` through a schema. If validation fails, it intercepts the request and sends a formatted `400 Bad Request` error back to the client immediately.

### 3. Middleware Layer (`src/middleware/`)
Middlewares are functions that intercept a request *before* it reaches the controller logic:
*   **`auth.middleware.js`**: Extracts the JWT token from the `Authorization: Bearer <token>` header, decodes it, verifies its authenticity using `JWT_SECRET`, and attaches the decoded user data (`req.user`) to the request object. If the token is missing or invalid, it returns `401 Unauthorized`.
*   **`role.middleware.js`**: Checks if the user's role (stored in `req.user.role`) is authorized for the route. For example, creating a job requires `authorize("company")`, whereas applying to a job requires `authorize("candidate")`. If not matched, it blocks the request with `403 Forbidden`.
*   **`error.middleware.js`**: Catch-all global error handler. If any controller throws an unexpected error, it catches it and sends a clean `500 Internal Server Error` instead of crashing the Node.js server process.

### 4. Controller Layer (`src/controllers/`)
This contains the core logic:
*   **`auth.controller.js`**:
    *   `register`: Checks if the email is already in the database. If not, hashes the password using **Bcrypt.js** with 10 salt rounds, creates the user, generates a JWT token, and returns user details.
    *   `login`: Finds the user by email, compares the provided password with the hashed database password, generates a JWT token, and returns user details.
*   **`job.controller.js`**: Handles job creation, updating, deleting, listing with filters/search (case-insensitive keyword & location filtering using MongoDB regex queries), and pagination.
*   **`application.controller.js`**: Handles job applications, dashboard lists for candidates, job applicant tracking lists for companies, status updates, and application withdrawals.

---

## 🎨 Frontend Deep-Dive: How React Works

The frontend is built using **React 19** and **Vite** for optimized assets compilation.

### 1. State Management & Authentication (`src/context/AuthContext.jsx`)
To prevent "prop drilling" (passing user data down manually through every component), the project uses **React Context**:
*   The `AuthProvider` wraps the entire application. It manages a `user` state and a `loading` state.
*   It exposes `user`, `login(data)`, and `logout()` functions via the custom hook `useAuth()`.
*   On component mount (in a `useEffect`), it looks in the browser's `localStorage` to see if a token and user object are saved. If so, it restores the session so the user stays logged in even after refreshing the page.

### 2. Client-Side Routing (`src/App.jsx` & `src/routes/ProtectedRoute.jsx`)
*   We use **React Router DOM (v7)** to handle URL navigation without refreshing the browser window.
*   **`ProtectedRoute.jsx`** acts as a route guard. If an unauthenticated user tries to visit a dashboard, it redirects them to `/login`. It also ensures a Candidate cannot access Company dashboards (`/company`), and vice-versa, redirecting unauthorized roles to the public job listings home page.

### 3. API Communication (`src/api/axios.js`)
We use **Axios** to send HTTP requests to the backend server.
*   To keep requests clean, we created a single configured Axios instance.
*   An **Axios Request Interceptor** is configured: before *any* request leaves the frontend, it checks `localStorage` for a saved JSON Web Token (`token`). If a token exists, it automatically attaches it to the request's HTTP headers:
    ```javascript
    config.headers.Authorization = `Bearer ${token}`;
    ```
    This keeps controllers authorized without writing header injection code on every single API call.

### 4. Pages and Forms
*   **`Jobs.jsx`**: Home page containing the list of open jobs. Supports search filters (by keyword and location) and pagination.
*   **`Login.jsx` & `Register.jsx`**: Secure form entries powered by `react-hook-form` to track input fields easily, displaying toasts on success or error.
*   **`CandidateDashboard.jsx`**: Allows candidate users to see all jobs they have applied to, and provides a "Withdraw" button to delete their application.
*   **`CompanyDashboard.jsx`**: Allows company users to see all jobs they have posted, view details, change job statuses, edit descriptions, or click "View Applicants" to see candidates.
*   **`Applicants.jsx`**: Allows companies to view all candidates for a job and alter their application state (e.g. advance them to "Interview" or "Accepted").

---

## 🧠 Core Web Development Concepts Explained for Beginners

If an interviewer asks you how basic web concepts work, here is your cheat sheet:

### 🧩 What is Node.js and Express?
*   **Node.js**: Normally, JavaScript can only run inside a web browser (like Chrome or Safari). Node.js is a runtime environment that lets us run JavaScript code directly on our computer/server. This allows us to write backend servers, interact with databases, and handle operating system files in JS.
*   **Express.js**: Writing raw HTTP server code in Node.js is complex and repetitive. Express is a minimalist framework built on top of Node.js that simplifies handling URLs, routing HTTP methods (GET, POST, PUT, DELETE), and writing middlewares.

### 🛡️ How does JWT Authentication work?
*   **JWT (JSON Web Token)** is a stateless authentication system.
*   When a user logs in, the server generates a token containing user details (like their `id` and `role`) signed with a secret key (`JWT_SECRET`) known only to the server.
*   This token is sent to the client (React), which saves it in `localStorage`.
*   Whenever the frontend needs to request data (like "my applications"), it sends this token in the header. The server verifies the token signature. If it matches, the server trusts the user's identity.
*   **Why JWT?** It's "stateless"—meaning the backend does not need to store session IDs in a database or memory to know who is logged in. This makes the application easy to scale.

### 🔐 What is Hashing & Salting (Bcrypt)?
*   **Never store plain text passwords in a database!** If your database is breached, passwords would be leaked.
*   **Hashing**: A mathematical function that converts password text into a fixed-length string of scrambled characters (a hash). It is a one-way street: you cannot "decrypt" a hash back into the password.
*   **Salting**: Adding random characters to a password before hashing it. This ensures that even if two users have the exact same password (e.g., "123456"), their hashes in the database look completely different, preventing hackers from looking up common hashes (dictionary/rainbow table attacks).
*   In this app, we use `bcryptjs.hash(password, 10)`. The `10` is the number of "rounds" (computational work) to calculate the hash, making it highly secure.

### 🔀 What is CORS (Cross-Origin Resource Sharing)?
*   Browsers have a security policy called the **Same-Origin Policy**. It blocks client-side code running on one website (e.g., `http://localhost:5173`) from reading database/API responses on a different server port (e.g., `http://localhost:5000`).
*   To bypass this safety wall in development, the backend must return a header (`Access-Control-Allow-Origin: *` or configured host) telling the browser: *"It is okay, I trust this frontend port, let it access my data."*
*   We enable this on Express using `cors()`.

### 🗄️ Relational Queries in MongoDB (populate)
*   Unlike traditional SQL databases that use `JOIN` statements, MongoDB is a document-based NoSQL database that stores data in JSON-like formats.
*   In our schemas, we reference other documents using `ref`. For example, `companyId` has `ref: "User"`.
*   When fetching jobs, we run `.populate("companyId", "name email")`. Mongoose automatically performs a second query behind the scenes to fetch the user document matching `companyId` and injects their `name` and `email` properties inside the job result.

---

## 💬 Mock Interview: Common Questions & Perfect Answers

Be prepared to answer these questions during an interview:

### 💬 Q1: "How do you protect your database passwords?"
> **Answer**: "We never store raw passwords. During registration, we use the `bcryptjs` library to hash user passwords with 10 salting rounds. During login, when the user provides their password, we use `bcrypt.compare()` to check if the hash of the provided password matches the hashed password stored in the database. This ensures passwords remain secure even if the database is compromised."

---

### 💬 Q2: "How is Authorization handled in this app?"
> **Answer**: "We use a two-step middleware validation process:
> 1.  **Authentication**: The `auth` middleware checks for a JWT token inside the incoming request headers. If valid, it decodes the payload (getting the user's ID and role) and attaches it to `req.user`.
> 2.  **Role Verification**: The custom `authorize(...roles)` middleware checks `req.user.role`. If the route requires a `company` role (e.g., posting a job) and the user is a `candidate`, it returns a `403 Forbidden` response before reaching the controller. This keeps restricted actions safe."

---

### 💬 Q3: "How do you prevent duplicate job applications?"
> **Answer**: "We handle this in two ways for robust prevention:
> 1.  **Backend Controller Check**: Inside `applyJob` in our controller, we perform a query checking if an application already exists with the matching `candidateId` and `jobId`. If yes, we reject the request with a `400 Bad Request`.
> 2.  **Database Constraints**: In our Mongoose `ApplicationSchema`, we added a compound index: `applicationSchema.index({ candidateId: 1, jobId: 1 }, { unique: true })`. This instructs MongoDB to enforce uniqueness on that combination, serving as a secondary layer of protection against race conditions."

---

### 💬 Q4: "What is an Axios Interceptor and why did you use it?"
> **Answer**: "An Axios Interceptor allows us to write code that runs automatically before a request is sent, or when a response is received. We configured a request interceptor in `src/api/axios.js` to look for a stored authentication token in `localStorage`. If found, it injects the token as a `Bearer` token inside the `Authorization` header. This saves us from writing header configuration code on every single API request throughout the frontend code."

---

### 💬 Q5: "How does the frontend check if a user is already logged in on reload?"
> **Answer**: "Inside `AuthContext.jsx`, we use a `useEffect` hook. When the app loads, it searches the browser's `localStorage` for a saved user object. If found, it updates the `user` state inside our context provider. The rest of the app reads this context state to adapt the navigation options (like showing a Dashboard vs a Login button) and restrict page routes."

---

### 💬 Q6: "How did you implement search and filters in the Job board?"
> **Answer**: "On the backend `getJobs` controller, we check for query parameters like `keyword`, `location`, and `status`. We dynamically construct a MongoDB query object. For keyword searching, we use MongoDB `$or` with `$regex` and `$options: "i"` to match the user's search text against both the job `title` and `description` case-insensitively. We also use Mongoose pagination by applying `.skip()` and `.limit()` calculated from `page` variables."

---

### 💬 Q7: "Why did you choose Vite over Create React App (CRA)?"
> **Answer**: "Create React App uses Webpack, which bundles the entire application during development and can be very slow as the codebase grows. Vite takes a modern approach by leveraging native ES Modules (ESM) in the browser, compiling code on-demand. It also uses ESbuild under the hood for bundling, which is written in Go and runs significantly faster than Webpack, giving us instant server starts and hot module replacement (HMR)."

---

## ⚡ Quick Cheat-Sheet Command Guide

Here is a summary of scripts for your reference when managing the project:

| Task | Location | Command |
| :--- | :--- | :--- |
| **Install Backend Dependencies** | `backend/` | `npm install` |
| **Run Backend API Server** | `backend/` | `npm run dev` (starts on port `5000`) |
| **Install Frontend Dependencies** | `frontend/` | `npm install` |
| **Run React Web Frontend** | `frontend/` | `npm run dev` (starts on port `5173` or similar) |
| **Build Frontend for Production** | `frontend/` | `npm run build` |
