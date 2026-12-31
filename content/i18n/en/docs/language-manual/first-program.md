---
subtitle: Language Manual · First Program
---

# first program

This guide is intended for readers who are new to vylang. You only need to prepare a `.vy` file to write, run and understand your first program.


New `hello.vy`:

```vy
fn main() {
    println("Hello, vylang!");
}
```

`fn` declares a function, `main` is the program entry point, and `println` outputs a line of text to the terminal. Run the following command:

```bash
vyc run hello.vy
```

When you need to generate native programs, use:

```bash
vyc exe hello.vy
```
