---
subtitle: 語言手冊 · 第一個程序
---

# 第一個程式

這份指南是針對第一次接觸 vylang 的讀者。你只需要準備一個 `.vy` 文件，就可以寫、執行並理解第一個程式。


新建 `hello.vy`：

```vy
fn main() {
    println("Hello, vylang!");
}
```

`fn` 宣告函數，`main` 是程式入口，`println` 把一行文字輸出到終端機。使用下面的命令運行：

```bash
vyc run hello.vy
```

需要產生原生程式時，使用：

```bash
vyc exe hello.vy
```
