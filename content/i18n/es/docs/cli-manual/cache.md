---
subtitle: Manual de línea de comandos · Almacenamiento en caché y reproducibilidad
---

# Almacenamiento en caché y reproducibilidad

Las claves de contenido codifican tipos de acciones, identidades de paquetes, objetivos de compilación, datos del compilador, opciones e instantáneas de fuentes/activos en identificadores únicos. El código fuente y los activos estáticos forman una instantánea fija cuando se leen por primera vez para evitar inconsistencias entre el árbol de sintaxis y la huella digital causada por cambios en el disco durante la compilación.

Los objetos de caché tienen versiones de formato y comprobaciones de integridad; Los objetos ilegales o dañados no se pueden utilizar como productos válidos y el comportamiento de reversión se realiza de acuerdo con etapas de caché específicas.

Siguiente paso, [Aprender pruebas y verificación](/docs/beginner/testing).
