---
subtitle: Abra la terminal, copie algunas líneas de comandos y podrá instalar Vooying Language sin ningún conocimiento.
intro: Utilice la línea de comando para completar la instalación, verificar y ejecutar el primer programa.
points:
  - Cómo abrir la terminal en tres sistemas principales
  - Script con un solo clic versus instalación binaria manual
  - Configuración de PATH y primer programa.
---

# Instalar Vooying Language

La instalación de la cadena de herramientas Vooying Language solo requiere una ventana "Terminal". Cada paso a continuación tiene comandos y representaciones, simplemente copie, pegue y presione Entrar.

También puede ir primero a la [Página de herramientas](/tooling) para verificar los paquetes de instalación y las versiones de cada plataforma; Si desea utilizar la línea de comando para hacerlo con un clic, simplemente mire hacia abajo.

## Paso 1: abre tu terminal

"Terminal" (Terminal/PowerShell) es una ventana negra donde ingresa comandos de texto y presiona Enter para ejecutarlos. Elija un método para abrir según su sistema informático:

![Comparación de métodos para abrir terminales en tres sistemas principales](/images/docs/installation/open-terminal.png)

- **Windows**: Presione `Win + X` y luego `A` (o haga clic derecho en el botón de inicio y seleccione "Terminal"); También puede presionar `Win` para buscar `powershell` y abrirlo.
- **macOS**: Presione `Command (⌘) + 空格`, ingrese `终端` o `Terminal` y presione Entrar.
- **Linux**: Presione `Ctrl + Alt + T` o busque `terminal` / `终端` en el menú de la aplicación.

> Nota para usuarios de Windows: El siguiente script de un clic utiliza `sh` para ejecutarse; ejecútelo en la terminal **Git Bash** o **WSL (subsistema Linux)**; Si solo usa el PowerShell que viene con el sistema, consulte directamente la sección "Windows: Descargar archivos binarios para la instalación" a continuación.

## Paso 2: Instalación con un clic (Linux / macOS / WSL / Git Bash)

Copie la línea de comando completa a continuación (la misma que se proporciona en la página de herramientas):

```bash
curl --proto '=https' --tlsv1.2 -sSfL https://raw.githubusercontent.com/vooying-lang/vyc_preview/main/install.sh | sh
```

Péguelo en la terminal abierta en el paso 1 y presione Enter para ejecutar. El script identificará automáticamente el sistema operativo y la arquitectura de la CPU e instalará el compilador `vyc` en el directorio `~/.local/bin`:

![Diagrama esquemático del proceso de ejecución del comando de instalación con un solo clic](/images/docs/installation/install-script.png)

**Consejos para pegar:**

- Terminal Linux / Git Bash: haga clic derecho → "Pegar" o presione `Ctrl + Shift + V` (el `Ctrl + V` normal generalmente no se pega en el terminal).
- Terminal macOS: Presione `Command (⌘) + V`.

**Actualización posterior o versión especificada:**

El mismo comando se utiliza para la instalación y actualización. Al ejecutarlo nuevamente, se sobrescribirá y se actualizará a la última versión preliminar. Si desea instalar permanentemente una determinada versión (como `0.27`), utilice esto:

```bash
curl --proto '=https' --tlsv1.2 -sSfL https://raw.githubusercontent.com/vooying-lang/vyc_preview/main/install.sh | sh -s -- --version 0.27
```

### Windows: descargar binarios para instalar

Si no está utilizando Git Bash/WSL, puede instalarlo manualmente en PowerShell:

1. Abra la [Página de herramientas](/tooling) o [Versiones de GitHub](https://github.com/vooying-lang/vyc_preview/releases) y descargue el archivo correspondiente a Windows x86_64: `vyc-x86_64-pc-windows-msvc.exe` (sujeto al archivo real publicado en la página de Versiones).
2. Cree un nuevo directorio en PowerShell, mueva los archivos allí y cámbieles el nombre (suponiendo que los archivos se descarguen en la carpeta "Descargas"):

```powershell
mkdir $HOME\.local\bin -Force
mv $HOME\Downloads\vyc-x86_64-pc-windows-msvc.exe $HOME\.local\bin\vyc.exe
```

3. Agregue `%USERPROFILE%\.local\bin` a la RUTA: Presione la tecla `Win` para buscar "Editar variables de entorno del sistema" → haga clic en "Variables de entorno" → seleccione `Path` en "Variables de usuario" y haga clic en "Editar" → "Nuevo" → pegue `%USERPROFILE%\.local\bin` → haga clic en "Aceptar" hasta el final.
4. **Cierre el PowerShell actual, vuelva a abrir una nueva ventana** y continúe con el paso 3 de verificación.

> El objetivo actual totalmente implementado es **Linux x86-64**; Otros sistemas y arquitecturas son objetivos de planificación y la disponibilidad está sujeta a los archivos reales publicados en la página de Versiones.

## Paso 3: verificar la instalación (incluidas las soluciones al comando no encontrado)

Ingrese el siguiente comando en la terminal y presione Enter:

```bash
vyc --version
```

![Verifique el cuadro comparativo de instalación y configuración de RUTA](/images/docs/installation/path-setup.png)

- **Muestre directamente el número de versión `vyc 0.1.0 ...`**: La instalación se realizó correctamente, vaya al paso 4.
- **Mensaje `command not found` o "vyc no encontrado"**: Significa que `~/.local/bin` no se ha agregado a `PATH`. Ejecute las siguientes tres líneas en orden (zsh predeterminado de macOS, reemplace `.bashrc` con `.zshrc`):

```bash
echo 'export PATH="$HOME/.local/bin:$PATH"' >> ~/.bashrc
source ~/.bashrc
vyc --version
```

**Consejos adicionales para usuarios de macOS:** Si una ventana emergente indica "No se puede verificar el desarrollador" cuando se ejecuta por primera vez, abra "Configuración del sistema → Privacidad y seguridad", busque el mensaje correspondiente y haga clic en "Abrir de todos modos", luego regrese al terminal e intente nuevamente.

## Paso 4: ejecuta el primer programa

Primero cree un nuevo archivo llamado `hello.vy` con el siguiente contenido:

```vy
fn main() {
    println("Hello, vylang!");
}
```

- **¿No quieres abrir el editor? ** Puede ejecutar directamente la siguiente línea en la terminal Linux/macOS (incluido WSL, Git Bash) para crear archivos automáticamente:

```bash
printf 'fn main() {\n    println("Hello, vylang!");\n}\n' > hello.vy
```

- Si lo guardó manualmente usando el Bloc de notas o VS Code, primero use `cd` en la terminal para ingresar al directorio donde se encuentra el archivo (por ejemplo, escritorio: `cd ~/Desktop`, el sistema chino puede ser `cd ~/桌面`).

Luego ejecuta:

```bash
vyc run hello.vy
```

Cuando aparece `Hello, vylang!` en la pantalla, significa que la instalación y la operación fueron exitosas.

![Imagen de la ejecución del primer programa Vooying](/images/docs/installation/hello-run.png)

El siguiente paso es [Aprenda los conceptos básicos de Vooying Language](/docs/beginner/language), o aprenda [vyc y el uso de la cadena de herramientas vy](/docs/beginner/tooling).
