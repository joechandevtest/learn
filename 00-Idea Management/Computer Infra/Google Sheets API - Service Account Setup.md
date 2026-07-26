# Google Sheets API — Service Account Setup Guide

**Target:** Python FastAPI app in Docker, reading/writing Google Sheets as a database replacement.
**Assumption:** You already have a Google Cloud project (the one with your Maps API key). You will reuse that same project.

---

## Overview

The flow is:
1. Enable the Google Sheets API (and Google Drive API) on your existing project
2. Create a Service Account — a robot identity that your app will authenticate as
3. Download the JSON key file for that service account
4. Share your Google Sheet with the service account's email address
5. Install `gspread` in Python and verify the connection

---

## Part 1 — Enable the Required APIs

1. Go to [https://console.cloud.google.com](https://console.cloud.google.com) and sign in.

2. At the top-left, click the **project selector dropdown** (it shows your current project name next to the Google Cloud logo). Select the project that already contains your Maps API key.

3. In the left sidebar, click **APIs & Services**, then click **Library**.

4. In the search bar, type `Google Sheets API` and press Enter.

5. Click the result titled **Google Sheets API** (published by Google).

6. Click the blue **Enable** button. If it already says **Manage**, it is already enabled — skip to step 8.

7. Go back to the Library. Search for `Google Drive API`.

8. Click **Google Drive API** and click **Enable** (or confirm it is already enabled).

> **Why Drive API?** The `gspread` library uses the Drive API internally to list and open spreadsheets by name. Without it, some operations will fail with a 403 error.

---

## Part 2 — Create a Service Account

A service account is a special Google account that represents your application, not a human. It has its own email address and can be granted access to resources like Google Sheets.

1. In the left sidebar, click **APIs & Services**, then click **Credentials**.

2. At the top of the page, click **+ Create Credentials**.

3. In the dropdown that appears, click **Service account**.

4. Fill in the form:
   - **Service account name:** Something descriptive, e.g. `foodie-sheets-bot`
   - **Service account ID:** This auto-fills based on the name. It will become part of the email address. Leave it as-is or adjust it. Example: `foodie-sheets-bot`
   - **Service account description:** (optional) e.g. `Service account for FastAPI app to access Google Sheets`

5. Click **Create and Continue**.

6. On the **Grant this service account access to project** step:
   - Click the **Role** dropdown.
   - In the filter box, type `Editor`.
   - Select **Basic > Editor**.

   > **Note:** `Editor` gives broad project-level access. For tighter security, you can instead use **Basic > Viewer** if your app only reads, or skip this step entirely — the critical permission is set at the Sheet level in Part 4, not here.

7. Click **Continue**.

8. The next step ("Grant users access to this service account") is optional. Leave it blank and click **Done**.

You are now back on the **Credentials** page. You will see your new service account listed under the **Service Accounts** section at the bottom.

### Finding Your Service Account Email

The service account email is the critical piece of information you need to share your Google Sheet.

It looks like this:

```
foodie-sheets-bot@your-project-id.iam.gserviceaccount.com
```

To find it:
- On the **Credentials** page, scroll down to **Service Accounts**.
- The **Email** column shows the full address.
- Copy it — you will need it in Part 4.

---

## Part 3 — Create and Download the JSON Key File

1. On the **Credentials** page, under **Service Accounts**, click the **email/name** of the service account you just created.

2. On the service account detail page, click the **Keys** tab.

3. Click **Add Key**, then click **Create new key**.

4. In the dialog that appears, select **JSON** (it should already be selected by default).

5. Click **Create**.

6. Your browser will automatically download a `.json` file. The filename looks like:

   ```
   your-project-id-a1b2c3d4e5f6.json
   ```

7. **Save this file securely.** This file contains a private key — treat it like a password. Do not commit it to Git.

### What Is Inside the JSON File?

Open the file in a text editor. You will see something like this:

```json
{
  "type": "service_account",
  "project_id": "your-project-id",
  "private_key_id": "a1b2c3d4...",
  "private_key": "-----BEGIN RSA PRIVATE KEY-----\n...\n-----END RSA PRIVATE KEY-----\n",
  "client_email": "foodie-sheets-bot@your-project-id.iam.gserviceaccount.com",
  "client_id": "123456789012345678901",
  "auth_uri": "https://accounts.google.com/o/oauth2/auth",
  "token_uri": "https://oauth2.googleapis.com/token",
  ...
}
```

The `client_email` field is your service account email. Confirm it matches what you saw on the Credentials page.

### Placing the File on a Linux Server

Copy the file to your server (for example using `scp`):

```bash
scp your-project-id-a1b2c3d4e5f6.json user@your-server-ip:/home/user/app/credentials/google-service-account.json
```

Recommended: rename it to something clear like `google-service-account.json`.

Set restrictive file permissions so only your app can read it:

```bash
chmod 600 /home/user/app/credentials/google-service-account.json
```

For Docker, mount it as a volume or use an environment variable. See Part 5 for Docker-specific notes.

---

## Part 4 — Share Your Google Sheet with the Service Account

This is the most commonly missed step. The service account cannot access your sheet until you explicitly share it, exactly like sharing with a human colleague.

1. Open the Google Sheet you want your app to access at [https://sheets.google.com](https://sheets.google.com).

2. Click the green **Share** button in the top-right corner.

3. In the **"Add people and groups"** field, paste the full service account email:
   ```
   foodie-sheets-bot@your-project-id.iam.gserviceaccount.com
   ```

4. Set the permission level:
   - **Viewer** — if your app only reads data
   - **Editor** — if your app reads and writes data (most likely for a database replacement)

5. **Uncheck "Notify people"** — the service account has no inbox, the notification email will bounce or fail silently.

6. Click **Share** (or **Send**).

The sheet is now accessible to your service account.

> **Important:** You must do this for every Google Sheet your app needs to access. The service account only has access to sheets explicitly shared with it.

---

## Part 5 — Install gspread and Verify the Connection

### Install the Library

```bash
pip install gspread google-auth
```

Or add to your `requirements.txt`:

```
gspread>=6.0.0
google-auth>=2.0.0
```

### Verification Script

Create a file called `verify_sheets.py` and run it to confirm everything is working:

```python
import gspread
from google.oauth2.service_account import Credentials

# Path to your downloaded JSON key file
SERVICE_ACCOUNT_FILE = "/path/to/google-service-account.json"

# The scopes your app needs
SCOPES = [
    "https://www.googleapis.com/auth/spreadsheets",
    "https://www.googleapis.com/auth/drive",
]

# Authenticate using the service account
creds = Credentials.from_service_account_file(SERVICE_ACCOUNT_FILE, scopes=SCOPES)
client = gspread.authorize(creds)

# Replace with the exact name of your Google Sheet
SHEET_NAME = "Your Sheet Name Here"

try:
    spreadsheet = client.open(SHEET_NAME)
    worksheet = spreadsheet.sheet1  # Access the first tab
    data = worksheet.get_all_records()
    print(f"SUCCESS: Connected to '{SHEET_NAME}'")
    print(f"Number of rows: {len(data)}")
    if data:
        print(f"First row: {data[0]}")
except gspread.exceptions.SpreadsheetNotFound:
    print(f"ERROR: Sheet '{SHEET_NAME}' not found.")
    print("Check that you shared the sheet with the service account email.")
except Exception as e:
    print(f"ERROR: {type(e).__name__}: {e}")
```

Run it:

```bash
python verify_sheets.py
```

Expected output if everything is correct:

```
SUCCESS: Connected to 'Your Sheet Name Here'
Number of rows: 5
First row: {'column1': 'value1', 'column2': 'value2'}
```

### Using gspread in FastAPI

Here is a minimal integration pattern for a FastAPI app:

```python
# sheets_client.py
import gspread
from google.oauth2.service_account import Credentials
import os

SCOPES = [
    "https://www.googleapis.com/auth/spreadsheets",
    "https://www.googleapis.com/auth/drive",
]

def get_sheets_client() -> gspread.Client:
    """Create and return an authenticated gspread client."""
    service_account_file = os.environ.get(
        "GOOGLE_SERVICE_ACCOUNT_FILE",
        "/app/credentials/google-service-account.json"
    )
    creds = Credentials.from_service_account_file(service_account_file, scopes=SCOPES)
    return gspread.authorize(creds)
```

```python
# main.py
from fastapi import FastAPI
from sheets_client import get_sheets_client

app = FastAPI()

@app.get("/data")
def read_data():
    client = get_sheets_client()
    sheet = client.open("Your Sheet Name").sheet1
    return sheet.get_all_records()
```

### Docker Configuration

In your `docker-compose.yml`, mount the credentials file:

```yaml
services:
  app:
    build: .
    volumes:
      - /home/user/app/credentials/google-service-account.json:/app/credentials/google-service-account.json:ro
    environment:
      - GOOGLE_SERVICE_ACCOUNT_FILE=/app/credentials/google-service-account.json
```

The `:ro` flag mounts the file as read-only inside the container, which is a good security practice.

---

## Part 6 — Common Mistakes and Pitfalls

### 1. Forgot to share the sheet with the service account
**Symptom:** `gspread.exceptions.SpreadsheetNotFound` even though the sheet exists.
**Fix:** Open the sheet in Google Sheets, click **Share**, and add the service account email as an Editor.

---

### 2. Shared the sheet but used the wrong email
**Symptom:** Same `SpreadsheetNotFound` error.
**Fix:** Double-check the `client_email` field inside your JSON file. Copy it exactly — there should be no spaces, and the domain is `iam.gserviceaccount.com`, not `gmail.com`.

---

### 3. Google Sheets API or Drive API is not enabled
**Symptom:** `googleapiclient.errors.HttpError: 403 ... has not been used in project ... before or it is disabled.`
**Fix:** Go to **APIs & Services > Library**, search for each API, and click **Enable**.

---

### 4. JSON file path is wrong inside Docker
**Symptom:** `FileNotFoundError: [Errno 2] No such file or directory: '/app/credentials/google-service-account.json'`
**Fix:** Verify the volume mount in your `docker-compose.yml`. Run `docker exec -it <container> ls /app/credentials/` to confirm the file is present inside the container.

---

### 5. Opening a sheet by URL instead of name
`client.open("name")` matches by the sheet's title (the tab at the top of your browser, not the URL).
To open by URL, use:
```python
spreadsheet = client.open_by_url("https://docs.google.com/spreadsheets/d/SPREADSHEET_ID/edit")
```
To open by the spreadsheet ID (the long string in the URL):
```python
spreadsheet = client.open_by_key("1BxiMVs0XRA5nFMdKvBdBZjgmUUqptlbs74OgVE2upms")
```

---

### 6. Editing the wrong worksheet (tab)
`spreadsheet.sheet1` always refers to the first tab.
To select a tab by name:
```python
worksheet = spreadsheet.worksheet("Sheet2")
```

---

### 7. API quota limits
Google Sheets API has a default quota of 300 read requests per minute per project. For a high-traffic app, cache your reads or batch operations. Check quotas at **APIs & Services > Quotas**.

---

### 8. Private key formatting issues in environment variables
If you store the JSON contents as an environment variable (instead of a file), the `\n` characters in the private key are often mangled by shell escaping.
**Recommendation:** Use a mounted file rather than environment variables for the full JSON content.

---

## Quick Reference Checklist

- [ ] Google Cloud project selected
- [ ] Google Sheets API enabled
- [ ] Google Drive API enabled
- [ ] Service account created
- [ ] JSON key file downloaded and placed on server
- [ ] JSON file permissions set to `600`
- [ ] Google Sheet shared with service account email as Editor
- [ ] `gspread` and `google-auth` installed
- [ ] Verification script runs successfully
- [ ] Docker volume mount configured (if using Docker)
