---
subtitle: Manual de lenguaje · Valores, variables y tipos
---

# Valores, variables y tipos.

Utilice `let` para nombrar el valor. El compilador normalmente puede inferir el tipo o puede escribir el tipo explícitamente:

```vy
let count: i64 = 21;
let doubled = count * 2;
println(doubled);
```

En la etapa principiante, primero conozca estos tipos comunes:

| tipo | usar | Ejemplo |
|---|---|---|
| `i64` | Entero con signo de 64 bits | `42` |
| `f64` | número de coma flotante de 64 bits | `3.14` |
| `bool` | Juicio condicional | `true`、`false` |
| `char` | carácter único | `'v'` |
| `str` | texto | `"hello"` |

Los valores numéricos de diferentes anchos requieren una conversión explícita y el compilador no cambiará silenciosamente la forma en que se representa el valor.
