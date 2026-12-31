---
subtitle: Manual incorporado · Llamadas a convenciones y enlaces
---

# Llamar a convenciones y enlaces

La ABI actual se basa en la convención de llamadas x86-64. Los parámetros de números enteros y de punto flotante utilizan los registros correspondientes respectivamente, y los agregados que exceden la cuota de registros o no cumplen con la clasificación de registros se apilan.

ELF de producción propia puede generar información de enlace dinámico para importar y exportar `crabi fn` para ingresar a la tabla de símbolos dinámicos. Todavía existen límites claros para los trampolines de devolución de llamadas, las referencias de funciones importadas parciales, el punto flotante variado y más formas de vinculación.
