from getpass import getpass

from sqlalchemy import select

from app.core.security import hash_password
from app.database import SessionLocal
from app.models.landlord import Landlord


def main() -> None:
    email = input("Account email: ").strip().lower()
    password = getpass("New password (8-72 characters): ")
    confirmation = getpass("Confirm new password: ")

    if not 8 <= len(password) <= 72:
        raise SystemExit("Password must be between 8 and 72 characters.")
    if password != confirmation:
        raise SystemExit("Passwords did not match; no changes were made.")

    with SessionLocal() as db:
        account = db.scalar(select(Landlord).where(Landlord.email == email))
        if account is None:
            raise SystemExit("No account found for that email; no changes were made.")

        account.hashed_password = hash_password(password)
        db.commit()

    print("Password updated. You can now sign in with the new password.")


if __name__ == "__main__":
    main()
