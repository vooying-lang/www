---
subtitle: vyc、vy 与可复现构建
intro: 覆盖脚本执行、静态检查、原生输出、项目预设、工作区与缓存。
points:
  - 运行与检查命令
  - 构建预设
  - workspace 与内容寻址缓存
---

# 构建工具

`vyc` 是编译器与单文件工具入口，`vy` 面向项目构建与包管理。两者同仓同版演进，`vy` 通过编译器库接口复用构建与缓存实现，而不是启动 `vyc` 子进程或复制编译管线。

> 内容依据：`docs/build.md`、`docs/scripting.md`、`docs/grammar/toolchain/` 与 `docs/size.md`。本章只把当前实现列为可用命令，规划能力单独说明。

## 当前命令速查

| 命令 | 用途 | 当前状态 |
|---|---|---|
| `vyc run file.vy` | 树遍历解释器执行 | 已实现 |
| `vyc check file.vy` | 静态语义检查 | 已实现 |
| `vyc exe file.vy` | 生成原生 ELF | 已实现 |
| `vyc build` | 单文件与兼容构建入口 | 已实现 |
| `vy build` | workspace 与项目构建 | 已实现，registry 拉取尚未实现 |
| `vy test` | 文件或 workspace 测试 | 已实现对应纵切 |

## 脚本执行与参数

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

## 静态检查与原生输出

```bash
vyc check hello.vy
vyc exe --gc=auto hello.vy
```

`check` 与 `exe` 复用同一 fold/check 路径。原生输出继续经过优化、Drop、效应、协程、保护和双后端管线。

## 项目构建与预设

```bash
vy build -D
vy build -R
vy build -Rs
vy build -Rf
vy build -Rsmall
```

| 预设 | 定位 |
|---|---|
| `-D` | Debug，优先迭代速度；会明确警告借用检查降级 |
| `-R` / `-Rs` | ReleaseSafe，保留完整检查的生产安全档 |
| `-Rf` | ReleaseFast，显式关闭相应检查 |
| `-Rsmall` | ReleaseSmall，面向最终产物体积优化 |

产物按配置写入 `target/<档>/<name>`。自定义 profile、优化、检查和体积参数由 `vy` 与 `vyc build` 共享。

## 工作区与依赖

`vy.toml`、源码和可选 `vy.lock` 构成项目。workspace members 映射为确定性动作 DAG，依赖先于消费者执行；同一依赖波次可以并行，结果仍按确定顺序汇总。

path 依赖的包身份、接口和源码快照会进入构建指纹。registry 拉取、`build.vy` 和语义级增量目前仍属于未完成范围。

## 缓存与可复现

内容键将动作类型、包身份、构建目标、编译器事实、选项和源码/资产快照编码为唯一标识。源码与静态资产在首次读取时形成固定快照，避免构建期间磁盘变化造成语法树与指纹不一致。

缓存对象具有格式版本和完整性校验；非法或损坏对象不能被当作有效产物使用，回退行为按具体缓存阶段执行。

下一步，[学习测试与验证](/docs/beginner/testing)。
