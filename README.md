# Production-Ready Node.js Backend Boilerplate

A comprehensive, production-level boilerplate for building scalable and secure Node.js APIs using Express, TypeScript, and MongoDB.

## Features

- **TypeScript**: Typed development with TS.
- **Architecture**: Layered architecture (Controllers, Services, Models, Routes).
- **Security**: 
  - Helmet for security headers
  - CORS enabled
  - Rate limiting
  - Data sanitization
  - Hashing with bcryptjs
  - JWT Authentication
- **Database**: MongoDB with Mongoose.
- **Validation**: Request validation using Zod.
- **Error Handling**: Centralized global error handling with custom `ApiError` class.
- **Logging**: Advanced logging with Winston and Morgan.
- **Documentation**: Automatic API documentation with Swagger/OpenAPI.
- **Environment Management**: Environment variables validation with Zod.
- **Tooling**:
  - ESLint for linting
  - Prettier for formatting
  - Husky & Lint-staged for git hooks

## Getting Started

### Prerequisites

- Node.js (v14+)
- MongoDB

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```
3. Set up environment variables:
   ```bash
   cp .env.example .env
   ```
   Edit `.env` with your configuration.

### Deployment

To build and start for production:
```bash
npm run build
npm start
```

### Development

To start in development mode with hot-reload:
```bash
npm run dev
```

## Folder Structure

```
src/
  configs/         # Configuration files (db, env, swagger)
  controllers/     # Request handlers
  middlewares/     # Custom middlewares (auth, error, validate)
  models/          # Mongoose models
  routes/          # Route definitions
  services/        # Business logic (optional, for complex apps)
  utils/           # Helper functions & utilities
  validations/     # Zod validation schemas
  types/           # TypeScript interfaces/types
  app.ts           # Express app setup
  server.ts        # Entry point
```

## API Documentation

Once the server is running, visit: `http://localhost:5000/api-docs` to see the Swagger documentation.

## License

MIT
