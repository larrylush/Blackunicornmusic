# MPS — private Christmas Bundle staging

The working Ear & Gear free-download pilot is not modified. Modern Producer Strategies uses a separate private R2 bucket `black-unicorn-paid-downloads`, separate Worker of the same name, separate admin issuer and signing secrets, its own `paid/mps/…` release paths, and its own allowlist. No paid link can be issued by the free Apps Script or Worker. No Stripe webhooks, payment links, success pages or production site changes have been made. This is intentionally a staging/manual-admin issuer only.

## Release source

The existing **Complete Christmas Bundle** Drive folder is authoritative. `release-catalog.json` records SHA-256 and length reported by Drive metadata for ten non-flagged candidates (163,345,322 bytes). Source bytes have not been independently downloaded here, and Windows runtime validation is still required. Use the actual source files, not older similarly-named artifacts. Keep the existing folder and its permissions unchanged until the future payment cutover.

| Package | Staging decision |
| --- | --- |
| Modern Producer Strategies Mac | single universal flat PKG containing app + AU, subject to byte/format checks |
| Mobile/web edition | existing MPS-Mobile-Web.zip |
| MPS manuals | illustrated manual, user/installation manual and generic installation guide |
| Unicorn Art Collection Mac | PKG after format check |
| Unicorn Art Collection Windows | existing original VST3 ZIP only; must pass archive layout and clean release/host checks |
| Ear & Gear Mac | proven pilot PKG; separate paid-bundle copy |
| Bonus manuals | collection plus Ear & Gear PDF |
| MPS Windows VST3 and Ear & Gear Windows | HOLD: previously flagged unsigned EXE; use only a clean verified release archive from trusted build or a signed installer after review; never bypass a provider warning. No Windows standalone MPS build is available. |
| Older separate AU/standalone Mac ZIPs | retained in original Drive folder as legacy backups, not duplicated in the new customer manifest |

## Stage from an authorized local Mac folder

Obtain the ten candidate files from the existing Complete Christmas Bundle folder, preferably reuse identical local copies to avoid a second download. Do not fetch a flagged executable or bypass warnings. `stage-mps.sh --scan [directory]` finds the catalogued filenames and verifies length, SHA-256 and basic file format, skipping mismatches. If no directory is supplied, the scan looks in Desktop, Downloads, Documents and the paid staging directory's `incoming` folder. This is a byte-identity and format check, not a malware or host compatibility test.

Create the separate bucket once with:

```sh
npx wrangler r2 bucket create black-unicorn-paid-downloads
```

Keep R2 public access OFF. Then run `bash stage-mps.sh --upload /path/to/local/bundle` (or omit directory to scan the defaults). Only matched files are uploaded to content-versioned paths, and only successfully uploaded files enter the generated local manifest and Wrangler config. The script does not deploy a Worker, create a Stripe link, change the public website or expose file URLs. Matching files may be reuploaded if the script is repeated, so do not rerun unnecessarily. Review `manifest.json`; if a new release is required, use a new versioned path and verified catalog entry.

After upload, deploy **only** the separate paid staging Worker with `npx wrangler deploy` from the directory containing `worker.mjs` and generated `wrangler.toml`, checking Cloudflare's assigned origin. Set two fresh distinct random secrets `ISSUE_SECRET` and `TOKEN_SECRET` on this Worker using `wrangler secret put`; never copy or reuse the free pilot's keys and never commit or share the keys. Use the admin issuer secret only from a trusted local machine for test issuance. Do not put either secret into the free-download Apps Script, public webpage, URL or Stripe payment link. The `/issue` route rejects unauthenticated requests, unknown keys and unregistered packages. Test that issued link downloads the correct release and has 48-hour expiry; test tampering, byte range, repeat requests, and expiry. Keep private bucket direct access disabled.

## Before the paid cutover

All offered package/platform entitlements must be complete, clean-verified, and tested in their intended hosts. Reconcile the current offer including mobile/web, manuals, and all four bonus plug-ins. The public free pipeline must remain unable to issue MPS links. A fresh Stripe fulfillment service must verify the raw-body webhook signature, payment status, product mapping and idempotency before calling the paid issuer; deliver a private collection of links to each purchaser, with expiration/reissue rules. Do not reuse the free Apps Script secret or mistake a success-page URL for proof of payment. Leave the existing Stripe after-payment Drive link in place until the new delivery has been accepted end-to-end. Only then change the Stripe endpoint/success link.

## Verification

`node --test worker.test.mjs`: nine local tests passed with simulated R2, including paid/free separation, 48-hour expiry, resume/range handling, tampering, immutable object checks and refusal to issue EXE paths. The upload helper was syntax-checked, exercised against an empty directory, and tested with a mock upload and a generated TOML manifest. No MPS files have been uploaded or paid staging Worker deployed from this environment.
