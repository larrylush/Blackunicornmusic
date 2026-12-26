#!/bin/bash
# Scan and optionally upload verified Christmas Bundle release files. macOS Bash 3 compatible.
set -euo pipefail
DIR="$(cd "$(dirname "$0")" && pwd)"
BUCKET=black-unicorn-paid-downloads
CATALOG="$DIR/release-catalog.json"
MANIFEST="$DIR/manifest.json"
MODE="${1:---scan}"
if [[ "$MODE" != --scan && "$MODE" != --upload ]]; then echo 'Usage: stage-mps.sh --scan|--upload [local bundle directory]'; exit 2; fi
if [[ $# -ge 2 ]]; then ROOTS=("$2"); else ROOTS=("$HOME/Desktop" "$HOME/Downloads" "$HOME/Documents" "$DIR/incoming"); fi
if [[ "$MODE" == --upload && ! -f "$MANIFEST" ]]; then printf '{}\n' > "$MANIFEST"; fi
found=0; missing=0; uploaded=0
while IFS=$'\t' read -r key filename bytes expected objectKey; do
  match=''
  for root in "${ROOTS[@]}"; do
    [[ -d "$root" ]] || continue
    while IFS= read -r -d '' candidate; do
      actual=$(shasum -a 256 "$candidate" | awk '{print $1}')
      if [[ "$actual" == "$expected" && "$(wc -c < "$candidate" | tr -d '[:space:]')" == "$bytes" ]]; then match="$candidate"; break; else printf 'Different build skipped: %s\n' "$candidate"; fi
    done < <(find "$root" -type f -name "$filename" -print0 2>/dev/null || true)
    [[ -z "$match" ]] || break
  done
  if [[ -z "$match" ]]; then echo "MISSING: $filename"; missing=$((missing+1)); continue; fi
  # Confirm basic package format in addition to the exact known release checksum.
  case "$filename" in
    *.pkg) if [[ "$(od -An -tx1 -N4 "$match" | tr -d '[:space:]')" != 78617221 ]]; then echo "HOLD: $filename is not a flat XAR installer"; missing=$((missing+1)); continue; fi ;;
    *.pdf) if [[ "$(head -c 5 "$match")" != '%PDF-' ]]; then echo "HOLD: $filename is not a PDF"; missing=$((missing+1)); continue; fi ;;
    *.zip) if ! unzip -tq "$match" >/dev/null; then echo "HOLD: corrupt ZIP $filename"; missing=$((missing+1)); continue; fi
      if [[ "$key" == 'mps/bonus-collection-windows' ]]; then
        entries=$(unzip -Z1 "$match"); if ! printf '%s\n' "$entries" | grep -qi '\.vst3\(/\|$\)' || printf '%s\n' "$entries" | grep -Eiq '\.(exe|msi|bat|cmd|ps1|lnk)$'; then echo "HOLD: Windows archive is not the expected VST3-only release"; missing=$((missing+1)); continue; fi
      fi ;;
  esac
  printf 'VERIFIED: %s (%s bytes)\n' "$match" "$bytes"; found=$((found+1))
  if [[ "$MODE" == --upload ]]; then
    npx wrangler r2 object put "$BUCKET/$objectKey" --file "$match" --remote
    node -e 'const fs=require("fs");const [p,k,o,f]=process.argv.slice(1);const m=JSON.parse(fs.readFileSync(p));m[k]={objectKey:o,filename:f};fs.writeFileSync(p,JSON.stringify(m,null,2)+"\n")' "$MANIFEST" "$key" "$objectKey" "$filename"
    uploaded=$((uploaded+1))
  fi
done < <(node -e 'const a=require(process.argv[1]);for(const x of a)console.log([x.key,x.filename,x.bytes,x.sha256,x.objectKey].join("\t"))' "$CATALOG")
printf '\nVerified %s files; %s missing or held; %s uploaded.\n' "$found" "$missing" "$uploaded"
echo 'MPS Windows and Ear & Gear Windows: held pending clean verified VST3 release; no flagged EXE is copied.'
if [[ "$MODE" == --upload ]]; then
  node -e 'const fs=require("fs");let m=JSON.parse(fs.readFileSync(process.argv[1]));let config=`name = "black-unicorn-paid-downloads"\nmain = "worker.mjs"\ncompatibility_date = "2025-01-01"\nworkers_dev = true\npreview_urls = false\n\n[[r2_buckets]]\nbinding = "DOWNLOADS"\nbucket_name = "black-unicorn-paid-downloads"\n\n[vars]\nPUBLIC_BASE_URL = "https://black-unicorn-paid-downloads.blackunirecords.workers.dev"\nPACKAGE_MANIFEST = ${JSON.stringify(JSON.stringify(m))}\n`;fs.writeFileSync(process.argv[2],config)' "$MANIFEST" "$DIR/wrangler.toml"
  echo 'Paid staging configuration generated. No Worker or payment link has been deployed.'
fi
