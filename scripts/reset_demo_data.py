"""Reset Google Sheets demo data back to the original state (with discrepancies).

Reads the original CSV files from the data/ directory and overwrites the
corresponding Google Sheets to restore them for the next demo run.
"""

import csv
import sys
import os
from dataclasses import dataclass
from pathlib import Path

import requests
from dotenv import load_dotenv


SCRIPT_DIR = Path(__file__).resolve().parent
DATA_DIR = SCRIPT_DIR.parent / "data"

CRM_CSV_PATH = DATA_DIR / "crm_customers.csv"
BILLING_CSV_PATH = DATA_DIR / "billing_invoices.csv"


@dataclass(frozen=True)
class SheetsConfig:
    crm_sheet_id: str
    billing_sheet_id: str
    credentials_path: str


def load_config() -> SheetsConfig:
    """Load Google Sheets configuration from environment variables."""
    load_dotenv()

    crm_sheet_id = os.getenv("CRM_SHEET_ID")
    billing_sheet_id = os.getenv("BILLING_SHEET_ID")
    credentials_path = os.getenv("GOOGLE_SERVICE_ACCOUNT_KEY", "service_account.json")

    missing = []
    if not crm_sheet_id:
        missing.append("CRM_SHEET_ID")
    if not billing_sheet_id:
        missing.append("BILLING_SHEET_ID")

    if missing:
        print(f"Error: Missing required environment variables: {', '.join(missing)}")
        print("Please set them in your .env file.")
        sys.exit(1)

    if not os.path.exists(credentials_path):
        print(f"Error: Service account credentials file not found: {credentials_path}")
        print("Set GOOGLE_SERVICE_ACCOUNT_KEY in .env to the correct path.")
        sys.exit(1)

    return SheetsConfig(
        crm_sheet_id=crm_sheet_id,
        billing_sheet_id=billing_sheet_id,
        credentials_path=credentials_path,
    )


def read_csv_data(csv_path: Path) -> list[list[str]]:
    """Read a CSV file and return all rows including the header.

    Returns a new list each time (immutable pattern - original file untouched).
    """
    if not csv_path.exists():
        print(f"Error: CSV file not found: {csv_path}")
        sys.exit(1)

    with open(csv_path, "r", newline="", encoding="utf-8") as f:
        reader = csv.reader(f)
        return [list(row) for row in reader]


def get_access_token(credentials_path: str) -> str:
    """Get an access token from a Google service account credentials file.

    Uses the JWT grant flow to obtain an OAuth2 access token.
    """
    import json
    import time

    try:
        import jwt  # PyJWT
    except ImportError:
        print("Error: PyJWT is required. Install with: pip install PyJWT cryptography")
        sys.exit(1)

    with open(credentials_path, "r", encoding="utf-8") as f:
        creds = json.load(f)

    now = int(time.time())
    claim_set = {
        "iss": creds["client_email"],
        "scope": "https://www.googleapis.com/auth/spreadsheets",
        "aud": "https://oauth2.googleapis.com/token",
        "iat": now,
        "exp": now + 3600,
    }

    signed_jwt = jwt.encode(claim_set, creds["private_key"], algorithm="RS256")

    resp = requests.post(
        "https://oauth2.googleapis.com/token",
        data={
            "grant_type": "urn:ietf:params:oauth:grant-type:jwt-bearer",
            "assertion": signed_jwt,
        },
        timeout=30,
    )
    resp.raise_for_status()
    return resp.json()["access_token"]


def clear_and_write_sheet(
    access_token: str,
    spreadsheet_id: str,
    sheet_name: str,
    data: list[list[str]],
) -> None:
    """Clear all existing data in a sheet and write new data.

    Args:
        access_token: OAuth2 access token for Google Sheets API.
        spreadsheet_id: The Google Sheets spreadsheet ID.
        sheet_name: The name of the sheet/tab to overwrite (e.g., "Sheet1").
        data: Rows of data to write, including the header row.
    """
    base_url = "https://sheets.googleapis.com/v4/spreadsheets"
    headers = {
        "Authorization": f"Bearer {access_token}",
        "Content-Type": "application/json",
    }

    # Step 1: Clear all existing data
    clear_url = f"{base_url}/{spreadsheet_id}/values/{sheet_name}:clear"
    resp = requests.post(clear_url, headers=headers, json={}, timeout=30)
    resp.raise_for_status()
    print(f"  Cleared existing data in '{sheet_name}'")

    # Step 2: Write new data
    if not data:
        print(f"  Warning: No data to write for '{sheet_name}'")
        return

    update_url = f"{base_url}/{spreadsheet_id}/values/{sheet_name}!A1"
    payload = {
        "range": f"{sheet_name}!A1",
        "majorDimension": "ROWS",
        "values": data,
    }
    params = {"valueInputOption": "RAW"}

    resp = requests.put(update_url, headers=headers, json=payload, params=params, timeout=30)
    resp.raise_for_status()

    result = resp.json()
    updated_rows = result.get("updatedRows", len(data))
    print(f"  Wrote {updated_rows} rows to '{sheet_name}'")


def reset_sheet(
    access_token: str,
    spreadsheet_id: str,
    csv_path: Path,
    label: str,
) -> bool:
    """Reset a single Google Sheet from a CSV file.

    Returns True on success, False on failure.
    """
    print(f"\nResetting {label}...")
    print(f"  Source CSV:      {csv_path}")
    print(f"  Spreadsheet ID:  {spreadsheet_id}")

    data = read_csv_data(csv_path)
    print(f"  Loaded {len(data)} rows (including header)")

    try:
        clear_and_write_sheet(access_token, spreadsheet_id, "Sheet1", data)
        print(f"  {label} reset complete.")
        return True
    except requests.RequestException as exc:
        print(f"  Error resetting {label}: {exc}")
        if hasattr(exc, "response") and exc.response is not None:
            print(f"  Response body: {exc.response.text}")
        return False


def main() -> None:
    """Entry point for the demo data reset script."""
    config = load_config()

    print("ReconBot Demo Data Reset")
    print("========================")
    print(f"CRM Sheet ID:     {config.crm_sheet_id}")
    print(f"Billing Sheet ID: {config.billing_sheet_id}")
    print(f"Credentials:      {config.credentials_path}")

    print("\nObtaining access token...")
    try:
        access_token = get_access_token(config.credentials_path)
        print("  Access token obtained.")
    except Exception as exc:
        print(f"Error obtaining access token: {exc}")
        sys.exit(1)

    crm_ok = reset_sheet(
        access_token, config.crm_sheet_id, CRM_CSV_PATH, "CRM Customers Sheet"
    )
    billing_ok = reset_sheet(
        access_token, config.billing_sheet_id, BILLING_CSV_PATH, "Billing Invoices Sheet"
    )

    print("\n========================")
    if crm_ok and billing_ok:
        print("All demo data has been reset successfully.")
        print("Discrepancies are restored and ready for the next demo.")
    else:
        print("Some sheets failed to reset. Check errors above.")
        sys.exit(1)


if __name__ == "__main__":
    main()
