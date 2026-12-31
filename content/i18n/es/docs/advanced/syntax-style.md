---
subtitle: Borrador de diseño experimental · Aún no implementado
intro: Estudie la forma de escritura del código fuente seleccionada por la configuración del proyecto, manteniendo al mismo tiempo la sintaxis estándar, la semántica única y cero sobrecarga de tiempo de ejecución adicional.
points:
  - Palabras clave, nombres de tipos y alias de operadores
  - Declaraciones, bucles y formularios candidatos de diseño
  - Macros, paquetes cruzados y límites de diagnóstico
label: EXPERIMENTAL DRAFT
---

# Estilo de escritura configurable

> **Borrador de diseño experimental · Aún no implementado. ** Este artículo organiza las capacidades candidatas y los límites del diseño sin cambiar la sintaxis actual de vy ni el comportamiento de compilación. Las claves de configuración, los fragmentos de configuración y los métodos de escritura alternativos de este artículo son ejemplos de diseño y actualmente no serán aceptados por `vyc`.

## Descripción general de las funciones

La investigación sobre estilos de escritura configurables tiene como objetivo permitir que los proyectos elijan una forma de escritura de código fuente que sea más adecuada para el equipo o la comunidad sin cambiar la semántica del programa. Solo cambia la expresión del código fuente y no le otorga a vy acceso a los tipos, la evaluación o las reglas de tiempo de ejecución de otros lenguajes.

El borrador contiene seis categorías de capacidades candidatas:

- Ortografía adicional para palabras clave, nombres de tipos integrados y operadores existentes.
- Símbolos alternativos para posiciones específicas, como parámetros, valores de retorno y cuerpos de funciones.
- Función de tipo de retorno con prefijo y expresión de tres etapas `for`.
- Bloques de punto y coma y sangría opcionales.
- Restricciones combinadas con macros, compilaciones entre paquetes, diagnósticos y herramientas de formato.
- Diagnóstico claro de conflictos, ambigüedades y combinaciones no sustentadas.

### principios básicos

1. **No hay ningún cambio de forma predeterminada**: cuando la configuración no está habilitada, las palabras clave, punto y coma, llaves, macros, diagnósticos y código generado existentes permanecen intactos.
2. **Los métodos de escritura estándar siempre están disponibles**: la dirección predeterminada solo agrega métodos de escritura, y el código fuente, las macros y las herramientas de generación de código existentes siempre tienen una base gramatical común.
3. **La semántica sigue siendo única**: la propiedad, la verificación de préstamos, los tipos, los desbordamientos, las convenciones de llamada, el flujo de control y el orden de evaluación no cambian con el estilo de escritura.
4. **Aislamiento entre proyectos**: la configuración solo afecta el paquete actual, las dependencias y las personas que llaman no son obligatorias y las interfaces públicas usan nombres estándar de forma predeterminada.
5. **Las ambigüedades no deben resolverse en silencio**: las duplicaciones, los conflictos, los análisis legales múltiples y las combinaciones no admitidas deberían generar errores importantes.
6. **Sobrecarga de tiempo de ejecución cero**: las diferencias de escritura se eliminan en el momento de la compilación y no se introducen búsquedas en la tabla de tiempo de ejecución, distribución sintáctica ni objetos auxiliares.

## Configurar modelo

### Configuración a nivel de proyecto

El borrador sólo considera la configuración en la raíz del paquete `vy.toml`. La configuración se envía con el código fuente y todos los destinos del paquete comparten el mismo conjunto de reglas; el paquete dependiente no hereda la configuración de la persona que llama y el paquete dependiente no obligará a la persona que llama a cambiar el método de escritura.

La primera versión no abre la cobertura a nivel de archivos ni lee vocabularios privados en directorios de usuarios. Esto evita prioridades poco claras causadas por la combinación de múltiples capas de configuraciones y garantiza resultados consistentes para el mismo proyecto en diferentes máquinas.

El siguiente es un ejemplo conceptual completo, **solo utilizado para ilustrar la estructura del diseño**:

```toml
[syntax]
profile-version = 1
compatibility = "extend"

[syntax.aliases]
fn = ["func", "函数"]
i64 = ["long", "int64"]
"==" = "等于"

[syntax.roles]
parameter_type_separator = [":", "<-"]
fn_decl_return_separator = ["->", ":"]
function_body_open = ["{", "["]
function_body_close = ["}", "]"]

[syntax.forms]
function = ["standard", "prefix-return"]
for = ["standard", "three-clause"]

[syntax.layout]
optional_semicolons = true
significant_indentation = true
block_introducer = ":"
```

