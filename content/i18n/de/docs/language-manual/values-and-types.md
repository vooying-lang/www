---
subtitle: Sprachhandbuch · Werte, Variablen und Typen
---

# Werte, Variablen und Typen

Verwenden Sie `let`, um den Wert zu benennen. Der Compiler kann normalerweise auf den Typ schließen oder ihn explizit schreiben:

```vy
let count: i64 = 21;
let doubled = count * 2;
println(doubled);
```

Lernen Sie im Anfängerstadium zunächst diese gängigen Typen kennen:

| Typ | verwenden | Beispiel |
|---|---|---|
| `i64` | 64-Bit-Ganzzahl mit Vorzeichen | `42` |
| `f64` | 64-Bit-Gleitkommazahl | `3.14` |
| `bool` | Bedingtes Urteil | `true`、`false` |
| `char` | einzelnes Zeichen | `'v'` |
| `str` | Text | `"hello"` |

Numerische Werte unterschiedlicher Breite erfordern eine explizite Konvertierung, und der Compiler ändert die Art und Weise, wie der Wert dargestellt wird, nicht stillschweigend.
