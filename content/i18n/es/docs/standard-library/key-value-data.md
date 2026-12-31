---
subtitle: Biblioteca estándar · Datos clave-valor
---

# datos de valor clave

`HashMap<K, V>` se utiliza para la asignación de valores clave y `HashSet<T>` se utiliza para recopilaciones de deduplicación. Los parámetros genéricos especifican los tipos de claves y valores:

```vy
let mut scores = HashMap::<str, i64>::new();
scores.put("compiler", 100);
```

Al leer los resultados, maneje la situación en la que la clave no existe según el `Option<T>` devuelto por la interfaz. No asuma que todas las búsquedas tendrán éxito.
