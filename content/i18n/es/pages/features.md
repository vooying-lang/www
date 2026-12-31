# Panorama de características del lenguaje vylang

vylang es un lenguaje de programación **seguro, a nivel de sistema, sin dependencia de terceros y con arranque**: la seguridad es el valor predeterminado, el rendimiento tiene como objetivo cero gastos generales y la corrección puede llevar evidencia y ser revisada.

> La página de propiedad presenta una vista panorámica de la solución de diseño; el ejemplo de código es una representación esquemática del formulario de diseño y los detalles de sintaxis específicos están sujetos al documento de sintaxis oficial.

## Cinco propuestas centrales

- **Seguro por defecto**: la verificación de tipos, la verificación de préstamos, la propiedad y la administración de memoria conllevan conjuntamente límites de seguridad.
- **Rendimiento extremo**: el rendimiento de ejecución, el volumen de productos y el uso de recursos están anclados en la implementación óptima de la misma semántica.
- **Pila completa de desarrollo propio y autosuficiente**: el compilador es de desarrollo propio con todas las canalizaciones, cero dependencias de terceros y el producto no depende de backends ni tiempos de ejecución externos.
- **Demostrable y verificable**: desde tipos refinados hasta certificados de evidencia, la exactitud es portátil y revisable.
- **Sintaxis elegante**: `fn`, `let mut`, `struct`, `enum`, `match`, `impl` forman un modelo mental consistente con semántica de propiedad.

## 21 áreas temáticas

1. lenguaje básico
2. Manejo de errores y devoluciones de múltiples valores.
3. Gestión de la memoria: GC de tres etapas y destrucción determinista
4. Sistemas de tipos: genéricos, rasgos y dyn
5. Tipos refinados y sistemas de prueba
6. Sistema de contrato: acuerdo de cuatro ejes de comportamiento, uso, desempeño y error
7. sistema efector
8. Sistema de verificación y evidencia.
9. Concurrencia, Ejecutores y Paralelismo
10. Vectores SIMD y computación GPU
11. Área temática: Computación científica integrada
12. Metaprogramación: macros, comptime y derivación
13. Paquetes de parámetros y multivalores genéricos.
14. Alta precisión y valores numéricos extendidos.
15. Ingeniería y Organización de Proyectos
16. Biblioteca estándar, ecología e incrustación estática.
17. Capacidades integradas y subyacentes
18. interfaz en varios idiomas
19. Registro de capacidades y arquitectura de seguridad
20. Coherencia de arranque y ejecución
21. Diagnóstico y colaboración con IA