Las claves de configuración desconocidas, los tipos de errores, las posiciones de símbolos desconocidas y las combinaciones no admitidas deben informarse como errores y no pueden ignorarse silenciosamente como los metadatos normales. La versión de la estructura de configuración y la versión del idioma se administran por separado para evitar confundir las actualizaciones del formato de configuración con las actualizaciones de la capacidad del idioma.

### Extensión primero

La dirección predeterminada es la extensión: los métodos de escritura estándar `fn`, `i64`, `->`, `{}` y otros seguirán siendo válidos y solo se agregarán formularios adicionales a la configuración. De esta manera, la biblioteca estándar, los artefactos macro y las herramientas de generación de código siempre pueden generar sintaxis vy estándar.

Las sustituciones con pérdida que pueden invalidar la escritura estándar no son parte de la dirección predeterminada y solo están reservadas como asuntos de revisión de seguimiento independiente. Consulte los límites del alcance al final del artículo para obtener más detalles.

## Palabras clave, nombres de tipos y alias de operadores

### alias de palabra clave

Configuración del concepto:

```toml
[syntax.aliases]
fn = "函数"
let = "令"
if = "如果"
else = "否则"
return = "返回"
```

Métodos de redacción de candidatos correspondientes:

```vy
函数 相加(a: i64, b: i64) -> i64 {
    如果 a > b {
        返回 a;
    } 否则 {
        返回 b;
    }
}
```

En modo extendido, los estándares `fn`, `let`, `if`, etc. siguen siendo válidos. El alias solo tiene efecto en la ubicación del código fuente correspondiente y no afecta cadenas, comentarios ni texto del documento.

El borrador no permite cadenas de alias, definiciones circulares, múltiples objetivos con el mismo nombre y conflictos no registrados. Las palabras reservadas que aún no han adquirido semántica no pueden adquirir capacidades de antemano mediante alias.

### Alias de nombres de tipos integrados

Configuración del concepto:

```toml
[syntax.aliases]
i64 = "long"
i8 = "int8"
```

Métodos de redacción de los candidatos:

```vy
fn add(a: long, b: long) -> long {
    a + b
}
```

Entre ellos, `long` siempre es equivalente al `i64` de ancho fijo y no hereda el ancho `long` dependiente de la plataforma en lenguaje C, ni introduce conversión implícita ni comportamiento de desbordamiento diferente.

Los alias de nombres de tipo solo tienen efecto en las posiciones de tipo. Cuando una variable, campo o función se denomina `long`, no debe reescribirse como `i64`. Si una declaración de módulo, importación o expansión de macro produce un tipo real con el mismo nombre, se debe informar un conflicto y no se puede establecer una precedencia oculta.

Los alias no son declaraciones de nuevos tipos, no se exportan ni importan y no ingresan a interfaces públicas, nombres de símbolos ni convenciones de llamada. Las interfaces y los diagnósticos vistos por otros paquetes todavía usan `i64`.

### Alias de operadores existentes

Configuración del concepto:

```toml
[syntax.aliases]
"+" = "加"
"==" = "等于"
```

Métodos de redacción de los candidatos:

```vy
a 加 b
a 等于 b
```

Todavía representan `a + b` y `a == b` respectivamente, y la precedencia, la asociatividad, las reglas de cortocircuito y la semántica de evaluación permanecen sin cambios.

Esto no es equivalente a una llamada a una función intermedia con nombre. La resolución de nombres de funciones, la sobrecarga, la transferencia de parámetros y los tipos de retorno no son simples alias. La primera versión no permite tales capacidades ni permite a los usuarios personalizar la prioridad de los operadores numéricos.

## Símbolos de contexto y delimitadores.

### explicado por la posición gramatical

Los símbolos de reemplazo deben limitarse a ubicaciones específicas y el reemplazo de texto global no se puede realizar en todo el código fuente. Por ejemplo, el borrador analiza los delimitadores de tipo de parámetro, los delimitadores de retorno de declaración de función y los delimitadores de cuerpo de función, respectivamente:

```toml
[syntax.roles]
parameter_type_separator = [":", "<-"]
fn_decl_return_separator = ["->", ":"]
function_body_open = ["{", "["]
function_body_close = ["}", "]"]
```

Formulario de candidato correspondiente:

```vy
func add(i<-int8): i8 [
    i
]
```

