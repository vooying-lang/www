---
subtitle: Biblioteca padrão · Dados de valor-chave
---

# dados de valor-chave

`HashMap<K, V>` é usado para mapeamento de valor-chave e `HashSet<T>` é usado para coleções de desduplicação. Os parâmetros genéricos especificam os tipos de chaves e valores:

```vy
let mut scores = HashMap::<str, i64>::new();
scores.put("compiler", 100);
```

Ao ler os resultados, trate a situação em que a chave não existe com base no `Option<T>` retornado pela interface. Não presuma que todas as pesquisas serão bem-sucedidas.
