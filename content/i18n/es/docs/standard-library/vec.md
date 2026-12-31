---
subtitle: Biblioteca estándar · Uso de Vec
---

# Usar vec

`Vec<T>` es adecuado para escenarios que requieren agregar elementos, leer por posición y recorrer secuencialmente:

```vy
let mut values = Vec::<i64>::new();
values.push(10);
values.push(20);
values.push(30);

println(values.len());
```

`len()` devuelve el número de elementos. Puede utilizar `into_iter()` para recorrer. Si necesita conservar el contenedor original, utilice el método de acceso que no consume el contenedor.
