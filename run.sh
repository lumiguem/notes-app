#!/bin/bash
# =====================================================
# Notes App - Full Startup Script
# Backend + Frontend + Database
# =====================================================

set -e

# ==========================
# CONFIGURATION
# ==========================
DB_USER="root"
DB_PASSWORD="root"   # Change if needed
DB_NAME="notes_db"

BACKEND_DIR="backend/notes-app"
FRONTEND_DIR="frontend/notes-app"
DB_INIT_FILE="$BACKEND_DIR/db/init.sql"

BACKEND_PORT=8080
FRONTEND_PORT=5173

# ==========================
# DEPENDENCY CHECKS
# ==========================
echo "🔍 Checking required tools..."

command -v java >/dev/null 2>&1 || { echo "❌ Java is not installed"; exit 1; }
command -v node >/dev/null 2>&1 || { echo "❌ Node.js is not installed"; exit 1; }
command -v npm  >/dev/null 2>&1 || { echo "❌ npm is not installed"; exit 1; }
command -v mysql >/dev/null 2>&1 || { echo "❌ MySQL client is not installed"; exit 1; }

# ==========================
# MAVEN / MAVEN WRAPPER
# ==========================
cd "$BACKEND_DIR"

if [ -f "./mvnw" ]; then
  MVN_CMD="./mvnw"
  echo "✅ Using Maven Wrapper"
elif command -v mvn >/dev/null 2>&1; then
  MVN_CMD="mvn"
  echo "✅ Using system Maven"
else
  echo "❌ Maven is not installed and Maven Wrapper not found"
  exit 1
fi

cd ../../
echo "✅ All dependencies found"

# ==========================
# DATABASE INITIALIZATION
# ==========================
echo "💾 Initializing database..."

if [ -f "$DB_INIT_FILE" ]; then
  mysql -u "$DB_USER" -p"$DB_PASSWORD" < "$DB_INIT_FILE"
else
  echo "⚠️ DB init file not found, running inline SQL..."

  mysql -u "$DB_USER" -p"$DB_PASSWORD" <<EOF
CREATE DATABASE IF NOT EXISTS $DB_NAME
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE $DB_NAME;

CREATE TABLE IF NOT EXISTS users (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL
);

INSERT IGNORE INTO users (username, password)
VALUES (
  'miguel',
  '\$2a\$10\$L3hfN3ux8gqj9kGlMiz5V.z.2um7eIX2I9uM1r8/2pl0V0xqT88ty'
);

CREATE TABLE IF NOT EXISTS notes (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    content TEXT,
    archived BOOLEAN NOT NULL DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        ON UPDATE CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS categories (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL UNIQUE
);

CREATE TABLE IF NOT EXISTS note_categories (
    note_id BIGINT NOT NULL,
    category_id BIGINT NOT NULL,
    PRIMARY KEY (note_id, category_id),
    CONSTRAINT fk_note FOREIGN KEY (note_id)
        REFERENCES notes(id) ON DELETE CASCADE,
    CONSTRAINT fk_category FOREIGN KEY (category_id)
        REFERENCES categories(id) ON DELETE CASCADE
);
EOF
fi

echo "✅ Database ready"

# ==========================
# BACKEND
# ==========================
echo "🚀 Starting Backend (Spring Boot)..."

cd "$BACKEND_DIR"
$MVN_CMD clean install -DskipTests
$MVN_CMD spring-boot:run > backend.log 2>&1 &
BACKEND_PID=$!

cd ../../

# ==========================
# FRONTEND
# ==========================
echo "🎨 Starting Frontend (Vite + React)..."

cd "$FRONTEND_DIR"

if [ ! -d "node_modules" ]; then
  npm install
fi

npm run dev > frontend.log 2>&1 &
FRONTEND_PID=$!

cd ..

# ==========================
# OPEN BROWSER
# ==========================
echo "⏳ Waiting for services..."
sleep 5

echo "🌐 Opening browser..."
if [[ "$OSTYPE" == "darwin"* ]]; then
  open http://localhost:$FRONTEND_PORT
elif [[ "$OSTYPE" == "linux-gnu"* ]]; then
  xdg-open http://localhost:$FRONTEND_PORT
fi

# ==========================
# FINAL INFO
# ==========================
echo "===================================="
echo "✅ Notes App is running"
echo "🔐 Username: miguel"
echo "🔐 Password: admin123"
echo "🖥️  Frontend: http://localhost:$FRONTEND_PORT"
echo "⚙️  Backend:  http://localhost:$BACKEND_PORT"
echo "===================================="

wait $BACKEND_PID $FRONTEND_PID
