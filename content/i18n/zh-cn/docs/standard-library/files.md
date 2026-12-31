---
subtitle: 标准库 · 文件与失败处理
---

# 文件与失败处理

文件能力位于 `fs` 模块。读取和写入会返回 `Result`，调用方需要明确处理成功与失败：

```vy
match fs::read("hello.txt") {
    Ok(text) => println(text),
    Err(error) => println(error),
}
```

文件与系统接口依赖宿主环境。面向裸机或其他受限环境时，应先确认对应能力是否可用。
