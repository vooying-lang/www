---
subtitle: Manual de Idiomas · Primer Programa
---

# primer programa

Esta guía está dirigida a lectores nuevos en vylang. Sólo necesita preparar un archivo `.vy` para escribir, ejecutar y comprender su primer programa.


Nuevo `hello.vy`:

```vy
fn main() {
    println("Hello, vylang!");
}
```

`fn` declara una función, `main` es el punto de entrada del programa y `println` envía una línea de texto al terminal. Ejecute el siguiente comando:

```bash
vyc run hello.vy
```

Cuando necesite generar programas nativos, utilice:

```bash
vyc exe hello.vy
```
