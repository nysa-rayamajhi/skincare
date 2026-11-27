# Product Requirements Document

## 1. Product Summary

Build a premium, responsive skincare e-commerce application using the MERN stack. The application will support public product discovery, customer accounts, shopping cart and cash-on-delivery checkout, order history, and a protected administrator panel.

The visual direction will be inspired by a premium commercial skincare brand with a minimal, elegant layout. No reference branding, logo, or copyrighted assets will be reused.

## 2. Goals

- Provide a polished public storefront for browsing skincare products.
- Allow customers to register, authenticate, purchase products, and view their own orders.
- Give administrators full operational control over users, categories, products, orders, and activities.
- Keep cart and order calculations authoritative on the backend.
- Store all persistent application data in MongoDB.

## 3. Primary Roles

### Visitor
- Browse the landing page and product catalog.
- Search and filter products.
- View product details.
- Add products to cart.
- Register or log in.

### User
- Perform all visitor actions.
- Maintain a customer profile.
- View a personal dashboard and recent orders.
- Update cart quantities and remove products.
- Place Cash on Delivery orders.
- View personal order history and order details.

### Admin
- Access all protected administrator features.
- Manage products, categories, users, and orders.
- View system statistics and activity logs.
- Cannot expose or modify another user's password.

## 4. Public Landing Page

Required sections:
- Responsive navigation with brand logo.
- Home, Shop, Categories, About Us, and Contact sections or routes.
- Login and Register actions.
- Hero banner with a skincare image, heading, description, and Shop Now action.
- Featured products.
- Product categories.
- Best-selling products.
- About-the-brand section.
- Promotional banner.
- Footer with contact information and navigation links.

The implementation must adapt for desktop, tablet, and mobile layouts.

## 5. Authentication

Registration fields:
- Full name.
- Email.
- Password.
- Confirm password.

Login fields:
- Email.
- Password.

Requirements:
- Passwords must be hashed with bcryptjs.
- JWT is generated after successful login and sent by the client on protected requests.
- Authentication middleware validates JWTs.
- Role-based authorization separates `user` and `admin`.
- Protected frontend routes prevent unauthorized access.
- Frontend and backend validate input.
- Logout removes the local authenticated session.
- No social login, OTP, passwordless authentication, or third-party authentication.

## 6. Customer Dashboard

The customer panel includes:
- Welcome message and basic account information.
- Recent orders.
- Editable profile name and basic account details.
- Product catalog with text search and category filtering.
- Individual product detail pages.
- Persistent cart connected to MongoDB.
- Quantity updates and item removal.
- Cash on Delivery checkout.
- Complete personal order history.
- Individual order details and status.

## 7. Administrator Dashboard

Required overview metrics:
- Total registered users.
- Total products.
- Total orders.
- Total sales from recorded order values.
- Recent orders.
- Recent user registrations.

### Product management
Fields:
- Name.
- Description.
- Price.
- Category.
- Local product image.
- Stock quantity.
- Creation date.

Supported operations:
- Create.
- Read/list.
- Update.
- Delete.

### Category management
Fields and operations:
- Name.
- Description, if used.
- Create, read/list, update, and delete.

### User management
- List users.
- View one user.
- Update basic user information.
- Delete users.
- View a user's order history.
- Never allow a normal user to access this functionality.

### Order management
- List all orders.
- View one order.
- Update status.
- Delete orders when explicitly requested.
- Status values: `Pending`, `Confirmed`, `Processing`, `Shipped`, `Delivered`, `Cancelled`.

### Activity log
Record:
- New user registrations.
- New orders.
- Order status changes.
- Product creation.
- Product updates.
- Product deletion.

## 8. Database Collections

- `users`
- `products`
- `categories`
- `orders`
- `activities`

Mongoose schemas must include appropriate validation and timestamps.

Order items must include:
- Product reference.
- Product name snapshot.
- Unit price snapshot.
- Quantity.
- Calculated line total.

## 9. REST API Areas

- `/api/auth`
- `/api/users`
- `/api/products`
- `/api/categories`
- `/api/cart`
- `/api/orders`
- `/api/admin`
- `/api/activities`

The API must use Express routers, controllers, middleware, and only necessary services/utilities. Responses must use consistent JSON shapes and proper HTTP status codes.

## 10. Checkout Rules

- Only the signed-in user may create or modify their cart.
- Cart contents are stored in MongoDB.
- Stock is checked before order creation.
- The backend reloads products and recalculates prices and totals.
- Frontend totals are never trusted.
- Successful checkout decrements stock.
- Stock quantity must not become negative.
- Each order retains product name and price snapshots.
- No payment gateway is used; checkout supports Cash on Delivery only.

## 11. Security and Authorization

- Store secrets and database credentials in environment variables.
- Hash passwords with bcryptjs.
- Return generic authentication errors.
- Never expose password hashes or JWT secrets.
- Users may access only their own profile and orders.
- Administrators may access administrative endpoints.
- Uploaded file paths and request input must be validated.

## 12. Acceptance Criteria

- The landing page is responsive and fully designed.
- Users can register, log in, and log out.
- JWT and role-based route protection work.
- Visitors can browse and search products.
- Authenticated users can maintain a MongoDB-backed cart.
- Users can place and inspect their own Cash on Delivery orders.
- Administrators can manage products, categories, users, and orders.
- Administrators can view activity logs and dashboard metrics.
- Backend is connected to MongoDB.
- No major console errors or broken routes remain.
- No external API or prohibited technology is introduced.

