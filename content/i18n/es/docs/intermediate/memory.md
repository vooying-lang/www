---
subtitle: Propiedad, endeudamiento y reciclaje de tercer nivel
intro: La propiedad, la verificación de préstamos y la inferencia de vida forman en conjunto la base de la seguridad de la memoria.
points:
  - Modelo de referencia unificado
  - Liberación anticipada y reciclaje de tercer nivel.
  - Rc, Arco y Arena
---

# Gestión de la memoria

La seguridad de la memoria de vylang está garantizada por una combinación de propiedad, semántica de movimiento, comprobaciones de préstamo, inferencia de región y comprobaciones explícitas de tiempo de ejecución. Las estrategias de reciclaje se pueden seleccionar escenario por escenario, pero las disciplinas de seguridad estáticas siempre son consistentes.

> Base del contenido: `docs/grammar.md` §11, §26, §27, `docs/memory-safety-plan.md` y `docs/capability-matrix.md`. La v2.1 en `docs/gc-tiers.md` pertenece al diseño de destino y este capítulo no lo combina con el comportamiento actual.

## Propiedad, mover y copiar

Los valores no escalares se mueven de forma predeterminada. Una vez transferida la propiedad, el enlace original no puede seguir utilizándose, lo que evita la publicación repetida y el acceso pendiente desde la fuente.

`mut` solo autoriza la modificación vinculante actual y no cambia las reglas de movimiento. Cuando se requieren valores independientes, el comportamiento de copia se define mediante el tipo `clone()`; `Rc<T>.clone()` clona el identificador compartido, no la carga útil de la copia profunda.

La destrucción de valores ordinarios se basa en el último punto de uso. El compilador utiliza el análisis del flujo de datos para determinar dónde ya no se utiliza un valor y programa su publicación en consecuencia.

## Modelos de referencia unificados y de endeudamiento

`&T` expresa préstamos de solo lectura y `&mut T` expresa préstamos variables. La verificación de préstamos analiza la fuente de referencia y el rango válido en el flujo de control para garantizar que la relación de préstamo sea siempre segura.

La mayor parte del código se basa en la inferencia para funcionar. Cuando una referencia ingresa a una estructura, el compilador introduce automáticamente la verificación de región a través de la clasificación de tipos, sin requerir que el usuario active otro interruptor de función; sólo cuando la inferencia no se puede eliminar la ambigüedad, se requiere una anotación mínima de región explícita.

## Tres niveles de reciclaje actuales

| engranaje | Forma actual de trabajar | Escenarios aplicables |
|---|---|---|
| `auto` | Las asignaciones que se ha demostrado que son seguras para ser liberadas anticipadamente se liberan en el último punto de uso y el resto se recolecta mediante recolección de basura. | Modo predeterminado sin preocupaciones |
| `explicit` | Los valores ordinarios se liberan en el último punto de uso y el montón de GC transporta datos compartidos como las familias Rc/Arc y Gc. | Asegúrate de prestar igual atención a la liberación y a la expresión compartida. |
| `off` | Apague el recopilador y los servicios globales de GC, libere los valores ordinarios lo antes posible y reutilice el almacenamiento gratuito. | Comportamiento determinista de recursos versus no-GC |

Seleccionado mediante parámetros de compilación:

```bash
vyc exe --gc=auto app.vy
vyc exe --gc=explicit app.vy
vyc exe --gc=off app.vy
```

La tercera marcha comparte la propiedad y la disciplina de endeudamiento. El archivo `off` rechaza explícitamente la familia de tipos Gc; La semántica de intercambio explícito de Rc/Arc/Weak no es el mismo concepto que la familia Gc.

## Expresión nula de seguridad y fallo.

`Option<T>` se utiliza cuando el valor puede estar ausente y `Result` se utiliza cuando la operación puede fallar. Los riesgos como subíndices, ventanas emergentes vacías, desbordamientos, etc. se manejan mediante comprobaciones estáticas o errores deterministas de tiempo de ejecución y no se presentan como comportamientos indefinidos.

```vy
match values.first() {
    Some(value) => println(value),
    None => println("empty"),
}
```

## Compartir explícitamente con Arena

- `Rc<T>` se utiliza para compartir dominios de un solo subproceso o de una sola ejecución.
- `Arc<T>` se utiliza para compartir entre subprocesos que satisface las restricciones de envío/sincronización.
- La propiedad compartida no proporciona automáticamente mutabilidad compartida; las modificaciones aún requieren protocolos de sincronización o mutabilidad interna explícitos.
- Arena se utiliza para asignaciones zonificadas con un ciclo de vida uniforme y evita que los valores dentro de la zona crucen límites seguros mediante controles de escape.

## Cómo confirmar las capacidades actuales

La cobertura de las capacidades de la memoria varía según el dominio de ejecución. `docs/capability-matrix.md` registra las pruebas de prueba de verificación, intérprete, backend de texto, ELF de producción propia, desnudo y alojado respectivamente; el estado objetivo en la hoja de ruta no puede considerarse directamente como soporte actual.

A continuación, [Comprender el modelo de concurrencia y sus límites de ejecución actuales](/docs/intermediate/concurrency).
