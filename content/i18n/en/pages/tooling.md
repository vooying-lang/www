---
subtitle: "One toolchain covering the whole workflow, from one-line install and prebuilt binaries to building from source."
---

# Toolchain

> The preview build is still under active development; use it for learning or testing syntax. To pin a version, pass a version number to the install command.

## One-line install & update

Just like Rust, installation uses a shell script: **install and update share the exact same command**. Run it once to install, and run it again anytime to update in place to the latest preview — no manual uninstall needed. The script detects your operating system and CPU architecture automatically.
```bash
curl --proto '=https' --tlsv1.2 -sSfL https://raw.githubusercontent.com/vooying-lang/vyc_preview/main/install.sh | sh
```

By default, binaries are installed to `~/.local/bin`. If `vyc` is not found, make sure this directory is on your `PATH` (append `export PATH="$HOME/.local/bin:$PATH"` to `~/.bashrc` or `~/.zshrc`).

To install or roll back to a specific version (for example `0.27`), pass `--version` after the pipe:
```bash
curl --proto '=https' --tlsv1.2 -sSfL https://raw.githubusercontent.com/vooying-lang/vyc_preview/main/install.sh | sh -s -- --version 0.27
```

## Install from binary

You can also download prebuilt binaries manually from the Releases page of [vooying-lang/vyc_preview](https://github.com/vooying-lang/vyc_preview) and place them in a directory on your `PATH`. Assets are named by **operating system + CPU architecture**:

| OS | CPU Architecture | Binary File |
|---|---|---|
| Linux | x86_64 | `vyc-x86_64-unknown-linux-gnu` |
| Linux | aarch64 / ARM64 | `vyc-aarch64-unknown-linux-gnu` |
| macOS | Apple Silicon (arm64) | `vyc-aarch64-apple-darwin` |
| macOS | Intel (x86_64) | `vyc-x86_64-apple-darwin` |
| Windows | x86_64 | `vyc-x86_64-pc-windows-msvc.exe` |

> The current fully supported target is **Linux x86-64**. Other OS/architecture combinations are planned targets; check the Releases page for actually uploaded assets.

For Linux x86-64, move the downloaded binary into `~/.local/bin` and make it executable:
```bash
mkdir -p ~/.local/bin
mv ~/Downloads/vyc-x86_64-unknown-linux-gnu ~/.local/bin/vyc
chmod +x ~/.local/bin/vyc
```

Verify the installation:
```bash
vyc --version
```

## Core commands

### `vyc run`

**Idea, run immediately.**

Script mode executes top-level statements in the order they are written; if main exists, it is called subsequently. Suitable for rapid verification, automated scripts and language experiments.

```bash
vyc run hello.vy
```

- top-level statement
- Script parameters args()
- Shared language front-end

### `vyc check`

**Error, stops before running.**

Perform name resolution, type checking, and static semantic analysis. The unified diagnostic system allows problems to have clear locations, error codes and correction clues.

```bash
vyc check hello.vy
```

- Fixed width type check
- Ownership and Borrowing Analysis
- structured diagnosis

### `vyc exe`

**Source code, direct to native.**

Generate native ELF through complete mid-range optimization and machine code pipeline. Self-produced assembly and linking capabilities, without relying on external assemblers.

```bash
vyc exe --gc=auto hello.vy
```

- Native ELF
- Parallel code generation
- Three-level memory strategy

### `vy build`

**From a single file to a complete project.**

A project-oriented build portal that supports workspaces, path dependencies, deterministic task orchestration and content-addressed caching.

```bash
vy build -R
```

- Workspace arrangement
- delta cache
- Reproducible build

### Two workflows, one implementation

`vyc` is oriented to compilation and single-file tools, and `vy` is oriented to project construction. The two share build options and execution entries to avoid semantic drift between different commands.

## Build from source

The current compiler is built with the Rust toolchain. Clone or enter the vylang repository and build from source.

**Environment:** Rust toolchain · Linux x86-64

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

[Read the full technical documentation](/docs)

## FAQ

Positioning, safety model, and current implementation boundaries.

### What is the relationship between vylang and Rust and C++?

vylang is an independently designed systems programming language, not a front-end for Rust or C++. It also attaches great importance to memory safety and native performance, but it is designed independently from syntax, types, compilation pipeline to runtime. The current compiler is implemented in Rust, and the final goal is to use vylang to complete bootstrapping.

### After turning off GC, can memory safety still be ensured?

The three gears share the same set of static ownership and borrowing rules. --gc=off just turns off the runtime GC service. Normal values ​​are released as early as possible and free storage is reused. It does not turn off type or borrow checking. The Gc family is explicitly rejected by the compiler in this setting.

### Does vylang rely on an external compilation backend or assembler?

Not dependent. The current native pipeline covers lexical analysis, syntax analysis, type and borrow checking, optimization, machine code and ELF generation. Self-produced assembly and linking capabilities are one of the core designs of the project.

### What platforms is it available on now?

The current complete implementation targets Linux x86-64. Other architectures, freestanding, embedded and more operating systems are registered target systems and subsequent implementation routes, and the official website will not state them as already available.

### Is vylang suitable for scripts or large projects?

Both workflows are incorporated into the design: vyc run provides lightweight script execution, vyc exe generates native programs, and vy build is responsible for workspace, dependencies, and reproducible builds. The project is still evolving and should be evaluated based on the current implementation scope before being selected for use in a production environment.
