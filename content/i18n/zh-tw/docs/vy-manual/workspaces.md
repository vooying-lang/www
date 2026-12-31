---
subtitle: VY 手冊 · 工作區與依賴
---

# 工作區與依賴

`vy.toml`、原始碼和選用 `vy.lock` 構成專案。 workspace members 對應為確定性動作 DAG，依賴先於消費者執行；同一依賴波次可以並行，結果仍依確定順序彙總。

path 依賴的套件身分、介面和原始碼快照會進入建置指紋。 registry 拉取、`build.vy` 和語意級增量目前仍屬於未完成範圍。
