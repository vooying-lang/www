---
subtitle: Parâmetros, parâmetros variados, lambdas finais e valores que podem ser chamados
intro: Parâmetros padrão, argumentos nomeados, varargs de array, lambdas finais e modelos chamáveis unificados.
points:
  - Parâmetros padrão e argumentos nomeados
  - Participação variável no lambda final
  - Captura de fechamento e valores de função
---

# Funções e fechamentos

As funções suportam argumentos padrão, argumentos nomeados, argumentos variados e lambdas finais. Os fechamentos e valores de função são transportados por um modelo de chamada unificado, e os recursos de conveniência de chamada serão eventualmente normalizados para limpar chamadas comuns.

> Conteúdo baseado em: `docs/grammar/lang/functions-parameters.md`, `functions-callable-model.md` e `docs/callable-implementation.md`.

## Parâmetros padrão

Os parâmetros padrão devem ser consecutivos no final:

```vy
fn Button(label: str, width: i64 = 0) -> View
Button("确认")
Button("确认", 100)
```

As expressões padrão são reavaliadas em cada site de chamada, em vez de apenas uma vez quando a função é definida. Incompatibilidades de tipo de parâmetro e parâmetros obrigatórios ausentes são diagnosticados.

## argumentos nomeados

Os parâmetros reais nomeados usam `名称 = 值`, e os parâmetros posicionais ainda estão ocupados a partir da esquerda:

```vy
rect(1, 2, w = 3)
rect(x = 1, y = 2, w = 3)
```

Argumentos explícitos são sempre avaliados na ordem em que o código-fonte é escrito e depois reorganizados por assinatura. Nomes desconhecidos, cobertura duplicada e parâmetros ausentes serão rejeitados.

Funções livres, funções genéricas, métodos herdados/traços e declarações externas suportam argumentos nomeados; valores de funções locais e chamadas de fechamento não carregam nomes de parâmetros e, portanto, não suportam esse recurso.

## Array desugaring parâmetros variáveis

```vy
fn Row(...children: View) -> View
Row(a, b, c)
Row()
```

`children` no lado da definição é um array `[View]` comum, e os parâmetros reais redundantes no lado da chamada serão compactados em arrays. Os parâmetros variáveis devem estar no final e não ter valor padrão. extern não usa esta forma sem açúcar.

O tipo de valor de função retém apenas o formato `fn([T])` fixo e não será empacotado automaticamente novamente quando chamado por meio do valor da função.

## lambda à direita

```vy
Button("确认") { submit(); }
Button("确认") { |ev: Ev| handle(ev) }
```

O fechamento final é mapeado para o último parâmetro. Os blocos que não iniciam com `|` são tratados como fechamentos de parâmetro zero; fechamentos com parâmetros requerem anotação explícita de tipo de parâmetro no caminho de compilação nativo.

O analisador suprime lambdas finais no início de `if`, `while`, `for`, `match` e `with` para evitar confundir o corpo do fluxo de controle com um fechamento.

## Fechamentos e Capturas

Os fechamentos podem capturar o ambiente e os valores de função e fechamentos podem participar de chamadas de ordem superior. O modelo chamável unificado também abrange:

- Capture o layout e a propriedade.
- Protocolo `call` do usuário e ExactlyOnce.
- Suporte faseado para propriedade/emprestado `dyn fn`.
- Linhas de efeito e especializações estáticas de objetos que podem ser chamados.
- O `call` do Future é separado do `poll`.

O intérprete, o back-end de texto e a cobertura ELF desenvolvida internamente desses recursos não são totalmente consistentes. Em particular, alguns caminhos nativos dyn fn ainda serão rejeitados ruidosamente e devem ser julgados em conjunto com `docs/capability-matrix.md`.

Próximo capítulo, [Noções básicas sobre execução, verificação e construção de projetos](/docs/beginner/tooling).
