# Zowa-contruction

Problem: During my time as an office administrator, I've noticed that many small businesses rely on manual typing to deliver invoices and quotations to clients. This is problematic because it is less time efficient.

Solution: The firm website can be used to advertize a variety of services and offers. This provides direct customer service to our clients and allows them to generate estimate requests based on bill of quantity (service requests).

React + Express + PostgreSQL authentication for the `zowa_civilworks` database.

## Setup

1. Create a PostgreSQL database and configure `DATABASE_URL`, or set `DB_HOST`, `DB_PORT`, `DB_NAME`, `DB_USER`, and `DB_PASSWORD`.
2. On startup, the API creates its tables and inserts the initial project, service, vehicle, and admin records from `database/zowa_civilworks.sql`.
3. This setup initializes PostgreSQL; it does not transfer existing records from a MySQL server. Export and migrate any MySQL data separately before switching production traffic.

`Server side`
1. From the repository root, install dependencies with `npm install`
2. Run `npm run dev` to start the API

`client side`
1. From the repository root, run `npm run dev --workspace=zowa-civil-infrastructure`


Open http://localhost:5173.

The API runs on http://localhost:5000. Registration creates both a `users` record and an `applicants` profile, and login checks `u_is_active` before issuing an HTTP-only cookie.

## Deployment

- Install server dependencies from the repository root with `npm ci`, then run `npm run build` to validate the server entry point. Start the production API with `npm start`.
- For Render, create a PostgreSQL database and set `DATABASE_URL` to its internal connection URL. Use `npm ci && npm run build` as the build command and `npm start` as the start command. Also configure `JWT_SECRET` and `CLIENT_ORIGIN`; `CLIENT_ORIGIN` must exactly match the deployed client origin.
- Build and publish the client separately as a static site, publishing its generated `dist` directory.
- Set the client build variable `VITE_API_URL` to the API base URL including `/api` (for example, `https://api.example.com/api`). When the API is reverse-proxied under the same origin at `/api`, it can be left unset.
- Configure static hosting to rewrite application routes to `index.html` so direct visits and refreshes on routes such as `/OurStories` work.
- The authentication cookie uses `SameSite=Lax`; deploy the client and API on the same site or proxy API requests through the client origin so browsers send the session cookie.

## Screenshots
Display screenshot `./Zowa-contruction/Website screenshots`
