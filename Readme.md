# 🚀 TeamFlow – Task Management Application

TeamFlow is a full-stack task management application built using the MERN stack. It helps individuals and teams organize tasks, track progress, collaborate, and manage their work efficiently.

This repository contains customizations and updates to the original Task Management Application, including TeamFlow branding and task counts displayed across the task board.

## ✨ Features

- User registration and login using JWT authentication.
- Secure password hashing with bcrypt.js.
- Create, edit, update, and delete tasks.
- Organize tasks into four categories:
  - Backlog
  - To Do
  - In Progress
  - Done
- Assign tasks to team members.
- Add people to task boards.
- Share tasks through public read-only access.
- Task analytics and filtering.
- Update user profile and account settings.
- Toast notifications.
- Visual indicators for overdue and completed tasks.
- Task counts displayed for each board column.

## 🛠️ Tech Stack

**Frontend**
- React
- Vite
- Redux Toolkit
- React Router DOM
- React Icons
- React Toastify

**Backend**
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT
- bcrypt.js
- dotenv
- CORS

## ⚙️ Installation and Setup

### Prerequisites

- Node.js 18.17.1 or compatible version
- npm
- MongoDB database (MongoDB Atlas or local MongoDB)

### 1. Clone the repository

```bash
git clone https://github.com/YOUR-USERNAME/TeamFlow.git
cd TeamFlow
```

### 2. Backend setup

```bash
cd backend
npm install
```

Create a `.env` file inside the backend directory:

```env
MONGODB_URI=your_mongodb_connection_string
FRONTEND_URL=http://localhost:5173
PORT=9000
JWT_SECRET=replace_with_a_long_random_secret
```

Start the backend:

```bash
npm run dev
```

### 3. Frontend setup

Open another terminal:

```bash
cd frontend
npm install
```

Create a `.env` file inside the frontend directory:

```env
VITE_BACKEND_URL=http://localhost:9000
VITE_FRONTEND_URL=http://localhost:5173
```

Start the frontend:

```bash
npm run dev
```

Open the local URL displayed in the terminal, usually:

`http://localhost:5173`

## 📁 Project Structure

```text
TeamFlow/
│
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middlewares/
│   ├── models/
│   ├── routes/
│   └── server.js
│
├── frontend/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   ├── css/
│   │   ├── hooks/
│   │   ├── pages/
│   │   ├── redux/
│   │   └── utils/
│   └── index.html
│
├── .gitignore
├── LICENSE
└── Readme.md
```

## 🔧 Customizations

- Rebranded the application as TeamFlow.
- Added dynamic task counts to the Backlog, To Do, In Progress, and Done columns.
- Updated project documentation and setup instructions.

## 🙌 Original Project Credits

TeamFlow is based on the original Task Management Application by [Akash Deep](https://github.com/akashdeep023).

We acknowledge the original project contributors:

- [Akash Deep](https://github.com/akashdeep023)
- [Ekant Verma](https://github.com/ekantverma)
- [Anjali Kumari](https://github.com/Anjali17aj)
- [Shanedra Singh](https://github.com/shanedraSingh/)

The original MIT License and attribution are retained in this repository.

## 📄 License

This project retains the original [MIT License](LICENSE).

---

**TeamFlow – Organize tasks. Track progress. Work together.**