Su significado objetivo es equivalente a:

```vy
fn add(i: i8) -> i8 {
    i
}
```

Aquí `<-` solo desempeña el papel de separación en la posición del tipo de parámetro, el `:` con signo solo desempeña el papel de separación en el retorno de la función y `[]` solo desempeña el papel de delimitación en la posición del cuerpo de la función. Las matrices, índices, campos de estructura, tipos de funciones y cierres no deben cambiarse accidentalmente mediante una configuración no relacionada.

Los símbolos de retorno en declaraciones de funciones, tipos de funciones, cierres y firmas de interfaces externas deben registrarse por separado. El hecho de que una ubicación acepte un símbolo alternativo no significa que otras ubicaciones lo acepten automáticamente.

### Conflictos y límites léxicos

Los símbolos personalizados se procesan según la coincidencia más larga determinada y `::` no se puede dividir en dos `:`. Las cadenas, caracteres, comentarios y texto del documento no se incluyen en el reemplazo.

Si existen múltiples interpretaciones legales de la misma entrada en un lugar determinado, se debe indicar la ubicación y los significados alternativos. La semántica no se puede determinar silenciosamente mediante "primero la matriz", "primero el bloque", "la última configuración entra en vigor" o el orden de los intentos de análisis.

## Formulario de declaración de función alternativa

El borrador estudia la forma funcional de los tipos de devolución antepuestos. Configuración del concepto:

```toml
[syntax.aliases]
i64 = "long"

[syntax.forms]
function = ["standard", "prefix-return"]
```

Métodos de redacción de los candidatos:

```vy
long add(a: long, b: long) {
    a + b
}
```

Forma estándar equivalente:

```vy
fn add(a: i64, b: i64) -> i64 {
    a + b
}
```

El primer `long` representa el tipo de retorno, no un nombre de función o un identificador normal. Ambos formularios deben expresar conjuntamente nombres, genéricos, parámetros, tipos de retorno, restricciones y cuerpos de funciones, y estar sujetos a la misma verificación de tipos.

El primer alcance del estudio solo considera funciones libres, tipos de retorno explícitos, parámetros ordinarios y cuerpos de funciones arriostrados. Las funciones asincrónicas, las interfaces externas, los métodos de rasgo/impl, los genéricos complejos y los cuerpos de funciones con sangría deben evaluarse individualmente y no se incluyen automáticamente. Las funciones sin un valor de retorno aún pueden usar el formulario estándar `fn` sin introducir las reglas `void` de otros lenguajes.

## formulario de tres partes para

Configuración del concepto:

```toml
[syntax.forms]
for = ["standard", "three-clause"]
```

Métodos de redacción de los candidatos:

```vy
for (i = 0; i < 10; i++) {
    println(i);
}
```

### Semántica de sugerencias

1. `i = 0` crea un nuevo enlace de variable dentro del alcance del bucle y la inicialización solo se realiza una vez.
2. Las variables del bucle sólo son visibles dentro del bucle; Las fijaciones exteriores con el mismo nombre se oscurecen durante el bucle.
3. La condición se juzga primero en cada iteración y el resultado de la condición debe ser `bool`.
4. Una vez que el cuerpo del bucle finaliza normalmente, se ejecuta el paso y luego se ingresa el siguiente juicio de condición.
5. Esta capa `continue` primero finaliza el cuerpo del bucle actual y ejecuta el paso, y luego determina la siguiente condición.
6. Esta capa `break` sale directamente sin pisar.
7. La modificación de `i` en el cuerpo del bucle afectará las condiciones y pasos posteriores.
8. El desbordamiento de pasos sigue las reglas de verificación de vy y no hereda el comportamiento indefinido de C.

`return`, los bucles anidados y la limpieza de recursos también deben mantener un orden explícito. Los valores locales de cada ronda del cuerpo del bucle se borran antes de avanzar y el alcance del bucle se borra al salir; ningún camino puede filtrarse ni limpiarse repetidamente.

No puedes simplemente reescribir el `for` de tres etapas en un `while` normal con el paso al final del cuerpo del bucle, porque `continue` se saltará el paso. No siempre se puede reescribir como una iteración de rango, porque el cuerpo del bucle puede modificar la variable de control.

`i++` es solo una abreviatura candidata para `i += 1` en las posiciones de paso del bucle y el resultado de la expresión se descarta. Por lo tanto, no se convierte en un operador sufijo global y los dos puntos y coma entre paréntesis siempre siguen siendo separadores de cláusulas.

