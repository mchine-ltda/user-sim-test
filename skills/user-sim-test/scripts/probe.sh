#!/usr/bin/env bash
# probe.sh <url> — quick breakage sweep for one page.
# Prints: the page's status/timing, every link found on it (status + time),
# robots.txt, sitemap.xml locations, a made-up 404 URL, and key response headers.
# Read-only: only GET/HEAD requests. Works with macOS bash 3.2.
set -u

url="${1:-}"
if [ -z "$url" ]; then echo "usage: probe.sh <url>"; exit 1; fi
origin="$(printf '%s' "$url" | sed -E 's#^(https?://[^/]+).*#\1#')"
ua="user-sim-test-probe/1.0"

check() { # url -> "status time size final_url"
  curl -s -o /dev/null -L --max-time 20 -A "$ua" \
    -w "%{http_code} %{time_total}s %{size_download}B %{url_effective}" "$1"
}

echo "== Page"
echo "$(check "$url")"

echo
echo "== Headers"
curl -sI -L --max-time 20 -A "$ua" "$url" | grep -iE '^(HTTP/|x-robots-tag|strict-transport-security|content-security-policy|x-frame-options|referrer-policy|permissions-policy|cache-control|server):' || true

echo
echo "== Links on the page"
html="$(curl -s -L --max-time 20 -A "$ua" "$url")"
printf '%s' "$html" \
  | grep -oE '<a [^>]*href="[^"#]+"' | sed -E 's/.*href="//; s/"$//' \
  | grep -vE '^(mailto:|tel:|javascript:|data:)' \
  | grep -vE '\.(css|js|ico|png|jpg|jpeg|svg|webp|woff2?|json|xml|txt)(\?|$)' \
  | sed -E "s#^/#$origin/#" \
  | grep -E '^https?://' | sort -u \
  | while read -r link; do
      res="$(check "$link")"
      code="${res%% *}"
      flag="  "
      case "$code" in 2*) ;; 3*) flag="↪ ";; *) flag="✗ ";; esac
      echo "$flag$res  <- $link"
    done
printf '%s' "$html" | grep -oE 'href="(mailto|tel):[^"]+"' | sed -E 's/^href="//; s/"$//' | sort -u | sed 's/^/  contact: /'

echo
echo "== robots.txt"
curl -s -L --max-time 20 -A "$ua" "$origin/robots.txt" | head -20

echo
echo "== sitemap.xml"
sm="$(curl -s -L --max-time 20 -A "$ua" "$origin/sitemap.xml")"
printf '%s' "$sm" | grep -oE '<loc>[^<]+' | sed 's/<loc>//' | head -50 | while read -r loc; do
  echo "  $(check "$loc")  <- $loc"
done

echo
echo "== Made-up URL (should be 404 with a helpful page)"
echo "$(check "$origin/this-page-should-not-exist-$(date +%s)")"
