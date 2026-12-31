---
subtitle: Códigos de error comunes y métodos de solución de problemas
intro: Comprenda el significado de los errores de compilación comunes y encuentre instrucciones de corrección en el código de error, la ubicación del código fuente y la descripción.
points:
  - Lectura de códigos de error y ubicaciones de diagnóstico
  - Solución de problemas de tipos, parámetros y préstamos
  - Identificar los límites actuales de la capacidad de ejecución
---

# Compilar tabla de índice de errores

Los errores de compilación se utilizan para señalar ubicaciones y reglas en el código fuente que deben corregirse. Cuando encuentre un error, primero lea el código de error, la ubicación del código fuente y siga las instrucciones, y luego comience a solucionar el problema desde el primer error.

## Ejecutar comprobaciones estáticas

Después de modificar el programa ejecute:

```bash
vyc check hello.vy
```

La verificación estática encontrará problemas con nombres, tipos, parámetros, propiedad y límites de capacidad antes de ejecutar el programa. Cuando se producen varios errores seguidos, los errores posteriores pueden deberse al primer error.

## Códigos de error comunes

| código de error | posibles razones | Dirección de investigación |
|---|---|---|
| `E0322` | Se utilizó el nombre de tipo numérico unificado obsoleto. | Utilice tipos de ancho fijo como `i64`, `u64`, `f64` en su lugar. |
| `E0316` | El método llamado no es compatible con la matriz o el segmento | Verifique el tipo de receptor, el nombre del método y las interfaces disponibles |
| `E0318` | El tipo no tiene una función asociada correspondiente o los parámetros de llamada no cumplen con los requisitos. | Verifique rutas de tipos, nombres de funciones y argumentos |
| `E0202` | La profundidad de la llamada excede el límite superior seguro | Verifique salidas recursivas, llamadas de bucle y llamadas de tareas profundas |
| `E0344` | La implementación actual no admite el paso de elementos de enumeración directamente a través del canal. | En su lugar, pase resultados escalares o utilice expresiones de datos indirectas. |

El código de error ayuda a localizar la categoría del problema. Las instrucciones específicas y la ubicación del código fuente proporcionadas por el compilador son la base principal para corregir el código.

## tipo no coincidente

Los valores de ancho fijo no se convierten automáticamente entre sí en todas las escenas. Compruebe si la anotación de la variable, el tipo de parámetro y el valor de retorno son consistentes y realice una conversión explícita cuando sea necesario cambiar el ancho.

Las funciones genéricas también deben satisfacer restricciones de rasgo. Si un tipo no se puede pasar a una interfaz genérica, verifique si tiene la implementación requerida por la interfaz.

## Parámetros y llamadas a funciones.

Los problemas comunes con las llamadas a funciones incluyen la falta de parámetros requeridos, el orden incorrecto de los parámetros, la ortografía incorrecta de los argumentos nombrados y las rutas de funciones asociadas incompletas.

Primero verifique la lista de parámetros con la definición de la función y luego confirme si la llamada es una función libre, un método o una función asociada. Cuando se llama con un valor de función, las formas de argumentos disponibles pueden diferir de las de una llamada directa.

## Propiedad y endeudamiento

El enlace original no puede seguir utilizándose después de mover el valor; Los préstamos de sólo lectura y los préstamos variables no pueden entrar en conflicto. Cuando encuentre errores relacionados, puede:

- Acortar el alcance del endeudamiento.
- Ajuste donde ocurre el movimiento.
- Clonar explícitamente cuando se necesiten valores independientes.
- Reorganizar el orden de acceso a los datos.

`mut` solo permite modificaciones vinculantes y no omite las reglas de movimiento o préstamo.

## Limitaciones de capacidad actuales

Algunas sintaxis o formularios de datos solo están disponibles en determinados modos de ejecución. La cobertura puede variar para `vyc check`, `vyc run` y `vyc exe`.

Cuando encuentre un claro rechazo de capacidad, debe ajustar la expresión de datos o el método de ejecución de acuerdo con la descripción del error, no ignorar el error y continuar ejecutando.

Regrese a [Guía de idiomas para principiantes](/docs/beginner/language), o continúe con [Pruebas y validación de aprendizaje](/docs/beginner/testing).
