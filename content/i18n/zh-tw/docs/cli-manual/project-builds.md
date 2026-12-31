---
subtitle: 命令列手冊 · 專案建置與預設
---

# 專案建置與預設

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
