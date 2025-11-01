# Page Feedback extension + PHP/MySQL endpoint

This repo contains a small Chrome/Edge extension and a PHP endpoint to collect user feedback tied to the page they were viewing.

Files added
- `extension/` — browser extension files (manifest, popup, content script, background).
- `server/` — PHP endpoint (`save_feedback.php`), DB helper (`db.php`), and SQL (`create_table.sql`).

Quick setup

1. Web server & database
   - Create a MySQL database and user. Update `server/db.php` with DB_HOST/DB_NAME/DB_USER/DB_PASS.
   - Run the SQL in `server/create_table.sql` to create the `feedback` table.
   - Deploy `server/save_feedback.php` and `server/db.php` on a reachable HTTPS-enabled domain (recommended).

2. Update extension
   - In `extension/popup.js` set `SERVER_URL` to the full URL of your `save_feedback.php` endpoint (e.g. `https://your-domain.com/save_feedback.php`).
   - In `extension/manifest.json` replace `https://example.com/*` in `host_permissions` with your endpoint's origin to allow cross-origin requests.

3. Load extension in browser (developer mode)
   - Open Chrome or Edge -> Extensions -> Developer mode -> "Load unpacked" and select the `extension/` folder.

Security notes
- The PHP endpoint currently allows CORS from any origin; restrict `Access-Control-Allow-Origin` in production.
- Validate and sanitize input further (file sizes, malicious payloads). Use HTTPS.

How it works
- Popup collects a feedback text from user, asks the content script for page selection and metadata, then POSTs JSON to the PHP endpoint.
- The PHP endpoint stores the record in MySQL.

Next improvements
- Add authentication or API key to prevent spam.
- Add rate-limiting and CAPTCHA.
- Improve UI and allow attachments (screenshots).
