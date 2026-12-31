---
subtitle: Manual incorporado · Tipos transfronteiriços
---

# Tipos transfronteiriços

| Pode entrar no crABI | Não é possível entrar diretamente |
|---|---|
| Inteiro de largura fixa, `usize`, `isize` | `str`、`String` |
| `f32`、`f64`、`bool` | `char`, enumeração, tupla |
| `*mut T`、`*const T` | Matrizes, fatias, referências, genéricos |
| `crabi struct` recursivamente representável | Agregados não representáveis em C e valores específicos de vy |

O texto precisa ser expresso como um ponteiro e um comprimento explícito, e o layout da string heap de vylang não pode ser tratado como uma string C terminada em NUL.
