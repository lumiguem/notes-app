# Notes App – Full Stack Technical Assignment

This project is a full-stack Notes Management application developed as a technical assignment.  
It includes authentication, secure APIs, and persistent storage.

---

## 🚀 Features

- JWT-based authentication with expiration
- Create, edit, archive, and delete notes
- Category management
- Secure REST API using Spring Security
- Modern frontend with React and TypeScript
- MySQL persistence

---

## 🔐 Demo Credentials

Use the following credentials to log into the application:

- **Username:** `miguel`
- **Password:** `admin123`

> The password is stored securely using BCrypt hashing.

---

## 🛠️ Tech Stack

### Backend
- Java **17**
- Spring Boot **3.2.3**
- Spring Security (JWT)
- Spring Data JPA
- MySQL **8.x**
- Maven **3.9+** (or Maven Wrapper)

### Frontend
- Node.js **18.x**
- npm **9.x**
- React **18**
- TypeScript
- Vite **5**
- Tailwind CSS

---

## 📦 Requirements

Ensure the following tools are installed:

| Tool      | Version |
|----------|---------|
| Java     | 17      |
| Node.js | 18.x    |
| npm     | 9.x     |
| MySQL   | 8.x     |
| Maven   | 3.9+ *(or Maven Wrapper)* |

---

## ▶️ Running the Application

The project includes a startup script that initializes everything automatically.

### 1️⃣ Make the script executable (Linux/macOS)

```bash
chmod +x run.sh
