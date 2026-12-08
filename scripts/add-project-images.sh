#!/usr/bin/env bash
# Copies project screenshots into public/projects. Safe to run more than once.
cd ~/projects/portfolio || { echo "Can't find ~/projects/portfolio"; exit 1; }
mkdir -p public/projects

if [ -f ~/projects/wosa/docs/menu.jpg ]; then
  cp ~/projects/wosa/docs/menu.jpg public/projects/wosa-menu.jpg
  echo "Wosa image added."
else
  echo "Wosa docs/menu.jpg not found, skipping."
fi

echo
echo "Invoicing App screenshot: type the full path to a screenshot file,"
echo "for example ~/storage/shared/Pictures/Screenshots/Screenshot_1234.png"
read -r -p "Path (or press Enter to skip): " IMG
IMG="${IMG/#\~/$HOME}"
if [ -n "$IMG" ]; then
  if [ -f "$IMG" ]; then
    cp "$IMG" public/projects/invoicing.png && echo "Invoicing image added."
  else
    echo "File not found: $IMG (skipping)."
  fi
fi

echo
echo "Images in public/projects:"
ls -lh public/projects
for f in public/projects/*; do
  [ -f "$f" ] || continue
  kb=$(du -k "$f" | cut -f1)
  if [ "$kb" -gt 500 ]; then
    echo "WARNING: $f is ${kb} KB. Large images load slowly on mobile data."
  fi
done