La primera edición no considera cláusulas omitidas, múltiples inicializaciones, múltiples pasos o declaraciones complejas.

## Punto y coma opcional

El objetivo de los puntos y coma opcionales es aceptar nuevas líneas significativas, no complementar automáticamente puntos y coma arbitrarios.

Formulario de candidato:

```vy
fn add(a: i64, b: i64) -> i64 {
    let x = a
    let y = b
    x + y
}
```

El proyecto de reglas incluye:

- Dentro de `()`, en las listas de expresiones y parámetros, las nuevas líneas continúan de forma predeterminada.
- Dentro de `[]`, en posiciones como matrices e índices, los saltos de línea continúan de forma predeterminada.
- Dentro del bloque de declaración `{}`, una nueva línea después de la declaración completa puede terminar la declaración.
- Los formularios incompletos, como operadores, comas y puntos, deben continuar en una nueva línea.
- Una nueva línea termina una declaración sólo si la gramática permite el final de una declaración completa.
- Los puntos y coma siempre se pueden escribir explícitamente, para usarlos con varias declaraciones en una línea o para una desambiguación activa.
- El salto de línea directamente después de `return` significa que no se devuelve ninguna expresión; Se requieren paréntesis u otras formas explícitas de continuación de línea para devolver la siguiente línea de expresión.
- Solicite punto y coma o paréntesis cuando no esté seguro y brinde un diagnóstico.

Los campos de estructura, el contenido de macros y otras ubicaciones con reglas de diseño especiales no aplican directamente las reglas de bloque de instrucciones ordinarias. No se puede omitir el punto y coma en la cláusula del `for` de tres párrafos.

## bloque de sangría

El borrador del estudio expresa bloques de declaraciones con dos puntos, nuevas líneas y sangría, manteniendo la forma de llave:

```vy
fn log(message: str):
    println(message)
```

Los tipos de retorno y los descriptores de bloque se pueden distinguir por posición:

```vy
fn add(a: i64, b: i64) : i64:
    a + b
```

Los primeros dos puntos van seguidos del tipo y desempeñan la función de separación de retorno; los segundos dos puntos van seguidos de saltos de línea y sangrías y desempeñan el papel de guía de bloques. Los dos puntos después de la firma en `fn log(message: str):` se ajustan directamente, indicando así el inicio del bloque y no un tipo de retorno faltante.

### Reglas de seguridad de sangría

- La reversión debe alcanzar un nivel de ancestro existente.
- Se debe diagnosticar la combinación de tabulaciones con espacios, caracteres de control invisibles y caracteres de control bidireccionales.
- Las líneas en blanco y las líneas de comentarios puros no cambian el nivel de sangría.
- `else` debe coincidir con el nivel correspondiente a `if`.
- Las ubicaciones gramaticales para las que aún no se admite el diseño deben rechazarse explícitamente.
- Los bloques vacíos con sangría son ilegales; Las funciones vacías continúan usando la forma de llave estándar, como `fn noop() {}`.

El borrador no introduce `pass`. La política de estilo de la herramienta de formato puede regir si se le permite mezclar llaves y sangrías en el mismo archivo, pero las llaves estándar siempre se pueden analizar.

## Compatibilidad de macros, paquetes cruzados y herramientas

Se pueden elegir diferentes estilos de escritura para diferentes paquetes. La configuración del definidor de macros y la persona que llama debe mantener límites separados y no puede depender de una tabla de alias de variables globales.

En modo extendido, las macros y herramientas siempre pueden generar sintaxis vy estándar. Todas las entradas que convierten el texto nuevamente en sintaxis deben configurarse explícitamente y no pueden leer el estado global implícito de la máquina.

Si una macro no puede capturar, expandir, analizar o diagnosticar correctamente una determinada forma alternativa, se debe informar explícitamente un error al configurarla o llamarla. No puede dejar pasar primero el código fuente ordinario y luego analizar silenciosamente el error en la macro.

La documentación de paquetes públicos, las interfaces entre paquetes y los diagnósticos utilizan nombres completos de forma predeterminada. Las herramientas de formato y migración deben preservar la ortografía original, la ubicación del código fuente y la información de diseño, y admitir la conversión explícita entre estilos de proyecto y formularios estándar.

## Diagnóstico, almacenamiento en caché y seguridad.

### Principios de diagnóstico

