---
subtitle: VYC 手冊 · 靜態檢查與原生輸出
---

# 靜態檢查與原生輸出

```bash
vyc check hello.vy
vyc exe --gc=auto hello.vy
```

`check` 與 `exe` 重複使用相同 fold/check 路徑。原生輸出繼續經過最佳化、Drop、效應、協程、保護和雙後端管線。
