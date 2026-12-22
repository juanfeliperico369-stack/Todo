#!/usr/bin/env bash
# Verifica el estado vivo de cada repositorio del portafolio con la API de GitHub (gh) y la web.
# Uso: bash tools/verificar.sh [salida.md]   (por defecto: docs/VERIFICACION.md)
# Solo lee. No cambia nada en ningún repositorio.
set -u
O=juanfeliperico369-stack
SAL=${1:-docs/VERIFICACION.md}
REPOS="Run-City motorcity BicicletasUno MetroZero RunRunZero RobloxPower doczero unonexus Trivia-H UnoCero expreso Todo"
web() { curl -s -o /dev/null -w '%{http_code}' -m 15 "https://$O.github.io/$1/"; }
ver() { # versión declarada en VERSION.json o package.json de la rama por defecto
  for f in VERSION.json package.json; do
    v=$(gh api "repos/$O/$1/contents/$f?ref=$2" --jq .content 2>/dev/null | base64 -d 2>/dev/null | grep -m1 -oE '"version" *: *"[^"]+"' | sed 's/.*"\([^"]*\)"$/\1/')
    [ -n "$v" ] && { echo "$v ($f)"; return; }
  done; echo "no declarada en VERSION.json ni package.json"; }
{
echo "# Verificación automática del portafolio"
echo
echo "> Generada con \`bash tools/verificar.sh\` el $(date -u +%Y-%m-%d) a las $(date -u +%H:%M) UTC. Solo lee GitHub y la web; lo que no aparece aquí está «no verificado»."
for r in $REPOS; do
  db=$(gh api repos/$O/$r --jq .default_branch 2>/dev/null) || { echo; echo "## $r"; echo "- No se pudo leer el repositorio."; continue; }
  echo; echo "## [$r](https://github.com/$O/$r)"
  echo "- Rama por defecto: \`$db\`$([ "$db" != main ] && echo ' **(no es main)**')"
  echo "- Último commit: $(gh api "repos/$O/$r/commits?sha=$db&per_page=1" --jq '.[0]|"[`\(.sha[:7])`](\(.html_url)) \(.commit.committer.date[:10]) · \(.commit.message|split("\n")[0][:80])"')"
  echo "- Versión declarada: $(ver $r $db)"
  rel=$(gh api "repos/$O/$r/releases?per_page=1" --jq '.[0]|select(.)|"[\(.tag_name)](\(.html_url)) \(.published_at[:10]) · "+([.assets[]|"`\(.name)`"]|join(", "))')
  echo "- Última release: ${rel:-ninguna en GitHub}"
  echo "- Web: $(web $r) en https://$O.github.io/$r/"
  prs=$(gh api "repos/$O/$r/pulls?state=open&per_page=100" --jq '.[]|"  - [#\(.number)](\(.html_url)) \(.title[:90])"')
  echo "- PR abiertos: $( [ -z "$prs" ] && echo ninguno || { echo; echo "$prs"; })"
  iss=$(gh api "repos/$O/$r/issues?state=open&per_page=100" --jq '.[]|select(.pull_request|not)|"  - [#\(.number)](\(.html_url)) \(.title[:90])"')
  echo "- Issues abiertos: $( [ -z "$iss" ] && echo ninguno || { echo; echo "$iss"; })"
done
} > "$SAL"
echo "Listo: $SAL"
