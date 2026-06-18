# 🗳️ Votiq - MERN Polling App

A full-stack polling application built using the MERN stack with Docker support for production-ready deployment.

---

## 🚀 Features

- User authentication (JWT-based login/signup)
- Create and manage polls
- Vote on polls in real time
- Bookmark polls
- View voting history
- Image-based poll options
- Fully responsive UI
- Dockerized setup for backend and frontend

---

## 🏗️ Tech Stack

### Frontend
- React (Vite)
- Tailwind CSS
- Axios
- Context API

### Backend
- Node.js
- Express.js
- MongoDB + Mongoose
- JWT Authentication
- Multer (file uploads)

### DevOps
- Docker
- Docker Compose
- Nginx (for frontend serving)

---

## 📁 Project Structure
polling-app/
├── backend/
├── frontend/polling-app/
├── docker-compose.yaml
├── backend/Dockerfile
├── frontend/polling-app/Dockerfile
└── README.md

---

## 🐳 Run with Docker

```bash
docker-compose up --build
Then access:

Frontend → http://localhost:5173
Backend → http://localhost:5000

⚙️ Environment Variables
Backend .env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key

🚀 Deployment
Backend (Render / Railway)
Root directory: backend
Start command: node server.js
Frontend (Vercel)
Root directory: frontend/polling-app
Build command: npm run build
Output directory: dist

🧠 Key Learnings
Full-stack MERN architecture
JWT authentication system
Docker containerization
Nginx reverse proxy setup
Deployment workflow (GitHub → Cloud)
👨‍💻 Author

Built by Vardaan Gaur 🚀
