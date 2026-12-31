---
subtitle: Manual incorporado · Montaje en línea
---

# ensamblaje en línea

El ensamblado en línea solo toma la ruta de compilación nativa y el intérprete la rechazará explícitamente. Para los dialectos seleccionados `#[asm_syntax(intel)]` y `#[asm_syntax(att)]`, los registros de destino, las restricciones y las operaciones de memoria deben cumplir con los límites de seguridad y ABI correspondientes.

La capacidad de ensamblaje en línea no significa que se admitan todas las instrucciones, todos los objetivos y todos los dominios de ejecución. El formulario específico está sujeto a `docs/inline-asm.md` y pruebas.
