#!/bin/bash
# =============================================================================
# AIOX Workspace — Criar novo negócio sem acesso ao workspace.aioxsquad.ai
# =============================================================================
# Uso: ./setup.sh meu_negocio
# Exemplo: ./setup.sh clinica_norte
# =============================================================================

set -e

SLUG="${1}"

if [ -z "$SLUG" ]; then
  echo ""
  echo "Uso: ./setup.sh <slug_do_negocio>"
  echo "Exemplo: ./setup.sh clinica_norte"
  echo ""
  echo "O slug deve ser em snake_case, sem espaços ou acentos."
  exit 1
fi

TEMPLATES_DIR="$(cd "$(dirname "$0")" && pwd)"
TARGET="$(cd "$TEMPLATES_DIR/../../../" && pwd)/workspace/businesses/$SLUG"

if [ -d "$TARGET" ]; then
  echo ""
  echo "ERRO: O negócio '$SLUG' já existe em: $TARGET"
  echo "Escolha outro slug ou apague a pasta manualmente."
  exit 1
fi

echo ""
echo "Criando workspace para: $SLUG"
echo "Destino: $TARGET"
echo ""

# Criar estrutura de pastas
mkdir -p "$TARGET/company"
mkdir -p "$TARGET/brand"
mkdir -p "$TARGET/products/produto_principal"
mkdir -p "$TARGET/operations"
mkdir -p "$TARGET/tech"
mkdir -p "$TARGET/ai"
mkdir -p "$TARGET/evidence"
mkdir -p "$TARGET/etl"
mkdir -p "$TARGET/movement/foundation"

# Copiar templates e substituir o placeholder pelo slug real
for file in "$TEMPLATES_DIR/company/"*.yaml \
            "$TEMPLATES_DIR/brand/"*.yaml \
            "$TEMPLATES_DIR/products/produto_principal/"*.yaml \
            "$TEMPLATES_DIR/operations/"*.yaml \
            "$TEMPLATES_DIR/tech/"*.yaml \
            "$TEMPLATES_DIR/ai/"*.yaml; do

  [ -f "$file" ] || continue

  rel="${file#$TEMPLATES_DIR/}"
  dest="$TARGET/$rel"
  mkdir -p "$(dirname "$dest")"

  # Substitui SLUG_PLACEHOLDER pelo slug real
  sed "s/SLUG_PLACEHOLDER/$SLUG/g" "$file" > "$dest"
done

echo "✓ Estrutura criada com sucesso!"
echo ""
echo "Próximos passos:"
echo "  1. Edite os YAMLs em: $TARGET"
echo "  2. Comece por: company/company-profile.yaml"
echo "  3. Depois: company/diagnosis.yaml e company/icp.yaml"
echo "  4. Depois: brand/brandbook.yaml"
echo "  5. Depois: products/produto_principal/offerbook.yaml"
echo ""
echo "Campos marcados com FILL_THIS precisam ser preenchidos manualmente."
echo "Campos marcados com PENDENTE aguardam decisão do founder."
echo ""
