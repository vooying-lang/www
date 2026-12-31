---
subtitle: Standardbibliothek · Schlüsselwertdaten
---

# Schlüsselwertdaten

`HashMap<K, V>` wird für die Schlüsselwertzuordnung und `HashSet<T>` für Deduplizierungssammlungen verwendet. Generische Parameter geben die Arten von Schlüsseln und Werten an:

```vy
let mut scores = HashMap::<str, i64>::new();
scores.put("compiler", 100);
```

Behandeln Sie beim Lesen der Ergebnisse die Situation, in der der Schlüssel nicht vorhanden ist, basierend auf dem von der Schnittstelle zurückgegebenen `Option<T>`. Gehen Sie nicht davon aus, dass jede Suche erfolgreich sein wird.
