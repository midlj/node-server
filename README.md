# E-Commerce Backend API

A production-ready e-commerce backend built with Node.js, Express, and MongoDB.

## Features

- RESTful API with modular controllers, services, and routes
- JWT authentication (login, register, refresh tokens, bcrypt password hashing)
- Role-based access: Admin, Store Manager, User
- Models: Users, Products, Categories, Orders, Cart, Wishlist, Reviews, Payments
- Product & order management, analytics endpoints, store/user management
- Middleware: role-based access, input validation, error handling, logging, rate limiting, security headers
- Testing: Jest & Supertest, seed data for workflows
- Swagger/OpenAPI documentation
- ESLint & Prettier for code style

## Getting Started

1. **Install dependencies:**
   ```bash
   npm install
   ```
2. **Configure environment:**
   - Copy `.env.example` to `.env` and set your variables (MongoDB URI, JWT secret, etc).
3. **Run the server:**
   ```bash
   npm start
   ```
4. **Run tests:**
   ```bash
   npm test
   ```

## Project Structure

- `src/` - Main source code (controllers, models, routes, middleware, services, config, utils)
- `tests/` - Test cases
- `seed/` - Seed scripts and data
- `.github/` - Copilot instructions
- `.vscode/` - VSCode tasks

## Documentation

- API docs available at `/api-docs` (Swagger UI)

---

For more details, see code comments and Swagger docs.

---

run with docker with one command = ./run.sh start
