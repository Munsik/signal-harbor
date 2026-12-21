#!/bin/sh
# One-time Pages setup for the public repository. Never changes visibility.
set -eu
repo=Munsik/signal-harbor
case "${1:-}" in
  --enable|--check) ;;
  *) echo "Usage: sh scripts/enable-pages.sh --check | --enable" >&2; exit 2 ;;
esac

state=$(gh api --hostname github.com "repos/$repo" --jq '[.visibility, .default_branch, .has_pages] | @tsv')
read -r visibility branch enabled <<EOF
$state
EOF
printf '%s  visibility=%s  branch=%s  Pages=%s\n' "$repo" "$visibility" "$branch" "$enabled"
if [ "$visibility" != public ]; then
  echo "Pages stays off until the repository is public."
  [ "$1" = --check ] && exit 0
  exit 1
fi
if [ "$branch" != main ]; then
  echo "Expected main as the default branch. No settings changed." >&2
  exit 1
fi
if [ "$enabled" = true ]; then
  echo "Leaving the existing Pages configuration in place."
  gh api --hostname github.com "repos/$repo/pages" --jq '{html_url,source,status}'
  exit 0
fi
[ "$enabled" = false ] || exit 1
gh api --hostname github.com "repos/$repo/contents/docs/index.html?ref=main" --silent
gh api --hostname github.com "repos/$repo/contents/docs/.nojekyll?ref=main" --silent
if [ "$1" = --check ]; then
  echo "Ready to publish main /docs. No settings changed."
  exit 0
fi
gh api --hostname github.com --method POST "repos/$repo/pages" --input - --jq '{html_url,source,status}' <<'EOF'
{"source":{"branch":"main","path":"/docs"},"build_type":"legacy"}
EOF
