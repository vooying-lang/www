---
subtitle: 版本指南 · 條件編譯
---

# 條件編譯

```vy
#[cfg(debug)]
fn debug_hook() { }

#[cfg(all(unix, not(feature = "gui")))]
fn headless() { }
```

謂詞支援裸鍵、`key = "value"`、`all`、`any`、`not` 和布林常數。並列多個 `#[cfg]` 依合取處理。

未知 cfg 鍵給予警告並以未定義處理；未知屬性名則是錯誤。禁用項目會在巨集展開前剝離，避免停用巨集和 `embed_file` 產生不必要的編譯期 IO。
