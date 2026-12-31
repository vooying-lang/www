---
subtitle: 语言手册 · 第一个程序
---

# 第一个程序

这份指南面向第一次接触 vylang 的读者。你只需要准备一个 `.vy` 文件，就可以编写、运行并理解第一个程序。


新建 `hello.vy`：

```vy
fn main() {
    println("Hello, vylang!");
}
```

`fn` 声明函数，`main` 是程序入口，`println` 把一行文字输出到终端。使用下面的命令运行：

```bash
vyc run hello.vy
```

需要生成原生程序时，使用：

```bash
vyc exe hello.vy
```
