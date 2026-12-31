---
subtitle: Standard Library · Files and Failure Handling
---

# Files and failure handling

File capabilities are located in the `fs` module. Reading and writing will return `Result`, and the caller needs to explicitly handle success and failure:

```vy
match fs::read("hello.txt") {
    Ok(text) => println(text),
    Err(error) => println(error),
}
```

File and system interfaces depend on the host environment. When targeting bare metal or other restricted environments, you should first confirm whether the corresponding capabilities are available.
