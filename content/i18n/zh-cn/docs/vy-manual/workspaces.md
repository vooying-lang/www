---
subtitle: VY 手册 · 工作区与依赖
---

# 工作区与依赖

`vy.toml`、源码和可选 `vy.lock` 构成项目。workspace members 映射为确定性动作 DAG，依赖先于消费者执行；同一依赖波次可以并行，结果仍按确定顺序汇总。

path 依赖的包身份、接口和源码快照会进入构建指纹。registry 拉取、`build.vy` 和语义级增量目前仍属于未完成范围。
