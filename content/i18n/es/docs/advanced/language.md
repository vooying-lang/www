---
subtitle: Reglas semánticas, límites de tipos y capacidades de ejecución.
intro: Desde las reglas del código fuente hasta los resultados de la ejecución, analice exhaustivamente el tipo, la propiedad, la versión del idioma y los límites de capacidad.
points:
  - Analizar reglas de código fuente y dominios de ejecución.
  - Comprender los límites de tipo y propiedad
  - Verificar evidencia de competencia actual
---

# guía de idiomas

Esta guía examina las reglas del lenguaje desde la perspectiva de un programa completo: en qué versión de idioma se encuentra el código fuente, cómo los tipos y la propiedad limitan las operaciones y cómo se puede ejecutar un fragmento de código para producir resultados consistentes.

## La versión del idioma es el contrato del código fuente.

La versión del idioma determina las reglas utilizadas en el código fuente. No es el mismo concepto que la versión del paquete y la versión del compilador. Los archivos pueden declarar su propia versión de idioma usando frontmatter:

```vy
--- vy
lang-version = "0.3.0"
---

fn main() {
    println("Hello, vylang!");
}
```

Las declaraciones a nivel de archivo tienen prioridad sobre los valores predeterminados a nivel de paquete en `vy.toml`; la versión predeterminada del compilador se usa cuando no se declara. Al analizar el código entre proyectos, primero debe confirmar las versiones de idioma respectivas y luego determinar si la sintaxis y el comportamiento son consistentes.

## Procedimientos de restricción comunes para escribir, mover y pedir prestado

Los tipos de ancho fijo especifican el rango de representación de valores y las operaciones entre anchos requieren una conversión explícita. Los genéricos están sujetos a una verificación de tipos concretos después de la creación de instancias, y las restricciones de rasgos limitan las implementaciones que se pueden utilizar.

Los valores no escalares se mueven de forma predeterminada. Una vez transferida la propiedad, la encuadernación original no puede seguir utilizándose; `&T` expresa préstamos de solo lectura y `&mut T` expresa préstamos variables. El compilador analiza el origen y el rango válido de referencias y rechaza el código que pueda producir accesos pendientes o préstamos conflictivos.

`mut` sólo está autorizado a modificar la vinculación actual y no cambia las reglas de movimiento. Cuando se requieren valores independientes, el comportamiento de copia se define mediante el tipo `clone()`; La clonación de un identificador compartido no equivale a una copia profunda de los datos que contiene.

## La nula seguridad y el fallo pertenecen a los contratos tipo.

El idioma no tiene referencias que acepten valores NULL. Es posible que el valor de la expresión `Option<T>` esté ausente y que la operación de la expresión `Result` falle. La persona que llama debe manejarlo explícitamente a través de `match`, `?`, etc.

Los riesgos como subíndices, `pop` nulo, desbordamientos, etc. se manejan mediante comprobaciones estáticas o errores deterministas de tiempo de ejecución. Al analizar el comportamiento de la función, estos resultados deben incorporarse a la comprensión de la interfaz junto con los valores de retorno normales.

## La política de reciclaje no cambia las reglas de seguridad

Los tres engranajes de recuperación `auto`, `explicit` y `off` comparten disciplinas de propiedad y endeudamiento. Los bloqueos cambian la forma en que se reciclan los recursos, no desactivan la verificación de tipos y no permiten referencias no válidas.

El archivo `off` desactiva el servicio de recolección de basura y rechaza explícitamente la familia de tipos `Gc`. Al elegir un equipo, es necesario considerar los tipos de datos compartidos, los requisitos deterministas y el entorno de ejecución de destino.

## Verifique las capacidades de ejecución actuales

El mismo código fuente se puede verificar, interpretar o compilar de forma nativa de forma estática. El alcance del soporte para cada método de implementación debe confirmarse mediante evidencia de capacidades reales, y las capacidades planificadas no pueden considerarse comportamientos actuales.

```bash
vyc check app.vy
vyc run app.vy
vyc exe app.vy
```

Cuando encuentre diferencias entre los métodos de ejecución, primero limite el alcance del código fuente y luego verifique la versión del idioma, el tipo y las reglas de préstamo, el nivel de reciclaje y la descripción de la capacidad actual.

El siguiente capítulo, [Tiempo de compilación en profundidad y macros] (/docs/advanced/comptime); También puede continuar con [Comprender la arquitectura del compilador] (/docs/advanced/architecture).
