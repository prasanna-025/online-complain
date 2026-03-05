# Resolu - Smart Complaint Management System

A premium, full-stack complaint management system built with Flask and SQLite, featuring a modern, dark-themed glassmorphic UI.

## Project Structure

- `frontend/`: Contains all client-side assets and templates.
  - `templates/`: Jinja2 HTML templates.
  - `static/`: CSS styling and JavaScript interactions.
- `backend/`: Core application logic and database models.
  - `app.py`: Flask application routes and configuration.
  - `models.py`: SQLAlchemy database models.
  - `config.py`: Application settings.

## Getting Started

1. **Prerequisites**: Ensure you have Python 3.8+ installed.
2. **Setup**:
   ```bash
   pip install flask flask-sqlalchemy flask-login werkzeug
   ```
3. **Run**:
   ```bash
   cd project/backend
   python app.py
   ```
4. **Access**: Open `http://127.0.0.1:5000` in your browser.

## Features

- **User Authentication**: Secure register/login system.
- **Complaint Management**: Submit, track, and view complaints.
- **Admin Dashboard**: Centralized view for administrators to manage all system complaints.
- **Modern UI**: Fully responsive, high-performance design with glassmorphism effects.
