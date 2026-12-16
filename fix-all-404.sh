#!/usr/bin/env bash
set -euo pipefail

mapfile -t F404_LIST < <(find . -maxdepth 3 -name "404.html" -not -path "./.git/*" | sort)

if [[ ${#F404_LIST[@]} -eq 0 ]]; then
  echo "Error: Tidak ditemukan berkas 404.html. Jalankan dari root folder radova-webdev." >&2
  exit 1
fi

for f in "${F404_LIST[@]}"; do
  # Tentukan bahasa halaman dari path
  if [[ "$f" == "./id/404.html" || "$f" == *"/id/404.html" ]]; then
    LANG_CODE="id"
    REL_URL="https://devel.radova.org/release/id/"
    REL_LABEL="Rilis"
  elif [[ "$f" == "./ar/404.html" || "$f" == *"/ar/404.html" ]]; then
    LANG_CODE="ar"
    REL_URL="https://devel.radova.org/release/ar/"
    REL_LABEL="الإصدارات"
  else
    LANG_CODE="en"
    REL_URL="https://devel.radova.org/release/"
    REL_LABEL="Release"
  fi

  # Hitung prefix path root-relative atau kedalaman direktori yang konsisten
  # Untuk root/id/ar 404.html, pakai leading slash /assets/... agar tidak 404 saat diakses dari sub-URL sembarang
  USE_ROOT_SLASH=0
  if [[ "$f" == "./404.html" || "$f" == "./id/404.html" || "$f" == "./ar/404.html" ]]; then
    USE_ROOT_SLASH=1
  fi

  awk -v lang="$LANG_CODE" -v url="$REL_URL" -v lbl="$REL_LABEL" -v root_slash="$USE_ROOT_SLASH" '
    BEGIN { in_h=0; in_ul=0; has_nu=0; nav_done=0; has_rel=0 }

    # 1. Perbaiki MIME type favicon data:image/webp yang sebelumnya ditulis type="image/png"
    index($0, "type=\"image/png\" href=\"data:image/webp;base64,") > 0 {
      sub(/type="image\/png"/, "type=\"image/webp\"")
    }

    # 2. Hapus inline style="filter:none" pada logo footer (sudah ditangani CSS .brand-lockup-light)
    index($0, "style=\"filter:none\"") > 0 {
      gsub(/[[:space:]]+style="filter:none"/, "")
    }

    # 3. Ganti <p style="margin-top:2rem"> di about/*/404.html dengan class="hero-actions"
    index($0, "<p style=\"margin-top:2rem\">") > 0 {
      sub(/<p style="margin-top:2rem">/, "<p class=\"hero-actions\">")
    }

    # 4. Pastikan root 404.html memakai /assets/... agar tidak 404 saat dibuka dari path bersarang
    root_slash == 1 {
      gsub(/href="assets\//, "href=\"/assets/")
      gsub(/src="assets\//, "src=\"/assets/")
    }

    # 5. Perbaiki typo lang="id" pada opsi English di events/id/404.html
    index($0, "href=\"../404.html\" hreflang=\"en\" lang=\"id\"") > 0 {
      sub(/lang="id">English/, "lang=\"en\">English")
    }

    # 6. Sisipkan menu Release ke <ul class="nav-list"> di dalam <header> jika belum ada
    /<header[ >]/ { in_h=1 }
    in_h && index($0, "/release") > 0 { has_rel=1 }
    in_h && index($0, "class=\"nav-list") > 0 { in_ul=1 }
    in_ul && index($0, "class=\"no-underline\"") > 0 { has_nu=1 }
    in_ul && index($0, "</ul>") > 0 && !nav_done && !has_rel {
      match($0, /^[[:space:]]*/)
      indent = substr($0, RSTART, RLENGTH) "  "
      if (has_nu) {
        print indent "<li><a class=\"no-underline\" href=\"" url "\">" lbl "</a></li>"
      } else {
        print indent "<li><a href=\"" url "\">" lbl "</a></li>"
      }
      nav_done=1
      in_ul=0
    }
    /<\/header>/ { if (in_h) in_h=0 }

    { print }
  ' "$f" > "${f}.tmp" && mv "${f}.tmp" "$f"

  # 7. Tambahkan rule .hero-actions { margin-top: 2rem; } jika belum ada di style inline about/*/404.html
  if [[ "$f" == ./about/*404.html ]] && ! grep -q '\.hero-actions' "$f"; then
    awk '
      index($0, ".ab-hero .sub{") > 0 {
        sub(/\.ab-hero \.sub\{/, ".hero-actions{margin-top:2rem}.ab-hero .sub{")
      }
      { print }
    ' "$f" > "${f}.tmp" && mv "${f}.tmp" "$f"
  fi
done

echo "==> Verifikasi akhir seluruh berkas 404.html:"
printf "%-28s | %-6s | %-7s | %s\n" "FILE" "INLINE" "RELEASE" "STATUS"
echo "------------------------------------------------------------------------"
for f in "${F404_LIST[@]}"; do
  INL=$(grep -oE '\bstyle=' "$f" | wc -l | tr -d ' ')
  REL=$(awk '/<header[ >]/,/<\/header>/' "$f" | grep -c '/release' || true)
  ST="OK"
  [[ "$INL" -gt 0 || "$REL" -eq 0 ]] && ST="CHECK"
  printf "%-28s | %-6s | %-7s | %s\n" "$f" "$INL" "$REL" "$ST"
done
