# Benvolo Deployment & Data Integration Guide

Follow these steps to deploy the Benvolo landing page and connect it to your Google Sheet.

## 1. Firebase Project Setup
1. Project: **Benvolo ai** (`gen-lang-client-0874865941`).
2. Ensure project is on the **Blaze (Pay as you go) plan**.

## 2. Google Sheets Setup
1. Create a Google Sheet named `Benvolo Waitlist`.
2. Row 1 Headers: `id`, `email`, `signed_up_at`, `referral_source`, `utm_medium`, `utm_campaign`, `first_name`, `last_name`, `job_title`, `linkedin_url`, `org_name`, `org_type`, `org_website`, `biggest_challenge`, `grants_per_year`, `current_tools`, `enriched_at`
3. Copy the **Spreadsheet ID** from the URL and verify it matches the one in `functions/index.js`.

## 3. Service Account (The "JSON" File)
1. **If you lost the file:** Go to Google Cloud Console > IAM > Service Accounts > Keys > Add Key > JSON.
2. Rename the downloaded file to **`service-account.json`**.
3. Place it inside the **`functions/`** folder.
4. **Permissions:** Share your Google Sheet with the `client_email` found inside that JSON as an **Editor**.

## 4. Install Dependencies
Run these commands every time you download or move the project:
```bash
cd functions
npm install
cd ..
```

## 5. Deploy
1. **Full Deploy:**
   ```bash
   firebase deploy
   ```
2. **Link the Frontend:**
   - If the Function URL changes, copy it from the terminal.
   - Update `FUNCTION_URL` in `components/WaitlistForm.tsx`.
   - Run `firebase deploy --only hosting` to finish.

## Common Terminal Prompts
- **How many days to keep container images?** Press **Enter** (accepts 1).
- **Node.js 20 Deprecation?** Ignore (it is standard until 2026).
