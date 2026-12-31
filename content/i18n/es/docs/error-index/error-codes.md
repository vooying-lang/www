---
subtitle: Tabla de índice de errores de compilación · Códigos de error comunes
---

# Códigos de error comunes

| código de error | posibles razones | Dirección de investigación |
|---|---|---|
| `E0322` | Se utilizó el nombre de tipo numérico unificado obsoleto. | Utilice tipos de ancho fijo como `i64`, `u64`, `f64` en su lugar. |
| `E0316` | El método llamado no es compatible con la matriz o el segmento | Verifique el tipo de receptor, el nombre del método y las interfaces disponibles |
| `E0318` | El tipo no tiene una función asociada correspondiente o los parámetros de llamada no cumplen con los requisitos. | Verifique rutas de tipos, nombres de funciones y argumentos |
| `E0202` | La profundidad de la llamada excede el límite superior seguro | Verifique salidas recursivas, llamadas de bucle y llamadas de tareas profundas |
| `E0344` | La implementación actual no admite el paso de elementos de enumeración directamente a través del canal. | En su lugar, pase resultados escalares o utilice expresiones de datos indirectas. |

El código de error ayuda a localizar la categoría del problema. Las instrucciones específicas y la ubicación del código fuente proporcionadas por el compilador son la base principal para corregir el código.
