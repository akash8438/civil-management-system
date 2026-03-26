# Civil Management System

A comprehensive, robust, and modern web application tailored for civil engineering and construction companies to seamlessly manage projects, tasks, workers, materials, expenses, and attendance.

## 🚀 Overview

The **Civil Management System** digitizes construction workflows, solving common challenges in project tracking and resource management. It provides a real-time collaborative platform with a premium UI/UX, enabling site engineers, project managers, and administrators to stay in sync.

## 💻 Tech Stack

### Frontend
- **Framework:** React 19 (via Vite)
- **State Management:** Redux Toolkit (`@reduxjs/toolkit`, `react-redux`)
- **Routing:** React Router v6
- **Styling:** Tailwind CSS v4, Framer Motion (for animations), `clsx`, `tailwind-merge`
- **Charts:** Recharts
- **Real-time:** Socket.IO Client
- **PWA:** Vite PWA Plugin
- **Other:** `date-fns`, `lucide-react`, `react-hot-toast`

### Backend
- **Framework:** Node.js with Express.js
- **Database:** MongoDB (using Mongoose)
- **Authentication:** JSON Web Tokens (JWT) & `bcryptjs`
- **Real-time:** Socket.IO
- **Security:** Helmet, CORS
- **Logging:** Morgan
- **Report Generation:** `pdfkit` (PDFs), `exceljs` (Excel sheets)

## 🏗️ Project Structure

The project is organized into two main workspaces: Let's explore the architecture of each.

### 1. `backend/` - Node.js REST API
Follows a standard MVC (Model-View-Controller) architecture pattern.

```text
backend/
├── config/             # Database connection setup
├── controllers/        # Business logic for routes
├── middleware/           # Custom middlewares (auth, error-handling)
├── models/             # Mongoose schemas (User, Project, Task, Worker, Material, etc.)
├── routes/             # API Endpoint definitions
├── utils/              # Helper functions mapped to server needs
└── server.js           # Main Express server entry point
```

#### Key Backend Models:
- `User`, `Project`, `Task`, `TaskUpdate`, `Worker`, `Material`, `Expense`, `Attendance`, `Notification`.

#### Core API Routes:
- `/api/users` - Authentication & User Management
- `/api/projects` - Project CRUD & Lifecycle
- `/api/tasks` - Task allocation and status updates
- `/api/materials` - Inventory and Material tracking
- `/api/expenses` - Budget and Expenditure tracking
- `/api/workers` - Worker profiling
- `/api/notifications` - Alert mechanisms
- `/api/reports` - Exporting data to PDF/Excel

### 2. `frontend/` - React Application
Built using Vite, structured in a feature-driven modular format.

```text
frontend/
└── src/
    ├── assets/         # Static global assets (images, icons)
    ├── components/     # Reusable UI component library (Modals, Buttons, Inputs)
    ├── context/        # React Context providers (if any fallback needed)
    ├── features/       # Feature-driven slices containing component domain logic
    ├── hooks/          # Custom React hooks
    ├── layouts/        # Page layouts (Sidebar, Header, App Wrappers)
    ├── pages/          # Top-level Page components (Dashboard, Login, Projects)
    ├── services/       # API call definitions/Axios configurations
    ├── store/          # Redux Store setup and Root Reducers
    ├── utils/          # Standard utility formatters
    ├── App.jsx         # App router wrapper
    └── main.jsx        # React application entry point
```

#### Key Frontend Features:
- `auth`
- `dashboard`
- `projects`
- `tasks`
- `materials`
- `expenses`
- `workers` & `labour`
- `attendance`
- `notifications`

## 🔥 Key Features

1. **Role-based Access Control (RBAC):** Distinct views and permissions for Admins, Managers, and Site Engineers.
2. **Real-time Capabilities:** Instant notifications and live updates powered by Socket.io.
3. **Interactive Dashboard:** Beautiful charts and summary widgets using `Recharts`.
4. **Project & Task Management:** Create projects, assign tasks, and track statuses seamlessly.
5. **Resource Tracking:** Manage material inward/outward flow and daily worker attendance.
6. **Financial Bookkeeping:** Easily track daily site expenses.
7. **Exportable Reports:** One-click to download data in clean PDF or Excel formats.

## 🛠️ Usage / Setup Instructions

### Prerequisites
- [Node.js](https://nodejs.org/) (v18+ recommended)
- [MongoDB](https://www.mongodb.com/) (Local or Atlas URI)

### 1. Backend Setup

```bash
cd backend

# Install Dependencies
npm install

# Environment Variables
# Create a .env file locally in the `backend/` directory based on the following pattern:
# PORT=5000
# NODE_ENV=development
# MONGO_URI=<Your MongoDB connection string>
# JWT_SECRET=<Your strong JWT Secret>

# Start the Development Server
npm start
# The backend will run on http://localhost:5000
```

### 2. Frontend Setup

```bash
cd frontend

# Install Dependencies
npm install

# Start the Vite Development Server
npm run dev
# The frontend will run on http://localhost:5173
```

## 🤝 Contribution

Make sure your code strictly follows the application formatting guidelines. Use modern UI practices when modifying the React frontend, and ensure all API modifications adhere to the current RESTful patterns.

---
*Generated robustly for the Civil Management System.*
