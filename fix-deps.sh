#!/bin/bash

echo "Attempting npm install with --legacy-peer-deps..."
npm install --legacy-peer-deps

if [ $? -eq 0 ]; then
  echo "npm install --legacy-peer-deps successful."
else
  echo "npm install --legacy-peer-deps failed. Trying pnpm install..."
  if command -v pnpm &> /dev/null; then
    pnpm install
    if [ $? -eq 0 ]; then
      echo "pnpm install successful."
    else
      echo "pnpm install failed. Please check the error messages above."
    fi
  else
    echo "pnpm is not installed. Please install it globally (npm install -g pnpm) and run this script again, or try 'npm install --force'."
  fi
fi
