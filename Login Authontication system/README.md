# Login Authentication System

This project is a secure, client-side **User Registration & Login Authentication System** developed as **Level 2 - Task 4** for the **Oasis Infobyte Web Development & Designing Internship (OIBSIP)**.

## 📌 Project Overview
The objective of this task was to build an intuitive authentication portal featuring user registration, login validation, password hashing, and session-based route protection using Vanilla JavaScript and browser `localStorage`.

## ✨ Key Features
- **Modern Split-Screen Glassmorphism UI:** Features a clean hero branding section paired with a frosted-glass authentication card over a vibrant abstract background.
- **User Registration & Validation:**
  - Enforces password strength rules (minimum 8 characters and at least 1 numeric digit).
  - Prevents duplicate username/email registrations.
- **SHA-256 Password Hashing:** Uses the browser's native Web Crypto API (`crypto.subtle.digest`) to hash passwords before storing them in `localStorage`—ensuring no plain-text passwords are ever saved.
- **Secure Login & Generic Error Handling:** Validates credentials against stored hashes and displays generic error messages without revealing which field is incorrect.
- **Protected Dashboard Route:** Restricts direct access to `dashboard.html` unless an active user session is verified, automatically redirecting unauthorized visitors back to the login page.
- **Session Logout:** Clears active session storage upon logout and redirects safely to the sign-in portal.

## 🛠️ Tech Stack
- **HTML5**
- **CSS3** (Flexbox, Glassmorphism `backdrop-filter`, Media Queries)
- **JavaScript (Vanilla)** (Web Crypto API SHA-256, `localStorage`, DOM Manipulation)

## 📂 Folder Structure
```text
OIBSIP/WebDev-L2-LoginAuthSystem/
├── index.html
├── dashboard.html
├── style.css
├── script.js
└── README.md
```

## 🚀 How to Run
1. Clone or download this repository.
2. Navigate to the `WebDev-L2-LoginAuthSystem` directory.
3. Open `index.html` in any modern web browser.
4. Register a new account and sign in to access the protected dashboard.
