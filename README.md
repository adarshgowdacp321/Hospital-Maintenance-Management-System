# 🏥 Hospital Maintenance & Management System

A web-based Smart Hospital Maintenance & Management System developed using React, FastAPI, PostgreSQL, SQLAlchemy, Tailwind CSS, JWT Authentication, Chart.js, and Docker.

## 📌 Project Overview

This project helps hospitals efficiently manage equipment, maintenance activities, technicians, inventory, work orders, and reports through a centralized web application.

## 🚀 Features

- User Authentication (JWT)
- Admin, Maintenance Manager, Technician & Staff Roles
- Equipment & Asset Management
- Preventive & Corrective Maintenance
- Work Order Management
- Complaint Management
- Technician Management
- Inventory Management
- Dashboard with Charts & Analytics
- Notifications
- Export Reports (PDF/Excel)
- Search, Filter & Pagination
- Responsive UI
- Dark/Light Mode Support

## 🛠️ Tech Stack

### Frontend
- React.js
- Tailwind CSS
- Chart.js

### Backend
- FastAPI
- SQLAlchemy
- JWT Authentication

### Database
- PostgreSQL

### DevOps
- Docker
- Docker Compose

## 📂 Project Structure

```
Hospital-Maintenance-Management-System/
│
├── frontend/
├── backend/
├── db/
├── README.md
├── Dockerfile
└── docker-compose.yml
```

## ⚙️ Installation

### Using Docker

```bash
docker-compose up --build
```

### Backend

```bash
cd backend
python -m venv .venv
.\.venv\Scripts\activate
pip install -r requirements.txt
uvicorn main:app --reload
```

### Frontend

```bash
cd frontend
npm install
npm run dev
```

## 🌐 Application URLs

Frontend:
http://localhost:3000

Backend:
http://localhost:8000

API Documentation:
http://localhost:8000/docs

## 📊 Future Improvements

- AI-based predictive maintenance
- Email & SMS notifications
- QR Code equipment tracking
- Mobile application
- Cloud deployment

## 👨‍💻 Developed By

**Adarsh C P**

Artificial Intelligence & Machine Learning Student

Visvesvaraya Technological University

## 📜 License

This project is developed for academic and educational purposes.
