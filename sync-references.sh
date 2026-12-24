#!/bin/sh
# Copies the shared files into each skill, so every skill works on its own.
set -e
cd "$(dirname "$0")"
for skill in skills/*/; do
  [ "$skill" = skills/business-setup/ ] && continue  # it needs no shared files
  mkdir -p "${skill}references"
  cp shared/google-facts.md shared/business-models.md "${skill}references/"
done
for name in google-ads-strategy-generator google-ads-account-audit; do
  cp shared/campaign-playbook.md "skills/$name/references/"
done
for name in google-ads-strategy-generator google-ads-account-audit ai-max-advisor \
  performance-max-builder demand-gen-builder shopping-feed-optimizer youtube-campaign-planner \
  app-campaign-planner audience-strategy-builder conversion-tracking-planner; do
  cp shared/campaign-facts.md "skills/$name/references/"
done
for name in google-ads-strategy-generator google-ads-account-audit travel-campaign-planner \
  local-services-ads-planner display-video-360-planner; do
  cp shared/specialist-facts.md "skills/$name/references/"
done
cp shared/campaign-facts.md skills/travel-campaign-planner/references/
for name in performance-max-builder demand-gen-builder app-campaign-planner; do
  mkdir -p "skills/$name/scripts"
  cp shared/check_assets.py "skills/$name/scripts/"
done
cp shared/form-tools.md skills/conversion-tracking-planner/references/
for name in conversion-tracking-planner campaign-naming-convention-builder; do
  cp shared/campaign-id.md "skills/$name/references/"
done
