---
subtitle: 打开终端，复制几行命令，零基础也能装好悟滢语言
intro: 用命令行完成安装、验证并运行第一个程序。
points:
  - 三大系统打开终端的方法
  - 一键脚本与手动二进制安装
  - PATH 配置与第一个程序
---

# 安装悟滢语言

安装悟滢语言工具链只需要一个「终端」窗口。下面每一步都有命令和效果图，照着复制、粘贴、回车即可。

也可以先去[工具页](/tooling)查看各平台的安装包和版本；想用命令行一键搞定，直接往下看。

## 第 1 步：打开你的终端

「终端」（Terminal / PowerShell）就是输入文字命令、按回车执行的黑窗口。按你的电脑系统选一种方法打开：

![三大系统打开终端的方法对照图](/images/docs/installation/open-terminal.png)

- **Windows**：按 `Win + X` 再按 `A`（或右键开始按钮选「终端」）；也可以按 `Win` 键搜索 `powershell` 打开。
- **macOS**：按 `Command (⌘) + 空格`，输入 `终端` 或 `Terminal`，按回车。
- **Linux**：按 `Ctrl + Alt + T`，或在应用菜单里搜索 `terminal` / `终端`。

> Windows 用户注意：下文的一键脚本使用 `sh` 运行，请在 **Git Bash** 或 **WSL（Linux 子系统）** 终端里执行；如果你只用系统自带的 PowerShell，请直接看下文的「Windows：下载二进制文件安装」一节。

## 第 2 步：一键安装（Linux / macOS / WSL / Git Bash）

复制下面这一整行命令（和工具页提供的是同一条）：

```bash
curl --proto '=https' --tlsv1.2 -sSfL https://raw.githubusercontent.com/vooying-lang/vyc_preview/main/install.sh | sh
```

粘贴到第 1 步打开的终端里，按回车执行。脚本会自动识别操作系统与 CPU 架构，并把编译器 `vyc` 安装到 `~/.local/bin` 目录：

![一键安装命令执行过程示意图](/images/docs/installation/install-script.png)

**粘贴小提示：**

- Linux / Git Bash 终端：鼠标右键 →「粘贴」，或按 `Ctrl + Shift + V`（普通 `Ctrl + V` 在终端里通常不是粘贴）。
- macOS 终端：按 `Command (⌘) + V`。

**以后更新或指定版本：**

安装和更新用的是同一条命令，再执行一次就会覆盖更新到最新预览版。如果想固定安装某个版本（例如 `0.27`），用这条：

```bash
curl --proto '=https' --tlsv1.2 -sSfL https://raw.githubusercontent.com/vooying-lang/vyc_preview/main/install.sh | sh -s -- --version 0.27
```

### Windows：下载二进制文件安装

如果不使用 Git Bash / WSL，可以在 PowerShell 里手动安装：

1. 打开[工具页](/tooling)或 [GitHub Releases](https://github.com/vooying-lang/vyc_preview/releases)，下载 Windows x86_64 对应的文件：`vyc-x86_64-pc-windows-msvc.exe`（以 Releases 页面实际发布的文件为准）。
2. 在 PowerShell 里新建目录并把文件移过去、改名（假设文件下载在「下载」文件夹）：

```powershell
mkdir $HOME\.local\bin -Force
mv $HOME\Downloads\vyc-x86_64-pc-windows-msvc.exe $HOME\.local\bin\vyc.exe
```

3. 把 `%USERPROFILE%\.local\bin` 加入 PATH：按 `Win` 键搜索「编辑系统环境变量」→ 点「环境变量」→ 在「用户变量」里选中 `Path` 点「编辑」→「新建」→ 粘贴 `%USERPROFILE%\.local\bin` → 一路点「确定」。
4. **关掉当前 PowerShell，重新打开一个新窗口**，继续第 3 步验证。

> 当前完整实现的目标是 **Linux x86-64**；其他系统与架构属于规划目标，可用性以 Releases 页面实际发布的文件为准。

## 第 3 步：验证安装（含找不到命令的解决办法）

在终端输入下面命令并回车：

```bash
vyc --version
```

![验证安装与 PATH 配置对照图](/images/docs/installation/path-setup.png)

- **直接显示 `vyc 0.1.0 ...` 版本号**：说明安装成功，跳到第 4 步。
- **提示 `command not found` 或「找不到 vyc」**：说明 `~/.local/bin` 还没加进 `PATH`。按顺序执行下面三行（macOS 默认 zsh 请把 `.bashrc` 换成 `.zshrc`）：

```bash
echo 'export PATH="$HOME/.local/bin:$PATH"' >> ~/.bashrc
source ~/.bashrc
vyc --version
```

**macOS 用户额外提示：** 首次运行若弹窗提示「无法验证开发者」，打开「系统设置 → 隐私与安全性」，找到对应提示点击「仍要打开」，再回终端重试即可。

## 第 4 步：运行第一个程序

先新建一个叫 `hello.vy` 的文件，内容如下：

```vy
fn main() {
    println("Hello, vylang!");
}
```

- **不想打开编辑器？** Linux / macOS（含 WSL、Git Bash）终端里可以直接执行下面这一行来自动创建文件：

```bash
printf 'fn main() {\n    println("Hello, vylang!");\n}\n' > hello.vy
```

- 如果你是用记事本或 VS Code 手动保存的，请先在终端用 `cd` 进入文件所在目录（例如桌面：`cd ~/Desktop`，中文系统可能是 `cd ~/桌面`）。

然后运行：

```bash
vyc run hello.vy
```

屏幕上出现 `Hello, vylang!`，就代表安装和运行全部成功了！

![运行第一个悟滢程序示意图](/images/docs/installation/hello-run.png)

下一步，[学习悟滢语言基础](/docs/beginner/language)，或了解 [vyc 与 vy 工具链用法](/docs/beginner/tooling)。
