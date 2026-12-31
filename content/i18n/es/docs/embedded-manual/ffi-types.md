---
subtitle: Manual incorporado · Tipos transfronterizos
---

# Tipos transfronterizos

| Puede entrar en crABI | No se puede entrar directamente |
|---|---|
| Entero de ancho fijo, `usize`, `isize` | `str`、`String` |
| `f32`、`f64`、`bool` | `char`, enumeración, tupla |
| `*mut T`、`*const T` | Matrices, cortes, referencias, genéricos. |
| `crabi struct` representable recursivamente | Agregados representables que no son C y valores específicos de vy |

El texto debe expresarse como un puntero y una longitud explícita, y el diseño de cadena de montón de vylang no puede tratarse como una cadena C terminada en NUL.
