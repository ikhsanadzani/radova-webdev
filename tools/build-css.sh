#!/bin/sh
# Rebuild flat assets/css/main.css from modular source files (zero @import waterfalls).
cd "$(dirname "$0")/../assets/css" || exit 1
{
  echo "/* Radova shared CSS (tokens + base + layout + utilities + components). Built by tools/build-css.sh */"
  for f in tokens base layout utilities components/header components/footer components/button components/hero components/card components/form components/icon; do
    echo "/* ---- $f ---- */"
    cat "$f.css"
    echo ""
  done
} > main.css
echo "main.css built ($(wc -c < main.css) bytes)"
