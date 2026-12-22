---
name: novo-componente
description: Cria um componente React da web ou do painel com pasta kebab-case, styles.ts (tailwind-variants), index.ts, export nomeado e teste pelo que a pessoa vê. Use quando pedirem componente, card, botão, item de lista ou tela nova.
---

# Novo componente

Siga `docs/convencoes-de-codigo.md` (Pastas, Componentes, Estilo, Estado, Acessibilidade e Testes). Antes de criar, procure em `src/components/` e na área se já existe algo parecido para reaproveitar.

## 1. Onde fica

- Usado por uma área só: `src/features/<area>/components/<nome>/`.
- Usado por mais de uma: `src/components/<nome>/`.
- Rota (`src/routes/`) só monta a tela com o que vem de `features/`. Regra não fica na rota.

## 2. Arquivos

```
<nome>/
  index.ts        # export { NomeDoComponente } from './<nome>'
  <nome>.tsx
  styles.ts
```

- Pasta e arquivo em kebab-case, componente em PascalCase, nome em inglês.
- Props tipadas com `type <Nome>Props`. Booleano com `is`, callback com `on`.
- Export nomeado, sem `export default`.
- Dado do servidor vem por `use<Name>Query` de `features/<area>/api/`, nunca `fetch` no componente.
- Estado derivado é calculado na renderização, sem `useEffect` + `useState`.

## 3. Estilo

- `styles.ts` com `tv({ slots, variants })`, slots nomeados pelo papel (`wrapper`, `title`, `action`).
- Só tokens do `@resenhacorp/tokens`. Nada de cor solta (`bg-[#...]`).
- Classe direta no JSX só para ajuste de layout, até 4 classes.
- Respeite o ADR 0071: texto corrido com no mínimo 13 px, sigla e selo com 11 px, `input` com 16 px. Nome longo de time quebra em até duas linhas; contagem acima de 10 mil é compacta ("41 mil").

## 4. Acessibilidade

- Clicável é `<button>` ou `<a>`.
- Ícone sem texto tem `aria-label`; ícone decorativo, `aria-hidden`.
- Campo tem `<label>` ligado.

## 5. Teste

Em `src/features/<area>/__tests__/<nome>.test.tsx`, com Vitest e Testing Library:

- Busque pelo que a pessoa vê: `getByRole`, `getByLabelText`, `getByText`. Sem classe CSS, `data-testid` ou snapshot.
- Um `it` por regra, nome em português: `it('mostra "Sem nota" quando a pessoa ainda não deu nota', ...)`.
- Cubra os estados: vazio, carregando, erro e o pior caso (nome longo, contagem grande).

## 6. Antes do PR

```
pnpm exec biome check
pnpm -r run typecheck
pnpm -r run test:coverage
```

Se o componente aparece numa tela coberta pelo Playwright, use a skill `teste-de-tela`.
