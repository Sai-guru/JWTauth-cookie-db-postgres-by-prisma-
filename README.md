
# 🔐 Backend JWT Auth API
A robust Node.js backend for user authentication and role-based authorization using JWT, Express, Prisma, and PostgreSQL.

## ✨ Features
- 📝 User registration and login with JWT authentication
- 🛡️ Role-based access control (admin/client)
- 🔒 Secure password hashing with bcrypt
- 🍪 HTTP-only cookie for JWT storage
- 🗄️ Prisma ORM with PostgreSQL
- 📋 Request logging with Morgan
- ⚙️ Environment variable management with dotenv

## 📁 Project Structure
```
backend-jwtAuth/
├── middlewares/
│   └── middleware.ts         # Auth and admin middleware
├── prisma/
│   ├── schema.prisma         # Prisma schema
│   ├── seed.ts               # Seed script
│   └── migrations/           # Prisma migrations
├── routes.ts                 # Auth and user routes
├── server.ts                 # Express app entry point
├── package.json              # Project config and dependencies
├── tsconfig.json             # TypeScript config
├── .env                      # Environment variables
```

## 📦 Installed Packages

### 🛠️ Main Dependencies
- **express**: 🚏 Web framework
- **jsonwebtoken**: 🔑 JWT creation and verification
- **cookie-parser**: 🍪 Parse cookies (for JWT)
- **bcrypt-ts**: 🔒 Password hashing
- **morgan**: 📋 HTTP request logger
- **@prisma/client**: 🗄️ Prisma ORM client
- **prisma**: 🛠️ Prisma CLI
- **ts-dotenv**: ⚙️ Type-safe dotenv

### 🧑‍💻 TypeScript & Dev Dependencies
- **typescript**: 📝 TypeScript language
- **ts-node**: 🚀 Run TypeScript files
- **ts-node-dev**: ♻️ Hot-reload for development
- **nodemon**: 👀 File watcher for development
- **@types/express**: 📦 TypeScript types for Express
- **@types/jsonwebtoken**: 📦 Types for jsonwebtoken
- **@types/morgan**: 📦 Types for morgan
- **@types/node**: 📦 Node.js types
- **@types/cookie-parser**: 📦 Types for cookie-parser

## 🛠️ Environment Variables
Create a `.env` file in the root:
```
DATABASE_URL=your_postgres_connection_string
JWT_SECRET=your_super_secret_jwt_key
```

## 📜 Scripts
- `npm run dev` — 🚀 Start server in development mode (with hot reload)
- `npm run build` — 🏗️ Compile TypeScript to JavaScript
- `npm start` — ▶️ Start compiled server
- `npm run seed` — 🌱 Seed the database

## 🚦 Usage
1. **Install dependencies:**
   ```bash
   npm install
   ```
2. **Set up your `.env` file** (see above).
3. **Run migrations:**
   ```bash
   npx prisma migrate deploy
   ```
4. **Seed the database (optional):**
   ```bash
   npm run seed
   ```
5. **Start the server:**
   ```bash
   npm run dev
   ```

## 📡 API Endpoints
- `POST /auth/register` — 📝 Register a new user
- `POST /auth/login` — 🔑 Login and receive JWT in HTTP-only cookie
- `GET /AdminAuth` — 👑 Get all users (admin only, requires JWT)

## 👤 Author

[**Prigeesh**](https://github.com/Sai-guru)

🐧 Arch Linux | 🟦 TypeScript | 🛠️ Prisma | 🐘 PostgreSQL

Always feel free to discuss... 💬

---

## 📝 License
MIT
