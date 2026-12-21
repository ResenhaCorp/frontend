# Convenções de código: frontend

Regras do dia a dia da web e do painel (Vite, React, TypeScript, TanStack Router). As
decisões estão nos ADRs 0051, 0075 e 0076.

## Língua

- Código em inglês: arquivos, componentes, funções e tipos. Os tipos da API chegam em inglês,
  gerados do `openapi.yaml`.
- Português só no que a pessoa vê (textos da tela) e no nome dos testes.
- O nome em inglês de cada termo do domínio está no glossário ("Em código:"). Se o termo
  ainda não tiver, este PR define e registra.
- Handlers `onX`, setters `setX`, props `XProps`. Booleanos com `is`, `has` ou `should`.
- Objeto usado como enum: chaves em UPPERCASE e `as const`, com um tipo de mesmo nome. Sem
  `enum`.

## Pastas (Bulletproof React)

```
src/
  routes/                # TanStack Router: só a casca de cada tela
  features/
    <area>/              # prediction, review, match...
      api/               # queries e mutations da área
      components/
      hooks/
      stores/            # zustand, se a área precisar
      utils/
      __tests__/
  components/            # compartilhado entre áreas
  hooks/
  lib/                   # cliente da API, formatação, constantes
```

- Uma área não importa de outra. O que duas áreas usam sobe para `components/`, `hooks/`
  ou `lib/`.
- A rota só monta a tela com o que vem de `features/`. Regra não fica na rota.
- Imports absolutos com `@/`: `import { PredictionCard } from '@/features/prediction/components/prediction-card'`.

## Componentes

- Arquivos e pastas em kebab-case: `prediction-card.tsx`.
- Um componente por arquivo. Um componente com estilo próprio ganha uma pasta:
  `prediction-card/` com `prediction-card.tsx`, `styles.ts` e `index.ts`.
- A divisão é por responsabilidade, não por número de linhas.
- O que tem estado ou efeito vira hook. Transformação de dado vai para `utils/`.
- Exports nomeados, sem `export default`. A exceção são os arquivos de rota que o router exige.
- Sem `any` e sem `!` para calar o compilador.
- Comentário só para explicar o porquê.

## Estilo (Tailwind + tailwind-variants)

Cada componente tem um `styles.ts` com as partes nomeadas pelo papel e as variantes:

```ts
export const styles = tv({
  slots: {
    wrapper: 'rounded-xl bg-surface p-4',
    title: 'text-lg font-bold text-content',
  },
  variants: {
    isLive: { true: { wrapper: 'border-2 border-highlight' } },
  },
})
```

```tsx
const { wrapper, title } = styles({ isLive })
```

- Cor, espaçamento, raio e fonte vêm do preset do `@resenhacorp/tokens`. Nada de cor solta
  (`bg-[#123456]`). Cor nova entra nos tokens com nome de papel.
- Classe direto no JSX só para ajuste pequeno de layout, no máximo 4 classes.

## Estado

- **TanStack Query** para todo dado do servidor. Nomes `use<Name>Query` e
  `use<Name>Mutation`. A mutation atualiza ou invalida as queries que afeta.
- **zustand** para estado do cliente compartilhado e que muda muito.
- **Context** para o que muda pouco: sessão, tema.
- **`useState`** para o estado de uma tela só.
- Cada dado tem um dono só. Estado derivado é calculado na renderização, nunca com
  `useEffect` + `useState`.

## Performance

- Sem `useMemo`, `useCallback` ou `memo` preventivos (o React Compiler está desligado, ADR
  0076). Use só onde houver custo medido no Profiler.
- `key` é o id do domínio, nunca o índice.

## Complexidade

No máximo 10 por função (`noExcessiveCognitiveComplexity` do Biome), como aviso.

## Acessibilidade

- Todo controle tem nome acessível. Ícone sem texto tem `aria-label`, e ícone decorativo,
  `aria-hidden`.
- Clicável é `<button>` ou `<a>`, nunca `<div onClick>`.
- Campo de formulário tem `<label>` ligado.
- Diálogo tem `role="dialog"`, rótulo e foco inicial.
- Texto e contraste seguem o piso do ADR 0071.

## Testes

- Unitário com Vitest em `__tests__/`. O componente é testado pelo que a pessoa vê
  (`getByRole`, `getByLabelText`), sem classe CSS, `data-testid` ou snapshot.
- Telas com Playwright em `e2e/`, com a API falsa tirada do `openapi.yaml`. O print de
  referência só é gerado no CI.
- Nome do teste em português, descrevendo a regra.

## Comandos

```
pnpm exec biome check
pnpm -r run typecheck
pnpm -r run test:coverage
pnpm exec playwright test
```
