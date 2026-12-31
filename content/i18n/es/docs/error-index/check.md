---
subtitle: Compilar tabla de índice de errores · Ejecutar comprobaciones estáticas
---

# Ejecutar comprobaciones estáticas

Los errores de compilación se utilizan para señalar ubicaciones y reglas en el código fuente que deben corregirse. Cuando encuentre un error, primero lea el código de error, la ubicación del código fuente y siga las instrucciones, y luego comience a solucionar el problema desde el primer error.


Después de modificar el programa ejecute:

```bash
vyc check hello.vy
```

La verificación estática encontrará problemas con nombres, tipos, parámetros, propiedad y límites de capacidad antes de ejecutar el programa. Cuando se producen varios errores seguidos, los errores posteriores pueden deberse al primer error.
