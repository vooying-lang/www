---
subtitle: Tipos recursivos, SIMD, tipos refinados y áreas temáticas
intro: Capacidades de tipo avanzado para modelado de datos, cálculos numéricos y contratos de límites.
points:
  - Tipos de datos recursivos y enumeraciones de carga múltiple
  - Vector de carril SIMD
  - Tipos de refinamiento y áreas temáticas.
---

# tipo avanzado

Además de escalares, estructuras y enumeraciones básicas, vylang también proporciona tipos de datos recursivos, enumeraciones de carga múltiple, vectores de carril SIMD, tipos refinados y campos temáticos. Sirven para modelado de datos, cálculos numéricos y contratos de límites, respectivamente.

> Contenido basado en: `docs/grammar/lang/types-*.md`, `science-domains.md` y `docs/langver.md`.

## Tipos de datos recursivos y Box

La ADT recursiva requiere un nivel explícito de direccionamiento indirecto para romper el diseño infinito. `Box<T>` proporciona un identificador de montón que permite que las enumeraciones recursivas y las estructuras recursivas tengan un tamaño finito.

El compilador verifica la validez de las definiciones recursivas en lugar de desbordarse silenciosamente durante la fase de cálculo del diseño. La enumeración de cargas múltiples maneja la construcción, el diseño y la coincidencia de patrones de etiquetas y múltiples cargas de datos de manera unificada.

## Vector de carril SIMD

Los tipos de vectores de ancho fijo están disponibles a partir de la versión de idioma 0.15:

```vy
let a: f64x4 = [1.0, 2.0, 3.0, 4.0];
let b = a * 2.0;
let lanes = a.to_array();
```

La matriz de tipo cubre `i8/u8/i16/u16/i32/u32/i64/u64/f32/f64` con un ancho total de 64, 128, 256, 512 bits. Las combinaciones de elementos y anchos fuera de la matriz se rechazan explícitamente.

- Cuando los escalares se mezclan con vectores, los escalares se desplazan automáticamente.
- La comparación de vectores produce una máscara fuertemente tipada y no produce bool directamente.
- La máscara se utiliza a través de `all()`, `any()`, `none()` y `blend()`.
- Admite lectura y escritura de carriles, reproducción aleatoria, marcha atrás, reducción y conversión de carril por carril.

El intérprete utiliza la ejecución carril por carril como base semántica. El lado nativo selecciona escalarización, descomposición SSE/AVX o la ruta empaquetada correspondiente según el tipo y las capacidades de destino. La existencia de una determinada ISA no puede considerarse disponible para todos los hosts.

## Tipo de refinamiento

A partir de la versión 0.17 del lenguaje, puede agregar predicados booleanos puros a tipos escalares:

```vy
type Pos = i64 where self > 0;
type Pct = i64 where self in 0..=100;
```

El tipo refinado es el mismo que el diseño del tipo base y no hay costo adicional por ampliarlo hacia el tipo base; al ingresar al dominio refinado, se requieren controles de límites.

La verificación puede ocurrir en la entrada de parámetros, devolución, enlace let, escritura de campos y conversión `as`. La cadena de prueba jerárquica elimina las comprobaciones demostrables y conserva la suposición comprobada cuando no se puede probar.

`#[prove]` requiere que todos los puntos de control dentro de la función sean verificables en el momento de la compilación. Se rechazarán explícitamente los elementos de contenedor, reasignación, crABI y otros formularios no abiertos.

## Área temática

`with mathematics/physics/chemistry` proporciona entrada de dominio para informática temática. Las declaraciones de dominio del sujeto, los registros de DomainOp, las capacidades, las versiones y las alternativas van a la interfaz del paquete y crean la huella digital.

La implementación actual y la planificación de objetivos deben separarse: la simulación de CPU, la biblioteca ordinaria, DomainOp nativo y la ejecución del dispositivo real son estados diferentes y deben juzgarse junto con `docs/capability-matrix.md`.

Siguiente capítulo, [Comprensión de los atributos y las versiones de idiomas](/docs/intermediate/attributes).
