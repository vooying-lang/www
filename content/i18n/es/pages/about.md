---
subtitle: Posicionamiento del proyecto, principios de diseño y descripción de marca.
---

# Acerca de Vooying Language

Vooying Language (inglés **vooying-lang**, denominado **vylang**) es un lenguaje de programación de sistemas diseñado de forma independiente. Las implementaciones de lenguajes, los compiladores, los tiempos de ejecución y las cadenas de herramientas evolucionan en torno al mismo objetivo: hacer que la seguridad, el rendimiento y la expresividad dejen de ser una compensación.

## Marca y nombre

- Nombre chino: **Vooying Language**
- Nombre en inglés: **vooying-lang**
- Abreviatura común: **vylang**
- Comando del compilador: `vyc`
- Comando de construcción del proyecto: `vy`
- Extensión de archivo fuente: `.vy`

## principios de diseño

### Seguro es el valor predeterminado

La propiedad, la verificación de préstamos, las referencias no nulas y las expresiones de error explícitas forman la base del lenguaje. Las capacidades de seguridad no son complementos opcionales ni herramientas de análisis complementarias a posteriori.

### Llegue directamente a su lugar de origen.

Desde el análisis léxico y la verificación de tipos hasta el código de máquina y ELF, el proceso de compilación se controla de forma autónoma. El diseño del lenguaje y la generación de código pueden coevolucionar en torno a los mismos objetivos semánticos.

### Límites claros del proyecto

Mantenimiento en capas de especificaciones de lenguaje, compiladores, familias de bibliotecas, tiempos de ejecución y cadenas de herramientas. Las capacidades actuales y las rutas futuras se marcan por separado, sin utilizar lenguaje de marketing para ocultar los límites de implementación.

## Estado actual

El objetivo de implementación completo actual del proyecto es **Linux x86-64**. El compilador está actualmente implementado en Rust y el objetivo a largo plazo es que vylang lo inicie.

## Mantenimiento de contenido

Los documentos de este sitio web están escritos en Markdown y el mantenimiento del contenido se completa modificando los archivos fuente `content/docs` y `content/pages` en el proyecto.
