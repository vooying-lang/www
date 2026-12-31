---
subtitle: Manual de Idiomas · Valores Nulos y Fallos
---

# Valores nulos y fallo

vylang no tiene ninguna referencia que acepte valores NULL. Utilice `Option<T>` cuando el valor no exista, utilice `Result` cuando la operación pueda fallar. Por ejemplo, después de leer el primer elemento de una lista, se pueden manejar explícitamente dos casos:

```vy
match values.first() {
    Some(value) => println(value),
    None => println("empty"),
}
```

Siguiente capítulo, [Funciones de aprendizaje y cierres](/docs/beginner/functions).
