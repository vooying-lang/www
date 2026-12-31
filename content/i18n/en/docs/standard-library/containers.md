---
subtitle: Standard library · Common containers
---

# Common containers

The standard library provides common containers, text processing, mathematics, file and system capabilities. The library type can be used directly, and the functions organized by module are called through the module name, without additional writing `use std`.


| type | use |
|---|---|
| `Vec<T>` | A set of values ​​of the same type that can grow |
| `String` | UTF-8 text that can grow |
| `HashMap<K, V>` | Find corresponding value by key |
| `HashSet<T>` | Save unique values |
| `Deque<T>` | Supports reading and writing sequences from both ends |

`Option<T>` is used for expression values ​​that may be absent, and `Result` is used for expression operations that may fail. When reading a container or file, these cases should be handled based on the interface return type.
