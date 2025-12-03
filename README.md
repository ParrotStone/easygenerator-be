# EasyGenerator Backend Application

This is a backend service built with NestJS, Prisma, and MongoDB, configured to run locally using Docker Compose in a replica set environment.

## 🌟 Core Features

This application implements a basic, secure user management system:

1. **User Authentication:**
   - Sign Up (`/auth/signup`)
   - Sign In (`/auth/signin`)
2. **JWT-Based Protection:** Secure endpoints using NestJS Guards and Passport.
3. **User Profile:** Protected endpoint to retrieve the current authenticated user's profile (`/auth/profile`).

## 🛡️ Advanced Architecture & Security Features

The application is built using best practices for security, observability, and reliability in a NestJS environment:

| Feature                           | Purpose                                                                                                                                     |
| :-------------------------------- | :------------------------------------------------------------------------------------------------------------------------------------------ |
| **Request Logging Middleware**    | Logs details (method and path, etc) for every incoming HTTP request, crucial for monitoring.                                                |
| **Correlation IDs (Tracing)**     | Automatically injects a unique ID into every request, allowing tracing of a single transaction across all logs and services.                |
| **Global Exception Filter**       | Catches and standardizes all application-level errors (including internal server errors and thrown `HttpExceptions`) into a consistent log. |
| **Winston Logger Implementation** | Uses a custom, production-ready logger (beyond Nest's default) for structured, timestamped logging (e.g., info, warn, error).               |
| **Helmet Middleware**             | Implements various security HTTP headers to protect the application from common web vulnerabilities (e.g., XSS attacks, clickjacking).      |
| **Rate Limiting**                 | Prevents resource exhaustion and brute-force attacks by limiting the number of requests a single IP can make within a defined time window.  |
| **Data Validation (DTOs)**        | Uses class-validator decorators on Data Transfer Objects (DTOs) to ensure all incoming data conforms to strict schema requirements.         |

## 🛠️ Technologies Used

| Technology           | Purpose                                                                  |
| :------------------- | :----------------------------------------------------------------------- |
| **NestJS**           | High-level framework for scalable server-side applications.              |
| **Prisma**           | Modern database toolkit (ORM/Query Builder).                             |
| **MongoDB**          | Document database for persistent storage.                                |
| **Docker & Compose** | Containerization for consistent development and production environments. |
| **JWT**              | Access token generation for session management.                          |

## 🚀 Getting Started

Follow these steps to get the application running on your local machine using Docker Compose.

### Prerequisites

1. Docker and Docker Compose installed.
2. Node.js (for running local Prisma commands).

### Step 1: Critical Prisma Configuration (Fixing the Runtime Error)

Because the development environment uses volume mounting, Prisma needs to know which engine binaries to download for both your host machine (`native`) and the Alpine Linux container (`linux-musl-arm64-openssl-3.0.x`).

**a. Update `schema.prisma`:**

Ensure the `generator client` block in your `prisma/schema.prisma` file includes the `binaryTargets` array exactly as shown:

```prisma
generator client {
  provider        = "prisma-client-js"
  // MUST include both native (your host OS) and the Docker container's OS
  binaryTargets   = ["native", "linux-musl-arm64-openssl-3.0.x"]
}
```

**b. Generate Client:**

Run this command on your **host machine** to download the necessary binaries:

```bash
npx prisma generate
```

### Step 2: Running the Application with Docker Compose

Use the provided `docker-compose.dev.yml` for local development. This configuration ensures:

- MongoDB runs as a replica set (`rs0`).
- The backend service uses the development build stage.
- The application runs `npx prisma generate` **inside the container** right before starting the NestJS server, ensuring the Prisma Query Engine is correctly located in the mounted volume.

Execute the following command:

```bash
docker compose -f docker-compose.dev.yml up --build
```

The application will be accessible at `http://localhost:3000`

## 🚦 API Endpoints

Once the application is running, you can test the following endpoints using Postman or a similar tool.

### 1. Sign Up (Register User)

- **URL:** `POST http://localhost:3000/auth/signup`
- **Body (JSON):**

```json
{
  "email": "user@example.com",
  "password": "strongpassword123"
}
```

🚦 API Endpoints

Once the application is running, you can test the following endpoints using Postman or a similar tool.

1. **Sign Up (Register User)**
   - **URL:** `POST http://localhost:3000/auth/signup`
   - **Body (JSON):**
     ```json
     {
       "email": "user@example.com",
       "password": "strongpassword123"
     }
     ```
   - **Success Status:** `201 Created`

2. **Sign In (Get Token)**
   - **URL:** `POST http://localhost:3000/auth/signin`
   - **Body (JSON):**
     ```json
     {
       "email": "user@example.com",
       "password": "strongpassword123"
     }
     ```
   - **Success Status:** `200 OK`
   - **Response:** Returns a JWT `accessToken`.

3. **Get Profile (Protected Endpoint)**
   - **URL:** `GET http://localhost:3000/auth/profile`
   - **Authentication:** Requires the JWT from the Sign In step.
   - **Header:**
     ```
     Authorization: Bearer <YOUR_ACCESS_TOKEN>
     ```
   - **Success Status:** `200 OK`
   - **Response:** Returns the user's profile data (e.g., `id`, `email`).
