---
subtitle: 第一个程序、表达式与基础类型
intro: 从第一个程序开始，理解文件入口、表达式、定宽类型和基础模式匹配。
points:
  - 编写并运行第一个程序
  - 使用表达式与基础类型
  - 理解枚举、空值与失败
---

# 语言指南

这份指南面向第一次接触 vylang 的读者。你只需要准备一个 `.vy` 文件，就可以编写、运行并理解第一个程序。

## 第一个程序

新建一个 `a.vy`:

```vy
    println("Hello, vylang!");
```

这是vylang最简单的程序（vylang 支持脚本，当前没有main 函数程序入口，也无 `fn` 函数声明，就可以通过`println` 把一行文字输入到终端）。

```bash
vyc run a.vy
```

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

## 值、变量与类型

使用 `let` 为值命名。编译器通常可以推断类型，也可以把类型明确写出来：

```vy
let count: i64 = 21;
let doubled = count * 2;
println(doubled);
```

初学阶段先认识这些常用类型：

| 类型 | 用途 | 示例 |
|---|---|---|
|`i8`  |8 位有符号整数| `42` |
|`u8`  |8 位无符号整数| `42`|
|`i16` |16 位有符号整数| `42`|
|`u16` |16 位无符号整数| `42`|
|`i32` |32 位有符号整数| `42`|
|`u32` |32 位无符号整数| `42` |
|`i64` | 64 位有符号整数 | `42` |
|`u64` |64 位无符号整数|`42`|
|`f32` |32 位浮点数| `3.14`|
| `f64`| 64 位浮点数 | `3.14` |
| `bool` | 条件判断 | `true`、`false` |
| `char` | 单个字符 | `'v'` |
| `str` | 文本 | `"hello"` |

不同宽度的数值需要显式转换，编译器不会悄悄改变数值的表示方式(注：具体类型见数值类型)。

## 用表达式做出选择

`if` 不仅能控制执行分支，也能直接产生一个值。函数末尾不带分号的表达式就是返回结果：

```vy
fn absolute(value: i64) -> i64 {
    if value < 0 { -value } else { value }
}

fn main() {
    println(absolute(-42));
}
```

这段程序输出 `42`。`-> i64` 表示函数返回一个 `i64` 值。

## 用枚举表达不同情况

枚举把一组明确的可能性放在同一个类型中，`match` 则分别处理它们：

```vy
enum Shape {
    Circle(f64),
    Rect { w: f64, h: f64 },
}

fn area(shape: Shape) -> f64 {
    match shape {
        Shape::Circle(r) => 3.141592 * r * r,
        Shape::Rect { w, h } => w * h,
    }
}
```

`match` 会检查所有情况是否都有去向，适合描述形状、状态和结果。

## 空值与失败

vylang 没有可空引用。值可能不存在时使用 `Option<T>`，操作可能失败时使用 `Result`。例如，读取列表第一项后，可以明确处理两种情况：

```vy
match values.first() {
    Some(value) => println(value),
    None => println("empty"),
}
```

下一章，[学习函数与闭包](/docs/beginner/functions)。
