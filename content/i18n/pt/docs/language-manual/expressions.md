---
subtitle: Manual de idiomas · Fazendo seleções com expressões
---

# Faça seleções usando expressões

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
