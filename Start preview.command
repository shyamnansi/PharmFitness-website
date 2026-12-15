#!/bin/bash
# Double-click to run the Pharm Fitness site locally at http://localhost:4180
cd "$(dirname "$0")"
if ! command -v npm >/dev/null 2>&1; then
  echo "Node.js isn't installed. Get the LTS version from https://nodejs.org, then double-click this again."
  read -n 1 -s -r -p "Press any key to close"; exit 1
fi
if [ ! -d node_modules ]; then
  echo "Installing (first run only, about a minute)..."
  npm install || { read -n 1 -s -r -p "Install failed. Press any key to close"; exit 1; }
fi
( sleep 4 && open "http://localhost:4180" ) &
echo "Pharm Fitness is running at http://localhost:4180  (close this window to stop it)"
npm run dev
