---
subtitle: Biblioteca estándar · Contenedores comunes
---

# Contenedores comunes

La biblioteca estándar proporciona capacidades comunes de contenedores, procesamiento de texto, matemáticas, archivos y sistemas. El tipo de biblioteca se puede usar directamente y las funciones organizadas por módulo se llaman a través del nombre del módulo, sin escribir `use std` adicional.


| tipo | usar |
|---|---|
| `Vec<T>` | Un conjunto de valores del mismo tipo que pueden crecer |
| `String` | Texto UTF-8 que puede crecer |
| `HashMap<K, V>` | Encuentra el valor correspondiente por clave |
| `HashSet<T>` | Guardar valores únicos |
| `Deque<T>` | Admite secuencias de lectura y escritura desde ambos extremos |

`Option<T>` se usa para valores de expresión que pueden estar ausentes y `Result` se usa para operaciones de expresión que pueden fallar. Al leer un contenedor o archivo, estos casos deben manejarse según el tipo de retorno de la interfaz.
