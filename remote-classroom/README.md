# Remote Classroom

A real-time virtual classroom platform built with Node.js, Express, MongoDB, and Socket.IO.

## Project Overview

Remote Classroom is a web application that enables teachers to create and conduct virtual classes while students can join these classes. The platform includes user authentication, class management, and real-time communication capabilities.

### Features

- User authentication (registration and login)
- Role-based access (student, teacher, admin)
- Class creation and management
- Real-time communication using Socket.IO
- Dockerized services for easy deployment

## Project Structure

```
remote-classroom/
├── client/              # Frontend application (to be developed)
├── server/              # Backend server
│   ├── src/
│   │   ├── config/      # Configuration files
│   │   ├── controllers/ # Request handlers
│   │   ├── middleware/  # Custom middleware
│   │   ├── models/      # Database models
│   │   ├── routes/      # API routes
│   │   ├── services/    # Business logic
│   │   ├── sockets/     # Socket.IO handlers
│   │   ├── utils/       # Utility functions
│   │   ├── app.js       # Express app configuration
│   │   └── server.js    # Server entry point
│   ├── package.json     # Server dependencies
│   └── Dockerfile       # Server Docker configuration
├── shared/              # Shared code between client and server
├── tests/               # Test files
├── docker-compose.yml   # Docker Compose configuration
├── .env                 # Environment variables
└── .gitignore           # Git ignore rules
```

## Tech Stack

### Backend
- **Node.js** - JavaScript runtime environment
- **Express.js** - Web application framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB object modeling
- **Socket.IO** - Real-time communication
- **JSON Web Tokens (JWT)** - Authentication
- **Bcrypt** - Password hashing

### Infrastructure
- **Docker** - Containerization platform
- **Docker Compose** - Multi-container Docker applications
- **MongoDB** - Database service
- **MinIO** - Object storage service

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- Docker and Docker Compose
- Git

### Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd remote-classroom
   ```

2. Install server dependencies:
   ```bash
   cd server
   npm install
   ```

3. Set up environment variables:
   - Copy the `.env.example` file to `.env` (if it exists) or use the existing `.env` file
   - Update the values as needed:
     ```
     PORT=5000
     MONGO_URI=your_mongodb_connection_string
     JWT_SECRET=your_jwt_secret
     MINIO_ENDPOINT=http://minio:9000
     MINIO_ACCESS_KEY=minio
     MINIO_SECRET_KEY=minio123
     ```

### Running the Application

#### Option 1: Using Docker (Recommended)

1. Start all services using Docker Compose:
   ```bash
   docker-compose up -d
   ```

   This will start:
   - MongoDB database on port 27017
   - MinIO object storage on ports 9000 (API) and 9001 (Console)
   - Server application on port 5000

2. Access the services:
   - Server API: http://localhost:5000
   - MinIO Console: http://localhost:9001

#### Option 2: Running Locally

1. Start MongoDB (if not using Docker):
   - Install MongoDB locally or use a cloud MongoDB service
   - Update the `MONGO_URI` in your `.env` file

2. Start the server:
   ```bash
   cd server
   npm run dev  # For development with nodemon
   # or
   npm start    # For production
   ```

3. The server will be running on http://localhost:5000 (or your specified PORT)

### API Endpoints

#### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user

#### Classes
- `POST /api/classes` - Create a new class (Teacher only)
- `GET /api/classes` - Get all classes
- `GET /api/classes/:id` - Get class by ID
- `POST /api/classes/:id/join` - Join a class (Student only)

### User Roles

1. **Student**
   - Can join classes
   - Can view class information

2. **Teacher**
   - Can create classes
   - Can manage their classes

3. **Admin**
   - Has all privileges (not fully implemented yet)

## Development

### Server Development

1. Install dependencies:
   ```bash
   cd server
   npm install
   ```

2. Start the development server:
   ```bash
   npm run dev
   ```

### Code Structure

#### Models
- `User`: Represents a user with name, email, password, and role
- `Class`: Represents a class with title, description, teacher, students, and schedule

#### Controllers
- `authController`: Handles user registration and login
- `classController`: Manages class creation, retrieval, and joining

#### Routes
- `authRoutes`: Authentication-related routes
- `classRoutes`: Class-related routes

### Authentication

The application uses JWT for authentication. After login, the server returns a token that must be included in the Authorization header for protected routes:

```
Authorization: Bearer <your-token>
```

## Deployment

### Docker Deployment

1. Build and run the containers:
   ```bash
   docker-compose up -d
   ```

2. The application will be available at:
   - API: http://localhost:5000

### Manual Deployment

1. Set up a MongoDB database (local or cloud)
2. Configure environment variables
3. Install dependencies:
   ```bash
   cd server
   npm install --production
   ```
4. Start the server:
   ```bash
   npm start
   ```

## Testing

To run tests:
```bash
cd server
npm test
```

## Contributing

1. Fork the repository
2. Create a feature branch:
   ```bash
   git checkout -b feature/your-feature-name
   ```
3. Commit your changes:
   ```bash
   git commit -am 'Add some feature'
   ```
4. Push to the branch:
   ```bash
   git push origin feature/your-feature-name
   ```
5. Create a new Pull Request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Support

For support, please open an issue on the repository or contact the development team.