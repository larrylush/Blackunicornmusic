# Black Unicorn Audio — free-download pilot

**Status (26 December 2026):** source and local mocked tests ready; not deployed. No production Worker, website branch, Apps Script deployment, Stripe link, Drive file, or sharing permission has been changed. The existing Worker account needs an authenticated dashboard/CLI session before deployment. Use a separate test Worker and R2 bucket in the existing Cloudflare account to protect the analytics and customer-facing routes. Do not enable a paid service or accept new billing terms without Laurence's approval.

## Flow

Existing download form → Apps Script (email, optional updates consent, spreadsheet record) → authenticated POST `/issue` → private R2 object lookup → unique signed 48-hour link returned to form and sent through existing branded email → GET/HEAD `/d/<token>` streams the release from private R2.

The Worker never receives an email address. A link is a bearer credential: whoever has it can download the same pinned build until expiry; it is not device-locked or one-time-use. Email scanners, HEAD requests, interrupted transfers and resumable download requests do not invalidate it. Tokens carry no customer data. Signing and issuance use separate server-only secrets. A missing, tampered, expired or changed package fails closed, not to Drive. The two identical submissions within the Apps Script's 10-minute deduplication window return the same link instead of sending duplicate mail. A fresh request after the cache interval creates a new token.

## Step 1 — private pilot storage and Worker

- Sign in to the existing Black Unicorn Cloudflare account. Inspect the existing Worker before touching any routes; leave it unchanged for the pilot. Confirm whether R2 is enabled and review its billing requirements.
- Create a **private** bucket named `black-unicorn-downloads-pilot` (no public r2.dev URL, no custom domain). Create a separate Worker of the same name. The Worker has no public file-list, overwrite or upload routes. Enable only its own `workers.dev` address for the pilot, no production routes.
- Use the existing **Ear_and_Gear_Mac.pkg** release from 23 December (12,886,084 bytes; Drive SHA-256 metadata `b119cc031a803bbe7dc612cb8115a9b7455ba9fe8d2999232f56d8b3a9b0a275`). This is the smaller Mac pilot. The bytes have not yet been downloaded or independently verified; on the Mac obtain the original installer from the existing authorized release folder and verify it before uploading. Drive reports an unusual ZIP MIME type for the `.pkg`; check `file` and the package format on the Mac as well as `shasum -a 256`. If it is not the expected verified installer, stop and resolve the artifact rather than repackage or rename it blindly.
- Upload it under `free/ear/mac/2026-12-23-b119cc03/Ear_and_Gear_Mac.pkg`. Do not put unrelated files into this bucket or copy flagged Windows installers into it. Preserve all existing Drive files and links. Future releases use new immutable version directories (never overwrite objects backing valid links).
- For Wrangler deployment, from this directory run `npx wrangler login` on an authorized local computer and `npx wrangler whoami` to check the account. The official command reference is https://developers.cloudflare.com/workers/wrangler/commands/r2/ . After confirming the intended account and bucket name, `npx wrangler r2 bucket create black-unicorn-downloads-pilot` creates the bucket (skip if already created). To upload the verified installer:

```sh
npx wrangler r2 object put black-unicorn-downloads-pilot/free/ear/mac/2026-12-23-b119cc03/Ear_and_Gear_Mac.pkg --file /path/to/Ear_and_Gear_Mac.pkg --remote
```

- Change `PUBLIC_BASE_URL` in `wrangler.toml` to the actual HTTPS Worker origin (no trailing path or slash). Set the manifest only after verifying the file upload:

```toml
PACKAGE_MANIFEST = '{"ear/mac":{"objectKey":"free/ear/mac/2026-12-23-b119cc03/Ear_and_Gear_Mac.pkg","filename":"Ear_and_Gear_Mac.pkg"}}'
```

- Deploy using `npx wrangler deploy` only against this isolated Worker. Its issuance route fails closed until the secrets are present. Create **two distinct** random 32-byte secrets locally (for example `openssl rand -hex 32` twice). Set them with `npx wrangler secret put ISSUE_SECRET` and `npx wrangler secret put TOKEN_SECRET`, using the secure prompts. Never commit secrets, paste them into chat, place them in client-side JavaScript, or print real download tokens in logs. The issuer secret also goes into private Apps Script properties below; the token-signing secret stays only in Cloudflare. Do not use the test fixture credentials. See https://developers.cloudflare.com/workers/configuration/secrets/ .

