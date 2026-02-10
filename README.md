# AuthFlow Dashboard 🚀

A secure and scalable MERN stack dashboard application built to demonstrate frontend engineering fundamentals, authentication workflows, protected routes, and clean frontend–backend integration.

This project was intentionally designed to align with Frontend Developer Intern assignment requirements, focusing on correctness, clarity, and scalability rather than complex business logic.

## ✨ Highlights

- **🔐 Secure authentication with JWT & bcrypt**
- **🔒 Protected dashboard routes**
- **📊 User-specific dashboard with CRUD operations**
- **🎨 Responsive UI built with TailwindCSS**
- **🧱 Modular, scalable project structure**

## 🔐 Authentication & Security

- **JWT-based authentication (stateless)**
- **Password hashing using bcrypt**
- **Protected frontend routes and backend APIs**
- **Environment-based configuration using dotenv**
- **Server-side input validation with express-validator**

## 🖥️ Dashboard Overview

After login, users are redirected to a protected dashboard where they can:

- **View their profile information**
- **Create, view, update, and delete personal tasks**
- **Interact with user-specific data fetched from the backend**
- **Log out securely**

This dashboard serves as a clear demonstration of frontend–backend integration and authenticated CRUD workflows.

## 🛠️ Tech Stack

### Frontend
- **React (Vite)**
- **TailwindCSS**
- **React Router**
- **Context API**
- **Axios**

### Backend
- **Node.js**
- **Express.js**
- **MongoDB (Mongoose)**
- **JWT Authentication**
- **bcryptjs**
- **Helmet**
- **express-validator**
- **Console-based request logging (development)**

## 🚀 Getting Started

### Prerequisites
- **Node.js (v14 or higher)**
- **MongoDB (Local or Atlas)**

### Clone the Repository
```bash
git clone <repository-url>
cd authflow-dashboard
```

### Backend Setup
```bash
cd server
npm install
```

Create a `.env` file inside `/server`:

```env
MONGO_URI=mongodb://localhost:27017/authflow
JWT_SECRET=your_secret_key
PORT=5000
```

Run the server:

```bash
npm run server
```

**Backend runs at:** `http://localhost:5000`

### Frontend Setup
```bash
cd client
npm install
npm run dev
```

**Frontend runs at:** `http://localhost:5173`

## 📡 API Endpoints

| Method | Endpoint | Description | Auth |
| :--- | :--- | :--- | :--- |
| **POST** | `/api/auth/register` | Register new user | ❌ |
| **POST** | `/api/auth/login` | Login and receive JWT | ❌ |
| **GET** | `/api/tasks` | Fetch user tasks | ✅ |
| **POST** | `/api/tasks` | Create a new task | ✅ |
| **PUT** | `/api/tasks/:id` | Update task | ✅ |
| **DELETE** | `/api/tasks/:id` | Delete task | ✅ |

## 📈 Scalability Notes

- **Stateless backend allows horizontal scaling behind a load balancer**
- **Modular backend structure supports feature expansion and API versioning**
- **Frontend can be deployed via CDN (Vercel / Netlify)**
- **Authentication flow is extendable with refresh tokens and role-based access**

## 🧾 Logs

Execution logs demonstrating successful server startup, authentication, and CRUD operations are included in `logs.txt` as part of the submission.