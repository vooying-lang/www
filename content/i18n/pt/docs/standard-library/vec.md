---
subtitle: Biblioteca Padrão · Usando Vec
---

# Usar Vec

`Vec<T>` é adequado para cenários que requerem acréscimo de elementos, leitura por posição e deslocamento sequencial:

```vy
let mut values = Vec::<i64>::new();
values.push(10);
values.push(20);
values.push(30);

println(values.len());
```

`len()` retorna o número de elementos. Você pode usar `into_iter()` para travessia. Se precisar reter o contêiner original, use o método de acesso que não consome o contêiner.
