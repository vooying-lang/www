---
subtitle: 打開終端，複製幾行指令，零基礎也能裝好悟瀅語言
intro: 用命令列完成安裝、驗證並執行第一個程式。
points:
  - 三大系統打開終端機的方法
  - 一鍵腳本與手動二進位安裝
  - PATH 配置與第一個程式
---

# 安裝悟瀅語言

安裝悟瀅語言工具鏈只需要一個「終端」視窗。下面每一步都有指令和效果圖，照著複製、貼上、回車即可。

也可以先去[工具頁](/tooling)查看各平台的安裝包和版本；想用命令列一鍵搞定，直接往下看。

## 第 1 步：打開你的終端

「終端機」（Terminal / PowerShell）就是輸入文字指令、按回車執行的黑色視窗。依照你的電腦系統選一種方法開啟：

![三大系統開啟終端機的方法對照圖](/images/docs/installation/open-terminal.png)

- **Windows**：按 `Win + X` 再按 `A`（或右鍵開始按鈕選「終端」）；也可按 `Win` 鍵搜尋 `powershell` 開啟。
- **macOS**：按 `Command (⌘) + 空格`，輸入 `终端` 或 `Terminal`，按回車。
- **Linux**：按 `Ctrl + Alt + T`，或在應用程式選單中搜尋 `terminal` / `终端`。

> Windows 使用者註意：下文的一鍵腳本使用 `sh` 運行，請在 **Git Bash** 或 **WSL（Linux 子系統）** 終端機裡執行；如果你只用系統自帶的 PowerShell，請直接看下文的「Windows：下載二進位檔案安裝」一節。

## 第 2 步：一鍵安裝（Linux / macOS / WSL / Git Bash）

複製下面這一整行指令（和工具頁提供的是同一條）：

```bash
curl --proto '=https' --tlsv1.2 -sSfL https://raw.githubusercontent.com/vooying-lang/vyc_preview/main/install.sh | sh
```

貼到第 1 步打開的終端機裡，按回車執行。腳本會自動辨識作業系統與 CPU 架構，並把編譯器 `vyc` 安裝到 `~/.local/bin` 目錄：

![一鍵安裝指令執行過程示意圖](/images/docs/installation/install-script.png)

**貼上小提示：**

- Linux / Git Bash 終端機：滑鼠右鍵 →「貼上」，或按 `Ctrl + Shift + V`（普通 `Ctrl + V` 在終端機通常不是貼上）。
- macOS 終端機：按 `Command (⌘) + V`。

**以後更新或指定版本：**

安裝更新用的是同一條指令，再執行一次就會覆蓋更新到最新預覽版。如果想固定安裝某個版本（例如 `0.27`），用這條：

```bash
curl --proto '=https' --tlsv1.2 -sSfL https://raw.githubusercontent.com/vooying-lang/vyc_preview/main/install.sh | sh -s -- --version 0.27
```

### Windows：下載二進位檔案安裝

如果不使用 Git Bash / WSL，可以在 PowerShell 手動安裝：

1. 開啟[工具頁](/tooling)或 [GitHub Releases](https://github.com/vooying-lang/vyc_preview/releases)，下載 Windows x86_64 對應的檔案：`vyc-x86_64-pc-windows-msvc.exe`（以 Releases 頁面實際發佈的檔案為準）。
2. 在 PowerShell 新建目錄並把檔案移過去、改名（假設檔案下載在「下載」資料夾）：

```powershell
mkdir $HOME\.local\bin -Force
mv $HOME\Downloads\vyc-x86_64-pc-windows-msvc.exe $HOME\.local\bin\vyc.exe
```

3. 把 `%USERPROFILE%\.local\bin` 加入 PATH：按 `Win` 鍵搜尋「編輯系統環境變數」→ 點「環境變數」→ 在「使用者變數」中選取 `Path` 點「編輯」→「新建」→ 貼上 `%USERPROFILE%\.local\bin` → 一路點「確定」。
4. **關掉目前 PowerShell，重新開啟一個新視窗**，繼續第 3 步驟驗證。

> 目前完整實現的目標是 **Linux x86-64**；其他系統與架構屬於規劃目標，可用性以 Releases 頁面實際發布的文件為準。

## 第 3 步：驗證安裝（含找不到指令的解決方法）

在終端機輸入下方命令並回車：

```bash
vyc --version
```

![驗證安裝與 PATH 配置對照圖](/images/docs/installation/path-setup.png)

- **直接顯示 `vyc 0.1.0 ...` 版本號碼**：說明安裝成功，跳到第 4 步。
- **提示 `command not found` 或「找不到 vyc」**：說明 `~/.local/bin` 還沒加進 `PATH`。依序執行下面三行（macOS 預設 zsh 請把 `.bashrc` 換成 `.zshrc`）：

```bash
echo 'export PATH="$HOME/.local/bin:$PATH"' >> ~/.bashrc
source ~/.bashrc
vyc --version
```

**macOS 使用者額外提示：** 第一次執行若彈窗提示「無法驗證開發者」，開啟「系統設定 → 隱私與安全性」，找到對應提示點選「仍要開啟」，再回終端重試即可。

## 第 4 步：執行第一個程序

先新建一個叫 `hello.vy` 的文件，內容如下：

```vy
fn main() {
    println("Hello, vylang!");
}
```

- **不想打開編輯器？ ** Linux / macOS（含 WSL、Git Bash）終端機裡可以直接執行下面這一行來自動建立檔案：

```bash
printf 'fn main() {\n    println("Hello, vylang!");\n}\n' > hello.vy
```

- 如果你是用記事本或 VS Code 手動儲存的，請先在終端機用 `cd` 進入檔案所在目錄（例如桌面：`cd ~/Desktop`，中文系統可能是 `cd ~/桌面`）。

然後運行：

```bash
vyc run hello.vy
```

螢幕上出現 `Hello, vylang!`，就代表安裝和運作全部成功了！

![執行第一個悟瀅程式示意圖](/images/docs/installation/hello-run.png)

下一步，[學習悟瀅語言基礎](/docs/beginner/language)，或了解 [vyc 與 vy 工具鏈用法](/docs/beginner/tooling)。
