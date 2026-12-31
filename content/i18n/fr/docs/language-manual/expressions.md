---
subtitle: Manuel de langue · Faire des sélections avec des expressions
---

# Effectuer des sélections à l'aide d'expressions

`if` peut non seulement contrôler les branches d'exécution, mais aussi générer directement une valeur. Une expression sans point-virgule à la fin d'une fonction renvoie le résultat :

```vy
fn absolute(value: i64) -> i64 {
    if value < 0 { -value } else { value }
}

fn main() {
    println(absolute(-42));
}
```

Ce programme génère `42`. `-> i64` signifie que la fonction renvoie une valeur `i64`.
