📌 Task Manager Frontend
-----------------------------------------------------------
-----------------------------------------------------------
📝 Overview

This is the frontend application for the Task Management System, built using Next.js (App Router) and TypeScript.

It connects to the backend API to provide:

Secure authentication

Task management (CRUD)

Search and filtering

Responsive UI

Token-based session handling

Toast notifications

The application is fully responsive and works on both desktop and mobile devices.
---------------------------------------------------------------------------------
🚀 Tech Stack

Next.js (App Router)

TypeScript

React

Tailwind CSS

Axios / Fetch API

JWT Authentication

React Toast Notifications
---------------------------------------------------
🔐 Authentication Flow

The application uses:

✔ Access Token

Stored after login

Sent in request headers

Used to access protected routes

✔ Refresh Token

Used to generate new access tokens

Keeps user logged in

Automatically handled in the application
-----------------------------------------------------
Flow:

User logs in

Tokens are received from backend

Access token is stored

API requests include token

If token expires → refresh token is used

User remains logged in
-----------------------------------------------------
✨ Features
👤 Authentication

Login page

Registration page

Token storage

Auto login session

Logout functionality
------------------------------------------------------
📋 Task Dashboard

Display all tasks

Responsive design

Clean UI layout

Real-time updates after actions
-----------------------------------------------------
🔎 Search & Filtering

Search tasks by keyword

Filter by status

Combined search + filter support
----------------------------------------------------
🛠 CRUD Operations

Add Task

Edit Task

Delete Task

Toggle Task Status
----------------------------------------------------------------
🔔 Notifications

Success toasts

Error handling messages

Simple user feedback system
------------------------------------------------------------
📁 Project Structure (Example)
task-manager-frontend/
│
├── app/
│   ├── login/
│   ├── register/
│   ├── dashboard/
│
├── components/
├── services/
├── hooks/
├── types/
├── utils/
├── public/
└── .env.local
⚙ Environment Variables

Create a .env.local file:
-------------------------------------------------------
NEXT_PUBLIC_API_URL=http://localhost:5000
----------------------------------------------
If deployed, replace with your backend live URL.
---------------------------------------------------
🏃‍♂️ How to Run Locally
------------------------------------
1️⃣ Install Dependencies
npm install
-------------------------------------
2️⃣ Create .env.local

Add backend API URL.
------------------------------------
3️⃣ Run Development Server
npm run dev

Application will run at:

http://localhost:3000
------------------------------------------------
📱 Responsive Design

Mobile-friendly layout

Clean dashboard UI

Works on all screen sizes

Optimized for usability
------------------------------------------------
🔄 API Integration

The frontend communicates with the backend using REST APIs for:

Authentication

Task CRUD operations

Search & filtering

Token refresh

All protected requests include the Access Token.
-------------------------------------------------
🎯 Project Status

✔ Login & Registration Working
✔ Token Authentication Implemented
✔ Task Dashboard Complete
✔ CRUD Operations Working
✔ Search & Filtering Implemented
✔ Responsive UI
✔ Notifications Added
---------------------------------------------------------
👨‍💻 Author

Part of the Task Management System project using:

Node.js (Backend)

SQLite Database

Next.js + TypeScript + Tailwind (Frontend)