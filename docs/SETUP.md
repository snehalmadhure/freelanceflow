# Local Setup & Run Guide

Follow these steps to run the complete FreelanceFlow platform on your local machine.

## Prerequisites
1. Python 3.9+
2. MySQL 8.0+
3. Node.js/npx (Optional, for Live Server)

## 1. Database Setup
1. Create a MySQL database named `freelanceflow`:
   ```sql
   CREATE DATABASE freelanceflow;
   ```
2. Import the schema and seed data:
   ```bash
   mysql -u root -p freelanceflow < database/schema.sql
   mysql -u root -p freelanceflow < database/seed.sql
   ```

## 2. Backend Setup
1. Open a terminal in the `backend/` directory.
2. Create and activate a Virtual Environment:
   ```bash
   python -m venv venv
   # Windows:
   venv\Scripts\activate
   # Mac/Linux:
   source venv/bin/activate
   ```
3. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```
4. Environment Variables:
   - Copy `.env.example` to `.env` inside the `backend/` directory.
   - Adjust `DATABASE_URL` if your MySQL user/password differs.
5. Start the Flask Server:
   ```bash
   flask run
   # Server will start on http://localhost:5000
   ```

## 3. Frontend Setup
The frontend is pure HTML/CSS/JS. You DO NOT need to run a build process. You just need to serve it using a local HTTP server (don't open files directly in the browser via `file://`).

1. Open a *new* terminal in the `frontend/` directory.
2. Use Python's built-in server or npx:
   ```bash
   python -m http.server 8000
   # OR using npx:
   npx serve .
   ```
3. Open `http://localhost:8000/public/index.html` in your browser.

## Test Accounts
You can log in with the seeded accounts:
- **Client**: `alice@techcorp.com` / password: `password123`
- **Freelancer**: `rahul.sharma@example.com` / password: `password123`
- **Admin (Host)**: `admin@freelanceflow.com` / password: `adminpassword`
