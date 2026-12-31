---
subtitle: Manual de Linguagem · Valores Nulos e Falha
---

# Valores nulos e falha

vylang não possui referência anulável. Use `Option<T>` quando o valor não existir, use `Result` quando a operação puder falhar. Por exemplo, depois de ler o primeiro item de uma lista, dois casos podem ser tratados explicitamente:

```vy
match values.first() {
    Some(value) => println(value),
    None => println("empty"),
}
```

Próximo capítulo, [Funções e encerramentos de aprendizagem](/docs/beginner/functions).
