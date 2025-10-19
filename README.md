
---

## ⚡ Features

* 🔐 User authentication with **JWT tokens**
* 📝 CRUD operations for notes
* ⚡ Real-time collaboration using **Socket.io**
* 📌 Pin notes
* 👥 Multi-user collaboration support
* 📱 Responsive design
* ✅ TypeScript support for type safety

---

## 🛠 Tech Stack

**Frontend:**

* React + Vite + TypeScript
* Tailwind CSS / Material UI
* Axios for API calls
* Socket.io-client for real-time updates

**Backend:**

* Node.js + Express + TypeScript
* MongoDB + Mongoose
* JWT authentication
* Socket.io for real-time collaboration

---

## 🗂 Folder Structure

### Backend

```
realtime-collab-backend/
├─ src/
│  ├─ config/           # Database connection
│  ├─ controllers/      # Auth & Note logic
│  ├─ middlewares/      # Auth middleware
│  ├─ models/           # Mongoose schemas
│  ├─ routes/           # API endpoints
│  ├─ server.ts
│  └─ types/            # TypeScript types
├─ package.json
└─ tsconfig.json
```

### Frontend

```
realtime-collab-frontend/
├─ src/
│  ├─ api/              # Axios API calls
│  ├─ components/       # Reusable UI components
│  ├─ context/          # Auth & Notes Context
│  ├─ hooks/            # Custom hooks
│  ├─ pages/            # Login/Register/Dashboard/Editor
│  ├─ socket/           # Socket.io setup
│  ├─ types/            # TypeScript types
│  ├─ utils/            # Helper functions
│  ├─ App.tsx
│  └─ main.tsx
├─ assets/              # Screenshots/GIFs
├─ package.json
└─ tsconfig.json
```

---

## ⚙ Installation

### Backend

```bash
git clone <backend-repo-url>
cd realtime-collab-backend
npm install
npm run dev
```

### Frontend

```bash
git clone <frontend-repo-url>
cd realtime-collab-frontend
npm install
npm run dev
```

---

## 🔑 Environment Variables

### Backend (`.env`)

```
PORT=3000
MONGO_URI=<Your MongoDB URI>
JWT_SECRET=<Your JWT Secret>
```

### Frontend (`.env`)

```
VITE_API_URL=http://localhost:3000/api
VITE_SOCKET_URL=http://localhost:3000
```

---

## 🖥 API Endpoints

### Auth

| Method | Endpoint           | Description         |
| ------ | ------------------ | ------------------- |
| POST   | /api/auth/register | Register new user   |
| POST   | /api/auth/login    | Login existing user |

### Notes

| Method | Endpoint       | Description            |
| ------ | -------------- | ---------------------- |
| GET    | /api/notes     | Get all notes for user |
| POST   | /api/notes     | Create new note        |
| PUT    | /api/notes/:id | Update a note          |
| DELETE | /api/notes/:id | Delete a note          |

> **Note:** Protected routes require `Authorization: Bearer <JWT_TOKEN>`

---

## 📌 Frontend Integration

* JWT stored in **localStorage**
* **AuthContext** manages user login/logout
* **NoteContext** manages note state
* **Socket.io** listens for real-time events:

```ts
import { io } from "socket.io-client";
const socket = io(import.meta.env.VITE_SOCKET_URL || "http://localhost:3000");
```

---

## 🔮 Future Enhancements

* Invite collaborators to notes
* Search & filter notes
* Dark mode support
* Export notes as PDF
* Refresh token flow for JWT expiration

---

## 📷 Screenshots

### Login Page

![Login Screenshot](./assets/login.png)

### Dashboard

![Dashboard Screenshot](./assets/dashboard.png)

### Real-Time Note Editor

![Editor Screenshot](./assets/editor.png)

> Replace these placeholders with your actual screenshots.

---

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

### ✅ Ready-to-Use Assets Structure

```
realtime-collab-frontend/
├─ assets/
│  ├─ demo.gif
│  ├─ login.png
│  ├─ dashboard.png
│  └─ editor.png
```

* Drop your images/GIFs in `assets/`
* Update paths in the `README.md` if needed
* Zip the project including `assets/` folder to push to GitHub

---
