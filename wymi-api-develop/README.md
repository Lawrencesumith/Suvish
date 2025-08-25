# Wymi API

Wymi API is a production-ready backend service for the **Wymi E-commerce Platform**, built using **Node.js**, **TypeScript**, **Express**, and **Prisma**. It handles user authentication, product and order management, and serves as the core API layer for both frontend and admin portals.

---

## 🚀 Tech Stack

- **Node.js** + **Express**
- **TypeScript**
- **Prisma ORM** with **PostgreSQL**
- **Zod** for validation
- **JWT** for authentication
- **Helmet**, **CORS**, **Morgan** for security and logging
- **Docker** (optional) for containerized database

---

## 📦 Installation

```bash
git clone https://github.com/<your-username>/wymi-api.git
cd wymi-api
npm install
```

---

## ⚙️ Environment Setup

Create a `.env` file in the root:

```env
PORT=5000
JWT_SECRET=your_super_secret_key
DATABASE_URL=postgresql://wymi_user:wymi_pass@localhost:5432/wymi
```

---

## 🧪 Run the App

```bash
npm run dev
```

---

## 🗃️ Prisma Setup

```bash
npx prisma migrate dev --name init
npx prisma studio
```

This sets up the database schema and opens a GUI to manage data.

---

## 📬 API Endpoints

| Method | Endpoint                | Description             |
|--------|-------------------------|-------------------------|
| POST   | `/api/auth/register`    | Register new user       |
| POST   | `/api/auth/login`       | Login user              |
| GET    | `/api/users/me`         | Get current user (JWT)  |

> More routes coming soon: products, orders, admin-only APIs.

---

## 📂 Project Structure

```
src/
├── app.ts                # Main entrypoint
├── controllers/          # Route logic
├── routes/               # Express routes
├── middlewares/          # Auth, error handling
├── services/             # Business logic (future)
├── validators/           # Zod schemas
├── utils/                # Prisma client and helpers
```

---

## 🛡️ Security & Best Practices

- Helmet for secure HTTP headers
- CORS for controlled frontend access
- JWT for token-based auth
- Zod for strict input validation

---

## 🐳 Optional: PostgreSQL via Docker

```bash
docker run -d \
  --name wymi-postgres \
  -e POSTGRES_USER=wymi_user \
  -e POSTGRES_PASSWORD=wymi_pass \
  -e POSTGRES_DB=wymi \
  -p 5432:5432 \
  postgres:15
```

---

## 📘 License

MIT License

---

## 👨‍💻 Author

Made with ❤️ by [Your Name]  
[https://github.com/<your-username>](https://github.com/<your-username>)
