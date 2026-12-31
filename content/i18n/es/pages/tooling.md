---
subtitle: "Una sola cadena de herramientas para todo el flujo: instalación en una línea, binarios precompilados y compilación desde el código fuente."
---

# Herramientas

> La versión preliminar sigue en desarrollo; úsala solo para aprender o probar la sintaxis. Para fijar una versión, indica el número de versión al final del comando.

## Instalar y actualizar en una línea

Usa un script de shell igual que Rust: **instalar y actualizar comparten exactamente el mismo comando**. Ejecútalo una vez para instalar y vuelve a ejecutarlo cuando quieras para actualizar a la última versión preliminar sin desinstalar nada. El script detecta automáticamente el sistema operativo y la arquitectura de CPU.
```bash
curl --proto '=https' --tlsv1.2 -sSfL https://raw.githubusercontent.com/vooying-lang/vyc_preview/main/install.sh | sh
```

Por defecto se instala en `~/.local/bin`. Si el sistema no encuentra `vyc`, asegúrate de que ese directorio esté en tu `PATH` (añade `export PATH="$HOME/.local/bin:$PATH"` a `~/.bashrc` o `~/.zshrc`).

Para instalar o volver a una versión concreta (por ejemplo `0.27`), pasa `--version` después de la tubería:
```bash
curl --proto '=https' --tlsv1.2 -sSfL https://raw.githubusercontent.com/vooying-lang/vyc_preview/main/install.sh | sh -s -- --version 0.27
```

## Instalar mediante archivo binario

También puedes descargar los binarios manualmente desde la página de Releases de [vooying-lang/vyc_preview](https://github.com/vooying-lang/vyc_preview) y colocarlos en un directorio de tu `PATH`. Los archivos se nombran por **sistema operativo + arquitectura de CPU**:

| Sistema operativo | Arquitectura CPU | Archivo binario |
|---|---|---|
| Linux | x86_64 | `vyc-x86_64-unknown-linux-gnu` |
| Linux | aarch64 / ARM64 | `vyc-aarch64-unknown-linux-gnu` |
| macOS | Apple Silicon (arm64) | `vyc-aarch64-apple-darwin` |
| macOS | Intel (x86_64) | `vyc-x86_64-apple-darwin` |
| Windows | x86_64 | `vyc-x86_64-pc-windows-msvc.exe` |

> El objetivo totalmente soportado actualmente es **Linux x86-64**. Las demás combinaciones son objetivos planificados; consulta la página de Releases para ver los archivos realmente publicados.

Para Linux x86-64, mueve el binario descargado a `~/.local/bin` y dale permiso de ejecución:
```bash
mkdir -p ~/.local/bin
mv ~/Downloads/vyc-x86_64-unknown-linux-gnu ~/.local/bin/vyc
chmod +x ~/.local/bin/vyc
```

Verifica la instalación:
```bash
vyc --version
```

## Comandos principales

### `vyc run`

**Idea, corre inmediatamente.**

El modo script ejecuta sentencias de nivel superior en el orden en que se escriben; si main existe, se llama posteriormente. Adecuado para verificación rápida, scripts automatizados y experimentos de lenguaje.

```bash
vyc run hello.vy
```

- declaración de alto nivel
- Parámetros del script args()
- Interfaz de idioma compartido

### `vyc check`

**Error, se detiene antes de ejecutar.**

Realice resolución de nombres, verificación de tipos y análisis semántico estático. El sistema de diagnóstico unificado permite que los problemas tengan ubicaciones claras, códigos de error y pistas de corrección.

```bash
vyc check hello.vy
```

- Verificación de tipo de ancho fijo
- Análisis de propiedad y endeudamiento
- diagnóstico estructurado

### `vyc exe`

**Código fuente, directo a nativo.**

Genere ELF nativo a través de una optimización completa de rango medio y una canalización de código de máquina. Capacidades de ensamblaje y vinculación de producción propia, sin depender de ensambladores externos.

```bash
vyc exe --gc=auto hello.vy
```

- ELFO nativo
- Generación de código paralelo
- Estrategia de memoria de tres niveles

### `vy build`

**Desde un único archivo hasta un proyecto completo.**

Un portal de compilación orientado a proyectos que admite espacios de trabajo, dependencias de rutas, orquestación determinista de tareas y almacenamiento en caché dirigido a contenido.

```bash
vy build -R
```

- Disposición del espacio de trabajo
- caché delta
- Construcción reproducible

### Dos flujos de trabajo, una implementación

`vyc` está orientado a la compilación y herramientas de un solo archivo, y `vy` está orientado a la construcción de proyectos. Los dos comparten opciones de compilación y entradas de ejecución para evitar la deriva semántica entre diferentes comandos.

## Compilar desde el código fuente

El compilador actual se construye utilizando la cadena de herramientas Rust. Después de clonar o ingresar al directorio del proyecto vylang, comience desde el código fuente.

**Entorno:** Rust toolchain · Linux x86-64

```bash
cargo build --release
```

```vy
fn main() {
    println!("Hello, vylang!");
}
```

```bash
./target/release/vyc run hello.vy
./target/release/vyc exe hello.vy
```

[Ver documentación técnica completa](/docs)

## Preguntas frecuentes

Sobre el posicionamiento del lenguaje, el modelo de seguridad y los límites de implementación actuales.

### ¿Cuál es la relación entre vylang y Rust y C++?

vylang es un lenguaje de programación de sistemas diseñado de forma independiente, no una interfaz para Rust o C++. También concede gran importancia a la seguridad de la memoria y el rendimiento nativo, pero está diseñado independientemente de la sintaxis, los tipos y el proceso de compilación hasta el tiempo de ejecución. El compilador actual está implementado en Rust y el objetivo final es utilizar vylang para completar el arranque.

### Después de apagar GC, ¿se puede seguir garantizando la seguridad de la memoria?

Los tres engranajes comparten el mismo conjunto de reglas estáticas de propiedad y endeudamiento. --gc=off simplemente desactiva el servicio GC en tiempo de ejecución. Los valores normales se publican lo antes posible y se reutiliza el almacenamiento gratuito. No desactiva las cuentas tipográficas ni prestadas. En esta configuración, el compilador rechaza explícitamente la familia Gc.

### ¿vylang depende de un ensamblador o backend de compilación externo?

No dependiente. El canal nativo actual cubre análisis léxico, análisis de sintaxis, verificación de tipos y préstamos, optimización, código de máquina y generación de ELF. Las capacidades de ensamblaje y conexión de producción propia son uno de los diseños centrales del proyecto.

### ¿En qué plataformas está disponible ahora?

La implementación completa actual está dirigida a Linux x86-64. Otras arquitecturas, sistemas independientes, integrados y más sistemas operativos son sistemas de destino registrados y rutas de implementación posteriores, y el sitio web oficial no los indicará como ya disponibles.

### ¿vylang es adecuado para guiones o proyectos grandes?

Ambos flujos de trabajo se incorporan al diseño: vyc run proporciona una ejecución de script liviana, vyc exe genera programas nativos y vy build es responsable del espacio de trabajo, las dependencias y las compilaciones reproducibles. El proyecto aún está evolucionando y debe evaluarse en función del alcance de implementación actual antes de seleccionarlo para su uso en un entorno de producción.
