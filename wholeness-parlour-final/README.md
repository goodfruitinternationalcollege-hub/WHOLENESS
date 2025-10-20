# Wholeness Parlour — Next.js E‑commerce Starter

This customized starter is branded "Wholeness Parlour" — a faith-inspired portfolio + shop with a 3D hero and Jumia-like shop layout.

What's included:
- Next.js pages: Home (3D), About, Shop (zones), Product, Cart, Account, Admin
- Tailwind CSS for responsive UI
- Three.js hero on Home for 3D feel
- Firebase placeholders and Cloud Functions stubs for Paystack + signed URLs
- Sample product data and nicer SVG product placeholders

Quickstart:
1. `npm install`
2. Copy `.env.local.example` to `.env.local` and fill keys
3. `npm run dev` and open http://localhost:3000


## Admin setup

1. Create a Firebase Auth user for your master admin (email + password) via Firebase Console or the app signup page.
2. Deploy Cloud Functions and call `seedMasterAdmin` with POST body `{ "email": "your-admin-email@example.com" }` to set the Firestore `users/{uid}.role = 'admin'`.

Security note: In production use Firebase custom claims for robust role-based access control. This seed function is for initial setup only.
