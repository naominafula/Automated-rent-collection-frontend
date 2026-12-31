# Rent & Utility Collection System — Backend Starter

FastAPI + PostgreSQL starter for a multi-landlord rent collection platform.

## 1. Setup (Ubuntu)

```bash
cd backend
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt
cp .env.example .env
nano .env
```

Set `SECRET_KEY` to a long random value and put your PostgreSQL password in `DATABASE_URL`.
Do not commit `.env` to GitHub.

## 2. PostgreSQL

Create the database and user if you have not already done so:

```sql
CREATE USER rent_admin WITH PASSWORD 'choose-a-private-password';
CREATE DATABASE rent_collection OWNER rent_admin;
GRANT ALL PRIVILEGES ON DATABASE rent_collection TO rent_admin;
```

If the user/database already exist, do not run CREATE again. Update the password with
`ALTER USER rent_admin WITH PASSWORD 'new-private-password';` when needed.

## 3. Run

```bash
uvicorn app.main:app --reload
```

Open http://127.0.0.1:8000/docs

## Included

- Landlord registration and JWT login
- Landlord-scoped property, house, tenant, invoice and payment endpoints
- Utility charges
- Basic M-Pesa C2B validation and confirmation callback structure
- Optional Africa's Talking SMS service wrapper
- Health endpoint

## Important integration notes

This is a development starter, not a production-ready payment system. Before going live:
- Obtain Daraja credentials and register C2B URLs for each landlord's shortcode.
- Configure a unique, unguessable callback token per landlord and verify Safaricom's current callback/security requirements.
- Confirm the exact C2B payload and response schema against current Daraja documentation.
- Make callback processing idempotent and test retries, partial payments, overpayments and unmatched account numbers.
- Use HTTPS, secrets management, database migrations (Alembic), PostgreSQL Row-Level Security, audit logs, backups, monitoring and rate limits.
- Africa's Talking WhatsApp access may require an approved WhatsApp Business integration; the SMS wrapper is optional.
- Do not use this starter to receive real customer money until the payment flow has been reviewed and tested in sandbox.

## Multi-landlord safety

Every landlord-owned record has a `landlord_id`, and API queries filter by the authenticated landlord. Do not remove these filters. A production deployment should add PostgreSQL Row-Level Security as defence in depth.
