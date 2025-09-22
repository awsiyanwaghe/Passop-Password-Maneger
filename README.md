# passOP – Secure Password Manager

A modern, responsive password manager built with React, Tailwind CSS, and React Router. This application helps users securely store and manage website credentials.

![React](https://img.shields.io/badge/React-18.2.0-blue)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.3.3-cyan)
![Vite](https://img.shields.io/badge/Vite-4.4.5-purple)

---

## Features

- 🔐 User Authentication
  - Login / Sign Up with backend API
  - Session persists in `localStorage`
  - Logout functionality with toast notifications

- 📋 Password Management
  - Add, edit, delete passwords
  - Copy username/password to clipboard
  - Show/hide password toggle

- 📱 Responsive Design
  - Works on desktop and mobile
  - Modern UI with gradient backgrounds and blur effects

- ⚡ Fast development with React, Vite, and Tailwind CSS

---

## Live Demo

(https://passop-password-maneger.vercel.app/)
---

## Screenshots

![Home Page](./frontend/public/passop.png)  

![Manager Page](./frontend/public/manage.png)  
*Password manager dashboard with saved credentials*

---

## Technology Stack

- **Frontend Framework:** React 18  
- **Build Tool:** Vite  
- **Styling:** Tailwind CSS  
- **Icons:** Lucide React  
- **Backend:** Node.js / Express (recommended)  
- **Deployment:** Vercel / Render  
## Getting Started
### 1. Clone the repository

```bash
git clone https://github.com/your-username/passop.git
cd passop

### 2. Install Dependencies

```bash

# Backend
cd backend
npm install

# Frontend
cd ../frontend
npm install

### 3. Setup Environment Variables
env setup 

PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
NEXTAUTH_SECRET=your_nextauth_secret
Frontend (frontend/.env):

### 4. Run the Application

```bash

cd backend
npm run dev


```bash

cd frontend
npm run dev
