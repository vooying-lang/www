---
subtitle: Sistemas de tipo, correspondência de padrões e valores que podem ser chamados
intro: Além da sintaxe básica, combine genéricos, características, enumerações, fechamentos e recursos de expressão em nível de instrução.
points:
  - Combinando genéricos e características
  - Organize filiais usando correspondência de padrões
  - Compreenda os valores das funções e os limites da capacidade de execução
---

# Guia de idiomas

Este guia é destinado a leitores que já sabem escrever programas básicos, com foco na combinação de expressões, genéricos, características, enumerações e valores que podem ser chamados em estruturas de programas reutilizáveis.

## Organize cálculos com expressões

`if`, `match` e `loop` podem produzir valores. A expressão no final da função torna-se diretamente o valor de retorno, de modo que ramificações e cálculos podem ser escritos na mesma camada:

```vy
fn fib(n: i64) -> i64 {
    if n < 2 { n } else { fib(n - 1) + fib(n - 2) }
}
```

`guard` é adequado para excluir condições que não atendem à entrada da função, para que a lógica principal permaneça clara:

```vy
guard valid(input) else {
    return;
}
```

## Genéricos e restrições de tipo

Os genéricos permitem que a mesma definição se aplique a vários tipos concretos, mantendo as verificações em tempo de compilação:

```vy
fn identity<T>(value: T) -> T { value }

let number = identity::<i64>(42);
let text = identity("vylang");
```

Use características quando precisar expressar capacidades compartilhadas. As restrições genéricas são verificadas durante a instanciação e os tipos que não satisfazem as restrições não podem entrar na função ou estrutura de dados correspondente.

Funções genéricas, estruturas, enumerações e implementações geram instâncias concretas. `dyn Trait` é usado para objetos que precisam ser processados com diferentes implementações em tempo de execução; os cenários aplicáveis e as restrições dos dois métodos são diferentes.

## Processando estruturas de dados com correspondência de padrões

`match` pode desmontar a carga útil de enumeração e os campos de estrutura e reunir o formato dos dados e as ramificações de processamento:

```vy
enum Shape {
    Circle(f64),
    Rect { w: f64, h: f64 },
}

fn area(shape: Shape) -> f64 {
    match shape {
        Shape::Circle(r) => 3.141592 * r * r,
        Shape::Rect { w, h } => w * h,
    }
}
```

`Option<T>` e `Result` são tratados da mesma forma, explicitando informações de ausência e falha no tipo.

## Funções, fechamentos e valores que podem ser chamados

Tanto funções quanto encerramentos podem ser passados por valor. Os fechamentos podem capturar valores em seu ambiente e são adequados para transferir comportamento para interfaces como classificação, passagem ou tarefas assíncronas.

Parâmetros padrão, argumentos nomeados e lambdas finais podem reduzir padrões repetitivos; ao usar esses recursos, você ainda deve manter claros os significados dos parâmetros e capturar relacionamentos.

## Capacidade expressiva em nível de declaração

`for x, i in xs` pode obter elementos e subscritos ao mesmo tempo; tipos com o protocolo `next` também podem participar da iteração. A interpolação de string usa `f"...{expr}..."`.

A gramática pode ser analisada, mas isso não significa que todos os métodos de execução suportem a mesma capacidade. Quando a saída nativa ou outros domínios de execução estiverem envolvidos, a descrição da capacidade atual também deverá ser verificada.

Próximo capítulo, [Um mergulho profundo em genéricos e características](/docs/intermediate/generics). Tipos e módulos comumente usados podem ser encontrados no [Manual da Biblioteca Padrão] independente(/docs/standard-library).
