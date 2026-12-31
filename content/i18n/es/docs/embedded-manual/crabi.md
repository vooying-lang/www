---
subtitle: Manual incorporado · crABI
---

# crABI

crABI, ensamblaje en línea, punteros sin formato y capacidades relacionadas con GPU proporcionan interfaces de bajo nivel, pero no son rutas de escape ilimitadas. Los intérpretes, los backends nativos y los dispositivos reales tienen diferentes alcances de soporte.

> Contenido basado en: `docs/grammar/compiler/ffi-*.md`, `docs/inline-asm.md`, `docs/embedded.md` y `docs/capability-matrix.md`.


`crabi` marca funciones, grupos de declaración y estructuras que cruzan los límites de C, y `extern "C"` es el alias equivalente.

```vy
crabi mod libc {
    fn abs(x: i64) -> i64;
}

crabi fn answer() -> i64 { 42 }
```

`crabi mod` se usa para importar declaraciones, `crabi fn` puede importar o exportar y `crabi struct` usa un diseño compatible con C. El intérprete no admite llamadas transfronterizas, por lo que se deben utilizar rutas de compilación como `vyc asm` o `vyc exe`.
