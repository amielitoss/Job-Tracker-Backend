# JobTrackly Backend

REST API for **JobTrackly**, a full-stack job application tracker.

This backend handles authentication, application management, security middleware, and PostgreSQL database access for the live JobTrackly application.

## Live App

Frontend:

https://jobtrackly.netlify.app

Backend API:

https://job-tracker-backend-g3o7.onrender.com

Health check:

```http
GET /api/health
```

Example response:

```json
{
  "status": "OK",
  "message": "JobTrackly API is running"
}
```

## Tech Stack

- Node.js
- Express
- TypeScript
- PostgreSQL
- Neon
- JWT
- bcrypt
- Cookie Parser
- CORS
- Helmet
- express-rate-limit
- Resend
- Render

## Features

### Authentication

- User registration
- User login
- User logout
- Password hashing with bcrypt
- JWT authentication
- HTTP-only authentication cookies
- Protected API routes
- Cross-site production authentication

### Job Applications

Authenticated users can:

- Create job applications
- View their applications
- View a specific application
- Update an application
- Delete an application

## API Routes

### Health

```http
GET /api/health
```

Checks whether the API is running.

### Authentication

```http
POST /api/auth/register
```

Creates a new user account.

```http
POST /api/auth/login
```

Authenticates the user and creates an HTTP-only JWT cookie.

```http
POST /api/auth/logout
```

Logs the user out and clears the authentication cookie.

### Applications

```http
GET /api/applications
```

Returns the authenticated user's applications.

```http
GET /api/applications/:id
```

Returns one application.

```http
POST /api/applications
```

Creates a new application.

```http
PATCH /api/applications/:id
```

Updates an existing application.

```http
DELETE /api/applications/:id
```

Deletes an application.

## Security

The API includes several security measures:

- Password hashing with bcrypt
- JWT authentication
- HTTP-only cookies
- Secure cookies in production
- `SameSite=None` for production cross-site authentication
- CORS restricted to the configured frontend
- Helmet security headers
- API rate limiting
- Environment variables for sensitive configuration
- PostgreSQL parameterized queries

Production authentication is configured to work securely between the Netlify frontend and Render backend.

## Database

JobTrackly uses **PostgreSQL**, hosted with Neon.

Main resources:

- Users
- Job applications

Each application belongs to an authenticated user.

## Production Architecture

```text
React Frontend
Netlify
     ↓
Node.js / Express / TypeScript API
Render
     ↓
PostgreSQL
Neon
```

## Environment Variables

The backend uses environment variables for configuration.

```env
DATABASE_URL=
JWT_SECRET=
RESEND_API_KEY=
EMAIL_FROM=
FRONTEND_URL=
NODE_ENV=
```

Real secret values are never committed to GitHub.

Production environment variables are configured directly in Render.

## Local Development

Local setup is optional and only needed for developers who want to run the API themselves.

Clone the repository:

```bash
git clone https://github.com/amielitoss/Job-Tracker-Backend.git
```

Enter the backend directory:

```bash
cd Job-Tracker-Backend/job-tracker-backend
```

Install dependencies:

```bash
npm install
```

Create a local `.env` file and configure the required environment variables.

Start the development server:

```bash
npm run dev
```

By default, the API runs locally on:

```text
http://localhost:5000
```

## Scripts

```json
{
  "dev": "tsx watch src/server.ts",
  "build": "tsc",
  "start": "node dist/server.js"
}
```

## Deployment

The backend is deployed on **Render**.

The server uses the hosting platform's port when available:

```ts
const PORT = process.env.PORT || 5000;
```

The production database is hosted on **Neon PostgreSQL**.

The frontend is deployed separately on **Netlify**.

## Project Status

JobTrackly is deployed and working in production.

Completed:

- Authentication
- PostgreSQL integration
- Protected routes
- Application CRUD
- Cross-site cookie authentication
- Security middleware
- Production frontend/backend connection
- Neon database deployment
- Render backend deployment
- Netlify frontend deployment

## Related Project

The JobTrackly frontend contains the React user interface for the application.

Live app:

https://jobtrackly.netlify.app

## Author

**Carl Amiel Balita**

Junior Web Developer
