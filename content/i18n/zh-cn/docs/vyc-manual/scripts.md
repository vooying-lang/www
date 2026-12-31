---
subtitle: VYC 手册 · 脚本执行与参数
---

# 脚本执行与参数

```bash
vyc run task.vy input.txt --verbose
```

脚本路径之后的参数通过 `args()` 读取，脚本名不进入参数列表。编译器参数应放在源码路径之前。

```vy
fn main() {
    println(args());
}
```

当前已实现 shebang 行跳过；裸文件隐式运行、stdin、`vyc run --native` 和进程内 `eval` 等形态仍按 `scripting.md` 登记为规划，不能写成当前用法。
