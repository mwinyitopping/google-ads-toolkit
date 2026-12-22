#!/bin/sh
# Copies the shared references into each skill, so every skill works on its own.
set -e
cd "$(dirname "$0")"
for skill in skills/*/; do
  mkdir -p "${skill}references"
  cp shared/google-facts.md "${skill}references/google-facts.md"
done
for name in google-ads-strategy-generator google-ads-account-audit; do
  cp shared/campaign-playbook.md "skills/$name/references/campaign-playbook.md"
done
