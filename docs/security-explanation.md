# Security Explanation - TrooperGear Jamaica

## Password Encryption
- All passwords are hashed using **bcrypt** with a cost factor of **12**
- bcrypt is a one-way hashing algorithm — original passwords are never stored
- Even if the database is breached, passwords cannot be recovered

## JWT Authentication
- JSON Web Tokens signed with a secret key
- Tokens expire after 7 days
- Sent via Authorization header (Bearer token)

## Protected Routes
- Angular AuthGuard blocks unauthenticated access to /dashboard/*
- Backend middleware verifies JWT on all protected API endpoints

## Input Validation
- Client-side: Angular Reactive Forms with Validators
- Server-side: express-validator on all POST/PUT routes
- Helmet.js sets security HTTP headers
