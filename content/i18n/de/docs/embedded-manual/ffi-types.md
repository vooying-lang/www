---
subtitle: Eingebettetes Handbuch · Grenzüberschreitende Typen
---

# Grenzüberschreitende Typen

| Kann crABI eingeben | Es ist keine direkte Eingabe möglich |
|---|---|
| Ganzzahl mit fester Breite, `usize`, `isize` | `str`、`String` |
| `f32`、`f64`、`bool` | `char`, Aufzählung, Tupel |
| `*mut T`、`*const T` | Arrays, Slices, Referenzen, Generika |
| Rekursiv darstellbares `crabi struct` | Nicht-C-darstellbare Aggregate und vy-spezifische Werte |

Der Text muss als Zeiger und mit expliziter Länge ausgedrückt werden, und das Heap-String-Layout von vylang kann nicht als NUL-terminierter C-String behandelt werden.
