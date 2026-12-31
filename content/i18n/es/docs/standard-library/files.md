---
subtitle: Biblioteca estándar · Archivos y manejo de fallas
---

# Manejo de archivos y fallas.

Las capacidades de archivo se encuentran en el módulo `fs`. La lectura y la escritura devolverán `Result`, y la persona que llama debe manejar explícitamente el éxito y el fracaso:

```vy
match fs::read("hello.txt") {
    Ok(text) => println(text),
    Err(error) => println(error),
}
```

Las interfaces de archivos y sistemas dependen del entorno del host. Al apuntar a entornos bare metal u otros entornos restringidos, primero debe confirmar si las capacidades correspondientes están disponibles.
