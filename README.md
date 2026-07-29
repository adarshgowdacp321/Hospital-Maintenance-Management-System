# Hospital-Maintenance-Management-System
A web-based Smart Hospital Management System developed using React, FastAPI, and SQLite for equipment, maintenance, inventory, work order, technician, and report management.

# Hospital Maintenance & Management System

A full-stack hospital maintenance and asset management system built with React, Tailwind CSS, FastAPI, PostgreSQL, JWT authentication, SQLAlchemy, Chart.js, and Docker.

## Features

- Admin, Maintenance Manager, Technician, and Staff user roles
- Equipment and asset management
- Preventive and corrective maintenance scheduling
- Work order and complaint management
- Technician and inventory management
- Notifications, reports, analytics, export to PDF/Excel
- Search, filter, sort, pagination, and dark/light mode
- Docker Compose for local development

## Getting Started

### Prerequisites

- Docker
- Docker Compose

### Install and Run

From the project root:

```powershell
docker-compose up --build
```

This starts:

- Backend: http://localhost:8000
- Frontend: http://localhost:3000
- PostgreSQL: localhost:5432

### Backend API Docs

Open: http://localhost:8000/docs

### Local Development (without Docker)

Backend:

```powershell
cd backend
python -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

Frontend:

```powershell
cd frontend
npm install
npm run dev
```

## Environment Variables

Copy `.env.example` into `.env` in the backend folder and update values.

## Database Seed

The `db/init.sql` file seeds the PostgreSQL database with roles, users, equipment, technicians, inventory, and sample maintenance data.
