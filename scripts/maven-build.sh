#!/usr/bin/env bash

set -e

if [[ -f "./mvnw" ]]; then
    MVN="./mvnw"
elif command -v mvn >/dev/null 2>&1; then
    MVN="mvn"
else
    echo "Erreur : Maven ou Maven Wrapper introuvable."
    exit 1
fi

echo "===== Construction Maven ====="
"$MVN" clean verify

echo "===== Construction terminée ====="
