---
subtitle: VYC 手冊 · 腳本執行與參數
---

# 腳本執行與參數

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
