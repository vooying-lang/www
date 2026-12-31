---
subtitle: Guía de versiones · Derivados
---

# derivado

`#[derive(Clone)]` y las capacidades correspondientes de la familia de copia se implementan mediante síntesis de campo, y la impl escrita a mano siempre tiene prioridad. Los parámetros genéricos obtendrán las restricciones necesarias y si la instancia satisface la Copia se determina de forma recursiva mediante los parámetros reales específicos.

Prohibiciones como `#[derive(!Clone)]` se utilizan para impedir explícitamente la síntesis. El protocolo de derivación tiene comprobaciones de destino, campo y nombre reservado, y ningún nombre puede considerarse derivable.
