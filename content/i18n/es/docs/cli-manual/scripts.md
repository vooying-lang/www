---
subtitle: Manual de línea de comandos · Ejecución de scripts y parámetros
---

# Ejecución de script y parámetros.

```bash
vyc run task.vy input.txt --verbose
```

Los parámetros después de la ruta del script se leen a través de `args()` y el nombre del script no ingresa en la lista de parámetros. Los parámetros del compilador deben colocarse antes de la ruta del código fuente.

```vy
fn main() {
    println(args());
}
```

Actualmente, se ha implementado la omisión de colas shebang; El archivo desnudo en ejecución implícita, stdin, `vyc run --native` y `eval` en proceso todavía están registrados como planes de acuerdo con `scripting.md` y no se pueden escribir como uso actual.
