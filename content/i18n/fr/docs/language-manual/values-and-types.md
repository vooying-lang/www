---
subtitle: Manuel de langue · Valeurs, variables et types
---

# Valeurs, variables et types

Utilisez `let` pour nommer la valeur. Le compilateur peut généralement déduire le type, ou il peut écrire le type explicitement :

```vy
let count: i64 = 21;
let doubled = count * 2;
println(doubled);
```

Au stade débutant, apprenez d’abord à connaître ces types courants :

| taper | utiliser | Exemple |
|---|---|---|
| `i64` | Entier signé 64 bits | `42` |
| `f64` | Nombre à virgule flottante 64 bits | `3.14` |
| `bool` | Jugement conditionnel | `true`、`false` |
| `char` | caractère unique | `'v'` |
| `str` | texte | `"hello"` |

Les valeurs numériques de différentes largeurs nécessitent une conversion explicite et le compilateur ne modifiera pas silencieusement la façon dont la valeur est représentée.
