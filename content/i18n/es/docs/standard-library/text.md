---
subtitle: Biblioteca estándar · Texto y cadenas
---

# Texto y cadenas

`str` representa una vista de texto inmutable y `String` se utiliza en escenarios donde es necesario crear o modificar texto paso a paso. `String::new()` crea una cadena vacía, `push_str` agrega texto y `len()` devuelve el número de bytes.

Al procesar entradas de usuario, contenido de archivos o datos de red, debe tener en cuenta que la longitud del texto se mide en bytes y no es equivalente a la cantidad de caracteres.
