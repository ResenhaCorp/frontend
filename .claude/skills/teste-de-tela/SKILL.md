---
name: teste-de-tela
description: Escreve ou atualiza teste de tela com Playwright em e2e/, com a API falsa tirada dos exemplos do openapi.yaml e comparação de prints nas telas de pior caso. Use quando pedirem teste de tela, teste e2e, fluxo no navegador ou atualização dos prints de referência.
---

# Teste de tela (Playwright)

Regras no ADR 0075 e em `docs/convencoes-de-codigo.md` (Testes).

## 1. O que vale teste de tela

- Fluxo principal: entrar, resenhar uma partida, palpitar, assinar.
- Tela de pior caso do ADR 0071, com print: nome longo de time, contagem grande, lista vazia, fonte mínima.
- Detalhe de um componente isolado não é teste de tela: vai no Vitest (skill `novo-componente`).

## 2. Onde fica

- `e2e/<fluxo>.spec.ts`, um arquivo por fluxo, nome em inglês e kebab-case.
- Nome do teste em português, descrevendo o que a pessoa faz: `test('resenha uma partida com nota e texto', ...)`.

## 3. API falsa

- No PR, a API é sempre falsa, com `page.route`. Nada chama a homologação.
- As respostas saem dos `example` do `openapi.yaml` do backend. Se a rota não tem exemplo, peça no backend em vez de inventar resposta.
- Para pior caso, parta do exemplo e troque só o campo que interessa (ex.: nome do time com 40 caracteres).

## 4. Interação

- Localize pelo que a pessoa vê: `getByRole`, `getByLabel`, `getByText`. Sem seletor de CSS.
- Sem `waitForTimeout`. Espere pelo que aparece na tela (`expect(...).toBeVisible()`).
- O mesmo teste roda nos quatro projetos (Desktop Chrome, Pixel 7, Desktop Safari, iPhone 15). Não escreva teste só para um.

## 5. Prints

- Use `await expect(page).toHaveScreenshot('<nome>.png')` só nas telas de pior caso.
- Nunca gere nem commite print da sua máquina: ele muda de um sistema para outro.
- Para gerar ou atualizar: ponha a etiqueta `atualizar-prints` no PR, espere o job "Playwright / Gerando os prints" e rode na branch o comando que aparece no resumo do job:

```
gh run download <id> -R ResenhaCorp/frontend -n prints-playwright && tar -xf prints.tar && rm prints.tar
```

- Confira os prints novos no diff do PR antes de pedir revisão. Print que mudou sem motivo é bug.

## 6. Rodar local

```
pnpm exec playwright test
pnpm exec playwright test e2e/<fluxo>.spec.ts --project="Desktop Chrome"
```

Local serve para ver o fluxo funcionando; a comparação de prints só vale no CI.
