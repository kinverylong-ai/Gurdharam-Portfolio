#!/usr/bin/env bash
set -euo pipefail

PATTERN='computer science|may 2028|cgpa|sub-?500|<\s*[0-9]{2,3}\s*ms|&lt;\s*[0-9]{2,3}\s*ms|esc/pos|draco|[0-9]+\s*fps|0\.00 cls|zero jitter|98/100|99/100|giggling care|littleskool'

echo "[1/4] Checking built dist/ & src/ for banned claims..."
if grep -rniE --exclude='vendor-*.js' "$PATTERN" /root/gurdharam-portfolio/dist/ /root/gurdharam-portfolio/src/ | grep -viE '_30fps\.mp4'; then
  echo "FAIL: Banned claim detected in src/ or dist/"
  exit 1
fi

echo "[2/4] Checking live HTML pages on https://www.gurdharam.com/ ..."
for path in "/" "/about" "/blog" "/websites"; do
  tmp="$(mktemp)"
  curl -sfL "https://www.gurdharam.com${path}" > "$tmp"
  if grep -niE "$PATTERN" "$tmp" | grep -viE '_30fps\.mp4'; then
    echo "FAIL: Banned claim live on https://www.gurdharam.com${path}"
    grep -niE "$PATTERN" "$tmp" | grep -viE '_30fps\.mp4' | head -n 5
    rm -f "$tmp"
    exit 1
  fi
  rm -f "$tmp"
done

echo "[3/4] Checking ALL live JS bundle chunks on https://www.gurdharam.com/ ..."
idx_tmp="$(mktemp)"
curl -sfL "https://www.gurdharam.com/" > "$idx_tmp"
entry_js="$(grep -oE '/assets/index-[^" ]+\.js' "$idx_tmp" | head -n 1)"
rm -f "$idx_tmp"
if [[ -z "$entry_js" ]]; then
  echo "FAIL: Could not locate live entry JS bundle"
  exit 1
fi
entry_body="$(mktemp)"
curl -sfL "https://www.gurdharam.com${entry_js}" > "$entry_body"
chunks="$(grep -oE 'assets/[A-Za-z0-9._-]+\.js' "$entry_body" | sort -u)"
for chunk in "${entry_js#/}" $chunks; do
  ctmp="$(mktemp)"
  curl -sfL "https://www.gurdharam.com/${chunk}" > "$ctmp"
  if grep -niE "$PATTERN" "$ctmp" | grep -viE '_30fps\.mp4|125 fps is not supported'; then
    echo "FAIL: Banned claim in live JS chunk /${chunk}"
    grep -niE "$PATTERN" "$ctmp" | grep -viE '_30fps\.mp4|125 fps is not supported' | head -n 5
    rm -f "$ctmp" "$entry_body"
    exit 1
  fi
  rm -f "$ctmp"
done
rm -f "$entry_body"

about_tmp="$(mktemp)"
curl -sfL "https://www.gurdharam.com/about" > "$about_tmp"
if ! grep -qi "Agriculture" "$about_tmp"; then
  rm -f "$about_tmp"
  echo "FAIL: Live /about page missing B.Sc. (Hons.) Agriculture"
  exit 1
fi
rm -f "$about_tmp"

echo "[4/4] Checking live PDFs (resume.pdf + variant PDFs)..."
for pdf in "resume.pdf" "Gurdharam_Jeet_Singh_Resume.pdf" "Gurdharam_Jeet_Singh_Resume_FullStack.pdf" "Gurdharam_Jeet_Singh_Resume_VoiceAI.pdf" "Gurdharam_Jeet_Singh_Resume_FrappePython.pdf" "Gurdharam_Jeet_Singh_Resume_Mobile.pdf"; do
  tmp_pdf="$(mktemp --suffix=.pdf)"
  curl -sfL "https://www.gurdharam.com/${pdf}" -o "$tmp_pdf"
  txt="$(pdftotext "$tmp_pdf" -)"
  rm -f "$tmp_pdf"
  if echo "$txt" | grep -qiE "$PATTERN"; then
    echo "FAIL: Banned claim found inside live /${pdf}"
    echo "$txt" | grep -niE "$PATTERN"
    exit 1
  fi
  if ! echo "$txt" | grep -qi "Agriculture"; then
    echo "FAIL: Live /${pdf} missing Agriculture degree!"
    exit 1
  fi
done

echo "PASS: src/, dist/, live HTML (/, /about, /blog, /websites), and all 6 live PDFs are 100% clean and truth-synced."
