---
subtitle: Manual de Linguagem · Valores, Variáveis e Tipos
---

# Valores, variáveis e tipos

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
