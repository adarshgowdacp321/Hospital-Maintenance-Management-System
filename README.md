# 🏥 Hospital Maintenance & Management System

A modern full-stack web application for managing hospital equipment, maintenance activities, inventory, work orders, technicians, and reports. The system helps hospitals reduce equipment downtime and improve maintenance efficiency through a centralized dashboard.

---

## 🚀 Features

- 🔐 Secure Login & User Registration
- 👥 Role-Based Access (Admin, Manager, Technician, Staff)
- 🏥 Dashboard with Hospital Analytics
- 🩺 Equipment Management with QR Codes
- 🛠 Preventive & Corrective Maintenance
- 📋 Work Order Management
- 📦 Inventory Management
- 👨‍🔧 Technician Management
- 🔔 Notifications & Alerts
- 📊 Reports & Analytics
- 🌙 Dark / Light Mode
- 📱 Responsive User Interface

---

## 🛠️ Tech Stack

| Technology | Purpose |
|------------|---------|
| React.js | Frontend |
| Tailwind CSS | UI Design |
| FastAPI | Backend API |
| PostgreSQL / SQLite | Database |
| SQLAlchemy | ORM |
| JWT | Authentication |
| Chart.js | Dashboard Charts |
| Docker | Deployment |

---

# 📸 Project Screenshots

## Login Page

![Login](screenshots/login.png)

---

## Registration Page

![Register](screenshots/register.png)

---

## Dashboard

![Dashboard](screenshots/dashboard.png)

---

## Equipment Management

![Equipment](screenshots/equipment.png)

---

## Inventory Management

![Inventory](screenshots/inventory.png)

---

## Work Orders

![Work Orders](screenshots/workorders.png)

---

## 📂 Project Structure

```
Hospital-Maintenance-Management-System
│
├── frontend/
│   ├── src/
│   ├── public/
│   └── package.json
│
├── backend/
│   ├── app/
│   ├── models/
│   ├── routes/
│   ├── database/
│   └── requirements.txt
│
├── docker-compose.yml
├── README.md
└── LICENSE
```

---

## ⚙️ Installation

### Clone Repository

```bash
git clone https://github.com/adarshgowdacp321/Hospital-Maintenance-Management-System.git
```

### Backend

```bash
cd backend

python -m venv .venv

source .venv/bin/activate
# Windows
.venv\Scripts\activate

pip install -r requirements.txt

uvicorn main:app --reload
```

### Frontend

```bash
cd frontend

npm install

npm run dev
```

---

## 🐳 Docker

```bash
docker-compose up --build
```

---

## 🎯 Future Enhancements

- AI-based Predictive Maintenance
- Email & SMS Notifications
- Mobile Application
- Cloud Deployment
- IoT Sensor Integration
- Advanced Analytics Dashboard

---

## 👨‍💻 Author

**Adarsh C P**

B.E. Artificial Intelligence & Machine Learning

Visvesvaraya Technological University 

GitHub:
https://github.com/adarshgowdacp321

---

## ⭐ Support

If you like this project, please consider giving it a ⭐ on GitHub.

Thank you for visiting this repository!