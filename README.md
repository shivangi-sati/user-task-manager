User Task Manager

A full-stack web application built using React.js, Tailwind CSS, and Python (Flask) with secure authentication and a user specific task dashboard.

Features

User registration & login (JWT authentication)

Secure password hashing (bcrypt)

Protected dashboard

Create, view, update, and delete tasks

Search and filter tasks

Logout functionality

Responsive UI using Tailwind CSS

Tech Stack

Frontend: React.js, Tailwind CSS, Axios
Backend: Python (Flask), Flask-JWT-Extended, SQLite

Data & Security

User and task data stored permanently in the database

Passwords are hashed before storage

JWT used for authentication and API protection

Setup

# Backend

cd backend
pip install -r requirements.txt
python app.py

# Frontend

cd frontend
npm install
npm run dev

API Overview

All task routes are protected and require JWT authentication.

POST /api/auth/register

POST /api/auth/login

GET /api/tasks

POST /api/tasks

DELETE /api/tasks/<id>

# Scalability Notes

Can be scaled using PostgreSQL/MySQL

JWT can be moved to httpOnly cookies

Pagination and role-based access can be added
