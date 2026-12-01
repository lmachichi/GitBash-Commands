#!/usr/bin/env bash

set -e

if ! git rev-parse --is-inside-work-tree >/dev/null 2>&1; then
    echo "Erreur : ce dossier n'est pas un dépôt Git."
    exit 1
fi

echo "===== Git Status ====="
git status

echo ""
echo "===== Current Branch ====="
git branch --show-current
