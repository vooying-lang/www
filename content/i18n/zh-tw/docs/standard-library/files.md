---
subtitle: 
---

# 文件與失敗處理

文件能力位於 `fs` 模組。讀取和寫入會傳回 `Result`，呼叫方需要明確處理成功與失敗：

```vy
match fs::read("hello.txt") {
    Ok(text) => println(text),
    Err(error) => println(error),
}
```


