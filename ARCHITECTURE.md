# Architecture

## 1. System Structure

The repository is a two-part MERN application:

```text
root/
  client/      React and Vite single-page application
  server/      Node.js and Express REST API
  *.md         Project documentation
```

MongoDB is the only persistent database. The frontend communicates only with the local Express API.

## 2. Frontend Architecture

```text
client/
  public/
  src/
    assets/
    components/
      common/
      landing/
      products/
      cart/
      admin/
    layouts/
    pages/
      public/
      user/
      admin/
      auth/
    context/
    hooks/
    services/
    routes/
    styles/
    App.jsx
    main.jsx
  package.json
  vite.config.js
```

### Frontend responsibilities
- React components render UI and local interaction state.
- Context stores authentication and cart state.
- Services perform HTTP requests and attach JWT headers.
- Protected routes enforce user and administrator access.
- Layout components provide storefront, customer, and admin shells.
- Components never contain Mongoose or database logic.

## 3. Backend Architecture

```text
server/
  config/
  controllers/
  middleware/
  models/
  routes/
  services/
  uploads/
  utils/
  server.js
  package.json
  .env.example
```

### Backend responsibilities
- `server.js` configures Express, middleware, static uploads, routes, and error handling.
- Routes define REST endpoints and apply middleware.
- Controllers validate and coordinate HTTP operations.
- Models define Mongoose documents and indexes.
- Middleware authenticates JWTs and authorizes roles.
- Services hold reusable checkout and activity logic when beneficial.
- Utilities provide shared errors, validation helpers, and response helpers.

## 4. Data Relationships

- `User` has many `Order` documents.
- `Order` belongs to one `User`.
- `OrderItem` references a `Product` and snapshots name and price.
- `Product` belongs to one `Category`.
- `Category` has many `Product` documents.
- `Activity` belongs optionally to a `User` or references relevant named entities.

## 5. Core Mongoose Models

### User
- `name`
- `email`
- `password`
- `role`
- `timestamps`

### Category
- `name`
- `slug`
- `description`
- `timestamps`

### Product
- `name`
- `slug`
- `description`
- `price`
- `category`
- `image`
- `stock`
- `timestamps`

### Order
- `user`
- `items`
- `shippingAddress`
- `paymentMethod`
- `subtotal`
- `status`
- `timestamps`

### Activity
- `type`
- `message`
- `actor`
- `metadata`
- `timestamps`

## 6. API Organization

### Authentication
- Register, login, authenticated identity lookup, logout support.

### Users
- Current-user profile read and update.
- Administrator user listing, detail, update, and deletion.

### Products
- Public catalog and detail retrieval.
- Administrator create, update, and delete.

### Categories
- Public category retrieval.
- Administrator category CRUD.

### Cart
- Get, add, update, and remove the signed-in user's cart items.

### Orders
- Create a Cash on Delivery order.
- Retrieve a user's own orders.
- Administrator list, detail, status update, and deletion.

### Admin
- Dashboard totals and recent records.

### Activities
- Administrator activity log listing.

## 7. Authentication Flow

1. The client submits credentials.
2. The server validates input.
3. The server verifies the bcrypt password.
4. The server signs a JWT containing user identity and role.
5. The client stores the token through an application-approved local mechanism.
6. Protected API requests send `Authorization: Bearer <token>`.
7. Authentication middleware validates the token and loads the user.
8. Role middleware rejects unauthorized administrator access.

## 8. Order Transaction Flow

1. Read the signed-in user's cart.
2. Verify that the cart is not empty.
3. Load all referenced products.
4. Verify product existence and stock.
5. Recalculate line totals and the order subtotal on the server.
6. Create the order with snapshots.
7. Atomically decrement stock where required.
8. Clear the user's cart.
9. Record an order activity.

The exact MongoDB session implementation may be introduced in the backend phase if the active MongoDB deployment supports transactions.

## 9. Environment

Required server variables:
- `PORT`
- `MONGODB_URI`
- `JWT_SECRET`
- `JWT_EXPIRES_IN`
- `CLIENT_URL`

Required client variables:
- `VITE_API_URL`

Credentials and secrets must never be committed.

## 10. Development Phases

1. Documentation and planning.
2. Project setup and environment configuration.
3. Public storefront and reusable UI.
4. Authentication and protected routing.
5. Mongoose models and REST APIs.
6. Customer dashboard, cart, and checkout.
7. Administrator dashboard and CRUD.
8. Integration and end-to-end validation.
9. Responsive and final quality review.

