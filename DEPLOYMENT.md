# Deployment connection: Netlify frontend + FastAPI backend

The frontend and backend must both be deployed. A Netlify frontend cannot connect to the backend at `127.0.0.1:8000` on your laptop. The frontend defaults to localhost only during development; production shows an explicit configuration error if `VITE_API_URL` is missing.

## Netlify frontend

In the Netlify site settings, add this environment variable and redeploy:

- `VITE_API_URL` = `https://YOUR-PUBLIC-BACKEND-HOST` (the frontend adds `/api` automatically; an existing `/api` suffix is also accepted)

Use the public HTTPS address assigned by the backend host. Do not enter `localhost` or `127.0.0.1` for the deployed site.

## FastAPI backend host

Deploy `rent-collection/backend` as a Python web service and configure its environment variables:

- `SECRET_KEY` = a new, long, random secret
- `DATABASE_URL` = a persistent PostgreSQL connection URL
- `FRONTEND_ORIGINS` = the Netlify site origin, e.g. `https://your-site.netlify.app` (no trailing slash)

The local SQLite database is not shared with a hosted backend and should not be used as production storage. The existing account created locally will not automatically exist in the hosted PostgreSQL database; register it again on the deployed site after backend deployment.

## Registration requirements

- Use a valid email address (for example `name@example.com`, not `name@254`).
- Enter a phone number with at least 7 characters.
- Password must be 8–72 characters.
- If the email already exists, use the login page or a different email.
