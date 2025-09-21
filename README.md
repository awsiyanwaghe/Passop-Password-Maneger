# passOP – Secure Password Manager

passOP is a **React-based secure password manager** with a clean UI, dark mode, and login/logout authentication. Store your website credentials safely and access them anytime.

---

## Features

- **User Authentication**
  - Login / Sign Up with backend API
  - User session persists in `localStorage`
  - Logout functionality

- **Password Management**
  - Add, edit, delete passwords
  - Copy username/password to clipboard
  - Show/hide password toggle

- **Responsive Design**
  - Works on desktop and mobile
  - Modern UI with gradient backgrounds and blur effects

- **Dark Mode**
  - Toggle between light and dark themes
  - Dark mode preference persists across pages

- **Frontend Technologies**
  - React.js, Tailwind CSS, Lucide icons, React Router

- **Backend Integration**
  - Supports login and registration via REST API (Express / Node.js backend recommended)
  - Passwords saved in browser `localStorage` for simplicity (can be extended to backend storage)

---

## Screenshots

![Login Page](screenshots/login.png)  
*Login / Sign Up page with dark mode*

![Manager Page](screenshots/manager.png)  
*Password manager dashboard with saved credentials*

---

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/your-username/passop.git
cd passop
