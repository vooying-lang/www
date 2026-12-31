---
subtitle: "从一键安装、预编译二进制到源码构建，一条工具链覆盖从单文件脚本到完整项目的开发流程。"
---

# 工具链

> 预览版目前仍在开发中，建议只用于学习或测试语法。需要固定版本时，可在安装命令末尾指定版本号。

## 一键安装与更新

采用与 Rust 相同的脚本安装方式：**安装和更新共用同一条命令**。首次执行完成安装，之后再次执行同一命令即可覆盖更新到最新预览版，无需手动卸载。脚本会自动识别当前操作系统与 CPU 架构。
```bash
curl --proto '=https' --tlsv1.2 -sSfL https://raw.githubusercontent.com/vooying-lang/vyc_preview/main/install.sh | sh
```

默认安装目录为 `~/.local/bin`。如果提示找不到 `vyc` 命令，请确认该目录已加入 `PATH`（可将 `export PATH="$HOME/.local/bin:$PATH"` 追加到 `~/.bashrc` 或 `~/.zshrc`）。

如需安装或回退到指定版本（例如 `0.27`），在管道后传入 `--version` 参数：
```bash
curl --proto '=https' --tlsv1.2 -sSfL https://raw.githubusercontent.com/vooying-lang/vyc_preview/main/install.sh | sh -s -- --version 0.27
```

## 通过二进制文件安装

也可以从 [vooying-lang/vyc_preview](https://github.com/vooying-lang/vyc_preview) 的 Releases 页面手动下载对应平台的二进制文件，再放到 `PATH` 包含的目录中。文件按「操作系统 + CPU 架构」命名：

| 操作系统 | CPU 架构 | 二进制文件名 |
|---|---|---|
| Linux | x86_64 | `vyc-x86_64-unknown-linux-gnu` |
| Linux | aarch64 / ARM64 | `vyc-aarch64-unknown-linux-gnu` |
| macOS | Apple Silicon (arm64) | `vyc-aarch64-apple-darwin` |
| macOS | Intel (x86_64) | `vyc-x86_64-apple-darwin` |
| Windows | x86_64 | `vyc-x86_64-pc-windows-msvc.exe` |

> 当前完整实现的目标是 **Linux x86-64**；表中的其他系统与架构为规划中的目标平台，下载前请以 Releases 页面实际发布的文件为准。

以 Linux x86-64 为例，下载后移动到 `~/.local/bin` 并赋予执行权限：
```bash
mkdir -p ~/.local/bin
mv ~/Downloads/vyc-x86_64-unknown-linux-gnu ~/.local/bin/vyc
chmod +x ~/.local/bin/vyc
```

验证安装：
```bash
vyc --version
```

## 核心命令

### `vyc run`

**想法，立即运行。**

脚本模式按书写顺序执行顶层语句；若存在 main，则随后调用。适合快速验证、自动化脚本与语言实验。

```bash
vyc run hello.vy
```

- 顶层语句
- 脚本参数 args()
- 共享语言前端

### `vyc check`

**错误，止步于运行之前。**

执行名称解析、类型检查与静态语义分析。统一诊断系统让问题有明确位置、错误码与修改线索。

```bash
vyc check hello.vy
```

- 定宽类型检查
- 所有权与借用分析
- 结构化诊断

### `vyc exe`

**源码，直达原生。**

经完整中端优化与机器码管线生成原生 ELF。自产汇编与链接能力，不依赖外部汇编器。

```bash
vyc exe --gc=auto hello.vy
```

- 原生 ELF
- 并行代码生成
- 三档内存策略

### `vy build`

**从单文件，走向完整工程。**

面向项目的构建入口，支持工作区、path 依赖、确定性任务编排与内容寻址缓存。

```bash
vy build -R
```

- 工作区编排
- 增量缓存
- 可复现构建

### 两种工作流，一套实现

`vyc` 面向编译与单文件工具，`vy` 面向项目构建。两者共享构建选项和执行入口，避免不同命令之间产生语义漂移。

## 从源码构建

当前编译器使用 Rust 工具链构建。克隆或进入 vylang 项目目录后，从源码开始。

**环境要求：** Rust 工具链 · Linux x86-64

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

[查看完整技术文档](/docs)

## 常见问题

关于语言定位、安全模型与当前实现边界。

### vylang 与 Rust、C++ 的关系是什么？

vylang 是一门独立设计的系统编程语言，不是 Rust 或 C++ 的前端。它同样重视内存安全与原生性能，但从语法、类型、编译管线到运行时均自主设计。当前编译器由 Rust 实现，终态目标是使用 vylang 完成自举。

### 关闭 GC 后，还能保证内存安全吗？

三种档位共享同一套静态所有权与借用纪律。--gc=off 只是关闭运行时 GC 服务，普通值尽早释放并复用空闲存储，并不关闭类型或借用检查。Gc 家族在该档位会被编译器明确拒绝。

### vylang 是否依赖外部编译后端或汇编器？

不依赖。当前原生管线覆盖词法分析、语法分析、类型与借用检查、优化、机器码和 ELF 生成。自产汇编与链接能力是项目的核心设计之一。

### 现在可以在哪些平台使用？

当前完整实现目标是 Linux x86-64。其他架构、freestanding、嵌入式与更多操作系统属于已登记的目标体系与后续实施路线，官网不会将它们表述为已经可用。

### vylang 适合脚本还是大型工程？

两种工作流都被纳入设计：vyc run 提供轻量脚本执行，vyc exe 生成原生程序，vy build 则负责 workspace、依赖和可复现构建。项目仍在持续演进，选择用于生产环境前应结合当前实现范围进行评估。
