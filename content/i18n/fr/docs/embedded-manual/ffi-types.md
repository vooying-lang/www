---
subtitle: Manuel intégré · Types transfrontaliers
---

# Types transfrontaliers

| Peut entrer dans le crABI | Impossible d'entrer directement |
|---|---|
| Entier à largeur fixe, `usize`, `isize` | `str`、`String` |
| `f32`、`f64`、`bool` | `char`, énumération, tuple |
| `*mut T`、`*const T` | Tableaux, tranches, références, génériques |
| `crabi struct` représentable de manière récursive | Agrégats représentables non C et valeurs spécifiques à vy |

Le texte doit être exprimé sous forme de pointeur et d'une longueur explicite, et la disposition de la chaîne de tas de vylang ne peut pas être traitée comme une chaîne C terminée par NUL.
