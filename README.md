# Complaint System

Full-stack complaint/issue tracking system.

Backend: Node.js + Express + MongoDB (Mongoose), JWT auth
Frontend: React (Vite), Fetch API, React Router

## Prerequisites
- Node.js >= 18
- MongoDB running locally (or set `MONGO_URI`)

## Backend Setup (port 5000)
1. Create `.env` file in `backend/`:
```
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/complaint_system
JWT_SECRET=supersecretjwtkey
CLIENT_ORIGIN=http://localhost:3000
```
2. Install deps and run:
```
cd backend
npm install
npm start
```

## Frontend Setup (port 3000)
```
cd frontend
npm install
npm run dev
```

## API Base
Frontend uses `VITE_API_BASE` if provided, otherwise defaults to `http://localhost:5000/api`.

## Roles
- Register creates a `user` role by default. To make an admin, update the user document in MongoDB: `db.users.updateOne({email: 'you@example.com'}, {$set: {role: 'admin'}})`.


