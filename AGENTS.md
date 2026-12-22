# AGENTS.md

Orientação para agentes de IA (e pessoas) neste repositório. As regras gerais estão no
[CONTRIBUTING da organização](https://github.com/ResenhaCorp/.github/blob/main/CONTRIBUTING.md).

## Stack

- Web responsiva e painel com Vite, React, TypeScript e TanStack Router; publica `@resenhacorp/tokens` e `@resenhacorp/api`.
- pnpm. Lint e formatação: `pnpm exec biome check`. Tipos: `pnpm -r run typecheck`. Testes: `pnpm -r run test:coverage`.
- Unitário com Vitest em `__tests__/`; telas com Playwright em `e2e/`, com a API falsa tirada do `openapi.yaml`.
- Print de referência do Playwright só é gerado no CI (Linux); nunca commitar print tirado na máquina.

## Regras

- Branch curta a partir da `develop`; PR para a `develop`. Nunca push direto na `develop` nem na `main`.
- Commits e título do PR em Conventional Commits, português, infinitivo: `feat(palpite): calcular pontos`.
- Código em inglês (nomes, arquivos, campos da API); português só no texto para o usuário e no nome dos testes.
- Siga o `docs/convencoes-de-codigo.md` deste repositório.
- Rodar lint, tipos, build e testes antes de abrir o PR. O SonarQube exige 80% de cobertura no código novo.
- Nenhum segredo no repositório, nem em exemplo ou teste.

## Nunca

- Ler `.env`, chave, token ou qualquer segredo, nem para conferir. Se precisar de um valor, pergunte.
- Rodar teste ou script contra a homologação ou a produção. Teste usa API falsa e banco local.
- Aprovar PR, fazer merge ou criar tag `v*` (a tag publica em produção).
- Commitar ou fazer push sem a pessoa pedir.
- Afrouxar, pular ou apagar teste para o CI passar. Desligar ou pular hooks e checks.
- Criar regra de negócio que não está na issue, no glossário ou num ADR. Pergunte antes.

## Datasets

- Mudança em `datasets/` ou num `esperado.json` precisa ser avisada na descrição do PR e
  levar a label `datasets`: exige 2 aprovações humanas.
