---
subtitle: vyc、vy 與可重現構建
intro: 覆寫腳本執行、靜態檢查、原生輸出、專案預設、工作區與快取。
points:
  - 運行與檢查命令
  - 建置預設
  - workspace 與內容尋址緩存
---

# 建構工具

`vyc` 是編譯器與單一檔案工具入口，`vy` 面向專案建置與套件管理。兩者同倉同版演進，`vy` 透過編譯器庫介面重複使用建置與快取實現，而不是啟動 `vyc` 子進程或複製編譯管線。

> 內容依據：`docs/build.md`、`docs/scripting.md`、`docs/grammar/toolchain/` 與 `docs/size.md`。本章只把目前實作列為可用指令，規劃能力單獨說明。

## 目前命令速查

| 命令 | 用途 | 目前狀態 |
|---|---|---|
| `vyc run file.vy` | 樹遍歷解釋器執行 | 已實現 |
| `vyc check file.vy` | 靜態語意檢查 | 已實現 |
| `vyc exe file.vy` | 產生原生 ELF | 已實現 |
| `vyc build` | 單文件與相容構建入口 | 已實現 |
| `vy build` | workspace 與專案構建 | 已實現，registry 拉取尚未實現 |
| `vy test` | 文件或 workspace 測試 | 已實現對應縱切 |

## 腳本執行與參數

```bash
vyc run task.vy input.txt --verbose
```

腳本路徑之後的參數透過 `args()` 讀取，腳本名稱不進入參數清單。編譯器參數應放在原始碼路徑之前。

```vy
fn main() {
    println(args());
}
```

目前已實現 shebang 行跳過；裸文件隱式運行、stdin、`vyc run --native` 和進程內 `eval` 等形態仍按 `scripting.md` 登記為規劃，不能寫成當前用法。

## 靜態檢查與原生輸出

```bash
vyc check hello.vy
vyc exe --gc=auto hello.vy
```

`check` 與 `exe` 重複使用相同 fold/check 路徑。原生輸出繼續經過最佳化、Drop、效應、協程、保護和雙後端管線。

## 專案建置與預設

```bash
vy build -D
vy build -R
vy build -Rs
vy build -Rf
vy build -Rsmall
```

| 預設 | 定位 |
|---|---|
| `-D` | Debug，優先迭代速度；會明確警告借用檢查降級 |
| `-R` / `-Rs` | ReleaseSafe，保留完整檢查的生產安全檔 |
| `-Rf` | ReleaseFast，明確關閉對應檢查 |
| `-Rsmall` | ReleaseSmall，面向最終產物體積最佳化 |

產物依配置寫入 `target/<档>/<name>`。自訂 profile、最佳化、檢查和體積參數由 `vy` 與 `vyc build` 共用。

## 工作區與依賴

`vy.toml`、原始碼和選用 `vy.lock` 構成專案。 workspace members 對應為確定性動作 DAG，依賴先於消費者執行；同一依賴波次可以並行，結果仍依確定順序彙總。

path 依賴的套件身分、介面和原始碼快照會進入建置指紋。 registry 拉取、`build.vy` 和語意級增量目前仍屬於未完成範圍。

## 快取與可復現

內容鍵將動作類型、套件身分、建置目標、編譯器事實、選項和原始碼/資產快照編碼為唯一標識。原始碼與靜態資產在首次讀取時形成固定快照，避免建置期間磁碟變更造成語法樹與指紋不一致。

快取物件具有格式版本和完整性校驗；非法或損壞物件不能當作有效產物使用，回退行為依特定快取階段執行。

下一步，[學習測驗與驗證](/docs/beginner/testing)。
