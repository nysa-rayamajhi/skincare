# Development Rules

## 1. Source of Truth

This document, `PRD.md`, `ARCHITECTURE.md`, and `DESIGN_SYSTEM.md` control implementation decisions. If requirements conflict, stop and document a reasonable minimal decision rather than inventing additional features.

## 2. Technology Restrictions

Allowed technologies:
- React.js.
- Vite.
- React Router DOM.
- CSS3.
- JavaScript.
- Node.js.
- Express.js.
- MongoDB.
- Mongoose.
- bcryptjs.
- JWT.

Not allowed:
- Firebase.
- Supabase.
- Next.js.
- PHP or Python backend code.
- Third-party authentication.
- External APIs.
- Payment gateways.
- AI integrations.
- Unnecessary libraries or services.

## 3. Phase Workflow

1. Documentation and planning.
2. Project setup.
3. Landing page and storefront UI.
4. Authentication.
5. Database models and backend APIs.
6. Customer cart and order functionality.
7. Administrator functionality.
8. Integration.
9. Testing and finalization.

Do not begin feature implementation before the previous phase is documented and verified.

## 4. Coding Standards

- Write readable, maintainable JavaScript.
- Prefer reusable components and helpers.
- Separate frontend and backend responsibilities.
- Never place database logic in React components.
- Never store JWT secrets or MongoDB credentials in source control.
- Use environment variables for configuration.
- Validate input on both frontend and backend.
- Use protected frontend routes and backend authorization middleware.
- Implement loading, success, empty, and error states.
- Keep REST responses consistent.
- Use meaningful names and avoid unnecessary abstraction.

## 5. Authentication Rules

- Hash passwords using bcryptjs.
- Never return password fields in API responses.
- Compare passwords only in authentication logic.
- Sign JWTs only after successful credential validation.
- Verify JWTs on all protected routes.
- Protect every user route from anonymous and cross-user access.
- Protect every administrator route using role authorization.
- Users may access only their own profile and orders.

## 6. Cart and Order Rules

- Store cart contents in MongoDB.
- Validate all cart products and quantities on the server.
- Recalculate prices and totals on the server.
- Never accept a total from the frontend as authoritative.
- Check stock before order creation.
- Store product name and price snapshots in every order item.
- Decrement stock only after successful order validation.
- Support only Cash on Delivery in this project.
- Prevent order access across user accounts.

## 7. CRUD Rules

Every create, update, or delete operation must:
- Validate the request.
- Check authentication and authorization.
- Return proper HTTP status codes.
- Handle related-data and not-found cases.
- Use a consistent JSON response shape.
- Record relevant administrator activity where required.

## 8. File and Asset Rules

- Keep product images in `server/uploads`.
- Serve uploaded assets locally.
- Validate upload type and size.
- Do not introduce remote image APIs.
- Use local or system fonts.
- Do not copy brand assets from the reference.

## 9. Validation and Error Handling

- Validate required fields and data types.
- Normalize email values consistently.
- Return 400 for validation failures.
- Return 401 for missing or invalid authentication.
- Return 403 for authenticated but unauthorized access.
- Return 404 for missing resources.
- Return 409 for conflicts such as duplicate email or category.
- Return 500 only for unexpected server failures.
- Log server errors without exposing secrets or stack traces to clients.

## 10. Activity Log Rules

Create activity records for:
- Registration.
- Order creation.
- Order status updates.
- Product creation.
- Product updates.
- Product deletion.

Do not store full password or sensitive authorization data in activity metadata.

## 11. UI Rules

- Use reusable storefront and admin components.
- Keep navigation and branding consistent.
- Preserve responsive layouts for public and authenticated areas.
- Keep forms and tables accessible.
- Display loading and error states.
- Do not leave a button or form without a real implementation.

## 12. Testing Rules

Verify at minimum:
- Registration and login.
- Password hashing.
- JWT authentication and role authorization.
- Public product browsing.
- Cart calculations and updates.
- Checkout stock validation.
- Order ownership restrictions.
- Product, category, user, and order CRUD.
- Activity creation.
- Responsive public and admin pages.

## 13. Documentation Rules

Update documentation when an architectural decision changes. Do not remove or weaken requirements to avoid implementation work.
