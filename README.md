# Patient Portal - Healthcare Management System

A modern, full-stack web application that provides patients with secure access to their healthcare information. This portal integrates with OpenMRS (Open Medical Record System) to allow patients to view their prescriptions and lab test results through an intuitive, user-friendly interface.

![Patient Portal Screenshot](https://via.placeholder.com/800x400?text=Patient+Portal+Screenshot)

## Features

- **Secure Authentication**: JWT-based authentication system
- **Prescription Management**: View current and past prescriptions
- **Lab Results**: Access lab test results and reports
- **Responsive Design**: Works on desktop and mobile devices
- **Modern UI**: Clean, intuitive interface with a focus on user experience

## Tech Stack

### Frontend
- Angular 20
- TypeScript
- RxJS for state management
- Angular Material for UI components

### Backend
- Node.js with Express
- JWT Authentication
- RESTful API design
- Integration with OpenMRS

### Development & Deployment
- Docker and Docker Compose
- Environment-based configuration
- Automated build process

## Prerequisites

- Node.js (v16 or later)
- npm (v8 or later)
- Docker and Docker Compose (for containerized deployment)
- Access to an OpenMRS instance

## Getting Started

### 1. Clone the Repository
```bash
git clone https://github.com/yourusername/patient-portal.git
cd patient-portal
```

### 2. Backend Setup
```bash
cd backend
cp .env.example .env
# Edit .env with your configuration
npm install
```

### 3. Frontend Setup
```bash
cd ../frontend-app
npm install
```

### 4. Running with Docker (Recommended)
```bash
# From the project root
docker-compose up --build
```

### 5. Running Manually

#### Backend
```bash
cd backend
npm start
```

#### Frontend (in a new terminal)
```bash
cd frontend-app
ng serve
```

The application will be available at `http://localhost:4200`

## Configuration

### Backend Environment Variables
Create a `.env` file in the backend directory with the following variables:
```
PORT=3000
JWT_SECRET=your_jwt_secret
OPENMRS_URL=http://localhost:8080/openmrs
OPENELIS_URL=http://localhost:8052
```

## API Documentation

The API documentation is available at `/api-docs` when running the backend server.

## Development

### Running Tests
```bash
# Frontend tests
cd frontend-app
ng test

# Backend tests
cd ../backend
npm test
```

### Code Style
This project uses ESLint and Prettier for code formatting. Run the following to check and fix code style:

```bash
# Frontend
cd frontend-app
npm run lint
npm run format

# Backend
cd ../backend
npm run lint
npm run format
```

## Deployment

### Production Build
```bash
# Build frontend
cd frontend-app
npm run build -- --configuration production

# Start production server
cd ../backend
npm start
```

### Docker Deployment
```bash
docker-compose -f docker-compose.prod.yml up --build -d
```



## Acknowledgments

- OpenMRS for the open-source medical records system
- Icons by [Icons8](https://icons8.com/)
- Built with ❤️ using Angular and Node.js
