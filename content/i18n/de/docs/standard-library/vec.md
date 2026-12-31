---
subtitle: Standardbibliothek · Mit Vec
---

# Verwenden Sie Vec

`Vec<T>` eignet sich für Szenarien, die das Anhängen von Elementen, das Lesen nach Position und das sequentielle Durchlaufen erfordern:

```vy
let mut values = Vec::<i64>::new();
values.push(10);
values.push(20);
values.push(30);

println(values.len());
```

`len()` gibt die Anzahl der Elemente zurück. Sie können `into_iter()` zum Durchqueren verwenden. Wenn Sie den ursprünglichen Container behalten müssen, verwenden Sie die Zugriffsmethode, die den Container nicht verbraucht.
