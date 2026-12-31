---
subtitle: "從一鍵安裝、預編譯二進位檔到原始碼建置，一條工具鏈覆蓋從單檔腳本到完整專案的開發流程。"
---

# 工具鏈

> 預覽版目前仍在開發中，建議只用於學習或測試語法。需要固定版本時，可在安裝命令末尾指定版本號。

## 一鍵安裝與更新

採用與 Rust 相同的腳本安裝方式：**安裝和更新共用同一條命令**。首次執行完成安裝，之後再次執行同一命令即可覆蓋更新到最新預覽版，無需手動解除安裝。腳本會自動識別目前作業系統與 CPU 架構。
```bash
curl --proto '=https' --tlsv1.2 -sSfL https://raw.githubusercontent.com/vooying-lang/vyc_preview/main/install.sh | sh
```

預設安裝目錄為 `~/.local/bin`。如果提示找不到 `vyc` 命令，請確認該目錄已加入 `PATH`（可將 `export PATH="$HOME/.local/bin:$PATH"` 追加到 `~/.bashrc` 或 `~/.zshrc`）。

如需安裝或回退到指定版本（例如 `0.27`），在管道後傳入 `--version` 參數：
```bash
curl --proto '=https' --tlsv1.2 -sSfL https://raw.githubusercontent.com/vooying-lang/vyc_preview/main/install.sh | sh -s -- --version 0.27
```

## 透過二進位檔案安裝

也可以從 [vooying-lang/vyc_preview](https://github.com/vooying-lang/vyc_preview) 的 Releases 頁面手動下載對應平台的二進位檔案，再放到 `PATH` 包含的目錄中。檔案按「作業系統 + CPU 架構」命名：

| 作業系統 | CPU 架構 | 二進位檔名 |
|---|---|---|
| Linux | x86_64 | `vyc-x86_64-unknown-linux-gnu` |
| Linux | aarch64 / ARM64 | `vyc-aarch64-unknown-linux-gnu` |
| macOS | Apple Silicon (arm64) | `vyc-aarch64-apple-darwin` |
| macOS | Intel (x86_64) | `vyc-x86_64-apple-darwin` |
| Windows | x86_64 | `vyc-x86_64-pc-windows-msvc.exe` |

> 目前完整實作的目標是 **Linux x86-64**；表中的其他系統與架構為規劃中的目標平台，下載前請以 Releases 頁面實際發布檔案為準。

以 Linux x86-64 為例，下載後移動到 `~/.local/bin` 並賦予執行權限：
```bash
mkdir -p ~/.local/bin
mv ~/Downloads/vyc-x86_64-unknown-linux-gnu ~/.local/bin/vyc
chmod +x ~/.local/bin/vyc
```

驗證安裝：
```bash
vyc --version
```

## 核心命令

### `vyc run`

**想法，立即運行。**

腳本模式依書寫順序執行頂層語句；若有 main，則隨後呼叫。適合快速驗證、自動化腳本與語言實驗。

```bash
vyc run hello.vy
```

- 頂層語句
- 腳本參數 args()
- 共享語言前端

### `vyc check`

**錯誤，止步於運行之前。**

執行名稱解析、型別檢查與靜態語意分析。統一診斷系統讓問題有明確位置、錯誤碼與修改線索。

```bash
vyc check hello.vy
```

- 定寬類型檢查
- 所有權與借用分析
- 結構化診斷

### `vyc exe`

**源碼，直達原生。**

經完整中端最佳化與機器碼管線產生原生 ELF。自產彙編與連結能力，不依賴外部彙編器。

```bash
vyc exe --gc=auto hello.vy
```

- 原生 ELF
- 並行程式碼生成
- 三檔記憶體策略

### `vy build`

**從單一文件，走向完整工程。**

以專案為導向的建置入口，支援工作區、path 依賴、確定性任務編排與內容尋址快取。

```bash
vy build -R
```

- 工作區編排
- 增量緩存
- 可復現構建

### 兩種工作流程，一套實現

`vyc` 面向編譯與單一檔案工具，`vy` 面向專案建置。兩者共享建置選項和執行入口，避免不同命令之間產生語義漂移。

## 從原始碼建置

目前編譯器使用 Rust 工具鏈建置。複製或進入 vylang 專案目錄後，從原始碼開始。

**環境需求：** Rust 工具鏈 · Linux x86-64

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

[查看完整技術文檔](/docs)

## 常見問題

關於語言定位、安全模型與目前實現邊界。

### vylang 與 Rust、C++ 的關係為何？

vylang 是一門獨立設計的系統程式語言，不是 Rust 或 C++ 的前端。它同樣重視記憶體安全性與原生效能，但從語法、型別、編譯管線到執行時均自主設計。目前編譯器由 Rust 實現，終態目標是使用 vylang 完成自舉。

### 關閉 GC 後，還能確保記憶體安全嗎？

三種檔位共享同一套靜態所有權與借用紀律。 --gc=off 只是關閉運行時 GC 服務，普通值儘早釋放並重複使用空閒存儲，並未關閉類型或借用檢查。 Gc 家族在該檔位會被編譯器明確拒絕。

### vylang 是否依賴外部編譯後端或組譯器？

不依賴。目前原生管線覆蓋詞法分析、語法分析、類型與借用檢查、最佳化、機器碼和 ELF 生成。自產彙編與連結能力是專案的核心設計之一。

### 現在可以在哪些平台使用？

目前完整實作目標是 Linux x86-64。其他架构、freestanding、嵌入式与更多操作系统属于已登记的目标体系与后续实施路线，官网不会将它们表述为已经可用。

### vylang 適合腳本還是大型工程？

两种工作流都被纳入设计：vyc run 提供轻量脚本执行，vyc exe 生成原生程序，vy build 则负责 workspace、依赖和可复现构建。專案仍在持續演進，選擇用於生產環境前應結合目前實現範圍進行評估。
