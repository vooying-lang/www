---
subtitle: Primeiros procedimentos, expressões e tipos básicos
intro: Comece com o primeiro programa e entenda entradas de arquivo, expressões, tipos de largura fixa e correspondência básica de padrões.
points:
  - Escreva e execute seu primeiro programa
  - Usando expressões e tipos básicos
  - Noções básicas sobre enumerações, valores nulos e falhas
---

# Guia de idiomas

Este guia é destinado a leitores que são novos no vylang. Você só precisa preparar um arquivo `.vy` para escrever, executar e compreender seu primeiro programa.

## primeiro programa

Novo `hello.vy`:

```vy
fn main() {
    println("Hello, vylang!");
}
```

`fn` declara uma função, `main` é o ponto de entrada do programa e `println` envia uma linha de texto para o terminal. Execute o seguinte comando:

```bash
vyc run hello.vy
```

Quando precisar gerar programas nativos, use:

```bash
vyc exe hello.vy
```

## Valores, variáveis e tipos

Use `let` para nomear o valor. O compilador geralmente pode inferir o tipo ou pode escrevê-lo explicitamente:

```vy
let count: i64 = 21;
let doubled = count * 2;
println(doubled);
```

Na fase iniciante, primeiro conheça estes tipos comuns:

| tipo | usar | Exemplo |
|---|---|---|
| `i64` | Inteiro assinado de 64 bits | `42` |
| `f64` | Número de ponto flutuante de 64 bits | `3.14` |
| `bool` | Julgamento condicional | `true`、`false` |
| `char` | caractere único | `'v'` |
| `str` | texto | `"hello"` |

Valores numéricos de larguras diferentes requerem conversão explícita e o compilador não alterará silenciosamente a forma como o valor é representado.

## Faça seleções usando expressões

`if` pode não apenas controlar ramificações de execução, mas também gerar um valor diretamente. Uma expressão sem ponto e vírgula no final de uma função retorna o resultado:

```vy
fn absolute(value: i64) -> i64 {
    if value < 0 { -value } else { value }
}

fn main() {
    println(absolute(-42));
}
```

Este programa gera `42`. `-> i64` significa que a função retorna um valor `i64`.

## Use enumerações para expressar diferentes situações

As enumerações colocam um conjunto explícito de possibilidades no mesmo tipo e `match` as trata separadamente:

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

`match` verifica se todas as situações têm um destino e são adequadas para descrever forma, estado e resultado.

## Valores nulos e falha

vylang não possui referência anulável. Use `Option<T>` quando o valor não existir, use `Result` quando a operação puder falhar. Por exemplo, depois de ler o primeiro item de uma lista, dois casos podem ser tratados explicitamente:

```vy
match values.first() {
    Some(value) => println(value),
    None => println("empty"),
}
```

Próximo capítulo, [Funções e encerramentos de aprendizagem](/docs/beginner/functions).
