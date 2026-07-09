# Personal Portfolio Website — Full-Stack MERN(ish) Project

A complete, production-ready personal portfolio website built with **React.js**,
**Node.js**, **Express.js**, and **MySQL**. Includes a public-facing portfolio
(Home, About, Skills, Projects, Resume, Contact) and an **Admin Panel** with
full CRUD operations for managing projects, backed by a REST API and a MySQL
database.

---

## 📋 Project Overview

This project was built as a final-year college mini project to demonstrate
full-stack web development skills: a responsive React frontend consuming a
RESTful Express/Node backend, with persistent data stored in MySQL.

---

## ✨ Features

- Fully responsive, mobile-friendly UI
- Dark / Light mode toggle (persisted in localStorage)
- Smooth scrolling navigation
- Animated cards and hover effects
- Scroll-to-top floating button
- Loading spinners for async data
- Toast notifications for success/error feedback
- Dynamic Projects page (data fetched from MySQL via REST API)
- Contact form that stores messages in MySQL
- Admin Panel with full CRUD (Create, Read, Update, Delete) for projects
- MVC-structured Express backend with input validation and centralized error handling
- Clean, commented, modular code (components, pages, controllers, models, routes)

---

## 🛠 Technologies Used

**Frontend:** React.js, React Router DOM, Axios, React Toastify, HTML5, CSS3, JavaScript (ES6)

**Backend:** Node.js, Express.js

**Database:** MySQL (via `mysql2`)

**Deployment:** Vercel (frontend), Render (backend)

**Version Control:** Git & GitHub

---

## 📁 Folder Structure

```
portfolio-website/
├── client/                     # React frontend
│   ├── public/
│   │   └── index.html
│   └── src/
│       ├── assets/
│       ├── components/
│       │   ├── Navbar.jsx
│       │   ├── Footer.jsx
│       │   ├── Hero.jsx
│       │   ├── AboutCard.jsx
│       │   ├── SkillCard.jsx
│       │   ├── ProjectCard.jsx
│       │   ├── ContactForm.jsx
│       │   ├── Spinner.jsx
│       │   └── ScrollToTop.jsx
│       ├── pages/
│       │   ├── Home.jsx
│       │   ├── About.jsx
│       │   ├── Skills.jsx
│       │   ├── Projects.jsx
│       │   ├── Resume.jsx
│       │   ├── Contact.jsx
│       │   ├── Admin.jsx
│       │   └── NotFound.jsx
│       ├── services/
│       │   └── api.js
│       ├── App.js
│       ├── App.css
│       ├── index.js
│       └── index.css
├── server/                     # Express backend
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   ├── projectController.js
│   │   └── contactController.js
│   ├── models/
│   │   ├── projectModel.js
│   │   └── contactModel.js
│   ├── routes/
│   │   ├── projectRoutes.js
│   │   └── contactRoutes.js
│   ├── middleware/
│   │   └── errorHandler.js
│   ├── app.js
│   ├── package.json
│   └── .env.example
├── database/
│   └── portfolio.sql
└── README.md
```

---

## ⚙️ Installation & Setup

### Prerequisites

- Node.js (v18+) and npm installed
- MySQL Server installed and running
- Git installed

### 1. Clone the repository

```bash
git clone https://github.com/yourusername/portfolio-website.git
cd portfolio-website
```

### 2. Set up the MySQL database

Log into MySQL and run the provided SQL script:

```bash
mysql -u root -p < database/portfolio.sql
```

This creates the `portfolio_db` database along with the `projects` and
`contacts` tables, and inserts sample data.

### 3. Set up the backend

```bash
cd server
npm install
cp .env.example .env
```

Edit `.env` with your actual MySQL credentials:

```
PORT=5000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=portfolio_db
DB_PORT=3306
CLIENT_URL=http://localhost:3000
```

Start the backend:

```bash
npm run dev     # with nodemon (auto-restart)
# or
node app.js     # plain node
```

The API will be running at `http://localhost:5000`.

### 4. Set up the frontend

Open a **new terminal**:

```bash
cd client
npm install
cp .env.example .env
```

