# 🛠️ Enterprise Fault Tracking System

A modern, secure, and robust issue tracking and management system designed for enterprise IT departments. Built with a focus on security, real-time data synchronization, and a seamless user experience using Supabase (PostgreSQL).

## 🚀 Key Features

### Core Functionality
- **Issue Lifecycle Management**: Create, track, and resolve maintenance requests with status updates (Pending, In Progress, Resolved).
- **Organization Management**: Integrated department, employee, and technician management modules.
- **Advanced Filtering**: Search and filter by department, issue type, device category, or status.
- **Data Export**: Support for exporting reports in Excel (.xlsx) and PDF formats.
- **Real-time Sync**: Instant data updates across all clients using Supabase Realtime.
- **Responsive UI**: Fully optimized for mobile, tablet, and desktop viewports.

### Security & Robustness
- **Rate Limiting**: Integrated protection against automated login attempts and DDoS.
- **Security Auditing**: Failed login attempt tracking and browser fingerprinting.
- **Data Integrity**: Input sanitization and protection against XSS and SQL injection.
- **Session Security**: Automated session timeout management.
- **Authorization**: Role-based access control (RBAC) with Admin and User roles.

### User Experience
- **Dynamic Theming**: Support for System, Dark, and Light modes.
- **Interactive Feedback**: Real-time toast notifications and auditory feedback for critical actions.
- **Analytics Dashboard**: Visual statistics and trend analysis using interactive charts.

## 🏗️ Technical Stack

- **Frontend**: Vanilla JavaScript (ES6+), HTML5, CSS3 (Custom Design System)
- **Backend/DB**: [Supabase](https://supabase.com/) (PostgreSQL)
- **Authentication**: Custom Auth Layer with PostgreSQL RLS (Row Level Security)
- **Deployment**: Netlify / Vercel compatible

## 🔧 Installation & Setup

### 1. Database Setup
The system uses Supabase for data persistence and real-time features.
1. Create a new project on [Supabase](https://supabase.com).
2. Execute the schema scripts in the SQL Editor in the following order:
   - `supabase-schema.sql` (Tables & RLS)
   - `insert-data.sql` (Organizational Data)
   - `insert-teknisyenler.sql` (Technical Team)
   - `users-schema.sql` (Auth & Users)

### 2. Configuration
Update `js/supabase-config.js` with your project credentials:
```javascript
const SUPABASE_URL = 'YOUR_SUPABASE_URL';
const SUPABASE_ANON_KEY = 'YOUR_ANON_KEY';
```

### 3. Running Locally
Simply serve the files using any local HTTP server (e.g., Live Server in VS Code or `npx http-server`).

## 📁 Project Structure

```text
├── index.html              # Main application entry
├── admin.html              # Management dashboard
├── css/                    # Modular style system
├── js/                     # Application logic & services
│   ├── supabase-config.js  # Infrastructure configuration
│   ├── app.js              # Core application controller
│   ├── admin.js            # Dashboard logic
│   ├── security.js         # Security & Auth middleware
│   └── reports.js          # Analytics & Export services
├── supabase-schema.sql     # Database structure
└── README.md               # Documentation
```

## 📈 Enterprise Readiness

This project demonstrates several advanced engineering patterns:
- **Migration Patterns**: Transitioned from NoSQL (Firebase) to Relational (PostgreSQL) for better data consistency.
- **Security First**: Implementation of RLS policies directly in the database to ensure data isolation.
- **Clean Architecture**: Decoupled UI logic from data services for easier maintenance.

---

**Note**: This system was developed as a professional solution for IT infrastructure management. It is designed to be easily scalable and adaptable to various organizational structures.
