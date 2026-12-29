# Real Estate Platform

Real Estate Platform is a full-stack property marketplace for listing, discovering, booking, and discussing real estate properties. It includes authentication, favorites, property management, bookings, user profiles, real-time chat, notifications, and listing statistics.

## Features

- User registration and sign-in
- Google OAuth sign-in
- Email OTP and password-reset flows
- Buyer, seller, and role-oriented flows
- Property listings with images
- Property search and listing details
- Favorites
- Booking requests and booking management
- User profiles and public profile details
- One-to-one messaging
- Real-time chat with Socket.IO
- Server-Sent Events for notifications
- Listing and booking statistics
- Cloudinary media uploads

## Technology Stack

### Frontend

- React 19
- Vite
- JavaScript
- React Router
- Tailwind CSS 4
- Axios
- SWR
- Socket.IO Client
- Server-Sent Events
- React Toastify
- Cloud-related UI assets

### Backend

- Node.js
- Express
- MongoDB and Mongoose
- JWT
- bcrypt
- Socket.IO
- Cloudinary
- Multer
- Nodemailer
- CORS and cookie-parser
- Compression

## Project Structure

```text
realEstates_platform/
├── Backend/
│   ├── config/
│   ├── controllers/
│   ├── middlewares/
│   ├── models/
│   └── routes/
└── Frontend/
    ├── api/
    ├── public/
    ├── src/
    └── utils/
```

## Prerequisites

- Node.js 18 or later
- npm
- MongoDB
- Google OAuth credentials
- A Cloudinary account
- SMTP credentials

## Backend Setup

```bash
cd Backend
npm install
```

Create `Backend/.env`:

```dotenv
CONNECTION_STRING="mongodb://127.0.0.1:27017/real-estate-platform"
PORT=3030
ACCESS_TOKEN_SECRET="replace-with-a-long-random-secret"
FRONT_END_URL="http://localhost:5173"

GOOGLE_CLIENT_ID="your-google-client-id"
GOOGLE_CLIENT_SECRET="your-google-client-secret"
REDIRECT_URI="http://localhost:3030/auth/google/callback"

CLOUDINARY_NAME="your-cloudinary-cloud-name"
CLOUDINARY_API_KEY="your-cloudinary-api-key"
CLOUDINARY_API_SECRET="your-cloudinary-api-secret"

EMAIL_USER="smtp-user"
EMAIL_PASS="smtp-password"
```

Start the backend:

```bash
npm run dev
```

The API listens on `http://localhost:3030` when `PORT=3030`.

## Frontend Setup

```bash
cd Frontend
npm install
```

Create `Frontend/.env`:

```dotenv
VITE_BACKEND_URL="http://localhost:3030"
```

Start the frontend:

```bash
npm run dev
```

The Vite application runs at `http://localhost:5173` by default.

## Available Scripts

### Backend

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the server with Nodemon |
| `npm start` | Start the server with Node.js |
| `npm test` | Placeholder test script; no test suite is configured |

### Frontend

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm run build` | Build the frontend |
| `npm run lint` | Run ESLint |
| `npm run preview` | Preview the production build |

## Main Application Routes

- `/` - home
- `/listings` - property listings
- `/listing/:id` - property details
- `/favorites` - saved listings
- `/add/property` - create a property
- `/bookings` - booking management
- `/messages` - chat list and conversations
- `/profile` - current user profile
- `/profile/:id` - public profile
- `/stats` - platform statistics
- `/signin` and `/signup` - authentication
- `/role` - role selection
- `/forgetpassword`, `/otp`, and `/resetpassword` - recovery flow

## API Areas

| Base path | Responsibility |
| --- | --- |
| `/auth` | Google OAuth and authentication callbacks |
| `/api/users` | User profiles, OTP, password recovery |
| `/api/property` | Property CRUD and listings |
| `/api/favorite` | Saved properties |
| `/api/booking` | Property booking requests |
| `/api/chat` | Messaging |
| `/api/notification` | Notifications |
| `/events` | Server-Sent Events notification stream |

## Real-Time Services

The frontend connects to:

- Socket.IO for chat and live updates
- `/events` for Server-Sent Events notifications

Both services rely on `FRONT_END_URL` being set to the exact frontend origin for CORS and allowed Socket.IO origins.
