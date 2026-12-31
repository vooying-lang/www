---
subtitle: Comptime, reflexão e macros declarativas
intro: Avaliação, reflexão de tipo, expansão macro e entrada controlada são feitas em tempo de compilação.
points:
  - avaliação de tempo de compilação
  - Declaração e reflexão semântica
  - Macros declarativas e derivação
---

# Tempo de compilação e macros

Os cálculos em tempo de compilação deixam o trabalho determinístico para a fase de construção. vylang reutiliza o interpretador para execução em tempo de compilação e fornece genéricos const, reflexão, macros declarativas e acesso controlado a arquivos em tempo de compilação.

> Conteúdo baseado em: `docs/grammar/lang/compile-comptime.md`, `compile-macros.md`, `docs/comptime-plan.md` e `docs/macros.md`.

## Blocos e expressões Comptime

```vy
fn fib(n: i64) -> i64 {
    if n < 2 { n } else { fib(n - 1) + fib(n - 2) }
}

let answer = comptime { fib(10) };
```

`comptime { ... }` é avaliado em tempo de compilação e o resultado é transformado em uma constante. As posições que exigem um valor em tempo de compilação também aceitam expressões únicas, como `comptime fib(10)`.

Nomes de tempo de execução, asserções com falha, resultados agregados que não podem ser dobrados e orçamento de avaliação excedido podem causar erros de compilação explícitos. O número padrão de etapas de avaliação tem um limite superior para evitar que loops infinitos ou expansão exponencial paralisem o compilador.

## Modelo de avaliação Const

Expressões constantes restritas usam o miniavaliador e os blocos comptime usam o interpretador completo, ambos compartilhando uma tabela de valores const global.

Os inteiros em tempo de compilação são calculados usando campos infinitos e são reduzidos somente quando vinculados ao tipo declarado; ao exceder o campo de representação do tipo de destino, um erro será relatado em vez de ocorrer silenciosamente. Entradas como `embed_file` inserirão a impressão digital de dependência para garantir que as alterações de conteúdo invalidem o cache.

## reflexão

| API | usar |
|---|---|
| `typeInfo(T)` | Tipos de tipo, nomes, campos, variantes e informações de layout disponíveis |
| `fieldsOf(T)` | Nomes e tipos de campos de estrutura |
| `variantsOf(T)` | Variantes de enumeração |
| `semanticTypeInfo(T)` | Informações semânticas como impl, métodos e efeitos após verificação de tipo |

A declaração e a reflexão do layout são usadas no Comptime; a reflexão semântica tem uma porta de estágio independente e as informações iniciais do código-fonte não podem ser usadas para fingir que são fatos semânticos verificados por tipo.

## macro declarativa

`macro` está habilitado a partir da versão 0.8 do idioma:

```text
macro name {
    (matcher) => { transcriber }
}
```

Ligue usando `name!(...)`, `name![...]` ou `name!{...}`. Suporta fragmentos como expressões, tipos, padrões, instruções, identificadores, literais, blocos, caminhos, visibilidade, árvores de token e itens.

A expansão macro é realizada após a síntese do módulo e antes da dobra do tempo de compilação, com um limite superior no número de rodadas de expansão. As ligações comuns produzidas pelo transcritor são renomeadas para sites mistos, reduzindo o risco de captura acidental.

## Macros processuais e derivação

`comptime fn` pode lidar com `syntax::Node` para macros procedurais do tipo fn. `#[derive(T)]` procura `derive_T` por convenção, a derivação semântica expande e verifica novamente os itens gerados após a verificação de tipo.

Macros de atributos, bits de modo, o modelo completo de higiene SyntaxContext e o cache de desenrolamento ainda estão claramente delimitados, e a superfície de design não pode ser considerada como recursos atuais.

Próximo capítulo, [Compreendendo os efeitos algébricos](/docs/advanced/effects).
