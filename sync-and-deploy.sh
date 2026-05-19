#!/bin/bash
# sync-and-deploy.sh — Rsync vault content, create PR with Kiro description, auto-merge
set -euo pipefail

SITE_DIR="$HOME/david/ve-jdr-site"
VAULT_DIR="$HOME/david/ve-jdr"
BRANCH="auto/content-update-$(date +%Y%m%d-%H%M%S)"

cd "$SITE_DIR"

# Ensure we're on main and up to date
git checkout main --quiet
git pull --quiet 2>/dev/null

# Rsync public content
rsync -a --delete "$VAULT_DIR/Jugadores/" "$SITE_DIR/content/Jugadores/"
rsync -a --delete "$VAULT_DIR/Herramientas/" "$SITE_DIR/content/Herramientas/"

# Check for changes
git add content/
if git diff --cached --quiet; then
    echo "No changes to deploy"
    exit 0
fi

# Get diff summary for Kiro
DIFF=$(git diff --cached --stat | tail -5)

# Create branch and commit
git checkout -b "$BRANCH" --quiet
git commit -m "Actualizar contenido $(date +%Y-%m-%d)" --quiet

# Generate PR description with Kiro
DESCRIPTION=$(kiro-cli chat --no-interactive --trust-all-tools \
  "Genera una descripción breve (3-5 líneas, en español) para un PR que actualiza el contenido del sitio web de referencia de un JdR. Responde SOLO con la descripción, sin markdown ni comillas. Estos son los cambios: $DIFF" 2>/dev/null || echo "Actualización automática de contenido desde la vault de Obsidian.")

# Push and create PR
git push -u origin "$BRANCH" --quiet 2>/dev/null
PR_URL=$(gh pr create --title "Actualizar contenido $(date +%Y-%m-%d)" --body "$DESCRIPTION" --base main)

# Auto-merge
gh pr merge "$PR_URL" --squash --auto

echo "PR created and set to auto-merge: $PR_URL"

# Return to main
git checkout main --quiet