Edit `.env` if needed (defaults to `http://localhost:5000/api`):

```
REACT_APP_API_URL=http://localhost:5000/api
```

Start the frontend:

```bash
npm start
```

The website will open at `http://localhost:3000`.

> 💡 Add your own `resume.pdf` inside `client/public/` so the Resume page can preview and download it.

---

## 🔑 Environment Variables

**server/.env**

| Variable      | Description                          |
|---------------|--------------------------------------|
| `PORT`        | Port the backend runs on             |
| `DB_HOST`     | MySQL host                           |
| `DB_USER`     | MySQL username                       |
| `DB_PASSWORD` | MySQL password                       |
| `DB_NAME`     | Database name (`portfolio_db`)       |
| `DB_PORT`     | MySQL port (default `3306`)          |
| `CLIENT_URL`  | Frontend URL, used for CORS          |

**client/.env**

| Variable             | Description                          |
|----------------------|---------------------------------------|
| `REACT_APP_API_URL`  | Base URL of the backend REST API      |

---

## 📡 API Documentation

Base URL: `http://localhost:5000/api`

### Projects

| Method | Endpoint             | Description              |
|--------|-----------------------|---------------------------|
| GET    | `/api/projects`       | Get all projects          |
| GET    | `/api/projects/:id`   | Get a single project      |
| POST   | `/api/projects`       | Create a new project      |
| PUT    | `/api/projects/:id`   | Update an existing project|
| DELETE | `/api/projects/:id`   | Delete a project           |

**Project body example (POST/PUT):**
```json
{
  "title": "My Project",
  "description": "A short description of the project.",
  "technology": "React, Node.js, MySQL",
  "github": "https://github.com/username/repo",
  "demo": "https://demo-link.com",
  "image": "/uploads/project.jpg"
}
```

### Contact

| Method | Endpoint         | Description                    |
|--------|-------------------|---------------------------------|
| POST   | `/api/contact`    | Submit a contact form message   |
| GET    | `/api/contact`    | Get all submitted messages      |

**Contact body example (POST):**
```json
{
  "name": "Jane Doe",
  "email": "jane@example.com",
  "subject": "Hello",
  "message": "I'd like to get in touch."
}
```

All responses follow this shape:
```json
{ "success": true, "message": "...", "data": {} }
```
or on error:
```json
{ "success": false, "message": "...", "errors": ["..."] }
```

---

## 🚀 Deployment Guide

### Deploy Backend to Render

1. Push your project to GitHub.
2. Go to [render.com](https://render.com) → **New +** → **Web Service**.
3. Connect your GitHub repo and set:
   - **Root Directory:** `server`
   - **Build Command:** `npm install`
   - **Start Command:** `node app.js`
4. Add environment variables (`DB_HOST`, `DB_USER`, `DB_PASSWORD`, `DB_NAME`, `DB_PORT`, `CLIENT_URL`) in Render's dashboard — use a cloud MySQL provider (e.g. PlanetScale, Railway, or Aiven) since Render doesn't host MySQL directly.
5. Deploy. Note the generated URL, e.g. `https://your-backend.onrender.com`.

### Deploy Frontend to Vercel

1. Go to [vercel.com](https://vercel.com) → **New Project** → import your GitHub repo.
2. Set:
   - **Root Directory:** `client`
   - **Framework Preset:** Create React App
   - **Build Command:** `npm run build`
   - **Output Directory:** `build`
3. Add environment variable:
   - `REACT_APP_API_URL=https://your-backend.onrender.com/api`
4. Deploy. Your portfolio will be live at `https://your-project.vercel.app`.

5. Back in Render, update `CLIENT_URL` to your live Vercel URL so CORS allows requests from production.

---

## 🧪 Running Tests / Verifying the Build

```bash
# Backend sanity check
cd server && node app.js
# Visit http://localhost:5000 -> {"message":"Portfolio API is running."}

# Frontend production build
cd client && npm run build
```

---

## 📄 License

This project is open-source and available for personal and educational use.
"# portfolio-website" 
"# portfolio-website" 
"# portfolio-website" 
"# portfolio-website" 
"# portfolio-website" 
