# 🔐 Authentication & Dashboard With CRUD Operations – Full Stack MERN App

A production-ready authentication & dashboard web application built using the MERN Stack, featuring secure JWT authentication, protected routes, and full CRUD operations on user-specific tasks.

---

## 🚀 Features

- 🔐 **JWT Authentication** (Register / Login / Logout)
- 🛡 **Protected Backend APIs** with Middleware
- 🔒 **Protected Frontend Routes** (PrivateRoute)
- 👤 **User Profile Dashboard**
- ✅ **Task Management** (Create / Read / Update / Delete)
- 🔄 **Toggle Task Completion**
- 🎨 **Clean Card-Based UI** (Login, Register, Dashboard)
- ⚡ **Axios Interceptors** for Auto JWT Handling

---

## 🏗 Tech Stack

### Frontend
- React (Vite)
- React Router DOM
- Axios
- Custom CSS (Card-Based UI)

### Backend
- Node.js
- Express.js
- MongoDB Atlas
- Mongoose
- JWT Authentication
- bcryptjs
- CORS

---

## 📂 Project Structure

```
Authentication-Dashboard
│
├── backend
│   ├── src
│   │   ├── controllers
│   │   │   ├── authController.js
│   │   │   └── taskController.js
│   │   ├── middleware
│   │   │   └── authMiddleware.js
│   │   ├── models
│   │   │   ├── User.js
│   │   │   └── Task.js
│   │   ├── routes
│   │   │   ├── authRoutes.js
│   │   │   ├── userRoutes.js
│   │   │   └── taskRoutes.js
│   │   ├── app.js
│   │   └── server.js
│   ├── .env
│   └── package.json
│
├── frontend
│   ├── src
│   │   ├── pages
│   │   │   ├── Login.jsx
│   │   │   ├── Register.jsx
│   │   │   └── Dashboard.jsx
│   │   ├── components
│   │   │   └── PrivateRoute.jsx
│   │   ├── services
│   │   │   └── api.js
│   │   ├── styles
│   │   │   ├── auth.css
│   │   │   └── dashboard.css
│   │   ├── App.jsx
│   │   └── main.jsx
│   └── package.json
│
└── README.md
```

---

## 🔧 Environment Variables

### Backend `.env`

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

---

## ⚙️ Installation & Setup

### 1️⃣ Clone the Repository

```bash
git clone https://github.com/your-username/authentication-dashboard.git
cd authentication-dashboard
```

### 2️⃣ Backend Setup

```bash
cd backend
npm install
npm run dev
```

**Backend runs on:** `http://localhost:5000`

### 3️⃣ Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

**Frontend runs on:** `http://localhost:5173`

---

## 🔐 API Endpoints

### Auth

| Method | Route                  | Description      |
|--------|------------------------|------------------|
| POST   | `/api/auth/register`   | Register user    |
| POST   | `/api/auth/login`      | Login user       |

### User

| Method | Route                  | Description           |
|--------|------------------------|-----------------------|
| GET    | `/api/users/profile`   | Get logged-in user    |

### Tasks

| Method | Route              | Description              |
|--------|--------------------|--------------------------| 
| GET    | `/api/tasks`       | Get user tasks           |
| POST   | `/api/tasks`       | Create task              |
| PUT    | `/api/tasks/:id`   | Toggle task completion   |
| DELETE | `/api/tasks/:id`   | Delete task              |

---

## 🧠 How It Works

1. User registers and logs in
2. Passwords are hashed using bcrypt
3. JWT token is generated and stored in localStorage
4. Axios interceptor attaches token to requests
5. Backend middleware validates JWT
6. Dashboard fetches profile and tasks
7. Users manage tasks securely

---

## 🎤 Interview Pitch

> "I built a full-stack MERN authentication system with JWT-based security and a protected dashboard. Users can securely log in, access their profile, and manage tasks with full CRUD operations. The app uses middleware for backend security and protected routes on the frontend."

---

## 🛡 Security Practices

- ✅ Password hashing with bcrypt
- ✅ JWT authentication & verification
- ✅ Protected backend routes
- ✅ Frontend route protection
- ✅ User-scoped database access
- ✅ CORS configuration

---

## 📈 Scalability Notes

**Modular backend architecture** with centralized API service. Easy to extend with:

- Role-based access
- Pagination & filtering
- Refresh tokens
- Docker & cloud deployment

---

## 📜 License

MIT License

---

## ⭐ Star the Repo

If you found this project helpful, please ⭐ **star the repository** and share it 🚀

---

## 👨‍💻 Author

**Muhammed Muqhtadeer**  
Full Stack Developer | MERN | AI & Web Engineer

---

## 🔗 Future Enhancements

- [ ] Search & filter tasks
- [ ] Task deadlines & priorities
- [ ] Dark mode
- [ ] Deployment (Vercel + Render)
- [ ] Refresh token support
