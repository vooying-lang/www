---
subtitle: VYC 手冊 · 目前命令速查
---

# 目前命令速查

`vyc` 是編譯器與單一檔案工具入口，`vy` 面向專案建置與套件管理。兩者同倉同版演進，`vy` 透過編譯器庫介面重複使用建置與快取實現，而不是啟動 `vyc` 子進程或複製編譯管線。

> 內容依據：`docs/build.md`、`docs/scripting.md`、`docs/grammar/toolchain/` 與 `docs/size.md`。本章只把目前實作列為可用指令，規劃能力單獨說明。


| 命令 | 用途 | 目前狀態 |
|---|---|---|
| `vyc run file.vy` | 樹遍歷解釋器執行 | 已實現 |
| `vyc check file.vy` | 靜態語意檢查 | 已實現 |
| `vyc exe file.vy` | 產生原生 ELF | 已實現 |
| `vyc build` | 單文件與相容構建入口 | 已實現 |
| `vy build` | workspace 與專案構建 | 已實現，registry 拉取尚未實現 |
| `vy test` | 文件或 workspace 測試 | 已實現對應縱切 |
