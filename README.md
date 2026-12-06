# Clinic Appointment Booking — Member 1 (F1 + F2)

Stack: React + Vite, Node.js, Express, MongoDB/Mongoose, JWT, bcrypt.

## Implemented requirements
- F1: Patient registration with unique email and bcrypt-hashed password.
- F1: Patient login using JWT session, logout on client.
- F2: Admin-only doctor creation with specialty and a generated/provided temporary password.
- F2: Doctors must change their temporary password before accessing any other protected page.
- Roles: `patient`, `admin`, `doctor`.
- Seed script creates one admin, two patients, and one demo doctor.
- The demo doctor is forced to change the seeded temporary password on first login.

## Requirements
- Node.js 18+
- MongoDB running locally or a MongoDB Atlas connection string.

## 1. Backend setup
```bash
cd backend
copy .env.example .env
npm install
```
Edit `backend/.env` and set `MONGO_URI` and a long random `JWT_SECRET`.

Seed demo accounts:
```bash
npm run seed
```
Start backend:
```bash
npm run dev
```
API runs at `http://localhost:5000`.

## 2. Frontend setup
Open another terminal:
```bash
cd frontend
npm install
npm run dev
```
Open the Vite URL shown in the terminal (normally `http://localhost:5173`).

## Demo accounts
All demo passwords are `Demo@12345` unless noted. Change them after first use.
- Admin: `admin@clinic.test`
- Patient 1: `patient1@clinic.test`
- Patient 2: `patient2@clinic.test`
- Demo doctor: `doctor1@clinic.test` (must change password immediately)

## API overview
- `POST /api/auth/register` — public patient registration
- `POST /api/auth/login` — login
- `GET /api/auth/me` — current session
- `POST /api/auth/change-password` — authenticated password change
- `POST /api/doctors` — admin only; create doctor
- `GET /api/doctors` — admin/doctor; list doctors

## Important security notes
- Passwords are never stored in plain text.
- The admin account is created only by the seed script; public registration always creates a patient.
- JWT is stored in browser localStorage for this classroom demo. For production, prefer secure, HttpOnly cookies, CSRF protections, rate limiting, email verification, password reset, audit logging, and HTTPS.
- Do not commit `.env` or real credentials.
