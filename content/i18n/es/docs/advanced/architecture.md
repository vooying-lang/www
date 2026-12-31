---
subtitle: Arquitectura de compilación de destino y canalización actual
intro: Distinga entre la implementación actual de doble backend, la arquitectura de compilación de destino y el calibre de verificación de arranque.
points:
  - Ruta principal nativa actual
  - Arquitectura de compilación de destino
  - Verificación diferencial y determinismo
---

# Arquitectura del compilador

El compilador de vylang mantiene tanto la implementación actual como la arquitectura de destino: las capacidades actuales se prueban mediante el código fuente, pruebas y matrices de capacidades, y el diseño de destino se utiliza para guiar la evolución posterior. Los dos no pueden reemplazarse mutuamente.

## Ruta principal nativa actual

El proceso de compilación nativo actual se puede resumir como:

```text
source.vy
  → 词法与语法分析
  → 类型与借用检查
  → 优化与资源安全处理
  → 文本汇编后端 / 自产 ELF
```

A continuación, [lea el borrador del estilo de escritura configurable](/docs/advanced/syntax-style).
