---
subtitle: Manual incorporado · Punteros sin formato y límites inseguros
---

# Indicadores crudos y límites inseguros

Las desreferencias de puntero sin formato, las operaciones externas parciales, `unchecked`, la verificación fuera de límites y el ajuste de desbordamiento se encuentran entre los límites subyacentes que deben seleccionarse explícitamente.

El código seguro no puede depender de estas trampillas de escape para ocultar problemas de propiedad, alias o ciclo de vida. Los formularios no implementados deben rechazarse en voz alta, en lugar de volver automáticamente a un comportamiento indefinido.
