# Como criar um novo negócio no AIOX (sem workspace.aioxsquad.ai)

## Passo 1 — Criar a estrutura

```bash
cd workspace/_templates/new-business
chmod +x setup.sh
./setup.sh nome_do_negocio
```

O slug deve ser em `snake_case` — sem espaços, sem acentos.

Exemplo:
```bash
./setup.sh clinica_norte
./setup.sh escola_virtual_xpto
./setup.sh saas_financeiro
```

Isso cria a pasta `workspace/businesses/nome_do_negocio/` com todos os YAMLs prontos para preencher.

---

## Passo 2 — Preencher os YAMLs (ordem recomendada)

Preencha nesta ordem. Cada arquivo depende do anterior.

| Ordem | Arquivo | O que é |
|-------|---------|---------|
| 1 | `company/company-profile.yaml` | DNA do negócio — tudo começa aqui |
| 2 | `company/diagnosis.yaml` | Nível de consciência e dores do mercado |
| 3 | `company/icp.yaml` | Perfil do cliente ideal |
| 4 | `brand/brandbook.yaml` | Identidade de marca |
| 5 | `products/produto_principal/offerbook.yaml` | Oferta e produto |
| 6 | `operations/pricing-strategy.yaml` | Estratégia de preço |
| 7 | `tech/stack.yaml` | Tecnologia atual |
| 8 | `ai/strategy.yaml` | Estratégia de IA |

---

## Passo 3 — Convenções de preenchimento

- `FILL_THIS` → campo obrigatório, preencha antes de usar qualquer squad
- `PENDENTE` → aguarda decisão (pode ativar squads mesmo assim)
- Comentários `#` explicam o que colocar em cada campo — apague depois de preencher

---

## Passo 4 — Renomear a pasta do produto

O template cria uma pasta genérica `produto_principal`. Renomeie para o slug real do produto:

```bash
mv workspace/businesses/nome_negocio/products/produto_principal \
   workspace/businesses/nome_negocio/products/nome_do_produto
```

---

## Passo 5 — Testar com um squad

Com os arquivos de `company/` preenchidos, você já pode ativar qualquer squad.

Exemplo com o squad de ads:
```
@ad-midas
```

O squad vai detectar o negócio automaticamente e carregar o contexto.

---

## O que o workspace.aioxsquad.ai fazia automaticamente

O workspace faz exatamente o que você está fazendo manualmente:
1. Coleta suas respostas via formulário e call
2. Processa com ETL (extração + transformação)
3. Gera esses mesmos YAMLs preenchidos

Preenchendo manualmente, o resultado final é idêntico.

---

## Dúvidas frequentes

**Preciso preencher tudo antes de começar?**
Não. O mínimo são os campos sem `FILL_THIS` em `company/company-profile.yaml` e `company/diagnosis.yaml`.

**E se quiser dois produtos?**
Copie a pasta `products/produto_principal` e renomeie para o segundo produto.

**Como os squads sabem qual negócio usar?**
Pelo slug — o nome da pasta em `workspace/businesses/`. Se houver só um, é selecionado automaticamente.
