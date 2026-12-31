---
subtitle: Sprachhandbuch · Nullwerte und Fehler
---

# Nullwerte und Fehler

vylang hat keine Nullable-Referenz. Verwenden Sie `Option<T>`, wenn der Wert möglicherweise nicht vorhanden ist, und `Result`, wenn der Vorgang möglicherweise fehlschlägt. Nach dem Lesen des ersten Elements einer Liste können beispielsweise zwei Fälle explizit behandelt werden:

```vy
match values.first() {
    Some(value) => println(value),
    None => println("empty"),
}
```

Nächstes Kapitel, [Funktionen und Abschlüsse lernen](/docs/beginner/functions).
