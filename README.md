# 🚕 LessTaxi HR & Attendance Management System

 
A web app where an administrator manages employees and reviews attendance, and employees record their own working hours.
 
🔗 **Live app:** https://lesstaxi-hr-peach.vercel.app  
🩺 **API health check:** https://lesstaxi-api.vercel.app/api/health
 
---
 
## ✨ Features
 
| Admin | Employee |
|---|---|
| Add, view, edit, deactivate and search employees | Check in and check out |
| Monthly report with CSV and PDF export | Multiple work sessions per day |
| Dashboard summary cards and charts | Today's activity and history |
| Email delivery of login details | Forced change of temporary password |
 
## 🛠 Tech Stack
 
- **Frontend:** React (Vite)
- **Backend:** Node.js, Express (REST API)
- **Database:** MongoDB Atlas with Mongoose
- **Security:** JWT, bcrypt, Zod validation
- **Hosting:** Vercel (frontend and backend)
 
## 🚀 Getting Started
 
**You need:** Node.js 22 and a MongoDB Atlas connection string.
 
### 1. Clone
 
```bash
git clone https://github.com/AnjalikaTSG/lesstaxi-hr-attendance.git
cd lesstaxi-hr-attendance
```
 
### 2. Backend
 
```bash
cd server
npm install
```
 
Copy `server/.env.example` to `server/.env`, fill it in, then run:
 
```bash
npm run seed   # creates the first admin
npm run dev    # API on http://localhost:5000
```
 
### 3. Frontend (second terminal)
 
```bash
cd client
npm install
npm run dev    # app on http://localhost:5173
```
 
## 🔑 Environment Variables
 
| Variable | Purpose |
|---|---|
| `NODE_ENV` | `development` locally, `production` when deployed |
| `PORT` | API port (default 5000) |
| `MONGODB_URI` | Database connection string |
| `JWT_SECRET` | Long random string |
| `JWT_EXPIRES_IN` | Idle session limit (`15m`) |
| `ADMIN_EMAIL`, `ADMIN_PASSWORD` | First admin, used by the seed script |
| `BREVO_API_KEY`, `MAIL_FROM`, `APP_URL` | Email delivery |
 
## 🏗 Structure
 
```
route → middleware → controller → service → repository → model
```
