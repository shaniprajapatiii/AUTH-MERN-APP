## Hii there !!

**Shani Prajapati**

A passionate MERN stack developer focused on building secure and scalable web applications. This project demonstrates proficiency in full-stack development, authentication systems, and modern web technologies.

---

# MERN Authentication App

A full-stack authentication application built with MongoDB, Express.js, React, and Node.js (MERN Stack). This project implements secure user authentication with JWT tokens, password hashing, and protected routes.

## 🚀 Features

- **User Registration & Login**: Secure signup and login functionality
- **JWT Authentication**: Token-based authentication for secure sessions
- **Password Encryption**: Bcrypt password hashing for security
- **Protected Routes**: Private routes accessible only to authenticated users
- **Input Validation**: Server-side validation using Joi
- **Responsive UI**: Modern React frontend with React Router
- **Toast Notifications**: User-friendly notifications for actions and errors
- **Session Management**: Automatic token refresh and session handling

## 🛠️ Tech Stack

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB object modeling
- **JWT** - JSON Web Tokens for authentication
- **Bcrypt** - Password hashing
- **Joi** - Data validation
- **CORS** - Cross-origin resource sharing
- **Dotenv** - Environment variables management

### Frontend
- **React** - UI library
- **React Router DOM** - Client-side routing
- **Vite** - Build tool and development server
- **React Toastify** - Toast notifications
- **CSS3** - Styling

## 🔐 API Endpoints

### Authentication Routes
- `POST /auth/signup` - Register new user
- `POST /auth/login` - Login user
- `GET /ping` - Health check
- `GET /db-status` - Database connection status

## 💡 Features Implementation

### Authentication Flow
1. User registers with name, email, and password
2. Password is hashed using bcrypt (10 salt rounds)
3. User credentials stored in MongoDB
4. On login, JWT token generated (24h expiry)
5. Token stored in localStorage
6. Protected routes check token validity
7. Automatic token refresh on page reload

### Security Features
- Password hashing with bcrypt
- JWT token-based authentication
- Input validation with Joi
- Protected routes on both frontend and backend
- HTTP-only secure sessions
- CORS enabled for cross-origin requests