- El error de configuración apunta a la clave y el valor específicos de `vy.toml`.
- Los errores de análisis indican tanto la notación estándar como la notación aceptada por la configuración actual.
- Los errores en las funciones de sustitución, los bucles y los diseños apuntan a los fragmentos que el usuario realmente escribió.
- La verdadera ambigüedad enumera los significados candidatos y no selecciona prioridades en silencio.
- Evite errores en cascada, fallas o bucles infinitos cuando no se puede determinar la forma.

### Construcción reproducible

El contenido de la configuración y su versión de formato deben incluirse en la identidad de caché relevante. Simplemente ajustar el orden de las claves, los espacios en blanco o los comentarios no debería cambiar la identidad de la configuración; Los cambios de configuración semántica reales deben invalidar el caché asociado.

Después de que falla el análisis de la configuración, no puede continuar usando el producto de configuración anterior. Las interfaces públicas, los símbolos y las convenciones de llamada utilizan identidades estándar y no cambian cuando un paquete adopta un alias.

### Unicode y restricciones de recursos

Los alias requieren reglas explícitas de normalización Unicode y rechazan caracteres de control bidireccionales, caracteres invisibles de ancho cero y otros caracteres de control engañosos. La configuración no debe contener código ejecutable, consultas de entorno implícitas ni acceso a la red.

La ruta predeterminada debería mantener los costos de procesamiento existentes. Una vez habilitada la configuración, el borrador requiere coincidencias deterministas, anticipación limitada y límites de recursos claros, y no utiliza duplicación de código fuente, reemplazo regular, seguimiento ilimitado ni escaneo repetido del código fuente completo.

## límite de rango

El diseño de la primera versión no promete las siguientes capacidades:

- Anulación de la configuración a nivel de archivo.
- Reemplazo `[]` para cualquier bloque de declaraciones.
- Cualquier gramática, cualquier reordenamiento de las partes de la declaración o cualquier precedencia de operadores.
- El formulario de retorno antepuesto de todos los métodos de interfaz externa asincrónica, de rasgo/impl.
- Cláusulas opcionales y múltiples expresiones para el `for` de tres párrafos.
- Mundial `++`/`--`.
- Llamada a función intermedia con nombre.
- Soporte completo de cartera para cualquier forma alternativa y todas las combinaciones de diseños, macros y herramientas.

Las combinaciones que no se enumeran explícitamente deben tratarse como no admitidas en lugar de dejarse a las conjeturas del compilador.

### Revisión independiente de reemplazos con pérdidas

El reemplazo con pérdida puede invalidar la escritura estándar en el paquete actual. Por ejemplo, intercambiar los significados de `:` y `<-` afectará el código fuente existente y los productos macro, por lo que no pertenece a la dirección de expansión predeterminada.

Si se vuelve a evaluar en el futuro, el mapeo debe actuar sobre el símbolo original simultáneamente y no puede producir resultados en cascada a través de múltiples rondas de reemplazo de texto; también debe proporcionar un canal de generación de sintaxis estándar claro y garantizar que la configuración no se propague a dependencias o llamantes. Sólo después de que el modelo de expansión se haya estabilizado será necesario discutir si se debe continuar en esta dirección.

## Secuencia de investigación de seguimiento

El borrador propone proceder en etapas, y cada paso requiere una revisión por separado:

1. **Verificación de configuración y ruta predeterminada**: Congele la estructura de configuración, los roles y las reglas de compatibilidad para garantizar que no se modifiquen por completo cuando no estén habilitados.
2. **Alias básicos**: palabras clave de estudio, nombres de tipos integrados y alias de operadores existentes.
3. **Símbolos contextuales y formas funcionales**: maneja símbolos específicos de posición y funciones de tipo de retorno antepuestas.
4. **Bucle de tres etapas**: verifique el alcance, los pasos, el control anidado y la limpieza de recursos, luego considere la abreviatura del paso.
5. **Compatibilidad con macros y entre paquetes**: aclare los límites de macros y herramientas entre diferentes configuraciones.
6. **Capacidades de diseño**: explore primero los puntos y coma opcionales, luego los bloques de sangría y los diagnósticos y formatos que los acompañan.
7. **Revisión de reemplazo con pérdidas**: Vuelva a evaluar la necesidad solo después de que el patrón de escala se haya estabilizado.

Cada capacidad es adecuada para la revisión de la implementación solo si tiene equivalencia semántica, diagnóstico claro, compatibilidad de herramientas, reproducibilidad de la caché y resultados de ruta de compilación consistentes.
