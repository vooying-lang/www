---
subtitle: vyc, compilaciones vy y reproducibles
intro: Cubre la ejecución de scripts, verificación estática, salida nativa, ajustes preestablecidos del proyecto, espacios de trabajo y almacenamiento en caché.
points:
  - Ejecutar y verificar comandos
  - Crear ajustes preestablecidos
  - espacio de trabajo y almacenamiento en caché dirigido al contenido
---

# herramientas de construcción

`vyc` es la entrada a compiladores y herramientas de archivo único, mientras que `vy` está orientado a la construcción de proyectos y gestión de paquetes. Los dos evolucionan en el mismo almacén y versión. `vy` reutiliza la construcción y la implementación de caché a través de la interfaz de la biblioteca del compilador, en lugar de iniciar el subproceso `vyc` o duplicar el proceso de compilación.

> Contenido basado en: `docs/build.md`, `docs/scripting.md`, `docs/grammar/toolchain/` y `docs/size.md`. Este capítulo solo enumera la implementación actual como comandos disponibles y las capacidades de planificación se explican por separado.

## Comprobación rápida del comando actual

| Orden | usar | Estado actual |
|---|---|---|
| `vyc run file.vy` | Ejecución del intérprete transversal de árbol | Comprendió |
| `vyc check file.vy` | Comprobación semántica estática | Comprendió |
| `vyc exe file.vy` | Generar ELF nativo | Comprendió |
| `vyc build` | Archivo único y entrada de compilación compatible | Comprendió |
| `vy build` | espacio de trabajo y construcción de proyectos | Implementado, la extracción del registro aún no se ha implementado |
| `vy test` | Prueba de archivo o espacio de trabajo | Se ha realizado el correspondiente corte vertical. |

## Ejecución de script y parámetros.

```bash
vyc run task.vy input.txt --verbose
```

Los parámetros después de la ruta del script se leen a través de `args()` y el nombre del script no ingresa en la lista de parámetros. Los parámetros del compilador deben colocarse antes de la ruta del código fuente.

```vy
fn main() {
    println(args());
}
```

Actualmente, se ha implementado la omisión de colas shebang; El archivo desnudo en ejecución implícita, stdin, `vyc run --native` y `eval` en proceso todavía están registrados como planes de acuerdo con `scripting.md` y no se pueden escribir como uso actual.

## Comprobación estática y salida nativa

```bash
vyc check hello.vy
vyc exe --gc=auto hello.vy
```

`check` y `exe` reutilizan la misma ruta de plegado/comprobación. La producción nativa continúa sufriendo optimizaciones, caídas, efectos, corrutinas, protecciones y canalizaciones de backend duales.

## Construcción de proyectos y ajustes preestablecidos.

```bash
vy build -D
vy build -R
vy build -Rs
vy build -Rf
vy build -Rsmall
```

| Por defecto | posición |
|---|---|
| `-D` | Depurar, priorizando la velocidad de iteración; advertirá claramente sobre la degradación del cheque prestado |
| `-R` / `-Rs` | ReleaseSafe conserva archivos de seguridad de producción totalmente comprobados |
| `-Rf` | ReleaseFast, cierra explícitamente el cheque correspondiente |
| `-Rsmall` | ReleaseSmall, orientado a la optimización del volumen del producto final |

El producto se escribe en `target/<档>/<name>` según lo configurado. `vy` y `vyc build` comparten los parámetros personalizados de perfil, optimización, inspección y volumen.

## Espacio de trabajo y dependencias

`vy.toml`, código fuente y `vy.lock` opcional componen el proyecto. Los miembros del espacio de trabajo se asignan a DAG de acción determinista y las dependencias se ejecutan antes que los consumidores; la misma ola de dependencia se puede ejecutar en paralelo y los resultados aún se agregan en un orden determinista.

Las identidades de los paquetes, las interfaces y las instantáneas del código fuente de las que depende la ruta se ingresarán en la huella digital de compilación. Las extracciones de registro, `build.vy` y los incrementos de nivel semántico aún están incompletos.

## Almacenamiento en caché y reproducibilidad

Las claves de contenido codifican tipos de acciones, identidades de paquetes, objetivos de compilación, datos del compilador, opciones e instantáneas de fuentes/activos en identificadores únicos. El código fuente y los activos estáticos forman una instantánea fija cuando se leen por primera vez para evitar inconsistencias entre el árbol de sintaxis y la huella digital causada por cambios en el disco durante la compilación.

Los objetos de caché tienen versiones de formato y comprobaciones de integridad; Los objetos ilegales o dañados no se pueden utilizar como productos válidos y el comportamiento de reversión se realiza de acuerdo con etapas de caché específicas.

Siguiente paso, [Aprender pruebas y verificación](/docs/beginner/testing).
