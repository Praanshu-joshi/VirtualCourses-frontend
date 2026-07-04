# 🎓 Virtual Courses – AI Powered Learning Management System

A full-stack Learning Management System (LMS) built using the MERN Stack with AI-powered course search, secure authentication, online payments, and role-based dashboards for students and educators.

## 🚀 Live Demo

- 🌐 Frontend: https://virtual-courses-frontend-ashy.vercel.app/
- ⚙️ Backend API: https://github.com/Praanshu-joshi/VirtualCourses-backend

---

## ✨ Features

### 🔐 Authentication
- JWT Authentication with HTTP-only Cookies
- Google Authentication (Firebase)
- Forgot Password with OTP Verification
- Password Reset via Email
- Role-based Authentication (Student & Educator)

### 👨‍🎓 Student Features
- Browse & Search Courses
- AI-powered Course Search (Gemini AI)
- Voice Search
- Course Enrollment
- Razorpay Payment Integration
- Watch Course Lectures
- Submit Course Reviews

### 👨‍🏫 Educator Features
- Create, Edit & Publish Courses
- Upload Course Thumbnail
- Add, Edit & Delete Lectures
- Upload Video Lectures
- Dashboard with Analytics
- Earnings & Student Statistics

### 🤖 AI Features
- Natural Language Search
- Voice Input using Speech Recognition

---

## 🛠 Tech Stack

### Frontend
- React 19
- Redux Toolkit
- React Router
- Axios
- Tailwind CSS
- Firebase Authentication
- Recharts
- React Toastify

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT
- Cookie Parser
- Nodemailer
- Cloudinary
- Razorpay
- Gemini AI

---

## 📂 Project Structure

Frontend

```text
src/
components/
pages/
redux/
assets/
```

Backend

```text
controllers/
routes/
middlewares/
models/
configs/
```

---

## 🔄 Workflow

```text
Student
   │
   ▼
Signup/Login
   │
   ▼
Browse Courses
   │
   ▼
AI Search
   │
   ▼
Enroll
   │
   ▼
Payment
   │
   ▼
Watch Lectures
   │
   ▼
Review Course
```

---

## 🔐 Environment Variables

### Frontend

```env
VITE_SERVER_URL=
VITE_FIREBASE_APIKEY=
VITE_RAZORPAY_KEY_ID=
```

### Backend

```env
PORT=
MONGODB_URL=
JWT_SECRET=

CLIENT_URL=

CLOUDINARY_CLOUD_NAME=
CLOUDINARY_API_KEY=
CLOUDINARY_API_SECRET=

EMAIL=
EMAIL_PASS=

RAZORPAY_KEY_ID=
RAZORPAY_SECRET=

GEMINI_API_KEY=
```

---

## 📦 Installation

### Clone Repository

```bash
git clone https://github.com/Praanshu-joshi/VirtualCourses-frontend
git clone https://github.com/Praanshu-joshi/VirtualCourses-backend
```

### Backend

```bash
cd backend
npm install
npm run dev
```

### Frontend

```bash
cd frontend
npm install
npm run dev
```

---

## 🌍 Deployment

- Frontend deployed on **Vercel**
- Backend deployed on **Render**
- Database hosted on **MongoDB Atlas**
- Media storage using **Cloudinary**

---





## 👨‍💻 Author

**Praanshu Joshi**
