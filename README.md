# Lumaura Skincare

A MERN skincare e-commerce application with public storefront, customer account, cart and Cash on Delivery checkout, and protected administrator management.

## Requirements

- Node.js
- MongoDB running locally or a MongoDB connection URI

## Setup

1. Install dependencies:

```powershell
cd client
npm install
cd ..\server
npm install
```

2. Copy `server/.env.example` to `server/.env` and set `MONGODB_URI` and `JWT_SECRET`.

3. Seed the database:

```powershell
cd server
npm run seed
```

4. Start the API:

```powershell
npm run dev
```

5. Start the client in a separate terminal:

```powershell
cd client
npm run dev
```

Open `http://localhost:5173`.

The seeded administrator account is `admin@lumaura.com` with password `Admin123!`.
