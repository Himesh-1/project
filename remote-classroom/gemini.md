
# Gemini Project Context

This document provides a summary of the Remote Classroom project for Gemini.

## Project Overview

The project is a real-time virtual classroom platform with a web-based client and a Node.js backend.

### Key Technologies

*   **Frontend:** React, Vite, Tailwind CSS
*   **Backend:** Node.js, Express, MongoDB, Mongoose, Socket.IO
*   **Authentication:** JWT (JSON Web Tokens)
*   **File Storage:** MinIO
*   **Deployment:** Docker

### Core Features

*   User authentication with roles (student, teacher, admin).
*   Class creation and management.
*   Real-time communication with Socket.IO.
*   Assignment creation, submission, and grading.
*   A forum for students to ask and answer doubts.
*   Uploading and sharing of study materials.

## Project Structure

The project is organized into three main directories:

*   `client/`: The React frontend application.
*   `server/`: The Node.js backend server.
*   `shared/`: Code shared between the client and server.

### Server Details

The server is an Express application with the following structure:

*   `src/config/`: Configuration for the database (MongoDB) and file storage (MinIO).
*   `src/controllers/`: Request handlers for the API endpoints.
*   `src/middleware/`: Custom middleware, including authentication.
*   `src/models/`: Mongoose schemas for the database models.
*   `src/routes/`: API routes for the different features.
*   `src/services/`: Business logic, such as file uploads.
*   `src/sockets/`: Socket.IO event handlers.
*   `src/utils/`: Utility functions.

### API Endpoints

*   **Authentication (`/api/auth`):**
    *   `POST /register`: Register a new user.
    *   `POST /login`: Log in a user.
*   **Classes (`/api/classes`):**
    *   `POST /`: Create a new class (teacher only).
    *   `GET /`: Get all classes.
    *   `GET /:id`: Get a class by ID.
    *   `POST /:id/join`: Join a class (student only).
*   **Assignments (`/api/assignments`):**
    *   `POST /`: Create a new assignment (teacher only).
    *   `GET /:classId`: Get all assignments for a class.
    *   `POST /:id/submit`: Submit an assignment (student only).
    *   `POST /:id/grade/:subId`: Grade a submission (teacher only).
*   **Doubts (`/api/doubts`):**
    *   `POST /`: Post a new doubt (student only).
    *   `GET /:classId`: Get all doubts for a class.
    *   `POST /:id/reply`: Reply to a doubt.
*   **Materials (`/api/materials`):**
    *   `POST /`: Upload a new material (teacher only).
    *   `GET /:classId`: Get all materials for a class.

## Getting Started

Refer to the `README.md` file for detailed instructions on how to set up and run the project.