## Step 2 — test the email delivery without affecting the live form

Create a separate Google Apps Script project and a separate test Google Sheet (tab `Free Downloads` with columns Timestamp, Email, Product, Platform, Updates, Request ID, Status). Copy the pilot branch's `integrations/free-downloads/Code.gs` into that project. Do not overwrite or deploy the live script. In its private Script Properties set:

| Property | Value |
| --- | --- |
| `PILOT_ONLY` | `true` |
| `PILOT_TEST_EMAIL` | your own test email address |
| `EXPIRING_PACKAGE_KEYS` | `["ear/mac"]` |
| `DOWNLOAD_WORKER_ORIGIN` | actual pilot Worker HTTPS origin, no trailing slash |
| `DOWNLOAD_ISSUE_SECRET` | same private issuer secret configured in Cloudflare |
| `FREE_DOWNLOAD_SHEET_ID` | ID of the new separate test spreadsheet |

Run `runPilotTest()` from the Apps Script editor, authorize the requested Google permissions in the intended account, and check the test inbox. It will send one branded email to the configured test address; no public test app deployment is needed. The test spreadsheet records the event. The public website uses `free-downloads.js` from the production branch and is not changed. The script refuses pilot access for other email addresses even if deployed accidentally. If a browser form test is desired, create a separate restricted test deployment and point a **local** copy of the form at that URL.

## Step 3 — live acceptance gates before switching any free product

- Fetch `/health`, then ensure an unauthenticated POST `/issue` gives 401.
- Verify the test email link, correct attachment filename, matching SHA-256 and exact file size; verify actual installation on supported macOS. Check repeated GET and HEAD and a valid range request (206). A modified token must fail 403; a nonexistent package must fail; paid product IDs must fail 400. Confirm an expired link returns 410 at the 48-hour boundary (local tests advance the clock; live test requires waiting or a separate development-only test harness).
- Verify bucket public access stays off, no direct object URL works, and logs do not retain full tokens. Check R2 costs and usage alerts, abuse limits for the public form, and email delivery/spreadsheet consent. Add rate controls before public cutover if necessary.
- Inspect the actual deployed Apps Script source and settings. The repository snapshot currently allows three legacy product/platform keys, while there are four platform choices on the site; reconcile any newer production changes (especially Ear & Gear Windows) before porting the pilot implementation. Do not blindly replace deployed code with this repository snapshot.
- After Laurence approves a successful pilot, merge only the reviewed changes, deploy the reconciled Apps Script version with `EXPIRING_PACKAGE_KEYS` set to the verified release key(s), no `PILOT_ONLY` and no test email/sheet. Existing keys not migrated retain their current legacy behavior. Update the frontend to show the expiry only when the server returns `expiresAt`. No current Drive sharing or paid delivery links are changed until independently reviewed.
- Rollback: revert the website/script to the previous confirmed deployment; remove migrated keys from `EXPIRING_PACKAGE_KEYS` only if their legacy link is deliberately still permitted. Roll back the pilot Worker version if needed; retain the private bucket and already-issued release objects until links expire. Rotating the signing secret invalidates all existing links, so do not rotate casually.

## Step 4 — commercial products (not implemented)

Once the four free routes are verified, add a separate Stripe webhook route that verifies Stripe's signature against the raw body, verifies the paid checkout session/product mapping and records fulfillment idempotently. Never use a success-page query parameter supplied by a browser as proof of purchase. The paid issuer must be separate from the public free form, and should use restricted private product storage, purchase records, explicit reissue/refund policy and customer delivery. Allow 48 hours after issuance and retry/reissue when appropriate. Do not add a paid SKU to the free manifest/allowlist.

## Tests

```sh
node --test integrations/download-pipeline/*.test.mjs  # from repository root
```

12 local tests currently pass, using an in-memory R2 replacement and mocked Google Apps Script APIs; no network, real installer, email or cloud deployment is exercised. Run the above live acceptance gates before release.
